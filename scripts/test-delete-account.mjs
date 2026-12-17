// Suppression du compte avec vérification Stripe (point C2 de docs/RAPPORT-VERIFICATION.md).
// Exécute la vraie fonction delete-account avec un faux Stripe, une fausse base et un faux service de
// connexion (scripts/stripe-sandbox.mjs) : aucun appel réel. Run: npm run test:functions
import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, test } from 'node:test';
import { EMAIL, OTHER_USER, PASSWORD, restore, sandbox, USER } from './stripe-sandbox.mjs';

let box;
beforeEach(() => { box = sandbox(); });
afterEach(restore);

const exists = (id = USER) => box.database.accounts.has(id);
const customer = (id = 'cus_1') => { box.database.row.stripe_customer_id = id; };
const refused = (result, status, error) => {
  assert.deepEqual([result.status, result.error], [status, error]);
  assert.ok(exists(), 'compte conservé');
};

describe('delete-account : identité et mot de passe', () => {
  test('élève sans paiement : compte supprimé', async () => {
    assert.deepEqual(await box.remove(), { status: 200, deleted: true });
    assert.ok(!exists());
    assert.ok(exists(OTHER_USER));
  });

  test('identifiant d’un autre élève dans la demande : ignoré, seul le compte du jeton est supprimé', async () => {
    await box.remove({ body: { password: PASSWORD, user_id: OTHER_USER, id: OTHER_USER, email: 'autre@test.invalid' } });
    assert.ok(exists(OTHER_USER));
    assert.ok(!exists());
  });

  test('mot de passe de B avec le jeton de A : refusé, aucun compte touché', async () => {
    refused(await box.remove({ body: { password: 'mot-de-passe-b', email: 'autre@test.invalid' } }), 403, 'invalid_password');
    assert.ok(exists(OTHER_USER));
  });

  test('sans jeton ou jeton invalide : 401', async () => {
    refused(await box.remove({ token: null }), 401, 'not_authenticated');
    refused(await box.remove({ token: 'Bearer faux' }), 401, 'not_authenticated');
  });

  test('mot de passe faux, absent ou mal formé : refusé avant tout appel à Stripe', async () => {
    customer();
    refused(await box.remove({ body: { password: 'faux' } }), 403, 'invalid_password');
    for (const body of [{}, { password: '' }, { password: 42 }, { password: 'x'.repeat(1001) }, null, 'texte brut']) {
      refused(await box.remove({ body }), 400, 'password_required');
    }
    assert.deepEqual(box.stripe.calls, []);
  });

  test('trop d’essais : 429 ; service de connexion en panne : 503', async () => {
    box.database.authFail = (op) => op === 'signIn' && { status: 429, code: 'over_request_rate_limit' };
    refused(await box.remove(), 429, 'too_many_attempts');
    box.database.authFail = (op) => op === 'signIn' && { status: 0, code: undefined };
    refused(await box.remove(), 503, 'deletion_check_failed');
    box.database.authFail = (op) => op === 'getUser' && { status: 0 };
    refused(await box.remove(), 503, 'deletion_check_failed');
  });

  test('origine non autorisée refusée ; le mot de passe n’apparaît jamais dans le journal', async () => {
    refused(await box.remove({ origin: 'https://evil.example' }), 403, 'origin_not_allowed');
    customer();
    box.stripe.fail = () => true;
    await box.remove();
    await box.remove({ body: { password: 'faux-mais-secret' } });
    assert.ok(box.logs.length > 0);
    assert.ok(!box.logs.join('\n').includes(PASSWORD) && !box.logs.join('\n').includes('faux-mais-secret'));
    assert.ok(!box.logs.join('\n').includes(EMAIL));
  });

  test('refus après un bon mot de passe : la session ouverte pour la vérification est refermée', async () => {
    customer();
    box.stripe.subscribe();
    await box.remove();
    assert.equal(box.database.openVerifications, 0);
  });
});

describe('delete-account : abonnements Stripe', () => {
  for (const status of ['active', 'trialing', 'past_due', 'unpaid', 'paused', 'incomplete', 'statut_inconnu']) {
    test(`abonnement « ${status} » inconnu de la base (webhook en retard) : 409`, async () => {
      customer();
      box.stripe.subscribe({ status });
      refused(await box.remove(), 409, 'subscription_active');
    });
  }

  for (const status of ['canceled', 'incomplete_expired']) {
    test(`abonnement « ${status} » : suppression acceptée, même si la base l’annonce encore actif`, async () => {
      const sub = box.stripe.subscribe({ status });
      Object.assign(box.database.row, { status: 'active', plan_id: 'standard', stripe_customer_id: 'cus_1', stripe_subscription_id: sub.id });
      assert.equal((await box.remove()).status, 200);
    });
  }

  test('résilié pour la fin de période (cancel_at_period_end ou cancel_at) : acceptée', async () => {
    customer();
    box.stripe.subscribe({ cancelAtEnd: true });
    const dated = box.stripe.subscribe();
    dated.cancel_at = dated.items.data[0].current_period_end;
    assert.equal((await box.remove()).status, 200);
    assert.deepEqual(box.alerts(), []);
  });

  test('résilié mais paiement en retard ou impayé : 409, car Stripe peut encore réessayer la carte', async () => {
    for (const status of ['past_due', 'unpaid']) {
      box = sandbox();
      customer();
      box.stripe.subscribe({ status, cancelAtEnd: true });
      refused(await box.remove(), 409, 'subscription_active');
    }
  });

  test('deux abonnements, un seul résilié : 409 ; les deux résiliés : acceptée', async () => {
    customer();
    const a = box.stripe.subscribe({ plan: 'standard' });
    box.stripe.subscribe({ plan: 'premium', cancelAtEnd: true });
    refused(await box.remove(), 409, 'subscription_active');
    a.cancel_at_period_end = true;
    assert.equal((await box.remove()).status, 200);
  });

  test('abonnement sur un autre client Stripe de même adresse : 409, et le portail pourra s’ouvrir', async () => {
    box.stripe.customers.push({ id: 'cus_ancien', email: EMAIL });
    box.stripe.subscribe({ customer: 'cus_ancien' });
    refused(await box.remove(), 409, 'subscription_active');
    assert.equal(box.database.row.stripe_customer_id, 'cus_ancien');
  });

  test('même adresse mais abonnement et page de paiement d’un autre compte : ni bloquants, ni fermés', async () => {
    box.stripe.customers.push({ id: 'cus_autre', email: EMAIL });
    box.stripe.subscribe({ customer: 'cus_autre', user: OTHER_USER });
    box.stripe.openSession({ customer: 'cus_autre', user: OTHER_USER });
    assert.equal((await box.remove()).status, 200);
    assert.equal(box.stripe.open.length, 1);
  });

  test('abonnement enregistré en base mais absent des listes : relu directement chez Stripe', async () => {
    const sub = box.stripe.subscribe({ customer: 'cus_perdu' });
    Object.assign(box.database.row, { stripe_customer_id: 'cus_1', stripe_subscription_id: sub.id });
    refused(await box.remove(), 409, 'subscription_active');
  });

  test('accès offert à la main, sans Stripe : acceptée', async () => {
    Object.assign(box.database.row, { plan_id: 'premium', status: 'active' });
    assert.equal((await box.remove()).status, 200);
  });
});

describe('delete-account : paiement au même moment', () => {
  test('page de paiement ouverte : fermée avant la suppression', async () => {
    const { url } = await box.checkout('standard');
    assert.equal((await box.remove()).status, 200);
    assert.equal(box.stripe.pay(url), null);
  });

  test('paiement fait juste avant, webhook pas encore arrivé : 409', async () => {
    box.stripe.pay((await box.checkout('standard')).url);
    refused(await box.remove(), 409, 'subscription_active');
  });

  test('paiement fait PENDANT la demande, avant la fermeture de la page : 409', async () => {
    const { url } = await box.checkout('standard');
    box.stripe.onCall = (method, path) => { if (method === 'GET' && path === 'checkout/sessions') box.stripe.pay(url); };
    refused(await box.remove(), 409, 'subscription_active');
  });

  test('achat et suppression en même temps : jamais de paiement possible pour un compte supprimé', async () => {
    for (let round = 0; round < 12; round += 1) {
      box = sandbox();
      const later = async (action, turns) => {
        for (let i = 0; i < turns; i += 1) await new Promise((resolve) => setImmediate(resolve));
        return action();
      };
      const [removal, purchase] = await Promise.all([later(() => box.remove(), 11 - round), later(() => box.checkout('standard'), round)]);
      if (removal.status !== 200) continue;
      assert.ok(!purchase.url || box.stripe.pay(purchase.url) === null, `décalage ${round}`);
      assert.equal(box.stripe.open.length, 0, `décalage ${round}`);
    }
  });

  test('compte supprimé juste avant la création de la page de paiement : page refermée, adresse jamais envoyée', async () => {
    let removal;
    box.stripe.onCall = async (method, path) => {
      if (removal || method !== 'GET' || path !== 'subscriptions') return;
      removal = {};
      removal = await box.remove();
    };
    const purchase = await box.checkout('standard');
    assert.equal(removal.status, 200);
    assert.equal(box.stripe.sessions.length, 1, 'la page a bien été créée après la suppression');
    assert.deepEqual([purchase.status, purchase.url], [503, undefined]);
    assert.equal(box.stripe.open.length, 0);
  });

  test('paiement passé malgré tout pendant la suppression : alerte dans le journal', async () => {
    customer();
    box.database.onDelete = () => box.stripe.subscribe({ id: 'sub_tardif' });
    assert.equal((await box.remove()).status, 200);
    assert.ok(box.alerts().some((line) => line.includes('sub_tardif')));
  });

  test('double clic ou deux onglets : un seul effet, aucune erreur interne', async () => {
    const results = await Promise.all([box.remove(), box.remove(), box.remove()]);
    assert.ok(!exists());
    assert.ok(results.some((r) => r.status === 200));
    for (const r of results) assert.ok([200, 401, 403].includes(r.status), String(r.status));
    assert.ok(exists(OTHER_USER));
  });
});

describe('delete-account : pannes', () => {
  test('Stripe ne répond pas, à chaque étape : rien n’est supprimé (503)', async () => {
    for (const path of ['customers', 'checkout/sessions', 'subscriptions']) {
      box = sandbox();
      customer();
      box.stripe.fail = (_m, p) => p === path;
      refused(await box.remove(), 503, 'deletion_check_failed');
    }
  });

  test('page de paiement impossible à fermer : 503', async () => {
    await box.checkout('standard');
    box.stripe.fail = (_m, p) => p.endsWith('/expire');
    refused(await box.remove(), 503, 'deletion_check_failed');
  });

  test('base illisible : 503 ; suppression refusée par le serveur : 503', async () => {
    box.database.fail = (table, op) => table === 'subscriptions' && op === 'select';
    refused(await box.remove(), 503, 'deletion_check_failed');
    box.database.fail = null;
    box.database.authFail = (op) => op === 'deleteUser' && { status: 500 };
    refused(await box.remove(), 503, 'deletion_failed');
  });

  test('réponse perdue alors que le compte est bien supprimé : 200', async () => {
    box.database.authFail = (op) => op === 'afterDelete' && { status: 0 };
    assert.equal((await box.remove()).status, 200);
  });

  test('paiements désactivés (pas de clé Stripe) : élève sans client Stripe supprimé, aucun appel', async () => {
    assert.equal((await box.remove({ payments: false })).status, 200);
    assert.deepEqual(box.stripe.calls, []);
  });

  test('paiements désactivés mais client Stripe connu : 503, car on ne peut pas vérifier', async () => {
    customer();
    refused(await box.remove({ payments: false }), 503, 'deletion_check_failed');
  });

  test('élève sans aucune ligne d’abonnement : suppression possible', async () => {
    box.database.row = null;
    assert.equal((await box.remove({ payments: false })).status, 200);
  });
});

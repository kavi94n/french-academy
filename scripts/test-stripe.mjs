// Un seul abonnement payé par élève (problème C1 de docs/RAPPORT-VERIFICATION.md).
// Exécute les vraies fonctions stripe-checkout et stripe-webhook avec un faux Stripe et une fausse base
// (scripts/stripe-sandbox.mjs) : aucun appel réel. Run: npm run test:functions
import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, test } from 'node:test';
import { EMAIL, restore, sandbox, USER } from './stripe-sandbox.mjs';

const ONGOING = ['active', 'trialing', 'past_due', 'unpaid', 'paused', 'incomplete'];
const OTHER_USER = '22222222-2222-4222-8222-222222222222';

let box;
beforeEach(() => { box = sandbox(); });
afterEach(restore);

// État enregistré par le webhook pour un abonnement.
const record = (sub, plan, status = 'active') =>
  Object.assign(box.database.row, { plan_id: plan, status, stripe_customer_id: sub.customer, stripe_subscription_id: sub.id });
const state = () => {
  const { plan_id, status, stripe_subscription_id } = box.database.row;
  return { plan_id, status, stripe_subscription_id };
};

describe('stripe-checkout : jamais un deuxième abonnement', () => {
  test('premier achat : page de paiement ouverte, client Stripe enregistré AVANT le paiement', async () => {
    const result = await box.checkout('standard');
    assert.equal(result.status, 200);
    assert.match(result.url, /^https:\/\/checkout\.test\//);
    assert.equal(box.stripe.open.length, 1);
    assert.ok(box.database.row.stripe_customer_id, 'client connu même si le webhook est en retard');
    assert.equal(box.stripe.sessions[0].customer, box.database.row.stripe_customer_id);
    assert.equal(box.database.row.status, 'trialing', 'l’essai en cours n’est pas touché');
  });

  test('premier achat sans aucune ligne d’abonnement en base', async () => {
    box.database.row = null;
    assert.equal((await box.checkout('standard')).status, 200);
    assert.equal(box.database.row.status, 'expired', 'aucun droit donné avant le paiement');
    assert.ok(box.database.row.stripe_customer_id);
  });

  test('élève déjà abonné : 409, aucun paiement créé', async () => {
    record(box.stripe.subscribe({ plan: 'standard' }), 'standard');
    const result = await box.checkout('premium');
    assert.equal(result.status, 409);
    assert.equal(result.error, 'subscription_exists');
    assert.equal(box.stripe.sessions.length, 0);
  });

  for (const status of ONGOING) {
    test(`abonnement « ${status} » connu de Stripe mais pas de la base (webhook en retard) : 409`, async () => {
      box.database.row.stripe_customer_id = 'cus_1';
      box.stripe.subscribe({ status });
      const result = await box.checkout('premium');
      assert.deepEqual([result.status, result.error], [409, 'subscription_exists']);
      assert.equal(box.stripe.sessions.length, 0);
    });
  }

  test('abonnement trouvé au-delà de la première page de Stripe (100 anciens)', async () => {
    box.database.row.stripe_customer_id = 'cus_1';
    for (let i = 0; i < 100; i += 1) box.stripe.subscribe({ status: 'canceled' });
    box.stripe.subscribe({ status: 'active' });
    assert.equal((await box.checkout('premium')).status, 409);
  });

  test('client Stripe inconnu de la base, retrouvé par l’adresse (achat fait avant cette correction)', async () => {
    box.stripe.customers.push({ id: 'cus_ancien', email: EMAIL });
    box.stripe.subscribe({ customer: 'cus_ancien' });
    assert.equal((await box.checkout('premium')).status, 409);
    assert.equal(box.database.row.stripe_customer_id, 'cus_ancien', 'le portail pourra s’ouvrir');
  });

  test('même adresse mais abonnement d’un autre compte : l’achat reste possible', async () => {
    box.stripe.customers.push({ id: 'cus_autre', email: EMAIL });
    box.stripe.subscribe({ customer: 'cus_autre', user: OTHER_USER });
    assert.equal((await box.checkout('premium')).status, 200);
    assert.notEqual(box.database.row.stripe_customer_id, 'cus_autre');
  });

  test('base active, abonnement offert à la main (sans Stripe) : 409', async () => {
    Object.assign(box.database.row, { plan_id: 'premium', status: 'active' });
    assert.equal((await box.checkout('standard')).status, 409);
  });

  test('Stripe indisponible, à n’importe quelle étape : paiement refusé, aucune page ouverte', async () => {
    const steps = [
      (m, p) => m === 'GET' && p === 'customers',
      (m, p) => m === 'POST' && p === 'customers',
      (m, p) => m === 'GET' && p === 'subscriptions',
      (m, p) => m === 'GET' && p === 'checkout/sessions'
    ];
    for (const [index, fail] of steps.entries()) {
      box = sandbox();
      box.stripe.fail = fail;
      const result = await box.checkout('standard');
      assert.deepEqual([result.status, result.error], [503, 'subscription_check_failed'], `étape ${index}`);
      assert.equal(result.url, undefined);
      assert.equal(box.stripe.open.length, 0, `étape ${index}`);
    }
  });

  test('Stripe tombe après la création du paiement : la page créée est refermée', async () => {
    let lists = 0;
    box.stripe.fail = (m, p) => m === 'GET' && p === 'checkout/sessions' && ++lists > 1;
    assert.equal((await box.checkout('standard')).status, 503);
    assert.equal(box.stripe.open.length, 0);
  });

  test('base illisible ou client impossible à enregistrer : paiement refusé', async () => {
    for (const op of ['select', 'update']) {
      box = sandbox();
      box.database.fail = (table, operation) => table === 'subscriptions' && operation === op;
      assert.equal((await box.checkout('standard')).status, 503, op);
      assert.equal(box.stripe.sessions.length, 0, op);
    }
  });

  test('réabonnement après une vraie fin : accepté, même client Stripe', async () => {
    const old = box.stripe.subscribe({ status: 'canceled' });
    record(old, 'standard', 'canceled');
    assert.equal((await box.checkout('premium')).status, 200);
    assert.equal(box.stripe.sessions[0].customer, 'cus_1');
  });

  test('réabonnement après une vraie fin dont le webhook n’est pas encore arrivé : accepté', async () => {
    record(box.stripe.subscribe({ status: 'canceled' }), 'standard', 'active');
    assert.equal((await box.checkout('premium')).status, 200);
  });
});

describe('stripe-checkout : double clic et deux onglets', () => {
  // L'élève essaie de payer toutes les pages reçues.
  const payAll = (results) => results.filter((r) => r.url).map((r) => box.stripe.pay(r.url)).filter(Boolean);

  test('premier achat, deux onglets en même temps, deux formules : un seul paiement possible', async () => {
    const results = await Promise.all([box.checkout('standard'), box.checkout('premium')]);
    assert.equal(box.stripe.open.length, 1);
    assert.equal(payAll(results).length, 1);
    assert.equal(new Set(box.stripe.sessions.map((s) => s.customer)).size, 1, 'un seul client Stripe');
    for (const r of results.filter((x) => !x.url)) assert.deepEqual([r.status, r.error], [409, 'checkout_in_progress']);
  });

  test('cinq clics en même temps : un seul paiement possible', async () => {
    const results = await Promise.all(['standard', 'premium', 'standard', 'cours', 'premium'].map((p) => box.checkout(p)));
    assert.equal(box.stripe.open.length, 1);
    assert.equal(payAll(results).length, 1);
  });

  test('deuxième onglet ouvert plus tard : la première page de paiement est fermée', async () => {
    const first = await box.checkout('standard');
    const second = await box.checkout('premium');
    assert.equal(box.stripe.pay(first.url), null);
    assert.ok(box.stripe.pay(second.url));
  });

  test('premier onglet payé, webhook en retard, deuxième onglet : 409', async () => {
    box.stripe.pay((await box.checkout('standard')).url);
    assert.equal((await box.checkout('premium')).error, 'subscription_exists');
    assert.equal(box.stripe.subscriptions.length, 1);
  });

  test('premier onglet payé juste après la création de la deuxième page : 409, deuxième page fermée', async () => {
    const first = await box.checkout('standard');
    box.stripe.sessions[0].status = 'cachée'; // ouverte par une demande simultanée, pas encore visible
    box.stripe.onCall = (method, path) => {
      if (method !== 'POST' || path !== 'checkout/sessions') return;
      box.stripe.sessions[0].status = 'open';
      box.stripe.pay(first.url);
    };
    assert.equal((await box.checkout('premium')).error, 'subscription_exists');
    assert.equal(box.stripe.open.length, 0);
  });

  test('premier onglet payé PENDANT la demande du deuxième : 409', async () => {
    const first = await box.checkout('standard');
    box.stripe.onCall = (method, path) => {
      if (method === 'GET' && path === 'checkout/sessions') box.stripe.pay(first.url);
    };
    const second = await box.checkout('premium');
    assert.deepEqual([second.status, second.error], [409, 'subscription_exists']);
    assert.equal(box.stripe.open.length, 0);
  });
});

describe('stripe-webhook : un ancien abonnement ne remplace jamais un abonnement payé', () => {
  test('Standard actif, Premium actif, Standard annulé : Premium reste', async () => {
    const standard = box.stripe.subscribe({ plan: 'standard' });
    await box.webhook(standard, 'customer.subscription.created');
    const premium = box.stripe.subscribe({ plan: 'premium' });
    await box.webhook(premium, 'customer.subscription.created');
    standard.status = 'canceled';
    assert.equal((await box.webhook(standard, 'customer.subscription.deleted')).status, 200);
    assert.deepEqual(state(), { plan_id: 'premium', status: 'active', stripe_subscription_id: premium.id });
  });

  test('événements dans n’importe quel ordre, répétés ou périmés : même résultat', async () => {
    const orders = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0], [1, 1, 0, 2, 0]];
    for (const order of orders) {
      box = sandbox();
      const standard = box.stripe.subscribe({ plan: 'standard' });
      const before = structuredClone(standard); // contenu périmé de l'événement
      const premium = box.stripe.subscribe({ plan: 'premium' });
      standard.status = 'canceled';
      const events = [[before, 'customer.subscription.created'], [premium, 'customer.subscription.created'], [standard, 'customer.subscription.deleted']];
      for (const i of order) assert.equal((await box.webhook(...events[i])).status, 200);
      assert.deepEqual(state(), { plan_id: 'premium', status: 'active', stripe_subscription_id: premium.id }, order.join());
    }
  });

  test('renouvellement de l’ancien Standard : Premium reste, alerte écrite, rien d’annulé ni remboursé', async () => {
    const standard = box.stripe.subscribe({ plan: 'standard' });
    const premium = box.stripe.subscribe({ plan: 'premium' });
    await box.webhook(premium);
    await box.webhook(standard);
    assert.equal(state().plan_id, 'premium');
    const alert = box.alerts().at(-1) ?? '';
    for (const text of [USER, standard.id, premium.id]) assert.ok(alert.includes(text), text);
    assert.ok(!alert.includes(EMAIL), 'pas d’adresse dans le journal');
    assert.deepEqual(box.stripe.calls.filter((c) => !c.startsWith('GET')), [], 'aucune écriture chez Stripe');
  });

  test('deux clients Stripe différents pour le même élève : les deux sont pris en compte', async () => {
    const premium = box.stripe.subscribe({ customer: 'cus_a', plan: 'premium' });
    await box.webhook(premium);
    const standard = box.stripe.subscribe({ customer: 'cus_b', plan: 'standard', status: 'canceled' });
    await box.webhook(standard, 'customer.subscription.deleted');
    assert.equal(state().stripe_subscription_id, premium.id);
  });

  test('fin de l’abonnement enregistré alors qu’un autre est payé : l’accès continue sur l’autre', async () => {
    const standard = box.stripe.subscribe({ plan: 'standard' });
    const premium = box.stripe.subscribe({ plan: 'premium' });
    await box.webhook(premium);
    premium.status = 'canceled';
    await box.webhook(premium, 'customer.subscription.deleted');
    assert.deepEqual(state(), { plan_id: 'standard', status: 'active', stripe_subscription_id: standard.id });
  });

  test('un abonnement payé passe avant un abonnement en retard de paiement', async () => {
    box.stripe.subscribe({ plan: 'premium', status: 'past_due' });
    const standard = box.stripe.subscribe({ plan: 'standard' });
    await box.webhook(standard);
    assert.deepEqual(state(), { plan_id: 'standard', status: 'active', stripe_subscription_id: standard.id });
  });

  test('vraie fin, puis réabonnement, puis événement tardif de l’ancien', async () => {
    const old = box.stripe.subscribe({ plan: 'standard' });
    await box.webhook(old);
    old.status = 'canceled';
    await box.webhook(old, 'customer.subscription.deleted');
    assert.equal(state().status, 'canceled');
    const fresh = box.stripe.subscribe({ plan: 'cours' });
    await box.webhook(fresh, 'customer.subscription.created');
    await box.webhook(old, 'customer.subscription.deleted');
    assert.deepEqual(state(), { plan_id: 'cours', status: 'active', stripe_subscription_id: fresh.id });
    assert.deepEqual(box.alerts(), [], 'situation normale : pas d’alerte');
  });

  test('paiement commencé mais pas abouti : l’essai de 24 h continue', async () => {
    await box.webhook(box.stripe.subscribe({ status: 'incomplete' }), 'customer.subscription.created');
    assert.deepEqual(state(), { plan_id: 'trial', status: 'trialing', stripe_subscription_id: null });
  });

  test('deux webhooks en même temps : la lecture la plus ancienne n’écrase pas la plus récente', async () => {
    const standard = box.stripe.subscribe({ plan: 'standard' });
    await box.webhook(standard);
    let done = false;
    box.stripe.onCall = async (method, path) => {
      if (done || !(method === 'GET' && path === 'subscriptions')) return;
      done = true; // l'élève s'abonne à Premium et ce webhook passe entièrement pendant l'autre
      await box.webhook(box.stripe.subscribe({ plan: 'premium' }));
    };
    await box.webhook(standard);
    assert.equal(state().plan_id, 'premium');
  });

  test('Stripe ou base indisponible : erreur 5xx (Stripe réessaiera), rien n’est écrit', async () => {
    const sub = box.stripe.subscribe();
    box.stripe.fail = () => true;
    assert.ok((await box.webhook(sub)).status >= 500);
    box.stripe.fail = null;
    box.database.fail = (_table, op) => op !== 'select';
    assert.ok((await box.webhook(sub)).status >= 500);
    assert.equal(state().status, 'trialing');
  });

  test('compte supprimé mais abonnement encore payé : alerte, et pas d’erreur répétée', async () => {
    const sub = box.stripe.subscribe();
    box.database.row = null;
    box.database.deletedAccount = true;
    assert.equal((await box.webhook(sub)).status, 200);
    assert.ok(box.alerts().some((line) => line.includes(sub.id)));
  });

  test('suppression du compte : Premium résilié mais Standard se renouvelle → la base garde « se renouvelle »', async () => {
    const standard = box.stripe.subscribe({ plan: 'standard' });
    const premium = box.stripe.subscribe({ plan: 'premium', cancelAtEnd: true });
    await box.webhook(premium);
    assert.equal(state().plan_id, 'premium');
    assert.equal(box.database.row.cancel_at_period_end, false, 'delete_my_account() refuse donc la suppression');
    standard.cancel_at_period_end = true;
    await box.webhook(standard);
    assert.equal(box.database.row.cancel_at_period_end, true);
  });

  test('résiliation posée par date (cancel_at) : reconnue comme une fin', async () => {
    const sub = box.stripe.subscribe({ plan: 'standard' });
    sub.cancel_at = sub.items.data[0].current_period_end;
    await box.webhook(sub);
    assert.equal(box.database.row.cancel_at_period_end, true);
  });

  test('prix inconnu de la table plans : alerte, ligne existante conservée', async () => {
    const standard = box.stripe.subscribe({ plan: 'standard' });
    await box.webhook(standard);
    standard.items.data[0].price.id = 'price_inconnu';
    assert.equal((await box.webhook(standard)).status, 200);
    assert.equal(state().plan_id, 'standard');
    assert.ok(box.alerts().some((line) => line.includes('price_inconnu')));
  });
});

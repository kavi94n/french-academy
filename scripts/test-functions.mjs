// Tests des modules purs des fonctions Edge (supabase/functions/_shared/*.ts), exécutés par Node
// (suppression native des types TypeScript), plus des vérifications statiques des fonctions.
// Les fonctions elles-mêmes (Deno, réseau, Stripe) ne sont PAS exécutées ici : elles ne sont pas
// déployées et aucune clé Stripe n'existe. Run: npm run test:functions
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, test } from 'node:test';
import { corsHeaders, isAllowedOrigin, parseAllowedOrigins } from '../supabase/functions/_shared/cors.ts';
import {
  checkoutParams, mapStripeStatus, parseSignatureHeader, subscriptionRowFromEvent, verifyStripeSignature
} from '../supabase/functions/_shared/stripe.ts';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const USER = '11111111-1111-4111-8111-111111111111';

describe('CORS limité', () => {
  const allowed = parseAllowedOrigins(' https://french-academy.example/ , http://localhost:5173,*, javascript:alert(1),');

  test('liste nettoyée : « * » et valeurs invalides ignorées', () => {
    assert.deepEqual(allowed, ['https://french-academy.example', 'http://localhost:5173']);
    assert.deepEqual(parseAllowedOrigins(undefined), []);
  });

  test('origine autorisée renvoyée telle quelle, jamais « * »', () => {
    assert.equal(corsHeaders('http://localhost:5173', allowed)['Access-Control-Allow-Origin'], 'http://localhost:5173');
    assert.equal(corsHeaders('https://evil.example', allowed)['Access-Control-Allow-Origin'], undefined);
    assert.equal(corsHeaders(null, allowed)['Access-Control-Allow-Origin'], undefined);
    assert.equal(corsHeaders('http://localhost:5173', allowed).Vary, 'Origin');
    assert.equal(isAllowedOrigin('https://evil.example', allowed), false);
    assert.equal(isAllowedOrigin('https://french-academy.example', allowed), true);
  });
});

describe('signature des webhooks Stripe', () => {
  const secret = 'whsec_test_fictif_0123456789';
  const body = JSON.stringify({ id: 'evt_1', type: 'customer.subscription.updated' });
  const now = 1_790_000_000;
  // Référence indépendante : implémentation de Node (et non celle du module testé).
  const sign = (t, payload = body, key = secret) => createHmac('sha256', key).update(`${t}.${payload}`).digest('hex');

  test('signature valide acceptée', async () => {
    assert.equal(await verifyStripeSignature(body, `t=${now},v1=${sign(now)}`, secret, now), true);
  });

  test('plusieurs v1 (rotation du secret) : une seule valide suffit', async () => {
    assert.equal(await verifyStripeSignature(body, `t=${now},v1=${'0'.repeat(64)},v1=${sign(now)}`, secret, now), true);
  });

  test('refus : corps modifié, mauvais secret, rejeu trop ancien, en-tête absent ou malformé', async () => {
    assert.equal(await verifyStripeSignature(body.replace('evt_1', 'evt_2'), `t=${now},v1=${sign(now)}`, secret, now), false);
    assert.equal(await verifyStripeSignature(body, `t=${now},v1=${sign(now, body, 'whsec_autre')}`, secret, now), false);
    assert.equal(await verifyStripeSignature(body, `t=${now - 301},v1=${sign(now - 301)}`, secret, now), false);
    assert.equal(await verifyStripeSignature(body, `t=${now + 301},v1=${sign(now + 301)}`, secret, now), false);
    assert.equal(await verifyStripeSignature(body, null, secret, now), false);
    assert.equal(await verifyStripeSignature(body, 'v1=abc', secret, now), false);
    assert.equal(await verifyStripeSignature(body, `t=${now},v0=${sign(now)}`, secret, now), false);
    assert.equal(await verifyStripeSignature(body, `t=${now},v1=${sign(now)}`, '', now), false, 'secret vide');
    const good = sign(now);
    const lastChar = good.at(-1) === '0' ? '1' : '0';
    assert.equal(await verifyStripeSignature(body, `t=${now},v1=${good.slice(0, -1)}${lastChar}`, secret, now), false, 'dernier caractère faux');
    assert.equal(await verifyStripeSignature(body, `t=${now},v1=${good.slice(0, 32)}`, secret, now), false, 'signature tronquée');
  });

  test('analyse de l’en-tête', () => {
    assert.deepEqual(parseSignatureHeader('t=12, v1=aa ,v1=bb'), { timestamp: 12, signatures: ['aa', 'bb'] });
    assert.equal(parseSignatureHeader('t=x,v1=aa'), null);
  });
});

describe('événements Stripe -> abonnements', () => {
  const prices = { price_premium: 'premium' };
  const event = (type, object) => ({ type, data: { object } });
  const sub = (overrides = {}) => ({
    id: 'sub_1', customer: 'cus_1', status: 'active', cancel_at_period_end: false,
    metadata: { user_id: USER },
    items: { data: [{ price: { id: 'price_premium' }, current_period_end: 1_790_000_000 }] },
    ...overrides
  });

  test('abonnement actif : ligne complète (fin de période lue sur l’élément, API récente)', () => {
    assert.deepEqual(subscriptionRowFromEvent(event('customer.subscription.updated', sub()), prices), {
      user_id: USER, plan_id: 'premium', status: 'active',
      current_period_end: new Date(1_790_000_000 * 1000).toISOString(),
      cancel_at_period_end: false, stripe_customer_id: 'cus_1', stripe_subscription_id: 'sub_1'
    });
  });

  test('ancienne API : current_period_end sur l’abonnement', () => {
    const row = subscriptionRowFromEvent(event('customer.subscription.created', sub({ current_period_end: 1_700_000_000 })), prices);
    assert.equal(row.current_period_end, new Date(1_700_000_000 * 1000).toISOString());
  });

  test('suppression -> canceled ; statuts Stripe sans accès -> expired', () => {
    assert.equal(subscriptionRowFromEvent(event('customer.subscription.deleted', sub()), prices).status, 'canceled');
    for (const status of ['unpaid', 'incomplete', 'incomplete_expired', 'paused', 'inconnu']) {
      assert.equal(mapStripeStatus(status), 'expired', status);
    }
    assert.equal(mapStripeStatus('past_due'), 'past_due');
    assert.equal(mapStripeStatus('trialing'), 'active');
  });

  test('ignorés : autre type, élève absent ou invalide, prix inconnu', () => {
    assert.equal(subscriptionRowFromEvent(event('invoice.paid', sub()), prices), null);
    assert.equal(subscriptionRowFromEvent(event('customer.subscription.updated', sub({ metadata: {} })), prices), null);
    assert.equal(subscriptionRowFromEvent(event('customer.subscription.updated', sub({ metadata: { user_id: "x' or 1=1" } })), prices), null);
    assert.equal(subscriptionRowFromEvent(event('customer.subscription.updated', sub()), {}), null);
    assert.equal(subscriptionRowFromEvent({}, prices), null);
  });
});

describe('paramètres de Stripe Checkout', () => {
  test('abonnement lié à l’élève (metadata.user_id), retours vers /abonnement', () => {
    const params = checkoutParams({ priceId: 'price_premium', userId: USER, email: 'e@test.invalid', siteUrl: 'https://fa.example', customerId: null });
    assert.equal(params.get('mode'), 'subscription');
    assert.equal(params.get('line_items[0][price]'), 'price_premium');
    assert.equal(params.get('subscription_data[metadata][user_id]'), USER);
    assert.equal(params.get('client_reference_id'), USER);
    assert.equal(params.get('success_url'), 'https://fa.example/abonnement?paiement=ok');
    assert.equal(params.get('cancel_url'), 'https://fa.example/abonnement?paiement=annule');
    assert.equal(params.get('customer_email'), 'e@test.invalid');
    assert.equal(params.get('customer'), null);
  });

  test('client Stripe existant réutilisé', () => {
    const params = checkoutParams({ priceId: 'p', userId: USER, email: 'e@test.invalid', siteUrl: 'https://fa.example', customerId: 'cus_9' });
    assert.equal(params.get('customer'), 'cus_9');
    assert.equal(params.get('customer_email'), null);
  });
});

describe('tuteur : module partagé et outil de comparaison (aucun appel)', () => {
  test('ai-tutor utilise le module partagé (mêmes instructions que l’évaluation)', async () => {
    const source = read('supabase/functions/ai-tutor/index.ts');
    assert.match(source, /from "\.\.\/_shared\/tutor\.ts"/);
    assert.doesNotMatch(source, /function systemPrompt|function parseReply|function sanitizeHistory/);
    const { parseReply, sanitizeHistory, systemPrompt } = await import('../supabase/functions/_shared/tutor.ts');
    assert.match(systemPrompt('A2', 'Les pronoms'), /CEFR level is A2\. They are practising the topic: "Les pronoms"/);
    assert.deepEqual(parseReply('FR: Bonjour !\nTA: வணக்கம்'), { french: 'Bonjour !', tamil: 'வணக்கம்' });
    assert.deepEqual(parseReply('Bonjour'), { french: 'Bonjour', tamil: '' });
    assert.equal(sanitizeHistory([{ role: 'assistant', content: 'x' }]), null);
    assert.deepEqual(sanitizeHistory([{ role: 'assistant', content: 'x' }, { role: 'user', content: 'y' }]), [{ role: 'user', content: 'y' }]);
  });

  test('budget : pire cas = max_tokens atteint à chaque appel ; exécution refusée sans toutes les conditions', async () => {
    const { estimateTokens, executionRefusals, planBudget, worstCaseUsd } = await import('./tutor-eval.mjs');
    assert.ok(estimateTokens('வணக்கம்') > estimateTokens('bonjour'), 'le tamoul compte plus de jetons');
    assert.equal(worstCaseUsd('claude-opus-5-5', 1000), (1000 * 4 + 4096 * 20) / 1e6);
    const scenarios = JSON.parse(read('evals/tutor-scenarios.json')).scenarios;
    assert.equal(scenarios.length, 20);
    assert.deepEqual([...new Set(scenarios.map((s) => s.level))], ['A1', 'A2', 'B1', 'B2']);
    const plan = planBudget(scenarios);
    assert.ok(plan.worstTotalUsd < 3, `pire cas ${plan.worstTotalUsd}`);
    const env = { ANTHROPIC_API_KEY: 'cle-fictive' };
    assert.equal(executionRefusals({ args: [], env, plan }).length > 0, true, 'simulation par défaut');
    assert.equal(executionRefusals({ args: ['--execute', '--max-usd=3'], env, plan }).some((r) => r.includes('authorized-by')), true);
    assert.equal(executionRefusals({ args: ['--execute', '--authorized-by=X Y', '--max-usd=0.5'], env, plan }).some((r) => r.includes('pire cas')), true);
    assert.equal(executionRefusals({ args: ['--execute', '--authorized-by=X Y', '--max-usd=50'], env, plan }).some((r) => r.includes('20 $')), true);
    assert.equal(executionRefusals({ args: ['--execute', '--authorized-by=X Y', '--max-usd=3'], env: {}, plan }).some((r) => r.includes('ANTHROPIC_API_KEY')), true);
    assert.deepEqual(executionRefusals({ args: ['--execute', '--authorized-by=X Y', '--max-usd=3'], env, plan }), []);
  });
});

describe('scénarios de coût du tuteur (scripts/cost-scenarios.mjs, théoriques)', () => {
  test('formule : entrée × prix + sortie × prix, cache seulement pour Opus', async () => {
    const { messageCost } = await import('./cost-scenarios.mjs');
    assert.equal(messageCost('claude-opus-5-5', { input: 1500, output: 300 }), 0.012);
    assert.equal(messageCost('claude-haiku-5-5', { input: 1500, output: 300 }), 0.0003);
    assert.equal(messageCost('claude-opus-5-5', { input: 1000, output: 0, cachedShare: 0.5 }), (500 * 4 + 500 * 0.2) / 1e6);
    assert.equal(messageCost('claude-haiku-5-5', { input: 1000, output: 0, cachedShare: 0.5 }), 1000 * 0.1 / 1e6);
  });
});

describe('vérifications statiques des fonctions Edge', () => {
  const functions = ['ai-tutor', 'stripe-checkout', 'stripe-portal', 'stripe-webhook'];

  test('aucune fonction n’autorise toutes les origines (CORS « * »)', () => {
    for (const name of functions) assert.doesNotMatch(read(`supabase/functions/${name}/index.ts`), /Allow-Origin["']?\s*:\s*["']\*/, name);
  });

  test('webhook : corps brut lu avant JSON.parse, signature vérifiée avant toute écriture, état relu chez Stripe', () => {
    const source = read('supabase/functions/stripe-webhook/index.ts');
    const order = ['req.text()', 'verifyStripeSignature(', 'JSON.parse(rawBody)', 'api.stripe.com/v1/subscriptions/', '.upsert('];
    const positions = order.map((needle) => source.indexOf(needle));
    assert.ok(positions.every((p) => p >= 0), `éléments manquants : ${order.filter((_, i) => positions[i] < 0)}`);
    assert.deepEqual([...positions].sort((a, b) => a - b), positions, 'ordre incorrect');
    assert.doesNotMatch(source, /req\.json\(\)/);
  });

  test('sans clés : les fonctions de paiement répondent « désactivé » (503)', () => {
    for (const name of ['stripe-checkout', 'stripe-portal', 'stripe-webhook']) {
      assert.match(read(`supabase/functions/${name}/index.ts`), /payments[ _]disabled["'][^\n]*503/, name);
    }
  });

  test('webhook sans vérification JWT déclarée dans config.toml (authentifié par signature)', () => {
    assert.match(read('supabase/config.toml'), /\[functions\.stripe-webhook\]\s*\nverify_jwt = false/);
  });

  test('tuteur : limite par formule côté serveur (consume_tutor_message), plus de TUTOR_DAILY_LIMIT', () => {
    const source = read('supabase/functions/ai-tutor/index.ts');
    assert.match(source, /rpc\("consume_tutor_message"\)/);
    assert.doesNotMatch(source, /TUTOR_DAILY_LIMIT|increment_tutor_usage/);
  });

  test('tuteur : Opus 5.5 par défaut, seul Haiku 5.5 en option, repli serveur seulement pour Opus', () => {
    const source = read('supabase/functions/ai-tutor/index.ts');
    assert.ok(source.includes('const ALLOWED_MODELS = ["claude-opus-5-5", "claude-haiku-5-5"];'));
    assert.ok(source.includes(': "claude-opus-5-5";'), 'Opus 5.5 par défaut');
    assert.match(source, /MODEL === "claude-opus-5-5"\s+\? \{ betas: \["server-side-fallback-2026-07-01"\], fallbacks: "default"/);
    assert.ok(source.includes('model: MODEL,'));
    assert.doesNotMatch(source, /model: "claude-/, 'aucun modèle codé en dur dans la requête');
  });

  test('le site ne contient aucune clé secrète ni la clé service_role', () => {
    const files = [];
    const walk = (dir) => {
      for (const entry of readdirSync(dir)) {
        const path = join(dir, entry);
        if (statSync(path).isDirectory()) walk(path);
        else if (/\.(jsx?|json|css|html)$/.test(entry)) files.push(path);
      }
    };
    walk(fileURLToPath(new URL('../src', import.meta.url)));
    assert.ok(files.length > 50, 'fichiers du site trouvés');
    for (const file of files) {
      const source = readFileSync(file, 'utf8');
      assert.doesNotMatch(source, /sk_(live|test)_[A-Za-z0-9]{8,}|whsec_[A-Za-z0-9]{8,}|sb_secret_|SERVICE_ROLE_KEY|sk-ant-/, file);
    }
  });
});

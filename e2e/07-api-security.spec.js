// RÉEL : attaques directes sur l'API du projet TEST (PostgREST + Auth), comme le ferait un élève
// malveillant avec sa propre session ou un visiteur avec la clé publique.
import { Buffer } from 'node:buffer';
import { expect, test } from '@playwright/test';
import { accessToken, credentials, login, rest, runTestSql } from './helpers';

const { a, b } = credentials();
let tokenA;
let tokenB;

test.describe.configure({ mode: 'serial' });

test.beforeAll(async () => {
  tokenA = await accessToken(a);
  tokenB = await accessToken(b);
});

const denied = (response) => [401, 403].includes(response.status);

test('isolation en lecture : A ne voit jamais les lignes de B', async () => {
  expect((await rest('profiles?select=id', { token: tokenA })).body).toEqual([{ id: a.id }]);
  expect((await rest(`profiles?id=eq.${b.id}&select=id`, { token: tokenA })).body).toEqual([]);
  expect((await rest(`lesson_progress?user_id=eq.${b.id}`, { token: tokenA })).body).toEqual([]);
  expect((await rest('subscriptions?select=user_id', { token: tokenA })).body).toEqual([{ user_id: a.id }]);
  expect((await rest(`tutor_usage?user_id=eq.${b.id}`, { token: tokenA })).body).toEqual([]);
});

test('écritures interdites : profil d’autrui, abonnement, quotas, progression, formules', async () => {
  const pirate = await rest(`profiles?id=eq.${b.id}`, { token: tokenA, method: 'PATCH', body: { full_name: 'pirate' }, prefer: 'return=representation' });
  expect(pirate.body).toEqual([]); // RLS : aucune ligne touchée
  expect((await rest('profiles?select=full_name', { token: tokenB })).body).toEqual([{ full_name: 'Élève E2E B' }]);

  const attempts = [
    rest(`profiles?id=eq.${a.id}`, { token: tokenA, method: 'PATCH', body: { id: b.id } }),
    rest(`profiles?id=eq.${a.id}`, { token: tokenA, method: 'PATCH', body: { created_at: '2000-01-01' } }),
    rest(`subscriptions?user_id=eq.${a.id}`, { token: tokenA, method: 'PATCH', body: { status: 'active', current_period_end: '2999-01-01' } }),
    rest('subscriptions', { token: tokenA, method: 'POST', body: { user_id: a.id, plan_id: 'premium', status: 'active' } }),
    rest(`subscriptions?user_id=eq.${a.id}`, { token: tokenA, method: 'DELETE' }),
    rest('tutor_usage', { token: tokenA, method: 'POST', body: { user_id: a.id, count: -1000 } }),
    rest(`tutor_usage?user_id=eq.${a.id}`, { token: tokenA, method: 'PATCH', body: { count: 0 } }),
    rest('lesson_progress', { token: tokenA, method: 'POST', body: { user_id: a.id, level: 'B2', lesson_id: 1, score: 9, total: 9 } }),
    rest(`lesson_progress?user_id=eq.${a.id}`, { token: tokenA, method: 'DELETE' }),
    rest('plans?id=eq.free', { token: tokenA, method: 'PATCH', body: { tutor_daily_limit: 1000 } }),
    rest('profiles', { token: tokenA, method: 'POST', body: { id: a.id } })
  ];
  for (const response of await Promise.all(attempts)) expect(denied(response), JSON.stringify(response.body)).toBe(true);
});

test('fonctions internes et accès visiteur refusés', async () => {
  for (const response of [
    await rest('rpc/effective_plan_id', { token: tokenA, method: 'POST', body: { p_user: b.id } }),
    await rest('rpc/start_trial', { token: tokenA, method: 'POST', body: {} }),
    await rest('rpc/handle_new_user', { token: tokenA, method: 'POST', body: {} })
  ]) expect([401, 403, 404]).toContain(response.status);

  for (const path of ['profiles', 'subscriptions', 'lesson_progress', 'tutor_usage']) {
    expect(denied(await rest(path)), path).toBe(true);
  }
  const calls = {
    my_entitlements: {},
    consume_tutor_message: {},
    delete_my_account: {},
    save_lesson_result: { p_level: 'A1', p_lesson_id: 1, p_score: 1, p_total: 1 } // vrais arguments : on teste le droit, pas la signature
  };
  for (const [fn, body] of Object.entries(calls)) {
    const response = await rest(`rpc/${fn}`, { method: 'POST', body });
    expect(denied(response), `${fn} -> ${response.status} ${JSON.stringify(response.body)}`).toBe(true);
  }
  expect((await rest('plans?select=id&order=sort_order')).body).toEqual([{ id: 'free' }, { id: 'premium' }]);
});

test('jeton falsifié (sub de B dans le jeton de A) : rejeté', async () => {
  const [header, payload, signature] = tokenA.split('.');
  const claims = JSON.parse(Buffer.from(payload, 'base64url').toString());
  const forged = [header, Buffer.from(JSON.stringify({ ...claims, sub: b.id })).toString('base64url'), signature].join('.');
  const response = await rest('profiles?select=id', { token: forged });
  expect(response.status).toBe(401);
});

test('quota du tuteur sous 40 requêtes simultanées : exactement 30 acceptées (essai premium)', async () => {
  const results = await Promise.all(Array.from({ length: 40 }, () =>
    rest('rpc/consume_tutor_message', { token: tokenA, method: 'POST', body: {} })));
  const rows = results.map((r) => (Array.isArray(r.body) ? r.body[0] : r.body));
  expect(results.every((r) => r.status === 200)).toBe(true);
  expect(rows.filter((r) => r.allowed)).toHaveLength(30);
  expect(new Set(rows.filter((r) => r.allowed).map((r) => r.used)).size).toBe(30); // compteurs 1..30, aucun doublon
  expect(Math.max(...rows.map((r) => r.used))).toBe(30);

  // Ancienne fonction encore exposée : elle n'augmente que son propre compteur, sans rouvrir de quota.
  await rest('rpc/increment_tutor_usage', { token: tokenA, method: 'POST', body: {} });
  const after = await rest('rpc/consume_tutor_message', { token: tokenA, method: 'POST', body: {} });
  expect(after.body[0].allowed).toBe(false);

  // Isolation : B n'est pas touché
  const entB = await rest('rpc/my_entitlements', { token: tokenB, method: 'POST', body: {} });
  expect(entB.body[0]).toMatchObject({ plan_id: 'premium', tutor_used_today: 0 });
});

// Remet l'essai de A après les tests qui le font expirer : aucun autre fichier ne doit en dépendre.
test.afterAll(() => {
  runTestSql(`update public.subscriptions set trial_ends_at = now() + interval '1 month' where user_id = '${a.id}';`);
});

test('fin d’essai (date passée en base) : formule gratuite, A2–B2 verrouillés, tuteur refusé', async ({ page }) => {
  runTestSql(`update public.subscriptions set trial_ends_at = now() - interval '1 second' where user_id = '${a.id}';`);
  const ent = await rest('rpc/my_entitlements', { token: tokenA, method: 'POST', body: {} });
  expect(ent.body[0]).toMatchObject({ plan_id: 'free', is_trial: false, levels: ['A1'], tutor_daily_limit: 3 });
  const consume = await rest('rpc/consume_tutor_message', { token: tokenA, method: 'POST', body: {} });
  expect(consume.body[0]).toMatchObject({ allowed: false, daily_limit: 3 });

  await login(page, a);
  await expect(page.getByText(/இலவசத் திட்டம்: A1 நிலை/)).toBeVisible();
  await page.goto('/cours/B1/1');
  await expect(page.getByRole('heading', { name: /B1 நிலை பிரீமியம்/ })).toBeVisible();
  await page.goto('/cours/A1/1');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible(); // A1 reste ouvert
});

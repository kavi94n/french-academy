// Exécution RÉELLE des migrations dans un PostgreSQL local en mémoire (PGlite), sans réseau.
// Run: npm run test:db
//
// Environnement reproduit (minimal) de Supabase :
//   - rôles anon, authenticated, service_role ;
//   - schéma auth avec auth.users et auth.uid() (même définition que Supabase : lit le « sub »
//     des claims JWT placés dans request.jwt.claims, comme le fait PostgREST) ;
//   - privilèges par défaut du schéma public tels que CONSTATÉS sur french-academy-test
//     (PostgreSQL 17.12, 21/11/2026, pg_default_acl du propriétaire postgres) :
//       tables    : anon, authenticated, service_role = Dxtm (TRUNCATE, REFERENCES, TRIGGER, MAINTAIN)
//                   — ni SELECT, ni INSERT, ni UPDATE, ni DELETE ;
//       fonctions : EXECUTE pour postgres seulement (rien pour PUBLIC, anon ni authenticated) ;
//       séquences : postgres seulement.
//     Les anciens projets Supabase accordaient tout (arwdDxtm) : variante « legacy », utilisée
//     seulement pour documenter le risque E1 de la migration initiale sur ces projets.
// Chaque requête d'élève est jouée dans une transaction avec SET LOCAL ROLE + claims, puis annulée
// ou validée selon le test. Limites : voir le rapport (PostgreSQL 18 ici, 17 sur Supabase ;
// pas de GoTrue ni de PostgREST réels).
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { after, before, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { PGlite } from '@electric-sql/pglite';
import { restoreHistorySql } from './backup-test.mjs';
import { assertReadOnly } from './query-test.mjs';
import { openModules } from './vite-load.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const migration = (name) => readFileSync(new URL(`../supabase/migrations/${name}`, import.meta.url), 'utf8');
const INIT = migration('20261119000000_init.sql');
// TEST_HARDENING_FILE sert uniquement au contrôle des tests (copies volontairement cassées, hors du
// projet) : les migrations elles-mêmes ne sont jamais modifiées.
const HARDENING = process.env.TEST_HARDENING_FILE
  ? readFileSync(process.env.TEST_HARDENING_FILE, 'utf8')
  : migration('20261122000000_hardening.sql');
const GRANTS = process.env.TEST_GRANTS_FILE
  ? readFileSync(process.env.TEST_GRANTS_FILE, 'utf8')
  : migration('20261123000000_api_grants.sql');
// Migrations suivantes, appliquées dans l'ordre après les droits (sauf withLater: false).
const LATER_NAMES = [
  '20261124000000_delete_account.sql', '20261125000000_subscriptions.sql', '20261126000000_subscriptions_index.sql',
  '20261127000000_beta_invites.sql', '20261128000000_launch_offer.sql', '20261129000000_assessment_results.sql',
  '20261130000000_review_items.sql', '20261201000000_error_reports.sql', '20261202000000_formules_lancement.sql',
  '20261203000000_minutes_ia.sql', '20261216000000_phrase_series.sql', '20261217000000_vocab_progress.sql',
  '20261217010000_writing_submissions.sql', '20261218000000_server_account_deletion.sql'
];
// Retire aux élèves l'appel direct à delete_my_account() : la suppression passe par la fonction Edge.
const SERVER_DELETION = '20261218000000_server_account_deletion.sql';
const LATER = LATER_NAMES.map(migration);

const A = '11111111-1111-4111-8111-111111111111';
const B = '22222222-2222-4222-8222-222222222222';

const SUPABASE_SHIM = `
  create role anon nologin;
  create role authenticated nologin;
  create role service_role nologin bypassrls;
  create schema auth;
  create table auth.users (
    id uuid primary key,
    email text,
    raw_user_meta_data jsonb not null default '{}'::jsonb,
    created_at timestamptz not null default now()
  );
  create function auth.uid() returns uuid language sql stable as $$
    select coalesce(
      nullif(current_setting('request.jwt.claim.sub', true), ''),
      (nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'sub')
    )::uuid
  $$;
  grant usage on schema public, auth to anon, authenticated, service_role;
  grant execute on function auth.uid() to anon, authenticated, service_role;
`;

// Privilèges par défaut constatés sur french-academy-test (voir l'en-tête).
const SUPABASE_DEFAULTS = `
  alter default privileges for role postgres in schema public
    grant truncate, references, trigger, maintain on tables to anon, authenticated, service_role;
  alter default privileges for role postgres in schema public revoke execute on functions from public;
`;
// Anciens projets Supabase : tout est accordé, la RLS seule fait le tri.
const LEGACY_DEFAULTS = `
  alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
  alter default privileges in schema public grant all on functions to anon, authenticated, service_role;
  alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;
`;

async function freshDatabase({ withInit = true, withHardening = true, withGrants = true, withLater = withGrants, without = [], defaults = 'supabase' } = {}) {
  const db = new PGlite();
  await db.exec(SUPABASE_SHIM);
  await db.exec(defaults === 'legacy' ? LEGACY_DEFAULTS : SUPABASE_DEFAULTS);
  if (withInit) await db.exec(INIT);
  if (withHardening) await db.exec(HARDENING);
  if (withGrants) await db.exec(GRANTS);
  if (withLater) for (const name of LATER_NAMES) if (!without.includes(name)) await db.exec(migration(name));
  return db;
}

// Joue `fn` comme un élève (role + claims JWT), dans une transaction annulée à la fin.
async function as(db, { role = 'authenticated', sub = null }, fn, { commit = false } = {}) {
  await db.exec('begin');
  try {
    await db.exec(`set local role ${role}`);
    await db.query("select set_config('request.jwt.claims', $1, true)", [JSON.stringify(sub ? { sub, role } : { role })]);
    const result = await fn((sql, params) => db.query(sql, params));
    await db.exec(commit ? 'commit' : 'rollback');
    return result;
  } catch (error) {
    await db.exec('rollback');
    throw error;
  }
}

// Ce que fait le service de connexion quand delete-account supprime un compte.
const deleteUser = (db, id) => db.query('delete from auth.users where id = $1', [id]);

const student = (sub) => ({ role: 'authenticated', sub });
const anon = { role: 'anon' };

async function expectError(promise, code) {
  await assert.rejects(promise, (error) => {
    assert.equal(error.code, code, `code attendu ${code}, reçu ${error.code} : ${error.message}`);
    return true;
  });
}

async function signup(db, id, meta) {
  await db.query('insert into auth.users (id, email, raw_user_meta_data) values ($1, $2, $3)',
    [id, `${id.slice(0, 4)}@test.invalid`, JSON.stringify(meta)]);
  return (await db.query('select full_name, gender, date_of_birth, phone, current_level from public.profiles where id = $1', [id])).rows[0];
}

const save = (q, level, lessonId, score, total) =>
  q('select public.save_lesson_result($1, $2, $3, $4) as improved', [level, lessonId, score, total])
    .then((r) => r.rows[0].improved);

// =====================================================================================

describe('migrations exécutées dans PostgreSQL', () => {
  let db;
  before(async () => { db = await freshDatabase(); });
  after(async () => { await db.close(); });

  test('les deux migrations s’exécutent dans l’ordre, et la correction est réexécutable', async () => {
    await db.exec(HARDENING); // seconde application : aucune erreur
    const version = (await db.query('select version()')).rows[0].version;
    assert.match(version, /PostgreSQL/);
  });

  test('toutes les migrations du dossier sont testées, dans l’ordre', () => {
    assert.deepEqual(readdirSync(new URL('../supabase/migrations/', import.meta.url)).sort(),
      ['20261119000000_init.sql', '20261122000000_hardening.sql', '20261123000000_api_grants.sql', ...LATER_NAMES]);
  });

  test('tables créées, RLS active', async () => {
    const { rows } = await db.query(`
      select c.relname, c.relrowsecurity from pg_class c join pg_namespace n on n.oid = c.relnamespace
      where n.nspname = 'public' and c.relkind = 'r' order by 1`);
    assert.deepEqual(rows, [
      { relname: 'app_settings', relrowsecurity: true },
      { relname: 'assessment_results', relrowsecurity: true },
      { relname: 'beta_invites', relrowsecurity: true },
      { relname: 'error_reports', relrowsecurity: true },
      { relname: 'lesson_progress', relrowsecurity: true },
      { relname: 'plans', relrowsecurity: true },
      { relname: 'profiles', relrowsecurity: true },
      { relname: 'review_items', relrowsecurity: true },
      { relname: 'subscriptions', relrowsecurity: true },
      { relname: 'tutor_usage', relrowsecurity: true },
      { relname: 'vocab_progress', relrowsecurity: true },
      { relname: 'writing_submissions', relrowsecurity: true }
    ]);
  });

  test('règles RLS : lecture seule partout sauf le profil ; plans lisibles par tous, le reste par son propriétaire', async () => {
    const { rows } = await db.query(`
      select tablename, policyname, cmd, roles::text as roles, qual from pg_policies
      where schemaname = 'public' order by tablename, policyname`);
    assert.deepEqual(rows.map((r) => [r.tablename, r.policyname, r.cmd]), [
      ['assessment_results', 'assessment_results_select_own', 'SELECT'],
      ['error_reports', 'error_reports_select_own', 'SELECT'],
      ['lesson_progress', 'progress_select_own', 'SELECT'],
      ['plans', 'plans_select_active', 'SELECT'],
      ['profiles', 'profiles_select_own', 'SELECT'],
      ['profiles', 'profiles_update_own', 'UPDATE'],
      ['review_items', 'review_items_select_own', 'SELECT'],
      ['subscriptions', 'subscriptions_select_own', 'SELECT'],
      ['tutor_usage', 'tutor_usage_select_own', 'SELECT'],
      ['vocab_progress', 'vocab_progress_select_own', 'SELECT'],
      ['writing_submissions', 'writing_submissions_select_own', 'SELECT']
    ]);
    const plans = rows.find((r) => r.policyname === 'plans_select_active');
    assert.equal(plans.roles, '{anon,authenticated}');
    assert.equal(plans.qual, 'is_active');
    for (const row of rows.filter((r) => r !== plans)) {
      assert.equal(row.roles, '{authenticated}', row.policyname);
      assert.match(row.qual, /SELECT auth\.uid\(\)/, row.policyname); // (select auth.uid())
    }
  });

  test('fonctions : SECURITY DEFINER avec search_path vide, droits d’exécution corrects', async () => {
    const { rows } = await db.query(`
      select p.proname, p.prosecdef, p.proconfig::text as config,
             has_function_privilege('anon', p.oid, 'execute') as anon,
             has_function_privilege('authenticated', p.oid, 'execute') as authenticated,
             pg_get_function_result(p.oid) as result
      from pg_proc p join pg_namespace n on n.oid = p.pronamespace
      where n.nspname = 'public' order by 1`);
    const byName = Object.fromEntries(rows.map((r) => [r.proname, r]));
    assert.deepEqual(Object.keys(byName),
      ['assessment_skills_ok', 'consume_tutor_message', 'delete_my_account', 'effective_plan_id', 'enforce_beta_invite', 'handle_new_user',
        'increment_tutor_usage', 'launch_offer', 'launch_offer_active', 'my_entitlements', 'phrase_skills_ok', 'record_review_mistake',
        'record_review_result', 'record_vocab_result', 'remove_review_item', 'save_assessment_result', 'save_lesson_result',
        'save_writing_submission', 'setting_timestamp', 'start_trial', 'submit_error_report', 'touch_updated_at']);
    for (const name of ['record_review_mistake', 'record_review_result', 'record_vocab_result', 'remove_review_item', 'save_writing_submission', 'submit_error_report']) {
      assert.deepEqual([byName[name].anon, byName[name].authenticated, byName[name].prosecdef], [false, true, true], name);
    }
    assert.deepEqual([byName.phrase_skills_ok.anon, byName.phrase_skills_ok.authenticated, byName.phrase_skills_ok.prosecdef], [false, false, true], 'phrase_skills_ok');
    assert.deepEqual([byName.save_assessment_result.anon, byName.save_assessment_result.authenticated], [false, true], 'save_assessment_result');
    assert.deepEqual([byName.assessment_skills_ok.anon, byName.assessment_skills_ok.authenticated], [false, false], 'assessment_skills_ok');
    assert.equal(byName.save_assessment_result.prosecdef, true);
    assert.equal(byName.assessment_skills_ok.prosecdef, true);
    assert.deepEqual([byName.launch_offer.anon, byName.launch_offer.authenticated], [true, true], 'état public de l’offre');
    for (const name of ['consume_tutor_message', 'my_entitlements']) {
      assert.deepEqual([byName[name].anon, byName[name].authenticated], [false, true], name);
    }
    for (const name of ['delete_my_account', 'effective_plan_id', 'enforce_beta_invite', 'launch_offer_active', 'setting_timestamp', 'start_trial']) {
      assert.deepEqual([byName[name].anon, byName[name].authenticated], [false, false], name);
    }
    for (const name of ['consume_tutor_message', 'delete_my_account', 'effective_plan_id', 'enforce_beta_invite', 'handle_new_user',
      'increment_tutor_usage', 'launch_offer', 'launch_offer_active', 'my_entitlements', 'save_lesson_result', 'setting_timestamp', 'start_trial']) {
      assert.equal(byName[name].prosecdef, true, name);
    }
    for (const row of rows) assert.equal(row.config, '{"search_path=\\"\\""}', row.proname);
    assert.equal(byName.save_lesson_result.result, 'boolean');
    assert.deepEqual([byName.save_lesson_result.anon, byName.save_lesson_result.authenticated], [false, true]);
    assert.deepEqual([byName.increment_tutor_usage.anon, byName.increment_tutor_usage.authenticated], [false, true]);
    for (const name of ['handle_new_user', 'touch_updated_at']) {
      assert.deepEqual([byName[name].anon, byName[name].authenticated], [false, false], name);
    }
  });

  test('déclencheurs en place', async () => {
    const { rows } = await db.query(`
      select tgname, tgrelid::regclass::text as tbl from pg_trigger where not tgisinternal order by 1`);
    assert.deepEqual(rows, [
      { tgname: 'on_auth_user_beta_invite', tbl: 'auth.users' },
      { tgname: 'on_auth_user_created', tbl: 'auth.users' },
      { tgname: 'on_auth_user_created_trial', tbl: 'auth.users' },
      { tgname: 'profiles_touch_updated_at', tbl: 'profiles' },
      { tgname: 'subscriptions_touch_updated_at', tbl: 'subscriptions' }
    ]);
  });

  test('droits de table : anon n’a rien, authenticated lit seulement (et modifie 5 colonnes du profil)', async () => {
    const { rows } = await db.query(`
      select t.tbl, r.role, p.priv, has_table_privilege(r.role, ('public.' || t.tbl)::regclass, p.priv) as granted
      from (values ('profiles'), ('lesson_progress'), ('tutor_usage')) t(tbl)
      cross join (values ('anon'), ('authenticated')) r(role)
      cross join (values ('SELECT'), ('INSERT'), ('UPDATE'), ('DELETE'), ('TRUNCATE'), ('REFERENCES'), ('TRIGGER'), ('MAINTAIN')) p(priv)
      where has_table_privilege(r.role, ('public.' || t.tbl)::regclass, p.priv)`);
    assert.deepEqual(rows.map((r) => `${r.role} ${r.priv} ${r.tbl}`).sort(), [
      'authenticated SELECT lesson_progress',
      'authenticated SELECT profiles',
      'authenticated SELECT tutor_usage'
    ]);
    const columns = (await db.query(`
      select column_name from information_schema.column_privileges
      where table_schema = 'public' and table_name = 'profiles' and grantee = 'authenticated'
        and privilege_type = 'UPDATE' order by 1`)).rows.map((r) => r.column_name);
    assert.deepEqual(columns, ['current_level', 'date_of_birth', 'full_name', 'gender', 'phone']);
  });
});

// =====================================================================================

describe('inscription (handle_new_user)', () => {
  let db;
  before(async () => { db = await freshDatabase(); });
  after(async () => { await db.close(); });

  test('métadonnées valides copiées dans le profil', async () => {
    const profile = await signup(db, '30000000-0000-4000-8000-000000000001',
      { full_name: 'Kavi', gender: 'female', date_of_birth: '2001-04-12', phone: '+33 6 12 34 56 78' });
    assert.equal(profile.full_name, 'Kavi');
    assert.equal(profile.gender, 'female');
    assert.equal(profile.date_of_birth.toISOString().slice(0, 10), '2001-04-12');
    assert.equal(profile.phone, '+33 6 12 34 56 78');
    assert.equal(profile.current_level, 'A1');
  });

  const nextYear = `${new Date().getUTCFullYear() + 1}-01-01`;
  const cases = [
    ['champs vides', { full_name: '', gender: '', date_of_birth: '', phone: '' }, {}],
    ['aucune métadonnée', {}, {}],
    ['genre « Male »', { gender: 'Male' }, {}],
    ['genre inconnu', { gender: 'robot' }, {}],
    ['date impossible 2025-02-30', { date_of_birth: '2025-02-30' }, {}],
    ['date au format 31/12/2000', { date_of_birth: '31/12/2000' }, {}],
    ['date illisible', { date_of_birth: 'pas une date' }, {}],
    ['date avant 1900', { date_of_birth: '1899-12-31' }, {}],
    ['date future', { date_of_birth: nextYear }, {}],
    ['nom et téléphone trop longs', { full_name: 'x'.repeat(300), phone: '9'.repeat(50) },
      { full_name: 'x'.repeat(100), phone: '9'.repeat(30) }],
    ['espaces autour du nom tamoul', { full_name: '  கவி  ' }, { full_name: 'கவி' }],
    ['valeurs non textuelles', { gender: 42, date_of_birth: true, full_name: 7 }, { full_name: '7' }]
  ];
  cases.forEach(([label, meta, expected], index) => {
    test(`métadonnée invalide, compte créé quand même : ${label}`, async () => {
      const id = `40000000-0000-4000-8000-${String(index).padStart(12, '0')}`;
      const profile = await signup(db, id, meta);
      assert.ok(profile, 'profil créé');
      assert.deepEqual(
        { full_name: profile.full_name, gender: profile.gender, date_of_birth: profile.date_of_birth, phone: profile.phone },
        { full_name: null, gender: null, date_of_birth: null, phone: null, ...expected });
    });
  });
});

// =====================================================================================

describe('save_lesson_result avec deux élèves', () => {
  let db;
  before(async () => {
    db = await freshDatabase();
    await signup(db, A, { full_name: 'Élève A' });
    await signup(db, B, { full_name: 'Élève B' });
  });
  after(async () => { await db.close(); });

  const commitAs = (sub, fn) => as(db, student(sub), fn, { commit: true });
  const progressOf = async (sub) =>
    (await db.query('select level, lesson_id, score, total, completed_at from public.lesson_progress where user_id = $1 order by level, lesson_id', [sub])).rows;

  test('scores croissants enregistrés, scores inférieurs ou égaux ignorés', async () => {
    assert.equal(await commitAs(A, (q) => save(q, 'A1', 3, 2, 5)), true);  // première fois
    assert.equal(await commitAs(A, (q) => save(q, 'A1', 3, 4, 5)), true);  // meilleur
    const best = (await progressOf(A))[0];
    assert.equal(await commitAs(A, (q) => save(q, 'A1', 3, 3, 5)), false); // moins bon
    assert.equal(await commitAs(A, (q) => save(q, 'A1', 3, 4, 5)), false); // égal
    assert.equal(await commitAs(A, (q) => save(q, 'A1', 3, 0, 5)), false);
    const kept = (await progressOf(A))[0];
    assert.equal(kept.score, 4);
    assert.equal(kept.total, 5);
    assert.equal(kept.completed_at.getTime(), best.completed_at.getTime(), 'date du meilleur score conservée');
    assert.equal(await commitAs(A, (q) => save(q, 'A1', 3, 5, 5)), true);
    assert.equal((await progressOf(A))[0].score, 5);
  });

  test('l’élève B a sa propre progression, sans toucher à celle de A', async () => {
    assert.equal(await commitAs(B, (q) => save(q, 'A1', 3, 1, 5)), true);
    assert.equal((await progressOf(A))[0].score, 5);
    assert.equal((await progressOf(B))[0].score, 1);
  });

  test('chaque élève ne lit que sa propre progression', async () => {
    const rowsA = await as(db, student(A), (q) => q('select user_id, score from public.lesson_progress').then((r) => r.rows));
    const rowsB = await as(db, student(B), (q) => q('select user_id, score from public.lesson_progress').then((r) => r.rows));
    assert.deepEqual(rowsA, [{ user_id: A, score: 5 }]);
    assert.deepEqual(rowsB, [{ user_id: B, score: 1 }]);
  });

  const invalid = [
    ['niveau C1', ['C1', 1, 1, 5]], ['niveau en minuscules', ['a1', 1, 1, 5]],
    ['leçon 0', ['A1', 0, 1, 5]], ['leçon 501', ['A1', 501, 1, 5]],
    ['total 0', ['A1', 1, 0, 0]], ['total 101', ['A1', 1, 1, 101]],
    ['score négatif', ['A1', 1, -1, 5]], ['score supérieur au total', ['A1', 1, 6, 5]],
    ['niveau nul', [null, 1, 1, 5]], ['leçon nulle', ['A1', null, 1, 5]],
    ['score nul', ['A1', 1, null, 5]], ['total nul', ['A1', 1, 1, null]]
  ];
  for (const [label, args] of invalid) {
    test(`valeur invalide refusée (22023) : ${label}`, async () => {
      await expectError(as(db, student(A), (q) => save(q, ...args)), '22023');
    });
  }

  test('aucune ligne créée par les appels invalides', async () => {
    assert.equal((await progressOf(A)).length, 1);
  });

  test('sans identité : refus « not authenticated » (28000) ; visiteur anon : exécution refusée (42501)', async () => {
    await expectError(as(db, student(null), (q) => save(q, 'A1', 1, 1, 5)), '28000');
    await expectError(as(db, anon, (q) => save(q, 'A1', 1, 1, 5)), '42501');
  });

  test('l’ancien chemin d’écriture directe (upsert du frontend) est refusé', async () => {
    await expectError(as(db, student(A), (q) => q(
      `insert into public.lesson_progress (user_id, level, lesson_id, score, total)
       values ($1, 'A1', 9, 999, 999) on conflict (user_id, level, lesson_id) do update set score = excluded.score`, [A])), '42501');
    await expectError(as(db, student(A), (q) => q("update public.lesson_progress set score = 100 where user_id = $1", [A])), '42501');
    await expectError(as(db, student(A), (q) => q('delete from public.lesson_progress where user_id = $1', [A])), '42501');
    await expectError(as(db, student(A), (q) => q('truncate public.lesson_progress')), '42501');
    assert.equal((await progressOf(A))[0].score, 5);
  });

  test('toutes les vraies leçons (209) sont acceptées par la fonction', async () => {
    const vite = await openModules();
    let count = 0;
    try {
      const { lessonsByLevel } = await vite.load('/src/data/lessons.js');
      await as(db, student(A), async (q) => {
        for (const [level, lessons] of Object.entries(lessonsByLevel)) {
          for (const lesson of lessons) {
            assert.equal(typeof await save(q, level, lesson.id, lesson.quiz.length, lesson.quiz.length), 'boolean');
            count += 1;
          }
        }
      }); // transaction annulée : ces essais ne restent pas en base
    } finally {
      await vite.close();
    }
    assert.ok(count >= 200, `${count} leçons`);
  });
});

// =====================================================================================

describe('profils et compteur du tuteur', () => {
  let db;
  before(async () => {
    db = await freshDatabase();
    await signup(db, A, { full_name: 'Élève A' });
    await signup(db, B, { full_name: 'Élève B' });
  });
  after(async () => { await db.close(); });

  test('lecture et modification limitées à son propre profil', async () => {
    const seen = await as(db, student(A), (q) => q('select id from public.profiles').then((r) => r.rows));
    assert.deepEqual(seen, [{ id: A }]);
    const touched = await as(db, student(A), (q) =>
      q("update public.profiles set full_name = 'piraté' where id = $1", [B]).then((r) => r.affectedRows));
    assert.equal(touched, 0);
    assert.equal((await db.query('select full_name from public.profiles where id = $1', [B])).rows[0].full_name, 'Élève B');
  });

  test('changement de niveau (Dashboard) accepté, updated_at tenu à jour par la base', async () => {
    const before = (await db.query('select updated_at from public.profiles where id = $1', [A])).rows[0].updated_at;
    const row = await as(db, student(A), (q) =>
      q("update public.profiles set current_level = 'B1' where id = $1 returning current_level, updated_at", [A])
        .then((r) => r.rows[0]), { commit: true });
    assert.equal(row.current_level, 'B1');
    assert.ok(row.updated_at > before);
  });

  test('colonnes protégées et contraintes du profil', async () => {
    await expectError(as(db, student(A), (q) => q("update public.profiles set created_at = now() - interval '10 years' where id = $1", [A])), '42501');
    await expectError(as(db, student(A), (q) => q("update public.profiles set updated_at = now() where id = $1", [A])), '42501');
    await expectError(as(db, student(A), (q) => q('update public.profiles set id = $2 where id = $1', [A, B])), '42501');
    await expectError(as(db, student(A), (q) => q('update public.profiles set full_name = $2 where id = $1', [A, 'y'.repeat(101)])), '23514');
    await expectError(as(db, student(A), (q) => q('update public.profiles set phone = $2 where id = $1', [A, '1'.repeat(31)])), '23514');
    await expectError(as(db, student(A), (q) => q("update public.profiles set date_of_birth = current_date + 1 where id = $1", [A])), '23514');
    await expectError(as(db, student(A), (q) => q("update public.profiles set date_of_birth = '1899-12-31' where id = $1", [A])), '23514');
    await expectError(as(db, student(A), (q) => q("update public.profiles set gender = 'robot' where id = $1", [A])), '23514');
    await expectError(as(db, student(A), (q) => q("update public.profiles set current_level = 'C2' where id = $1", [A])), '23514');
    await expectError(as(db, student(A), (q) => q("insert into public.profiles (id) values ($1)", ['50000000-0000-4000-8000-000000000000'])), '42501');
    await expectError(as(db, student(A), (q) => q('delete from public.profiles where id = $1', [A])), '42501');
  });

  test('valeurs légitimes du profil acceptées', async () => {
    await as(db, student(A), (q) => q(
      "update public.profiles set full_name = $2, phone = $3, date_of_birth = '1990-06-15', gender = 'prefer_not_to_say' where id = $1",
      [A, 'அ'.repeat(100), '+91 98765 43210']));
  });

  test('compteur du tuteur : par élève, écriture uniquement par la fonction', async () => {
    const inc = (sub) => as(db, student(sub), (q) => q('select public.increment_tutor_usage() as n').then((r) => r.rows[0].n), { commit: true });
    assert.equal(await inc(A), 1);
    assert.equal(await inc(A), 2);
    assert.equal(await inc(B), 1);
    const seenByA = await as(db, student(A), (q) => q('select user_id, count from public.tutor_usage').then((r) => r.rows));
    assert.deepEqual(seenByA, [{ user_id: A, count: 2 }]);
    await expectError(as(db, student(A), (q) => q('insert into public.tutor_usage (user_id, count) values ($1, 0)', [A])), '42501');
    await expectError(as(db, student(A), (q) => q('update public.tutor_usage set count = 0')), '42501');
    await expectError(as(db, anon, (q) => q('select public.increment_tutor_usage()')), '42501');
  });

  test('visiteur anon : aucune table lisible', async () => {
    for (const table of ['profiles', 'lesson_progress', 'tutor_usage']) {
      await expectError(as(db, anon, (q) => q(`select * from public.${table}`)), '42501');
    }
  });

  test('suppression d’un compte : ses données partent avec lui, celles de l’autre restent', async () => {
    await as(db, student(A), (q) => save(q, 'A2', 1, 3, 4), { commit: true });
    await as(db, student(B), (q) => save(q, 'A2', 1, 2, 4), { commit: true });
    await db.query('delete from auth.users where id = $1', [A]);
    const left = async (table, column) => (await db.query(`select ${column} as id from public.${table} order by 1`)).rows.map((r) => r.id);
    assert.deepEqual(await left('profiles', 'id'), [B]);
    assert.deepEqual(await left('lesson_progress', 'user_id'), [B]);
    assert.deepEqual(await left('tutor_usage', 'user_id'), [B]);
  });
});

// =====================================================================================

describe('constats sur la migration initiale seule (avant correction)', () => {
  test('E1 confirmé sur les anciens projets (tout accordé par défaut) : un élève peut écrire n’importe quel score', async () => {
    const db = await freshDatabase({ withHardening: false, withGrants: false, defaults: 'legacy' });
    try {
      await signup(db, A, {});
      await as(db, student(A), (q) => q(
        "insert into public.lesson_progress (user_id, level, lesson_id, score, total) values ($1, 'A1', 2000000000, 999, 999)", [A]));
    } finally {
      await db.close();
    }
  });

  test('E1 sur un projet récent (privilèges constatés) : l’écriture directe était déjà refusée, faute de droit INSERT', async () => {
    const db = await freshDatabase({ withHardening: false, withGrants: false });
    try {
      await signup(db, A, {});
      await expectError(as(db, student(A), (q) => q(
        "insert into public.lesson_progress (user_id, level, lesson_id, score, total) values ($1, 'A1', 1, 1, 1)", [A])), '42501');
    } finally {
      await db.close();
    }
  });

  test('M1 confirmé : sans la correction, une date invalide bloque l’inscription', async () => {
    const db = await freshDatabase({ withHardening: false, withGrants: false });
    try {
      await expectError(signup(db, A, { date_of_birth: '2025-02-30' }), '22008');
    } finally {
      await db.close();
    }
  });

  test('M4 (reste ouvert) : la reprise des profils de la migration initiale échoue sur une donnée invalide', async () => {
    const db = await freshDatabase({ withInit: false, withHardening: false, withGrants: false });
    try {
      await db.query("insert into auth.users (id, raw_user_meta_data) values ($1, '{\"date_of_birth\": \"2025-02-30\"}')", [A]);
      await expectError(db.exec(INIT), '22008');
    } finally {
      await db.close();
    }
  });
});

// =====================================================================================

describe('script de tests fonctionnels destiné à Supabase TEST (supabase/verification/tests-fonctionnels-test.sql)', () => {
  const SCRIPT = readFileSync(new URL('../supabase/verification/tests-fonctionnels-test.sql', import.meta.url), 'utf8');

  test('le script réussit sur les deux migrations et ne laisse aucune donnée (ROLLBACK)', async () => {
    const db = await freshDatabase();
    try {
      const results = await db.exec(SCRIPT);
      const success = results.flatMap((r) => r.rows).find((row) => row.resultat);
      assert.equal(success?.resultat, 'TOUS LES TESTS FONCTIONNELS RÉUSSIS');
      for (const table of ['auth.users', 'public.profiles', 'public.lesson_progress', 'public.tutor_usage']) {
        assert.equal((await db.query(`select count(*)::int as n from ${table}`)).rows[0].n, 0, table);
      }
      assert.equal((await db.query('select current_user as u')).rows[0].u, 'postgres');
    } finally {
      await db.close();
    }
  });

  test('le script détecte l’absence de la migration de correction', async () => {
    const db = await freshDatabase({ withHardening: false });
    try {
      // Sans la correction, le script s'arrête dès les contrôles de droits (TRUNCATE encore accordé,
      // retiré par hardening), avant même l'inscription piégée.
      await assert.rejects(db.exec(SCRIPT), /ÉCHEC G03 : authenticated a le droit TRUNCATE/);
    } finally {
      await db.close();
    }
  });

  test('le script est une seule transaction annulée, sans commit', () => {
    const statements = SCRIPT.replace(/--[^\n]*/g, '').replace(/\$\$[\s\S]*?\$\$/g, '$$ $$')
      .split(';').map((s) => s.trim().toLowerCase()).filter(Boolean);
    assert.equal(statements[0], 'begin');
    assert.equal(statements.at(-1), 'rollback');
    assert.ok(!statements.some((s) => s === 'commit' || s.startsWith('commit ') || s === 'end'));
    assert.match(SCRIPT, /pheosjvetkelgtaprlyh/);
    assert.doesNotMatch(SCRIPT, /ckeqlgfpqgyerwgusslt|zisamvztsswesfwgamjv/);
  });

  test('le script couvre explicitement SELECT et MAINTAIN', () => {
    for (const code of ['G01', 'G02', 'G03', 'G04', 'G05', 'G06', 'G07']) assert.match(SCRIPT, new RegExp(`ÉCHEC ${code}`), code);
    assert.match(SCRIPT, /has_table_privilege\('authenticated', 'public\.' \|\| t, 'SELECT'\)/);
    assert.match(SCRIPT, /has_table_privilege\('authenticated', 'public\.' \|\| t, 'MAINTAIN'\)/);
    assert.match(SCRIPT, /lock table public\.lesson_progress in access exclusive mode/);
    assert.match(SCRIPT, /APRÈS les 3 migrations/);
  });
});

// =====================================================================================

describe('droits de lecture de l’API (20261123000000_api_grants.sql)', () => {
  const ACL_SQL = `select c.relname, c.relacl::text as acl from pg_class c join pg_namespace n on n.oid = c.relnamespace
                   where n.nspname = 'public' and c.relkind = 'r'
                     and c.relname in ('profiles', 'lesson_progress', 'tutor_usage') order by 1`;
  // Valeur relevée sur french-academy-test après init + hardening (21/11/2026).
  const OBSERVED_ON_SUPABASE = '{postgres=arwdDxtm/postgres,authenticated=m/postgres,service_role=Dxtm/postgres}';
  const EXPECTED_AFTER = '{postgres=arwdDxtm/postgres,authenticated=r/postgres,service_role=Dxtm/postgres}';

  test('l’imitation reproduit exactement les droits constatés sur Supabase avant la correction', async () => {
    const db = await freshDatabase({ withGrants: false });
    try {
      const { rows } = await db.query(ACL_SQL);
      assert.deepEqual(rows.map((r) => r.relname), ['lesson_progress', 'profiles', 'tutor_usage']);
      for (const row of rows) assert.equal(row.acl, OBSERVED_ON_SUPABASE, row.relname);
    } finally {
      await db.close();
    }
  });

  test('sans la correction, le problème constaté est reproduit : lecture impossible, MAINTAIN présent', async () => {
    const db = await freshDatabase({ withGrants: false });
    try {
      await signup(db, A, { full_name: 'Élève A' });
      for (const table of ['profiles', 'lesson_progress', 'tutor_usage']) {
        await expectError(as(db, student(A), (q) => q(`select * from public.${table}`)), '42501');
      }
      await expectError(as(db, student(A), (q) => q("update public.profiles set current_level = 'B1' where id = $1", [A])), '42501');
      // L'enregistrement par la fonction fonctionne, mais le résultat ne peut pas être relu.
      assert.equal(await as(db, student(A), (q) => save(q, 'A1', 1, 1, 2)), true);
      const { m } = (await db.query("select has_table_privilege('authenticated', 'public.lesson_progress', 'MAINTAIN') as m")).rows[0];
      assert.equal(m, true);
    } finally {
      await db.close();
    }
  });

  test('après la correction : droits exacts sur les trois tables, RLS et colonnes inchangées', async () => {
    const db = await freshDatabase({ withLater: false }); // état exact juste après cette migration
    try {
      for (const row of (await db.query(ACL_SQL)).rows) assert.equal(row.acl, EXPECTED_AFTER, row.relname);
      const matrix = (await db.query(`
        select r.role, t.tbl, p.priv from (values ('profiles'), ('lesson_progress'), ('tutor_usage')) t(tbl)
        cross join (values ('anon'), ('authenticated')) r(role)
        cross join (values ('SELECT'), ('INSERT'), ('UPDATE'), ('DELETE'), ('TRUNCATE'), ('REFERENCES'), ('TRIGGER'), ('MAINTAIN')) p(priv)
        where has_table_privilege(r.role, ('public.' || t.tbl)::regclass, p.priv) order by 1, 2, 3`)).rows;
      assert.deepEqual(matrix.map((r) => `${r.role} ${r.priv} ${r.tbl}`), [
        'authenticated SELECT lesson_progress', 'authenticated SELECT profiles', 'authenticated SELECT tutor_usage'
      ]);
      const columns = (await db.query(`
        select column_name from information_schema.column_privileges
        where table_schema = 'public' and table_name = 'profiles' and grantee = 'authenticated'
          and privilege_type = 'UPDATE' order by 1`)).rows.map((r) => r.column_name);
      assert.deepEqual(columns, ['current_level', 'date_of_birth', 'full_name', 'gender', 'phone']);
      const policies = (await db.query("select policyname, cmd, roles::text as roles, qual from pg_policies where schemaname = 'public' order by 1")).rows;
      assert.deepEqual(policies.map((p) => `${p.policyname} ${p.cmd} ${p.roles}`), [
        'profiles_select_own SELECT {authenticated}', 'profiles_update_own UPDATE {authenticated}',
        'progress_select_own SELECT {authenticated}', 'tutor_usage_select_own SELECT {authenticated}'
      ]);
    } finally {
      await db.close();
    }
  });

  test('SELECT : chaque élève lit ses propres lignes, et seulement les siennes', async () => {
    const db = await freshDatabase();
    try {
      await signup(db, A, { full_name: 'Élève A' });
      await signup(db, B, { full_name: 'Élève B' });
      await as(db, student(A), (q) => save(q, 'A1', 2, 3, 4), { commit: true });
      await as(db, student(B), (q) => save(q, 'A1', 2, 1, 4), { commit: true });
      await as(db, student(A), (q) => q('select public.increment_tutor_usage()'), { commit: true });
      const read = (sub, sql) => as(db, student(sub), (q) => q(sql).then((r) => r.rows));
      assert.deepEqual(await read(A, 'select id, full_name from public.profiles'), [{ id: A, full_name: 'Élève A' }]);
      assert.deepEqual(await read(A, 'select user_id, score from public.lesson_progress'), [{ user_id: A, score: 3 }]);
      assert.deepEqual(await read(B, 'select user_id, score from public.lesson_progress'), [{ user_id: B, score: 1 }]);
      assert.deepEqual(await read(A, 'select user_id, count from public.tutor_usage'), [{ user_id: A, count: 1 }]);
      assert.deepEqual(await read(B, 'select user_id from public.tutor_usage'), []);
      // Requête exacte de fetchProgress(), puis changement de niveau (Dashboard)
      assert.equal((await read(A, 'select level, lesson_id, score, total, completed_at from public.lesson_progress order by completed_at desc')).length, 1);
      const level = await as(db, student(A), (q) =>
        q("update public.profiles set current_level = 'A2' where id = $1 returning current_level", [A]).then((r) => r.rows[0].current_level));
      assert.equal(level, 'A2');
    } finally {
      await db.close();
    }
  });

  test('MAINTAIN retiré : LOCK TABLE refusé à authenticated sur les trois tables', async () => {
    const db = await freshDatabase();
    try {
      for (const table of ['profiles', 'lesson_progress', 'tutor_usage']) {
        await expectError(as(db, student(A), (q) => q(`lock table public.${table} in access exclusive mode`)), '42501');
      }
    } finally {
      await db.close();
    }
  });

  test('écriture directe toujours interdite sur lesson_progress et tutor_usage', async () => {
    const db = await freshDatabase();
    try {
      await signup(db, A, {});
      await as(db, student(A), (q) => save(q, 'A1', 1, 1, 2), { commit: true });
      for (const sql of [
        "insert into public.lesson_progress (user_id, level, lesson_id, score, total) values ($1, 'A1', 9, 5, 5)",
        'update public.lesson_progress set score = 2 where user_id = $1',
        'delete from public.lesson_progress where user_id = $1',
        'insert into public.tutor_usage (user_id, count) values ($1, 0)',
        'update public.tutor_usage set count = 0 where user_id = $1'
      ]) {
        await expectError(as(db, student(A), (q) => q(sql, [A])), '42501');
      }
      await expectError(as(db, student(A), (q) => q('truncate public.lesson_progress')), '42501');
      assert.equal((await db.query('select score from public.lesson_progress')).rows[0].score, 1);
    } finally {
      await db.close();
    }
  });

  test('anon : aucun droit, même après la correction', async () => {
    const db = await freshDatabase();
    try {
      for (const table of ['profiles', 'lesson_progress', 'tutor_usage']) {
        await expectError(as(db, anon, (q) => q(`select * from public.${table}`)), '42501');
        await expectError(as(db, anon, (q) => q(`lock table public.${table} in access exclusive mode`)), '42501');
      }
    } finally {
      await db.close();
    }
  });

  test('la migration de droits est réexécutable', async () => {
    const db = await freshDatabase();
    try {
      await db.exec(GRANTS);
      for (const row of (await db.query(ACL_SQL)).rows) assert.equal(row.acl, EXPECTED_AFTER, row.relname);
    } finally {
      await db.close();
    }
  });

  test('le script transactionnel échoue sans cette migration (contrôle G01)', async () => {
    const SCRIPT = readFileSync(new URL('../supabase/verification/tests-fonctionnels-test.sql', import.meta.url), 'utf8');
    const db = await freshDatabase({ withGrants: false });
    try {
      await assert.rejects(db.exec(SCRIPT), /ÉCHEC G01/);
    } finally {
      await db.close();
    }
  });
});

describe('suppression du compte (20261124000000_delete_account.sql)', () => {
  const counts = async (db, id) => (await db.query(`
    select (select count(*)::int from auth.users where id = $1) as users,
           (select count(*)::int from public.profiles where id = $1) as profiles,
           (select count(*)::int from public.lesson_progress where user_id = $1) as progress,
           (select count(*)::int from public.tutor_usage where user_id = $1) as usage`, [id])).rows[0];

  test('l’élève supprime son compte : toutes ses données disparaissent, celles des autres restent', async () => {
    const db = await freshDatabase({ without: [SERVER_DELETION] });
    try {
      await signup(db, A, { full_name: 'Élève A', phone: '0600000000' });
      await signup(db, B, { full_name: 'Élève B' });
      for (const sub of [A, B]) {
        await as(db, student(sub), (q) => save(q, 'A1', 1, 2, 3), { commit: true });
        await as(db, student(sub), (q) => q('select public.increment_tutor_usage()'), { commit: true });
      }
      await as(db, student(A), (q) => q('select public.delete_my_account()'), { commit: true });
      assert.deepEqual(await counts(db, A), { users: 0, profiles: 0, progress: 0, usage: 0 });
      assert.deepEqual(await counts(db, B), { users: 1, profiles: 1, progress: 1, usage: 1 });
    } finally {
      await db.close();
    }
  });

  test('visiteur (anon) : exécution refusée ; appel sans identité : refusé (28000)', async () => {
    const db = await freshDatabase({ without: [SERVER_DELETION] });
    try {
      await signup(db, A, {});
      await expectError(as(db, anon, (q) => q('select public.delete_my_account()')), '42501');
      await expectError(as(db, { role: 'authenticated' }, (q) => q('select public.delete_my_account()')), '28000');
      assert.equal((await counts(db, A)).users, 1);
    } finally {
      await db.close();
    }
  });

  test('aucun moyen de viser un autre compte : la fonction n’a pas de paramètre', async () => {
    const db = await freshDatabase({ without: [SERVER_DELETION] });
    try {
      const { rows } = await db.query(`
        select pronargs, prosecdef, proconfig,
               has_function_privilege('anon', p.oid, 'execute') as anon_exec,
               has_function_privilege('authenticated', p.oid, 'execute') as auth_exec
        from pg_proc p where proname = 'delete_my_account'`);
      assert.deepEqual(rows, [{ pronargs: 0, prosecdef: true, proconfig: ['search_path=""'], anon_exec: false, auth_exec: true }]);
      await expectError(as(db, student(A), (q) => q('select public.delete_my_account($1)', [B])), '42883');
    } finally {
      await db.close();
    }
  });

  test('la migration est réexécutable', async () => {
    const db = await freshDatabase({ without: [SERVER_DELETION] });
    try {
      await db.exec(LATER[0]);
    } finally {
      await db.close();
    }
  });
});

describe('inscription minimale (champs facultatifs envoyés à null par Signup.jsx)', () => {
  test('date de naissance, téléphone et genre absents ou null : profil créé avec NULL', async () => {
    const db = await freshDatabase();
    try {
      assert.deepEqual(await signup(db, A, { full_name: 'Kavi', gender: '', date_of_birth: null, phone: null }),
        { full_name: 'Kavi', gender: null, date_of_birth: null, phone: null, current_level: 'A1' });
      assert.deepEqual(await signup(db, B, { full_name: 'Mani' }),
        { full_name: 'Mani', gender: null, date_of_birth: null, phone: null, current_level: 'A1' });
    } finally {
      await db.close();
    }
  });
});

describe('script de vérification destiné à TEST (supabase/verification/tests-suppression-compte.sql)', () => {
  const SCRIPT = readFileSync(new URL('../supabase/verification/tests-suppression-compte.sql', import.meta.url), 'utf8');

  test('réussit et ne laisse aucune donnée (ROLLBACK)', async () => {
    const db = await freshDatabase();
    try {
      const results = await db.exec(SCRIPT);
      assert.ok(results.some((r) => r.rows?.[0]?.resultat === 'TOUS LES TESTS DE SUPPRESSION RÉUSSIS'));
      assert.equal((await db.query('select count(*)::int as n from auth.users')).rows[0].n, 0);
    } finally {
      await db.close();
    }
  });

  test('échoue sans la migration de suppression', async () => {
    const db = await freshDatabase({ withLater: false });
    try {
      await assert.rejects(db.exec(SCRIPT), /ÉCHEC D01|delete_my_account/);
    } finally {
      await db.close();
    }
  });
});

describe('abonnements, premier mois gratuit, limites (20261125000000_subscriptions.sql)', () => {
  const SUBS = LATER[LATER_NAMES.indexOf('20261125000000_subscriptions.sql')];
  const entitlements = (db, sub) => as(db, student(sub), (q) => q('select * from public.my_entitlements()').then((r) => r.rows[0]));
  const consume = (db, sub) => as(db, student(sub), (q) => q('select * from public.consume_tutor_message()').then((r) => r.rows[0]), { commit: true });
  const setSub = (db, id, sql) => db.query(`update public.subscriptions set ${sql} where user_id = $1`, [id]);

  test('inscription : essai de 24 heures (formule trial) ouvert automatiquement', async () => {
    const db = await freshDatabase();
    try {
      await signup(db, A, { full_name: 'A' });
      const { rows: [sub] } = await db.query(`select plan_id, status, trial_ends_at between now() + interval '24 hours' - interval '1 minute'
        and now() + interval '24 hours' as one_day from public.subscriptions where user_id = $1`, [A]);
      assert.deepEqual(sub, { plan_id: 'trial', status: 'trialing', one_day: true });
      const e = await entitlements(db, A);
      assert.equal(e.plan_id, 'trial');
      assert.equal(e.is_trial, true);
      assert.deepEqual(e.levels, ['A1', 'A2', 'B1', 'B2']);
      assert.equal(e.tutor_daily_limit, 5);
      assert.equal(e.tutor_used_today, 0);
    } finally {
      await db.close();
    }
  });

  test('formule effective selon les dates, sans tâche planifiée', async () => {
    const db = await freshDatabase();
    try {
      await signup(db, A, {});
      const plan = async () => (await entitlements(db, A)).plan_id;
      await setSub(db, A, "trial_ends_at = now() - interval '1 second'");
      assert.equal(await plan(), 'free', 'essai terminé');
      assert.deepEqual((await entitlements(db, A)).levels, [], 'après l’essai : aucun accès sans paiement');
      await setSub(db, A, "plan_id = 'standard', status = 'active', current_period_end = now() + interval '10 days'");
      assert.equal(await plan(), 'standard', 'payé');
      await setSub(db, A, "status = 'past_due'");
      assert.equal(await plan(), 'standard', 'délai de grâce jusqu’à la fin de période');
      await setSub(db, A, "current_period_end = now() - interval '1 second'");
      assert.equal(await plan(), 'free', 'période terminée');
      await setSub(db, A, "status = 'canceled', current_period_end = now() + interval '10 days'");
      assert.equal(await plan(), 'free', 'annulé');
      await db.query('delete from public.subscriptions where user_id = $1', [A]);
      const e = await entitlements(db, A);
      assert.deepEqual([e.plan_id, e.status, e.is_trial], ['free', 'expired', false], 'aucune ligne');
    } finally {
      await db.close();
    }
  });

  test('limite du tuteur : appliquée côté serveur, rien n’est compté au-delà', async () => {
    const db = await freshDatabase();
    try {
      await signup(db, A, {}); // essai de 24 h : 5 messages
      const results = [];
      for (let i = 0; i < 7; i += 1) results.push(await consume(db, A));
      assert.deepEqual(results.map((r) => [r.allowed, r.used, r.daily_limit]),
        [[true, 1, 5], [true, 2, 5], [true, 3, 5], [true, 4, 5], [true, 5, 5], [false, 5, 5], [false, 5, 5]]);
      assert.equal((await db.query('select count from public.tutor_usage where user_id = $1', [A])).rows[0].count, 5);
      assert.equal((await entitlements(db, A)).tutor_used_today, 5);
      await setSub(db, A, "trial_ends_at = now() - interval '1 second'"); // essai fini, sans paiement : aucun message
      assert.deepEqual(Object.values(await consume(db, A)), [false, 5, 0]);
      await setSub(db, A, "plan_id = 'standard', status = 'active', current_period_end = now() + interval '10 days'"); // Standard : 10 (minutes IA réduites, 1er décembre)
      assert.deepEqual(Object.values(await consume(db, A)), [true, 6, 10]);
    } finally {
      await db.close();
    }
  });

  test('formule à 0 message : refus sans créer de ligne', async () => {
    const db = await freshDatabase();
    try {
      await signup(db, A, {});
      await db.query("update public.plans set tutor_daily_limit = 0 where id = 'trial'");
      assert.deepEqual(Object.values(await consume(db, A)), [false, 0, 0]);
      assert.equal((await db.query('select count(*)::int as n from public.tutor_usage')).rows[0].n, 0);
    } finally {
      await db.close();
    }
  });

  test('droits : l’élève lit son abonnement seulement et n’écrit jamais ; formules lisibles par tous', async () => {
    const db = await freshDatabase();
    try {
      await signup(db, A, {});
      await signup(db, B, {});
      assert.deepEqual(await as(db, student(A), (q) => q('select user_id from public.subscriptions').then((r) => r.rows)), [{ user_id: A }]);
      for (const sql of [
        "update public.subscriptions set status = 'active', current_period_end = 'infinity' where user_id = $1",
        "insert into public.subscriptions (user_id, plan_id, status) values ($1, 'premium', 'active')",
        'delete from public.subscriptions where user_id = $1',
        "update public.plans set tutor_daily_limit = 1000 where id = 'free' and $1::uuid is not null",
        'insert into public.tutor_usage (user_id, count) values ($1, 0)'
      ]) {
        await expectError(as(db, student(A), (q) => q(sql, [A])), '42501');
      }
      assert.deepEqual(await as(db, anon, (q) => q('select id from public.plans order by sort_order').then((r) => r.rows.map((x) => x.id))), ['cours', 'standard', 'premium'], 'essai et gratuit ne sont pas proposés à l’achat');
      await expectError(as(db, anon, (q) => q('select * from public.subscriptions')), '42501');
      for (const fn of ['my_entitlements()', 'consume_tutor_message()']) {
        await expectError(as(db, anon, (q) => q(`select * from public.${fn}`)), '42501');
      }
      await expectError(as(db, student(A), (q) => q('select public.effective_plan_id($1)', [B])), '42501');
      await expectError(as(db, { role: 'authenticated' }, (q) => q('select * from public.my_entitlements()')), '28000');
      await expectError(as(db, { role: 'authenticated' }, (q) => q('select * from public.consume_tutor_message()')), '28000');
      await db.query("update public.plans set is_active = false where id in ('cours', 'standard')");
      assert.equal((await as(db, anon, (q) => q('select id from public.plans'))).rows.length, 1, 'formules inactives invisibles');
    } finally {
      await db.close();
    }
  });

  test('service_role (webhook Stripe) peut écrire les abonnements, pas les supprimer', async () => {
    const db = await freshDatabase();
    try {
      await signup(db, A, {});
      await as(db, { role: 'service_role' }, (q) => q(`update public.subscriptions set status = 'active',
        current_period_end = now() + interval '1 month', stripe_customer_id = 'cus_test', stripe_subscription_id = 'sub_test'
        where user_id = $1`, [A]), { commit: true });
      assert.equal((await entitlements(db, A)).status, 'active');
      await expectError(as(db, { role: 'service_role' }, (q) => q('delete from public.subscriptions')), '42501');
    } finally {
      await db.close();
    }
  });

  test('un seul abonnement : écritures de stripe-checkout et stripe-webhook (service_role)', async () => {
    const db = await freshDatabase();
    const service = (sql, params) => as(db, { role: 'service_role' }, (q) => q(sql, params), { commit: true });
    try {
      await signup(db, A, {});
      // stripe-checkout : client Stripe réservé une seule fois, essai intact
      const claim = `update public.subscriptions set stripe_customer_id = $2 where user_id = $1 and stripe_customer_id is null returning user_id`;
      assert.equal((await service(claim, [A, 'cus_1'])).rows.length, 1);
      assert.equal((await service(claim, [A, 'cus_2'])).rows.length, 0);
      const { rows: [row] } = await db.query('select status, stripe_customer_id, updated_at::text as v from public.subscriptions where user_id = $1', [A]);
      assert.deepEqual([row.status, row.stripe_customer_id], ['trialing', 'cus_1']);
      // stripe-webhook : écriture refusée si la ligne a changé depuis la lecture
      const write = `update public.subscriptions set plan_id = $3, status = 'active' where user_id = $1 and updated_at = $2::timestamptz returning user_id`;
      assert.equal((await service(write, [A, row.v, 'premium'])).rows.length, 1);
      assert.equal((await service(write, [A, row.v, 'standard'])).rows.length, 0, 'lecture périmée');
      // élève sans ligne : formule vide, aucun droit
      await db.query('delete from public.subscriptions where user_id = $1', [A]);
      await service(`insert into public.subscriptions (user_id, plan_id, status, stripe_customer_id) values ($1, 'free', 'expired', 'cus_1')`, [A]);
      assert.equal((await entitlements(db, A)).plan_id, 'free');
    } finally {
      await db.close();
    }
  });

  test('suppression du compte refusée tant qu’un abonnement payant est actif', async () => {
    const db = await freshDatabase({ without: [SERVER_DELETION] });
    try {
      await signup(db, A, {});
      await setSub(db, A, "status = 'active', current_period_end = now() + interval '1 month', stripe_subscription_id = 'sub_a'");
      await expectError(as(db, student(A), (q) => q('select public.delete_my_account()')), 'P0001');
      await setSub(db, A, 'cancel_at_period_end = true');
      await as(db, student(A), (q) => q('select public.delete_my_account()'), { commit: true });
      assert.equal((await db.query('select count(*)::int as n from public.subscriptions')).rows[0].n, 0, 'cascade');
      await signup(db, B, {});
      await as(db, student(B), (q) => q('select public.delete_my_account()'), { commit: true });
      assert.equal((await db.query('select count(*)::int as n from auth.users')).rows[0].n, 0, 'essai : suppression directe');
    } finally {
      await db.close();
    }
  });

  test('comptes existants avant la migration : un mois d’essai leur est ouvert', async () => {
    const db = await freshDatabase({ withLater: false });
    try {
      await signup(db, A, {});
      for (const sql of LATER) await db.exec(sql);
      const { rows } = await db.query('select plan_id, status from public.subscriptions where user_id = $1', [A]);
      assert.deepEqual(rows, [{ plan_id: 'premium', status: 'trialing' }]);
    } finally {
      await db.close();
    }
  });

  test('formules de lancement : essai 24 h, puis Cours 9,99 €, Standard 24,98 €, Premium 39,98 € ; réexécutable', async () => {
    const db = await freshDatabase();
    try {
      const all = ['A1', 'A2', 'B1', 'B2'];
      const plans = async () => (await db.query(`select id, price_cents, billing_interval, levels, tutor_daily_limit, tutor_weekly_minutes, is_active
        from public.plans order by sort_order, id`)).rows;
      const expected = [
        { id: 'free', price_cents: 0, billing_interval: null, levels: [], tutor_daily_limit: 0, tutor_weekly_minutes: null, is_active: false },
        { id: 'trial', price_cents: 0, billing_interval: null, levels: all, tutor_daily_limit: 5, tutor_weekly_minutes: null, is_active: false },
        { id: 'cours', price_cents: 999, billing_interval: 'month', levels: all, tutor_daily_limit: 0, tutor_weekly_minutes: 0, is_active: true },
        { id: 'standard', price_cents: 2498, billing_interval: 'month', levels: all, tutor_daily_limit: 10, tutor_weekly_minutes: 70, is_active: true },
        { id: 'premium', price_cents: 3998, billing_interval: 'month', levels: all, tutor_daily_limit: 20, tutor_weekly_minutes: 140, is_active: true }
      ];
      assert.deepEqual(await plans(), expected);
      await db.query("update public.plans set stripe_price_id = 'price_std' where id = 'standard'");
      await db.exec(LATER[LATER_NAMES.indexOf('20261202000000_formules_lancement.sql')]);
      await db.exec(LATER[LATER_NAMES.indexOf('20261203000000_minutes_ia.sql')]);
      assert.deepEqual(await plans(), expected, 'réexécutable (formules puis minutes IA réduites)');
      assert.equal((await db.query("select stripe_price_id from public.plans where id = 'standard'")).rows[0].stripe_price_id, 'price_std',
        'le prix Stripe déjà renseigné est conservé');
      await signup(db, A, {});
      const e = await entitlements(db, A);
      assert.deepEqual([e.plan_id, e.is_trial, e.levels, e.tutor_daily_limit], ['trial', true, all, 5]);
      await setSub(db, A, "plan_id = 'cours', status = 'active', trial_ends_at = null, current_period_end = now() + interval '1 month'");
      const c = await entitlements(db, A);
      assert.deepEqual([c.plan_id, c.levels, c.tutor_daily_limit], ['cours', all, 0], 'Cours : tous les niveaux, pas d’IA');
      assert.equal((await consume(db, A)).allowed, false);
      await setSub(db, A, "plan_id = 'premium'");
      assert.deepEqual([(await entitlements(db, A)).plan_id, (await entitlements(db, A)).tutor_daily_limit], ['premium', 20]);
    } finally {
      await db.close();
    }
  });

  test('droits de table exacts (ACL) et migration réexécutable', async () => {
    const db = await freshDatabase();
    try {
      await signup(db, A, {});
      await db.exec(SUBS);
      const acl = Object.fromEntries((await db.query(`select relname, relacl::text as acl from pg_class
        where relname in ('plans', 'subscriptions') and relnamespace = 'public'::regnamespace`)).rows.map((r) => [r.relname, r.acl]));
      assert.equal(acl.plans, '{postgres=arwdDxtm/postgres,anon=r/postgres,authenticated=r/postgres,service_role=r/postgres}');
      assert.equal(acl.subscriptions, '{postgres=arwdDxtm/postgres,authenticated=r/postgres,service_role=arw/postgres}');
      // Formules de lancement (20261202000000) : free, trial, cours, standard, premium.
      assert.equal((await db.query('select count(*)::int as n from public.plans')).rows[0].n, 5);
      assert.equal((await db.query('select count(*)::int as n from public.subscriptions')).rows[0].n, 1);
    } finally {
      await db.close();
    }
  });
});

describe('script de vérification destiné à TEST (supabase/verification/tests-abonnements.sql)', () => {
  const SCRIPT = readFileSync(new URL('../supabase/verification/tests-abonnements.sql', import.meta.url), 'utf8');

  test('réussit et ne laisse aucune donnée (ROLLBACK)', async () => {
    const db = await freshDatabase();
    try {
      const results = await db.exec(SCRIPT);
      assert.ok(results.some((r) => r.rows?.[0]?.resultat === 'TOUS LES TESTS D’ABONNEMENT RÉUSSIS'.replace('’', "'")));
      assert.equal((await db.query('select count(*)::int as n from auth.users')).rows[0].n, 0);
      assert.equal((await db.query('select count(*)::int as n from public.subscriptions')).rows[0].n, 0);
    } finally {
      await db.close();
    }
  });

  test('échoue si la limite du tuteur n’est pas appliquée', async () => {
    const db = await freshDatabase();
    try {
      await db.query("update public.plans set tutor_daily_limit = 1000 where id = 'free'");
      await assert.rejects(db.exec(SCRIPT), /ÉCHEC S04/);
    } finally {
      await db.close();
    }
  });
});

describe('bêta privée : inscriptions sur invitation (20261127000000_beta_invites.sql)', () => {
  const signupRaw = (db, id, email) => db.query('insert into auth.users (id, email, raw_user_meta_data) values ($1, $2, $3)', [id, email, '{}']);

  test('désactivé par défaut : toute inscription passe (aucun changement de comportement)', async () => {
    const db = await freshDatabase();
    try {
      const { rows } = await db.query("select value from public.app_settings where key = 'beta_invite_only'");
      assert.deepEqual(rows, [{ value: false }]);
      await signupRaw(db, A, 'libre@test.invalid');
      assert.equal((await db.query('select count(*)::int as n from public.profiles')).rows[0].n, 1);
    } finally {
      await db.close();
    }
  });

  test('activé : adresse invitée acceptée (casse et espaces ignorés), autre adresse refusée sans compte', async () => {
    const db = await freshDatabase();
    try {
      await db.query("insert into public.beta_invites (email, note) values ('eleve@test.invalid', 'bêta 1')");
      await db.query("update public.app_settings set value = 'true' where key = 'beta_invite_only'");
      await signupRaw(db, A, '  Eleve@Test.invalid ');
      await assert.rejects(signupRaw(db, B, 'intrus@test.invalid'), /beta_invite_required/);
      assert.deepEqual((await db.query('select count(*)::int as users from auth.users')).rows, [{ users: 1 }]);
      assert.equal((await db.query('select count(*)::int as n from public.subscriptions')).rows[0].n, 1, 'essai ouvert pour l’invité seulement');
    } finally {
      await db.close();
    }
  });

  test('aucun accès client aux invitations ni aux réglages, ni à la fonction', async () => {
    const db = await freshDatabase();
    try {
      await signupRaw(db, A, 'a@test.invalid');
      for (const sql of [
        'select * from public.beta_invites',
        "insert into public.beta_invites (email) values ('moi@test.invalid')",
        'select * from public.app_settings',
        "update public.app_settings set value = 'false'"
      ]) {
        await expectError(as(db, student(A), (q) => q(sql)), '42501');
        await expectError(as(db, anon, (q) => q(sql)), '42501');
      }
      const { rows } = await db.query(`select has_function_privilege('authenticated', 'public.enforce_beta_invite()', 'execute') as auth,
        has_function_privilege('anon', 'public.enforce_beta_invite()', 'execute') as anon`);
      assert.deepEqual(rows, [{ auth: false, anon: false }]);
    } finally {
      await db.close();
    }
  });

  test('migration réexécutable, réglage conservé', async () => {
    const db = await freshDatabase();
    try {
      await db.query("update public.app_settings set value = 'true' where key = 'beta_invite_only'");
      await db.exec(LATER[LATER_NAMES.indexOf('20261127000000_beta_invites.sql')]);
      assert.deepEqual((await db.query("select value from public.app_settings where key = 'beta_invite_only'")).rows, [{ value: true }]);
    } finally {
      await db.close();
    }
  });
});

describe('script de vérification destiné à TEST (supabase/verification/tests-beta-invites.sql)', () => {
  const SCRIPT = readFileSync(new URL('../supabase/verification/tests-beta-invites.sql', import.meta.url), 'utf8');

  test('réussit, puis tout est annulé (réglage toujours désactivé, aucun compte)', async () => {
    const db = await freshDatabase();
    try {
      const results = await db.exec(SCRIPT);
      assert.ok(results.some((r) => r.rows?.[0]?.resultat === "TOUS LES TESTS D'INVITATION RÉUSSIS"));
      assert.equal((await db.query('select count(*)::int as n from auth.users')).rows[0].n, 0);
      assert.deepEqual((await db.query("select value from public.app_settings where key = 'beta_invite_only'")).rows, [{ value: false }]);
      assert.equal((await db.query('select count(*)::int as n from public.beta_invites')).rows[0].n, 0);
    } finally {
      await db.close();
    }
  });
});

describe('période de lancement gratuite (20261128000000_launch_offer.sql)', () => {
  const setDates = (db, start, end) => db.query(`update public.app_settings set value = $1::jsonb where key = 'launch_free_start';
    update public.app_settings set value = $2::jsonb where key = 'launch_free_end'`.split(';')[0], [JSON.stringify(start)])
    .then(() => db.query("update public.app_settings set value = $1::jsonb where key = 'launch_free_end'", [JSON.stringify(end)]));
  const offer = (db, who) => as(db, who, (q) => q('select * from public.launch_offer()').then((r) => r.rows[0]));
  const plan = (db, sub) => as(db, student(sub), (q) => q('select plan_id, levels from public.my_entitlements()').then((r) => r.rows[0]));

  test('non démarrée par défaut : rien ne change, l’offre est inactive', async () => {
    const db = await freshDatabase();
    try {
      await signup(db, A, {});
      await db.query("update public.subscriptions set trial_ends_at = now() - interval '1 second'");
      assert.deepEqual(await offer(db, anon), { active: false, starts_at: null, ends_at: null });
      assert.equal((await plan(db, A)).plan_id, 'free');
    } finally {
      await db.close();
    }
  });

  test('pendant la période : tout est ouvert (premium, A1–B2) même essai fini ; visiteur voit l’offre', async () => {
    const db = await freshDatabase();
    try {
      await signup(db, A, {});
      await db.query("update public.subscriptions set trial_ends_at = now() - interval '1 second'");
      await setDates(db, new Date(Date.now() - 86_400_000).toISOString(), new Date(Date.now() + 30 * 86_400_000).toISOString());
      assert.equal((await offer(db, anon)).active, true);
      assert.deepEqual(await plan(db, A), { plan_id: 'premium', levels: ['A1', 'A2', 'B1', 'B2'] });
      assert.equal((await as(db, student(A), (q) => q('select * from public.consume_tutor_message()'), { commit: true })).rows[0].daily_limit, 20); // premium : 20 messages (≈ minutes) par jour depuis le 1er décembre
    } finally {
      await db.close();
    }
  });

  test('avant le début, après la fin, dates inversées ou invalides : règles d’abonnement normales', async () => {
    const db = await freshDatabase();
    try {
      await signup(db, A, {});
      await db.query("update public.subscriptions set trial_ends_at = now() - interval '1 second'");
      const day = 86_400_000;
      for (const [start, end] of [
        [new Date(Date.now() + day).toISOString(), new Date(Date.now() + 30 * day).toISOString()],
        [new Date(Date.now() - 30 * day).toISOString(), new Date(Date.now() - day).toISOString()],
        [new Date(Date.now() + day).toISOString(), new Date(Date.now() - day).toISOString()],
        ['pas-une-date', new Date(Date.now() + day).toISOString()]
      ]) {
        await setDates(db, start, end);
        assert.equal((await offer(db, anon)).active, false, `${start} -> ${end}`);
        assert.equal((await plan(db, A)).plan_id, 'free', `${start} -> ${end}`);
      }
    } finally {
      await db.close();
    }
  });

  test('protection : aucun client ne lit ni ne modifie les dates, fonctions internes fermées', async () => {
    const db = await freshDatabase();
    try {
      await signup(db, A, {});
      for (const who of [anon, student(A)]) {
        await expectError(as(db, who, (q) => q("update public.app_settings set value = '\"2000-01-01\"' where key = 'launch_free_start'")), '42501');
        await expectError(as(db, who, (q) => q('select * from public.app_settings')), '42501');
        await expectError(as(db, who, (q) => q('select public.launch_offer_active()')), '42501');
        await expectError(as(db, who, (q) => q("select public.setting_timestamp('launch_free_start')")), '42501');
      }
    } finally {
      await db.close();
    }
  });
});

describe('script de vérification destiné à TEST (supabase/verification/tests-offre-lancement.sql)', () => {
  test('réussit puis tout est annulé (dates toujours vides)', async () => {
    const SCRIPT = readFileSync(new URL('../supabase/verification/tests-offre-lancement.sql', import.meta.url), 'utf8');
    const db = await freshDatabase();
    try {
      const results = await db.exec(SCRIPT);
      assert.ok(results.some((r) => r.rows?.[0]?.resultat === "TOUS LES TESTS DE L'OFFRE DE LANCEMENT RÉUSSIS"));
      assert.deepEqual((await db.query("select key, value from public.app_settings where key like 'launch%' order by key")).rows,
        [{ key: 'launch_free_end', value: null }, { key: 'launch_free_start', value: null }]);
      assert.equal((await db.query('select count(*)::int as n from auth.users')).rows[0].n, 0);
    } finally {
      await db.close();
    }
  });
});

describe('résultats des évaluations (20261129000000_assessment_results.sql)', () => {
  const SAVE = 'select * from public.save_assessment_result($1, $2, $3, $4, $5, $6, $7)';
  const saveResult = (q, kind, level, ref, score, total, skills = null, duration = null) =>
    q(SAVE, [kind, level, ref, score, total, skills === null ? null : JSON.stringify(skills), duration]).then((r) => r.rows[0]);
  const exam = (co, ce, pe, po) => ({ co: { score: co, total: 25 }, ce: { score: ce, total: 25 }, pe: { score: pe, total: 25 }, po: { score: po, total: 25 } });

  test('seuils calculés par le serveur : étape 70 %, examen 50/100 et 5/25 par épreuve, positionnement sans réussite', async () => {
    const db = await freshDatabase();
    try {
      await signup(db, A, {});
      await as(db, student(A), async (q) => {
        assert.equal((await saveResult(q, 'stage', 'A1', 'A1.1', 7, 10)).passed, true);
        assert.equal((await saveResult(q, 'stage', 'A1', 'A1.1', 6, 10)).passed, false);
        assert.equal((await saveResult(q, 'skill_unit', 'A1', 'CO-A1-1', 5, 7)).passed, true);
        assert.equal((await saveResult(q, 'level_exam', 'A1', 'A1-exam-1', 60, 100, exam(20, 20, 10, 10), 3600)).passed, true);
        assert.equal((await saveResult(q, 'level_exam', 'A1', 'A1-exam-1', 60, 100, exam(25, 25, 6, 4))).passed, false);
        assert.equal((await saveResult(q, 'level_exam', 'A1', 'A1-exam-1', 49, 100, exam(13, 12, 12, 12))).passed, false);
        assert.equal((await saveResult(q, 'placement', 'A2', 'placement-1', 12, 20)).passed, null);
      }, { commit: true });
      const rows = (await db.query('select kind, score, total, passed, user_id from public.assessment_results order by id')).rows;
      assert.equal(rows.length, 7);
      assert.ok(rows.every((r) => r.user_id === A));
    } finally {
      await db.close();
    }
  });

  test('entrées invalides refusées (22023), sans créer de ligne', async () => {
    const db = await freshDatabase();
    try {
      await signup(db, A, {});
      const bad = [
        ['quiz', 'A1', 'x', 1, 2], ['stage', 'C1', 'x', 1, 2], ['stage', 'A1', 'x y', 1, 2], ['stage', 'A1', 'x', 3, 2],
        ['stage', 'A1', 'x', -1, 2], ['stage', 'A1', 'x', 1, 0], ['stage', 'A1', 'x', 1, 2, null, -5],
        ['level_exam', 'A1', 'x', 50, 100], ['level_exam', 'A1', 'x', 50, 100, { xx: { score: 1, total: 2 } }],
        ['level_exam', 'A1', 'x', 50, 100, { co: { score: 3, total: 2 } }], ['level_exam', 'A1', 'x', 50, 100, { co: { score: 'a', total: 2 } }],
        ['level_exam', 'A1', 'x', 50, 100, {}], ['level_exam', 'A1', 'x', 50, 100, [1]]
      ];
      for (const args of bad) await expectError(as(db, student(A), (q) => saveResult(q, ...args)), '22023');
      assert.equal((await db.query('select count(*)::int as n from public.assessment_results')).rows[0].n, 0);
    } finally {
      await db.close();
    }
  });

  test('lecture de ses seuls résultats ; écriture directe interdite ; anon refusé ; sans identité refusé', async () => {
    const db = await freshDatabase();
    try {
      await signup(db, A, {});
      await signup(db, B, {});
      await as(db, student(A), (q) => saveResult(q, 'stage', 'A1', 'A1.1', 8, 10), { commit: true });
      await as(db, student(B), (q) => saveResult(q, 'stage', 'A1', 'A1.2', 9, 10), { commit: true });
      const seen = await as(db, student(B), (q) => q('select user_id, ref from public.assessment_results'));
      assert.deepEqual(seen.rows, [{ user_id: B, ref: 'A1.2' }]);
      await expectError(as(db, student(A), (q) => q("insert into public.assessment_results (kind, level, ref, score, total, passed) values ('stage', 'A1', 'A1.1', 10, 10, true)")), '42501');
      await expectError(as(db, student(A), (q) => q('update public.assessment_results set score = 10')), '42501');
      await expectError(as(db, student(A), (q) => q('delete from public.assessment_results')), '42501');
      await expectError(as(db, anon, (q) => q('select * from public.assessment_results')), '42501');
      await expectError(as(db, anon, (q) => saveResult(q, 'stage', 'A1', 'A1.1', 1, 1)), '42501');
      await expectError(as(db, { role: 'authenticated' }, (q) => saveResult(q, 'stage', 'A1', 'A1.1', 1, 1)), '28000');
      await expectError(as(db, student(A), (q) => q('select public.assessment_skills_ok($1, 0)', ['{"co": {"score": 1, "total": 1}}'])), '42501');
    } finally {
      await db.close();
    }
  });

  test('limite de 100 tentatives par jour (P0001 assessment_attempt_limit)', async () => {
    const db = await freshDatabase();
    try {
      await signup(db, A, {});
      await as(db, student(A), async (q) => {
        for (let i = 0; i < 100; i += 1) await saveResult(q, 'stage', 'A1', 'A1.1', 1, 10);
      }, { commit: true });
      await assert.rejects(as(db, student(A), (q) => saveResult(q, 'stage', 'A1', 'A1.1', 1, 10)),
        (error) => error.code === 'P0001' && /assessment_attempt_limit/.test(error.message));
    } finally {
      await db.close();
    }
  });

  test('suppression du compte : ses résultats partent avec lui, ceux de l’autre restent', async () => {
    const db = await freshDatabase();
    try {
      await signup(db, A, {});
      await signup(db, B, {});
      for (const sub of [A, B]) await as(db, student(sub), (q) => saveResult(q, 'stage', 'A1', 'A1.1', 8, 10), { commit: true });
      await deleteUser(db, A);
      const left = (await db.query('select user_id from public.assessment_results')).rows.map((r) => r.user_id);
      assert.deepEqual(left, [B]);
    } finally {
      await db.close();
    }
  });

  test('droits de table exacts et migration réexécutable', async () => {
    const db = await freshDatabase();
    try {
      await db.exec(LATER[LATER_NAMES.indexOf('20261129000000_assessment_results.sql')]);
      const { rows } = await db.query(`
        select r.role, p.priv from (values ('anon'), ('authenticated')) r(role)
        cross join (values ('SELECT'), ('INSERT'), ('UPDATE'), ('DELETE'), ('TRUNCATE'), ('REFERENCES'), ('TRIGGER')) p(priv)
        where has_table_privilege(r.role, 'public.assessment_results', p.priv)`);
      assert.deepEqual(rows, [{ role: 'authenticated', priv: 'SELECT' }]);
    } finally {
      await db.close();
    }
  });
});

describe('script de vérification destiné à TEST (supabase/verification/tests-resultats-evaluations.sql)', () => {
  const SCRIPT = readFileSync(new URL('../supabase/verification/tests-resultats-evaluations.sql', import.meta.url), 'utf8');

  test('réussit et ne laisse aucune donnée (ROLLBACK)', async () => {
    const db = await freshDatabase();
    try {
      const results = await db.exec(SCRIPT);
      assert.ok(results.some((r) => r.rows?.[0]?.resultat === "TOUS LES TESTS DES RÉSULTATS D'ÉVALUATION RÉUSSIS"));
      assert.equal((await db.query('select count(*)::int as n from public.assessment_results')).rows[0].n, 0);
      assert.equal((await db.query('select count(*)::int as n from auth.users')).rows[0].n, 0);
    } finally {
      await db.close();
    }
  });

  test('échoue sans la migration des résultats', async () => {
    const db = await freshDatabase({ withLater: false });
    try {
      await assert.rejects(db.exec(SCRIPT), /assessment_results/);
    } finally {
      await db.close();
    }
  });
});

// =====================================================================================

describe('save_assessment_result : version actuelle (phrase_series et vocab_session)', () => {
  const saveResult = (q, kind, level, ref, score, total, skills = null) =>
    q('select * from public.save_assessment_result($1, $2, $3, $4, $5, $6, null)', [kind, level, ref, score, total, skills && JSON.stringify(skills)]).then((r) => r.rows[0]);
  let db;
  before(async () => { db = await freshDatabase(); await signup(db, A, {}); });
  after(async () => { await db.close(); });

  test('la version testée est bien celle de la dernière migration', async () => {
    const { rows } = await db.query("select prosrc from pg_proc where proname = 'save_assessment_result'");
    assert.equal(rows.length, 1, 'une seule version');
    assert.match(rows[0].prosrc, /vocab_session/);
  });

  test('séries de phrases et séances de vocabulaire : réussite à 70 %', async () => {
    await as(db, student(A), async (q) => {
      assert.equal((await saveResult(q, 'phrase_series', 'A1', 'phr-a1-01', 7, 10, { article: { score: 2, total: 3 } })).passed, true);
      assert.equal((await saveResult(q, 'phrase_series', 'B2', 'phr-b2-10', 6, 10)).passed, false);
      assert.equal((await saveResult(q, 'vocab_session', 'A1', 'voc-a1-famille', 14, 20)).passed, true);
      assert.equal((await saveResult(q, 'vocab_session', 'A1', 'voc-a1-revision', 13, 20)).passed, false);
    });
  });

  test('les anciens types gardent leurs règles', async () => {
    const exam = (n) => Object.fromEntries(['co', 'ce', 'pe', 'po'].map((k) => [k, { score: n, total: 25 }]));
    await as(db, student(A), async (q) => {
      assert.equal((await saveResult(q, 'stage', 'A1', 'A1.1', 7, 10)).passed, true);
      assert.equal((await saveResult(q, 'level_exam', 'A1', 'A1-blanc-1', 52, 100, exam(13))).passed, true);
      assert.equal((await saveResult(q, 'level_exam', 'A1', 'A1-blanc-1', 60, 100, { ...exam(19), po: { score: 4, total: 25 } })).passed, false);
      assert.equal((await saveResult(q, 'placement', 'A2', 'placement-1', 12, 20)).passed, null);
    });
  });

  test('références, totaux et détails invalides refusés (22023), aucune ligne créée', async () => {
    const eleven = Object.fromEntries(['article', 'preposition', 'connecteur', 'pronom', 'accord', 'conjugaison', 'temps', 'ordre',
      'negation', 'question', 'adverbe'].map((k) => [k, { score: 1, total: 1 }]));
    for (const args of [
      ['phrase_series', 'A1', 'phr-c1-01', 5, 10], ['phrase_series', 'A1', 'A1.1', 5, 10], ['phrase_series', 'A1', 'phr-a1-01', 5, 21],
      ['phrase_series', 'A1', 'phr-a1-01', 5, 10, { inconnu: { score: 1, total: 1 } }], ['phrase_series', 'A1', 'phr-a1-01', 5, 10, {}],
      ['phrase_series', 'A1', 'phr-a1-01', 5, 10, { article: { score: 3, total: 2 } }], ['phrase_series', 'A1', 'phr-a1-01', 5, 10, eleven],
      ['vocab_session', 'A1', 'voc-a1-Famille', 5, 10], ['vocab_session', 'A1', 'voc-a1-famille', 5, 51],
      ['vocab_session', 'A1', 'voc-a1-famille', 5, 10, { article: { score: 1, total: 1 } }], ['quiz', 'A1', 'x', 1, 2]
    ]) await expectError(as(db, student(A), (q) => saveResult(q, ...args)), '22023');
    assert.equal((await db.query('select count(*)::int as n from public.assessment_results')).rows[0].n, 0);
  });

  test('limite de 100 par jour commune à tous les types', async () => {
    let saved = 0;
    await assert.rejects(as(db, student(A), async (q) => {
      for (; saved < 100; saved += 1) {
        await saveResult(q, saved % 2 ? 'vocab_session' : 'phrase_series', 'A1', saved % 2 ? 'voc-a1-famille' : 'phr-a1-01', 5, 10);
      }
      await saveResult(q, 'stage', 'A1', 'A1.1', 5, 10);
    }), (error) => error.code === 'P0001' && /assessment_attempt_limit/.test(error.message));
    assert.equal(saved, 100);
  });
});

// Même protection pour les quatre tables : lecture de ses lignes, écriture par la fonction seulement.
const STUDENT_TABLES = [
  { table: 'review_items', call: "select public.record_review_mistake('A1-3:w1', 'word', 'A1', 'A1-3', 'le pain', 'ரொட்டி', 'la pain')" },
  { table: 'error_reports', call: "select public.submit_error_report('/cours/a1/3', 'translation', 'Erreur ici', 'le pain')" },
  { table: 'vocab_progress', call: "select * from public.record_vocab_result('a1:pain', true)" },
  { table: 'writing_submissions', call: "select public.save_writing_submission('A1', 'ee-a1-1', 'Je m’appelle Priya.', '{\"ok\": true}', 18)" }
];

for (const { table, call } of STUDENT_TABLES) {
  describe(`protection de ${table}`, () => {
    let db;
    before(async () => {
      db = await freshDatabase();
      for (const id of [A, B]) {
        await signup(db, id, {});
        await as(db, student(id), (q) => q(call), { commit: true });
      }
    });
    after(async () => { await db.close(); });

    test('chaque élève lit seulement ses lignes', async () => {
      for (const id of [A, B]) {
        const { rows } = await as(db, student(id), (q) => q(`select user_id from public.${table}`));
        assert.deepEqual(rows, [{ user_id: id }]);
      }
    });

    test('écriture directe refusée ; visiteur et appel sans identité refusés', async () => {
      for (const sql of [`insert into public.${table} (user_id) values ('${A}')`, `update public.${table} set user_id = user_id`,
        `delete from public.${table}`, `truncate public.${table}`]) {
        await expectError(as(db, student(A), (q) => q(sql)), '42501');
      }
      await expectError(as(db, anon, (q) => q(`select * from public.${table}`)), '42501');
      await expectError(as(db, anon, (q) => q(call)), '42501');
      await expectError(as(db, { role: 'authenticated' }, (q) => q(call)), '28000');
    });

    test('droits exacts : SELECT pour authenticated, rien pour anon', async () => {
      const { rows } = await db.query(`
        select r.role, p.priv from (values ('anon'), ('authenticated')) r(role)
        cross join (values ('SELECT'), ('INSERT'), ('UPDATE'), ('DELETE'), ('TRUNCATE'), ('REFERENCES'), ('TRIGGER'), ('MAINTAIN')) p(priv)
        where has_table_privilege(r.role, 'public.${table}', p.priv)`);
      assert.deepEqual(rows, [{ role: 'authenticated', priv: 'SELECT' }]);
    });

    test('suppression du compte : les lignes de A partent, celles de B restent', async () => {
      await deleteUser(db, A);
      assert.deepEqual((await db.query(`select user_id from public.${table}`)).rows, [{ user_id: B }]);
    });
  });
}

describe('règles et limites des migrations 20261130 à 20261217', () => {
  let db;
  before(async () => { db = await freshDatabase(); await signup(db, A, {}); await signup(db, B, {}); });
  after(async () => { await db.close(); });
  const limit = (name) => (error) => error.code === 'P0001' && error.message.includes(name);
  // Remplit la table comme propriétaire puis joue l'appel de l'élève A, le tout annulé à la fin.
  const atLimit = async (fill, call) => {
    await db.exec('begin');
    try {
      await db.query(fill, [A]);
      await db.exec('set local role authenticated');
      await db.query("select set_config('request.jwt.claims', $1, true)", [JSON.stringify({ sub: A, role: 'authenticated' })]);
      return await db.query(call);
    } finally {
      await db.exec('rollback');
    }
  };

  test('carnet : boîtes et dates décidées par le serveur, erreur → boîte 0 dans 10 minutes', async () => {
    await as(db, student(A), async (q) => {
      await q(STUDENT_TABLES[0].call);
      const answer = (ok) => q(`select box, round(extract(epoch from due_at - now()) / 60)::int as minutes
        from public.record_review_result('A1-3:w1', ${ok})`).then((r) => r.rows[0]);
      for (const [box, days] of [[1, 1], [2, 3], [3, 7], [4, 14], [5, 30], [5, 30]]) {
        assert.deepEqual(await answer(true), { box, minutes: days * 1440 });
      }
      assert.deepEqual(await answer(false), { box: 0, minutes: 10 });
      assert.equal((await q("select public.remove_review_item('A1-3:w1') as ok")).rows[0].ok, true);
      assert.equal((await q("select public.remove_review_item('A1-3:w1') as ok")).rows[0].ok, false);
    });
    await as(db, student(B), (q) => q(STUDENT_TABLES[0].call), { commit: true });
    await assert.rejects(as(db, student(A), (q) => q("select * from public.record_review_result('A1-3:w1', true)")),
      limit('review_item_not_found'), 'élément d’un autre élève');
  });

  test('carnet : 3 000 éléments au plus, mais un élément existant reste modifiable', async () => {
    const fill = `insert into public.review_items (user_id, item_key, kind, level, source, fr)
      select $1, 'k' || g, 'word', 'A1', 's', 'mot' from generate_series(1, 3000) g`;
    await assert.rejects(atLimit(fill, STUDENT_TABLES[0].call), limit('review_item_limit'));
    await atLimit(fill, "select public.record_review_mistake('k1', 'word', 'A1', 's', 'mot')");
  });

  test('signalements : 20 par 24 heures, les plus anciens ne comptent pas', async () => {
    const fill = (age) => `insert into public.error_reports (user_id, page, category, comment, created_at)
      select $1, '/', 'other', 'x', now() - interval '${age}' from generate_series(1, 20)`;
    await assert.rejects(atLimit(fill('23 hours'), STUDENT_TABLES[1].call), limit('error_report_limit'));
    await atLimit(fill('25 hours'), STUDENT_TABLES[1].call);
  });

  test('vocabulaire : 6 000 mots au plus, mais un mot existant reste modifiable', async () => {
    const fill = "insert into public.vocab_progress (user_id, word_key, level) select $1, 'a1:m' || g, 'A1' from generate_series(1, 6000) g";
    await assert.rejects(atLimit(fill, STUDENT_TABLES[2].call), limit('vocab_limit'));
    assert.equal((await atLimit(fill, "select * from public.record_vocab_result('a1:m1', true)")).rows[0].box, 1);
  });

  test('textes écrits : 30 par jour et 1 000 en tout', async () => {
    const fill = (n, age) => `insert into public.writing_submissions (user_id, level, unit_ref, body, created_at)
      select $1, 'A1', 'ee-a1-1', 'x', now() - interval '${age}' from generate_series(1, ${n})`;
    await assert.rejects(atLimit(fill(30, '1 hour'), STUDENT_TABLES[3].call), limit('writing_limit'));
    await assert.rejects(atLimit(fill(1000, '9 days'), STUDENT_TABLES[3].call), limit('writing_limit'));
    await atLimit(fill(999, '9 days'), STUDENT_TABLES[3].call);
  });

  test('entrées invalides refusées (22023)', async () => {
    for (const call of [
      "record_review_mistake('clé avec espace', 'word', 'A1', 's', 'mot')", "record_review_mistake('k', 'autre', 'A1', 's', 'mot')",
      "record_review_mistake('k', 'word', 'C1', 's', 'mot')", "record_review_mistake('k', 'word', 'A1', 's', repeat('x', 301))",
      "record_review_result('k', null)", 'remove_review_item(null)',
      "submit_error_report('https://evil.example', 'other', 'x')", "submit_error_report('/', 'autre', 'x')",
      "submit_error_report('/', 'other', '   ')", "submit_error_report('/', 'other', repeat('x', 1001))",
      "record_vocab_result('c1:pain', true)", "record_vocab_result('a1:Pain', true)", "record_vocab_result('a1:pain', null)",
      "save_writing_submission('A1', 'ee-a2-1', 'x')", "save_writing_submission('A1', 'ee-a1-1', ' ')",
      "save_writing_submission('A1', 'ee-a1-1', repeat('x', 2501))", "save_writing_submission('A1', 'ee-a1-1', 'x', '[1]')",
      "save_writing_submission('A1', 'ee-a1-1', 'x', null, 26)"
    ]) await expectError(as(db, student(A), (q) => q(`select public.${call}`)), '22023');
  });

  test('formules après toutes les migrations : minutes réduites conservées', async () => {
    const { rows } = await db.query("select id, tutor_daily_limit as d, tutor_weekly_minutes as w from public.plans where id in ('standard', 'premium') order by id");
    assert.deepEqual(rows, [{ id: 'premium', d: 20, w: 140 }, { id: 'standard', d: 10, w: 70 }]);
  });
});

describe('sauvegarde des données de TEST (scripts/backup-test.mjs)', () => {
  test('toutes les tables de public sont sauvegardées, avec leurs propres lignes', async () => {
    const db = await freshDatabase();
    try {
      await signup(db, A, { full_name: 'Élève A' });
      await db.query("insert into public.beta_invites (email) values ('invite@test.invalid')");
      await as(db, student(A), async (q) => {
        await save(q, 'A1', 1, 2, 3);
        await q('select public.increment_tutor_usage()');
        await q("select * from public.save_assessment_result('stage', 'A1', 'A1.1', 8, 10)");
        for (const { call } of STUDENT_TABLES) await q(call);
      }, { commit: true });
      const { comptes, ...saved } = (await db.query(readFileSync(new URL('../supabase/verification/sauvegarde-donnees.sql', import.meta.url), 'utf8'))).rows[0].donnees;
      // Liste lue dans la base : une future table oubliée dans la sauvegarde fait échouer ce test.
      const { rows: tables } = await db.query("select tablename as name from pg_tables where schemaname = 'public' order by 1");
      assert.deepEqual(Object.keys(saved).sort(), tables.map((t) => t.name).sort(), 'tables de supabase/verification/sauvegarde-donnees.sql');
      for (const { name } of tables) {
        const { rows } = await db.query(`select to_jsonb(t) as line from public.${name} t`);
        assert.ok(rows.length > 0, `${name} : le test doit y mettre une donnée`);
        assert.deepEqual(saved[name], rows.map((r) => r.line), name);
      }
      assert.equal(comptes, 1);
    } finally {
      await db.close();
    }
  });
});

describe('réparation de l’historique de TEST (docs/PLAN-REPARATION-MIGRATIONS.md), répétée en local', () => {
  const WRITING = '20261217010000_writing_submissions.sql';
  const sqlFile = (path) => readFileSync(new URL(`../supabase/${path}`, import.meta.url), 'utf8');
  const versionOf = (name) => name.split('_')[0];
  const titleOf = (name) => name.slice(15, -4);
  // Numéros constatés sur TEST le 17/12/2026.
  const RENAMED = {
    20261130000000: '20261128232138', 20261201000000: '20261129092532', 20261202000000: '20261130215607',
    20261203000000: '20261201202202', 20261216000000: '20261216220037', 20261217000000: '20261216222356'
  };
  const APPLIED = LATER_NAMES.filter((name) => name < WRITING); // état de TEST ce jour-là

  async function likeTest() {
    const db = await freshDatabase({ withLater: false });
    for (const name of APPLIED) await db.exec(migration(name));
    await db.exec(`create schema supabase_migrations;
      create table supabase_migrations.schema_migrations (version text primary key, statements text[], name text, created_by text, idempotency_key text unique, rollback text[]);`);
    for (const name of APPLIED) {
      await db.query('insert into supabase_migrations.schema_migrations (version, statements, name, created_by) values ($1, $2, $3, $4)',
        [RENAMED[versionOf(name)] ?? versionOf(name), [migration(name), "select 'a''b', E'\\n', \"c\""], titleOf(name), 'x']);
    }
    await signup(db, A, {});
    for (const { table, call } of STUDENT_TABLES) {
      if (table !== 'writing_submissions') await as(db, student(A), (q) => q(call), { commit: true });
    }
    await as(db, student(A), (q) => q("select * from public.save_assessment_result('vocab_session', 'A1', 'voc-a1-famille', 8, 10)"), { commit: true });
    return db;
  }
  const history = async (db) => (await db.query('select * from supabase_migrations.schema_migrations order by version')).rows;
  const schema = async (db) => (await db.query(sqlFile('verification/empreinte-schema.sql'))).rows;
  // writing_submissions n'existait pas encore sur TEST ce jour-là : retirée de la sauvegarde.
  const BACKUP = sqlFile('verification/sauvegarde-donnees.sql').replace(/,\s*'writing_submissions', \(select[^)]*\([^)]*\)[^)]*\)/, '');
  const data = async (db) => (await db.query(BACKUP)).rows[0].donnees;

  test('les fichiers de sauvegarde et de comparaison sont en lecture seule', () => {
    for (const name of ['empreinte-schema', 'sauvegarde-historique', 'sauvegarde-donnees']) assertReadOnly(sqlFile(`verification/${name}.sql`));
    for (const sql of ['delete from t', 'select 1; drop table t', 'with x as (delete from t returning *) select * from x']) {
      assert.throws(() => assertReadOnly(sql), /ARRÊT/);
    }
  });

  test('réparation, writing_submissions, puis retours : aucune donnée modifiée, état de départ retrouvé', async () => {
    const db = await likeTest();
    const complete = await freshDatabase({ without: [SERVER_DELETION] });
    try {
      const [historyBefore, schemaBefore, dataBefore] = [await history(db), await schema(db), await data(db)];
      assert.equal(dataBefore.assessment_results.length, 1);
      const restore = restoreHistorySql((await db.query(sqlFile('verification/sauvegarde-historique.sql'))).rows);

      // Effet de « migration repair » : applied (numéros locaux), puis reverted (numéros de TEST).
      for (const name of APPLIED.filter((n) => RENAMED[versionOf(n)])) {
        await db.query('insert into supabase_migrations.schema_migrations (version, statements, name) values ($1, $2, $3)',
          [versionOf(name), [migration(name)], titleOf(name)]);
      }
      await db.query('delete from supabase_migrations.schema_migrations where version = any($1)', [Object.values(RENAMED)]);
      assert.deepEqual((await history(db)).map((r) => r.version), APPLIED.map(versionOf));
      assert.deepEqual(await schema(db), schemaBefore);
      assert.deepEqual(await data(db), dataBefore);

      // Retour en arrière de l'historique, avec le fichier de sauvegarde.
      await db.exec(restore);
      assert.deepEqual(await history(db), historyBefore);

      // Nouvelle migration, script de vérification, puis retour en arrière.
      await db.exec(migration(WRITING));
      assert.deepEqual(await schema(db), await schema(complete));
      const results = await db.exec(sqlFile('verification/tests-textes-ecrits.sql'));
      assert.ok(results.some((r) => r.rows?.[0]?.resultat === 'TOUS LES TESTS DES TEXTES ÉCRITS RÉUSSIS'));
      assert.equal((await db.query('select count(*)::int as n from public.writing_submissions')).rows[0].n, 0, 'rien n’est conservé');
      assert.deepEqual(await data(db), dataBefore);
      await db.exec(sqlFile('retour/writing_submissions.sql'));
      assert.deepEqual(await schema(db), schemaBefore);
      assert.deepEqual(await data(db), dataBefore);
    } finally {
      await db.close();
      await complete.close();
    }
  });

  test('le retour de writing_submissions s’arrête si un texte d’élève existe', async () => {
    const db = await freshDatabase();
    try {
      await signup(db, A, {});
      await as(db, student(A), (q) => q(STUDENT_TABLES[3].call), { commit: true });
      await assert.rejects(db.exec(sqlFile('retour/writing_submissions.sql')), /ARRÊT/);
      await db.exec('rollback');
      assert.equal((await db.query('select count(*)::int as n from public.writing_submissions')).rows[0].n, 1);
    } finally {
      await db.close();
    }
  });

  test('ne pas rejouer les anciens fichiers : phrase_series échoue dès qu’une séance de vocabulaire existe (23514)', async () => {
    const db = await likeTest();
    try {
      await expectError(db.exec(migration('20261216000000_phrase_series.sql')), '23514');
    } finally {
      await db.close();
    }
  });

  test('tests-textes-ecrits.sql échoue si la migration manque', async () => {
    const db = await likeTest();
    try {
      await assert.rejects(db.exec(sqlFile('verification/tests-textes-ecrits.sql')), /writing_submissions/);
    } finally {
      await db.close();
    }
  });
});

// Réglage réel de TEST : sans invitation, la base refuse les comptes fictifs des scripts.
describe('scripts de l’étape 5 avec l’inscription sur invitation activée (comme sur TEST)', () => {
  for (const [file, message] of [
    ['tests-textes-ecrits.sql', 'TOUS LES TESTS DES TEXTES ÉCRITS RÉUSSIS'],
    ['tests-resultats-evaluations.sql', "TOUS LES TESTS DES RÉSULTATS D'ÉVALUATION RÉUSSIS"]
  ]) {
    test(`${file} : réussit et ne laisse rien après le ROLLBACK`, async () => {
      const db = await freshDatabase();
      try {
        await db.exec("update public.app_settings set value = 'true'::jsonb where key = 'beta_invite_only'");
        const results = await db.exec(readFileSync(new URL(`../supabase/verification/${file}`, import.meta.url), 'utf8'));
        assert.ok(results.some((r) => r.rows?.[0]?.resultat === message));
        const { rows } = await db.query(`
          select (select count(*)::int from auth.users) as comptes,
                 (select count(*)::int from public.beta_invites) as invitations,
                 (select count(*)::int from public.assessment_results) as resultats,
                 (select count(*)::int from public.writing_submissions) as textes,
                 (select value from public.app_settings where key = 'beta_invite_only') as invitation_obligatoire`);
        assert.deepEqual(rows, [{ comptes: 0, invitations: 0, resultats: 0, textes: 0, invitation_obligatoire: true }]);
        await expectError(signup(db, A, {}), 'P0001'); // la règle est toujours active
      } finally {
        await db.close();
      }
    });
  }
});

describe('suppression du compte par le serveur (20261218000000_server_account_deletion.sql)', () => {
  const call = (q) => q('select public.delete_my_account()');
  const usersLeft = async (db) => (await db.query('select id from auth.users order by id')).rows.map((r) => r.id);

  test('appel direct refusé à l’élève et au visiteur ; réexécutable ; le retour en arrière le rétablit', async () => {
    const db = await freshDatabase();
    try {
      await signup(db, A, {});
      await signup(db, B, {});
      await db.exec(migration(SERVER_DELETION));
      for (const who of [student(A), anon, { role: 'service_role' }]) await expectError(as(db, who, call), '42501');
      assert.deepEqual(await usersLeft(db), [A, B]);
      await db.exec(readFileSync(new URL('../supabase/retour/server_account_deletion.sql', import.meta.url), 'utf8'));
      await expectError(as(db, anon, call), '42501');
      await as(db, student(A), call, { commit: true });
      assert.deepEqual(await usersLeft(db), [B]);
    } finally {
      await db.close();
    }
  });

  test('toutes les données de l’élève disparaissent, dans TOUTES les tables ; celles de l’autre restent', async () => {
    const db = await freshDatabase();
    try {
      for (const id of [A, B]) {
        await signup(db, id, { full_name: 'Élève', phone: '0600000000' });
        await as(db, student(id), async (q) => {
          await save(q, 'A1', 1, 2, 3);
          await q('select public.increment_tutor_usage()');
          await q("select * from public.save_assessment_result('stage', 'A1', 'A1.1', 8, 10)");
          for (const { call: write } of STUDENT_TABLES) await q(write);
        }, { commit: true });
      }
      // Tables qui désignent un élève : trouvées dans la base, pour ne pas oublier une future table.
      const { rows: tables } = await db.query(`
        select c.conrelid::regclass::text as name, a.attname as col, c.confdeltype as rule
          from pg_constraint c join pg_attribute a on a.attrelid = c.conrelid and a.attnum = c.conkey[1]
         where c.contype = 'f' and c.confrelid = 'auth.users'::regclass and c.connamespace = 'public'::regnamespace`);
      assert.deepEqual(tables.map((t) => t.name).sort(), ['assessment_results', 'error_reports', 'lesson_progress', 'profiles',
        'review_items', 'subscriptions', 'tutor_usage', 'vocab_progress', 'writing_submissions']);
      const { rows: columns } = await db.query(`
        select table_name from information_schema.columns where table_schema = 'public' and column_name = 'user_id'`);
      for (const { table_name: name } of columns) assert.ok(tables.some((t) => t.name === name), `${name} : user_id sans lien vers auth.users`);
      const count = async (table, id) => (await db.query(`select count(*)::int as n from public.${table.name} where ${table.col} = $1`, [id])).rows[0].n;
      for (const table of tables) {
        assert.equal(table.rule, 'c', `${table.name} : effacement en cascade`);
        assert.ok(await count(table, A) > 0, `${table.name} : le test doit y mettre une donnée`);
      }
      await deleteUser(db, A);
      for (const table of tables) assert.deepEqual([await count(table, A), await count(table, B) > 0], [0, true], table.name);
    } finally {
      await db.close();
    }
  });
});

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
import { readFileSync } from 'node:fs';
import { after, before, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { PGlite } from '@electric-sql/pglite';
import { createServer } from 'vite';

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
const LATER_NAMES = ['20261124000000_delete_account.sql'];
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

async function freshDatabase({ withInit = true, withHardening = true, withGrants = true, withLater = withGrants, defaults = 'supabase' } = {}) {
  const db = new PGlite();
  await db.exec(SUPABASE_SHIM);
  await db.exec(defaults === 'legacy' ? LEGACY_DEFAULTS : SUPABASE_DEFAULTS);
  if (withInit) await db.exec(INIT);
  if (withHardening) await db.exec(HARDENING);
  if (withGrants) await db.exec(GRANTS);
  if (withLater) for (const sql of LATER) await db.exec(sql);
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

  test('tables créées, RLS active', async () => {
    const { rows } = await db.query(`
      select c.relname, c.relrowsecurity from pg_class c join pg_namespace n on n.oid = c.relnamespace
      where n.nspname = 'public' and c.relkind = 'r' order by 1`);
    assert.deepEqual(rows, [
      { relname: 'lesson_progress', relrowsecurity: true },
      { relname: 'profiles', relrowsecurity: true },
      { relname: 'tutor_usage', relrowsecurity: true }
    ]);
  });

  test('règles RLS : 4 règles, toutes réservées à authenticated, aucune écriture sur lesson_progress', async () => {
    const { rows } = await db.query(`
      select tablename, policyname, cmd, roles::text as roles, qual from pg_policies
      where schemaname = 'public' order by tablename, policyname`);
    assert.deepEqual(rows.map((r) => [r.tablename, r.policyname, r.cmd]), [
      ['lesson_progress', 'progress_select_own', 'SELECT'],
      ['profiles', 'profiles_select_own', 'SELECT'],
      ['profiles', 'profiles_update_own', 'UPDATE'],
      ['tutor_usage', 'tutor_usage_select_own', 'SELECT']
    ]);
    for (const row of rows) {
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
      ['delete_my_account', 'handle_new_user', 'increment_tutor_usage', 'save_lesson_result', 'touch_updated_at']);
    assert.deepEqual([byName.delete_my_account.anon, byName.delete_my_account.authenticated], [false, true]);
    for (const name of ['delete_my_account', 'handle_new_user', 'increment_tutor_usage', 'save_lesson_result']) {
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
      { tgname: 'on_auth_user_created', tbl: 'auth.users' },
      { tgname: 'profiles_touch_updated_at', tbl: 'profiles' }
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
    const server = await createServer({ root, logLevel: 'error', server: { middlewareMode: true }, appType: 'custom' });
    let count = 0;
    try {
      const { lessonsByLevel } = await server.ssrLoadModule('/src/data/lessons.js');
      await as(db, student(A), async (q) => {
        for (const [level, lessons] of Object.entries(lessonsByLevel)) {
          for (const lesson of lessons) {
            assert.equal(typeof await save(q, level, lesson.id, lesson.quiz.length, lesson.quiz.length), 'boolean');
            count += 1;
          }
        }
      }); // transaction annulée : ces essais ne restent pas en base
    } finally {
      await server.close();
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
                   where n.nspname = 'public' and c.relkind = 'r' order by 1`;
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
    const db = await freshDatabase();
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
    const db = await freshDatabase();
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
    const db = await freshDatabase();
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
    const db = await freshDatabase();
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
    const db = await freshDatabase();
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
      await assert.rejects(db.exec(SCRIPT), /delete_my_account/);
    } finally {
      await db.close();
    }
  });
});

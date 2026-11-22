// Tests de la migration 20261122000000_hardening.sql et de src/lib/progress.js.
// Run: npm run test:security   (aucun accès réseau, aucune base de données, aucune dépendance ajoutée)
//
// Limite assumée : aucun PostgreSQL n'est disponible ici. Le SQL est donc vérifié par lecture
// (structure, droits, règles RLS, signatures), ses règles métier sont rejouées en JavaScript à partir
// des constantes lues DANS le fichier SQL, et les bornes sont confrontées aux vraies leçons.
// L'exécution réelle doit se faire ensuite sur le projet Supabase TEST.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const stripComments = (sql) => sql.replace(/--[^\n]*/g, '');

const INIT = read('supabase/migrations/20261119000000_init.sql');
const HARDENING = read('supabase/migrations/20261122000000_hardening.sql');
const SQL = stripComments(HARDENING);
const SIGNUP = read('src/pages/Signup.jsx');
const PROGRESS = read('src/lib/progress.js');

function functionBody(sql, name) {
  const match = sql.match(new RegExp(`create or replace function public\\.${name}\\(([\\s\\S]*?)\\$\\$([\\s\\S]*?)\\$\\$`, 'i'));
  assert.ok(match, `fonction ${name} introuvable`);
  return { header: match[1], body: match[2] };
}

// ---------------------------------------------------------------- migration initiale intacte

test('la migration initiale n’a pas été modifiée', () => {
  const hash = createHash('sha256').update(readFileSync(new URL('../supabase/migrations/20261119000000_init.sql', import.meta.url))).digest('hex');
  assert.equal(hash, '2327d497beb5e361e2abffd8797170e4c08c4c2a2dbf73adc0c794e7826c456c');
});

test('la migration de correction est marquée préparée et non appliquée', () => {
  assert.match(HARDENING, /PRÉPARÉE, NON APPLIQUÉE/);
  assert.match(HARDENING, /APRÈS 20261119000000_init\.sql/);
});

// ---------------------------------------------------------------- E1 : plus d'écriture directe

test('E1 : les règles d’écriture directe de lesson_progress sont supprimées et jamais recréées', () => {
  for (const policy of ['progress_insert_own', 'progress_update_own', 'progress_delete_own']) {
    assert.match(SQL, new RegExp(`drop policy if exists "${policy}" on public\\.lesson_progress;`));
    assert.doesNotMatch(SQL, new RegExp(`create policy "${policy}"`));
  }
  assert.doesNotMatch(SQL, /create policy [^;]* on public\.lesson_progress\s+for (insert|update|delete|all)/i);
  assert.match(SQL, /revoke insert, update, delete, truncate, references, trigger on public\.lesson_progress from authenticated;/);
});

test('E1 : save_lesson_result est la seule voie d’écriture, sécurisée', () => {
  const { header } = functionBody(SQL, 'save_lesson_result');
  assert.match(header, /p_level text,\s*p_lesson_id integer,\s*p_score integer,\s*p_total integer/);
  assert.match(header, /returns boolean/);
  assert.match(header, /security definer\s+set search_path = ''/);
  assert.match(SQL, /revoke execute on function public\.save_lesson_result\(text, integer, integer, integer\) from public, anon;/);
  assert.match(SQL, /grant execute on function public\.save_lesson_result\(text, integer, integer, integer\) to authenticated;/);
});

test('E1 : l’élève est identifié par auth.uid(), jamais par un paramètre', () => {
  const { header, body } = functionBody(SQL, 'save_lesson_result');
  assert.doesNotMatch(header, /p_user/);
  assert.match(body, /values \(auth\.uid\(\), p_level, p_lesson_id, p_score, p_total, now\(\)\)/);
  assert.match(body, /if auth\.uid\(\) is null then/);
});

// ---------------------------------------------------------------- règles de save_lesson_result rejouées

// Constantes lues dans le SQL (et non recopiées) : le test suit le fichier.
const { body: SAVE } = functionBody(SQL, 'save_lesson_result');
const LEVELS = SAVE.match(/p_level not in \(([^)]+)\)/)[1].split(',').map((s) => s.trim().replace(/'/g, ''));
const [ID_MIN, ID_MAX] = SAVE.match(/p_lesson_id not between (\d+) and (\d+)/).slice(1).map(Number);
const [TOTAL_MIN, TOTAL_MAX] = SAVE.match(/p_total not between (\d+) and (\d+)/).slice(1).map(Number);

function simulate(store, userId, { level, lessonId, score, total }) {
  if (!userId) throw Object.assign(new Error('not authenticated'), { code: '28000' });
  const values = [level, lessonId, score, total];
  const isInt = (v) => Number.isInteger(v);
  if (values.some((v) => v === null || v === undefined) || !LEVELS.includes(level)
      || !isInt(lessonId) || lessonId < ID_MIN || lessonId > ID_MAX
      || !isInt(total) || total < TOTAL_MIN || total > TOTAL_MAX
      || !isInt(score) || score < 0 || score > total) {
    throw Object.assign(new Error('invalid lesson result'), { code: '22023' });
  }
  const key = `${userId}|${level}|${lessonId}`;
  const existing = store.get(key);
  if (existing && !(score > existing.score)) return false; // ON CONFLICT … WHERE excluded.score > score
  store.set(key, { userId, level, lessonId, score, total });
  return true;
}

test('M3 : le SQL ne met à jour que si le nouveau score est strictement supérieur', () => {
  assert.match(SAVE, /on conflict \(user_id, level, lesson_id\) do update/);
  assert.match(SAVE, /where excluded\.score > public\.lesson_progress\.score;/);
  assert.match(SAVE, /get diagnostics v_rows = row_count;\s*return v_rows > 0;/);
});

test('M3 : scores croissants, décroissants et égaux', () => {
  const store = new Map();
  const play = (score) => simulate(store, 'eleve-a', { level: 'A1', lessonId: 3, score, total: 5 });
  assert.equal(play(2), true);   // première fois : enregistré
  assert.equal(play(4), true);   // meilleur : enregistré
  assert.equal(play(3), false);  // moins bon : ignoré
  assert.equal(play(4), false);  // égal : ignoré (même comportement que l'ancien code)
  assert.equal(play(0), false);
  assert.equal(store.get('eleve-a|A1|3').score, 4);
  assert.equal(play(5), true);
  assert.equal(store.get('eleve-a|A1|3').score, 5);
});

test('isolation : les résultats d’un élève ne touchent jamais ceux d’un autre', () => {
  const store = new Map();
  simulate(store, 'eleve-a', { level: 'A1', lessonId: 3, score: 5, total: 5 });
  assert.equal(simulate(store, 'eleve-b', { level: 'A1', lessonId: 3, score: 1, total: 5 }), true);
  assert.equal(store.get('eleve-a|A1|3').score, 5);
  assert.equal(store.get('eleve-b|A1|3').score, 1);
  assert.throws(() => simulate(store, null, { level: 'A1', lessonId: 3, score: 1, total: 5 }), { code: '28000' });
});

test('bornes : valeurs invalides refusées', () => {
  const store = new Map();
  const bad = [
    { level: 'C1', lessonId: 1, score: 1, total: 5 },
    { level: 'a1', lessonId: 1, score: 1, total: 5 },
    { level: 'A1', lessonId: 0, score: 1, total: 5 },
    { level: 'A1', lessonId: ID_MAX + 1, score: 1, total: 5 },
    { level: 'A1', lessonId: 1, score: 1, total: 0 },
    { level: 'A1', lessonId: 1, score: 1, total: TOTAL_MAX + 1 },
    { level: 'A1', lessonId: 1, score: -1, total: 5 },
    { level: 'A1', lessonId: 1, score: 6, total: 5 },
    { level: null, lessonId: 1, score: 1, total: 5 },
    { level: 'A1', lessonId: null, score: 1, total: 5 },
    { level: 'A1', lessonId: 1, score: null, total: 5 },
    { level: 'A1', lessonId: 1, score: 1, total: null }
  ];
  for (const values of bad) {
    assert.throws(() => simulate(store, 'eleve-a', values), { code: '22023' }, JSON.stringify(values));
  }
  assert.equal(store.size, 0);
  // Le SQL refuse explicitement les valeurs nulles (sinon « not between » vaudrait NULL et laisserait passer).
  assert.match(SAVE, /p_level is null or p_lesson_id is null or p_score is null or p_total is null/);
});

test('bornes : la contrainte de table correspond aux bornes de la fonction', () => {
  assert.match(SQL, new RegExp(`check \\(lesson_id <= ${ID_MAX} and total <= ${TOTAL_MAX}\\) not valid;`));
  assert.match(INIT, /lesson_id\s+integer not null check \(lesson_id > 0\)/);
  assert.match(INIT, /total\s+integer not null check \(total > 0 and score <= total\)/);
});

// ---------------------------------------------------------------- vraies leçons : aucune donnée légitime refusée

test('données légitimes : toutes les vraies leçons passent les bornes', async () => {
  const server = await createServer({ mode: 'test', root, logLevel: 'error', server: { middlewareMode: true }, appType: 'custom' });
  try {
    const { lessonsByLevel } = await server.ssrLoadModule('/src/data/lessons.js');
    let count = 0;
    for (const [level, lessons] of Object.entries(lessonsByLevel)) {
      assert.ok(LEVELS.includes(level), level);
      for (const lesson of lessons) {
        const total = lesson.quiz.length;
        assert.ok(Number.isInteger(lesson.id) && lesson.id >= ID_MIN && lesson.id <= ID_MAX, `${level}-${lesson.id}`);
        assert.ok(total >= TOTAL_MIN && total <= TOTAL_MAX, `${level}-${lesson.id} : ${total} questions`);
        for (const score of [0, total]) {
          assert.equal(simulate(new Map(), 'eleve-a', { level, lessonId: lesson.id, score, total }), true);
        }
        count += 1;
      }
    }
    assert.ok(count >= 200, `${count} leçons seulement`);
  } finally {
    await server.close();
  }
});

// ---------------------------------------------------------------- M1 : inscription robuste

const { header: NEW_USER_HEADER, body: NEW_USER } = functionBody(SQL, 'handle_new_user');

test('M1 : la liste des genres du SQL est exactement celle du formulaire d’inscription', () => {
  const formValues = [...SIGNUP.matchAll(/<option value="([^"]*)"/g)].map((m) => m[1]).filter(Boolean);
  const sqlValues = NEW_USER.match(/v_gender not in \(([^)]+)\)/)[1].split(',').map((s) => s.trim().replace(/'/g, ''));
  assert.deepEqual([...sqlValues].sort(), [...formValues].sort());
  const initValues = INIT.match(/gender\s+text check \(gender in \(([^)]+)\)\)/)[1].split(',').map((s) => s.trim().replace(/'/g, ''));
  assert.deepEqual([...sqlValues].sort(), [...initValues].sort());
});

test('M1 : une métadonnée invalide ne peut plus faire échouer l’inscription', () => {
  assert.match(NEW_USER_HEADER, /security definer\s+set search_path = ''/);
  // Genre inconnu -> NULL ; date : format vérifié, conversion protégée, bornes vérifiées.
  assert.match(NEW_USER, /v_gender not in \('male', 'female', 'other', 'prefer_not_to_say'\) then\s+v_gender := null;/);
  assert.match(NEW_USER, /if v_birth_text ~ '\^\\d\{4\}-\\d\{2\}-\\d\{2\}\$' then/);
  assert.match(NEW_USER, /begin\s+v_birth := v_birth_text::date;\s+exception when others then\s+v_birth := null;\s+end;/);
  assert.match(NEW_USER, /v_birth < date '1900-01-01' or v_birth > current_date\) then\s+v_birth := null;/);
  // Longueurs tronquées aux limites des contraintes de la table.
  assert.match(NEW_USER, /left\(nullif\(btrim\(new\.raw_user_meta_data ->> 'full_name'\), ''\), 100\)/);
  assert.match(NEW_USER, /left\(nullif\(btrim\(new\.raw_user_meta_data ->> 'phone'\), ''\), 30\)/);
  assert.match(NEW_USER, /on conflict \(id\) do nothing;/);
});

// Rejoue la normalisation du déclencheur sur des métadonnées réalistes et piégées.
function normalize(meta) {
  const trim = (v) => (typeof v === 'string' ? v.trim() : v);
  const blankToNull = (v) => (v === '' || v === undefined ? null : v);
  let gender = blankToNull(trim(meta.gender));
  if (gender !== null && !['male', 'female', 'other', 'prefer_not_to_say'].includes(gender)) gender = null;
  let birth = null;
  const text = trim(meta.date_of_birth);
  if (typeof text === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(text)) {
    const [y, m, d] = text.split('-').map(Number);
    const date = new Date(Date.UTC(y, m - 1, d));
    if (date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d) birth = text;
  }
  const today = new Date().toISOString().slice(0, 10);
  if (birth !== null && (birth < '1900-01-01' || birth > today)) birth = null;
  const cut = (v, n) => (v === null ? null : [...v].slice(0, n).join(''));
  return {
    full_name: cut(blankToNull(trim(meta.full_name)) ?? null, 100),
    gender,
    date_of_birth: birth,
    phone: cut(blankToNull(trim(meta.phone)) ?? null, 30)
  };
}

test('M1 : métadonnées invalides -> compte créé avec des valeurs nettoyées', () => {
  const future = `${new Date().getUTCFullYear() + 1}-01-01`;
  const cases = [
    [{ full_name: 'Kavi', gender: 'female', date_of_birth: '2001-04-12', phone: '+33 6 12 34 56 78' },
     { full_name: 'Kavi', gender: 'female', date_of_birth: '2001-04-12', phone: '+33 6 12 34 56 78' }],
    [{ full_name: '', gender: '', date_of_birth: '', phone: '' },
     { full_name: null, gender: null, date_of_birth: null, phone: null }],
    [{}, { full_name: null, gender: null, date_of_birth: null, phone: null }],
    [{ gender: 'Male' }, { full_name: null, gender: null, date_of_birth: null, phone: null }],
    [{ gender: 'robot' }, { full_name: null, gender: null, date_of_birth: null, phone: null }],
    [{ date_of_birth: '2025-02-30' }, { full_name: null, gender: null, date_of_birth: null, phone: null }],
    [{ date_of_birth: '31/12/2000' }, { full_name: null, gender: null, date_of_birth: null, phone: null }],
    [{ date_of_birth: 'pas une date' }, { full_name: null, gender: null, date_of_birth: null, phone: null }],
    [{ date_of_birth: '1899-12-31' }, { full_name: null, gender: null, date_of_birth: null, phone: null }],
    [{ date_of_birth: future }, { full_name: null, gender: null, date_of_birth: null, phone: null }],
    [{ full_name: 'x'.repeat(300), phone: '9'.repeat(50) },
     { full_name: 'x'.repeat(100), gender: null, date_of_birth: null, phone: '9'.repeat(30) }],
    [{ full_name: '  கவி  ' }, { full_name: 'கவி', gender: null, date_of_birth: null, phone: null }]
  ];
  for (const [meta, expected] of cases) {
    assert.deepEqual(normalize(meta), expected, JSON.stringify(meta));
  }
});

// ---------------------------------------------------------------- M2 : profils

test('M2 : seules les colonnes de l’application sont modifiables', () => {
  assert.match(SQL, /revoke update on public\.profiles from anon, authenticated;/);
  const granted = SQL.match(/grant update \(([^)]+)\) on public\.profiles to authenticated;/)[1].split(',').map((s) => s.trim());
  assert.deepEqual(granted.sort(), ['current_level', 'date_of_birth', 'full_name', 'gender', 'phone']);
  for (const column of ['id', 'created_at', 'updated_at']) assert.ok(!granted.includes(column), column);
  // Le frontend ne modifie que current_level (Dashboard.jsx).
  const dashboard = read('src/pages/Dashboard.jsx');
  for (const [, changes] of dashboard.matchAll(/updateProfile\(\{([^}]*)\}\)/g)) {
    for (const [, column] of changes.matchAll(/(\w+)\s*:/g)) assert.ok(granted.includes(column), column);
  }
});

test('M2 : contraintes de longueur et de date, cohérentes avec le déclencheur', () => {
  assert.match(SQL, /check \(char_length\(full_name\) <= 100\) not valid;/);
  assert.match(SQL, /check \(char_length\(phone\) <= 30\) not valid;/);
  assert.match(SQL, /check \(date_of_birth between date '1900-01-01' and current_date\) not valid;/);
  // Le formulaire borne déjà la date au jour même.
  assert.match(SIGNUP, /max=\{new Date\(\)\.toISOString\(\)\.slice\(0, 10\)\}/);
});

// ---------------------------------------------------------------- F1, F2 : fonctions de déclencheur

test('F1 + F2 : search_path fixé et fonctions de déclencheur fermées aux clients', () => {
  assert.match(SQL, /alter function public\.touch_updated_at\(\) set search_path = '';/);
  assert.match(SQL, /revoke execute on function public\.handle_new_user\(\) from public, anon, authenticated;/);
  assert.match(SQL, /revoke execute on function public\.touch_updated_at\(\) from public, anon, authenticated;/);
  assert.match(SQL, /grant execute on function public\.increment_tutor_usage\(\) to authenticated;/);
});

test('toutes les fonctions SECURITY DEFINER ont un search_path vide', () => {
  for (const sql of [INIT, HARDENING]) {
    for (const match of stripComments(sql).matchAll(/create or replace function public\.(\w+)\(([\s\S]*?)as \$\$/g)) {
      if (/security definer/.test(match[2])) assert.match(match[2], /set search_path = ''/, match[1]);
    }
  }
});

// ---------------------------------------------------------------- F3 : règles RLS

test('F3 : chaque règle recréée vise authenticated et utilise (select auth.uid())', () => {
  const policies = [...SQL.matchAll(/create policy "([^"]+)" on public\.(\w+)([\s\S]*?);/g)];
  assert.deepEqual(policies.map((p) => p[1]).sort(),
    ['profiles_select_own', 'profiles_update_own', 'progress_select_own', 'tutor_usage_select_own']);
  for (const [, name, , definition] of policies) {
    assert.match(definition, /\bto authenticated\b/, name);
    assert.match(definition, /\(select auth\.uid\(\)\)/, name);
    assert.doesNotMatch(definition.replace(/\(select auth\.uid\(\)\)/g, ''), /auth\.uid\(\)/, name);
    assert.match(SQL, new RegExp(`drop policy if exists "${name}"`), name);
  }
});

test('isolation : chaque règle compare l’élève connecté à sa propre ligne', () => {
  assert.match(SQL, /"profiles_select_own" on public\.profiles\s+for select to authenticated using \(\(select auth\.uid\(\)\) = id\)/);
  assert.match(SQL, /"profiles_update_own" on public\.profiles\s+for update to authenticated\s+using \(\(select auth\.uid\(\)\) = id\) with check \(\(select auth\.uid\(\)\) = id\)/);
  assert.match(SQL, /"progress_select_own" on public\.lesson_progress\s+for select to authenticated using \(\(select auth\.uid\(\)\) = user_id\)/);
  assert.match(SQL, /"tutor_usage_select_own" on public\.tutor_usage\s+for select to authenticated using \(\(select auth\.uid\(\)\) = user_id\)/);
});

// ---------------------------------------------------------------- F4 : droits de table

test('F4 : aucun droit pour anon, écriture fermée sauf la mise à jour contrôlée du profil', () => {
  assert.match(SQL, /revoke all on public\.profiles, public\.lesson_progress, public\.tutor_usage from anon;/);
  assert.match(SQL, /revoke insert, delete, truncate, references, trigger on public\.profiles from authenticated;/);
  assert.match(SQL, /revoke insert, update, delete, truncate, references, trigger on public\.tutor_usage from authenticated;/);
  // La lecture (select) reste accordée : l'application lit profil, progression et compteur.
  assert.doesNotMatch(SQL, /revoke [^;]*select[^;]* from authenticated/i);
});

test('migration réexécutable : chaque contrainte est supprimée avant d’être recréée', () => {
  for (const [, name] of SQL.matchAll(/add constraint (\w+)/g)) {
    assert.match(SQL, new RegExp(`drop constraint if exists ${name};`), name);
  }
});

// ---------------------------------------------------------------- progress.js exécuté réellement

async function loadProgressModule() {
  const server = await createServer({ mode: 'test',
    root,
    logLevel: 'error',
    server: { middlewareMode: true },
    appType: 'custom',
    resolve: { alias: [{ find: /^\.\.\/supabase$/, replacement: `${root}scripts/tests/fake-supabase.js` }] }
  });
  const module = await server.ssrLoadModule('/src/lib/progress.js');
  return { module, close: () => server.close() };
}

const fakeState = () => globalThis.__fakeSupabase;

test('progress.js : appelle la RPC avec les noms de paramètres du SQL, sans user_id', async () => {
  const { module, close } = await loadProgressModule();
  try {
    fakeState().calls.length = 0;
    fakeState().next = { data: true, error: null };
    const out = await module.saveLessonResult({ userId: 'ignoré', level: 'A1', lessonId: 3, score: 4, total: 5 });
    assert.deepEqual(out, { error: null, improved: true });
    assert.deepEqual(fakeState().calls, [{ type: 'rpc', name: 'save_lesson_result',
      args: { p_level: 'A1', p_lesson_id: 3, p_score: 4, p_total: 5 } }]);
    const sqlParams = [...functionBody(SQL, 'save_lesson_result').header.matchAll(/(p_\w+) (?:text|integer)/g)].map((m) => m[1]);
    assert.deepEqual(Object.keys(fakeState().calls[0].args), sqlParams);
  } finally {
    await close();
  }
});

test('progress.js : « improved » suit exactement la réponse de la base', async () => {
  const { module, close } = await loadProgressModule();
  try {
    for (const [data, improved] of [[true, true], [false, false], [null, false]]) {
      fakeState().next = { data, error: null };
      assert.deepEqual(await module.saveLessonResult({ level: 'B1', lessonId: 7, score: 1, total: 3 }),
        { error: null, improved });
    }
    const error = { message: 'invalid lesson result', code: '22023' };
    fakeState().next = { data: null, error };
    assert.deepEqual(await module.saveLessonResult({ level: 'B1', lessonId: 7, score: 9, total: 3 }),
      { error, improved: false });
  } finally {
    await close();
  }
});

test('progress.js : plus aucune lecture ni écriture directe pour enregistrer un résultat', async () => {
  assert.doesNotMatch(PROGRESS, /\.upsert\(|\.insert\(|\.update\(/);
  const { module, close } = await loadProgressModule();
  try {
    fakeState().calls.length = 0;
    fakeState().next = { data: false, error: null };
    await module.saveLessonResult({ level: 'A2', lessonId: 1, score: 0, total: 4 });
    assert.equal(fakeState().calls.length, 1);
    assert.equal(fakeState().calls[0].type, 'rpc');
  } finally {
    await close();
  }
});

test('progress.js : la lecture de la progression et la clé d’affichage sont inchangées', async () => {
  const { module, close } = await loadProgressModule();
  try {
    fakeState().calls.length = 0;
    const rows = [{ level: 'A1', lesson_id: 3, score: 4, total: 5, completed_at: '2026-11-22T10:00:00Z' }];
    fakeState().next = { data: rows, error: null };
    assert.deepEqual(await module.fetchProgress(), { data: rows, error: null });
    assert.deepEqual(fakeState().calls[0], { type: 'from', table: 'lesson_progress', steps: [
      ['select', 'level, lesson_id, score, total, completed_at'],
      ['order', 'completed_at', { ascending: false }]] });
    fakeState().next = { data: null, error: null };
    assert.deepEqual(await module.fetchProgress(), { data: [], error: null });
    assert.equal(module.progressKey('A1', 3), 'A1-3');
  } finally {
    await close();
  }
});

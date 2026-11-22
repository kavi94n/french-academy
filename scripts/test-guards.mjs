// Preuves des garde-fous d'environnement. Run: npm run test:guards
//  1. `.env.local` n'est jamais ouvert : toute tentative est interceptée avant le système de fichiers.
//  2. Vite (build, dev, Vitest, scripts) ne lit les variables que dans env/ et refuse tout mode autre que test.
//  3. Tout projet Supabase autre que pheosjvetkelgtaprlyh est refusé (config, application, CLI).
// Aucun de ces tests ne lit .env.local : l'intercepteur est installé AVANT les tentatives.
import '../config/env-local-guard.js';
import assert from 'node:assert/strict';
import fs, { existsSync, readFileSync } from 'node:fs';
import { readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { loadEnv, resolveConfig } from 'vite';
import { blockedEnvLocalAccesses } from '../config/env-local-guard.js';
import { assertAllowedRef, assertAllowedSupabaseEnv, TEST_SUPABASE_URL } from '../config/allowed-project.js';
import { checkCliArgs } from './supabase-test.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const ENV_LOCAL = resolve(root, '.env.local');

describe('1. .env.local jamais ouvert', () => {
  test('lecture, ouverture, copie et inspection interceptées (synchrones, rappels, promesses, imports nommés)', async () => {
    const before = blockedEnvLocalAccesses.length;
    assert.throws(() => readFileSync(ENV_LOCAL, 'utf8'), /garde-fou French Academy/);
    assert.throws(() => fs.openSync(ENV_LOCAL, 'r'), { code: 'ENOENT' });
    assert.throws(() => fs.statSync(ENV_LOCAL), { code: 'ENOENT' });
    assert.equal(fs.statSync(ENV_LOCAL, { throwIfNoEntry: false }), undefined);
    assert.throws(() => fs.copyFileSync(ENV_LOCAL, join(root, 'copie')), { code: 'ENOENT' });
    assert.throws(() => fs.createReadStream(ENV_LOCAL), { code: 'ENOENT' });
    assert.equal(existsSync(ENV_LOCAL), false);
    await assert.rejects(fs.promises.readFile(ENV_LOCAL), { code: 'ENOENT' });
    await assert.rejects(fs.promises.copyFile(ENV_LOCAL, join(root, 'copie')), { code: 'ENOENT' });
    await new Promise((done) => fs.readFile(ENV_LOCAL, (error) => { assert.equal(error.code, 'ENOENT'); done(); }));
    assert.throws(() => readFileSync(new URL(`file:///${ENV_LOCAL.replace(/\\/g, '/')}`)), { code: 'ENOENT' });
    assert.throws(() => fs.realpathSync.native(ENV_LOCAL), { code: 'ENOENT' }, 'variante .native protégée');
    assert.equal(typeof fs.realpathSync.native, 'function', 'propriétés d’origine conservées (Vite en dépend)');
    assert.equal(blockedEnvLocalAccesses.length - before, 12);
    assert.equal(existsSync(join(root, 'copie')), false, 'aucune copie créée');
  });

  test('les autres fichiers restent lisibles (.env.example, env/.env.test.local)', () => {
    assert.match(readFileSync(join(root, '.env.example'), 'utf8'), /VITE_SUPABASE_URL/);
    assert.match(readFileSync(join(root, 'env', '.env.test.local'), 'utf8'), /pheosjvetkelgtaprlyh/);
  });

  test('Vite charge env/ sans jamais tenter d’ouvrir .env.local, et obtient le projet TEST', async () => {
    const before = blockedEnvLocalAccesses.length;
    const config = await resolveConfig({ root, mode: 'test', logLevel: 'silent' }, 'build');
    assert.equal(config.envDir.replace(/\\/g, '/'), resolve(root, 'env').replace(/\\/g, '/'));
    assert.equal(config.env.VITE_SUPABASE_URL, TEST_SUPABASE_URL);
    // Vite cherche aussi env/.env.local (absent) : intercepté par précaution. Jamais le fichier racine.
    const attempts = blockedEnvLocalAccesses.slice(before).map((p) => resolve(root, p));
    assert.ok(attempts.every((p) => p === resolve(root, 'env', '.env.local')), attempts.join(', '));
    assert.ok(!attempts.includes(ENV_LOCAL), 'aucune tentative sur le .env.local racine');
    assert.deepEqual(Object.keys(loadEnv('development', join(root, 'env'), 'VITE_')), [], 'mode development : aucune variable');
  });

  test('aucun fichier du projet ne cherche à lire .env.local', () => {
    const allowed = new Set(['config/env-local-guard.js', 'scripts/test-guards.mjs']);
    const offenders = [];
    const walk = (dir) => {
      for (const entry of readdirSync(dir)) {
        if (['node_modules', '.git', 'dist', 'e2e-results', 'docs', 'supabase', '.env.local'].includes(entry)) continue;
        const path = join(dir, entry);
        if (statSync(path).isDirectory()) walk(path);
        else if (/\.(m?js|jsx|ts|json)$/.test(entry)) {
          const rel = path.slice(root.length).replace(/\\/g, '/').replace(/^\//, '');
          if (allowed.has(rel)) continue;
          const code = readFileSync(path, 'utf8').split('\n').filter((line) => !/^\s*(\/\/|\*|#)/.test(line)).join('\n');
          if (/['"`][^'"`]*\.env\.local['"`]/.test(code)) offenders.push(rel);
        }
      }
    };
    walk(root);
    assert.deepEqual(offenders, []);
  });

  test('scripts de build et de test : mode test uniquement', () => {
    const { scripts } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
    for (const name of ['dev', 'build', 'preview', 'dev:test', 'build:test']) assert.match(scripts[name], /--mode test/, name);
    assert.doesNotMatch(scripts['test:all'], /vite build(?! --mode test)/);
  });
});

describe('2. Vite refuse les autres modes et les autres projets', () => {
  const load = async (mode) => (await import(`../vite.config.js?mode=${mode}`)).default({ mode, command: 'build' });

  test('mode test : accepté (projet TEST)', async () => {
    const saved = process.env.VITEST;
    delete process.env.VITEST;
    try {
      const config = await load('test');
      assert.equal(config.envDir, 'env');
      await assert.rejects(async () => load('production'), /mode « production » refusé/);
      await assert.rejects(async () => load('development'), /mode « development » refusé/);
    } finally {
      if (saved !== undefined) process.env.VITEST = saved;
    }
  });
});

describe('3. tout autre projet Supabase est refusé', () => {
  const env = (url, key = 'sb_publishable_x') => ({ VITE_SUPABASE_URL: url, VITE_SUPABASE_PUBLISHABLE_KEY: key });

  test('configuration : seuls l’URL TEST exacte et une clé publique passent', () => {
    assert.deepEqual(assertAllowedSupabaseEnv(env(TEST_SUPABASE_URL)), { url: TEST_SUPABASE_URL, key: 'sb_publishable_x' });
    assert.throws(() => assertAllowedSupabaseEnv(env('https://zisamvztsswesfwgamjv.supabase.co')), /AI Acadamy/);
    assert.throws(() => assertAllowedSupabaseEnv(env('https://ckeqlgfpqgyerwgusslt.supabase.co')), /interdit/);
    assert.throws(() => assertAllowedSupabaseEnv(env('https://abcdefghijklmnopqrst.supabase.co')), /doit valoir exactement/);
    assert.throws(() => assertAllowedSupabaseEnv(env(`${TEST_SUPABASE_URL}/`)), /doit valoir exactement/);
    assert.throws(() => assertAllowedSupabaseEnv(env(TEST_SUPABASE_URL, 'sb_secret_x')), /clé publique/);
    assert.throws(() => assertAllowedSupabaseEnv(env(TEST_SUPABASE_URL, 'eyJhbGciOi.service_role')), /clé publique/);
    assert.throws(() => assertAllowedSupabaseEnv({}), /doit valoir exactement/);
  });

  test('référence de projet (CLI, scripts) : TEST seulement', () => {
    assert.equal(assertAllowedRef(' pheosjvetkelgtaprlyh\n'), 'pheosjvetkelgtaprlyh');
    assert.throws(() => assertAllowedRef('zisamvztsswesfwgamjv'), /AI Acadamy/);
    assert.throws(() => assertAllowedRef('ckeqlgfpqgyerwgusslt'), /interdit/);
    assert.throws(() => assertAllowedRef(''), /refusé/);
  });

  test('enveloppe de la CLI : projet lié TEST, pas de --project-ref, --db-url, --yes ni commande réservée', () => {
    const ok = 'pheosjvetkelgtaprlyh';
    assert.equal(checkCliArgs(['db', 'push', '--linked', '--dry-run'], ok), true);
    assert.equal(checkCliArgs(['migration', 'list', '--linked'], ok), true);
    assert.throws(() => checkCliArgs(['db', 'push', '--linked'], 'ckeqlgfpqgyerwgusslt'), /interdit/);
    assert.throws(() => checkCliArgs(['db', 'push', '--project-ref', 'zisamvztsswesfwgamjv'], ok), /--project-ref/);
    assert.throws(() => checkCliArgs(['db', 'query', '--db-url', 'postgres://x', '-f', 'a.sql'], ok), /--db-url/);
    assert.throws(() => checkCliArgs(['db', 'push', '--linked', '--yes'], ok), /--yes/);
    assert.throws(() => checkCliArgs(['db', 'push'], ok), /--linked/);
    assert.throws(() => checkCliArgs(['link', '--project-ref', ok], ok), /--project-ref|réservé/);
    assert.throws(() => checkCliArgs(['functions', 'deploy', 'ai-tutor'], ok), /réservé/);
  });

  test('application : le client Supabase refuse toute autre adresse', async () => {
    const source = readFileSync(join(root, 'src', 'supabase.js'), 'utf8');
    assert.match(source, /const ALLOWED_URL = 'https:\/\/pheosjvetkelgtaprlyh\.supabase\.co';/);
    assert.match(source, /assertAllowedClientConfig\(supabaseUrl, supabaseKey\);\n\nconst supabase = createClient/);
    assert.doesNotMatch(source, /zisamvztsswesfwgamjv|ckeqlgfpqgyerwgusslt/, 'aucune référence interdite dans le bundle');
  });
});

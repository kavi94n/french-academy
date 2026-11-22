import { readFileSync } from 'node:fs';
import process from 'node:process';
import { expect } from '@playwright/test';

// Comptes fictifs confirmés du projet TEST (créés par e2e/seed, jamais versionnés).
export function credentials() {
  const path = process.env.E2E_CREDS;
  if (!path) throw new Error('E2E_CREDS manquant : chemin du fichier des comptes fictifs (voir e2e/README.md)');
  const users = JSON.parse(readFileSync(path, 'utf8'));
  return Object.fromEntries(users.map((user) => [user.key, user]));
}

export async function login(page, user) {
  await page.goto('/connexion');
  await page.getByPlaceholder('உங்கள் மின்னஞ்சல்').fill(user.email);
  await page.getByPlaceholder('கடவுச்சொல்').fill(user.password);
  await page.getByRole('button', { name: 'உள்நுழையுங்கள்' }).click();
  await expect(page).toHaveURL(/\/tableau-de-bord$/);
}

// Contenu complet d'un niveau, lu dans le navigateur depuis le serveur Vite (mêmes modules que l'app).
export function levelLessons(page, level) {
  return page.evaluate(async (lvl) => (await import(`/src/data/levels/${lvl.toLowerCase()}.js`)).default, level);
}

// --- Appels directs à l'API du projet TEST (clé publique seulement, comme un navigateur) ---
const TEST_REF = 'pheosjvetkelgtaprlyh';

export function testEnv() {
  const env = Object.fromEntries(readFileSync('.env.test.local', 'utf8').split(/\r?\n/)
    .filter((line) => line.includes('='))
    .map((line) => [line.slice(0, line.indexOf('=')), line.slice(line.indexOf('=') + 1)]));
  if (env.VITE_SUPABASE_URL !== `https://${TEST_REF}.supabase.co`) throw new Error('ARRÊT : .env.test.local ne vise pas le projet TEST');
  if (!env.VITE_SUPABASE_PUBLISHABLE_KEY?.startsWith('sb_publishable_')) throw new Error('ARRÊT : clé non publique');
  return { url: env.VITE_SUPABASE_URL, key: env.VITE_SUPABASE_PUBLISHABLE_KEY };
}

export async function accessToken(user) {
  const { url, key } = testEnv();
  const response = await fetch(`${url}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: { apikey: key, 'content-type': 'application/json' },
    body: JSON.stringify({ email: user.email, password: user.password })
  });
  const body = await response.json();
  if (!body.access_token) throw new Error(`connexion impossible (${response.status})`);
  return body.access_token;
}

// Requête PostgREST : renvoie { status, body }.
export async function rest(path, { token, method = 'GET', body, prefer } = {}) {
  const { url, key } = testEnv();
  const response = await fetch(`${url}/rest/v1/${path}`, {
    method,
    headers: {
      apikey: key,
      Authorization: `Bearer ${token ?? key}`,
      'content-type': 'application/json',
      ...(prefer ? { Prefer: prefer } : {})
    },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const text = await response.text();
  let parsed = text;
  try { parsed = JSON.parse(text); } catch { /* corps non JSON */ }
  return { status: response.status, body: parsed };
}

// SQL sur le projet TEST (CLI liée, après contrôle de la référence). Réservé aux préparations d'état.
export async function runTestSql(sql) {
  const { execFileSync } = await import('node:child_process');
  const { writeFileSync } = await import('node:fs');
  const ref = readFileSync('supabase/.temp/project-ref', 'utf8').trim();
  if (ref !== TEST_REF) throw new Error(`ARRÊT : projet lié ${ref}, attendu ${TEST_REF}`);
  writeFileSync('e2e-results/state.sql', sql);
  return execFileSync('npx', ['--yes', 'supabase@2.122.1', 'db', 'query', '--linked', '-f', 'e2e-results/state.sql'],
    { encoding: 'utf8', shell: true, stdio: ['ignore', 'pipe', 'pipe'] });
}

// Erreurs de console et exceptions non interceptées d'une page.
export function collectErrors(page) {
  const errors = [];
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  return errors;
}

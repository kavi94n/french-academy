// Tests de bout en bout dans un VRAI navigateur (Chrome installé), contre le serveur Vite en mode
// `test` (.env.test.local -> projet Supabase TEST uniquement, garde-fou dans vite.config.js).
// Comptes fictifs : fichier JSON hors du dépôt, chemin dans E2E_CREDS (voir e2e/README.md).
import './config/env-local-guard.js';
import process from 'node:process';
import { defineConfig, devices } from '@playwright/test';

const PORT = 5174;
// Fichier audio injecté comme micro (voix française de Windows), pour la reconnaissance vocale réelle.
const FAKE_AUDIO = process.env.E2E_AUDIO;
const voiceLaunch = {
  args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream',
    ...(FAKE_AUDIO ? [`--use-file-for-fake-audio-capture=${FAKE_AUDIO}`] : [])]
};

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  workers: 1, // les fichiers partagent des comptes réels : exécution dans l'ordre (01-…, 99-…)
  // Réseau réel vers Supabase TEST : un test qui échoue est relancé une fois. S'il passe alors, le rapport
  // le marque « flaky » (instable) au lieu de « passed » : le problème reste visible, sans bloquer la suite.
  retries: 1,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: [['list'], ['json', { outputFile: 'e2e-results/results.json' }]],
  outputDir: 'e2e-results/artifacts',
  use: {
    baseURL: `http://localhost:${PORT}`,
    channel: 'chrome',
    locale: 'ta-IN',
    trace: 'retain-on-failure',
    // A stuck navigation fails after 30 s (Playwright's default is no limit), so retries apply.
    navigationTimeout: 30_000,
    screenshot: 'only-on-failure'
  },
  projects: [
    { name: 'desktop-chrome', testIgnore: /voice|audio-french|99-/, use: { viewport: { width: 1280, height: 800 } } },
    { name: 'voice-chrome', testMatch: /voice|audio-french/, use: { channel: 'chrome', permissions: ['microphone'], launchOptions: voiceLaunch } },
    { name: 'voice-edge', testMatch: /voice|audio-french/, use: { channel: 'msedge', permissions: ['microphone'], launchOptions: voiceLaunch } },
    {
      name: 'mobile-chrome',
      testMatch: /(mobile|auth|exercises|audio-french)\.spec\.js/,
      use: { ...devices['Pixel 7'], channel: 'chrome' }
    },
    {
      name: 'tablet-chrome',
      testMatch: /mobile\.spec\.js/,
      use: { viewport: { width: 768, height: 1024 }, hasTouch: true, isMobile: true }
    },
    // Suppression des comptes fictifs : TOUJOURS en dernier, après tous les autres projets.
    {
      name: 'cleanup',
      testMatch: /99-delete-account\.spec\.js/,
      dependencies: ['desktop-chrome', 'mobile-chrome', 'tablet-chrome', 'voice-chrome', 'voice-edge'],
      use: { viewport: { width: 1280, height: 800 } }
    }
  ],
  webServer: {
    command: `npm run dev:test -- --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    timeout: 120_000,
    // Tests réels de la connexion et des pages protégées : mode bêta désactivé (src/lib/beta.js).
    env: { ...process.env, VITE_BETA_MODE: 'false' }
  }
});

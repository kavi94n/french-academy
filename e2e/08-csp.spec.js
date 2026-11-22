// RÉEL (navigateur) : la politique de sécurité du contenu (CSP) de public/_headers, appliquée au BUILD
// de production servi par `vite preview` (E2E_PREVIEW_URL). Le serveur de développement n'est pas
// testable avec cette CSP (il injecte des scripts en ligne). Les en-têtes sont ajoutés par interception,
// comme le ferait l'hébergeur.
import { readFileSync } from 'node:fs';
import process from 'node:process';
import { expect, test } from '@playwright/test';

const PREVIEW = process.env.E2E_PREVIEW_URL;
const csp = readFileSync('public/_headers', 'utf8').match(/Content-Security-Policy: (.+)/)[1].trim();

test.skip(!PREVIEW, 'E2E_PREVIEW_URL non défini (build de production servi par vite preview)');

test('CSP de production : aucune violation sur les pages principales, exercices compris', async ({ page }) => {
  const violations = [];
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (event) => {
      window.__csp = [...(window.__csp ?? []), `${event.violatedDirective} ${event.blockedURI}`];
    });
  });
  await page.route(`${PREVIEW}/**`, async (route) => {
    const response = await route.fetch();
    await route.fulfill({ response, headers: { ...response.headers(), 'content-security-policy': csp } });
  });
  page.on('console', (message) => { if (/Content Security Policy/i.test(message.text())) violations.push(message.text()); });

  for (const path of ['/', '/cours', '/cours/A1/3', '/abonnement', '/connexion', '/confidentialite']) {
    await page.goto(`${PREVIEW}${path}`);
    await page.waitForLoadState('networkidle');
    if (path === '/cours/A1/3') {
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await page.getByRole('tab', { name: /பொருத்துக/ }).click();
    }
    violations.push(...(await page.evaluate(() => window.__csp ?? [])));
  }
  expect(violations).toEqual([]);

  // Contrôle négatif : la CSP est bien appliquée (un script en ligne injecté doit être bloqué et signalé).
  await page.evaluate(() => {
    const script = document.createElement('script');
    script.textContent = 'window.__injected = true;';
    document.body.append(script);
  });
  await expect.poll(() => page.evaluate(() => (window.__csp ?? []).length)).toBeGreaterThan(0);
  expect(await page.evaluate(() => window.__injected)).toBeUndefined();
});

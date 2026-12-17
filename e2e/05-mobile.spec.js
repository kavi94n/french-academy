// RÉEL (navigateur) : mise en page selon la taille d'écran, menu mobile, accessibilité automatique (axe).
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { credentials, login } from './helpers';

const PAGES = ['/', '/cours', '/cours/A1', '/cours/A1/3', '/cours/B1/1', '/abonnement', '/connexion', '/inscription', '/conditions', '/confidentialite', '/mentions-legales', '/tuteur',
  '/cours/A1/competences', '/cours/A1/competences/co/1', '/cours/A1/competences/ee/1', '/cours/A1/examen-blanc/1', '/voix', '/aide', '/conjugaison', '/conjugaison?verbe=se%20lever', '/test-niveau', '/histoires', '/histoires/marche-du-samedi', '/atelier-ecoute', '/atelier-ecoute?mode=shadowing', '/culture', '/culture/sante', '/vie-reelle', '/vie-reelle/pharmacie', '/mes-mots'];

test('aucun défilement horizontal, sur toutes les pages publiques', async ({ page }) => {
  const overflow = [];
  for (const path of PAGES) {
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    const { scroll, width } = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, width: window.innerWidth }));
    if (scroll > width + 1) overflow.push(`${path}: ${scroll}px > ${width}px`);
  }
  expect(overflow).toEqual([]);
});

test('menu : bouton sur téléphone, navigation visible sur ordinateur et tablette', async ({ page }) => {
  await page.goto('/');
  const width = page.viewportSize().width;
  const toggle = page.getByRole('button', { name: 'பட்டியலைத் திற' });
  const nav = page.getByRole('navigation', { name: 'முதன்மை' });
  if (width <= 650) {
    await expect(toggle).toBeVisible();
    await expect(nav).toBeHidden();
    await toggle.click();
    await expect(nav).toBeVisible();
    await nav.getByRole('link', { name: 'பாடநெறிகள்' }).click();
    await expect(page).toHaveURL(/\/cours$/);
    await expect(nav).toBeHidden();
  } else {
    await expect(toggle).toBeHidden();
    await expect(nav).toBeVisible();
  }
});

test('cibles tactiles des exercices d’au moins 44 px de haut (téléphone)', async ({ page }) => {
  test.skip(page.viewportSize().width > 650, 'téléphone seulement');
  // Formules actuelles : un visiteur n'a aucun niveau ouvert (essai de 24 h après inscription).
  // Le compte fictif « b » (essai en cours) ouvre les leçons.
  await login(page, credentials().b);
  await page.goto('/cours/A1/3');
  await page.getByRole('tab', { name: /பொருத்துக/ }).click();
  const heights = await page.locator('.match-item').evaluateAll((items) => items.map((item) => item.getBoundingClientRect().height));
  expect(Math.min(...heights)).toBeGreaterThanOrEqual(44);
});

test('accessibilité (axe) : aucune violation grave ou critique', async ({ page }) => {
  const found = [];
  for (const path of ['/', '/cours/A1', '/cours/A1/3', '/connexion', '/inscription', '/abonnement', '/cours/A1/competences/co/1', '/cours/A1/examen-blanc/1', '/voix', '/aide', '/cours', '/conjugaison?verbe=aller']) {
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    const { violations } = await new AxeBuilder({ page }).analyze();
    for (const v of violations.filter((v) => ['serious', 'critical'].includes(v.impact))) {
      found.push(`${path}: ${v.id} (${v.nodes.length}) ${v.nodes[0]?.target?.join(' ')}`);
    }
  }
  expect(found).toEqual([]);
});

// RÉEL (navigateur) : les 100 unités de compétences, les 4 examens blancs, la page de test de la voix
// et le tableau de bord « Mes évaluations » s'ouvrent sans erreur ; accessibilité (axe) des nouvelles
// pages. Élève connecté avec accès à tous les niveaux (même état que 03-lessons).
import AxeBuilder from '@axe-core/playwright';
import { writeFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { credentials, login, runTestSql } from './helpers';

const { a } = credentials();
const LEVELS = ['A1', 'A2', 'B1', 'B2'];
const SKILLS = ['pron', 'co', 'ce', 'eo', 'ee'];

test.beforeAll(() => {
  runTestSql(`update public.subscriptions set status = 'trialing', trial_ends_at = now() + interval '1 month',
    current_period_end = null, stripe_customer_id = null, stripe_subscription_id = null where user_id = '${a.id}';`);
});

function watchErrors(page) {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  return errors;
}

test('les 100 unités de compétences s’ouvrent : titre, contenu, sans erreur', async ({ page }) => {
  test.setTimeout(15 * 60_000);
  await login(page, a);
  const errors = watchErrors(page);
  const problems = [];
  for (const level of LEVELS) {
    for (const skill of SKILLS) {
      await page.goto(`/cours/${level}/competences`);
      const units = await page.evaluate(async ([lvl, key]) => (await import(`/src/data/skills/${lvl.toLowerCase()}/${key}.js`)).default, [level, skill]);
      for (const unit of units) {
        errors.length = 0;
        const key = `${skill}-${level}-${unit.id}`;
        await page.goto(`/cours/${level}/competences/${skill}/${unit.id}`);
        try {
          await expect(page.getByRole('heading', { level: 1 })).toHaveText(unit.title.fr, { timeout: 15_000 });
        } catch {
          problems.push(`${key}: titre absent`);
          continue;
        }
        if (errors.length) problems.push(`${key}: ${errors.join(' | ').slice(0, 200)}`);
      }
    }
  }
  writeFileSync('e2e-results/skill-units.json', JSON.stringify({ problems }, null, 2));
  expect(problems).toEqual([]);
});

test('les 4 examens blancs : présentation, quatre épreuves dans l’ordre, bilan', async ({ page }) => {
  test.setTimeout(10 * 60_000);
  await login(page, a);
  const errors = watchErrors(page);
  for (const level of LEVELS) {
    errors.length = 0;
    await page.goto(`/cours/${level}/examen-blanc/1`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(`${level} மாதிரித் தேர்வு 1 (DELF வகை)`);
    await expect(page.getByRole('note')).toContainText('அதிகாரப்பூர்வ DELF தேர்வுத் தாள் அல்ல');
    await page.getByLabel(/பயிற்சி முறை/).check(); // parcours rapide en mode entraînement
    await page.getByRole('button', { name: 'தேர்வைத் தொடங்கு' }).click();
    for (let section = 1; section <= 2; section += 1) {
      await expect(page.getByRole('heading', { level: 2, name: new RegExp(`பகுதி ${section} / 4`) })).toBeVisible();
      await expect(page.getByRole('timer')).toBeVisible();
      await page.getByRole('button', { name: 'இந்தப் பகுதியைச் சமர்ப்பி' }).click();
      await page.getByRole('button', { name: 'அடுத்த பகுதி →' }).click();
    }
    await page.getByRole('button', { name: /எழுதி முடித்தேன்/ }).click();
    for (const group of await page.locator('.self-grid-row').all()) await group.getByLabel('ஓரளவு').check();
    await page.getByRole('button', { name: 'அடுத்த பகுதி →' }).click();
    await page.getByRole('button', { name: /பேசி முடித்தேன்/ }).click();
    for (const group of await page.locator('.self-grid-row').all()) await group.getByLabel('ஓரளவு').check();
    await page.getByRole('button', { name: 'முடிவைக் காட்டு →' }).click();
    await expect(page.getByRole('heading', { name: '📊 உங்கள் முடிவு' })).toBeVisible();
    await expect(page.getByText('✓ இந்த முயற்சி உங்கள் கணக்கில் சேமிக்கப்பட்டது.')).toBeVisible();
    expect(errors, level).toEqual([]);
  }
  // Le tableau de bord montre les tentatives enregistrées.
  await page.goto('/tableau-de-bord');
  await expect(page.getByRole('heading', { name: '📊 என் மதிப்பீடுகள்' })).toBeVisible();
  await expect(page.locator('.exam-table tbody tr')).toHaveCount(4);
});

test('accessibilité (axe) des nouvelles pages : aucune violation grave ou critique', async ({ page }) => {
  await login(page, a);
  const found = [];
  for (const path of ['/cours/A1/competences', '/cours/A1/competences/co/1', '/cours/A1/competences/ee/1', '/cours/B2/examen-blanc/1', '/voix', '/tableau-de-bord']) {
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    const { violations } = await new AxeBuilder({ page }).analyze();
    for (const v of violations.filter((item) => ['serious', 'critical'].includes(item.impact))) {
      found.push(`${path}: ${v.id} (${v.nodes.length}) ${v.nodes[0]?.target?.join(' ')}`);
    }
  }
  expect(found).toEqual([]);
});

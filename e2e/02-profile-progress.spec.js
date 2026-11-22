// RÉEL : base TEST (profiles, lesson_progress) via l'interface, aucune simulation.
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { collectErrors, credentials, levelLessons, login } from './helpers';

const { a } = credentials();

test.beforeEach(async ({ page }) => {
  await login(page, a);
});

test('profil : modification enregistrée en base, relue après rechargement', async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto('/profil');
  await page.getByLabel('என் நிலை').selectOption('A2');
  await page.getByLabel(/தொலைபேசி/).fill('+33 6 11 22 33 44');
  await page.getByLabel(/பிறந்த தேதி/).fill('2001-04-12');
  await page.getByRole('button', { name: 'சேமி' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'சேமிக்கப்பட்டது' })).toBeVisible();
  await page.reload();
  await expect(page.getByLabel('என் நிலை')).toHaveValue('A2');
  await expect(page.getByLabel(/தொலைபேசி/)).toHaveValue('+33 6 11 22 33 44');
  await expect(page.getByLabel(/பிறந்த தேதி/)).toHaveValue('2001-04-12');
  // Données minimisées : on efface le téléphone et la date
  await page.getByLabel(/தொலைபேசி/).fill('');
  await page.getByLabel(/பிறந்த தேதி/).fill('');
  await page.getByRole('button', { name: 'சேமி' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'சேமிக்கப்பட்டது' })).toBeVisible();
  await page.reload();
  await expect(page.getByLabel(/தொலைபேசி/)).toHaveValue('');
  expect(errors).toEqual([]);
});

test('profil : valeur refusée avant envoi (téléphone invalide)', async ({ page }) => {
  await page.goto('/profil');
  await page.getByLabel(/தொலைபேசி/).fill('appelle-moi');
  await page.getByRole('button', { name: 'சேமி' }).click();
  await expect(page.getByRole('alert')).toContainText('தொலைபேசி');
});

test('progression : quiz réussi enregistré, meilleur score conservé, visible au tableau de bord', async ({ page }) => {
  await page.goto('/cours/A1/1');
  const [lesson] = (await levelLessons(page, 'A1')).filter((l) => l.id === 1);

  async function answer(correct) {
    for (const [index, question] of lesson.quiz.entries()) {
      const fieldset = page.locator('fieldset').filter({ has: page.getByText(new RegExp(`^${index + 1}\\. `)) });
      const option = index < correct ? question.answer : (question.answer + 1) % question.options.length;
      await fieldset.getByRole('button').nth(option).click();
    }
    await page.getByRole('button', { name: 'விடைகளைச் சரிபாருங்கள்' }).click();
  }

  await answer(lesson.quiz.length);
  await expect(page.getByText(/முன்னேற்றம் சேமிக்கப்பட்டது|முந்தைய சிறந்த மதிப்பெண்/)).toBeVisible();
  await page.reload();
  await answer(0); // score plus faible
  await expect(page.getByText('உங்கள் முந்தைய சிறந்த மதிப்பெண் வைத்திருக்கப்பட்டது.')).toBeVisible();

  await page.goto('/tableau-de-bord');
  await expect(page.locator('.stat-card').first()).toContainText(/^\s*1 \/ 209/);
  await expect(page.locator('.recent-list')).toContainText(lesson.title);
});

test('export RGPD : fichier JSON avec ses seules données', async ({ page }) => {
  await page.goto('/profil');
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'என் தரவைப் பதிவிறக்கு' }).click();
  const file = await (await download).path();
  const data = JSON.parse(readFileSync(file, 'utf8'));
  expect(data.account).toMatchObject({ id: a.id, email: a.email });
  expect(data.profile.id).toBe(a.id);
  expect(data.lesson_progress.length).toBeGreaterThanOrEqual(1);
  expect(JSON.stringify(data)).not.toContain('e2e-b-'); // aucune donnée de l'autre compte
});

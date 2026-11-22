// RÉEL : les 209 leçons ouvertes une à une dans Chrome, élève connecté (essai : tous niveaux ouverts).
import { writeFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { credentials, levelLessons, login } from './helpers';

const { a } = credentials();

test('les 209 leçons s’affichent sans erreur : titre, explication, exercices, quiz', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop-chrome', 'parcours complet sur ordinateur seulement');
  test.setTimeout(20 * 60_000);
  await login(page, a);
  const problems = [];
  const report = [];
  const retries = [];
  let currentErrors = [];
  page.on('pageerror', (error) => currentErrors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') currentErrors.push(message.text()); });

  for (const level of ['A1', 'A2', 'B1', 'B2']) {
    await page.goto(`/cours/${level}`);
    const lessons = await levelLessons(page, level);
    for (const lesson of lessons) {
      currentErrors = [];
      const key = `${level}-${lesson.id}`;
      const started = Date.now();
      try {
        await page.goto(`/cours/${level}/${lesson.id}`);
      } catch (error) {
        // Navigation interrompue (net::ERR_ABORTED, serveur de dev) : une seule nouvelle tentative, consignée.
        retries.push(`${key}: ${error.message.split('\n')[0]}`);
        await page.goto(`/cours/${level}/${lesson.id}`);
      }
      try {
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(lesson.title, { timeout: 15_000 });
      } catch {
        problems.push(`${key}: titre absent`);
        continue;
      }
      const tabs = await page.getByRole('tab').filter({ hasText: /அட்டைகள்|பொருத்துக|கேட்டு|எழுதுக|வரிசை|உச்சரிக்க/ }).count();
      const fieldsets = await page.locator('fieldset').count();
      const paragraphs = await page.locator('.lesson-block').first().locator('p').count();
      const notes = await page.getByRole('heading', { name: /தமிழ் பேசுபவர்களுக்கு/ }).count();
      if (tabs < 3) problems.push(`${key}: ${tabs} types d’exercice`);
      if (fieldsets !== lesson.quiz.length) problems.push(`${key}: quiz ${fieldsets}/${lesson.quiz.length}`);
      if (paragraphs < lesson.explanation.length) problems.push(`${key}: explication incomplète`);
      if (currentErrors.length) problems.push(`${key}: erreurs ${currentErrors.join(' | ').slice(0, 200)}`);
      report.push({ key, ms: Date.now() - started, tabs, quiz: fieldsets, notes });
    }
  }

  writeFileSync('e2e-results/lessons.json', JSON.stringify({ count: report.length, problems, retries, report }, null, 1));
  expect(report).toHaveLength(209);
  expect(problems).toEqual([]);
});

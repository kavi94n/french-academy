// RÉEL : les 209 leçons ouvertes une à une dans Chrome, élève connecté (essai : tous niveaux ouverts).
import { writeFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { credentials, levelLessons, login, runTestSql } from './helpers';

const { a } = credentials();

// État explicite : l'élève A doit avoir accès aux quatre niveaux (essai en cours). Sans cela, ce test
// dépendait de l'ordre d'exécution (07-api-security fait expirer l'essai de A).
test.beforeAll(() => {
  runTestSql(`update public.subscriptions set status = 'trialing', trial_ends_at = now() + interval '1 month',
    current_period_end = null, stripe_customer_id = null, stripe_subscription_id = null where user_id = '${a.id}';`);
});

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
        await expect(page.getByRole('heading', { level: 1 })).toContainText(lesson.french, { timeout: 15_000 });
      } catch {
        problems.push(`${key}: titre absent`);
        continue;
      }
      const tabs = await page.getByRole('tab').filter({ hasText: /அட்டைகள்|பொருத்துக|கேட்டு|எழுதுக|வரிசை|உச்சரிக்க/ }).count();
      const fieldsets = await page.locator('fieldset').count();
      // Bloc d'explication repéré par son titre (des rubriques peuvent le précéder : objectifs…)
      const paragraphs = await page.locator('.lesson-block').filter({ has: page.getByRole('heading', { name: '📖 விளக்கம்' }) }).locator('p').count();
      const notes = await page.getByRole('heading', { name: /தமிழ் பேசுபவர்களுக்கு/ }).count();
      if (tabs < 3) problems.push(`${key}: ${tabs} types d’exercice`);
      if (fieldsets !== lesson.quiz.length) problems.push(`${key}: quiz ${fieldsets}/${lesson.quiz.length}`);
      if (paragraphs < lesson.explanation.length) problems.push(`${key}: explication incomplète`);
      if (currentErrors.length) problems.push(`${key}: erreurs ${currentErrors.join(' | ').slice(0, 200)}`);
      report.push({ key, ms: Date.now() - started, tabs, quiz: fieldsets, notes });
      if (report.length % 10 === 0) {
        // Avancement intermédiaire : permet de diagnostiquer une lenteur même si le test dépasse le délai.
        const avg = Math.round(report.reduce((s, r) => s + r.ms, 0) / report.length);
        const last10 = Math.round(report.slice(-10).reduce((s, r) => s + r.ms, 0) / 10);
        writeFileSync('e2e-results/lessons-progress.json', JSON.stringify({ done: report.length, avgMs: avg, last10Ms: last10, last: key, problems }));
      }
    }
  }

  writeFileSync('e2e-results/lessons.json', JSON.stringify({ count: report.length, problems, retries, report }, null, 1));
  expect(report).toHaveLength(209);
  expect(problems).toEqual([]);
});

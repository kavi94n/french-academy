// RÉEL (navigateur) : les 6 types d'exercice manipulés comme un élève, sur la leçon A1-3.
// La reconnaissance vocale est testée à part (06-voice) ; ici, seul l'affichage du micro est vérifié.
import { expect, test } from '@playwright/test';
import { collectErrors, credentials, levelLessons, login } from './helpers';

test('exercices de la leçon A1-3 « Se présenter »', async ({ page }) => {
  const errors = collectErrors(page);
  // Formules actuelles : un visiteur n'a aucun niveau ouvert (essai de 24 h après inscription).
  // Le compte fictif « b » (essai en cours) ouvre les leçons.
  await login(page, credentials().b);
  await page.goto('/cours/A1/3');
  const lesson = (await levelLessons(page, 'A1')).find((l) => l.id === 3);
  const byFr = Object.fromEntries(lesson.vocabulary.map((item) => [item.fr, item]));
  const byTa = Object.fromEntries(lesson.vocabulary.map((item) => [item.ta, item]));
  const panel = page.locator('#practice-panel');

  // 1. Cartes
  const total = lesson.vocabulary.length;
  for (let i = 0; i < total; i += 1) {
    await panel.getByRole('button', { name: 'பொருளைக் காட்டு' }).click();
    await panel.getByRole('button', { name: 'அடுத்து →' }).click();
  }
  await expect(panel.getByRole('status')).toContainText('எல்லா அட்டைகளும் முடிந்தன');

  // 2. Associer
  await page.getByRole('tab', { name: /பொருத்துக/ }).click();
  const left = panel.getByRole('group', { name: 'பிரெஞ்சு' }).getByRole('button');
  for (let i = 0; i < await left.count(); i += 1) {
    const button = left.nth(i);
    const fr = await button.textContent();
    await button.click();
    await panel.getByRole('group', { name: 'தமிழ்' }).getByRole('button', { name: byFr[fr].ta, exact: true }).click();
  }
  await expect(panel.getByRole('status')).toContainText('தவறுகள்: 0');

  // 3. Écouter (synthèse vocale réelle si disponible ; le mot apparaît après la réponse)
  await page.getByRole('tab', { name: /கேட்டு அறிக/ }).click();
  for (let i = 0; i < 5; i += 1) {
    if (await panel.getByText(/மதிப்பெண்/).isVisible()) break;
    const listen = panel.getByRole('button', { name: '🔊 கேளுங்கள்' });
    if (await listen.isVisible()) await listen.click();
    // On choisit chaque option jusqu'à trouver la bonne réponse attendue par les données.
    const options = panel.locator('.quiz-option');
    const texts = await options.allTextContents();
    const strong = panel.locator('strong[lang="fr"]');
    if (await strong.count()) {
      const fr = await strong.first().textContent();
      await options.nth(texts.indexOf(byFr[fr].ta)).click();
    } else {
      await options.first().click();
    }
    await panel.getByRole('button', { name: 'அடுத்தது →' }).click();
  }
  await expect(panel.getByText(/மதிப்பெண்: \d \/ 5/)).toBeVisible();

  // 4. Écrire (réponses exactes)
  await page.getByRole('tab', { name: /எழுதுக/ }).click();
  for (let i = 0; i < 5; i += 1) {
    if (await panel.getByText(/மதிப்பெண்/).isVisible()) break;
    const prompt = (await panel.locator('.typing-prompt').textContent()).trim();
    const item = Object.values(byTa).find((v) => prompt.endsWith(v.ta));
    await panel.getByRole('textbox').fill(item.fr);
    await panel.getByRole('button', { name: 'சரிபார்' }).click();
    await expect(panel.getByRole('status')).toContainText('✓ சரி!');
    await panel.getByRole('button', { name: 'அடுத்தது →' }).click();
  }
  await expect(panel.getByText(/மதிப்பெண்: (\d) \/ \1/)).toBeVisible();

  // 5. Remettre dans l'ordre
  await page.getByRole('tab', { name: /வரிசைப்படுத்துக/ }).click();
  for (let i = 0; i < 3; i += 1) {
    if (await panel.getByText(/மதிப்பெண்/).isVisible()) break;
    const ta = (await panel.locator('.typing-prompt').textContent()).trim();
    const words = byTa[ta].fr.trim().split(/\s+/);
    for (const word of words) {
      await panel.getByRole('group', { name: 'சொற்கள்' }).getByRole('button', { name: word, exact: true }).first().click();
    }
    await panel.getByRole('button', { name: 'சரிபார்' }).click();
    await expect(panel.getByRole('status')).toContainText('✓ சரி!');
    await panel.getByRole('button', { name: 'அடுத்தது →' }).click();
  }
  await expect(panel.getByText(/மதிப்பெண்: (\d) \/ \1/)).toBeVisible();

  // 6. Prononcer : bouton micro présent dans Chrome (reconnaissance disponible)
  await page.getByRole('tab', { name: /உச்சரிக்க/ }).click();
  await expect(panel.getByRole('button', { name: '🎙️ சொல்லுங்கள்' })).toBeVisible();

  expect(errors).toEqual([]);
});

// MESURE RÉELLE de la synthèse et de la reconnaissance vocales du navigateur (Chrome, Edge).
// Le micro reçoit un fichier audio (E2E_AUDIO : « Bonjour, je m'appelle Priya. », voix française de
// Windows). Les résultats sont enregistrés tels quels dans e2e-results/voice-<navigateur>.json :
// ce test MESURE, il n'invente rien ; seules les vérifications de fonctionnement minimal sont des assertions.
import { writeFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { credentials, login } from './helpers';

async function measure(page) {
  return page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const out = { userAgent: navigator.userAgent };

    // Voix installées (chargées de façon asynchrone)
    let voices = speechSynthesis.getVoices();
    for (let i = 0; i < 30 && voices.length === 0; i += 1) { await wait(100); voices = speechSynthesis.getVoices(); }
    const pick = (lang) => voices.filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith(lang));
    out.voices = { total: voices.length, fr: pick('fr').map((v) => `${v.name} (${v.lang})`), ta: pick('ta').map((v) => `${v.name} (${v.lang})`) };

    const speakOnce = (text, lang) => new Promise((resolve) => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      const [voice] = pick(lang.slice(0, 2));
      if (voice) u.voice = voice;
      const t0 = performance.now();
      let started = null;
      u.onstart = () => { started = Math.round(performance.now() - t0); };
      u.onend = () => resolve({ voice: voice?.name ?? null, started, ended: Math.round(performance.now() - t0) });
      u.onerror = (e) => resolve({ voice: voice?.name ?? null, error: e.error });
      speechSynthesis.speak(u);
      setTimeout(() => resolve({ voice: voice?.name ?? null, timeout: true, started }), 15000);
    });
    out.ttsFr = await speakOnce('Bonjour, je m’appelle Priya.', 'fr-FR');
    out.ttsTa = out.voices.ta.length ? await speakOnce('வணக்கம், என் பெயர் பிரியா.', 'ta-IN') : { skipped: 'aucune voix tamoule installée' };

    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognize = (lang) => new Promise((resolve) => {
      if (!Recognition) return resolve({ supported: false });
      const r = new Recognition();
      r.lang = lang;
      r.maxAlternatives = 3;
      const t0 = performance.now();
      r.onresult = (e) => resolve({ supported: true, ms: Math.round(performance.now() - t0), alternatives: Array.from(e.results[0]).map((a) => a.transcript) });
      r.onerror = (e) => resolve({ supported: true, error: e.error, ms: Math.round(performance.now() - t0) });
      r.onend = () => setTimeout(() => resolve({ supported: true, ended: 'sans résultat' }), 50);
      try { r.start(); } catch (e) { resolve({ supported: true, error: String(e) }); }
      setTimeout(() => { try { r.stop(); } catch { /* déjà arrêté */ } resolve({ supported: true, timeout: true }); }, 15000);
    });
    out.sttFr = await recognize('fr-FR');
    out.sttTa = await recognize('ta-IN'); // audio français : ne mesure que la disponibilité du service tamoul
    return out;
  });
}

test('voix : synthèse et reconnaissance réelles, français et tamoul', async ({ page }, testInfo) => {
  test.setTimeout(90_000);
  await page.goto('/');
  const result = await measure(page);
  writeFileSync(`e2e-results/${testInfo.project.name}.json`, JSON.stringify(result, null, 1));
  testInfo.annotations.push({ type: 'mesure', description: JSON.stringify(result) });
  // Vérification minimale : l'API de synthèse existe et une voix française au moins est installée.
  expect(result.voices.total).toBeGreaterThan(0);
  expect(result.voices.fr.length).toBeGreaterThan(0);
});

test('application : exercice de prononciation avec la reconnaissance réelle', async ({ page }, testInfo) => {
  test.setTimeout(60_000);
  // Formules actuelles : un visiteur n'a aucun niveau ouvert (essai de 24 h après inscription).
  // Le compte fictif « b » (essai en cours) ouvre les leçons.
  await login(page, credentials().b);
  await page.goto('/cours/A1/3');
  await page.getByRole('tab', { name: /உச்சரிக்க/ }).click();
  const panel = page.locator('#practice-panel');
  const target = await panel.locator('.typing-prompt strong').textContent();
  await panel.getByRole('button', { name: '🎙️ சொல்லுங்கள்' }).click();
  // Résultat (« entendu ») ou message d'erreur tamoul : l'un des deux doit apparaître.
  const outcome = panel.locator('[role="status"], [role="alert"]').first();
  await expect(outcome).toBeVisible({ timeout: 20_000 });
  const text = await outcome.textContent();
  writeFileSync(`e2e-results/${testInfo.project.name}-app.json`, JSON.stringify({ target, outcome: text }, null, 1));
  expect(text.length).toBeGreaterThan(0);
});

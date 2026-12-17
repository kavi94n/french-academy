// MESURES RÉELLES de la lecture française (moteur vocal du navigateur, voix installées sur la machine).
// Compare l'ancien algorithme (un seul énoncé, débit 0,9, première voix française) aux trois modes
// actuels (src/lib/speech.js, chargé depuis le serveur Vite). Résultats bruts :
// e2e-results/audio-<projet>.json. Les assertions ne portent que sur le fonctionnement ; les chiffres
// sont des mesures, pas des objectifs.
import { writeFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { credentials, login } from './helpers';

const SAMPLES = {
  A1: 'Bonjour, je m’appelle Priya. J’habite à Chennai avec ma famille.',
  A2: 'Hier, nous sommes allés au marché et nous avons acheté des légumes.',
  B1: 'Si j’avais plus de temps, je prendrais des cours de français le soir.',
  B2: 'Bien qu’il fasse froid, les enfants veulent absolument jouer dehors avant le dîner.'
};

test('mesures : ancien algorithme et trois modes, sur une phrase par niveau', async ({ page }, testInfo) => {
  test.setTimeout(240_000);
  await page.goto('/');
  const result = await page.evaluate(async (samples) => {
    const speech = await import('/src/lib/speech.js');
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    for (let i = 0; i < 30 && speechSynthesis.getVoices().length === 0; i += 1) await wait(100);
    const voices = speechSynthesis.getVoices().filter((v) => v.lang.startsWith('fr'));
    const oldVoice = voices.find((v) => v.lang === 'fr-FR') ?? voices[0];

    // Instrumentation : durée de parole de chaque énoncé réellement prononcé.
    const spoken = [];
    const original = speechSynthesis.speak.bind(speechSynthesis);
    speechSynthesis.speak = (u) => {
      const entry = { text: u.text, rate: u.rate, voice: u.voice?.name };
      const prevStart = u.onstart;
      const prevEnd = u.onend;
      u.onstart = (e) => { entry.start = performance.now(); prevStart?.(e); };
      u.onend = (e) => { entry.end = performance.now(); prevEnd?.(e); };
      spoken.push(entry);
      original(u);
    };
    const words = (t) => t.split(/\s+/).filter(Boolean).length;

    async function oldAlgorithm(text) {
      spoken.length = 0;
      const t0 = performance.now();
      await new Promise((resolve) => {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'fr-FR';
        u.rate = 0.9;
        if (oldVoice) u.voice = oldVoice;
        u.onend = resolve;
        u.onerror = resolve;
        speechSynthesis.speak(u);
        setTimeout(resolve, 20000);
      });
      return { total: performance.now() - t0, segments: [...spoken] };
    }

    async function mode(text, name) {
      spoken.length = 0;
      const { rate, pauseMs } = speech.SPEECH_MODES[name];
      const t0 = performance.now();
      const outcome = await speech.speakSequence(speech.segmentsFor(text, name), { rate, pauseMs });
      return { total: performance.now() - t0, segments: [...spoken], completed: outcome.completed };
    }

    const summarize = (run, text) => {
      const speaking = run.segments.reduce((sum, s) => sum + ((s.end ?? 0) - (s.start ?? 0)), 0);
      return {
        voice: run.segments[0]?.voice ?? null,
        segments: run.segments.length,
        totalMs: Math.round(run.total),
        speakingMs: Math.round(speaking),
        silenceMs: Math.round(run.total - speaking),
        wordsPerMinuteSpeaking: speaking ? Math.round((words(text) / speaking) * 60000) : null,
        wordsPerMinuteOverall: Math.round((words(text) / run.total) * 60000),
        completed: run.completed ?? true
      };
    };

    const out = { userAgent: navigator.userAgent, frenchVoices: voices.map((v) => `${v.name} (${v.lang}${v.localService ? ', locale' : ', en ligne'})`), chosenVoice: speech.bestVoice('fr-FR')?.name ?? null, levels: {} };
    for (const [level, text] of Object.entries(samples)) {
      out.levels[level] = {
        words: words(text),
        before: summarize(await oldAlgorithm(text), text),
        slow: summarize(await mode(text, 'slow'), text),
        normal: summarize(await mode(text, 'normal'), text)
      };
    }
    speechSynthesis.speak = original;
    return out;
  }, SAMPLES);

  writeFileSync(`e2e-results/audio-${testInfo.project.name}.json`, JSON.stringify(result, null, 1));
  expect(result.frenchVoices.length).toBeGreaterThan(0);
  for (const level of Object.values(result.levels)) {
    for (const key of ['slow', 'normal']) expect(level[key].completed, key).toBe(true);
    expect(level.slow.totalMs).toBeGreaterThan(level.before.totalMs); // le mode lent laisse plus de temps
    expect(level.slow.segments).toBeGreaterThanOrEqual(level.normal.segments); // petits groupes de mots
    expect(level.slow.totalMs).toBeGreaterThanOrEqual(level.normal.totalMs);
    expect(level.slow.silenceMs).toBeGreaterThanOrEqual(0);
  }
});

test('stabilité réelle : 10 lectures rapprochées, puis une lecture complète en mode lent', async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto('/');
  const outcome = await page.evaluate(async () => {
    const speech = await import('/src/lib/speech.js');
    const runs = [];
    for (let i = 0; i < 10; i += 1) {
      runs.push(speech.speakSequence([`Phrase numéro ${i + 1}.`, 'Deuxième partie.'], { rate: 1, pauseMs: 200 }));
      await new Promise((r) => setTimeout(r, 50));
    }
    const results = await Promise.all(runs);
    const t0 = performance.now();
    const full = await speech.speakSequence(speech.segmentsFor('Nous avons rendez-vous à la gare à huit heures et demie.', 'slow'), { rate: 0.8, pauseMs: 550 });
    return { interrupted: results.slice(0, 9).filter((r) => !r.completed).length, last: results[9], full, fullMs: Math.round(performance.now() - t0), stillSpeaking: speechSynthesis.speaking };
  });
  expect(outcome.interrupted).toBe(9);
  expect(outcome.last.completed).toBe(true);
  expect(outcome.full.completed).toBe(true);
  expect(outcome.stillSpeaking).toBe(false);
});

test('interface : choix du mode conservé, bouton lecture/arrêt, mot isolé, réécoute', async ({ page }) => {
  // Formules actuelles : un visiteur n'a aucun niveau ouvert (essai de 24 h après inscription).
  // Le compte fictif « b » (essai en cours) ouvre les leçons.
  await login(page, credentials().b);
  await page.goto('/cours/A1/2');
  // Lectures notées : voix du navigateur (speechSynthesis) OU fichiers audio pré-enregistrés
  // (src/lib/speech.js lit d'abord les fichiers de la voix française naturelle).
  await page.evaluate(() => {
    window.__spoken = [];
    const original = speechSynthesis.speak.bind(speechSynthesis);
    speechSynthesis.speak = (u) => { window.__spoken.push({ kind: 'synth', text: u.text, rate: u.rate }); original(u); };
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      window.__spoken.push({ kind: 'audio', src: this.currentSrc || this.src, rate: this.playbackRate });
      return play.call(this);
    };
  });
  const selector = page.getByRole('radiogroup', { name: 'பிரெஞ்சு வாசிப்பு வேகம்' });
  await expect(selector.getByRole('radio')).toHaveCount(2); // deux vitesses seulement
  await expect(selector.getByRole('radio', { name: 'மெதுவாக' })).toHaveAttribute('aria-checked', 'true'); // lent par défaut
  await selector.getByRole('radio', { name: 'இயல்பாக' }).click();
  await expect(selector.getByRole('radio', { name: 'இயல்பாக' })).toHaveAttribute('aria-checked', 'true');

  // Lecture d'une phrase du vocabulaire, puis réécoute
  const button = page.getByRole('button', { name: /உச்சரிப்பைக் கேளுங்கள்: Bonjour/ }).first();
  await button.click();
  await expect(page.getByRole('button', { name: /நிறுத்து: Bonjour/ }).first()).toBeVisible();
  await expect(page.getByRole('button', { name: /உச்சரிப்பைக் கேளுங்கள்: Bonjour/ }).first()).toBeVisible({ timeout: 15_000 }); // fin de lecture
  const heard = await page.evaluate(() => window.__spoken.length);
  expect(heard).toBeGreaterThanOrEqual(1);
  await button.click(); // réécoute
  await expect.poll(() => page.evaluate(() => window.__spoken.length)).toBeGreaterThan(heard);

  // Mot isolé
  await page.waitForTimeout(500);
  const beforeWord = await page.evaluate(() => window.__spoken.length);
  await page.getByRole('button', { name: /^«Bonsoir»/ }).first().click();
  await expect.poll(() => page.evaluate(() => window.__spoken.length)).toBeGreaterThan(beforeWord);
  const word = await page.evaluate(() => window.__spoken.at(-1));
  if (word.kind === 'synth') {
    expect(word.text).toBe('Bonsoir');
    expect(word.rate).toBeCloseTo(0.8, 5);
  } else {
    // Fichier pré-enregistré : mot isolé un peu ralenti (0,8 à 1, voir src/lib/speech-audio.test.js).
    expect(word.rate).toBeGreaterThanOrEqual(0.8);
    expect(word.rate).toBeLessThanOrEqual(1);
  }

  // Préférence conservée après rechargement
  await page.reload();
  await expect(page.getByRole('radio', { name: 'இயல்பாக' })).toHaveAttribute('aria-checked', 'true');
});

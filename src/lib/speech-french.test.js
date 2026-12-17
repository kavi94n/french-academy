import { afterEach, describe, expect, it, vi } from 'vitest';

// Faux moteur vocal : chaque énoncé « dure » 100 ms × nombre de mots / débit, puis déclenche onend.
function installEngine(voices) {
  const log = [];
  window.speechSynthesis = {
    getVoices: () => voices,
    speak: (utterance) => {
      const words = utterance.text.split(/\s+/).length;
      log.push({ text: utterance.text, rate: utterance.rate, voice: utterance.voice?.name });
      setTimeout(() => utterance.onend?.(), Math.round((100 * words) / utterance.rate));
    },
    cancel: vi.fn(),
    addEventListener: () => {},
    removeEventListener: () => {}
  };
  globalThis.SpeechSynthesisUtterance = class {
    constructor(text) {
      this.text = text;
    }
  };
  return log;
}

async function load(voices = [{ lang: 'fr-FR', name: 'Microsoft Hortense', localService: true }]) {
  vi.resetModules();
  const log = installEngine(voices);
  window.localStorage.clear();
  return { log, speech: await import('./speech') };
}

afterEach(() => {
  vi.useRealTimers();
  delete window.speechSynthesis;
  delete globalThis.SpeechSynthesisUtterance;
});

describe('préparation du texte français', () => {
  it('les notations ne sont pas lues telles quelles', async () => {
    const { speech } = await load();
    expect(speech.prepareFrenchForSpeech('je / j’')).toBe('je, j’');
    expect(speech.prepareFrenchForSpeech('Je suis content(e).')).toBe('Je suis content.');
    expect(speech.prepareFrenchForSpeech('le distributeur (DAB)')).toBe('le distributeur, DAB');
    expect(speech.prepareFrenchForSpeech('Tout d’abord, ...')).toBe('Tout d’abord');
    expect(speech.prepareFrenchForSpeech('🏧 la banque')).toBe('la banque');
  });

  it('découpage en phrases', async () => {
    const { speech } = await load();
    expect(speech.splitSentences('Bonjour ! Je m’appelle Priya. Et toi ?')).toEqual(['Bonjour !', 'Je m’appelle Priya.', 'Et toi ?']);
    // Exemples séparés par « · » : une phrase (et une pause) par exemple, pas une seule traite.
    expect(speech.splitSentences('vert → verte · noir → noire · blanc → blanche · violet → violette')).toEqual([
      'vert , verte.', 'noir , noire.', 'blanc , blanche.', 'violet , violette'
    ]);
  });

  it('groupes de mots : jamais de coupure après un mot lié (liaison, enchaînement, élision)', async () => {
    const { speech } = await load();
    const text = 'Les enfants sont allés à l’école avec leurs amis ce matin.';
    const groups = speech.splitGroups(text);
    expect(groups.join(' ')).toBe(text);
    const bound = new Set(['les', 'leurs', 'ce', 'avec', 'sont', 'à']);
    for (const group of groups.slice(0, -1)) {
      expect(bound.has(group.split(' ').at(-1).toLowerCase())).toBe(false);
    }
    expect(groups.some((g) => g.includes('Les enfants'))).toBe(true); // « les_enfants » jamais séparé
    expect(groups.some((g) => g.includes('leurs amis'))).toBe(true); // « leurs_amis » jamais séparé
    expect(groups.every((g) => g.split(' ').length <= 6)).toBe(true);
  });

  it('point d’interrogation ou d’exclamation détaché (typographie française) : jamais lu seul', async () => {
    const { speech } = await load();
    const groups = speech.splitGroups('Et toi, comment tu t’appelles ?');
    expect(groups.at(-1)).toMatch(/t’appelles\?$/);
    expect(groups.some((g) => /^[?!]$/.test(g.trim()))).toBe(false);
    expect(speech.splitGroups('Bonjour !')).toEqual(['Bonjour!']);
  });
});

describe('choix de la voix française', () => {
  it('une voix naturelle (neuronale / en ligne) passe devant les voix locales anciennes', async () => {
    const { speech } = await load([
      { lang: 'fr-FR', name: 'Microsoft Hortense - French (France)', localService: true },
      { lang: 'fr-CA', name: 'Microsoft Sylvie Online (Natural) - French (Canada)', localService: false },
      { lang: 'fr-FR', name: 'Microsoft Denise Online (Natural) - French (France)', localService: false },
      { lang: 'en-US', name: 'Microsoft Aria Online (Natural)', localService: false }
    ]);
    expect(speech.bestVoice('fr-FR').name).toMatch(/Denise/);
  });

  it('Chrome : « Google français » préféré à une voix locale', async () => {
    const { speech } = await load([
      { lang: 'fr-FR', name: 'Microsoft Paul', localService: true },
      { lang: 'fr-FR', name: 'Google français', localService: false }
    ]);
    expect(speech.bestVoice('fr-FR').name).toBe('Google français');
  });
});

describe('modes de lecture', () => {
  const TEXT = 'Bonjour, je m’appelle Priya. J’habite à Chennai avec ma famille.';

  it('lent (par défaut) : petits groupes de 1 à 2 mots, silence entre les groupes, plus long entre les phrases', async () => {
    vi.useFakeTimers();
    const { log, speech } = await load();
    const done = speech.speakSequence(speech.segmentsFor(TEXT, 'slow'), { rate: 0.8, pauseMs: 550 });
    await vi.runAllTimersAsync();
    expect(await done).toEqual({ completed: true, segments: 5 });
    expect(log.map((l) => l.text)).toEqual(['Bonjour,', 'je m’appelle', 'Priya.', 'J’habite à Chennai', 'avec ma famille.']);
    expect(speech.segmentsFor(TEXT, 'slow').map((s) => s.pauseAfter)).toEqual([550, 550, 1100, 550, 1100]);
    expect(speech.segmentsFor('Hier, nous sommes allés au marché et nous avons acheté des légumes.', 'slow').map((s) => s.text))
      .toEqual(['Hier,', 'nous sommes', 'allés au marché', 'et nous avons', 'acheté des légumes.']);
    expect(speech.segmentsFor(TEXT, 'slow').map((s) => s.text).join(' ')).toBe(speech.prepareFrenchForSpeech(TEXT));
    expect(log.every((l) => l.rate === 0.8)).toBe(true);
  });

  it('normal : débit 1, mêmes phrases', async () => {
    const { speech } = await load();
    expect(speech.SPEECH_MODES.normal.rate).toBe(1);
    expect(speech.segmentsFor(TEXT, 'normal')).toHaveLength(2);
  });

  it('deux vitesses seulement : lent et normal', async () => {
    const { speech } = await load();
    expect(Object.keys(speech.SPEECH_MODES)).toEqual(['slow', 'normal']);
    expect(speech.SPEECH_MODES.slow.pauseMs).toBeGreaterThan(speech.SPEECH_MODES.normal.pauseMs);
  });

  it('les débits restent dans la plage naturelle des voix (0,8 à 1) : aucun étirement artificiel', async () => {
    const { speech } = await load();
    for (const mode of Object.values(speech.SPEECH_MODES)) {
      expect(mode.rate).toBeGreaterThanOrEqual(0.8);
      expect(mode.rate).toBeLessThanOrEqual(1);
    }
  });

  it('les pauses sont de vrais silences : durée totale = parole + pauses', async () => {
    vi.useFakeTimers();
    const { speech } = await load();
    const started = Date.now();
    const done = speech.speakSequence(['un deux', 'trois quatre'], { rate: 1, pauseMs: 500 });
    await vi.runAllTimersAsync();
    await done;
    expect(Date.now() - started).toBe(200 + 500 + 200);
  });
});

describe('stabilité', () => {
  it('20 lectures successives : chacune annule la précédente, seule la dernière se termine', async () => {
    vi.useFakeTimers();
    const { log, speech } = await load();
    const results = [];
    for (let i = 0; i < 20; i += 1) {
      results.push(speech.speakSequence([`phrase ${i} une`, `phrase ${i} deux`], { rate: 1, pauseMs: 100 }));
    }
    await vi.runAllTimersAsync();
    const outcomes = await Promise.all(results);
    expect(outcomes.slice(0, 19).every((r) => r.completed === false)).toBe(true);
    expect(outcomes[19]).toEqual({ completed: true, segments: 2 });
    expect(log.filter((l) => l.text.startsWith('phrase 19'))).toHaveLength(2);
    expect(log.filter((l) => !l.text.startsWith('phrase 19') && l.text.endsWith('deux'))).toHaveLength(0);
  });

  it('arrêt en cours de lecture : les segments restants ne sont pas lus', async () => {
    vi.useFakeTimers();
    const { log, speech } = await load();
    const done = speech.speakSequence(['un', 'deux', 'trois'], { rate: 1, pauseMs: 300 });
    await vi.advanceTimersByTimeAsync(150);
    speech.stopSpeaking();
    await vi.runAllTimersAsync();
    expect((await done).completed).toBe(false);
    expect(log.map((l) => l.text)).toEqual(['un']);
  });

  it('mot isolé : lu seul, lentement, sans ponctuation', async () => {
    const { log, speech } = await load();
    speech.speakFrenchWord('Chennai.');
    expect(log[0]).toMatchObject({ text: 'Chennai', rate: 0.8 });
  });
});

describe('préférence de mode', () => {
  it('lent par défaut à tous les niveaux, puis le choix de l’élève est conservé', async () => {
    const { speech } = await load();
    expect(speech.getSpeechMode('A1')).toBe('slow');
    expect(speech.getSpeechMode('B2')).toBe('slow');
    speech.setSpeechMode('normal');
    expect(speech.getSpeechMode('A1')).toBe('normal');
    expect(window.localStorage.getItem('fa-speech-mode')).toBe('normal');
    vi.resetModules();
    const again = await import('./speech');
    expect(again.getSpeechMode('B1')).toBe('normal');
  });

  it('un ancien choix qui n’existe plus (« repeat ») est ignoré : retour au mode lent', async () => {
    await load();
    window.localStorage.setItem('fa-speech-mode', 'repeat');
    vi.resetModules();
    const again = await import('./speech');
    expect(again.getSpeechMode('B1')).toBe('slow');
    again.setSpeechMode('repeat');
    expect(again.getSpeechMode('B1')).toBe('slow');
  });
});

describe('tamoul : comportement inchangé', () => {
  it('un seul énoncé, débit 1', async () => {
    const { log, speech } = await load([{ lang: 'ta-IN', name: 'Tamil' }]);
    speech.speakTamil('வணக்கம், என் பெயர் பிரியா.');
    expect(log).toEqual([expect.objectContaining({ text: 'வணக்கம், என் பெயர் பிரியா.', rate: 1, voice: 'Tamil' })]);
  });
});

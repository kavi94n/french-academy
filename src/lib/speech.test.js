import { afterEach, describe, expect, it, vi } from 'vitest';

// Faux moteur vocal du navigateur, installé AVANT l'import (le module lit window au chargement).
function installFakeSpeech(voices) {
  const spoken = [];
  const listeners = new Set();
  window.speechSynthesis = {
    getVoices: () => voices,
    speak: (utterance) => spoken.push(utterance),
    cancel: vi.fn(),
    addEventListener: (_type, fn) => listeners.add(fn),
    removeEventListener: (_type, fn) => listeners.delete(fn)
  };
  globalThis.SpeechSynthesisUtterance = class {
    constructor(text) { this.text = text; }
  };
  const recognitions = [];
  window.webkitSpeechRecognition = class {
    constructor() { recognitions.push(this); }
    start() { this.started = true; }
    stop() { this.stopped = true; }
  };
  return { spoken, listeners, recognitions };
}

async function loadSpeech(voices) {
  vi.resetModules();
  const fake = installFakeSpeech(voices);
  return { fake, speech: await import('./speech') };
}

afterEach(() => {
  delete window.speechSynthesis;
  delete window.webkitSpeechRecognition;
  delete globalThis.SpeechSynthesisUtterance;
});

const FR = { lang: 'fr-FR', name: 'Amélie' };
const TA_ANDROID = { lang: 'ta_IN', name: 'Tamil (India)' };

describe('voix française et tamoule', () => {
  it('voix tamoule détectée (y compris l’écriture Android « ta_IN ») et utilisée', async () => {
    const { fake, speech } = await loadSpeech([FR, TA_ANDROID]);
    expect(speech.hasVoice('ta-IN')).toBe(true);
    expect(speech.speakTamil('வணக்கம்')).toBe(true);
    expect(fake.spoken[0]).toMatchObject({ text: 'வணக்கம்', lang: 'ta-IN', voice: TA_ANDROID, rate: 1 });
  });

  it('pas de voix tamoule installée : hasVoice faux (le bouton tamoul est masqué)', async () => {
    const { speech } = await loadSpeech([FR]);
    expect(speech.hasVoice('ta-IN')).toBe(false);
    expect(speech.hasVoice('fr-FR')).toBe(true);
  });

  it('français : voix fr-FR, mode lent par défaut (débit 0,8)', async () => {
    const { fake, speech } = await loadSpeech([TA_ANDROID, FR]);
    speech.speakFrench('Bonjour');
    expect(fake.spoken[0]).toMatchObject({ text: 'Bonjour', lang: 'fr-FR', voice: FR, rate: 0.8 });
  });

  it('reconnaissance : langue demandée, toutes les alternatives transmises', async () => {
    const { fake, speech } = await loadSpeech([FR]);
    const onResult = vi.fn();
    const stop = speech.listenTamil({ onResult });
    const [recognition] = fake.recognitions;
    expect(recognition).toMatchObject({ lang: 'ta-IN', maxAlternatives: 3, started: true });
    const result = [{ transcript: 'வணக்கம்' }, { transcript: 'வணக்கம்.' }];
    recognition.onresult({ results: [result] });
    expect(onResult).toHaveBeenCalledWith('வணக்கம்', ['வணக்கம்', 'வணக்கம்.']);
    stop();
    expect(recognition.stopped).toBe(true);
  });

  it('chargement asynchrone des voix : abonnement puis désabonnement', async () => {
    const { fake, speech } = await loadSpeech([]);
    const unsubscribe = speech.onVoicesChanged(() => {});
    expect(fake.listeners.size).toBe(1);
    unsubscribe();
    expect(fake.listeners.size).toBe(0);
  });

  it('erreurs de reconnaissance traduites en tamoul', async () => {
    const { speech } = await loadSpeech([]);
    expect(speech.speechErrorMessage('not-allowed')).toMatch(/அனுமதி/);
    expect(speech.speechErrorMessage('no-speech')).toMatch(/கேட்கவில்லை/);
    expect(speech.speechErrorMessage('autre')).not.toMatch(/[A-Za-z]{4}/);
  });
});

describe('navigateur sans API vocale', () => {
  it('rien n’est lu, la reconnaissance signale « unsupported »', async () => {
    vi.resetModules();
    const speech = await import('./speech');
    expect(speech.canSpeak).toBe(false);
    expect(speech.canListen).toBe(false);
    expect(speech.speakFrench('Bonjour')).toBe(false);
    const onError = vi.fn();
    const onEnd = vi.fn();
    speech.listenFrench({ onError, onEnd });
    expect(onError).toHaveBeenCalledWith('unsupported');
    expect(onEnd).toHaveBeenCalled();
  });
});

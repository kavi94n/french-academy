// @vitest-environment node
// Lecture de l'audio pré-enregistré : fichiers d'un texte entièrement enregistré, voix du navigateur
// sinon, arrêt propre.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { audioKey, audioUrl, parseManifest } from './audio-library';
import { setAudioLibrary, speakFrench, speakFrenchWord, stopSpeaking, WORD_PLAYBACK_RATE } from './speech';

const played = [];
const rates = [];
// Un seul élément audio est réutilisé (iPhone) : on note chaque fichier au moment de play().
class FakeAudio {
  play() {
    played.push(this.src);
    rates.push(this.playbackRate);
    setTimeout(() => this.onended?.(), 0);
    return Promise.resolve();
  }
  pause() {}
}

afterEach(() => {
  played.length = 0;
  rates.length = 0;
  vi.unstubAllGlobals();
  setAudioLibrary(null);
});

describe('voix française pré-enregistrée', () => {
  it('lit les fichiers de chaque phrase, dans l’ordre, dans la vitesse choisie', async () => {
    vi.stubGlobal('Audio', FakeAudio);
    setAudioLibrary(parseManifest({ modes: { slow: [audioKey('Bonjour.'), audioKey('Ça va ?')], normal: [] } }));
    const done = new Promise((resolve) => expect(speakFrench('Bonjour. Ça va ?', { mode: 'slow', onEnd: resolve })).toBe(true));
    await done;
    expect(played).toEqual([audioUrl('slow', audioKey('Bonjour.')), audioUrl('slow', audioKey('Ça va ?'))]);
  });

  it('une phrase non enregistrée : pas de fichier (voix du navigateur, absente ici)', () => {
    vi.stubGlobal('Audio', FakeAudio);
    setAudioLibrary(parseManifest({ modes: { normal: [audioKey('Bonjour.')] } }));
    expect(speakFrench('Bonjour. Au revoir.', { mode: 'normal' })).toBe(false);
    expect(speakFrench('Bonjour.', { mode: 'repeat' })).toBe(false);
    expect(played).toEqual([]);
  });

  it('arrêter la lecture termine la séquence sans lire la suite', async () => {
    class SlowAudio extends FakeAudio {
      play() {
        played.push(this.src);
        return Promise.resolve();
      }
    }
    vi.stubGlobal('Audio', SlowAudio);
    setAudioLibrary(parseManifest({ modes: { normal: [audioKey('Un.'), audioKey('Deux.')] } }));
    const onEnd = vi.fn();
    speakFrench('Un. Deux.', { mode: 'normal', onEnd });
    stopSpeaking();
    await new Promise((resolve) => setTimeout(resolve, 10));
    expect(played).toEqual([audioUrl('normal', audioKey('Un.'))]);
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('mot isolé enregistré : le fichier lent est lu (sans passer par la voix du navigateur)', async () => {
    vi.stubGlobal('Audio', FakeAudio);
    setAudioLibrary(parseManifest({ modes: { slow: [audioKey('rue')], normal: [] } }));
    const done = new Promise((resolve) => expect(speakFrenchWord('rue', { onEnd: resolve })).toBe(true));
    await done;
    expect(played).toEqual([audioUrl('slow', audioKey('rue'))]);
    expect(speakFrenchWord('roue')).toBe(false);
  });

  it('mot répété : le même fichier deux fois, un peu ralenti (0,8 à 1)', async () => {
    vi.stubGlobal('Audio', FakeAudio);
    setAudioLibrary(parseManifest({ modes: { slow: [audioKey('rue')], normal: [] } }));
    await new Promise((resolve) => speakFrenchWord('rue', { repeat: 2, onEnd: resolve }));
    expect(played).toEqual([audioUrl('slow', audioKey('rue')), audioUrl('slow', audioKey('rue'))]);
    expect(rates).toEqual([WORD_PLAYBACK_RATE, WORD_PLAYBACK_RATE]);
    expect(WORD_PLAYBACK_RATE).toBeGreaterThanOrEqual(0.8);
    expect(WORD_PLAYBACK_RATE).toBeLessThanOrEqual(1);
  });

  it('les phrases gardent leur vitesse normale (1)', async () => {
    vi.stubGlobal('Audio', FakeAudio);
    setAudioLibrary(parseManifest({ modes: { slow: [audioKey('Bonjour.')], normal: [] } }));
    await new Promise((resolve) => speakFrench('Bonjour.', { mode: 'slow', onEnd: resolve }));
    expect(rates).toEqual([1]);
  });
});

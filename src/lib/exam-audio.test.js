import { afterEach, describe, expect, it, vi } from 'vitest';
import { examAudioId, examAudioUrl, loadExamAudio, parseExamManifest, resetExamAudio } from './exam-audio';

afterEach(() => {
  vi.unstubAllGlobals();
  resetExamAudio();
});

describe('audios des examens blancs', () => {
  it('identifiant et adresse d’un document', () => {
    expect(examAudioId('A1', 2, 0)).toBe('a1-2-1');
    expect(examAudioUrl('a1-2-1')).toBe('/audio/exams/a1-2-1.mp3');
  });

  it('manifeste : seulement les noms valides', () => {
    expect([...parseExamManifest({ files: ['a1-1-1', 3, null] })]).toEqual(['a1-1-1']);
    expect(parseExamManifest(null).size).toBe(0);
  });

  it('chargement : liste du serveur, ou vide en cas d’erreur', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true, json: async () => ({ files: ['a1-2-1'] }) })));
    expect((await loadExamAudio()).has('a1-2-1')).toBe(true);
    resetExamAudio();
    vi.stubGlobal('fetch', vi.fn(async () => {
      throw new Error('hors ligne');
    }));
    expect((await loadExamAudio()).size).toBe(0);
  });
});

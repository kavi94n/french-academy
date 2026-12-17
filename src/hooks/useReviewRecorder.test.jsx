import { renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AuthContext } from '../context/auth-context';
import { ReviewSourceContext } from '../lib/review-context';
import { signedIn, signedOut } from '../test/render';

const calls = vi.hoisted(() => []);
vi.mock('../lib/review', async (importOriginal) => ({
  ...(await importOriginal()),
  recordMistake: async (input) => { calls.push(input); return { error: null }; }
}));
const { useReviewRecorder } = await import('./useReviewRecorder');

const wrapper = (auth, source) => ({ children }) => (
  <AuthContext.Provider value={auth}>
    <ReviewSourceContext.Provider value={source}>{children}</ReviewSourceContext.Provider>
  </AuthContext.Provider>
);

describe('enregistrement des erreurs', () => {
  it('élève connecté dans une leçon : erreur envoyée avec la leçon', () => {
    const { result } = renderHook(() => useReviewRecorder(), { wrapper: wrapper(signedIn(), { level: 'A1', lessonId: 8 }) });
    expect(result.current({ fr: 'Merci', ta: 'நன்றி', wrong: 'Mersi' })).toBe(true);
    expect(calls.at(-1)).toEqual({ level: 'A1', lessonId: 8, fr: 'Merci', ta: 'நன்றி', wrong: 'Mersi' });
  });

  it('visiteur, ou hors d’une leçon : rien n’est envoyé', () => {
    const before = calls.length;
    const visitor = renderHook(() => useReviewRecorder(), { wrapper: wrapper(signedOut, { level: 'A1', lessonId: 8 }) });
    expect(visitor.result.current({ fr: 'Merci' })).toBe(false);
    const outside = renderHook(() => useReviewRecorder(), { wrapper: wrapper(signedIn(), null) });
    expect(outside.result.current({ fr: 'Merci' })).toBe(false);
    expect(calls.length).toBe(before);
  });
});

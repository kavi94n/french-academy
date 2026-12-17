import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  ASSESSMENTS_KEY, GUEST_EVENT, guestPassed, LESSONS_KEY, parseRows, readGuestRaw, saveGuestAssessment, saveGuestLessonResult
} from './guest-progress';

// Mode bêta, visiteur sans compte : progression gardée dans le navigateur, jamais dans Supabase.
describe('progression du visiteur (bêta)', () => {
  beforeEach(() => window.localStorage.clear());
  afterEach(() => vi.restoreAllMocks());

  it('leçon : seul le meilleur résultat est gardé, et les pages sont prévenues', () => {
    const heard = vi.fn();
    window.addEventListener(GUEST_EVENT, heard);
    expect(saveGuestLessonResult({ level: 'A1', lessonId: 3, score: 4, total: 5 })).toEqual({ error: null, improved: true });
    expect(saveGuestLessonResult({ level: 'A1', lessonId: 3, score: 3, total: 5 })).toEqual({ error: null, improved: false });
    expect(saveGuestLessonResult({ level: 'A1', lessonId: 3, score: 5, total: 5 })).toEqual({ error: null, improved: true });
    const rows = parseRows(readGuestRaw(LESSONS_KEY));
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ level: 'A1', lesson_id: 3, score: 5, total: 5 });
    expect(heard).toHaveBeenCalledTimes(2);
    window.removeEventListener(GUEST_EVENT, heard);
  });

  it('mêmes seuils que le serveur', () => {
    expect(guestPassed('stage', 7, 10)).toBe(true);
    expect(guestPassed('stage', 6, 10)).toBe(false);
    expect(guestPassed('skill_unit', 7, 10)).toBe(true);
    expect(guestPassed('level_exam', 60, 100, { co: { score: 20, total: 25 }, ce: { score: 4, total: 25 } })).toBe(false);
    expect(guestPassed('level_exam', 60, 100, { co: { score: 20, total: 25 }, ce: { score: 5, total: 25 } })).toBe(true);
    expect(guestPassed('placement', 5, 10)).toBeNull();
  });

  it('tentatives : historique, la plus récente d’abord', () => {
    saveGuestAssessment({ kind: 'stage', level: 'A1', ref: 'A1-E1', score: 8, total: 10 });
    const { passed } = saveGuestAssessment({ kind: 'stage', level: 'A1', ref: 'A1-E2', score: 5, total: 10 });
    expect(passed).toBe(false);
    const rows = parseRows(readGuestRaw(ASSESSMENTS_KEY));
    expect(rows.map((row) => [row.ref, row.passed])).toEqual([['A1-E2', false], ['A1-E1', true]]);
  });

  it('stockage indisponible ou abîmé : aucune erreur levée', () => {
    window.localStorage.setItem(LESSONS_KEY, '{abîmé');
    expect(parseRows(readGuestRaw(LESSONS_KEY))).toEqual([]);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });
    expect(saveGuestLessonResult({ level: 'A1', lessonId: 1, score: 1, total: 2 }).error).toBeTruthy();
    expect(saveGuestAssessment({ kind: 'stage', level: 'A1', ref: 'x', score: 1, total: 2 }).error).toBeTruthy();
  });

  it('score impossible refusé', () => {
    expect(saveGuestLessonResult({ level: 'A1', lessonId: 1, score: 6, total: 5 }).error).toBeTruthy();
    expect(saveGuestAssessment({ kind: 'stage', level: 'A1', ref: 'x', score: 1, total: 0 }).error).toBeTruthy();
  });
});

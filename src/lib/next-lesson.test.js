// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { getOrderedLessons } from '../data/programme';
import { findNextLesson, firstLesson } from './next-lesson';

describe('prochaine leçon (bouton « continuer »)', () => {
  it('sans progression : la première leçon du programme du niveau choisi', () => {
    const next = findNextLesson({}, 'A2');
    expect(next.level).toBe('A2');
    expect(next.lesson.id).toBe(getOrderedLessons('A2')[0].id);
    expect(findNextLesson({}, undefined).level).toBe('A1');
  });

  it('saute les leçons terminées, dans l’ordre du programme', () => {
    const [first, second] = getOrderedLessons('A1');
    const next = findNextLesson({ [`A1-${first.id}`]: { score: 3, total: 3 } }, 'A1');
    expect(next.lesson.id).toBe(second.id);
  });

  it('niveau terminé : passe au niveau suivant ; tout terminé : null', () => {
    const doneB2 = Object.fromEntries(getOrderedLessons('B2').map((lesson) => [`B2-${lesson.id}`, { score: 1, total: 1 }]));
    expect(findNextLesson(doneB2, 'B2')).toBeNull();
    const doneB1 = Object.fromEntries(getOrderedLessons('B1').map((lesson) => [`B1-${lesson.id}`, { score: 1, total: 1 }]));
    expect(findNextLesson(doneB1, 'B1').level).toBe('B2');
  });

  it('visiteur : la toute première leçon A1', () => {
    expect(firstLesson()).toEqual({ level: 'A1', lesson: getOrderedLessons('A1')[0] });
  });
});

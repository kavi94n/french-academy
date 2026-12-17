import { describe, expect, it } from 'vitest';
import { PASS_MARK, PLACEMENT_LEVELS, PLACEMENT_QUESTIONS } from '../data/placement';
import { correctOption, placementStep, questionsFor, shuffle } from './placement';

describe('test de positionnement', () => {
  it('6 questions par niveau, 4 choix distincts, explication en tamoul, sans anglais évident', () => {
    for (const level of PLACEMENT_LEVELS) {
      const list = PLACEMENT_QUESTIONS[level];
      expect(list).toHaveLength(6);
      for (const question of list) {
        expect(new Set(question.options).size).toBe(4);
        expect(question.explain).toMatch(/[\u0B80-\u0BFF]/);
        expect(Boolean(question.fr) !== Boolean(question.text)).toBe(true);
        if (question.fr) expect(question.fr).toContain('___');
        if (question.text) expect(question.ta).toMatch(/[\u0B80-\u0BFF]/);
        expect(`${question.explain} ${question.ta ?? ''}`).not.toMatch(/\b(the|and|answer|correct)\b/i);
      }
    }
    const ids = PLACEMENT_LEVELS.flatMap((level) => PLACEMENT_QUESTIONS[level].map((q) => q.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('progression : on monte tant que le niveau est réussi, on s’arrête au premier échec', () => {
    expect(placementStep({})).toEqual({ done: false, next: 'A1' });
    expect(placementStep({ A1: 2 })).toEqual({ done: true, level: 'A1', passedAll: false });
    expect(placementStep({ A1: PASS_MARK })).toEqual({ done: false, next: 'A2' });
    expect(placementStep({ A1: 6, A2: 5, B1: 3 })).toEqual({ done: true, level: 'B1', passedAll: false });
    expect(placementStep({ A1: 6, A2: 6, B1: 6, B2: 6 })).toEqual({ done: true, level: 'B2', passedAll: true });
  });

  it('mélange sans perdre la bonne réponse', () => {
    const steps = [0.9, 0.1, 0.5];
    let i = 0;
    const random = () => steps[i++ % steps.length];
    expect(shuffle([1, 2, 3, 4], random).sort()).toEqual([1, 2, 3, 4]);
    for (const question of questionsFor('B1', random)) {
      expect(question.shuffled).toContain(correctOption(question));
      expect(question.shuffled).toHaveLength(4);
    }
  });
});

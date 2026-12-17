import { describe, expect, it } from 'vitest';
import { LEVEL_QUESTIONS, recommendLevel } from './level-finder';

describe('orientation de niveau', () => {
  it('le premier « non » décide du niveau', () => {
    expect(recommendLevel([false])).toBe('A1');
    expect(recommendLevel([true, false])).toBe('A2');
    expect(recommendLevel([true, true, false])).toBe('B1');
  });

  it('trois « oui » -> B2 ; réponses incomplètes -> on continue', () => {
    expect(recommendLevel([true, true, true])).toBe('B2');
    expect(recommendLevel([])).toBeNull();
    expect(recommendLevel([true])).toBeNull();
  });

  it('chaque question a son explication tamoule et un exemple français traduit', () => {
    for (const question of LEVEL_QUESTIONS) {
      expect(question.ta).toMatch(/[஀-௿]/);
      expect(question.exampleTa).toMatch(/[஀-௿]/);
      expect(question.example).not.toMatch(/[஀-௿]/);
    }
  });
});

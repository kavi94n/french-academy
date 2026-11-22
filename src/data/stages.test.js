import { describe, expect, it } from 'vitest';
import { getLessonSummaries } from './lesson-catalog';
import { chunk, currentStage, getStages, stageOfLesson, stageProgress } from './stages';
import { progressKey } from '../lib/progress';

describe('étapes pédagogiques', () => {
  it.each(['A1', 'A2', 'B1', 'B2'])('%s : 5 étapes, chaque leçon dans exactement une étape, aucune étape vide', (level) => {
    const stages = getStages(level);
    expect(stages.map((s) => s.id)).toEqual([1, 2, 3, 4, 5].map((n) => `${level}.${n}`));
    const all = stages.flatMap((s) => s.lessonIds);
    expect(new Set(all).size).toBe(all.length);
    expect([...all].sort((a, b) => a - b)).toEqual(getLessonSummaries(level).map((l) => l.id).sort((a, b) => a - b));
    for (const stage of stages) {
      expect(stage.lessonIds.length).toBeGreaterThanOrEqual(5);
      expect(stage.fr).toBeTruthy();
      expect(stage.ta).toMatch(/[஀-௿]/);
    }
  });

  it('progression : la première étape contient le début du programme (A1 : alphabet, être et avoir, salutations)', () => {
    const first = getStages('A1')[0];
    expect(first.lessonIds).toEqual(expect.arrayContaining([1, 6, 2, 3]));
    expect(stageOfLesson('A1', 42).id).toBe('A1.5'); // passé composé : dernière étape A1
  });

  it('découpage en parts presque égales', () => {
    expect(chunk([1, 2, 3, 4, 5, 6, 7], 5).map((c) => c.length)).toEqual([2, 2, 1, 1, 1]);
  });

  it('progression d’étape et étape en cours', () => {
    const [stage] = getStages('A1');
    const progress = Object.fromEntries(stage.lessonIds.slice(0, 2).map((id) => [progressKey('A1', id), { score: 3, total: 4 }]));
    const p = stageProgress(stage, progress, progressKey);
    expect(p).toMatchObject({ done: 2, total: stage.lessonIds.length, average: 75 });
    expect(p.next).toEqual(stage.lessonIds.slice(2, 5));
    expect(currentStage('A1', progress, progressKey).id).toBe('A1.1');
    const allDone = Object.fromEntries(stage.lessonIds.map((id) => [progressKey('A1', id), { score: 1, total: 1 }]));
    expect(currentStage('A1', allDone, progressKey).id).toBe('A1.2');
  });
});

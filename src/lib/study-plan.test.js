import { afterEach, describe, expect, it } from 'vitest';
import { clearStudyPlan, getStudyPlan, saveStudyPlan, todayTasks } from './study-plan';

afterEach(() => window.localStorage.clear());

const next = { level: 'A1', lesson: { id: 8, title: 'Verbes en -ER' } };
const keys = (tasks) => tasks.map((task) => `${task.key}:${task.minutes}`);

describe('plan d’étude', () => {
  it('mémorise seulement des valeurs permises', () => {
    expect(getStudyPlan()).toBeNull();
    expect(saveStudyPlan({ days: 4, minutes: 20 })).toBeNull();
    expect(saveStudyPlan({ days: 5, minutes: 20, extra: 'x' })).toEqual({ days: 5, minutes: 20 });
    expect(getStudyPlan()).toEqual({ days: 5, minutes: 20 });
    clearStudyPlan();
    expect(getStudyPlan()).toBeNull();
  });

  it('tâches du jour : révision d’abord, jamais plus que le temps choisi', () => {
    expect(keys(todayTasks({ minutes: 10, dueCount: 3, nextLesson: next }))).toEqual(['review:5', 'lesson:5']);
    expect(keys(todayTasks({ minutes: 10, dueCount: 0, nextLesson: next }))).toEqual(['lesson:10']);
    expect(keys(todayTasks({ minutes: 30, dueCount: 0, nextLesson: next }))).toEqual(['lesson:10', 'story:10', 'dictation:5', 'shadowing:5']);
    for (const minutes of [10, 20, 30]) {
      const total = todayTasks({ minutes, dueCount: 9, nextLesson: next }).reduce((sum, task) => sum + task.minutes, 0);
      expect(total).toBeLessThanOrEqual(minutes);
    }
    expect(todayTasks({ minutes: 20, dueCount: 0, nextLesson: null })[0].key).toBe('story');
  });
});

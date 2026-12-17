import { describe, expect, it } from 'vitest';
import { trend, weeklyAdvice, weeklyReport } from './weekly-report';

const now = new Date(2026, 10, 29, 10);
const at = (daysAgo) => new Date(2026, 10, 29 - daysAgo, 12).toISOString();

describe('rapport de la semaine', () => {
  it('compare les 7 derniers jours aux 7 jours d’avant', () => {
    const report = weeklyReport({
      progressRows: [{ completed_at: at(1), score: 3, total: 4 }, { completed_at: at(10), score: 4, total: 4 }],
      results: [{ created_at: at(2), score: 5, total: 10 }],
      reviewItems: [{ box: 3 }, { box: 5 }, { box: 1 }],
      localLog: {},
      dueCount: 2,
      targetDays: 5,
      now
    });
    expect(report.thisWeek).toEqual({ activities: 2, activeDays: 2, lessons: 1, tests: 1, average: 63 });
    expect(report.lastWeek).toMatchObject({ activeDays: 1, lessons: 1, tests: 0, average: 100 });
    expect(report.mastered).toBe(2);
    expect(report.advice).toContain('இன்னும் 3 நாட்கள்');
  });

  it('conseils : semaine vide, révision en retard, scores faibles, objectif atteint', () => {
    const week = (activeDays, average) => ({ activeDays, average });
    expect(weeklyAdvice({ thisWeek: week(0, null), dueCount: 0, targetDays: 5 })).toContain('தொடங்கவில்லை');
    expect(weeklyAdvice({ thisWeek: week(3, 90), dueCount: 12, targetDays: 3 })).toContain('12 சொற்கள்');
    expect(weeklyAdvice({ thisWeek: week(3, 40), dueCount: 0, targetDays: 3 })).toContain('60%');
    expect(weeklyAdvice({ thisWeek: week(4, 4 * 20), dueCount: 0, targetDays: 5 })).toContain('இன்னும் 1 நாள்');
    expect(weeklyAdvice({ thisWeek: week(5, 85), dueCount: 0, targetDays: 5 })).toContain('சிறப்பு');
  });

  it('évolution', () => {
    expect(trend(3, 1)).toBe('+2');
    expect(trend(1, 3)).toBe('−2');
    expect(trend(2, 2)).toBe('=');
  });
});

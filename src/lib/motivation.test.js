import { describe, expect, it } from 'vitest';
import { activityDays, badgeStatus, currentStreak, dayKey, lastSevenDays, longestStreak, todayCount } from './motivation';

const NOW = new Date(2026, 10, 28, 15, 0); // 28 novembre 2026, 15 h (heure locale)
const at = (day, hour = 10) => new Date(2026, 10, day, hour).toISOString();

describe('jours d’activité', () => {
  it('jour local, et date invalide ignorée', () => {
    expect(dayKey(NOW)).toBe('2026-11-28');
    expect(dayKey('pas une date')).toBeNull();
  });

  it('leçons : le plus grand des comptes serveur / appareil ; les évaluations s’ajoutent', () => {
    const days = activityDays({
      progressRows: [{ completed_at: at(28) }],
      results: [{ created_at: at(28) }, { created_at: at(27) }],
      localLog: { '2026-11-28': 2 }
    });
    expect(todayCount(days, NOW)).toBe(3); // max(1, 2) + 1
    expect(days.get('2026-11-27')).toBe(1);
  });
});

describe('série de jours', () => {
  it('compte jusqu’à aujourd’hui, ou jusqu’à hier si rien n’est encore fait aujourd’hui', () => {
    const withToday = activityDays({ localLog: { '2026-11-26': 1, '2026-11-27': 1, '2026-11-28': 1 } });
    expect(currentStreak(withToday, NOW)).toBe(3);
    const untilYesterday = activityDays({ localLog: { '2026-11-26': 1, '2026-11-27': 1 } });
    expect(currentStreak(untilYesterday, NOW)).toBe(2);
    const broken = activityDays({ localLog: { '2026-11-25': 1 } });
    expect(currentStreak(broken, NOW)).toBe(0);
  });

  it('plus longue série, même à cheval sur deux mois', () => {
    const days = activityDays({ localLog: { '2026-10-30': 1, '2026-10-31': 1, '2026-11-01': 1, '2026-11-02': 1, '2026-11-20': 1 } });
    expect(longestStreak(days)).toBe(4);
    expect(longestStreak(new Map())).toBe(0);
  });

  it('les 7 derniers jours se terminent aujourd’hui', () => {
    const week = lastSevenDays(activityDays({ localLog: { '2026-11-28': 1, '2026-11-22': 1 } }), NOW);
    expect(week).toHaveLength(7);
    expect(week[0].key).toBe('2026-11-22');
    expect(week[0].active).toBe(true);
    expect(week[6]).toMatchObject({ key: '2026-11-28', active: true, today: true });
  });
});

describe('badges', () => {
  it('rien au départ', () => {
    expect(badgeStatus({}).every((badge) => !badge.earned)).toBe(true);
  });

  it('obtenus d’après les données réelles', () => {
    const progressRows = [
      { level: 'A1', lesson_id: 1, score: 4, total: 4 },
      { level: 'A1', lesson_id: 2, score: 2, total: 4 }
    ];
    const results = [{ kind: 'stage', passed: true }, { kind: 'level_exam', passed: false }];
    const status = Object.fromEntries(
      badgeStatus({ progressRows, results, longest: 3, lessonsByLevel: { A1: [1, 2], A2: [1] } }).map((b) => [b.id, b.earned])
    );
    expect(status).toEqual({
      'first-lesson': true, perfect: true, 'ten-lessons': false, 'streak-3': true, 'streak-7': false,
      stage: true, 'mock-exam': true, 'level-done': true
    });
  });
});

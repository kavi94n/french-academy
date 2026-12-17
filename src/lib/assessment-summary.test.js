// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { examSummary, latestByRef, skillSummary, stagesPassed, strengths } from './assessment-summary';

const row = (kind, level, ref, score, total, extra = {}) => ({ kind, level, ref, score, total, skill_scores: null, passed: null, ...extra });

describe('synthèse des évaluations (tableau de bord)', () => {
  it('garde la dernière tentative de chaque exercice', () => {
    const rows = [row('skill_unit', 'A1', 'co-a1-1', 4, 4), row('skill_unit', 'A1', 'co-a1-1', 1, 4), row('skill_unit', 'A2', 'co-a1-1', 2, 4)];
    expect(latestByRef(rows)).toEqual([rows[0], rows[2]]);
  });

  it('pourcentage par épreuve, épreuves sans résultat à null, clés inconnues ignorées', () => {
    const rows = [
      row('skill_unit', 'A1', 'ce-a1-1', 3, 5, { skill_scores: { ce: { score: 3, total: 5 } } }),
      row('level_exam', 'A1', 'A1-eval-v0', 10, 20, { skill_scores: { langue: { score: 10, total: 20 } } })
    ];
    expect(skillSummary(rows)).toEqual([
      { key: 'co', percent: null, count: 0 },
      { key: 'ce', percent: 60, count: 1 },
      { key: 'pe', percent: null, count: 0 },
      { key: 'po', percent: null, count: 0 }
    ]);
  });

  it('point fort et point à travailler seulement avec deux épreuves et un écart', () => {
    expect(strengths([{ key: 'co', percent: 80 }, { key: 'ce', percent: null }])).toBeNull();
    expect(strengths([{ key: 'co', percent: 50 }, { key: 'ce', percent: 50 }])).toBeNull();
    const result = strengths([{ key: 'co', percent: 50 }, { key: 'ce', percent: 90 }, { key: 'pe', percent: 70 }]);
    expect(result.best.key).toBe('ce');
    expect(result.weakest.key).toBe('co');
  });

  it('examens blancs : meilleure note, dernière note, réussite, tentatives ; évaluation v0 exclue', () => {
    const rows = [
      row('level_exam', 'B1', 'B1-blanc-1', 45, 100, { passed: false }),
      row('level_exam', 'B1', 'B1-blanc-1', 62, 100, { passed: true }),
      row('level_exam', 'A1', 'A1-eval-v0', 18, 20, { passed: true })
    ];
    const [b1, ...rest] = examSummary(rows);
    expect(rest).toEqual([]);
    expect(b1).toMatchObject({ level: 'B1', attempts: 2, passed: true });
    expect(b1.best.score).toBe(62);
    expect(b1.latest.score).toBe(45);
  });

  it('étapes validées au moins une fois', () => {
    const rows = [row('stage', 'A1', 'A1.1', 5, 5, { passed: true }), row('stage', 'A1', 'A1.1', 5, 5, { passed: true }), row('stage', 'A1', 'A1.2', 1, 5, { passed: false })];
    expect(stagesPassed(rows, 'A1')).toEqual({ passed: 1, total: 5 });
    expect(stagesPassed(rows, 'A2')).toEqual({ passed: 0, total: 5 });
  });
});

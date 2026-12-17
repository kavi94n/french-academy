import { beforeEach, describe, expect, it, vi } from 'vitest';

const supabase = vi.hoisted(() => ({ rpc: vi.fn(), from: vi.fn() }));
vi.mock('../supabase', () => ({ default: supabase }));

const { fetchAssessmentResults, saveAssessmentResult } = await import('./assessments');

describe('saveAssessmentResult', () => {
  beforeEach(() => supabase.rpc.mockReset());

  it('appelle la fonction serveur avec tous les paramètres (jamais l’identifiant de l’élève)', async () => {
    supabase.rpc.mockResolvedValue({ data: [{ id: 7, passed: true }], error: null });
    const result = await saveAssessmentResult({ kind: 'stage', level: 'A1', ref: 'A1.1', score: 8, total: 10 });
    expect(supabase.rpc).toHaveBeenCalledWith('save_assessment_result', {
      p_kind: 'stage', p_level: 'A1', p_ref: 'A1.1', p_score: 8, p_total: 10, p_skill_scores: null, p_duration_seconds: null
    });
    expect(result).toEqual({ error: null, passed: true, limitReached: false });
  });

  it('transmet le détail par épreuve d’un examen', async () => {
    supabase.rpc.mockResolvedValue({ data: [{ id: 8, passed: false }], error: null });
    const skillScores = { langue: { score: 9, total: 20 } };
    const result = await saveAssessmentResult({ kind: 'level_exam', level: 'B1', ref: 'B1-eval-v0', score: 9, total: 20, skillScores, durationSeconds: 600 });
    expect(supabase.rpc.mock.calls[0][1]).toMatchObject({ p_skill_scores: skillScores, p_duration_seconds: 600 });
    expect(result.passed).toBe(false);
  });

  it('limite quotidienne atteinte : signalée à part', async () => {
    supabase.rpc.mockResolvedValue({ data: null, error: { code: 'P0001', message: 'assessment_attempt_limit' } });
    expect(await saveAssessmentResult({ kind: 'stage', level: 'A1', ref: 'A1.1', score: 1, total: 2 }))
      .toMatchObject({ limitReached: true, passed: null });
  });

  it('autre erreur : renvoyée, sans limite', async () => {
    supabase.rpc.mockResolvedValue({ data: null, error: { code: '22023', message: 'invalid assessment result' } });
    const result = await saveAssessmentResult({ kind: 'stage', level: 'A1', ref: 'A1.1', score: 3, total: 2 });
    expect(result.error.code).toBe('22023');
    expect(result.limitReached).toBe(false);
  });
});

describe('fetchAssessmentResults', () => {
  it('lit la table, filtrée par niveau, les plus récents d’abord', async () => {
    const chain = { select: vi.fn(), order: vi.fn(), eq: vi.fn() };
    chain.select.mockReturnValue(chain);
    chain.order.mockReturnValue(chain);
    chain.eq.mockResolvedValue({ data: [{ ref: 'A1.1' }], error: null });
    supabase.from.mockReturnValue(chain);
    const { data, error } = await fetchAssessmentResults('A1');
    expect(supabase.from).toHaveBeenCalledWith('assessment_results');
    expect(chain.order).toHaveBeenCalledWith('created_at', { ascending: false });
    expect(chain.eq).toHaveBeenCalledWith('level', 'A1');
    expect(data).toEqual([{ ref: 'A1.1' }]);
    expect(error).toBeNull();
  });
});

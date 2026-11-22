import { act, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders, signedIn, signedOut } from '../test/render';
import { buildLevelTest, buildStageTest } from '../data/stage-tests';
import { getStages } from '../data/stages';
import { lessonsByLevel } from '../data/lessons';

vi.mock('../supabase', () => ({ default: {} }));
const { default: StageTest } = await import('./StageTest');

async function open(route, auth = signedIn()) {
  await act(async () => {
    renderWithProviders(<StageTest />, { auth, route, path: route.includes('etape') ? '/cours/:niveau/etape/:etape' : '/cours/:niveau/evaluation' });
  });
}

describe('tests d’étape et évaluations (questions réelles des leçons)', () => {
  it.each(['A1', 'A2', 'B1', 'B2'])('%s : un test par étape (une question par leçon) et une évaluation de 20 questions', (level) => {
    for (const stage of getStages(level)) {
      const questions = buildStageTest(stage, lessonsByLevel[level]);
      expect(questions).toHaveLength(stage.lessonIds.length);
      for (const q of questions) expect(q.answer).toBeLessThan(q.options.length);
    }
    const evaluation = buildLevelTest(level, lessonsByLevel[level]);
    expect(evaluation).toHaveLength(20);
    expect(new Set(evaluation.map((q) => q.question)).size).toBe(20);
    expect(buildLevelTest(level, lessonsByLevel[level])).toEqual(evaluation); // reproductible
  });

  it('page du test d’étape : titre, nombre de questions, seuil', async () => {
    await open('/cours/A1/etape/A1.1');
    expect(await screen.findByRole('heading', { name: 'A1.1 படிநிலைத் தேர்வு' })).toBeInTheDocument();
    expect(screen.getByText(/தேர்ச்சி: 70%/)).toBeInTheDocument();
    expect(screen.getAllByRole('group').length + document.querySelectorAll('fieldset').length).toBeGreaterThan(0);
  });

  it('évaluation B2 verrouillée pour un visiteur hors période gratuite', async () => {
    await open('/cours/B2/evaluation', signedOut);
    expect(screen.getByRole('heading', { name: /B2 நிலை பிரீமியம்/ })).toBeInTheDocument();
  });

  it('étape inconnue : page introuvable', async () => {
    await open('/cours/A1/etape/A1.9');
    expect(screen.queryByText(/படிநிலைத் தேர்வு/)).not.toBeInTheDocument();
  });
});

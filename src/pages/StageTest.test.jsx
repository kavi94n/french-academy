import { act, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { launchVisitor, renderWithProviders, signedIn, signedOut } from '../test/render';
import { buildLevelTest, buildStageTest } from '../data/stage-tests';
import { getStages } from '../data/stages';
import { lessonsByLevel } from '../data/lessons';

vi.mock('../supabase', () => ({ default: {} }));
vi.mock('../lib/assessments', () => ({ saveAssessmentResult: vi.fn() }));
const { saveAssessmentResult } = await import('../lib/assessments');
const { default: StageTest } = await import('./StageTest');

// Répond à toutes les questions affichées (les `correct` premières justes), puis valide.
async function answerAll(user, questions, correct) {
  for (const [index, question] of questions.entries()) {
    const fieldset = screen.getByText(new RegExp(`^${index + 1}\\. `)).closest('fieldset');
    const option = index < correct ? question.answer : (question.answer + 1) % question.options.length;
    await user.click(within(fieldset).getAllByRole('button')[option]);
  }
  await user.click(screen.getByRole('button', { name: 'விடைகளைச் சரிபாருங்கள்' }));
}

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
    expect(screen.getByRole('heading', { name: /B2 நிலைக்குச் சந்தா தேவை/ })).toBeInTheDocument();
  });

  it('étape inconnue : page introuvable', async () => {
    await open('/cours/A1/etape/A1.9');
    expect(screen.queryByText(/படிநிலைத் தேர்வு/)).not.toBeInTheDocument();
  });

  it('élève connecté : la tentative du test d’étape est enregistrée', async () => {
    const user = userEvent.setup();
    saveAssessmentResult.mockReset().mockResolvedValue({ error: null, passed: true, limitReached: false });
    const stage = getStages('A1')[0];
    const questions = buildStageTest(stage, lessonsByLevel.A1);
    await open('/cours/A1/etape/A1.1');
    await screen.findByRole('heading', { name: 'A1.1 படிநிலைத் தேர்வு' });
    await answerAll(user, questions, questions.length);
    expect(saveAssessmentResult).toHaveBeenCalledWith({ kind: 'stage', level: 'A1', ref: 'A1.1', score: questions.length, total: questions.length });
    expect(await screen.findByText('✓ இந்த முயற்சி உங்கள் கணக்கில் சேமிக்கப்பட்டது.')).toBeInTheDocument();
  });

  it('évaluation de fin de niveau : enregistrée avec le détail « langue »', async () => {
    const user = userEvent.setup();
    saveAssessmentResult.mockReset().mockResolvedValue({ error: null, passed: false, limitReached: false });
    const questions = buildLevelTest('A1', lessonsByLevel.A1);
    await open('/cours/A1/evaluation');
    await screen.findByRole('heading', { name: 'A1 நிலை இறுதி மதிப்பீடு' });
    await answerAll(user, questions, 5);
    expect(saveAssessmentResult).toHaveBeenCalledWith({
      kind: 'level_exam', level: 'A1', ref: 'A1-eval-v0', score: 5, total: 20, skillScores: { langue: { score: 5, total: 20 } }
    });
  });

  it('visiteur : invité à se connecter, rien n’est envoyé', async () => {
    const user = userEvent.setup();
    saveAssessmentResult.mockReset();
    const questions = buildStageTest(getStages('A1')[0], lessonsByLevel.A1);
    await open('/cours/A1/etape/A1.1', launchVisitor);
    await screen.findByRole('heading', { name: 'A1.1 படிநிலைத் தேர்வு' });
    await answerAll(user, questions, 1);
    expect(screen.getByRole('link', { name: 'உள்நுழையுங்கள்' })).toBeInTheDocument();
    expect(saveAssessmentResult).not.toHaveBeenCalled();
  });

  it('limite quotidienne et erreur : messages tamouls', async () => {
    const user = userEvent.setup();
    const questions = buildStageTest(getStages('A1')[0], lessonsByLevel.A1);
    saveAssessmentResult.mockReset().mockResolvedValue({ error: { code: 'P0001' }, passed: null, limitReached: true });
    await open('/cours/A1/etape/A1.1');
    await screen.findByRole('heading', { name: 'A1.1 படிநிலைத் தேர்வு' });
    await answerAll(user, questions, 0);
    expect(await screen.findByText(/முயற்சிகளின் வரம்பை/)).toBeInTheDocument();
    saveAssessmentResult.mockResolvedValue({ error: { code: '22023' }, passed: null, limitReached: false });
    await user.click(screen.getByRole('button', { name: 'மீண்டும் முயற்சிக்கவும்' }));
    await answerAll(user, questions, 0);
    expect(await screen.findByText('சேமிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.')).toBeInTheDocument();
  });
});

import { act, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { launchVisitor, renderWithProviders, signedIn, signedOut } from '../test/render';
import coA1 from '../data/skills/a1/co';

vi.mock('../supabase', () => ({ default: {} }));
vi.mock('../lib/assessments', () => ({ saveAssessmentResult: vi.fn(), fetchAssessmentResults: vi.fn(async () => ({ data: [], error: null })) }));
const { saveAssessmentResult } = await import('../lib/assessments');
const { default: Skills } = await import('./Skills');
const { default: SkillUnit } = await import('./SkillUnit');

async function openHub(route, auth = signedIn()) {
  await act(async () => {
    renderWithProviders(<Skills />, { auth, route, path: '/cours/:niveau/competences' });
  });
}

async function openUnit(route, auth = signedIn()) {
  await act(async () => {
    renderWithProviders(<SkillUnit />, { auth, route, path: '/cours/:niveau/competences/:skill/:unitId' });
  });
}

// Répond aux questions affichées (les `correct` premières justes), puis valide.
async function answerAll(user, questions, correct) {
  for (const [index, question] of questions.entries()) {
    const fieldset = screen.getByText(new RegExp(`^${index + 1}\\. `)).closest('fieldset');
    const option = index < correct ? question.answer : (question.answer + 1) % question.options.length;
    await user.click(within(fieldset).getAllByRole('button')[option]);
  }
  await user.click(screen.getByRole('button', { name: 'விடைகளைச் சரிபாருங்கள்' }));
}

describe('unités de compétences (étape 4)', () => {
  it('page du niveau : les cinq compétences et les unités A1', async () => {
    await openHub('/cours/A1/competences');
    expect(screen.getByRole('heading', { level: 1, name: 'A1 · திறன் பயிற்சிகள்' })).toBeInTheDocument();
    expect(await screen.findByRole('link', { name: /அடுமனையில்/ }, { timeout: 5000 })).toHaveAttribute('href', '/cours/A1/competences/co/1');
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(5);
    expect(screen.getByRole('note')).toHaveTextContent('வரைவு');
  });

  it('niveau premium verrouillé pour un visiteur, niveau inconnu introuvable', async () => {
    await openHub('/cours/B2/competences', signedOut);
    expect(screen.getByRole('heading', { name: /B2 நிலைக்குச் சந்தா தேவை/ })).toBeInTheDocument();
  });

  it('niveau inconnu : page introuvable', async () => {
    await openHub('/cours/C1/competences');
    expect(screen.getByText('இந்தப் பக்கம் கிடைக்கவில்லை.')).toBeInTheDocument();
  });

  it('compréhension de l’oral : transcription sans synthèse vocale, tentative enregistrée', async () => {
    const user = userEvent.setup();
    saveAssessmentResult.mockReset().mockResolvedValue({ error: null, passed: true, limitReached: false });
    const unit = coA1[0];
    await openUnit('/cours/A1/competences/co/1');
    expect(await screen.findByRole('heading', { level: 1, name: unit.title.fr }, { timeout: 5000 })).toBeInTheDocument();
    expect(screen.getByText(unit.lines[1].fr)).toBeInTheDocument();
    await answerAll(user, unit.questions, unit.questions.length);
    expect(saveAssessmentResult).toHaveBeenCalledWith({
      kind: 'skill_unit', level: 'A1', ref: 'co-a1-1', score: unit.questions.length, total: unit.questions.length,
      skillScores: { co: { score: unit.questions.length, total: unit.questions.length } }
    });
    expect(await screen.findByText('✓ இந்த முயற்சி உங்கள் கணக்கில் சேமிக்கப்பட்டது.')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '💡 விளக்கம்' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /அடுத்த பயிற்சி/ })).toHaveAttribute('href', '/cours/A1/competences/co/2');
  });

  it('visiteur : invité à se connecter, rien n’est envoyé', async () => {
    const user = userEvent.setup();
    saveAssessmentResult.mockReset();
    const unit = coA1[1];
    await openUnit('/cours/A1/competences/co/2', launchVisitor);
    await screen.findByRole('heading', { level: 1, name: unit.title.fr }, { timeout: 5000 });
    await answerAll(user, unit.questions, 1);
    expect(screen.getByRole('link', { name: 'உள்நுழையுங்கள்' })).toBeInTheDocument();
    expect(saveAssessmentResult).not.toHaveBeenCalled();
  });

  it('prononciation sans voix ni micro : explication, paires, messages adaptés', async () => {
    await openUnit('/cours/A1/competences/pron/1');
    await screen.findByRole('heading', { level: 1, name: 'Les sons [y] et [u] : tu / tout' }, { timeout: 5000 });
    expect(screen.getByText('rue')).toBeInTheDocument();
    expect(screen.getByText(/கேட்டு வேறுபடுத்தும் பயிற்சி கிடைக்காது/)).toBeInTheDocument();
    expect(screen.getByText(/இது உங்கள் உச்சரிப்புக்கான மதிப்பெண் அல்ல/)).toBeInTheDocument();
  });

  it('production écrite : compteur de mots, modèle à la demande, rien d’envoyé', async () => {
    const user = userEvent.setup();
    saveAssessmentResult.mockReset();
    await openUnit('/cours/A1/competences/ee/1');
    await screen.findByRole('heading', { level: 1, name: 'Inviter un ami' }, { timeout: 5000 });
    await user.type(screen.getByLabelText('உங்கள் உரை (பிரெஞ்சில்)'), 'Salut Paul, je t’invite samedi.');
    expect(screen.getByText(/சொற்கள்: 6/)).toBeInTheDocument();
    expect(screen.queryByText('Amitiés, Arun')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'மாதிரியைக் காட்டு' }));
    expect(screen.getByText('Amitiés, Arun')).toBeInTheDocument();
    expect(saveAssessmentResult).not.toHaveBeenCalled();
  });

  it('production orale : enregistrement indisponible signalé, grille d’auto-évaluation', async () => {
    const user = userEvent.setup();
    await openUnit('/cours/A1/competences/eo/1');
    await screen.findByRole('heading', { level: 1, name: 'Se présenter' }, { timeout: 5000 });
    expect(screen.getByText(/குரலைப் பதிவு செய்ய முடியாது/)).toBeInTheDocument();
    const boxes = screen.getAllByRole('checkbox');
    await user.click(boxes[0]);
    expect(screen.getByText(`1 / ${boxes.length}`)).toBeInTheDocument();
  });

  it('unité inconnue : page introuvable', async () => {
    await openUnit('/cours/A1/competences/co/99');
    expect(await screen.findByText('இந்தப் பக்கம் கிடைக்கவில்லை.', {}, { timeout: 5000 })).toBeInTheDocument();
  });
});

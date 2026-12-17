import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders, signedIn } from '../test/render';

const state = vi.hoisted(() => ({ progress: {}, error: '', results: [], resultsError: '', reviewItems: [] }));
vi.mock('../hooks/useProgress', () => ({
  useProgress: () => ({ progress: state.progress, error: state.error, loading: false, reload: () => {} })
}));
vi.mock('../hooks/useAssessments', () => ({
  useAssessments: () => ({ results: state.results, error: state.resultsError, loading: false, reload: () => {} })
}));
vi.mock('../hooks/useReviewItems', () => ({
  useReviewItems: () => ({ items: state.reviewItems, error: '', loading: false, reload: () => {} })
}));

const { default: Dashboard } = await import('./Dashboard');
const { getOrderedLessons } = await import('../data/programme');

const row = (level, id, score, total) => ({ level, lesson_id: id, score, total, completed_at: '2026-11-22T10:00:00Z' });

const attempt = (kind, level, ref, score, total, extra = {}) => ({
  kind, level, ref, score, total, skill_scores: null, passed: null, duration_seconds: null, created_at: '2026-11-28T10:00:00Z', ...extra
});

beforeEach(() => {
  state.progress = {};
  state.error = '';
  state.results = [];
  state.resultsError = '';
  state.reviewItems = [];
});

describe('tableau de bord', () => {
  it('sans progression : 0 leçon sur 209, et la première leçon du programme A1 proposée', () => {
    renderWithProviders(<Dashboard />, { auth: signedIn() });
    expect(screen.getByText('0 / 209')).toBeInTheDocument();
    expect(screen.getByText('0%')).toBeInTheDocument();
    const first = getOrderedLessons('A1')[0];
    expect(screen.getByRole('heading', { level: 3, name: first.french })).toBeInTheDocument();
  });

  it('compte les leçons terminées et la moyenne des scores', () => {
    state.progress = { 'A1-1': row('A1', 1, 3, 4), 'A1-2': row('A1', 2, 1, 4) };
    renderWithProviders(<Dashboard />, { auth: signedIn() });
    expect(screen.getByText('2 / 209')).toBeInTheDocument();
    expect(screen.getByText('50%')).toBeInTheDocument(); // (3 + 1) / (4 + 4)
  });

  it('propose la prochaine leçon non terminée du niveau visé', () => {
    const [first, second] = getOrderedLessons('A1');
    state.progress = { [`A1-${first.id}`]: row('A1', first.id, 4, 4) };
    renderWithProviders(<Dashboard />, { auth: signedIn() });
    expect(screen.getByRole('heading', { level: 3, name: second.french })).toBeInTheDocument();
  });

  it('changer de niveau visé met à jour le profil', async () => {
    const user = userEvent.setup();
    const updateProfile = vi.fn(async () => ({ error: null }));
    renderWithProviders(<Dashboard />, { auth: signedIn({ updateProfile }) });
    await user.selectOptions(screen.getByLabelText('என் இலக்கு நிலை'), 'B1');
    expect(updateProfile).toHaveBeenCalledWith({ current_level: 'B1' });
  });

  it('affiche l’erreur de chargement de la progression', () => {
    state.error = 'permission denied';
    renderWithProviders(<Dashboard />, { auth: signedIn() });
    expect(screen.getByRole('alert')).toHaveTextContent('முன்னேற்றத்தை ஏற்ற முடியவில்லை');
    expect(screen.queryByText(/permission denied/)).not.toBeInTheDocument(); // jamais le détail technique
  });

  it('étape en cours : identifiant, progression et prochaines leçons recommandées', () => {
    renderWithProviders(<Dashboard />, { auth: signedIn() });
    expect(screen.getByText(/என் படிநிலை · A1\.1/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'பிரெஞ்சில் முதல் அடிகள்' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'பரிந்துரைக்கப்பட்ட அடுத்த பாடங்கள்' })).toBeInTheDocument();
  });

  it('bandeau d’abonnement : jours d’essai restants', () => {
    renderWithProviders(<Dashboard />, { auth: signedIn() });
    expect(screen.getByText(/இலவசச் சோதனை/)).toHaveTextContent('10 நாட்கள்');
  });

  it('mes évaluations : sans résultat, invitation à faire une pratique ou un examen blanc', () => {
    renderWithProviders(<Dashboard />, { auth: signedIn() });
    expect(screen.getByRole('heading', { name: '📊 என் மதிப்பீடுகள்' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'மாதிரித் தேர்வு' })).toHaveAttribute('href', '/cours/A1/examen-blanc/1');
  });

  it('mes évaluations : épreuves (dernière tentative), point fort, examens blancs, étapes', () => {
    state.results = [
      // les plus récentes d'abord : la dernière tentative de co-a1-1 (4/4) remplace l'ancienne (1/4)
      attempt('skill_unit', 'A1', 'co-a1-1', 4, 4, { skill_scores: { co: { score: 4, total: 4 } }, passed: true }),
      attempt('level_exam', 'A1', 'A1-blanc-1', 60, 100, {
        passed: true,
        skill_scores: { co: { score: 21, total: 25 }, ce: { score: 10, total: 25 }, pe: { score: 15, total: 25 }, po: { score: 14, total: 25 } }
      }),
      attempt('skill_unit', 'A1', 'co-a1-1', 1, 4, { skill_scores: { co: { score: 1, total: 4 } }, passed: false }),
      attempt('level_exam', 'A1', 'A1-blanc-1', 40, 100, { passed: false, skill_scores: { co: { score: 10, total: 25 }, ce: { score: 10, total: 25 }, pe: { score: 10, total: 25 }, po: { score: 10, total: 25 } } }),
      attempt('stage', 'A1', 'A1.1', 5, 5, { passed: true }),
      attempt('stage', 'A1', 'A1.1', 2, 5, { passed: false }),
      attempt('stage', 'A1', 'A1.2', 3, 5, { passed: false })
    ];
    renderWithProviders(<Dashboard />, { auth: signedIn() });
    const items = screen.getAllByRole('listitem').filter((li) => li.closest('.skill-summary'));
    expect(items[0]).toHaveTextContent('86%'); // (4 + 21) / (4 + 25)
    expect(items[1]).toHaveTextContent('40%'); // 10 / 25 (dernier examen)
    const highlight = screen.getByText(/வலுவான பகுதி/).closest('p');
    expect(highlight).toHaveTextContent('வலுவான பகுதி: 🎧 Compréhension de l’oral (கேட்டுப் புரிதல்) (86%)');
    expect(highlight).toHaveTextContent('மேம்படுத்த வேண்டியது: 📖 Compréhension des écrits (படித்துப் புரிதல்) (40%)');
    expect(within(highlight).getByRole('link')).toHaveAttribute('href', '/cours/A1/competences#skill-ce');
    const examRow = screen.getAllByRole('row')[1];
    expect(examRow).toHaveTextContent('A1 ✅');
    expect(examRow).toHaveTextContent('60 / 100');
    expect(examRow).toHaveTextContent('2');
    expect(screen.getByText(/1 \/ 5 படிநிலைகள் தேர்ச்சி பெற்றன/)).toBeInTheDocument();
  });

  it('mes évaluations : erreur de chargement sans détail technique', () => {
    state.resultsError = 'permission denied';
    renderWithProviders(<Dashboard />, { auth: signedIn() });
    expect(screen.getByRole('alert')).toHaveTextContent('மதிப்பீட்டு முடிவுகளை ஏற்ற முடியவில்லை');
    expect(screen.queryByText(/permission denied/)).not.toBeInTheDocument();
  });

  it('carte « continuer » en haut : un clic ouvre la prochaine leçon du programme', async () => {
    const { getOrderedLessons } = await import('../data/programme');
    renderWithProviders(<Dashboard />, { auth: signedIn() });
    const link = screen.getByRole('link', { name: '▶ பாடத்தைத் தொடருங்கள்' });
    expect(link).toHaveAttribute('href', `/cours/A1/${getOrderedLessons('A1')[0].id}`);
    expect(link).toHaveClass('cta-button');
  });
});


describe('tableau de bord : révision du jour', () => {
  it('affiche le nombre d’éléments du carnet à revoir et le lien vers la révision', () => {
    const past = new Date(Date.now() - 3_600_000).toISOString();
    const future = new Date(Date.now() + 86_400_000).toISOString();
    state.reviewItems = [
      { item_key: 'A1-8:a', fr: 'Nous mangeons.', due_at: past },
      { item_key: 'A1-8:b', fr: 'Merci', due_at: future }
    ];
    renderWithProviders(<Dashboard />, { auth: signedIn() });
    const card = document.querySelector('.review-due-card');
    expect(card).toHaveTextContent('இன்று மீள்பார்வை: 1');
    expect(within(card).getByRole('link', { name: /மீள்பார்வை/ })).toHaveAttribute('href', '/revision');
    expect(within(card).getByRole('link', { name: /என் தவறுகள் \(2\)/ })).toHaveAttribute('href', '/carnet');
  });
});

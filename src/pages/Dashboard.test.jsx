import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders, signedIn } from '../test/render';

const state = vi.hoisted(() => ({ progress: {}, error: '' }));
vi.mock('../hooks/useProgress', () => ({
  useProgress: () => ({ progress: state.progress, error: state.error, loading: false, reload: () => {} })
}));

const { default: Dashboard } = await import('./Dashboard');
const { getOrderedLessons } = await import('../data/programme');

const row = (level, id, score, total) => ({ level, lesson_id: id, score, total, completed_at: '2026-11-22T10:00:00Z' });

beforeEach(() => {
  state.progress = {};
  state.error = '';
});

describe('tableau de bord', () => {
  it('sans progression : 0 leçon sur 209, et la première leçon du programme A1 proposée', () => {
    renderWithProviders(<Dashboard />, { auth: signedIn() });
    expect(screen.getByText('0 / 209')).toBeInTheDocument();
    expect(screen.getByText('0%')).toBeInTheDocument();
    const first = getOrderedLessons('A1')[0];
    expect(screen.getByRole('heading', { level: 3, name: first.title })).toBeInTheDocument();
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
    expect(screen.getByRole('heading', { level: 3, name: second.title })).toBeInTheDocument();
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
    expect(screen.getByText(/இலவச முதல் மாதம்/)).toHaveTextContent('10 நாட்கள்');
  });
});

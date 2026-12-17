import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders, signedIn } from '../test/render';

const state = vi.hoisted(() => ({ items: [], results: [], removed: [] }));
vi.mock('../hooks/useReviewItems', () => ({
  useReviewItems: () => ({ items: state.items, error: '', loading: false, reload: () => {} })
}));
vi.mock('../lib/review', async (importOriginal) => {
  const real = await importOriginal();
  return {
    ...real,
    recordReviewResult: async (key, correct) => { state.results.push([key, correct]); return { data: null, error: null }; },
    removeReviewItem: async (key) => { state.removed.push(key); return { error: null }; }
  };
});

const { default: Review } = await import('./Review');
const { default: ReviewNotebook } = await import('./ReviewNotebook');

const past = () => new Date(Date.now() - 3_600_000).toISOString();
const item = (key, fr, ta, extra = {}) => ({
  item_key: key, kind: 'sentence', level: 'A1', source: 'A1-8', fr, ta, last_wrong: null, box: 0, due_at: past(), mistakes: 1, successes: 0, ...extra
});

beforeEach(() => {
  state.items = [];
  state.results = [];
  state.removed = [];
});

describe('révision du jour', () => {
  it('rien à revoir : message et lien vers les leçons', () => {
    renderWithProviders(<Review />, { auth: signedIn() });
    expect(screen.getByText(/இன்று மீள்பார்வை இல்லை/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /பாடங்களுக்குச் செல்ல/ })).toHaveAttribute('href', '/cours');
  });

  it('séance : tamoul affiché, réponse écrite, résultat envoyé au serveur, ancienne erreur rappelée', async () => {
    const user = userEvent.setup();
    state.items = [
      item('A1-8:a', 'Nous mangeons.', 'நாங்கள் சாப்பிடுகிறோம்.', { last_wrong: 'Nous mangons.' }),
      item('A1-8:b', 'Merci', 'நன்றி')
    ];
    renderWithProviders(<Review />, { auth: signedIn() });
    expect(screen.getByText(/இன்று மீள்பார்க்க/)).toHaveTextContent('2');
    await user.click(screen.getByRole('button', { name: /தொடங்குங்கள்/ }));

    expect(screen.getByText('நாங்கள் சாப்பிடுகிறோம்.')).toBeInTheDocument();
    await user.type(screen.getByRole('textbox', { name: 'பிரெஞ்சில் உங்கள் விடை' }), 'nous mangeons');
    await user.click(screen.getByRole('button', { name: 'சரிபார்' }));
    expect(screen.getByRole('status')).toHaveTextContent('✓ சரி!');
    expect(screen.getByText(/முன்பு நீங்கள் எழுதியது/)).toBeInTheDocument();
    expect(state.results).toEqual([['A1-8:a', true]]);

    await user.click(screen.getByRole('button', { name: 'அடுத்தது →' }));
    await user.type(screen.getByRole('textbox', { name: 'பிரெஞ்சில் உங்கள் விடை' }), 'merde');
    await user.click(screen.getByRole('button', { name: 'சரிபார்' }));
    expect(screen.getByRole('status')).toHaveTextContent('✗ சரியான விடை: Merci');
    expect(state.results[1]).toEqual(['A1-8:b', false]);

    await user.click(screen.getByRole('button', { name: 'அடுத்தது →' }));
    expect(screen.getByRole('status')).toHaveTextContent('மீள்பார்வை முடிந்தது: 1 / 2');
  });
});

describe('carnet d’erreurs', () => {
  it('liste par niveau, réponse fausse affichée, retrait d’un toucher', async () => {
    const user = userEvent.setup();
    state.items = [
      item('A1-8:a', 'Nous mangeons.', 'நாங்கள் சாப்பிடுகிறோம்.', { last_wrong: 'Nous mangons.', mistakes: 2 }),
      item('A2-3:c', 'Je suis allé', 'நான் போனேன்', { level: 'A2', source: 'A2-3', box: 2 })
    ];
    renderWithProviders(<ReviewNotebook />, { auth: signedIn() });
    expect(screen.getByRole('heading', { name: /A1/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /A2/ })).toBeInTheDocument();
    expect(screen.getByText('Nous mangons.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'புரிந்தது, நீக்கு: Nous mangeons.' }));
    expect(state.removed).toEqual(['A1-8:a']);
    expect(screen.queryByText('Nous mangons.')).not.toBeInTheDocument();
    expect(screen.getByText(/பட்டியலிலிருந்து நீக்கப்பட்டது/)).toBeInTheDocument();
  });
});

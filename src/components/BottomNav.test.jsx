import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders, signedIn, signedOut } from '../test/render';
import { getOrderedLessons } from '../data/programme';

vi.mock('../hooks/useProgress', () => ({ useProgress: () => ({ progress: {}, error: '', loading: false, reload: () => {} }) }));
const { default: BottomNav } = await import('./BottomNav');

describe('barre de navigation du bas (téléphone)', () => {
  it('cinq destinations ; « continuer » ouvre la première leçon pour un visiteur, progrès → connexion', () => {
    renderWithProviders(<BottomNav />, { auth: signedOut });
    const nav = within(screen.getByRole('navigation', { name: 'விரைவு வழிசெலுத்தல்' }));
    expect(nav.getAllByRole('link')).toHaveLength(5);
    for (const name of ['முகப்பு', 'பாடங்கள்', 'தொடர்', 'முன்னேற்றம்', 'ஆசிரியர்']) expect(nav.getByRole('link', { name })).toBeInTheDocument();
    expect(nav.getByRole('link', { name: 'தொடர்' })).toHaveAttribute('href', `/cours/A1/${getOrderedLessons('A1')[0].id}`);
    expect(nav.getByRole('link', { name: 'முன்னேற்றம்' })).toHaveAttribute('href', '/connexion');
  });

  it('élève connecté : progrès → tableau de bord', () => {
    renderWithProviders(<BottomNav />, { auth: signedIn() });
    expect(screen.getByRole('link', { name: 'முன்னேற்றம்' })).toHaveAttribute('href', '/tableau-de-bord');
  });
});

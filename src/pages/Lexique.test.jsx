import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { launchVisitor, renderWithProviders, signedIn } from '../test/render';
import lexiqueA1 from '../data/lexique/a1.json';

vi.mock('../supabase', () => ({ default: {} }));
const { default: Lexique } = await import('./Lexique');

async function open(route, auth = signedIn()) {
  await act(async () => {
    renderWithProviders(<Lexique />, { auth, route, path: '/cours/:niveau/mots' });
  });
}

describe('சொல் களஞ்சியம் (page)', () => {
  it('A1 : nombre de mots, cartes avec image et sens tamoul, recherche', async () => {
    const user = userEvent.setup();
    await open('/cours/A1/mots');
    expect(await screen.findByRole('heading', { level: 1, name: /Lexique A1/ }, { timeout: 5000 })).toBeInTheDocument();
    expect(screen.getByText(String(lexiqueA1.words.length))).toBeInTheDocument();
    expect(document.querySelectorAll('.lexique-card').length).toBe(60); // affichage par pages de 60
    await user.type(screen.getByRole('searchbox'), 'மாம்பழம்');
    expect(screen.getByText('la mangue')).toBeInTheDocument();
    expect(screen.getByText('1 சொற்கள்')).toBeInTheDocument();
  });

  it('niveau inconnu : page introuvable', async () => {
    await open('/cours/C1/mots', launchVisitor);
    expect(await screen.findByText('இந்தப் பக்கம் கிடைக்கவில்லை.')).toBeInTheDocument();
  });
});

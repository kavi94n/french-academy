import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import MyWords from './MyWords';
import SpeakableText from '../components/SpeakableText';
import { addWord, getWords } from '../lib/word-notebook';
import { renderWithProviders } from '../test/render';

afterEach(() => window.localStorage.clear());

describe('carnet « என் சொற்கள் »', () => {
  it('vide : explication et lien vers les histoires', () => {
    renderWithProviders(<MyWords />, { route: '/mes-mots', path: '/mes-mots' });
    expect(screen.getByText('இன்னும் சொற்கள் இல்லை.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /கதைகளுக்குச்/ })).toHaveAttribute('href', '/histoires');
  });

  it('liste, retrait d’un mot et révision en cartes', () => {
    addWord({ fr: 'maison', ta: 'வீடு' });
    addWord({ fr: 'parler', ta: 'பேசு', kind: 'verb' });
    renderWithProviders(<MyWords />, { route: '/mes-mots', path: '/mes-mots' });
    expect(screen.getByText('📒 2 சொற்கள்')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '«maison» நீக்கு' }));
    expect(screen.getByText('📒 1 சொற்கள்')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /அட்டைகளாகப் பயிற்சி/ }));
    expect(screen.getByText('parler')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'பொருளைக் காட்டு' })).toBeInTheDocument();
  });

  it('depuis la fiche d’un mot touché : le verbe est gardé à l’infinitif, puis retiré', async () => {
    const user = userEvent.setup();
    render(<SpeakableText text="Nous parlons." />);
    await user.click(screen.getByRole('button', { name: /«parlons»/ }));
    const save = await screen.findByRole('button', { name: /என் சொற்களில் சேர்/ });
    await user.click(save);
    expect(getWords()[0]).toMatchObject({ fr: 'parler', ta: 'பேசு', kind: 'verb' });
    await waitFor(() => expect(screen.getByRole('button', { name: /என் சொற்களில் உள்ளது/ })).toHaveAttribute('aria-pressed', 'true'));
    await act(() => user.click(screen.getByRole('button', { name: /என் சொற்களில் உள்ளது/ })));
    expect(getWords()).toEqual([]);
  });
});

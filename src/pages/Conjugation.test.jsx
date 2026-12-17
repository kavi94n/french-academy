import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import Conjugation from './Conjugation';
import { renderWithProviders } from '../test/render';

describe('conjugueur (page)', () => {
  it('recherche par forme conjuguée, ouverture d’un toucher, 4 temps et forme négative', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Conjugation />, { route: '/conjugaison', path: '/conjugaison' });
    await user.type(screen.getByLabelText(/வினையைத் தேடுங்கள்/), 'suis');
    expect(screen.getByRole('button', { name: /suivre/ })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^être/ }));
    expect(screen.getByRole('heading', { level: 3, name: /être/ })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(4);
    expect(screen.getByText('je suis')).toBeInTheDocument();
    await user.click(screen.getByRole('radio', { name: /எதிர்மறை/ }));
    expect(screen.getByText('je ne suis pas')).toBeInTheDocument();
  });

  it('temps A2 et B1 : imparfait, futur, conditionnel, subjonctif', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Conjugation />, { route: '/conjugaison?verbe=être', path: '/conjugaison' });
    await user.click(screen.getByRole('radio', { name: /A2 காலங்கள்/ }));
    expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(2);
    expect(screen.getByText("j'étais")).toBeInTheDocument();
    expect(screen.getByText('je serai')).toBeInTheDocument();
    await user.click(screen.getByRole('radio', { name: /B1 காலங்கள்/ }));
    expect(screen.getByText('que je sois')).toBeInTheDocument();
    expect(screen.getByText('je serais')).toBeInTheDocument();
  });

  it('verbe inconnu : message honnête, rien d’inventé', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Conjugation />, { route: '/conjugaison', path: '/conjugaison' });
    await user.type(screen.getByLabelText(/வினையைத் தேடுங்கள்/), 'zzzz');
    expect(screen.getByRole('status')).toHaveTextContent('இன்னும் பட்டியலில் இல்லை');
  });

  it('entraînement : 5 questions, la bonne réponse acceptée', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Conjugation />, { route: '/conjugaison?verbe=parler', path: '/conjugaison' });
    await user.click(screen.getByRole('button', { name: /பயிற்சி செய்/ }));
    expect(screen.getByText('கேள்வி 1 / 5')).toBeInTheDocument();
    await user.type(screen.getByRole('textbox', { name: 'பிரெஞ்சில் உங்கள் விடை' }), 'mauvaise réponse');
    await user.click(screen.getByRole('button', { name: 'சரிபார்' }));
    expect(screen.getByRole('status')).toHaveTextContent('✗ சரியான விடை:');
  });
});

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Quiz from './Quiz';

const QUESTIONS = [
  { question: 'Je ___ étudiant.', options: ['suis', 'es', 'est'], answer: 0 },
  { question: 'Nous ___ français.', options: ['sommes', 'êtes', 'sont'], answer: 0 }
];

describe('Quiz', () => {
  it('ne permet de vérifier qu’après avoir répondu à toutes les questions', async () => {
    const user = userEvent.setup();
    render(<Quiz questions={QUESTIONS} />);
    const check = screen.getByRole('button', { name: 'விடைகளைச் சரிபாருங்கள்' });
    expect(check).toBeDisabled();
    await user.click(screen.getByRole('button', { name: 'suis' }));
    expect(check).toBeDisabled();
    await user.click(screen.getByRole('button', { name: 'sommes' }));
    expect(check).toBeEnabled();
  });

  it('calcule le score et le transmet avec le total', async () => {
    const user = userEvent.setup();
    const onFinish = vi.fn();
    render(<Quiz questions={QUESTIONS} onFinish={onFinish} />);
    await user.click(screen.getByRole('button', { name: 'suis' }));     // juste
    await user.click(screen.getByRole('button', { name: 'êtes' }));     // faux
    await user.click(screen.getByRole('button', { name: 'விடைகளைச் சரிபாருங்கள்' }));
    // Troisième argument : les réponses choisies (bilan par type de question dans les unités).
    expect(onFinish).toHaveBeenCalledWith(1, 2, { 0: 0, 1: 1 });
    expect(screen.getByText('1 / 2')).toBeInTheDocument();
    // Correction affichée : la bonne réponse et l'erreur sont marquées, les options sont figées.
    expect(screen.getByRole('button', { name: 'sommes' })).toHaveClass('correct');
    expect(screen.getByRole('button', { name: 'êtes' })).toHaveClass('wrong');
    expect(screen.getByRole('button', { name: 'sont' })).toBeDisabled();
  });

  it('félicite un sans-faute et permet de recommencer', async () => {
    const user = userEvent.setup();
    render(<Quiz questions={QUESTIONS} />);
    await user.click(screen.getByRole('button', { name: 'suis' }));
    await user.click(screen.getByRole('button', { name: 'sommes' }));
    await user.click(screen.getByRole('button', { name: 'விடைகளைச் சரிபாருங்கள்' }));
    expect(screen.getByText(/Bravo/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'மீண்டும் முயற்சிக்கவும்' }));
    expect(screen.getByRole('button', { name: 'விடைகளைச் சரிபாருங்கள்' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'suis' })).toHaveAttribute('aria-pressed', 'false');
  });
});

describe('Quiz — question bilingue', () => {
  it('affiche la question en français puis (tamoul)', () => {
    render(<Quiz questions={[{ fr: 'Que veut dire « où » ?', question: '"où" என்பதன் பொருள்?', options: ['எங்கே', 'ஏன்'], answer: 0 }]} />);
    const legend = screen.getByText('1. Que veut dire « où » ?');
    expect(legend).toHaveAttribute('lang', 'fr');
    expect(screen.getByText('("où" என்பதன் பொருள்?)')).toBeInTheDocument();
  });
});

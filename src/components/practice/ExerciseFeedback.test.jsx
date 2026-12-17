import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { outcomeOf } from '../../lib/exercise-outcome';
import { ExerciseFeedback, ExerciseProgress, PracticeDone } from './ExerciseFeedback';

afterEach(() => {
  document.getElementById('lesson-step-quiz')?.remove();
});

describe('retours d’exercice communs', () => {
  it('compteur « கேள்வி n / total » et barre de progression accessible', () => {
    render(<ExerciseProgress value={2} total={10}>consigne</ExerciseProgress>);
    expect(screen.getByText('கேள்வி 3 / 10')).toBeInTheDocument();
    const bar = screen.getByRole('progressbar', { name: 'பயிற்சி முன்னேற்றம்' });
    expect(bar).toHaveAttribute('aria-valuenow', '2');
    expect(bar).toHaveAttribute('aria-valuemax', '10');
  });

  it('message coloré annoncé (role status) avec la classe du résultat', () => {
    render(<ExerciseFeedback outcome="wrong">✗ தவறு</ExerciseFeedback>);
    const status = screen.getByRole('status');
    expect(status).toHaveClass('exercise-feedback', 'wrong');
    expect(status).toHaveTextContent('✗ தவறு');
  });

  it('associe chaque vérification à une couleur', () => {
    expect(outcomeOf('correct')).toBe('correct');
    expect(outcomeOf('accents')).toBe('almost');
    expect(outcomeOf('wrong')).toBe('wrong');
  });

  it('écran de fin : score, encouragement, recommencer ; pas d’étape suivante hors leçon', async () => {
    const onRestart = vi.fn();
    render(<PracticeDone score={5} total={5} onRestart={onRestart} />);
    expect(screen.getByRole('status')).toHaveTextContent('மதிப்பெண்: 5 / 5');
    expect(screen.getByText(/அருமை/)).toBeInTheDocument();
    await userEvent.setup().click(screen.getByRole('button', { name: 'புதிய சுற்று' }));
    expect(onRestart).toHaveBeenCalled();
    expect(screen.queryByRole('button', { name: /அடுத்த படி/ })).not.toBeInTheDocument();
  });

  it('écran de fin dans une leçon : bouton vers le quiz', async () => {
    const quiz = document.createElement('div');
    quiz.id = 'lesson-step-quiz';
    quiz.tabIndex = -1;
    document.body.appendChild(quiz);
    render(<PracticeDone score={1} total={5} onRestart={() => {}} />);
    expect(screen.getByText(/பரவாயில்லை/)).toBeInTheDocument();
    await userEvent.setup().click(screen.getByRole('button', { name: /அடுத்த படி: வினாடி வினா/ }));
    expect(document.activeElement).toBe(quiz);
  });
});

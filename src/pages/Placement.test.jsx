import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import Placement from './Placement';
import { PLACEMENT_QUESTIONS } from '../data/placement';
import { renderWithProviders } from '../test/render';

const answerOf = (level, index) => PLACEMENT_QUESTIONS[level][index].options[0];

async function answerLevel(user, level, correctCount) {
  for (let i = 0; i < 6; i += 1) {
    if (i < correctCount) {
      await user.click(screen.getByRole('button', { name: answerOf(level, i) }));
    } else {
      await user.click(screen.getByRole('button', { name: /தெரியவில்லை/ }));
    }
    await user.click(screen.getByRole('button', { name: i === 5 ? /முடிவைப் பார்/ : /அடுத்தது/ }));
  }
}

describe('test de positionnement (page)', () => {
  it('A1 réussi, A2 échoué → niveau conseillé A2, avec scores et lien', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Placement />, { route: '/test-niveau', path: '/test-niveau' });
    expect(screen.getByText(/அதிகாரப்பூர்வ DELF தேர்வு அல்ல/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /தொடங்கு/ }));
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('A1');
    await answerLevel(user, 'A1', 5);
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('A2');
    await answerLevel(user, 'A2', 2);
    expect(screen.getByRole('status')).toHaveTextContent('பரிந்துரைக்கப்படும் தொடக்க நிலை: A2');
    expect(screen.getByRole('link', { name: /A2 பாடங்களைத் திறக்கவும்/ })).toHaveAttribute('href', '/cours/A2');
  });

  it('une mauvaise réponse montre la bonne et l’explication tamoule', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Placement />, { route: '/test-niveau', path: '/test-niveau' });
    await user.click(screen.getByRole('button', { name: /தொடங்கு/ }));
    await user.click(screen.getByRole('button', { name: /தெரியவில்லை/ }));
    expect(screen.getByRole('status')).toHaveTextContent(`சரியான விடை: ${answerOf('A1', 0)}`);
    expect(screen.getByRole('status')).toHaveTextContent(PLACEMENT_QUESTIONS.A1[0].explain);
  });
});

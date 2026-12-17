import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { LessonStep, LessonStepBar } from './LessonSteps';

function Page() {
  return (
    <>
      <LessonStepBar />
      <LessonStep id="learn"><p>Explication</p></LessonStep>
      <LessonStep id="words"><p>Mots</p></LessonStep>
      <LessonStep id="practice"><p>Exercices</p></LessonStep>
      <LessonStep id="quiz"><p>Quiz</p></LessonStep>
    </>
  );
}

describe('leçon en 4 étapes', () => {
  it('barre des 4 étapes, numérotées, la première active', () => {
    render(<Page />);
    const bar = within(screen.getByRole('navigation', { name: 'பாடத்தின் படிகள்' }));
    const buttons = bar.getAllByRole('button');
    expect(buttons.map((button) => button.textContent.replace(/\s+/g, ' ').trim())).toEqual([
      '1📖 கற்போம்',
      '2🗣️ சொற்கள்',
      '3🎯 பயிற்சி',
      '4✍️ வினாடி வினா'
    ]);
    expect(buttons[0]).toHaveAttribute('aria-current', 'step');
  });

  it('chaque étape (sauf la dernière) finit par « étape suivante », qui fait défiler vers elle', async () => {
    const user = userEvent.setup();
    render(<Page />);
    const nextButtons = screen.getAllByRole('button', { name: /அடுத்த படி/ });
    expect(nextButtons).toHaveLength(3);
    const target = document.getElementById('lesson-step-words');
    target.scrollIntoView = vi.fn();
    await user.click(nextButtons[0]);
    expect(target.scrollIntoView).toHaveBeenCalled();
    expect(document.activeElement).toBe(target);
  });
});

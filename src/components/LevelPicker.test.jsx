import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import LevelPicker from './LevelPicker';
import { renderWithProviders } from '../test/render';

describe('LevelPicker', () => {
  it('affiche les quatre niveaux avec leur nombre de leçons (index léger)', () => {
    renderWithProviders(<LevelPicker progress={null} />);
    for (const count of [56, 53, 54, 46]) {
      expect(screen.getByText(`${count} பாடங்கள்`)).toBeInTheDocument();
    }
  });

  it('compte les leçons terminées par niveau', () => {
    const progress = { 'A1-1': { score: 3 }, 'A1-2': { score: 2 }, 'B2-5': { score: 1 } };
    renderWithProviders(<LevelPicker progress={progress} />);
    expect(screen.getByText('56 பாடங்கள் · 2 முடிந்தது')).toBeInTheDocument();
    expect(screen.getByText('46 பாடங்கள் · 1 முடிந்தது')).toBeInTheDocument();
    expect(screen.getByText('53 பாடங்கள் · 0 முடிந்தது')).toBeInTheDocument();
  });

  it('propose de commencer le niveau choisi', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LevelPicker progress={null} />, { path: '/', route: '/' });
    await user.click(screen.getByText('56 பாடங்கள்'));
    expect(screen.getByText('நீங்கள் தேர்ந்தெடுத்த நிலை: A1')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /A1 பாடநெறியைத் தொடங்குங்கள்/ }));
    expect(screen.getByText('autre page')).toBeInTheDocument(); // navigation vers /cours/A1
  });
});

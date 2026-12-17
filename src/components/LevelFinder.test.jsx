import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import LevelFinder from './LevelFinder';
import { renderWithProviders } from '../test/render';

describe('orientation de niveau (interface)', () => {
  it('fermée au départ, puis une touche par réponse jusqu’au niveau conseillé', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LevelFinder />);
    await user.click(screen.getByRole('button', { name: /என் நிலை தெரியவில்லை/ }));
    expect(screen.getByText('கேள்வி 1 / 3')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '✓ ஆம், முடியும்' }));
    expect(screen.getByText('கேள்வி 2 / 3')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '✗ இல்லை / தெரியவில்லை' }));
    expect(screen.getByRole('link', { name: /A2 பாடங்களைத் திறக்கவும்/ })).toHaveAttribute('href', '/cours/A2');
    expect(screen.getByText(/இது தேர்வு அல்ல/)).toBeInTheDocument();
  });

  it('« recommencer » revient à la première question', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LevelFinder />);
    await user.click(screen.getByRole('button', { name: /என் நிலை தெரியவில்லை/ }));
    await user.click(screen.getByRole('button', { name: '✗ இல்லை / தெரியவில்லை' }));
    expect(screen.getByRole('link', { name: /A1 பாடங்களைத் திறக்கவும்/ })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'மீண்டும் பதில் சொல்ல' }));
    expect(screen.getByText('கேள்வி 1 / 3')).toBeInTheDocument();
  });
});

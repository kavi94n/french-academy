import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import TextSizeControl from './TextSizeControl';
import { getTextSize, resetTextSizeCache } from '../lib/text-size';

beforeEach(() => {
  window.localStorage.clear();
  resetTextSizeCache();
});

describe('taille du texte', () => {
  it('agrandit puis réduit, bornée aux trois tailles, et retenue', async () => {
    const user = userEvent.setup();
    render(<TextSizeControl />);
    const smaller = screen.getByRole('button', { name: 'எழுத்தைச் சிறிதாக்கு' });
    const bigger = screen.getByRole('button', { name: 'எழுத்தைப் பெரிதாக்கு' });
    expect(smaller).toBeDisabled();
    expect(screen.getByText('சாதாரணம்')).toBeInTheDocument();
    await user.click(bigger);
    await user.click(bigger);
    expect(screen.getByText('மிகப் பெரியது')).toBeInTheDocument();
    expect(bigger).toBeDisabled();
    expect(window.localStorage.getItem('fa-text-size')).toBe('xlarge');
    resetTextSizeCache();
    expect(getTextSize()).toBe('xlarge'); // relu depuis le stockage
    await user.click(smaller);
    expect(screen.getByText('பெரியது')).toBeInTheDocument();
  });

  it('valeur stockée invalide -> taille normale', () => {
    window.localStorage.setItem('fa-text-size', 'énorme');
    expect(getTextSize()).toBe('normal');
  });
});

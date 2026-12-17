import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import EasyReadingToggle from './EasyReadingToggle';
import { getEasyReading, resetEasyReadingCache } from '../lib/easy-reading';
import { renderWithProviders } from '../test/render';

afterEach(() => {
  window.localStorage.clear();
  resetEasyReadingCache();
});

describe('interrupteur « எளிதாகப் படிக்க »', () => {
  it('s’active, se désactive et signale l’absence de voix tamoule', async () => {
    const user = userEvent.setup();
    renderWithProviders(<EasyReadingToggle />);
    const button = screen.getByRole('button', { name: /எளிதாகப் படிக்க/ });
    expect(button).toHaveAttribute('aria-pressed', 'false');
    await user.click(button);
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(getEasyReading()).toBe(true);
    expect(screen.getByRole('note')).toHaveTextContent('தமிழ்க் குரல் தேவை');
    await user.click(button);
    expect(getEasyReading()).toBe(false);
  });
});

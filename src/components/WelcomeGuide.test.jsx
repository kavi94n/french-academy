import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import WelcomeGuide from './WelcomeGuide';
import { renderWithProviders } from '../test/render';

beforeEach(() => window.localStorage.clear());

describe('carte de bienvenue', () => {
  it('3 étapes et un lien vers le guide complet', () => {
    renderWithProviders(<WelcomeGuide />);
    expect(screen.getByRole('heading', { name: /வரவேற்கிறோம்/ })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(screen.getByRole('link', { name: /முழு வழிகாட்டி/ })).toHaveAttribute('href', '/aide');
  });

  it('une fois fermée, elle ne revient pas', async () => {
    const user = userEvent.setup();
    const first = renderWithProviders(<WelcomeGuide />);
    await user.click(screen.getByRole('button', { name: /புரிந்தது/ }));
    expect(screen.queryByRole('heading', { name: /வரவேற்கிறோம்/ })).not.toBeInTheDocument();
    first.unmount();
    renderWithProviders(<WelcomeGuide />);
    expect(screen.queryByRole('heading', { name: /வரவேற்கிறோம்/ })).not.toBeInTheDocument();
  });

  it('la croix ferme aussi la carte', async () => {
    renderWithProviders(<WelcomeGuide />);
    await userEvent.setup().click(screen.getByRole('button', { name: 'வழிகாட்டியை மூடு' }));
    expect(screen.queryByRole('heading', { name: /வரவேற்கிறோம்/ })).not.toBeInTheDocument();
  });
});

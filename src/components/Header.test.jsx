import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import Header from './Header';
import { renderWithProviders, signedIn, signedOut } from '../test/render';

describe('en-tête', () => {
  it('menu mobile : le bouton ouvre puis referme la navigation (aria-expanded)', async () => {
    const user = userEvent.setup();
    const { container } = renderWithProviders(<Header />, { auth: signedOut });
    const toggle = screen.getByRole('button', { name: 'பட்டியலைத் திற' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveAttribute('aria-controls', 'main-navigation');
    await user.click(toggle);
    expect(screen.getByRole('button', { name: 'பட்டியலை மூடு' })).toHaveAttribute('aria-expanded', 'true');
    expect(container.querySelector('header')).toHaveClass('menu-open');
    await user.click(screen.getByRole('link', { name: 'பாடநெறிகள்' }));
    expect(container.querySelector('header')).not.toHaveClass('menu-open');
  });

  it('élève connecté : son nom mène au profil', () => {
    renderWithProviders(<Header />, { auth: signedIn() });
    expect(screen.getByRole('link', { name: /Élève/ })).toHaveAttribute('href', '/profil');
    expect(screen.getByRole('link', { name: 'என் முன்னேற்றம்' })).toBeInTheDocument();
  });

  it('visiteur : lien de connexion, pas de profil', () => {
    renderWithProviders(<Header />, { auth: signedOut });
    expect(screen.getByRole('link', { name: 'உள்நுழைய' })).toHaveAttribute('href', '/connexion');
    expect(screen.queryByRole('link', { name: /👤/ })).not.toBeInTheDocument();
  });
});

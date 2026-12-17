import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import Help from './Help';
import { renderWithProviders } from '../test/render';

describe('page d’aide', () => {
  it('sommaire, sections et questions fréquentes', () => {
    renderWithProviders(<Help />);
    expect(screen.getByRole('heading', { name: /எப்படிப் பயன்படுத்துவது/ })).toBeInTheDocument();
    const index = screen.getByRole('navigation', { name: 'வழிகாட்டியின் பகுதிகள்' });
    expect(index.querySelectorAll('a')).toHaveLength(7);
    expect(screen.getByText(/அதிகாரப்பூர்வ DELF தேர்வுகளா/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /முதல் பாடத்தைத் தொடங்குங்கள்/ })).toHaveAttribute('href', '/cours/A1/1');
  });

  it('réafficher la carte de bienvenue ramène à l’accueil', async () => {
    window.localStorage.setItem('fa-welcome-done', '1');
    renderWithProviders(<Help />, { route: '/aide', path: '/aide' });
    await userEvent.setup().click(screen.getByRole('button', { name: /வரவேற்பு வழிகாட்டியை மீண்டும் காட்டு/ }));
    expect(window.localStorage.getItem('fa-welcome-done')).toBeNull();
    expect(screen.getByText('autre page')).toBeInTheDocument();
  });
});

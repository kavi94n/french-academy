import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../test/render';
import Privacy from './Privacy';
import Terms from './Terms';

describe('pages légales', () => {
  it('confidentialité : données, sous-traitants, droits avec liens vers le profil', () => {
    renderWithProviders(<Privacy />);
    expect(screen.getByRole('heading', { name: 'தனியுரிமைக் கொள்கை' })).toBeInTheDocument();
    for (const processor of ['Supabase', 'Stripe', 'Anthropic']) expect(screen.getAllByText(new RegExp(processor)).length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: 'என் சுயவிவரம்' })).toHaveAttribute('href', '/profil');
  });

  it('informations de l’éditeur non renseignées : affichées « à compléter », jamais inventées', () => {
    renderWithProviders(<Terms />);
    expect(screen.getAllByText(/\[நிரப்பப்பட வேண்டும்\]/).length).toBeGreaterThan(0);
    expect(screen.getByText(/தானியங்கிக் கட்டணம் எதுவும் இல்லை/)).toBeInTheDocument();
  });
});

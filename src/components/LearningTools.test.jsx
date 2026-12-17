import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import LearningTools from './LearningTools';
import { LEARNING_TOOLS } from '../lib/learning-tools';
import { renderWithProviders, signedIn } from '../test/render';

describe('grille des outils d’apprentissage', () => {
  it('une carte cliquable par outil, avec titre tamoul, nom français et explication', () => {
    renderWithProviders(<LearningTools />, { auth: signedIn() });
    const list = screen.getByRole('list');
    expect(within(list).getAllByRole('link')).toHaveLength(LEARNING_TOOLS.length);
    const conjugation = screen.getByRole('link', { name: /வினை அட்டவணை/ });
    expect(conjugation).toHaveAttribute('href', '/conjugaison');
    expect(conjugation).toHaveTextContent('Conjugueur');
    expect(screen.getByRole('link', { name: /மீள்பார்வை/ })).toHaveAttribute('href', '/revision');
  });

  it('visiteur : la révision mène à la connexion ; un outil peut être retiré', () => {
    renderWithProviders(<LearningTools exclude={['help']} />);
    expect(screen.getByRole('link', { name: /மீள்பார்வை/ })).toHaveAttribute('href', '/connexion');
    expect(screen.queryByText('Aide')).not.toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(LEARNING_TOOLS.length - 1);
  });
});

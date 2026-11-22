import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { freeEntitlements, renderWithProviders, signedIn } from '../test/render';

// Aucun appel réseau ni à l'API payante : le module du tuteur est simulé.
const tutor = vi.hoisted(() => ({ enabled: true, askTutor: vi.fn() }));
vi.mock('../lib/tutor', () => ({
  get tutorEnabled() { return tutor.enabled; },
  askTutor: tutor.askTutor
}));
vi.mock('../supabase', () => ({ default: {} }));

const { default: Tutor } = await import('./Tutor');

beforeEach(() => {
  tutor.enabled = true;
  tutor.askTutor.mockReset();
});

async function sendMessage(text) {
  const user = userEvent.setup();
  await user.type(screen.getByRole('textbox'), text);
  await user.click(screen.getByRole('button', { name: 'அனுப்பு' }));
}

describe('tuteur IA', () => {
  it('désactivé (par défaut, tant que la fonction n’est pas déployée) : bandeau, saisie bloquée', () => {
    tutor.enabled = false;
    renderWithProviders(<Tutor />, { auth: signedIn(), route: '/tuteur' });
    expect(screen.getByText(/AI ஆசிரியர் விரைவில் தொடங்கும்/)).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toBeDisabled();
    expect(screen.getByRole('button', { name: 'அனுப்பு' })).toBeDisabled();
  });

  it('réponse française et note tamoule affichées, compteur relu', async () => {
    const refreshEntitlements = vi.fn();
    tutor.askTutor.mockResolvedValue({ french: 'Enchantée, Kavi !', tamil: 'உன்னைச் சந்தித்ததில் மகிழ்ச்சி!' });
    renderWithProviders(<Tutor />, { auth: signedIn({ refreshEntitlements }), route: '/tuteur?niveau=A2&sujet=Se%20présenter' });
    expect(screen.getByText('இன்று: 0 / 30')).toBeInTheDocument();
    await sendMessage('Je m’appelle Kavi');
    expect(await screen.findByText('Enchantée, Kavi !')).toBeInTheDocument();
    expect(screen.getByText(/உன்னைச் சந்தித்ததில் மகிழ்ச்சி/)).toBeInTheDocument();
    expect(tutor.askTutor).toHaveBeenCalledWith({
      messages: [{ role: 'user', content: 'Je m’appelle Kavi' }], level: 'A2', topic: 'Se présenter'
    });
    expect(refreshEntitlements).toHaveBeenCalled();
  });

  it('limite du jour atteinte (formule gratuite) : message tamoul et lien vers l’abonnement', async () => {
    tutor.askTutor.mockResolvedValue({ error: 'daily_limit' });
    renderWithProviders(<Tutor />, { auth: signedIn({ entitlements: freeEntitlements }), route: '/tuteur' });
    await sendMessage('Bonjour');
    expect(await screen.findByRole('alert')).toHaveTextContent('இன்றைய AI பயிற்சி வரம்பை');
    expect(screen.getByRole('link', { name: /பிரீமியத்தில்/ })).toHaveAttribute('href', '/abonnement');
  });

  it('erreur inconnue du serveur : message générique tamoul, jamais le code brut', async () => {
    tutor.askTutor.mockResolvedValue({ error: 'usage_check_failed' });
    renderWithProviders(<Tutor />, { auth: signedIn(), route: '/tuteur' });
    await sendMessage('Bonjour');
    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('AI ஆசிரியரைத் தொடர்புகொள்ள முடியவில்லை');
    expect(alert).not.toHaveTextContent('usage_check_failed');
  });
});

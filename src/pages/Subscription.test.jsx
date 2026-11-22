import { act, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { freeEntitlements, renderWithProviders, signedIn, signedOut } from '../test/render';

const PLANS = [
  { id: 'free', name_ta: 'இலவசம்', price_cents: 0, currency: 'eur', billing_interval: null, levels: ['A1'], tutor_daily_limit: 3 },
  { id: 'premium', name_ta: 'பிரீமியம்', price_cents: 499, currency: 'eur', billing_interval: 'month', levels: ['A1', 'A2', 'B1', 'B2'], tutor_daily_limit: 30 }
];
const sub = vi.hoisted(() => ({ fetchPlans: vi.fn(), startCheckout: vi.fn(), openBillingPortal: vi.fn() }));
vi.mock('../lib/subscription', async (importOriginal) => ({ ...(await importOriginal()), ...sub }));
vi.mock('../supabase', () => ({ default: {} }));

const { default: Subscription } = await import('./Subscription');

async function page(auth, route = '/abonnement') {
  await act(async () => {
    renderWithProviders(<Subscription />, { auth, route });
  });
}

beforeEach(() => {
  sub.fetchPlans.mockReset().mockResolvedValue({ plans: PLANS, error: null });
  sub.startCheckout.mockReset();
});

describe('page abonnement', () => {
  it('visiteur : formules, prix, offre « premier mois gratuit » vers l’inscription', async () => {
    await page(signedOut);
    expect(screen.getByRole('heading', { name: 'பிரீமியம்' })).toBeInTheDocument();
    expect(screen.getByText(/4,99\s€ \/ மாதம்/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /முதல் மாதம் இலவசம்/ })).toHaveAttribute('href', '/inscription');
    expect(screen.queryByText('என் சந்தா')).not.toBeInTheDocument();
  });

  it('élève en essai : date de fin, compteur du tuteur, aucun débit automatique annoncé', async () => {
    await page(signedIn());
    expect(screen.getByText(/இலவச முதல் மாதம்:/)).toHaveTextContent('10 நாட்கள்');
    expect(screen.getByText(/தானாகக் கட்டணம் எதுவும் வசூலிக்கப்படாது/)).toBeInTheDocument();
    expect(screen.getByText('இன்று AI ஆசிரியர்: 0 / 30 செய்திகள்')).toBeInTheDocument();
  });

  it('paiement désactivé par défaut : bouton inactif, aucun appel à Stripe', async () => {
    await page(signedIn({ entitlements: freeEntitlements }));
    const button = screen.getByRole('button', { name: 'பிரீமியம் எடுக்க' });
    expect(button).toBeDisabled();
    expect(screen.getByText('இணையக் கட்டணம் விரைவில் தொடங்கும்.')).toBeInTheDocument();
    expect(sub.startCheckout).not.toHaveBeenCalled();
    expect(screen.getByText('✓ உங்கள் தற்போதைய திட்டம்')).toBeInTheDocument(); // formule gratuite
  });

  it('retour de Stripe annulé : message rassurant', async () => {
    await page(signedIn(), '/abonnement?paiement=annule');
    expect(screen.getByText(/எந்தத் தொகையும் வசூலிக்கப்படவில்லை/)).toBeInTheDocument();
  });

  it('retour de Stripe réussi : les droits sont relus', async () => {
    const refreshEntitlements = vi.fn();
    await page(signedIn({ refreshEntitlements }), '/abonnement?paiement=ok');
    expect(refreshEntitlements).toHaveBeenCalled();
  });
});

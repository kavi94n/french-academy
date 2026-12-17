import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { freeEntitlements, renderWithProviders, signedIn, signedOut, trialEntitlements } from '../test/render';

vi.mock('../supabase', () => ({ default: {} }));
const { default: SubscriptionBanner } = await import('./SubscriptionBanner');

const inDays = (days) => new Date(Date.now() + days * 86_400_000).toISOString();

describe('bandeau de la période gratuite de lancement', () => {
  it('fin proche : la date de fin est affichée, avec l’année', () => {
    const ends = inDays(30);
    renderWithProviders(<SubscriptionBanner />, { auth: { ...signedOut, launchOffer: { active: true, starts_at: inDays(-1), ends_at: ends } } });
    expect(screen.getByRole('status')).toHaveTextContent(String(new Date(ends).getFullYear()));
    expect(screen.getByRole('status')).toHaveTextContent('வரை');
  });

  it('ouverture « jusqu’à nouvel ordre » (fin lointaine) : aucune date trompeuse', () => {
    renderWithProviders(<SubscriptionBanner />, { auth: { ...signedOut, launchOffer: { active: true, starts_at: inDays(-1), ends_at: '2099-12-31T23:59:59Z' } } });
    expect(screen.getByRole('status')).toHaveTextContent('இப்போது எல்லா நிலைகளும் எல்லாப் பாடங்களும் இலவசம்');
    expect(screen.getByRole('status')).not.toHaveTextContent('2099');
  });
});

describe('bandeau d’abonnement de l’élève', () => {
  it('essai de 24 h : heures restantes', () => {
    const ends = new Date(Date.now() + 5 * 3_600_000 - 60_000).toISOString();
    renderWithProviders(<SubscriptionBanner />, { auth: signedIn({ entitlements: { ...trialEntitlements, plan_id: 'trial', trial_ends_at: ends } }) });
    expect(screen.getByRole('status')).toHaveTextContent('இலவசச் சோதனை: இன்னும் 5 மணிநேரம்');
  });

  it('essai terminé sans paiement : invitation à choisir une formule', () => {
    renderWithProviders(<SubscriptionBanner />, { auth: signedIn({ entitlements: freeEntitlements }) });
    expect(screen.getByRole('status')).toHaveTextContent('இலவசச் சோதனை முடிந்துவிட்டது');
    expect(screen.getByRole('link', { name: 'திட்டங்களைப் பாருங்கள்' })).toHaveAttribute('href', '/abonnement');
  });
});

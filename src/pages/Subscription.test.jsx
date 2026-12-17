import { act, fireEvent, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { freeEntitlements, renderWithProviders, signedIn, signedOut, trialEntitlements } from '../test/render';

// Formules actives (« free » et « trial » sont inactives et ne sont pas renvoyées par fetchPlans).
const ALL = ['A1', 'A2', 'B1', 'B2'];
const PLANS = [
  { id: 'cours', name_ta: 'பாடங்கள்', price_cents: 999, currency: 'eur', billing_interval: 'month', levels: ALL, tutor_daily_limit: 0, tutor_weekly_minutes: 0 },
  { id: 'standard', name_ta: 'ஸ்டாண்டர்ட்', price_cents: 2498, currency: 'eur', billing_interval: 'month', levels: ALL, tutor_daily_limit: 10, tutor_weekly_minutes: 70 },
  { id: 'premium', name_ta: 'பிரீமியம்', price_cents: 3998, currency: 'eur', billing_interval: 'month', levels: ALL, tutor_daily_limit: 20, tutor_weekly_minutes: 140 }
];
const sub = vi.hoisted(() => ({ fetchPlans: vi.fn(), startCheckout: vi.fn(), openBillingPortal: vi.fn(), enabled: false }));
vi.mock('../lib/subscription', async (importOriginal) => ({
  ...(await importOriginal()),
  fetchPlans: sub.fetchPlans,
  startCheckout: sub.startCheckout,
  openBillingPortal: sub.openBillingPortal,
  get paymentsEnabled() { return sub.enabled; }
}));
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
  sub.openBillingPortal.mockReset().mockResolvedValue({ error: 'portal_failed' });
  sub.enabled = false;
});

describe('page abonnement', () => {
  it('visiteur : trois formules, prix détaillés cours + IA, offre « 24 h gratuites » vers l’inscription', async () => {
    await page(signedOut);
    for (const name of ['பாடங்கள்', 'ஸ்டாண்டர்ட்', 'பிரீமியம்']) {
      expect(screen.getByRole('heading', { name })).toBeInTheDocument();
    }
    expect(screen.getByText(/^9,99\s€ \/ மாதம்$/)).toBeInTheDocument();
    expect(screen.getByText(/^24,98\s€ \/ மாதம்$/)).toBeInTheDocument();
    expect(screen.getByText(/^39,98\s€ \/ மாதம்$/)).toBeInTheDocument();
    expect(screen.getByText(/பாடங்கள் 9,99\s€ \+ AI ஆசிரியர் 14,99\s€/)).toBeInTheDocument();
    expect(screen.getByText(/பாடங்கள் 9,99\s€ \+ AI ஆசிரியர் 29,99\s€/)).toBeInTheDocument();
    expect(screen.getByText(/வாரத்துக்கு 70 நிமிடங்கள்/)).toBeInTheDocument();
    expect(screen.getByText(/வாரத்துக்கு 140 நிமிடங்கள்/)).toBeInTheDocument();
    expect(screen.getByText('AI ஆசிரியர் இல்லை (பாடங்கள் மட்டும்)')).toBeInTheDocument();
    const links = screen.getAllByRole('link', { name: /24 மணிநேரம் இலவசம்/ });
    expect(links).toHaveLength(3);
    expect(links[0]).toHaveAttribute('href', '/inscription');
    expect(screen.queryByText('என் சந்தா')).not.toBeInTheDocument();
  });

  it('élève en essai : date de fin, compteur du tuteur, aucun débit automatique annoncé', async () => {
    await page(signedIn());
    expect(screen.getByText(/இலவசச் சோதனை:/)).toHaveTextContent('10 நாட்கள்');
    expect(screen.getByText(/தானாகக் கட்டணம் எதுவும் வசூலிக்கப்படாது/)).toBeInTheDocument();
    expect(screen.getByText('இன்று AI ஆசிரியர்: 0 / 30 செய்திகள்')).toBeInTheDocument();
  });

  it('essai de 24 h : heures restantes et 5 messages au tuteur', async () => {
    const trial = { ...trialEntitlements, plan_id: 'trial', trial_ends_at: new Date(Date.now() + 20 * 3_600_000 - 60_000).toISOString(), tutor_daily_limit: 5 };
    await page(signedIn({ entitlements: trial }));
    expect(screen.getByText(/இலவசச் சோதனை:/)).toHaveTextContent('20 மணிநேரம்');
    expect(screen.getByText('இன்று AI ஆசிரியர்: 0 / 5 செய்திகள்')).toBeInTheDocument();
  });

  it('essai terminé sans paiement : accès fermé annoncé ; paiement désactivé par défaut, aucun appel à Stripe', async () => {
    await page(signedIn({ entitlements: freeEntitlements }));
    expect(screen.getByText(/இலவசச் சோதனை முடிந்துவிட்டது/)).toBeInTheDocument();
    expect(screen.getByText('இந்தத் திட்டத்தில் AI ஆசிரியர் இல்லை.')).toBeInTheDocument();
    const button = screen.getByRole('button', { name: 'பிரீமியம் எடுக்க' });
    expect(button).toBeDisabled();
    expect(screen.getAllByText('இணையக் கட்டணம் விரைவில் தொடங்கும்.')).toHaveLength(3);
    expect(sub.startCheckout).not.toHaveBeenCalled();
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

  describe('un seul abonnement par élève', () => {
    const subscribed = { ...trialEntitlements, plan_id: 'standard', plan_name_ta: 'ஸ்டாண்டர்ட்', status: 'active', is_trial: false, trial_ends_at: null };
    const PORTAL = 'திட்டத்தை மாற்று / ரத்து செய்';
    const click = (name) => act(async () => { fireEvent.click(screen.getByRole('button', { name })); });
    beforeEach(() => { sub.enabled = true; });

    it.each(['active', 'past_due'])('élève abonné (%s) : aucun bouton d’achat, message et bouton vers le portail', async (status) => {
      await page(signedIn({ entitlements: { ...subscribed, status } }));
      expect(screen.queryByRole('button', { name: /எடுக்க/ })).not.toBeInTheDocument();
      expect(screen.getByText(/மீண்டும் பணம் செலுத்த வேண்டாம்/)).toBeInTheDocument();
      await click(PORTAL);
      expect(sub.openBillingPortal).toHaveBeenCalledTimes(1);
      expect(sub.startCheckout).not.toHaveBeenCalled();
    });

    it('droits en cours de lecture : pas encore de bouton d’achat', async () => {
      await page(signedIn({ entitlements: null, entitlementsLoading: true }));
      expect(screen.queryByRole('button', { name: /எடுக்க/ })).not.toBeInTheDocument();
    });

    it('409 (webhook en retard) : message clair, droits relus, boutons d’achat remplacés par le portail', async () => {
      sub.startCheckout.mockResolvedValue({ error: 'subscription_exists' });
      const refreshEntitlements = vi.fn();
      await page(signedIn({ entitlements: freeEntitlements, refreshEntitlements }));
      await click('பிரீமியம் எடுக்க');
      expect(screen.getByRole('alert')).toHaveTextContent(/ஏற்கனவே ஒரு சந்தா உள்ளது/);
      expect(refreshEntitlements).toHaveBeenCalled();
      expect(screen.queryByRole('button', { name: /எடுக்க/ })).not.toBeInTheDocument();
      await click(PORTAL);
      expect(sub.openBillingPortal).toHaveBeenCalledTimes(1);
    });

    it.each([
      ['checkout_in_progress', /வேறொரு பக்கத்தில்/],
      ['subscription_check_failed', /எந்தத் தொகையும் வசூலிக்கப்படவில்லை/]
    ])('%s : message en tamoul, l’élève peut réessayer', async (error, text) => {
      sub.startCheckout.mockResolvedValue({ error });
      await page(signedIn({ entitlements: freeEntitlements }));
      await click('பிரீமியம் எடுக்க');
      expect(screen.getByRole('alert')).toHaveTextContent(text);
      expect(screen.getByRole('button', { name: 'பிரீமியம் எடுக்க' })).toBeEnabled();
    });

    it('double clic : une seule demande de paiement', async () => {
      sub.startCheckout.mockReturnValue(new Promise(() => {}));
      await page(signedIn({ entitlements: freeEntitlements }));
      const button = screen.getByRole('button', { name: 'பிரீமியம் எடுக்க' });
      await act(async () => { button.click(); button.click(); });
      expect(sub.startCheckout).toHaveBeenCalledTimes(1);
    });
  });
});

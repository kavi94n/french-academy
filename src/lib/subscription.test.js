import { describe, expect, it, vi } from 'vitest';

const supabase = vi.hoisted(() => ({ rpc: vi.fn(), functions: { invoke: vi.fn() } }));
vi.mock('../supabase', () => ({ default: supabase }));

const { canAccessLevel, daysLeft, fetchEntitlements, formatAmount, formatPrice, paymentsEnabled, startCheckout, trialTimeLeft } = await import('./subscription');

describe('subscription', () => {
  it('visiteur ou droits absents : aucun niveau (essai de 24 h à l’inscription, puis accès payant)', () => {
    expect(canAccessLevel(null, 'A1')).toBe(false);
    expect(canAccessLevel(null, 'A2')).toBe(false);
    expect(canAccessLevel({ levels: [] }, 'A1')).toBe(false);
    expect(canAccessLevel({ levels: ['A1', 'A2', 'B1', 'B2'] }, 'B2')).toBe(true);
  });

  it('jours restants arrondis au supérieur, 0 une fois passé', () => {
    const now = Date.parse('2026-11-22T12:00:00Z');
    expect(daysLeft('2026-11-23T11:00:00Z', now)).toBe(1);
    expect(daysLeft('2026-12-22T12:00:00Z', now)).toBe(30);
    expect(daysLeft('2026-11-22T11:59:59Z', now)).toBe(0);
    expect(daysLeft(null, now)).toBe(0);
  });

  it('temps d’essai restant : en heures jusqu’à 48 h, sinon en jours, vide une fois fini', () => {
    const now = Date.parse('2026-11-22T12:00:00Z');
    expect(trialTimeLeft('2026-11-23T12:00:00Z', now)).toBe('24 மணிநேரம்');
    expect(trialTimeLeft('2026-11-22T12:20:00Z', now)).toBe('1 மணிநேரம்');
    expect(trialTimeLeft('2026-12-02T12:00:00Z', now)).toBe('10 நாட்கள்');
    expect(trialTimeLeft('2026-11-22T11:00:00Z', now)).toBe('');
    expect(trialTimeLeft(null, now)).toBe('');
  });

  it('prix affiché en euros, par mois', () => {
    expect(formatAmount(1499)).toMatch(/^14,99\s€$/);
    expect(formatPrice({ price_cents: 499, currency: 'eur', billing_interval: 'month' })).toMatch(/^4,99\s€ \/ மாதம்$/);
    expect(formatPrice({ price_cents: 0, currency: 'eur' })).toBe('இலவசம்');
  });

  it('lit la première ligne de my_entitlements()', async () => {
    supabase.rpc.mockResolvedValue({ data: [{ plan_id: 'premium' }], error: null });
    expect(await fetchEntitlements()).toEqual({ entitlements: { plan_id: 'premium' }, error: null });
    expect(supabase.rpc).toHaveBeenCalledWith('my_entitlements');
  });

  it('paiement désactivé par défaut : aucun appel aux fonctions Stripe', async () => {
    expect(paymentsEnabled).toBe(false);
    expect(await startCheckout('premium')).toEqual({ error: 'payments_disabled' });
    expect(supabase.functions.invoke).not.toHaveBeenCalled();
  });
});

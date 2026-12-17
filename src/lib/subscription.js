import supabase from '../supabase';

// Accès par défaut d'un visiteur, ou après l'essai sans paiement : formule gratuite VIDE
// (aucun niveau, pas de tuteur). Mêmes valeurs que la ligne « free » de public.plans,
// migration 20261202000000_formules_lancement.sql : essai de 24 h, puis accès payant uniquement.
export const FREE_ACCESS = Object.freeze({
  plan_id: 'free',
  status: 'expired',
  is_trial: false,
  trial_ends_at: null,
  current_period_end: null,
  cancel_at_period_end: false,
  levels: [],
  tutor_daily_limit: 0,
  tutor_used_today: 0
});

// Le paiement ne s'active que si la variable est explicitement « true » (et que les fonctions
// stripe-* sont déployées avec leurs clés). Par défaut : désactivé.
export const paymentsEnabled = import.meta.env.VITE_PAYMENTS_ENABLED === 'true';

export async function fetchEntitlements() {
  const { data, error } = await supabase.rpc('my_entitlements');
  if (error) return { entitlements: null, error };
  const row = Array.isArray(data) ? data[0] : data;
  return { entitlements: row ?? null, error: null };
}

// Période de lancement gratuite (migration 20261128000000_launch_offer.sql) : { active, starts_at, ends_at }.
// Lisible par les visiteurs. En cas d'erreur, l'offre est considérée inactive.
export async function fetchLaunchOffer() {
  const { data, error } = await supabase.rpc('launch_offer');
  if (error) return { active: false, starts_at: null, ends_at: null };
  const row = Array.isArray(data) ? data[0] : data;
  return { active: Boolean(row?.active), starts_at: row?.starts_at ?? null, ends_at: row?.ends_at ?? null };
}

export async function fetchPlans() {
  const { data, error } = await supabase
    .from('plans')
    .select('id, name_ta, price_cents, currency, billing_interval, levels, tutor_daily_limit, tutor_weekly_minutes')
    .order('sort_order');
  return { plans: data ?? [], error };
}

// `entitlements` absent (visiteur) -> accès gratuit.
export function canAccessLevel(entitlements, level) {
  return (entitlements ?? FREE_ACCESS).levels.includes(level);
}

// Jours restants (arrondis au supérieur) jusqu'à `date`, 0 si passée.
export function daysLeft(date, now = Date.now()) {
  if (!date) return 0;
  const ms = new Date(date).getTime() - now;
  return ms > 0 ? Math.ceil(ms / 86_400_000) : 0;
}

// Temps d'essai restant, en tamoul : en heures jusqu'à 48 h (essai de 24 h), sinon en jours
// (essais plus longs ouverts avant le passage à l'essai de 24 h). Chaîne vide si l'essai est fini.
export function trialTimeLeft(date, now = Date.now()) {
  if (!date) return '';
  const ms = new Date(date).getTime() - now;
  if (ms <= 0) return '';
  const hours = Math.ceil(ms / 3_600_000);
  return hours <= 48 ? `${hours} மணிநேரம்` : `${daysLeft(date, now)} நாட்கள்`;
}

export function formatAmount(cents, currency = 'eur') {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: currency.toUpperCase() }).format(cents / 100);
}

export function formatPrice(plan) {
  if (!plan.price_cents) return 'இலவசம்';
  const amount = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: plan.currency.toUpperCase() })
    .format(plan.price_cents / 100);
  const per = plan.billing_interval === 'year' ? ' / ஆண்டு' : plan.billing_interval === 'month' ? ' / மாதம்' : '';
  return amount + per;
}

// Codes d'erreur des fonctions stripe-* qui ont leur propre message dans la page abonnement.
const KNOWN_ERRORS = ['subscription_exists', 'checkout_in_progress', 'subscription_check_failed', 'no_customer'];

// supabase-js met la réponse HTTP d'une fonction en erreur dans error.context.
async function errorCode(error, fallback) {
  try {
    const body = await error.context.json();
    return KNOWN_ERRORS.includes(body?.error) ? body.error : fallback;
  } catch {
    return fallback;
  }
}

// Démarre un paiement Stripe Checkout (fonction Edge stripe-checkout). Renvoie { url } ou { error } ;
// error = 'subscription_exists' (409) si l'élève a déjà un abonnement non terminé.
export async function startCheckout(planId) {
  if (!paymentsEnabled) return { error: 'payments_disabled' };
  const { data, error } = await supabase.functions.invoke('stripe-checkout', { body: { plan_id: planId } });
  if (error || !data?.url) return { error: await errorCode(error, 'checkout_failed') };
  return { url: data.url };
}

// Portail client Stripe (changer de formule, résilier, changer de carte). Renvoie { url } ou { error }.
export async function openBillingPortal() {
  if (!paymentsEnabled) return { error: 'payments_disabled' };
  const { data, error } = await supabase.functions.invoke('stripe-portal', { body: {} });
  if (error || !data?.url) return { error: await errorCode(error, 'portal_failed') };
  return { url: data.url };
}

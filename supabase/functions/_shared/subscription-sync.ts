// Quelle ligne écrire dans public.subscriptions quand un élève a un ou plusieurs abonnements Stripe ?
// La réponse dépend seulement de l'état ACTUEL de tous ses abonnements, jamais de l'ordre des événements.
// Module pur, utilisé par stripe-webhook, testé par scripts/test-stripe.mjs.

import { isEnding, isPaid, type SubscriptionRow, subscriptionRow } from "./stripe.ts";
import type { StripeObject } from "./stripe-api.ts";

export type Plan = { id: string; stripe_price_id: string | null; price_cents: number };
export type Decision = { row: SubscriptionRow | null; alerts: string[] };

export function decideSubscription(input: {
  userId: string;
  subscriptions: StripeObject[]; // sans doublon
  stored: { stripe_subscription_id: string | null } | null;
  plans: Plan[];
}): Decision {
  const { userId, stored, plans } = input;
  const alerts: string[] = [];
  const priceToPlan = Object.fromEntries(plans.filter((p) => p.stripe_price_id).map((p) => [p.stripe_price_id, p.id]));
  const priceOf = (planId: string) => plans.find((p) => p.id === planId)?.price_cents ?? 0;

  const mine = input.subscriptions.filter((s) => (s.metadata as { user_id?: string } | undefined)?.user_id === userId);
  const paid = mine.filter((s) => isPaid(s.status));
  if (paid.length > 1) {
    alerts.push(`ALERTE double abonnement : élève ${userId}, abonnements ${paid.map((s) => `${s.id} (${s.status})`).join(", ")}. Aucune annulation automatique.`);
  }

  const rows = mine.map((sub) => ({ sub, row: subscriptionRow(sub, priceToPlan) }));
  for (const { sub, row } of rows) {
    if (!row && isPaid(sub.status)) {
      // deno-lint-ignore no-explicit-any
      alerts.push(`ALERTE prix inconnu : abonnement ${sub.id}, prix ${(sub as any).items?.data?.[0]?.price?.id}, absent de la table plans.`);
    }
  }
  const known = rows.filter((r): r is { sub: StripeObject; row: SubscriptionRow } => r.row !== null);
  const newestFirst = (a: StripeObject, b: StripeObject) => Number(b.created) - Number(a.created) || (a.id < b.id ? 1 : -1);

  // Payé à jour avant « en retard de paiement », puis la formule la plus complète, puis la plus récente.
  const best = known.filter((r) => isPaid(r.sub.status)).sort((a, b) =>
    Number(a.sub.status === "past_due") - Number(b.sub.status === "past_due") ||
    priceOf(b.row.plan_id) - priceOf(a.row.plan_id) ||
    newestFirst(a.sub, b.sub)
  )[0];
  if (best) {
    // « Se termine » seulement si TOUS se terminent : sinon delete_my_account() accepterait de supprimer
    // un compte dont l'autre abonnement continue d'être facturé.
    const ending = paid.every(isEnding);
    return { row: { ...best.row, cancel_at_period_end: ending }, alerts };
  }
  if (paid.length) return { row: null, alerts }; // payé, mais formule inconnue : ne rien retirer à l'élève

  // Rien de payé : on enregistre la fin. Un achat jamais abouti ne coupe ni l'essai ni un accès offert.
  if (stored && !stored.stripe_subscription_id) return { row: null, alerts };
  const last = known.sort((a, b) => newestFirst(a.sub, b.sub))[0];
  return { row: last?.row ?? null, alerts };
}

// Un compte ne peut être supprimé que si Stripe ne peut plus facturer l'élève.
// Utilisé par delete-account, testé par scripts/test-delete-account.mjs.
//
// Même logique que checkout.ts : fermer les pages de paiement ouvertes, PUIS relire tous les abonnements
// chez Stripe (le webhook peut être en retard). Une panne n'est jamais confondue avec « rien trouvé » :
// elle lève une erreur, et l'appelant ne supprime rien.

import { closeSessions, openSessions, ownerOf, type StoredSubscription, subscriptionsOf } from "./checkout.ts";
import { isBillable } from "./stripe.ts";
import type { Stripe, StripeObject } from "./stripe-api.ts";

export type BillingState = {
  billable: string[]; // abonnements que Stripe peut encore facturer
  customer: string | null; // client Stripe de l'élève, pour ouvrir le portail
};

export async function readBilling(
  stripe: Stripe,
  stored: Pick<StoredSubscription, "stripe_customer_id" | "stripe_subscription_id"> | null,
  user: { id: string; email: string | null },
): Promise<BillingState> {
  const own = stored?.stripe_customer_id ?? null;
  // Un achat ancien a pu créer un autre client avec la même adresse. Ce client peut aussi appartenir à un
  // autre compte : on n'y regarde que ce qui porte l'identifiant de CET élève.
  const sameEmail = user.email ? await stripe.list("customers", { email: user.email }) : [];
  const customers = [...new Set([...(own ? [own] : []), ...sameEmail.map((c) => c.id)])];
  const isMine = (item: StripeObject, customer: string) =>
    customer === own ? (ownerOf(item) ?? user.id) === user.id : ownerOf(item) === user.id;

  for (const customer of customers) {
    const sessions = (await openSessions(stripe, customer)).filter((s) => isMine(s, customer));
    if (!await closeSessions(stripe, customer, sessions)) throw new Error("page de paiement impossible à fermer");
  }

  const found = new Map<string, { sub: StripeObject; customer: string }>();
  for (const customer of customers) {
    for (const sub of await subscriptionsOf(stripe, customer)) {
      if (isMine(sub, customer)) found.set(sub.id, { sub, customer });
    }
  }
  const storedId = stored?.stripe_subscription_id;
  if (storedId && !found.has(storedId)) {
    const sub = await stripe.get(`subscriptions/${encodeURIComponent(storedId)}`);
    found.set(storedId, { sub, customer: String(sub.customer ?? own ?? "") });
  }

  const billable = [...found.values()].filter(({ sub }) => isBillable(sub));
  return { billable: billable.map(({ sub }) => sub.id), customer: own ?? (billable[0]?.customer || null) };
}

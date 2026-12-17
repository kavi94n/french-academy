// Ouverture d'un paiement Stripe : un élève ne peut jamais avoir deux abonnements.
// Utilisé par stripe-checkout (et en partie par delete-account), testé par scripts/test-stripe.mjs.
//
// Ordre important :
//   1. un seul client Stripe par élève, enregistré dans la base AVANT le paiement ;
//   2. fermeture des pages de paiement encore ouvertes (autre onglet, double clic) ;
//   3. recherche d'un abonnement non terminé, dans la base ET chez Stripe (le webhook peut être en retard) ;
//   4. création de la page, puis nouvelle vérification : si deux demandes simultanées ont chacune créé la
//      leur, une seule reste ouverte.
// Au moindre doute (Stripe ou base indisponible), le paiement est refusé.

import { checkoutParams, isOngoing } from "./stripe.ts";
import { type Stripe, StripeError, type StripeObject } from "./stripe-api.ts";

export type StoredSubscription = {
  status: string;
  current_period_end: string | null;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
};

// Accès à public.subscriptions ; chaque méthode lève une erreur si la base ne répond pas.
export type SubscriptionStore = {
  read: () => Promise<StoredSubscription | null>;
  // Enregistre le client si aucun ne l'est encore ; renvoie celui qui est enregistré à la fin.
  claimCustomer: (customerId: string) => Promise<string>;
};

export type CheckoutResult = { status: number; body: { url: unknown } | { error: string } };

const EXISTS: CheckoutResult = { status: 409, body: { error: "subscription_exists" } };
const IN_PROGRESS: CheckoutResult = { status: 409, body: { error: "checkout_in_progress" } };
const CHECK_FAILED: CheckoutResult = { status: 503, body: { error: "subscription_check_failed" } };

export const ownerOf = (sub: StripeObject) => (sub.metadata as { user_id?: string } | undefined)?.user_id;
export const subscriptionsOf = (stripe: Stripe, customer: string) => stripe.list("subscriptions", { customer, status: "all" });
export const openSessions = (stripe: Stripe, customer: string) => stripe.list("checkout/sessions", { customer, status: "open" });

// Abonnement non terminé de l'élève (sans metadata.user_id, il appartient au client Stripe, donc à lui).
const hasOngoing = (subscriptions: StripeObject[], userId: string) =>
  subscriptions.some((s) => (ownerOf(s) ?? userId) === userId && isOngoing(s.status));

// true si aucune de ces pages ne peut plus être payée. Une fermeture refusée peut vouloir dire que la page
// vient d'être fermée par une autre demande, ou payée : on relit la liste (et l'appelant relit ensuite les
// abonnements, ce qui détecte le paiement).
export async function closeSessions(stripe: Stripe, customer: string, sessions: StripeObject[]): Promise<boolean> {
  const results = await Promise.allSettled(sessions.map((s) => stripe.post(`checkout/sessions/${s.id}/expire`)));
  if (results.every((r) => r.status === "fulfilled")) return true;
  const stillOpen = new Set((await openSessions(stripe, customer)).map((s) => s.id));
  return !sessions.some((s) => stillOpen.has(s.id));
}

// Clé d'idempotence sans adresse en clair (Stripe la garde dans ses journaux).
async function customerKey(user: { id: string; email: string | null }): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${user.id}|${user.email ?? ""}`));
  return "fa-customer-" + [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function openCheckout(input: {
  stripe: Stripe;
  store: SubscriptionStore;
  user: { id: string; email: string | null };
  priceId: string;
  siteUrl: string;
}): Promise<CheckoutResult> {
  const { stripe, store, user, priceId, siteUrl } = input;
  let customer: string;
  try {
    const stored = await store.read();

    // Achats faits avant cette protection : le client Stripe peut être inconnu de la base. On le
    // retrouve par l'adresse, et on ne retient que les abonnements de CET élève (metadata.user_id).
    const sameEmail = user.email ? await stripe.list("customers", { email: user.email }) : [];
    for (const other of sameEmail) {
      if (other.id === stored?.stripe_customer_id) continue;
      const found = (await subscriptionsOf(stripe, other.id)).some((s) => ownerOf(s) === user.id && isOngoing(s.status));
      if (found) {
        if (!stored?.stripe_customer_id) await store.claimCustomer(other.id); // le portail pourra s'ouvrir
        return EXISTS;
      }
    }

    customer = stored?.stripe_customer_id ?? "";
    if (!customer) {
      const params = new URLSearchParams({ "metadata[user_id]": user.id });
      if (user.email) params.set("email", user.email);
      // Même clé pour deux demandes simultanées : Stripe ne crée qu'un client.
      const created = await stripe.post("customers", params, await customerKey(user));
      customer = await store.claimCustomer(created.id);
    }

    const closed = await closeSessions(stripe, customer, await openSessions(stripe, customer));

    const subscriptions = await subscriptionsOf(stripe, customer);
    if (hasOngoing(subscriptions, user.id)) return EXISTS;

    // La base annonce un abonnement en cours : refus, sauf si Stripe confirme qu'il est terminé.
    const stillPaid = stored && ["active", "past_due"].includes(stored.status) &&
      (!stored.current_period_end || new Date(stored.current_period_end) > new Date());
    if (stillPaid) {
      const id = stored.stripe_subscription_id;
      const known = id ? subscriptions.find((s) => s.id === id) ?? await stripe.get(`subscriptions/${encodeURIComponent(id)}`) : null;
      if (!known || isOngoing(known.status)) return EXISTS;
    }
    if (!closed) return CHECK_FAILED;
  } catch (error) {
    console.error("checkout : vérification impossible,", (error as Error).message);
    return CHECK_FAILED;
  }

  let session: StripeObject;
  try {
    session = await stripe.post(
      "checkout/sessions",
      checkoutParams({ priceId, userId: user.id, email: user.email, siteUrl, customerId: customer }),
      crypto.randomUUID(),
    );
  } catch (error) {
    console.error("checkout : création impossible,", (error as StripeError).message);
    return { status: 502, body: { error: "checkout_failed" } };
  }

  // Demandes simultanées : toutes voient les mêmes pages ouvertes et gardent la même (la plus récente).
  try {
    const others = (await openSessions(stripe, customer)).filter((s) => s.id !== session.id);
    const newer = others.some((s) =>
      Number(s.created) > Number(session.created) || (s.created === session.created && s.id > session.id)
    );
    const closed = !newer && await closeSessions(stripe, customer, others);
    // Une autre page a pu être payée entre-temps.
    const paid = hasOngoing(await subscriptionsOf(stripe, customer), user.id);
    // Compte supprimé pendant la demande : delete-account ferme les pages qu'il voit, celle-ci ferme les autres.
    const accountExists = Boolean(await store.read());
    if (closed && !paid && accountExists) return { status: 200, body: { url: session.url } };
    await closeSessions(stripe, customer, [session]);
    return paid ? EXISTS : newer ? IN_PROGRESS : CHECK_FAILED;
  } catch (error) {
    console.error("checkout : contrôle final impossible,", (error as Error).message);
    // L'adresse de la page n'est jamais envoyée à l'élève ; on la ferme quand même si Stripe répond.
    await closeSessions(stripe, customer, [session]).catch(() => false);
    return CHECK_FAILED;
  }
}

// Supabase Edge Function : reçoit les événements Stripe et met à jour public.subscriptions.
// NON DÉPLOYÉE. Prérequis :
//   supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_... STRIPE_SECRET_KEY=sk_...
//   supabase functions deploy stripe-webhook --no-verify-jwt   (Stripe n'envoie pas de JWT ;
//     l'authenticité vient de la signature, vérifiée ci-dessous ; voir aussi supabase/config.toml)
//   Dans Stripe : point de terminaison https://<ref>.supabase.co/functions/v1/stripe-webhook,
//     événements customer.subscription.created, .updated, .deleted
// Un élève peut avoir plusieurs abonnements (ancien, nouveau, doublon) : à chaque événement, TOUS ses
// abonnements sont relus chez Stripe et la ligne est choisie par decideSubscription(). Un doublon payé est
// signalé dans le journal (« ALERTE ») ; rien n'est annulé ni remboursé ici.
// Écrit avec SUPABASE_SERVICE_ROLE_KEY (fournie automatiquement par Supabase, jamais côté client) ;
// service_role a seulement SELECT, INSERT, UPDATE sur subscriptions (migration 20261125000000).

import { createClient } from "npm:@supabase/supabase-js@2";
import { subscriptionOwner, verifyStripeSignature } from "../_shared/stripe.ts";
import { type Stripe, stripeClient, StripeError, type StripeObject } from "../_shared/stripe-api.ts";
import { decideSubscription } from "../_shared/subscription-sync.ts";

const WEBHOOK_SECRET = Deno.env.get("STRIPE_WEBHOOK_SECRET") ?? "";
const STRIPE_KEY = Deno.env.get("STRIPE_SECRET_KEY") ?? "";

const MAX_ATTEMPTS = 4;

const text = (body: string, status: number) => new Response(body, { status });

Deno.serve(async (req) => {
  if (req.method !== "POST") return text("method not allowed", 405);
  if (!WEBHOOK_SECRET || !STRIPE_KEY) return text("payments disabled", 503);

  const rawBody = await req.text(); // corps BRUT : indispensable pour la signature
  const valid = await verifyStripeSignature(
    rawBody,
    req.headers.get("Stripe-Signature"),
    WEBHOOK_SECRET,
    Math.floor(Date.now() / 1000),
  );
  if (!valid) return text("invalid signature", 400);

  let event;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return text("invalid json", 400);
  }

  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false },
  });

  const userId = subscriptionOwner(event);
  if (!userId) return text("ignored", 200); // non concerné : accusé de réception

  const { data: plans, error: plansError } = await admin.from("plans").select("id, stripe_price_id, price_cents");
  if (plansError) return text("plans unavailable", 500); // Stripe réessaiera

  const stripe = stripeClient(STRIPE_KEY);
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    const { data: stored, error: readError } = await admin
      .from("subscriptions")
      .select("stripe_customer_id, stripe_subscription_id, updated_at")
      .eq("user_id", userId)
      .maybeSingle();
    if (readError) return text("read failed", 500);

    let subscriptions: StripeObject[];
    try {
      subscriptions = await currentSubscriptions(stripe, event.data.object.id, stored);
    } catch (error) {
      console.error("stripe-webhook :", (error as Error).message);
      return text("stripe unavailable", 502); // Stripe réessaiera
    }
    const { row, alerts } = decideSubscription({ userId, subscriptions, stored, plans: plans ?? [] });
    for (const alert of alerts) console.error(alert);
    if (!row) return text("ignored", 200);

    if (!stored) {
      const { error } = await admin.from("subscriptions").insert(row);
      if (!error) return text("ok", 200);
      if (error.code === "23503") {
        // Compte supprimé : réessayer ne servirait à rien.
        if (["active", "past_due"].includes(row.status) && !row.cancel_at_period_end) {
          console.error(`ALERTE compte supprimé : abonnement ${row.stripe_subscription_id} encore facturé.`);
        }
        return text("unknown user", 200);
      }
      if (error.code === "23505") continue; // ligne créée entre-temps : tout relire
      console.error("subscription insert failed", error.code);
      return text("write failed", 500);
    }

    // Écrit seulement si la ligne n'a pas changé depuis la lecture : un webhook lent ne peut pas écraser
    // un état plus récent (updated_at est tenu à jour par la base).
    const { data: written, error } = await admin
      .from("subscriptions")
      .update(row)
      .eq("user_id", userId)
      .eq("updated_at", stored.updated_at)
      .select("user_id");
    if (error) {
      console.error("subscription update failed", error.code);
      return text("write failed", 500); // Stripe réessaiera
    }
    if (written?.length) return text("ok", 200);
  }
  return text("conflict", 500); // Stripe réessaiera
});

// État actuel de tous les abonnements de l'élève : celui de l'événement, ceux de son client Stripe, et
// ceux du client enregistré dans la base (un achat ancien a pu créer deux clients).
async function currentSubscriptions(
  stripe: Stripe,
  eventSubscriptionId: string,
  stored: { stripe_customer_id: string | null } | null,
): Promise<StripeObject[]> {
  const current = await stripe.get(`subscriptions/${encodeURIComponent(eventSubscriptionId)}`);
  const customers = new Set([current.customer, stored?.stripe_customer_id].filter((id): id is string => typeof id === "string"));
  const byId = new Map<string, StripeObject>();
  for (const customer of customers) {
    try {
      for (const sub of await stripe.list("subscriptions", { customer, status: "all" })) byId.set(sub.id, sub);
    } catch (error) {
      // Client absent de ce compte Stripe (ancienne clé d'essai) : il n'a aucun abonnement ici.
      if (!(error instanceof StripeError && error.code === "resource_missing")) throw error;
    }
  }
  if (!byId.has(current.id)) byId.set(current.id, current);
  return [...byId.values()];
}

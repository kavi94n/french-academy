// Supabase Edge Function : reçoit les événements Stripe et met à jour public.subscriptions.
// NON DÉPLOYÉE. Prérequis :
//   supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_... STRIPE_SECRET_KEY=sk_...
//   supabase functions deploy stripe-webhook --no-verify-jwt   (Stripe n'envoie pas de JWT ;
//     l'authenticité vient de la signature, vérifiée ci-dessous ; voir aussi supabase/config.toml)
//   Dans Stripe : point de terminaison https://<ref>.supabase.co/functions/v1/stripe-webhook,
//     événements customer.subscription.created, .updated, .deleted
// Écrit avec SUPABASE_SERVICE_ROLE_KEY (fournie automatiquement par Supabase, jamais côté client) ;
// service_role a seulement SELECT, INSERT, UPDATE sur subscriptions (migration 20261125000000).

import { createClient } from "npm:@supabase/supabase-js@2";
import { subscriptionRowFromEvent, verifyStripeSignature } from "../_shared/stripe.ts";

const WEBHOOK_SECRET = Deno.env.get("STRIPE_WEBHOOK_SECRET") ?? "";
const STRIPE_KEY = Deno.env.get("STRIPE_SECRET_KEY") ?? "";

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

  const { data: plans, error: plansError } = await admin.from("plans").select("id, stripe_price_id");
  if (plansError) return text("plans unavailable", 500); // Stripe réessaiera
  const priceToPlan = Object.fromEntries(
    (plans ?? []).filter((p) => p.stripe_price_id).map((p) => [p.stripe_price_id, p.id]),
  );

  if (!subscriptionRowFromEvent(event, priceToPlan)) return text("ignored", 200); // non concerné : accusé de réception

  // Stripe ne garantit pas l'ordre des événements : on relit l'état ACTUEL de l'abonnement plutôt
  // que de faire confiance au contenu (peut-être ancien) de l'événement.
  const current = await fetch(`https://api.stripe.com/v1/subscriptions/${encodeURIComponent(event.data.object.id)}`, {
    headers: { Authorization: `Bearer ${STRIPE_KEY}` },
  });
  if (!current.ok) return text("stripe unavailable", 502); // Stripe réessaiera
  const row = subscriptionRowFromEvent({ type: "customer.subscription.updated", data: { object: await current.json() } }, priceToPlan);
  if (!row) return text("ignored", 200);

  const { error } = await admin.from("subscriptions").upsert(row, { onConflict: "user_id" });
  if (error) {
    console.error("subscription upsert failed", error.code);
    return text("write failed", 500); // Stripe réessaiera
  }
  return text("ok", 200);
});

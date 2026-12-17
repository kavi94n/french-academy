// Supabase Edge Function : crée une session Stripe Checkout pour l'élève connecté.
// NON DÉPLOYÉE. Prérequis (décision du responsable, compte Stripe à créer) :
//   supabase secrets set STRIPE_SECRET_KEY=sk_live_... SITE_URL=https://... ALLOWED_ORIGINS=https://...
//   public.plans.stripe_price_id renseigné pour chaque formule payante (price_... de Stripe)
//   VITE_PAYMENTS_ENABLED=true dans l'environnement du site
// Réponses : 200 { url } ; 409 subscription_exists (déjà abonné : passer par le portail) ;
//   409 checkout_in_progress (demande simultanée) ; 503 subscription_check_failed (doute : pas de paiement).
// SUPABASE_SERVICE_ROLE_KEY (fournie par Supabase) sert seulement à enregistrer le client Stripe.
// Sans STRIPE_SECRET_KEY : répond 503 payments_disabled (aucun appel à Stripe).

import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders, isAllowedOrigin, parseAllowedOrigins } from "../_shared/cors.ts";
import { openCheckout, type SubscriptionStore } from "../_shared/checkout.ts";
import { stripeClient } from "../_shared/stripe-api.ts";

const ALLOWED = parseAllowedOrigins(Deno.env.get("ALLOWED_ORIGINS"));
const STRIPE_KEY = Deno.env.get("STRIPE_SECRET_KEY") ?? "";
const SITE_URL = (Deno.env.get("SITE_URL") ?? "").replace(/\/+$/, "");

Deno.serve(async (req) => {
  const origin = req.headers.get("Origin");
  const headers = { ...corsHeaders(origin, ALLOWED), "Content-Type": "application/json" };
  const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers });

  if (req.method === "OPTIONS") return new Response("ok", { headers });
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  if (!isAllowedOrigin(origin, ALLOWED)) return json({ error: "origin_not_allowed" }, 403);
  if (!STRIPE_KEY || !SITE_URL) return json({ error: "payments_disabled" }, 503);

  const authHeader = req.headers.get("Authorization");
  if (!authHeader) return json({ error: "not_authenticated" }, 401);

  // Client avec le jeton de l'élève : RLS appliquée (il ne lit que son abonnement).
  const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: authHeader } },
  });
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) return json({ error: "not_authenticated" }, 401);
  const user = userData.user;

  let body: { plan_id?: unknown };
  try {
    body = await req.json();
  } catch {
    return json({ error: "invalid_json" }, 400);
  }
  if (typeof body.plan_id !== "string") return json({ error: "invalid_plan" }, 400);

  const { data: plan } = await supabase
    .from("plans")
    .select("id, stripe_price_id, price_cents")
    .eq("id", body.plan_id)
    .maybeSingle();
  if (!plan || !plan.stripe_price_id || plan.price_cents <= 0) return json({ error: "invalid_plan" }, 400);

  const result = await openCheckout({
    stripe: stripeClient(STRIPE_KEY),
    store: subscriptionStore(user.id),
    user: { id: user.id, email: user.email ?? null },
    priceId: plan.stripe_price_id,
    siteUrl: SITE_URL,
  });
  return json(result.body, result.status);
});

// Ligne public.subscriptions de l'élève authentifié. Écrit avec service_role : les élèves ne peuvent
// que lire cette table (migration 20261125000000_subscriptions.sql).
function subscriptionStore(userId: string): SubscriptionStore {
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false },
  });
  const read = async () => {
    const { data, error } = await admin
      .from("subscriptions")
      .select("status, current_period_end, stripe_customer_id, stripe_subscription_id")
      .eq("user_id", userId)
      .maybeSingle();
    if (error) throw new Error(`base ${error.code}`);
    return data;
  };
  return {
    read,
    async claimCustomer(customerId) {
      // Écrit seulement si aucun client n'est enregistré : deux demandes simultanées gardent le même.
      const { data, error } = await admin
        .from("subscriptions")
        .update({ stripe_customer_id: customerId })
        .eq("user_id", userId)
        .is("stripe_customer_id", null)
        .select("stripe_customer_id");
      if (error) throw new Error(`base ${error.code}`);
      if (data?.length) return customerId;
      let row = await read();
      if (!row) {
        // Aucune ligne (compte sans essai) : formule vide, aucun droit.
        const { error: insertError } = await admin
          .from("subscriptions")
          .insert({ user_id: userId, plan_id: "free", status: "expired", stripe_customer_id: customerId });
        if (insertError && insertError.code !== "23505") throw new Error(`base ${insertError.code}`);
        row = await read();
      }
      if (!row?.stripe_customer_id) throw new Error("client Stripe non enregistré");
      return row.stripe_customer_id;
    },
  };
}

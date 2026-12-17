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
import { openCheckout } from "../_shared/checkout.ts";
import { stripeClient } from "../_shared/stripe-api.ts";
import { subscriptionStore } from "../_shared/subscription-store.ts";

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

  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false },
  });
  const result = await openCheckout({
    stripe: stripeClient(STRIPE_KEY),
    store: subscriptionStore(admin, user.id),
    user: { id: user.id, email: user.email ?? null },
    priceId: plan.stripe_price_id,
    siteUrl: SITE_URL,
  });
  return json(result.body, result.status);
});

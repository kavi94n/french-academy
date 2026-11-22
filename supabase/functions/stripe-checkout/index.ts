// Supabase Edge Function : crée une session Stripe Checkout pour l'élève connecté.
// NON DÉPLOYÉE. Prérequis (décision du responsable, compte Stripe à créer) :
//   supabase secrets set STRIPE_SECRET_KEY=sk_live_... SITE_URL=https://... ALLOWED_ORIGINS=https://...
//   public.plans.stripe_price_id renseigné pour chaque formule payante (price_... de Stripe)
//   VITE_PAYMENTS_ENABLED=true dans l'environnement du site
// Sans STRIPE_SECRET_KEY : répond 503 payments_disabled (aucun appel à Stripe).

import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders, isAllowedOrigin, parseAllowedOrigins } from "../_shared/cors.ts";
import { checkoutParams } from "../_shared/stripe.ts";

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

  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("stripe_customer_id")
    .eq("user_id", user.id)
    .maybeSingle();

  const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${STRIPE_KEY}`,
      "Content-Type": "application/x-www-form-urlencoded",
      "Idempotency-Key": crypto.randomUUID(),
    },
    body: checkoutParams({
      priceId: plan.stripe_price_id,
      userId: user.id,
      email: user.email ?? null,
      siteUrl: SITE_URL,
      customerId: subscription?.stripe_customer_id ?? null,
    }),
  });
  if (!response.ok) {
    console.error("Stripe checkout error", response.status);
    return json({ error: "checkout_failed" }, 502);
  }
  const session = await response.json();
  return json({ url: session.url });
});

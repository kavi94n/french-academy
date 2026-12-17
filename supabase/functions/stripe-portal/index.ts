// Supabase Edge Function : ouvre le portail client Stripe (changement de formule, résiliation, carte, factures).
// NON DÉPLOYÉE. Mêmes secrets que stripe-checkout (STRIPE_SECRET_KEY, SITE_URL, ALLOWED_ORIGINS).
// Le portail doit être activé une fois dans le tableau de bord Stripe (Settings > Billing > Customer portal),
// avec le changement de formule autorisé entre les prix de la table plans : c'est le seul moyen de changer.

import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders, isAllowedOrigin, parseAllowedOrigins } from "../_shared/cors.ts";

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
  const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: authHeader } },
  });
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) return json({ error: "not_authenticated" }, 401);

  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("stripe_customer_id")
    .eq("user_id", userData.user.id)
    .maybeSingle();
  if (!subscription?.stripe_customer_id) return json({ error: "no_customer" }, 404);

  const response = await fetch("https://api.stripe.com/v1/billing_portal/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${STRIPE_KEY}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ customer: subscription.stripe_customer_id, return_url: `${SITE_URL}/abonnement` }),
  });
  if (!response.ok) {
    console.error("Stripe portal error", response.status);
    return json({ error: "portal_failed" }, 502);
  }
  const session = await response.json();
  return json({ url: session.url });
});

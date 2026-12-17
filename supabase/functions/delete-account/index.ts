// Supabase Edge Function : supprime le compte de l'élève connecté (RGPD art. 17).
// NON DÉPLOYÉE. Secrets : ALLOWED_ORIGINS, et STRIPE_SECRET_KEY si les paiements sont activés.
//
// - L'élève vient UNIQUEMENT de son jeton ; tout identifiant présent dans la demande est ignoré.
// - Son mot de passe est vérifié ici, par le service de connexion, avec l'adresse du jeton. Il n'est ni
//   enregistré, ni écrit dans le journal.
// - Refus si Stripe peut encore le facturer (readBilling). Au moindre doute, rien n'est supprimé.
// - La suppression de auth.users efface en cascade toutes ses lignes de public. Rien n'est effacé chez Stripe.
//
// Réponses : 200 { deleted } ; 400 password_required ; 401 not_authenticated ; 403 invalid_password ;
//   409 subscription_active (résilier d'abord) ; 429 too_many_attempts ;
//   503 deletion_check_failed ou deletion_failed (compte conservé).

import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders, isAllowedOrigin, parseAllowedOrigins } from "../_shared/cors.ts";
import { readBilling } from "../_shared/account-deletion.ts";
import type { StoredSubscription } from "../_shared/checkout.ts";
import { stripeClient } from "../_shared/stripe-api.ts";
import { subscriptionStore } from "../_shared/subscription-store.ts";

const ALLOWED = parseAllowedOrigins(Deno.env.get("ALLOWED_ORIGINS"));
const STRIPE_KEY = Deno.env.get("STRIPE_SECRET_KEY") ?? "";

const isClientError = (status: unknown) => typeof status === "number" && status >= 400 && status < 500;

Deno.serve(async (req) => {
  const origin = req.headers.get("Origin");
  const headers = { ...corsHeaders(origin, ALLOWED), "Content-Type": "application/json" };
  const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers });

  if (req.method === "OPTIONS") return new Response("ok", { headers });
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  if (!isAllowedOrigin(origin, ALLOWED)) return json({ error: "origin_not_allowed" }, 403);

  const authHeader = req.headers.get("Authorization");
  if (!authHeader) return json({ error: "not_authenticated" }, 401);
  const url = Deno.env.get("SUPABASE_URL")!;
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
  const noSession = { persistSession: false, autoRefreshToken: false };
  const caller = createClient(url, anonKey, { global: { headers: { Authorization: authHeader } }, auth: noSession });
  const { data: userData, error: userError } = await caller.auth.getUser();
  if (userError && !isClientError(userError.status)) return json({ error: "deletion_check_failed" }, 503);
  if (userError || !userData.user) return json({ error: "not_authenticated" }, 401);
  const user = { id: userData.user.id, email: userData.user.email ?? null };

  const body = await req.json().catch(() => null);
  const password = body?.password;
  if (typeof password !== "string" || !password || password.length > 1000) return json({ error: "password_required" }, 400);

  // Client séparé : la session ouverte par cette vérification ne sert à rien d'autre.
  const verifier = createClient(url, anonKey, { auth: noSession });
  const { data: verified, error: passwordError } = await verifier.auth.signInWithPassword({ email: user.email ?? "", password });
  if (passwordError) {
    if (passwordError.status === 429) return json({ error: "too_many_attempts" }, 429);
    if (passwordError.code === "invalid_credentials") return json({ error: "invalid_password" }, 403);
    console.error("delete-account : mot de passe non vérifiable,", passwordError.code ?? passwordError.status);
    return json({ error: "deletion_check_failed" }, 503);
  }
  // Compte conservé : refermer la session de vérification, sans déconnecter les appareils de l'élève.
  const refuse = async (error: string, status: number) => {
    await verifier.auth.signOut({ scope: "local" }).catch(() => null);
    return json({ error }, status);
  };
  if (verified.user?.id !== user.id) return refuse("invalid_password", 403);

  const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: noSession });
  const stripe = STRIPE_KEY ? stripeClient(STRIPE_KEY) : null;
  let stored: StoredSubscription | null;
  try {
    const store = subscriptionStore(admin, user.id);
    stored = await store.read();
    if (stripe) {
      const { billable, customer } = await readBilling(stripe, stored, user);
      if (billable.length) {
        // Le portail Stripe a besoin du client : l'enregistrer si la base ne le connaît pas encore.
        if (customer && !stored?.stripe_customer_id) await store.claimCustomer(customer);
        return refuse("subscription_active", 409);
      }
    } else if (stored?.stripe_customer_id || stored?.stripe_subscription_id) {
      throw new Error("client Stripe connu, mais STRIPE_SECRET_KEY absente");
    }
  } catch (error) {
    console.error("delete-account : vérification impossible,", (error as Error).message);
    return refuse("deletion_check_failed", 503);
  }

  const { error: deleteError } = await admin.auth.admin.deleteUser(user.id);
  if (deleteError && deleteError.status !== 404) {
    // Réponse perdue ? Le compte a peut-être été supprimé quand même.
    const { error: lookupError } = await admin.auth.admin.getUserById(user.id);
    if (lookupError?.status !== 404) {
      console.error("delete-account : suppression impossible,", deleteError.status);
      return refuse("deletion_failed", 503);
    }
  }

  // Un achat lancé au même instant dans un autre onglet : refermer sa page. stripe-checkout fait le
  // contrôle inverse (le compte existe-t-il encore ?), donc l'un des deux la ferme toujours.
  if (stripe) {
    try {
      const { billable } = await readBilling(stripe, stored, user);
      if (billable.length) console.error(`ALERTE compte supprimé : abonnement ${billable.join(", ")} encore facturé.`);
    } catch (error) {
      console.error(`ALERTE compte supprimé : contrôle final Stripe impossible pour l'élève ${user.id},`, (error as Error).message);
    }
  }
  return json({ deleted: true });
});

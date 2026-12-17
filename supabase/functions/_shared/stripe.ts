// Logique Stripe pure (sans réseau ni Deno) : vérification de signature des webhooks,
// correspondance événement -> ligne public.subscriptions, paramètres de Checkout.
// Testée par scripts/test-functions.mjs (Node). Utilisée par stripe-webhook et stripe-checkout.

const encoder = new TextEncoder();

function toHex(buffer: ArrayBuffer): string {
  return [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function hmacSha256Hex(secret: string, payload: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return toHex(await crypto.subtle.sign("HMAC", key, encoder.encode(payload)));
}

export function parseSignatureHeader(header: string | null): { timestamp: number; signatures: string[] } | null {
  if (!header) return null;
  let timestamp = NaN;
  const signatures: string[] = [];
  for (const part of header.split(",")) {
    const [key, value] = part.split("=", 2).map((s) => s?.trim());
    if (key === "t") timestamp = Number(value);
    if (key === "v1" && value) signatures.push(value);
  }
  if (!Number.isFinite(timestamp) || signatures.length === 0) return null;
  return { timestamp, signatures };
}

// Méthode documentée par Stripe : HMAC-SHA256(secret, "<t>.<corps brut>"), comparé à chaque v1,
// avec une tolérance sur l'horodatage contre le rejeu.
export async function verifyStripeSignature(
  rawBody: string,
  header: string | null,
  secret: string,
  nowSeconds: number,
  toleranceSeconds = 300,
): Promise<boolean> {
  if (!secret) return false;
  const parsed = parseSignatureHeader(header);
  if (!parsed) return false;
  if (Math.abs(nowSeconds - parsed.timestamp) > toleranceSeconds) return false;
  const expected = await hmacSha256Hex(secret, `${parsed.timestamp}.${rawBody}`);
  return parsed.signatures.some((signature) => constantTimeEqual(signature, expected));
}

// Statut Stripe -> statut de public.subscriptions. L'essai gratuit est géré par l'application
// (premier mois), pas par Stripe.
export function mapStripeStatus(status: string): "active" | "past_due" | "canceled" | "expired" {
  switch (status) {
    case "active":
    case "trialing":
      return "active";
    case "past_due":
      return "past_due";
    case "canceled":
      return "canceled";
    default: // unpaid, incomplete, incomplete_expired, paused : pas d'accès payant
      return "expired";
  }
}

// Donne accès au contenu payant (past_due : délai de grâce pendant que Stripe réessaie la carte).
export function isPaid(status: unknown): boolean {
  return status === "active" || status === "trialing" || status === "past_due";
}

// Ne sera plus renouvelé. Selon la version de l'API, le portail Stripe pose cancel_at_period_end ou
// une date de fin cancel_at.
// deno-lint-ignore no-explicit-any
export function isEnding(sub: any): boolean {
  if (sub?.cancel_at_period_end) return true;
  const periodEnd = sub?.current_period_end ?? sub?.items?.data?.[0]?.current_period_end;
  return typeof sub?.cancel_at === "number" && typeof periodEnd === "number" && sub.cancel_at <= periodEnd;
}

// Abonnement non terminé : interdit un nouvel achat. Un statut inconnu compte comme non terminé.
export function isOngoing(status: unknown): boolean {
  return status !== "canceled" && status !== "incomplete_expired";
}

// Stripe peut-il encore prélever l'élève ? Non si l'abonnement est terminé, ou payé à jour et résilié pour
// la fin de période. Un retard de paiement reste facturable même résilié : Stripe réessaie la carte.
// deno-lint-ignore no-explicit-any
export function isBillable(sub: any): boolean {
  if (!isOngoing(sub?.status)) return false;
  return !((sub.status === "active" || sub.status === "trialing") && isEnding(sub));
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type SubscriptionRow = {
  user_id: string;
  plan_id: string;
  status: string;
  current_period_end: string | null;
  cancel_at_period_end: boolean;
  stripe_customer_id: string | null;
  stripe_subscription_id: string;
};

// deno-lint-ignore no-explicit-any
type AnyObject = any;

// Élève concerné par un événement d'abonnement, ou null (autre événement, abonnement étranger au site).
// L'identifiant vient de metadata.user_id, posé par stripe-checkout.
export function subscriptionOwner(event: { type?: string; data?: { object?: unknown } } | null): string | null {
  const types = ["customer.subscription.created", "customer.subscription.updated", "customer.subscription.deleted"];
  if (!event?.type || !types.includes(event.type)) return null;
  const sub = event.data?.object as AnyObject;
  const userId = sub?.metadata?.user_id;
  return typeof sub?.id === "string" && typeof userId === "string" && UUID.test(userId) ? userId : null;
}

// Abonnement Stripe -> ligne à enregistrer ; null s'il est incomplet (prix inconnu, élève absent…).
export function subscriptionRow(sub: AnyObject, priceToPlan: Record<string, string>): SubscriptionRow | null {
  if (!sub || typeof sub.id !== "string") return null;
  const userId = sub.metadata?.user_id;
  if (typeof userId !== "string" || !UUID.test(userId)) return null;
  const item = sub.items?.data?.[0];
  const priceId = item?.price?.id;
  const planId = typeof priceId === "string" ? priceToPlan[priceId] : undefined;
  if (!planId) return null;
  // Versions récentes de l'API : current_period_end est porté par l'élément d'abonnement.
  const periodEnd = sub.current_period_end ?? item?.current_period_end ?? null;
  return {
    user_id: userId,
    plan_id: planId,
    status: mapStripeStatus(String(sub.status)),
    current_period_end: typeof periodEnd === "number" ? new Date(periodEnd * 1000).toISOString() : null,
    cancel_at_period_end: isEnding(sub),
    stripe_customer_id: typeof sub.customer === "string" ? sub.customer : null,
    stripe_subscription_id: sub.id,
  };
}

// Corps (x-www-form-urlencoded) de POST /v1/checkout/sessions.
export function checkoutParams(input: {
  priceId: string;
  userId: string;
  email: string | null;
  siteUrl: string;
  customerId: string | null;
}): URLSearchParams {
  const params = new URLSearchParams();
  params.set("mode", "subscription");
  params.set("line_items[0][price]", input.priceId);
  params.set("line_items[0][quantity]", "1");
  params.set("client_reference_id", input.userId);
  params.set("subscription_data[metadata][user_id]", input.userId);
  params.set("metadata[user_id]", input.userId);
  params.set("success_url", `${input.siteUrl}/abonnement?paiement=ok`);
  params.set("cancel_url", `${input.siteUrl}/abonnement?paiement=annule`);
  params.set("allow_promotion_codes", "true");
  // Moyens de paiement choisis par le propriétaire (12 déc. 2026) : carte bancaire seulement. Le type
  // « card » affiche aussi Apple Pay et Google Pay quand l'appareil les propose. Sans ce réglage,
  // Stripe proposait des moyens sans intérêt ici (Kakao Pay, Pix, Naver Pay…).
  params.set("payment_method_types[0]", "card");
  if (input.customerId) params.set("customer", input.customerId);
  else if (input.email) params.set("customer_email", input.email);
  return params;
}

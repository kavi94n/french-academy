// CORS limité aux origines autorisées (variable ALLOWED_ORIGINS, séparées par des virgules),
// au lieu de « * ». Module pur : testé par scripts/test-functions.mjs (Node), utilisé par Deno.

export function parseAllowedOrigins(value: string | undefined | null): string[] {
  return (value ?? "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter((origin) => /^https?:\/\/[^\s/]+$/.test(origin));
}

export function corsHeaders(origin: string | null, allowed: string[]): Record<string, string> {
  const headers: Record<string, string> = {
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    Vary: "Origin",
  };
  if (origin && allowed.includes(origin)) headers["Access-Control-Allow-Origin"] = origin;
  return headers;
}

export function isAllowedOrigin(origin: string | null, allowed: string[]): boolean {
  return Boolean(origin && allowed.includes(origin));
}

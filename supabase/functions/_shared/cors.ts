// CORS limité aux origines autorisées (variable ALLOWED_ORIGINS, séparées par des virgules),
// au lieu de « * ». Module pur : testé par scripts/test-functions.mjs (Node), utilisé par Deno.

export function parseAllowedOrigins(value: string | undefined | null): string[] {
  return (value ?? "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter((origin) => /^https?:\/\/[^\s/]+$/.test(origin));
}

// Cloudflare Pages: each deployment also gets its own address, « https://<id>.<project>.pages.dev »
// (printed by `wrangler pages deploy`). Only the owner of the project can create one, so a preview
// address of an allowed *.pages.dev project is allowed too. Nothing else is (no other domain, no deeper
// subdomain).
function isPreviewOf(origin: string, allowed: string[]): boolean {
  const match = origin.match(/^https:\/\/[a-z0-9-]{1,63}\.([a-z0-9-]+\.pages\.dev)$/);
  return Boolean(match && allowed.includes(`https://${match[1]}`));
}

function allows(origin: string | null, allowed: string[]): boolean {
  return Boolean(origin && (allowed.includes(origin) || isPreviewOf(origin, allowed)));
}

export function corsHeaders(origin: string | null, allowed: string[]): Record<string, string> {
  const headers: Record<string, string> = {
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    // The browser keeps the answer to its preliminary check (OPTIONS) for 2 hours, instead of asking
    // again before every reply of the teacher: about 0.2 s less to wait per request.
    "Access-Control-Max-Age": "7200",
    Vary: "Origin",
  };
  if (origin && allows(origin, allowed)) headers["Access-Control-Allow-Origin"] = origin;
  return headers;
}

export function isAllowedOrigin(origin: string | null, allowed: string[]): boolean {
  return allows(origin, allowed);
}

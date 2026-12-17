// Petit client de l'API Stripe pour les fonctions Edge (aucune dépendance). Toute réponse en erreur,
// illisible ou trop lente lève StripeError : l'appelant ne peut pas confondre « panne » et « rien trouvé ».

const API = "https://api.stripe.com/v1/";
const TIMEOUT_MS = 8_000;
const MAX_PAGES = 20;

export class StripeError extends Error {
  status: number;
  code: string;
  constructor(status: number, code: string) {
    super(`Stripe ${status} ${code}`);
    this.name = "StripeError";
    this.status = status;
    this.code = code;
  }
}

export type StripeObject = Record<string, unknown> & { id: string };
export type Stripe = ReturnType<typeof stripeClient>;

export function stripeClient(secretKey: string) {
  async function request(method: string, path: string, body?: URLSearchParams, idempotencyKey?: string) {
    const headers: Record<string, string> = { Authorization: `Bearer ${secretKey}` };
    if (body) headers["Content-Type"] = "application/x-www-form-urlencoded";
    if (idempotencyKey) headers["Idempotency-Key"] = idempotencyKey;
    let response: Response;
    let json;
    try {
      response = await fetch(API + path, { method, headers, body, signal: AbortSignal.timeout(TIMEOUT_MS) });
      json = await response.json();
    } catch {
      throw new StripeError(0, "unreachable");
    }
    if (!response.ok) throw new StripeError(response.status, String(json?.error?.code ?? "error"));
    return json;
  }

  return {
    get: (path: string): Promise<StripeObject> => request("GET", path),
    post: (path: string, body = new URLSearchParams(), idempotencyKey?: string): Promise<StripeObject> =>
      request("POST", path, body, idempotencyKey),
    // Toutes les pages d'une liste ; une liste trop longue est une erreur, jamais une réponse partielle.
    async list(path: string, params: Record<string, string>): Promise<StripeObject[]> {
      const items: StripeObject[] = [];
      for (let page = 0; page < MAX_PAGES; page += 1) {
        const query = new URLSearchParams({ ...params, limit: "100" });
        if (items.length) query.set("starting_after", items[items.length - 1].id);
        const result = await request("GET", `${path}?${query}`);
        if (!Array.isArray(result?.data)) throw new StripeError(0, "invalid_list");
        items.push(...result.data);
        if (!result.has_more) return items;
      }
      throw new StripeError(0, "list_too_long");
    },
  };
}

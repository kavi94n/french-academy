// Supabase Edge Function: AI French tutor for Tamil speakers.
// Deploy:  supabase functions deploy ai-tutor
// Secret:  supabase secrets set ANTHROPIC_API_KEY=sk-ant-...
// Secret:  supabase secrets set ALLOWED_ORIGINS=https://votre-site,http://localhost:5173
// The daily limit comes from the student's plan (public.plans.tutor_daily_limit), enforced
// atomically by the consume_tutor_message() RPC (migration 20261125000000_subscriptions.sql).

import Anthropic from "npm:@anthropic-ai/sdk";
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders as buildCors, isAllowedOrigin, parseAllowedOrigins } from "../_shared/cors.ts";
import { LEVELS, parseReply, sanitizeHistory, systemPrompt, TUTOR_EFFORT, TUTOR_MAX_TOKENS } from "../_shared/tutor.ts";

const ALLOWED_ORIGINS = parseAllowedOrigins(Deno.env.get("ALLOWED_ORIGINS"));

// Model: Claude Opus 5.5 by default. TUTOR_MODEL=claude-haiku-5-5 switches to Haiku 5.5 (much cheaper;
// a decision for the project owner, see docs/RAPPORT-FINAL-VALIDATION.md). Any other value is ignored.
const ALLOWED_MODELS = ["claude-opus-5-5", "claude-haiku-5-5"];
const MODEL = ALLOWED_MODELS.includes(Deno.env.get("TUTOR_MODEL") ?? "") ? Deno.env.get("TUTOR_MODEL")! : "claude-opus-5-5";
// Server-side refusal fallbacks exist for Opus 5.5, not for Haiku 5.5 (the parameter would be rejected).
const FALLBACK_OPTIONS = MODEL === "claude-opus-5-5"
  ? { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" as const }
  : {};
const anthropic = new Anthropic({ apiKey: Deno.env.get("ANTHROPIC_API_KEY") });

Deno.serve(async (req) => {
  const origin = req.headers.get("Origin");
  // Per-request headers (never shared between concurrent requests).
  const corsHeaders = buildCors(origin, ALLOWED_ORIGINS);
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (!isAllowedOrigin(origin, ALLOWED_ORIGINS)) return json({ error: "origin_not_allowed" }, 403);
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  // Authenticate the caller with their own JWT.
  const authHeader = req.headers.get("Authorization");
  if (!authHeader) return json({ error: "Not authenticated" }, 401);

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_ANON_KEY")!,
    { global: { headers: { Authorization: authHeader } } },
  );

  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) return json({ error: "Not authenticated" }, 401);

  let body: { messages?: unknown; level?: unknown; topic?: unknown };
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }

  const messages = sanitizeHistory(body.messages);
  if (!messages) return json({ error: "Invalid messages" }, 400);

  const level = LEVELS.includes(body.level as string) ? (body.level as string) : "A1";
  const topic =
    typeof body.topic === "string" && body.topic.trim()
      ? body.topic.trim().slice(0, 120)
      : null;

  // Daily cap from the student's plan, checked and counted atomically on the server.
  const { data: usage, error: usageError } = await supabase.rpc("consume_tutor_message");
  if (usageError) return json({ error: "usage_check_failed" }, 500);
  const quota = Array.isArray(usage) ? usage[0] : usage;
  if (!quota?.allowed) {
    return json({ error: "daily_limit", used: quota?.used ?? 0, daily_limit: quota?.daily_limit ?? 0 }, 429);
  }

  try {
    const response = await anthropic.beta.messages.create({
      model: MODEL,
      // Replies are short (read aloud), but thinking is always on with this model and counts
      // toward max_tokens: leave headroom so a reply is never cut off.
      max_tokens: TUTOR_MAX_TOKENS,
      // Automatic caching of the conversation prefix (history resent on every turn).
      cache_control: { type: "ephemeral" },
      output_config: { effort: TUTOR_EFFORT },
      ...FALLBACK_OPTIONS,
      system: systemPrompt(level, topic),
      messages,
    });

    if (response.stop_reason === "refusal") {
      return json({
        french: "Désolée, je ne peux pas répondre à cela. Parlons d'autre chose !",
        tamil: "மன்னிக்கவும், இதற்குப் பதிலளிக்க முடியாது. வேறு ஏதாவது பேசலாம்!",
      });
    }

    const text = response.content
      .filter((b) => b.type === "text")
      .map((b) => (b as { text: string }).text)
      .join("\n");

    return json(parseReply(text));
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) {
      return json({ error: "busy" }, 503);
    }
    if (error instanceof Anthropic.APIError) {
      console.error(`Anthropic API error ${error.status}:`, error.message);
      return json({ error: "tutor_unavailable" }, 502);
    }
    console.error(error);
    return json({ error: "tutor_unavailable" }, 500);
  }
});

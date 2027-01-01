// Supabase Edge Function: AI French tutor for Tamil speakers (spoken conversation: replies { french, correction, tamil }).
// Deploy:  supabase functions deploy ai-tutor
// Secret:  supabase secrets set ANTHROPIC_API_KEY=sk-ant-...
// Secret:  supabase secrets set ALLOWED_ORIGINS=https://votre-site,http://localhost:5173
// The daily limit comes from the student's plan (public.plans.tutor_daily_limit), enforced
// atomically by the consume_tutor_message() RPC (migration 20261125000000_subscriptions.sql).

import Anthropic from "npm:@anthropic-ai/sdk";
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders as buildCors, isAllowedOrigin, parseAllowedOrigins } from "../_shared/cors.ts";
import { cleanReply, earlyFrench, frenchAfter, LEVELS, openingOf, parseReply, sanitizeHistory, SCENARIOS, systemPrompt, TUTOR_EFFORT, TUTOR_MAX_TOKENS } from "../_shared/tutor.ts";
import { checkSystemPrompt, cleanCheck, cleanWrite, extractJson, validateCheck, validateWrite, writeSystemPrompt } from "../_shared/checker.ts";
import { cleanCorrection, correctionSystemPrompt, fallbackCorrection, matchExplanation, validateCorrection, type CorrectionReply } from "../_shared/correction.ts";
import tamilExplanations from "../_shared/tamil-explanations.json" with { type: "json" };

const ALLOWED_ORIGINS = parseAllowedOrigins(Deno.env.get("ALLOWED_ORIGINS"));

// Model: Claude Haiku 5.5 by default (owner's decision, 1 Dec 2026: much cheaper, so the AI cost stays
// below the subscription price). TUTOR_MODEL=claude-opus-5-5 switches to Opus 5.5. Any other value is ignored.
const ALLOWED_MODELS = ["claude-opus-5-5", "claude-haiku-5-5"];
const MODEL = ALLOWED_MODELS.includes(Deno.env.get("TUTOR_MODEL") ?? "") ? Deno.env.get("TUTOR_MODEL")! : "claude-haiku-5-5";
// Server-side refusal fallbacks exist for Opus 5.5, not for Haiku 5.5 (the parameter would be rejected).
const FALLBACK_OPTIONS = MODEL === "claude-opus-5-5"
  ? { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" as const }
  : {};
// The page gives up after 20 s (src/lib/fetch-timeout.js): stop waiting for the model before that,
// so the learner gets a message instead of silence and the function does not run on for nothing.
const anthropic = new Anthropic({ apiKey: Deno.env.get("ANTHROPIC_API_KEY"), timeout: 15_000, maxRetries: 0 });

const REFUSAL = {
  french: "Désolée, je ne peux pas répondre à cela. Parlons d'autre chose !",
  tamil: "மன்னிக்கவும், இதற்குப் பதிலளிக்க முடியாது. வேறு ஏதாவது பேசலாம்!",
  correction: "",
  question: "",
};

// Error code for the page (same codes with or without streaming).
function errorCode(error: unknown): { code: string; status: number } {
  if (error instanceof Anthropic.APIConnectionTimeoutError) return { code: "busy", status: 504 };
  if (error instanceof Anthropic.RateLimitError) return { code: "busy", status: 503 };
  if (error instanceof Anthropic.APIError) {
    console.error(`Anthropic API error ${error.status}:`, error.message);
    return { code: "tutor_unavailable", status: 502 };
  }
  console.error(error);
  return { code: "tutor_unavailable", status: 500 };
}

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

  let body: { messages?: unknown; level?: unknown; topic?: unknown; stream?: unknown; mode?: unknown; scenario?: unknown; check?: unknown; sentence?: unknown };
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }

  // Analyse d'une phrase (« check ») ou correction d'un texte (« write ») : une réponse JSON, pas de
  // conversation. Même modèle et même quota quotidien que le professeur.
  if (body.mode === "check" || body.mode === "write") {
    const isCheck = body.mode === "check";
    const payload = isCheck ? validateCheck(body.check) : validateWrite(body.check);
    if (!payload) return json({ error: "invalid_request" }, 400);
    const { data: checkUsage, error: checkUsageError } = await supabase.rpc("consume_tutor_message");
    if (checkUsageError) return json({ error: "usage_check_failed" }, 500);
    const checkQuota = Array.isArray(checkUsage) ? checkUsage[0] : checkUsage;
    if (!checkQuota?.allowed) {
      return json({ error: "daily_limit", used: checkQuota?.used ?? 0, daily_limit: checkQuota?.daily_limit ?? 0 }, 429);
    }
    try {
      const response = await anthropic.beta.messages.create({
        model: MODEL,
        max_tokens: TUTOR_MAX_TOKENS,
        output_config: { effort: TUTOR_EFFORT },
        ...FALLBACK_OPTIONS,
        system: isCheck ? checkSystemPrompt(payload.level) : writeSystemPrompt(payload.level),
        messages: [{ role: "user" as const, content: JSON.stringify(payload) }],
      });
      if (response.stop_reason === "refusal") return json({ error: "refused" }, 422);
      const raw = extractJson(response.content.filter((b) => b.type === "text").map((b) => (b as { text: string }).text).join("\n"));
      const result = isCheck ? cleanCheck(raw, (payload as { answer: string }).answer) : cleanWrite(raw);
      if (!result) return json({ error: "tutor_unavailable" }, 502);
      return json(result);
    } catch (error) {
      const { code, status } = errorCode(error);
      return json({ error: code }, status);
    }
  }

  // Correction d'une phrase : un JSON validé (has_error, original, corrected, explanation_ta,
  // example_fr, reply_fr). Un seul nouvel essai si le JSON est invalide, puis un message de secours.
  // Le quota n'est consommé qu'une fois, pour les deux essais.
  if (body.mode === "correct") {
    const payload = validateCorrection(body);
    if (!payload) return json({ error: "invalid_request" }, 400);
    const { data: correctionUsage, error: correctionUsageError } = await supabase.rpc("consume_tutor_message");
    if (correctionUsageError) return json({ error: "usage_check_failed" }, 500);
    const correctionQuota = Array.isArray(correctionUsage) ? correctionUsage[0] : correctionUsage;
    if (!correctionQuota?.allowed) {
      return json({ error: "daily_limit", used: correctionQuota?.used ?? 0, daily_limit: correctionQuota?.daily_limit ?? 0 }, 429);
    }
    const correctionRequest = {
      model: MODEL,
      max_tokens: TUTOR_MAX_TOKENS,
      output_config: { effort: TUTOR_EFFORT },
      ...FALLBACK_OPTIONS,
      system: correctionSystemPrompt(payload.level),
      messages: [{ role: "user" as const, content: JSON.stringify({ sentence: payload.sentence }) }],
    };
    let correction: CorrectionReply | null = null;
    for (let attempt = 0; attempt < 2 && !correction; attempt++) {
      try {
        const response = await anthropic.beta.messages.create(correctionRequest);
        if (response.stop_reason === "refusal") return json({ error: "refused" }, 422);
        const raw = extractJson(response.content.filter((b) => b.type === "text").map((b) => (b as { text: string }).text).join("\n"));
        correction = cleanCorrection(raw, payload.sentence);
      } catch (error) {
        const { code, status } = errorCode(error);
        return json({ error: code }, status);
      }
    }
    // Erreur connue (article, pronom, passé composé…) : l'explication tamoule pré-écrite, relisable
    // dans tamil-explanations.json, remplace celle du modèle. Sinon on garde la réponse du modèle.
    if (correction?.has_error) {
      const known = matchExplanation(tamilExplanations.rules, correction.original, correction.corrected);
      if (known) correction = { ...correction, ...known };
    }
    return json(correction ?? fallbackCorrection(payload.sentence));
  }

  const messages = sanitizeHistory(body.messages);
  if (!messages) return json({ error: "Invalid messages" }, 400);
  // Claire's opening line (shown before the learner spoke): she must know what she asked.
  const opening = openingOf(body.messages);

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

  const scenario = typeof body.scenario === "string" && Object.hasOwn(SCENARIOS, body.scenario) ? body.scenario : null;
  const request = {
    model: MODEL,
    // Replies are short (read aloud), but thinking is always on with this model and counts
    // toward max_tokens: leave headroom so a reply is never cut off.
    max_tokens: TUTOR_MAX_TOKENS,
    // Automatic caching of the conversation prefix (history resent on every turn).
    cache_control: { type: "ephemeral" as const },
    output_config: { effort: TUTOR_EFFORT },
    ...FALLBACK_OPTIONS,
    system: systemPrompt(level, topic, opening, scenario),
    messages,
  };
  const learnerSaid = messages[messages.length - 1].content;

  // Streaming (body.stream === true): events « fr » (Claire's French reaction, as soon as its line is
  // written, so that she starts talking about 2 s earlier), then « done » (the whole reply) or « error ».
  if (body.stream === true) {
    let events;
    try {
      events = await anthropic.beta.messages.create({ ...request, stream: true });
    } catch (error) {
      const { code, status } = errorCode(error);
      return json({ error: code }, status);
    }
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        const send = (event: unknown) => controller.enqueue(encoder.encode(`data: ${JSON.stringify(event)}\n\n`));
        let text = "";
        let early = "";
        let refused = false;
        try {
          for await (const event of events) {
            if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
              text += event.delta.text;
              const fr = early ? null : earlyFrench(text);
              if (fr) {
                early = fr;
                send({ type: "fr", text: fr });
              }
            } else if (event.type === "message_delta" && event.delta.stop_reason === "refusal") {
              refused = true;
            }
          }
          if (refused) {
            send({ type: "done", reply: REFUSAL, rest: REFUSAL.french });
          } else {
            const reply = cleanReply(parseReply(text), learnerSaid);
            if (!reply.french && !reply.question) send({ type: "error", error: "tutor_unavailable" });
            else send({ type: "done", reply, rest: frenchAfter(early, reply.french) });
          }
        } catch (error) {
          send({ type: "error", error: errorCode(error).code });
        }
        controller.close();
      },
    });
    return new Response(stream, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-cache" },
    });
  }

  try {
    const response = await anthropic.beta.messages.create(request);

    if (response.stop_reason === "refusal") return json(REFUSAL);

    const text = response.content
      .filter((b) => b.type === "text")
      .map((b) => (b as { text: string }).text)
      .join("\n");

    const reply = cleanReply(parseReply(text), messages[messages.length - 1].content);
    // Never an empty bubble or a silent teacher.
    if (!reply.french && !reply.question) return json({ error: "tutor_unavailable" }, 502);
    return json(reply);
  } catch (error) {
    const { code, status } = errorCode(error);
    return json({ error: code }, status);
  }
});

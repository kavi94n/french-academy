// Supabase Edge Function: AI French tutor for Tamil speakers.
// Deploy:  supabase functions deploy ai-tutor
// Secret:  supabase secrets set ANTHROPIC_API_KEY=sk-ant-...
// Optional: supabase secrets set TUTOR_DAILY_LIMIT=50

import Anthropic from "npm:@anthropic-ai/sdk";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const LEVELS = ["A1", "A2", "B1", "B2"];
const MAX_HISTORY = 20;
const MAX_MESSAGE_CHARS = 1000;
const DAILY_LIMIT = Number(Deno.env.get("TUTOR_DAILY_LIMIT") ?? "50");

const anthropic = new Anthropic({ apiKey: Deno.env.get("ANTHROPIC_API_KEY") });

function systemPrompt(level: string, topic: string | null) {
  return `You are "Madame Claire", a warm, patient French conversation tutor on French Academy, a site that teaches French to Tamil speakers.

The learner's CEFR level is ${level}.${topic ? ` They are practising the topic: "${topic}".` : ""}

How to reply:
- Hold a natural spoken conversation in French, matched to the learner's level. At A1 use very short, simple sentences in the present tense and common words; at B2 speak naturally.
- Keep each French reply to 1-3 short sentences, because it is read aloud. End with a simple question so the learner keeps talking.
- If the learner writes in Tamil or English, answer in simple French anyway and help them say it in French.
- If the learner made a mistake, or if your French may be hard for them, add a short note in Tamil: the correction, or a translation of your reply.

Output format, exactly:
FR: <your French reply, plain text, no markdown>
TA: <optional short Tamil note; omit this line if nothing is needed>`;
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

type ChatMessage = { role: "user" | "assistant"; content: string };

function sanitizeHistory(raw: unknown): ChatMessage[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const messages = raw
    .slice(-MAX_HISTORY)
    .filter(
      (m) =>
        m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim() !== "",
    )
    .map((m) => ({
      role: m.role,
      content: m.content.slice(0, MAX_MESSAGE_CHARS),
    })) as ChatMessage[];

  // The conversation must start and end with the learner.
  while (messages.length && messages[0].role !== "user") messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return null;
  }
  return messages;
}

function parseReply(text: string) {
  const frMatch = text.match(/FR:\s*([\s\S]*?)(?:\n\s*TA:|$)/);
  const taMatch = text.match(/TA:\s*([\s\S]*)$/);
  const french = (frMatch ? frMatch[1] : text).trim();
  const tamil = taMatch ? taMatch[1].trim() : "";
  return { french, tamil };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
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

  // Daily usage cap.
  const { data: count, error: usageError } = await supabase.rpc("increment_tutor_usage");
  if (usageError) return json({ error: "Usage check failed" }, 500);
  if (count > DAILY_LIMIT) return json({ error: "daily_limit" }, 429);

  try {
    const response = await anthropic.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 1024, // replies are deliberately short (read aloud)
      output_config: { effort: "low" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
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

// Logique pure du tuteur (sans réseau ni Deno) : prompt système, nettoyage de l'historique,
// lecture de la réponse « FR: … / TA: … ». Partagée par la fonction ai-tutor (Deno) et par l'outil
// de comparaison des modèles scripts/tutor-eval.mjs (Node), pour que l'évaluation utilise
// EXACTEMENT les mêmes instructions que la production. Testée par scripts/test-functions.mjs.

export const LEVELS = ["A1", "A2", "B1", "B2"];
export const MAX_HISTORY = 20;
export const MAX_MESSAGE_CHARS = 1000;
// Réglages de la requête de production (repris par l'outil d'évaluation).
export const TUTOR_MAX_TOKENS = 4096;
export const TUTOR_EFFORT = "low";

export function systemPrompt(level: string, topic: string | null) {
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

export type ChatMessage = { role: "user" | "assistant"; content: string };

export function sanitizeHistory(raw: unknown): ChatMessage[] | null {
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

export function parseReply(text: string) {
  const frMatch = text.match(/FR:\s*([\s\S]*?)(?:\n\s*TA:|$)/);
  const taMatch = text.match(/TA:\s*([\s\S]*)$/);
  const french = (frMatch ? frMatch[1] : text).trim();
  const tamil = taMatch ? taMatch[1].trim() : "";
  return { french, tamil };
}

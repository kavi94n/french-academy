// Correction d'une phrase dite ou écrite par l'élève : le modèle répond avec UN objet JSON validé
// (has_error, original, corrected, explanation_ta, example_fr, reply_fr).
// Logique pure (sans réseau ni Deno) : consignes du modèle, validation de la demande et de la réponse,
// message de secours. Testée par scripts/test-functions.mjs.

import { LEVELS, MAX_MESSAGE_CHARS } from "./tutor.ts";

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.replace(/[\u0000-\u0008\u000b-\u001f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max) : "";

export type CorrectionRequest = { level: string; sentence: string };
export type CorrectionReply = {
  has_error: boolean;
  original: string;
  corrected: string;
  explanation_ta: string;
  example_fr: string;
  reply_fr: string;
};

export function validateCorrection(body: unknown): CorrectionRequest | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  const sentence = text(b.sentence, MAX_MESSAGE_CHARS + 1);
  if (!sentence || sentence.length > MAX_MESSAGE_CHARS) return null;
  return { level: LEVELS.includes(b.level as string) ? (b.level as string) : "A1", sentence };
}

export function correctionSystemPrompt(level: string) {
  return `You are "Madame Claire", a warm, patient French teacher on French Academy, a site that teaches French to Tamil speakers.
The learner (CEFR level ${level}) says ONE sentence. You check whether it is correct French and you answer with ONE JSON object only, no markdown, no text before or after.

JSON format:
{"has_error": true|false, "original": "<the learner's sentence, copied exactly>", "corrected": "<the learner's whole sentence corrected with the fewest changes; identical to original when there is no error>", "explanation_ta": "<short explanation of the MAIN error in Tamil; empty when there is no error>", "example_fr": "<another short French sentence that uses the same rule; empty when there is no error>", "reply_fr": "<1 to 3 short French sentences>"}

RULES:
- has_error is true only for a REAL mistake (tense, conjugation, gender, agreement, article, preposition, word order, wrong word). Ignore missing accents, capital letters and punctuation: the sentence comes from speech recognition.
- If the sentence is correct: has_error is false, "corrected" is identical to "original", "explanation_ta" and "example_fr" are empty. Never invent an error.
- If there is an error: "corrected" contains the whole corrected sentence. "explanation_ta" explains ONLY the main error in Tamil, in Tamil script, 1 to 3 short simple sentences adapted to level ${level}: (1) what was wrong, (2) the rule and WHY with the precise fact, (3) the correct form in « ». Each Tamil grammar term is followed by its French name in parentheses, e.g. ஆண்பால் (masculin). "example_fr" is a short French sentence that uses the same rule.
- "reply_fr" is French only, 1 to 3 short sentences adapted to level ${level}: briefly encourage or give the kind correction, then exactly ONE natural question to continue the conversation. Never ask several questions, never lecture.`;
}

// Nettoie et valide la réponse du modèle. null : JSON invalide (un nouvel essai est fait par l'appelant).
// Sans accents ni ponctuation, une « correction » identique à la phrase de l'élève n'est pas une correction.
function plain(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’`]/g, "'").replace(/[^\p{L}\p{N}']+/gu, " ").trim().toLowerCase();
}

export function cleanCorrection(raw: Record<string, unknown> | null, sentence: string): CorrectionReply | null {
  if (!raw || typeof raw.has_error !== "boolean") return null;
  const reply = text(raw.reply_fr, 400);
  if (!reply) return null;
  if (!raw.has_error) {
    // Phrase correcte : on n'invente aucune erreur.
    return { has_error: false, original: sentence, corrected: sentence, explanation_ta: "", example_fr: "", reply_fr: reply };
  }
  const corrected = text(raw.corrected, MAX_MESSAGE_CHARS);
  const explanation = text(raw.explanation_ta, 500);
  const example = text(raw.example_fr, 300);
  if (!corrected || plain(corrected) === plain(sentence)) return null;
  if (!explanation || !example) return null;
  return { has_error: true, original: sentence, corrected, explanation_ta: explanation, example_fr: example, reply_fr: reply };
}

export type TamilRule = { wrong: string; right: string; explanation_ta: string; example_fr: string };

// Explication tamoule pré-écrite (tamil-explanations.json) si la phrase de l'élève contient le mot
// faux « wrong » ET que la correction du modèle contient la forme correcte « right ».
// Comparaison sans accents, casse ni ponctuation, comme pour la reconnaissance vocale.
export function matchExplanation(rules: TamilRule[], original: string, corrected: string): { explanation_ta: string; example_fr: string } | null {
  const said = plain(original);
  const fixed = plain(corrected);
  for (const rule of Array.isArray(rules) ? rules : []) {
    const wrong = plain(text(rule?.wrong, 200));
    const right = plain(text(rule?.right, 200));
    if (wrong && right && said.includes(wrong) && fixed.includes(right)) {
      const explanation = text(rule.explanation_ta, 500);
      if (explanation) return { explanation_ta: explanation, example_fr: text(rule.example_fr, 300) };
    }
  }
  return null;
}

// Message de secours après le second JSON invalide : la conversation continue sans planter.
export function fallbackCorrection(sentence: string): CorrectionReply {
  return {
    has_error: false,
    original: sentence,
    corrected: sentence,
    explanation_ta: "",
    example_fr: "",
    reply_fr: "Désolée, j’ai eu du mal à bien lire ta phrase. Peux-tu la répéter, s’il te plaît ?",
  };
}

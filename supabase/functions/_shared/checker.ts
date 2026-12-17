// Analyses ponctuelles par le professeur IA (même modèle, même quota que la conversation) :
//   - « check » : une phrase écrite librement par l'élève (atelier de phrases) ;
//   - « write » : un texte court (atelier d'expression écrite).
// Logique pure (sans réseau ni Deno) : consignes du modèle, validation de la demande et de la réponse.
// Testée par scripts/test-functions.mjs.

import { LEVELS } from "./tutor.ts";

export const ERROR_TYPES = [
  "article", "preposition", "accord", "conjugaison", "temps", "ordre", "connecteur", "negation",
  "pronom", "vocabulaire", "orthographe", "ponctuation", "coherence", "consigne", "autre",
];
export const MAX_ANSWER_CHARS = 400;
export const MAX_TEXT_CHARS = 2500;
const MAX_TASK_CHARS = 400;

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.replace(/[\u0000-\u0008\u000b-\u001f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max) : "";
const lines = (value: unknown, max: number, count: number) =>
  Array.isArray(value) ? value.map((item) => text(item, max)).filter(Boolean).slice(0, count) : [];

export type CheckRequest = { level: string; task: string; given: string[]; models: string[]; answer: string };
export type WriteRequest = { level: string; task: string; minWords: number; maxWords: number; text: string };

export function validateCheck(body: unknown): CheckRequest | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  const answer = text(b.answer, MAX_ANSWER_CHARS + 1);
  const task = text(b.task, MAX_TASK_CHARS);
  if (!answer || answer.length > MAX_ANSWER_CHARS || !task) return null;
  return {
    level: LEVELS.includes(b.level as string) ? (b.level as string) : "A1",
    task,
    given: lines(b.given, 60, 12),
    models: lines(b.models, 300, 6),
    answer,
  };
}

export function validateWrite(body: unknown): WriteRequest | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  const raw = typeof b.text === "string" ? b.text.replace(/\r/g, "").trim() : "";
  const task = text(b.task, MAX_TASK_CHARS);
  if (!raw || raw.length > MAX_TEXT_CHARS || !task) return null;
  const num = (value: unknown, fallback: number) => (Number.isInteger(value) && (value as number) > 0 && (value as number) <= 400 ? (value as number) : fallback);
  return {
    level: LEVELS.includes(b.level as string) ? (b.level as string) : "A1",
    task,
    minWords: num(b.minWords, 20),
    maxWords: num(b.maxWords, 200),
    text: raw.replace(/[\u0000-\u0008\u000b-\u001f]/g, " "),
  };
}

const COMMON = `You are a careful French teacher on French Academy, a site for Tamil speakers. You analyse a learner's French.
- Every explanation ("ta" fields) is written in Tamil, in Tamil script, short and simple, adapted to the CEFR level. The French grammar term follows in parentheses, e.g. ஆண்பால் (masculin). French words you quote stay in French inside « ».
- Never invent errors: correct French is correct, even if it differs from the model answers.
- Error types: ${ERROR_TYPES.join(", ")}.
- Answer with ONE JSON object only, no markdown, no text before or after.`;

export function checkSystemPrompt(level: string) {
  return `${COMMON}

TASK: the learner (CEFR ${level}) wrote ONE sentence for an exercise. You receive JSON: task (the instruction), given (words that must be used, if any), models (some correct answers, not the only possible ones), answer (the learner's sentence).
Decide whether the answer is a correct, natural French sentence that does what the task asks (uses the imposed words, keeps the meaning). Many formulations are acceptable: accept any correct one. Ignore capital letters and the final punctuation mark. A missing accent is an "orthographe" error.
JSON format:
{"correct": true|false, "corrected": "<the learner's sentence with the fewest changes needed to be correct; identical if correct>", "errors": [{"type": "<error type>", "wrong": "<learner's words>", "right": "<corrected words>", "ta": "<rule in Tamil>"}], "example": "<another short French sentence that uses the same rule>", "example_ta": "<its Tamil translation>"}
At most 4 errors, the most important first. "errors" is [] when correct is true.`;
}

export function writeSystemPrompt(level: string) {
  return `${COMMON}

TASK: the learner (CEFR ${level}) wrote a short text for a writing task (DELF-style, but this is practice, not an official exam). You receive JSON: task, minWords, maxWords, text.
Correct it like a teacher: keep the learner's ideas and words; change only what is wrong or very unnatural. Judge grammar, spelling, conjugation, agreement, syntax, vocabulary, punctuation, connectors, coherence, structure and whether the task is done, at the level ${level} (do not expect B2 language from an A1 learner).
JSON format:
{"corrected": "<the whole corrected text, same paragraphs>", "errors": [{"type": "<error type>", "original": "<learner's words, copied exactly>", "correction": "<corrected words>", "ta": "<rule in Tamil>"}], "improvements": [{"fr": "<a better or richer French formulation the learner could use>", "ta": "<why, in Tamil>"}], "criteria": [{"id": "consigne"|"coherence"|"lexique"|"grammaire"|"orthographe", "score": <0-5>, "ta": "<one short Tamil comment>"}], "summary_ta": "<2 or 3 Tamil sentences: what is good, what to work on>"}
At most 15 errors (most important first), at most 3 improvements, exactly 5 criteria (each scored out of 5).`;
}

// Extrait le premier objet JSON du texte du modèle (il peut l'entourer de ```json … ```).
export function extractJson(raw: string): Record<string, unknown> | null {
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start === -1 || end <= start) return null;
  try {
    const value = JSON.parse(raw.slice(start, end + 1));
    return value && typeof value === "object" && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
}

const errorType = (value: unknown) => (ERROR_TYPES.includes(value as string) ? (value as string) : "autre");

export function cleanCheck(raw: Record<string, unknown> | null, answer: string) {
  if (!raw || typeof raw.correct !== "boolean") return null;
  const errors = (Array.isArray(raw.errors) ? raw.errors : []).slice(0, 4).map((item) => {
    const e = (item ?? {}) as Record<string, unknown>;
    return { type: errorType(e.type), wrong: text(e.wrong, 200), right: text(e.right, 200), ta: text(e.ta, 500) };
  }).filter((e) => e.ta);
  const corrected = text(raw.corrected, MAX_ANSWER_CHARS) || answer;
  return {
    // Juste : le modèle le dit ET il ne signale rien d'autre qu'un accent ou une ponctuation oubliés.
    correct: raw.correct && errors.every((e) => e.type === "orthographe" || e.type === "ponctuation"),
    corrected,
    errors,
    example: text(raw.example, 300),
    example_ta: text(raw.example_ta, 300),
  };
}

const CRITERIA = ["consigne", "coherence", "lexique", "grammaire", "orthographe"];

export function cleanWrite(raw: Record<string, unknown> | null) {
  if (!raw) return null;
  const corrected = typeof raw.corrected === "string" ? raw.corrected.replace(/\r/g, "").trim().slice(0, MAX_TEXT_CHARS * 2) : "";
  if (!corrected) return null;
  const errors = (Array.isArray(raw.errors) ? raw.errors : []).slice(0, 15).map((item) => {
    const e = (item ?? {}) as Record<string, unknown>;
    return { type: errorType(e.type), original: text(e.original, 300), correction: text(e.correction, 300), ta: text(e.ta, 500) };
  }).filter((e) => e.ta && e.original);
  const improvements = (Array.isArray(raw.improvements) ? raw.improvements : []).slice(0, 3).map((item) => {
    const e = (item ?? {}) as Record<string, unknown>;
    return { fr: text(e.fr, 300), ta: text(e.ta, 400) };
  }).filter((e) => e.fr);
  const byId = new Map((Array.isArray(raw.criteria) ? raw.criteria : []).map((item) => {
    const c = (item ?? {}) as Record<string, unknown>;
    return [c.id, c];
  }));
  const criteria = CRITERIA.map((id) => {
    const c = (byId.get(id) ?? {}) as Record<string, unknown>;
    const score = Number.isFinite(c.score) ? Math.max(0, Math.min(5, Math.round(c.score as number))) : 0;
    return { id, score, ta: text(c.ta, 300) };
  });
  return {
    corrected,
    errors,
    improvements,
    criteria,
    score: criteria.reduce((sum, c) => sum + c.score, 0), // note indicative sur 25
    summary_ta: text(raw.summary_ta, 800),
  };
}

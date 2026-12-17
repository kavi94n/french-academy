import supabase from '../supabase';
import { getSituation } from '../data/situations';

// The tutor stays off until the ai-tutor function is deployed with its secrets (paid Anthropic API:
// a decision for the project owner). Enable with VITE_TUTOR_ENABLED=true.
export const tutorEnabled = import.meta.env.VITE_TUTOR_ENABLED === 'true';

// Calls the `ai-tutor` Supabase Edge Function.
// messages: [{ role: 'user' | 'assistant', content: string }]
// Returns { french, tamil, correction, question } or { error: code }. Claire's turn is spoken in this
// order: `french` (reaction, kind correction), `tamil` (explanation), then `question` (always French, last).
// `correction`: the learner's sentence corrected by the tutor (empty when there was no mistake).
// onFrench (optional): streaming. Called once with Claire's French reaction as soon as the model has
// written it (about 2 s before the whole reply), so that she can start talking. The result then also
// has `early` (what onFrench received) and `rest` (the end of `french` still to say, often empty).
export async function askTutor({ messages, level, topic, scenario, onFrench }) {
  if (!tutorEnabled) return { error: 'tutor_disabled' };
  if (onFrench && canStream()) {
    const streamed = await askTutorStream({ messages, level, topic, scenario, onFrench });
    if (streamed) return streamed;
  }
  const { data, error } = await supabase.functions.invoke('ai-tutor', {
    body: { messages, level, topic, ...(scenario ? { scenario } : {}) }
  });

  if (error) {
    let code = 'tutor_unavailable';
    try {
      const body = await error.context?.json?.();
      if (body?.error) code = body.error;
    } catch {
      // Response body was not JSON.
    }
    return { error: code };
  }
  return toReply(data);
}

function toReply(data) {
  const reply = { french: data?.french ?? '', tamil: data?.tamil ?? '', correction: data?.correction ?? '', question: data?.question ?? '' };
  // Tamil explanation for the voice: its French words in Tamil script, so the Tamil voice says them the
  // French way (never shown).
  if (typeof data?.tamilSpoken === 'string' && data.tamilSpoken.trim()) reply.tamilSpoken = data.tamilSpoken.trim();
  // Never an empty bubble or a silent teacher.
  if (!reply.french && !reply.question) return { error: 'tutor_unavailable' };
  return reply;
}

// The whole streamed reply must arrive within this delay (the server gives up after 15 s).
export const STREAM_TIMEOUT_MS = 25_000;

const canStream = () => typeof fetch === 'function' && typeof TextDecoder === 'function' && typeof AbortController === 'function';

// Streaming request. null: not possible here (no session): the caller uses the usual request.
async function askTutorStream({ messages, level, topic, scenario, onFrench }) {
  const { data } = await supabase.auth.getSession();
  const token = data?.session?.access_token;
  if (!token) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), STREAM_TIMEOUT_MS);
  try {
    const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-tutor`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ messages, level, topic, ...(scenario ? { scenario } : {}), stream: true }),
      signal: controller.signal
    });
    if (!(response.headers.get('Content-Type') ?? '').includes('text/event-stream')) {
      // Refusal before the reply (daily limit…) or a server without streaming: an ordinary JSON answer.
      let body = null;
      try {
        body = await response.json();
      } catch {
        // Not JSON.
      }
      if (!response.ok) return { error: body?.error ?? 'tutor_unavailable' };
      return toReply(body);
    }
    return await readTutorStream(response, onFrench);
  } catch {
    return { error: 'tutor_unavailable' };
  } finally {
    clearTimeout(timer);
  }
}

// Reads the server's events: « fr » (Claire's French reaction, early), then « done » (the whole reply)
// or « error ». Once she has started talking, a cut reply keeps what she said (no error, no question).
export async function readTutorStream(response, onFrench) {
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let early = '';
  const partial = () => ({ french: early, tamil: '', correction: '', question: '', early, rest: '' });
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let cut;
      while ((cut = buffer.indexOf('\n\n')) !== -1) {
        const line = buffer.slice(0, cut).split('\n').find((l) => l.startsWith('data:'));
        buffer = buffer.slice(cut + 2);
        if (!line) continue;
        let event;
        try {
          event = JSON.parse(line.slice(5));
        } catch {
          continue;
        }
        if (event.type === 'fr' && !early && typeof event.text === 'string' && event.text.trim()) {
          early = event.text.trim();
          onFrench(early);
        } else if (event.type === 'done') {
          const reply = toReply(event.reply);
          if (reply.error) return early ? partial() : reply;
          return { ...reply, early, rest: early ? String(event.rest ?? '') : reply.french };
        } else if (event.type === 'error') {
          return early ? partial() : { error: event.error || 'tutor_unavailable' };
        }
      }
    }
  } catch {
    // Connection cut or delay exceeded.
  }
  Promise.resolve()
    .then(() => reader.cancel())
    .catch(() => {}); // already closed
  return early ? partial() : { error: 'tutor_unavailable' };
}

// Claire speaks first. Her opening line matches the level (and the topic of the lesson, if any); it is
// sent with the history so that she knows which question the learner is answering.
const OPENINGS = {
  A1: 'Bonjour ! Moi, c’est Claire. Je suis contente de te parler. Et toi, comment tu t’appelles ?',
  A2: 'Bonjour ! Je suis Claire, ta professeure de français. Comment tu t’appelles, et qu’est-ce que tu as fait aujourd’hui ?',
  B1: 'Bonjour ! Je m’appelle Claire. Avant de commencer, présente-toi un peu : pourquoi est-ce que tu apprends le français ?',
  B2: 'Bonjour ! Je suis Claire. J’aimerais d’abord mieux te connaître : qu’est-ce qui t’a donné envie de perfectionner ton français ?'
};

// scenario : simulation orale (data/situations.js) : la première réplique est celle du personnage.
export function openingFor(level, topic = '', scenario = null) {
  const situation = getSituation(scenario);
  if (situation) return situation.opening;
  const base = OPENINGS[level] ?? OPENINGS.A1;
  if (!topic) return base;
  const hello = level === 'A1' ? 'Bonjour ! Moi, c’est Claire.' : 'Bonjour ! Je suis Claire.';
  return `${hello} Aujourd’hui, on parle de « ${topic} ». ${level === 'A1' ? 'Comment tu t’appelles ?' : 'Pour commencer, comment tu t’appelles ?'}`;
}

// What the model sees of Claire's earlier turns: her French and her question (not the Tamil notes).
export function apiHistory(messages, max = 20) {
  const [first, ...rest] = messages;
  const opening = first?.role === 'assistant' ? [{ role: 'assistant', content: first.content }] : [];
  const turns = (opening.length ? rest : messages).map((m) => ({
    role: m.role,
    content: m.role === 'assistant' ? [m.content, m.question].filter(Boolean).join(' ') : m.content
  }));
  return [...opening, ...turns.slice(-max)];
}

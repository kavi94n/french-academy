// Révision espacée des mots (boîtes de Leitner) : table vocab_progress
// (migration 20261217000000_vocab_progress.sql). Élève connecté : le serveur décide (record_vocab_result).
// Mode bêta sans compte : même calcul ici, gardé dans ce navigateur (localStorage).
import supabase from '../supabase';
import { GUEST_EVENT, parseRows, readGuestRaw } from './guest-progress';

export const VOCAB_KEY = 'fa-beta-vocab-v1';
export const BOX_DAYS = [0, 1, 3, 7, 14, 30]; // comme le serveur
export const MASTERED_BOX = 4;
const RETRY_MINUTES = 10;

export const WORD_STATUS = {
  new: { ta: 'புதியது', icon: '🆕' },
  due: { ta: 'மீள்பார்வைக்கு', icon: '🔁' },
  learning: { ta: 'கற்றுக்கொண்டிருப்பது', icon: '📘' },
  mastered: { ta: 'தேர்ச்சி', icon: '✅' }
};

// Nouvelle ligne après une réponse (même règle que record_vocab_result).
export function nextState(row, correct, now = new Date()) {
  const box = correct ? Math.min((row?.box ?? 0) + 1, 5) : 0;
  const due = new Date(now.getTime() + (correct ? BOX_DAYS[box] * 86400000 : RETRY_MINUTES * 60000));
  return {
    word_key: row?.word_key,
    level: row?.level,
    box,
    due_at: due.toISOString(),
    correct: (row?.correct ?? 0) + (correct ? 1 : 0),
    wrong: (row?.wrong ?? 0) + (correct ? 0 : 1),
    updated_at: now.toISOString()
  };
}

// 'new' (jamais étudié) | 'due' (à réviser maintenant, dont les mots oubliés) | 'learning' | 'mastered'
export function wordStatus(row, now = new Date()) {
  if (!row) return 'new';
  if (new Date(row.due_at) <= now) return 'due';
  return row.box >= MASTERED_BOX ? 'mastered' : 'learning';
}

// Répartition des mots d'une liste : { new: [...], due: [...], learning: [...], mastered: [...] }.
// Les mots à réviser viennent dans l'ordre : oubliés (boîte 0) d'abord, puis les plus anciens.
export function classifyWords(words, rows, now = new Date()) {
  const byKey = new Map(rows.map((row) => [row.word_key, row]));
  const groups = { new: [], due: [], learning: [], mastered: [] };
  for (const word of words) groups[wordStatus(byKey.get(word.key), now)].push(word);
  groups.due.sort((a, b) => {
    const x = byKey.get(a.key);
    const y = byKey.get(b.key);
    return x.box - y.box || new Date(x.due_at) - new Date(y.due_at);
  });
  return groups;
}

// Mots d'une séance d'apprentissage : d'abord ceux à réviser, puis des nouveaux.
export function sessionWords(words, rows, size = 10, now = new Date()) {
  const groups = classifyWords(words, rows, now);
  return [...groups.due, ...groups.new, ...groups.learning].slice(0, size);
}

// --- Élève connecté (Supabase) ---

export async function fetchVocabProgress(level) {
  let query = supabase.from('vocab_progress').select('word_key, level, box, due_at, correct, wrong, updated_at');
  if (level) query = query.eq('level', level);
  const { data, error } = await query;
  return { data: data ?? [], error };
}

export async function recordVocabResult(key, correct) {
  const { data, error } = await supabase.rpc('record_vocab_result', { p_key: key, p_correct: Boolean(correct) });
  return { data: Array.isArray(data) ? data[0] ?? null : data, error };
}

// --- Visiteur (mode bêta) ---

export function readGuestVocab() {
  return parseRows(readGuestRaw(VOCAB_KEY));
}

export function recordGuestVocab(key, level, correct, now = new Date()) {
  const rows = readGuestVocab();
  const index = rows.findIndex((row) => row.word_key === key);
  const row = nextState(index === -1 ? { word_key: key, level } : rows[index], correct, now);
  if (index === -1) rows.push(row);
  else rows[index] = row;
  try {
    window.localStorage.setItem(VOCAB_KEY, JSON.stringify(rows.slice(-6000)));
  } catch {
    return { error: new Error('storage_unavailable'), data: null };
  }
  window.dispatchEvent(new Event(GUEST_EVENT));
  return { error: null, data: row };
}

// Carnet d'erreurs et révision au bon moment (table review_items, migration 20261130000000_review_items.sql).
// L'élève lit ses propres éléments (RLS) ; toutes les écritures passent par les fonctions du serveur,
// qui décident aussi des intervalles : boîte 1 = 1 jour, 2 = 3 jours, 3 = 7, 4 = 14, 5 = 30.
import supabase from '../supabase';
import { audioKey } from './audio-library.js';

export const LEVEL_CODES = ['A1', 'A2', 'B1', 'B2'];
export const MAX_BOX = 5;
export const BOX_DAYS = [0, 1, 3, 7, 14, 30];
export const SESSION_SIZE = 20;
const MAX_TEXT = 300;

const clip = (text) => {
  if (text == null) return null;
  const value = String(text).trim().slice(0, MAX_TEXT);
  return value || null;
};

// Réponse française utilisable en révision : des lettres latines et aucune lettre tamoule
// (un quiz dont la bonne réponse est en tamoul ne va pas dans le carnet).
export function isFrenchAnswer(text) {
  const value = String(text ?? '');
  return /[A-Za-zÀ-ÿ]/.test(value) && !/[\u0B80-\u0BFF]/.test(value);
}

// « word » jusqu'à 3 mots, « sentence » au-delà.
export function reviewKind(fr) {
  return String(fr).trim().split(/\s+/).filter(Boolean).length <= 3 ? 'word' : 'sentence';
}

// Paramètres de record_review_mistake, ou null si l'élément ne peut pas être enregistré.
export function mistakeParams({ level, lessonId, fr, ta, wrong }) {
  const id = Number(lessonId);
  if (!LEVEL_CODES.includes(level) || !Number.isInteger(id) || id < 1) return null;
  const answer = clip(fr);
  if (!answer || !isFrenchAnswer(answer)) return null;
  const source = `${level}-${id}`;
  return {
    p_key: `${source}:${audioKey(answer)}`,
    p_kind: reviewKind(answer),
    p_level: level,
    p_source: source,
    p_fr: answer,
    p_ta: clip(ta),
    p_wrong: clip(wrong)
  };
}

// Enregistre une erreur ; ne bloque jamais l'exercice (une erreur réseau est seulement renvoyée).
export async function recordMistake(input) {
  const params = mistakeParams(input);
  if (!params) return { error: null, skipped: true };
  const { error } = await supabase.rpc('record_review_mistake', params);
  return { error, skipped: false };
}

export async function fetchReviewItems() {
  const { data, error } = await supabase
    .from('review_items')
    .select('item_key, kind, level, source, fr, ta, last_wrong, box, due_at, mistakes, successes, created_at')
    .order('due_at', { ascending: true });
  return { data: data ?? [], error };
}

// Réponse pendant la révision → { box, due_at } décidés par le serveur.
export async function recordReviewResult(key, correct) {
  const { data, error } = await supabase.rpc('record_review_result', { p_key: key, p_correct: Boolean(correct) });
  return { data: Array.isArray(data) ? data[0] ?? null : data, error };
}

export async function removeReviewItem(key) {
  const { error } = await supabase.rpc('remove_review_item', { p_key: key });
  return { error };
}

// Éléments à revoir maintenant, les plus anciens d'abord, au plus `limit`.
export function dueItems(items, now = new Date(), limit = SESSION_SIZE) {
  return items
    .filter((item) => new Date(item.due_at) <= now)
    .sort((a, b) => new Date(a.due_at) - new Date(b.due_at))
    .slice(0, limit);
}

// Prochaine date de révision après maintenant (pour « rien à revoir aujourd'hui »), ou null.
export function nextDueDate(items, now = new Date()) {
  const future = items.map((item) => new Date(item.due_at)).filter((date) => date > now).sort((a, b) => a - b);
  return future[0] ?? null;
}

// { A1: [...], A2: [...], ... } dans l'ordre des niveaux, en omettant les niveaux vides.
export function groupByLevel(items) {
  return LEVEL_CODES.map((level) => [level, items.filter((item) => item.level === level)]).filter(([, list]) => list.length > 0);
}

// Message d'erreur en tamoul pour une écriture refusée.
export function reviewErrorMessage(error) {
  if (!error) return '';
  if (/review_item_limit/.test(String(error.message))) return 'உங்கள் தவறுகள் பட்டியல் நிறைந்துவிட்டது (3 000). சிலவற்றை நீக்குங்கள்.';
  if (/fetch|network|timeout|abort/i.test(String(error.message ?? error.name))) return 'இணைய இணைப்பில் சிக்கல். மீண்டும் முயலுங்கள்.';
  return 'சேமிக்க முடியவில்லை. சிறிது நேரம் கழித்து மீண்டும் முயலுங்கள்.';
}

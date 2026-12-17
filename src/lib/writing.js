// Atelier d'expression écrite : repérage des erreurs dans le texte de l'élève, et historique des textes
// corrigés (table writing_submissions, migration 20261217010000_writing_submissions.sql). Tant que
// cette table n'existe pas (ou pour un visiteur du mode bêta), l'historique est gardé dans ce navigateur.
import supabase from '../supabase';
import { parseRows, readGuestRaw } from './guest-progress';

export const WRITING_KEY = 'fa-writing-v1';
const MAX_LOCAL = 200;

// Découpe le texte en morceaux { text, error? } : chaque erreur signalée (error.original) est marquée
// à sa première apparition encore libre, pour montrer à l'élève SES propres mots fautifs.
export function highlightErrors(text, errors = []) {
  const marks = [];
  for (const error of errors) {
    const needle = String(error.original ?? '').trim();
    if (!needle) continue;
    let from = 0;
    let index = text.indexOf(needle, from);
    while (index !== -1 && marks.some((m) => index < m.end && index + needle.length > m.start)) {
      from = index + 1;
      index = text.indexOf(needle, from);
    }
    if (index !== -1) marks.push({ start: index, end: index + needle.length, error });
  }
  marks.sort((a, b) => a.start - b.start);
  const parts = [];
  let cursor = 0;
  for (const mark of marks) {
    if (mark.start > cursor) parts.push({ text: text.slice(cursor, mark.start) });
    parts.push({ text: text.slice(mark.start, mark.end), error: mark.error });
    cursor = mark.end;
  }
  if (cursor < text.length) parts.push({ text: text.slice(cursor) });
  return parts;
}

// Mention indicative sur 25 (inspirée des grilles DELF, pas une note officielle).
export function scoreLabel(score) {
  if (score >= 21) return 'மிக நன்று';
  if (score >= 16) return 'நன்று';
  if (score >= 12) return 'போதுமானது';
  return 'இன்னும் பயிற்சி தேவை';
}

// --- historique ---

function readLocal() {
  return parseRows(readGuestRaw(WRITING_KEY));
}

function saveLocal(row) {
  try {
    window.localStorage.setItem(WRITING_KEY, JSON.stringify([row, ...readLocal()].slice(0, MAX_LOCAL)));
    return true;
  } catch {
    return false;
  }
}

const missingTable = (error) => /PGRST202|PGRST205|42P01|42883|does not exist|Could not find/i.test(`${error?.code} ${error?.message}`);

// Textes de l'élève pour une unité, les plus récents d'abord : { rows, where: 'account' | 'device' }.
export async function fetchWritings(unitRef, { signedIn }) {
  const local = readLocal().filter((row) => row.unit_ref === unitRef);
  if (!signedIn) return { rows: local, where: 'device' };
  let data;
  let error;
  try {
    ({ data, error } = await supabase
      .from('writing_submissions')
      .select('id, level, unit_ref, body, correction, score, created_at')
      .eq('unit_ref', unitRef)
      .order('created_at', { ascending: false })
      .limit(20));
  } catch (caught) {
    error = caught; // hors connexion, client indisponible : l'historique de ce navigateur suffit
  }
  if (error) return { rows: local, where: 'device' };
  return { rows: [...(data ?? []), ...local].sort((a, b) => String(b.created_at).localeCompare(String(a.created_at))), where: 'account' };
}

// Enregistre un texte et sa correction ; dans le compte si possible, sinon dans ce navigateur.
export async function saveWriting({ level, unitRef, body, correction, score }, { signedIn }) {
  const row = { level, unit_ref: unitRef, body, correction, score, created_at: new Date().toISOString() };
  if (signedIn) {
    let error;
    try {
      ({ error } = await supabase.rpc('save_writing_submission', {
        p_level: level, p_ref: unitRef, p_body: body, p_correction: correction, p_score: score
      }));
    } catch (caught) {
      error = caught;
    }
    if (!error) return { where: 'account', error: null };
    // Table pas encore créée, ou réseau coupé : le texte est gardé dans ce navigateur.
    if (!missingTable(error) && !/fetch|network|is not a function/i.test(String(error?.message))) return { where: null, error };
  }
  return saveLocal(row) ? { where: 'device', error: null } : { where: null, error: new Error('storage_unavailable') };
}

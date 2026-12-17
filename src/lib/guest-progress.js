// Mode bêta, visiteur sans compte : sa progression (leçons terminées, tests, examens) est gardée dans
// ce navigateur (localStorage), jamais envoyée à Supabase. Les lignes ont la même forme que les tables
// lesson_progress et assessment_results : les pages les affichent sans rien changer.
// Le stockage peut être absent (navigation privée, iPhone) : rien ne plante, la progression n'est
// simplement pas gardée.

export const LESSONS_KEY = 'fa-beta-lessons-v1';
export const ASSESSMENTS_KEY = 'fa-beta-assessments-v1';
// Prévient les pages ouvertes (même onglet) qu'un résultat vient d'être enregistré.
export const GUEST_EVENT = 'fa-guest-progress';
const MAX_ATTEMPTS = 300;

export function readGuestRaw(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function parseRows(raw) {
  if (!raw) return [];
  try {
    const rows = JSON.parse(raw);
    return Array.isArray(rows) ? rows.filter((row) => row && typeof row === 'object') : [];
  } catch {
    return [];
  }
}

function write(key, rows) {
  try {
    window.localStorage.setItem(key, JSON.stringify(rows));
  } catch {
    return false;
  }
  window.dispatchEvent(new Event(GUEST_EVENT));
  return true;
}

const valid = (score, total) => Number.isFinite(score) && Number.isFinite(total) && total > 0 && score >= 0 && score <= total;

// Comme save_lesson_result côté serveur : seul le meilleur résultat est gardé.
export function saveGuestLessonResult({ level, lessonId, score, total }) {
  if (!valid(score, total)) return { error: new Error('invalid_score'), improved: false };
  const rows = parseRows(readGuestRaw(LESSONS_KEY));
  const index = rows.findIndex((row) => row.level === level && row.lesson_id === lessonId);
  const old = rows[index];
  if (old && old.score * total >= score * old.total) return { error: null, improved: false };
  if (old) rows.splice(index, 1);
  rows.unshift({ level, lesson_id: lessonId, score, total, completed_at: new Date().toISOString() });
  return write(LESSONS_KEY, rows) ? { error: null, improved: true } : { error: new Error('storage_unavailable'), improved: false };
}

// Mêmes seuils que save_assessment_result() (migration 20261129000000_assessment_results.sql) :
// test d'étape et unité 70 % ; examen 50 % et chaque épreuve au moins 20 % ; positionnement : null.
export function guestPassed(kind, score, total, skillScores) {
  if (kind === 'placement') return null;
  if (kind === 'level_exam') {
    const skills = Object.values(skillScores ?? {});
    return score * 100 >= 50 * total && skills.every((part) => !(part?.total > 0) || part.score * 100 >= 20 * part.total);
  }
  return score * 100 >= 70 * total;
}

// Comme save_assessment_result : chaque tentative est ajoutée (historique), la plus récente d'abord.
export function saveGuestAssessment({ kind, level, ref, score, total, skillScores = null, durationSeconds = null }) {
  if (!valid(score, total)) return { error: new Error('invalid_score'), passed: null, limitReached: false };
  const passed = guestPassed(kind, score, total, skillScores);
  const row = {
    kind, level, ref, score, total, skill_scores: skillScores, passed, duration_seconds: durationSeconds,
    created_at: new Date().toISOString()
  };
  const rows = [row, ...parseRows(readGuestRaw(ASSESSMENTS_KEY))].slice(0, MAX_ATTEMPTS);
  return write(ASSESSMENTS_KEY, rows)
    ? { error: null, passed, limitReached: false }
    : { error: new Error('storage_unavailable'), passed: null, limitReached: false };
}

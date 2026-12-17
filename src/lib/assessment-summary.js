// Synthèse des tentatives enregistrées (assessment_results) pour le tableau de bord. Fonctions pures :
// les lignes arrivent triées de la plus récente à la plus ancienne (fetchAssessmentResults).
import { STAGE_COUNT } from '../data/stages';

export const SUMMARY_SKILLS = ['co', 'ce', 'pe', 'po'];

// Dernière tentative de chaque exercice (même type, niveau et référence) : le bilan reflète le
// niveau actuel de l'élève, pas ses premiers essais.
export function latestByRef(results) {
  const latest = new Map();
  for (const row of results) {
    const key = `${row.kind}|${row.level}|${row.ref}`;
    if (!latest.has(key)) latest.set(key, row);
  }
  return [...latest.values()];
}

// Pourcentage par épreuve (écoute, lecture, écrit, oral), d'après les unités de compétences et les
// examens blancs. percent vaut null quand l'épreuve n'a encore aucun résultat.
export function skillSummary(results) {
  const sums = {};
  for (const row of latestByRef(results)) {
    if (!row.skill_scores) continue;
    for (const [key, value] of Object.entries(row.skill_scores)) {
      if (!SUMMARY_SKILLS.includes(key) || !value?.total) continue;
      sums[key] ??= { score: 0, total: 0, count: 0 };
      sums[key].score += value.score;
      sums[key].total += value.total;
      sums[key].count += 1;
    }
  }
  return SUMMARY_SKILLS.map((key) =>
    sums[key]
      ? { key, percent: Math.round((sums[key].score * 100) / sums[key].total), count: sums[key].count }
      : { key, percent: null, count: 0 }
  );
}

// Point fort et point à travailler : seulement avec au moins deux épreuves notées et un écart réel.
export function strengths(summary) {
  const known = summary.filter((item) => item.percent !== null);
  if (known.length < 2) return null;
  const sorted = [...known].sort((a, b) => b.percent - a.percent);
  const best = sorted[0];
  const weakest = sorted[sorted.length - 1];
  if (best.percent === weakest.percent) return null;
  return { best, weakest };
}

// Examens blancs d'un élève, par niveau : meilleure note, dernière note, réussite, tentatives.
export function examSummary(results) {
  const byLevel = new Map();
  for (const row of results) {
    if (row.kind !== 'level_exam' || !/-blanc-/.test(row.ref)) continue;
    const entry = byLevel.get(row.level) ?? { level: row.level, attempts: 0, best: null, latest: row, passed: false };
    entry.attempts += 1;
    if (!entry.best || row.score * entry.best.total > entry.best.score * row.total) entry.best = row;
    if (row.passed) entry.passed = true;
    byLevel.set(row.level, entry);
  }
  return ['A1', 'A2', 'B1', 'B2'].map((level) => byLevel.get(level)).filter(Boolean);
}

// Tests d'étape validés au moins une fois pour un niveau (sur STAGE_COUNT).
export function stagesPassed(results, level) {
  const refs = new Set(results.filter((row) => row.kind === 'stage' && row.level === level && row.passed).map((row) => row.ref));
  return { passed: refs.size, total: STAGE_COUNT };
}

import { SECTION_POINTS, EXAM_PASS_POINTS, SECTION_MIN_POINTS } from '../data/exam-catalog';

// Note d'une épreuve corrigée automatiquement, ramenée sur 25 (entier : le serveur n'accepte que
// des entiers).
export function toSectionPoints(score, total) {
  if (!total) return 0;
  return Math.round((score * SECTION_POINTS) / total);
}

// Note estimée d'une grille d'auto-évaluation : chaque critère vaut 0, la moitié ou tous ses points
// (réponse 0, 1 ou 2), le total est arrondi. null tant qu'un critère n'a pas de réponse.
export function gridPoints(grid, answers) {
  if (grid.some((_, index) => answers[index] === undefined)) return null;
  const sum = grid.reduce((total, criterion, index) => total + (criterion.points * answers[index]) / 2, 0);
  return Math.min(SECTION_POINTS, Math.round(sum));
}

export function gridMax(grid) {
  return grid.reduce((total, criterion) => total + criterion.points, 0);
}

// Résultat global selon la règle du DELF : 50/100 et au moins 5/25 par épreuve.
export function examOutcome(points) {
  const values = Object.values(points);
  const total = values.reduce((sum, value) => sum + value, 0);
  const eliminated = values.filter((value) => value < SECTION_MIN_POINTS).length;
  return { total, passed: total >= EXAM_PASS_POINTS && eliminated === 0, eliminated };
}

// Détail par épreuve pour save_assessment_result : { co: { score, total: 25 }, ... }.
export function examSkillScores(points) {
  return Object.fromEntries(Object.entries(points).map(([key, value]) => [key, { score: value, total: SECTION_POINTS }]));
}

// Clé de réponse unique dans une épreuve : exercice puis question.
export function answerKey(exerciseIndex, questionIndex) {
  return `${exerciseIndex}-${questionIndex}`;
}

export function countCorrect(exercises, answers) {
  let score = 0;
  let total = 0;
  exercises.forEach((exercise, e) => {
    exercise.questions.forEach((question, q) => {
      total += 1;
      if (answers[answerKey(e, q)] === question.answer) score += 1;
    });
  });
  return { score, total };
}

// Temps restant affiché « mm:ss » (jamais négatif).
export function formatClock(seconds) {
  const safe = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(safe / 60)).padStart(2, '0')}:${String(safe % 60).padStart(2, '0')}`;
}

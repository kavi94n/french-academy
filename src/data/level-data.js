// Assemblage des leçons d'un niveau, partagé par lessons.js (scripts) et levels/<niveau>.js (application).
import { getLessonVisuals } from './visuals';

// Leçons d'origine + leçons du programme (tableaux), triées par id.
export function mergeLevel(original, contentArrays) {
  return [...original, ...contentArrays.flat()].sort((a, b) => a.id - b.id);
}

// Leçons d'un niveau prêtes à afficher : couverture et illustrations résolues
// (les leçons du programme portent les leurs, les 44 d'origine les prennent dans visuals.js).
export function buildLevel(level, original, contentArrays) {
  return mergeLevel(original, contentArrays).map((lesson) => ({
    ...lesson,
    ...getLessonVisuals(level, lesson)
  }));
}

// Assemblage des leçons d'un niveau, partagé par lessons.js (scripts) et levels/<niveau>.js (application).
import { getLessonVisuals } from './visuals';

// Leçons d'origine + leçons du programme (tableaux), triées par id.
// `tamilNotes` (data/tamil-notes/<niveau>.js, par id) : notes contrastives pour les tamoulophones,
// ajoutées aux leçons concernées.
export function mergeLevel(original, contentArrays, tamilNotes = {}, enrichments = {}) {
  return [...original, ...contentArrays.flat()]
    .sort((a, b) => a.id - b.id)
    .map((lesson) => (tamilNotes[lesson.id] ? { ...lesson, tamilNotes: tamilNotes[lesson.id] } : lesson))
    // Enrichissement au format complet (data/enrichments/<niveau>.js) : objectifs, exemples, exercices…
    .map((lesson) => (enrichments[lesson.id] ? { ...lesson, ...enrichments[lesson.id] } : lesson));
}

// Leçons d'un niveau prêtes à afficher : couverture et illustrations résolues
// (les leçons du programme portent les leurs, les 44 d'origine les prennent dans visuals.js).
export function buildLevel(level, original, contentArrays, tamilNotes = {}, enrichments = {}) {
  return mergeLevel(original, contentArrays, tamilNotes, enrichments).map((lesson) => ({
    ...lesson,
    ...getLessonVisuals(level, lesson)
  }));
}

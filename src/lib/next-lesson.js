import { levels } from '../data/levels';
import { getOrderedLessons } from '../data/programme';
import { progressKey } from './progress';

// Prochaine leçon à faire : la première non terminée dans l'ordre du programme, en partant du
// niveau choisi par l'élève (puis les niveaux suivants). null si tout est terminé.
export function findNextLesson(progress, preferredLevel) {
  const startIndex = Math.max(0, levels.findIndex((item) => item.level === preferredLevel));
  for (const item of levels.slice(startIndex)) {
    const lesson = getOrderedLessons(item.level).find((candidate) => !progress?.[progressKey(item.level, candidate.id)]);
    if (lesson) return { level: item.level, lesson };
  }
  return null;
}

// Première leçon du parcours (A1), pour un visiteur qui commence sans compte.
export function firstLesson() {
  const lesson = getOrderedLessons('A1')[0];
  return lesson ? { level: 'A1', lesson } : null;
}

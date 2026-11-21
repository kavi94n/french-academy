// TOUTES les leçons, chargées d'un coup : réservé aux scripts et aux tests
// (check:content, test:db, test:security, génération de l'index).
// L'APPLICATION NE DOIT PAS IMPORTER CE FICHIER : il remettrait tout le contenu dans le bundle
// principal. Elle utilise lesson-catalog.js (index léger) et content-loader.js (contenu par niveau).
//
// Chaque leçon : explanation (tamoul), vocabulary (français → tamoul), quiz (answer = index de la bonne option).
import A1 from './original/a1';
import A2 from './original/a2';
import B1 from './original/b1';
import B2 from './original/b2';
import { mergeLevel } from './level-data';

// Programme lessons live in ./content/<level>-<section>.js (e.g. a1-grammaire.js),
// each exporting `default` an array of lessons. They are merged here by level.
const contentModules = import.meta.glob('./content/*.js', { eager: true });

function contentFor(level) {
  const prefix = `./content/${level.toLowerCase()}-`;
  return Object.entries(contentModules)
    .filter(([path]) => path.startsWith(prefix))
    .map(([, module]) => module.default);
}

export const lessonsByLevel = {
  A1: mergeLevel(A1, contentFor('A1')),
  A2: mergeLevel(A2, contentFor('A2')),
  B1: mergeLevel(B1, contentFor('B1')),
  B2: mergeLevel(B2, contentFor('B2'))
};

export function getLessons(level) {
  return lessonsByLevel[level] ?? [];
}

export function getLesson(level, lessonId) {
  return getLessons(level).find((lesson) => lesson.id === Number(lessonId)) ?? null;
}

export const totalLessonCount = Object.values(lessonsByLevel).reduce(
  (sum, list) => sum + list.length,
  0
);

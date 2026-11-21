// Index léger des leçons (id, title, french, description, cover), toujours chargé.
// Généré par `npm run build:index` à partir du contenu complet ; check:content vérifie qu'il est à jour.
// Pour le contenu complet d'une leçon (explications, vocabulaire, quiz), voir content-loader.js.
import lessonIndex from './lesson-index.json';

export function getLessonSummaries(level) {
  return lessonIndex[level] ?? [];
}

export function getLessonSummary(level, lessonId) {
  return getLessonSummaries(level).find((lesson) => lesson.id === Number(lessonId)) ?? null;
}

export const totalLessonCount = Object.values(lessonIndex).reduce((sum, list) => sum + list.length, 0);

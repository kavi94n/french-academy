// Chargement à la demande du contenu complet d'un niveau (explications, vocabulaire, quiz, illustrations).
// Chaque niveau est un fichier séparé du bundle : la page d'accueil, la liste des cours et le tableau
// de bord n'utilisent que l'index léger (lesson-catalog.js).
//
// La promesse est mise en cache par niveau, ce qu'exige `use()` de React : un composant qui appelle
// `use(loadLevelLessons('A1'))` reçoit toujours la même promesse.
const loaders = {
  A1: () => import('./levels/a1.js'),
  A2: () => import('./levels/a2.js'),
  B1: () => import('./levels/b1.js'),
  B2: () => import('./levels/b2.js')
};

const cache = new Map();

export function loadLevelLessons(level) {
  const load = loaders[level];
  if (!load) return Promise.resolve([]);
  if (!cache.has(level)) {
    const promise = load().then(
      (module) => module.default,
      (error) => {
        cache.delete(level); // un échec réseau ne doit pas bloquer les essais suivants
        throw error;
      }
    );
    cache.set(level, promise);
  }
  return cache.get(level);
}

export async function loadLesson(level, lessonId) {
  const lessons = await loadLevelLessons(level);
  return lessons.find((lesson) => lesson.id === Number(lessonId)) ?? null;
}

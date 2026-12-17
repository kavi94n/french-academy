// Chargement à la demande du contenu complet d'un niveau (explications, vocabulaire, quiz, illustrations).
// Chaque niveau est un fichier séparé du bundle : la page d'accueil, la liste des cours et le tableau
// de bord n'utilisent que l'index léger (lesson-catalog.js).
//
// La promesse est mise en cache par niveau, ce qu'exige `use()` de React : un composant qui appelle
// `use(loadLevelLessons('A1'))` reçoit toujours la même promesse.
//
// Un échec reste en cache : `use()` relit alors la même promesse rejetée et transmet l'erreur au
// composant d'erreur (au lieu de relancer le téléchargement en boucle, par exemple hors connexion).
// Le bouton « réessayer » appelle forgetFailedLevel() pour autoriser un nouveau téléchargement.
//
// Les rubriques du format complet (data/enrichments/<niveau>/<id>.js) sont un fichier par leçon,
// chargé par loadEnrichment() seulement quand cette leçon est ouverte : le fichier du niveau reste
// léger même quand toutes les leçons sont complètes. Même cache et même règle d'échec.
export function createContentLoader(loaders, enrichmentLoaders = {}) {
  const cache = new Map();
  const failed = new Set();

  function cached(key, load) {
    if (!cache.has(key)) {
      const promise = load().then(
        (module) => module.default,
        (error) => {
          failed.add(key);
          throw error;
        }
      );
      cache.set(key, promise);
    }
    return cache.get(key);
  }

  function loadLevelLessons(level) {
    const load = loaders[level];
    if (!load) return Promise.resolve([]);
    return cached(level, load);
  }

  // Enrichissement d'une leçon, ou null si elle n'en a pas (aucun téléchargement dans ce cas).
  function loadEnrichment(level, lessonId) {
    const key = `${String(level).toLowerCase()}/${Number(lessonId)}`;
    const load = enrichmentLoaders[`./enrichments/${key}.js`];
    if (!load) {
      if (!cache.has(key)) cache.set(key, Promise.resolve(null));
      return cache.get(key);
    }
    return cached(key, load);
  }

  // « Réessayer » : oublie l'échec du niveau et celui des enrichissements de ce niveau.
  function forgetFailedLevel(level) {
    const prefix = `${String(level).toLowerCase()}/`;
    for (const key of [...failed]) {
      if (key === level || key.startsWith(prefix)) {
        failed.delete(key);
        cache.delete(key);
      }
    }
  }

  // Leçon complète : contenu du niveau + son enrichissement éventuel (même fusion que level-data.js).
  async function loadLesson(level, lessonId) {
    const lessons = await loadLevelLessons(level);
    const lesson = lessons.find((item) => item.id === Number(lessonId)) ?? null;
    if (!lesson) return null;
    const enrichment = await loadEnrichment(level, lesson.id);
    return enrichment ? { ...lesson, ...enrichment } : lesson;
  }

  return { loadLevelLessons, loadEnrichment, forgetFailedLevel, loadLesson };
}

const contentLoader = createContentLoader(
  {
    A1: () => import('./levels/a1.js'),
    A2: () => import('./levels/a2.js'),
    B1: () => import('./levels/b1.js'),
    B2: () => import('./levels/b2.js')
  },
  import.meta.glob('./enrichments/*/*.js')
);

export const { loadLevelLessons, loadEnrichment, forgetFailedLevel, loadLesson } = contentLoader;

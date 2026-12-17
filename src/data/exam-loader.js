// Chargement à la demande des examens blancs (data/exams/<niveau>.js), promesse mise en cache pour
// use() de React. En cas d'échec (hors connexion), null et cache vidé : la page propose de réessayer.
const modules = import.meta.glob('./exams/*.js');
const cache = new Map();

export function loadExams(level) {
  const path = `./exams/${String(level).toLowerCase()}.js`;
  if (!cache.has(path)) {
    const load = modules[path];
    cache.set(
      path,
      (load ? load().then((module) => module.default) : Promise.resolve([])).catch(() => {
        cache.delete(path);
        return null;
      })
    );
  }
  return cache.get(path);
}

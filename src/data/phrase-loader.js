// Chargement à la demande des séries « construire des phrases » (data/phrases/<niveau>.js).
// Promesse en cache (pour use() de React) ; en cas d'échec (hors connexion) : null, et le cache est vidé.
const modules = import.meta.glob('./phrases/*.js');
const cache = new Map();

export function loadPhraseSeries(level) {
  const path = `./phrases/${String(level).toLowerCase()}.js`;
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

// Chargement à la demande de la banque de vocabulaire d'un niveau (data/vocab/<niveau>.js), mots dépliés
// (article, pluriel…). Promesse en cache pour use() ; null en cas d'échec (le cache est vidé).
import { expandLevel } from '../lib/vocab';

const modules = import.meta.glob('./vocab/*.js');
const cache = new Map();

export function loadVocab(level) {
  const path = `./vocab/${String(level).toLowerCase()}.js`;
  if (!cache.has(path)) {
    const load = modules[path];
    cache.set(
      path,
      (load ? load().then((module) => expandLevel(module.default)) : Promise.resolve([])).catch(() => {
        cache.delete(path);
        return null;
      })
    );
  }
  return cache.get(path);
}

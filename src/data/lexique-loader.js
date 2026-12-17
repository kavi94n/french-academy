// Chargement à la demande du lexique d'un niveau (data/lexique/<niveau>.json, généré par
// npm run build:lexique), promesse mise en cache pour use() de React. En cas d'échec (hors
// connexion), null et cache vidé : la page propose de réessayer.
const modules = import.meta.glob('./lexique/*.json');
const cache = new Map();

export function loadLexique(level) {
  const path = `./lexique/${String(level).toLowerCase()}.json`;
  if (!cache.has(path)) {
    const load = modules[path];
    cache.set(
      path,
      (load ? load().then((module) => module.default) : Promise.resolve(null)).catch(() => {
        cache.delete(path);
        return null;
      })
    );
  }
  return cache.get(path);
}

// Recherche sans accents ni majuscules, en français comme en tamoul.
export function normalizeSearch(text) {
  return String(text ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’‘]/g, "'").toLowerCase().trim();
}

export function filterWords(words, { query = '', theme = 'all' } = {}) {
  const q = normalizeSearch(query);
  return words.filter((word) => {
    if (theme !== 'all' && word.t !== theme) return false;
    if (!q) return true;
    return normalizeSearch(word.fr).includes(q) || normalizeSearch(word.ta).includes(q) || normalizeSearch(word.note).includes(q);
  });
}

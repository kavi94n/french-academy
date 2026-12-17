// Carnet « என் சொற்கள் » (mes mots) : les mots que l'élève garde depuis la fiche d'un mot touché,
// pour les revoir en cartes. Conservé dans ce navigateur seulement (localStorage), jamais envoyé.
const KEY = 'fa-word-notebook';
const EVENT = 'fa-word-notebook-change';
export const MAX_WORDS = 500;

export const wordKey = (fr) => String(fr).normalize('NFC').trim().toLowerCase();

export function getWords() {
  try {
    const list = JSON.parse(window.localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(list) ? list.filter((item) => item && typeof item.fr === 'string' && typeof item.ta === 'string') : [];
  } catch {
    return [];
  }
}

function save(list) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    return false; // stockage plein ou interdit (navigation privée) : rien n'est gardé
  }
  window.dispatchEvent(new Event(EVENT));
  return true;
}

export const hasWord = (fr) => getWords().some((item) => wordKey(item.fr) === wordKey(fr));

// Ajoute un mot en tête du carnet (le plus récent d'abord). Un mot déjà présent n'est pas dupliqué.
export function addWord({ fr, ta, kind }) {
  if (!fr || !ta) return false;
  const others = getWords().filter((item) => wordKey(item.fr) !== wordKey(fr));
  return save([{ fr: fr.trim(), ta: ta.trim(), kind: kind ?? 'word', added: new Date().toISOString() }, ...others].slice(0, MAX_WORDS));
}

export function removeWord(fr) {
  return save(getWords().filter((item) => wordKey(item.fr) !== wordKey(fr)));
}

// Prévient quand le carnet change (dans cet onglet ou un autre). Renvoie la fonction de désabonnement.
export function subscribeWords(listener) {
  const onStorage = (event) => {
    if (event.key === null || event.key === KEY) listener();
  };
  window.addEventListener(EVENT, listener);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(EVENT, listener);
    window.removeEventListener('storage', onStorage);
  };
}

// Mode « je lis difficilement » (எளிதாகப் படிக்கும் முறை), mémorisé dans ce navigateur :
// texte plus aéré, ligne mise en valeur, et boutons pour écouter aussi les explications tamoules.
const KEY = 'fa-easy-reading';
const listeners = new Set();
let current = null;

export function getEasyReading() {
  if (current === null) {
    try {
      current = window.localStorage.getItem(KEY) === 'on';
    } catch {
      current = false;
    }
  }
  return current;
}

export function setEasyReading(on) {
  current = Boolean(on);
  try {
    window.localStorage.setItem(KEY, current ? 'on' : 'off');
  } catch {
    // non mémorisé : s'applique quand même pour cette visite
  }
  listeners.forEach((listener) => listener(current));
}

export function subscribeEasyReading(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Pour les tests : oublie la valeur en mémoire.
export function resetEasyReadingCache() {
  current = null;
}

// Taille du texte des leçons choisie par l'élève (mémorisée dans ce navigateur), partagée par toute l'application.
export const TEXT_SIZES = ['normal', 'large', 'xlarge'];
const TEXT_SIZE_KEY = 'fa-text-size';
const listeners = new Set();
let current = null;

export function getTextSize() {
  if (!current) {
    try {
      const stored = window.localStorage.getItem(TEXT_SIZE_KEY);
      current = TEXT_SIZES.includes(stored) ? stored : 'normal';
    } catch {
      current = 'normal';
    }
  }
  return current;
}

export function setTextSize(size) {
  if (!TEXT_SIZES.includes(size)) return;
  current = size;
  try {
    window.localStorage.setItem(TEXT_SIZE_KEY, size);
  } catch {
    // non mémorisé : s'applique quand même pour cette visite
  }
  listeners.forEach((listener) => listener(size));
}

// step : +1 (plus grand) ou -1 (plus petit), borné aux tailles disponibles.
export function stepTextSize(step) {
  const index = TEXT_SIZES.indexOf(getTextSize());
  const next = TEXT_SIZES[Math.min(TEXT_SIZES.length - 1, Math.max(0, index + step))];
  setTextSize(next);
  return next;
}

export function subscribeTextSize(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Pour les tests : oublie la valeur en mémoire.
export function resetTextSizeCache() {
  current = null;
}

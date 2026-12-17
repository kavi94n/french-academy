import { useMemo, useSyncExternalStore } from 'react';
import { GUEST_EVENT, parseRows, readGuestRaw } from '../lib/guest-progress';

function subscribe(onChange) {
  window.addEventListener(GUEST_EVENT, onChange);
  window.addEventListener('storage', onChange); // autre onglet
  return () => {
    window.removeEventListener(GUEST_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

// Lignes gardées dans ce navigateur (mode bêta, visiteur), relues dès qu'un résultat est enregistré.
// `enabled` false : aucune lecture, liste vide.
export function useGuestRows(key, enabled) {
  const raw = useSyncExternalStore(subscribe, () => (enabled ? readGuestRaw(key) : null), () => null);
  return useMemo(() => parseRows(raw), [raw]);
}

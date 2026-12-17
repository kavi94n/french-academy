import { useCallback, useContext } from 'react';
import { AuthContext } from '../context/auth-context';
import { ReviewSourceContext } from '../lib/review-context';
import { recordMistake } from '../lib/review';

// Fonction qui note une erreur d'exercice dans le carnet : seulement pour un élève connecté, dans une
// leçon. Elle ne bloque jamais l'exercice et ne montre aucune erreur réseau (l'élève continue).
export function useReviewRecorder() {
  const user = useContext(AuthContext)?.user ?? null;
  const source = useContext(ReviewSourceContext);
  return useCallback(
    ({ fr, ta, wrong }) => {
      if (!user || !source) return false;
      recordMistake({ ...source, fr, ta, wrong }).catch(() => {});
      return true;
    },
    [user, source]
  );
}

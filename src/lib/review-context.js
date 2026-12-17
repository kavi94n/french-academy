import { createContext } from 'react';

// Leçon en cours ({ level, lessonId }) pour les exercices qui enregistrent les erreurs dans le carnet.
// Hors d'une leçon (valeur null), rien n'est enregistré.
export const ReviewSourceContext = createContext(null);

import { PASS_MARK, PLACEMENT_LEVELS, PLACEMENT_QUESTIONS } from '../data/placement';

// Mélange (Fisher-Yates). `random` est injectable pour les tests.
export function shuffle(list, random = Math.random) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const correctOption = (question) => question.options[0];

// scores : { A1: 5, A2: 3 } (niveaux terminés seulement).
// Renvoie { done: false, next: 'B1' } tant qu'il faut continuer, ou { done: true, level }.
// Un niveau réussi (≥ PASS_MARK) mène au suivant ; le premier niveau non réussi est le niveau conseillé.
export function placementStep(scores) {
  for (const level of PLACEMENT_LEVELS) {
    if (scores[level] === undefined) return { done: false, next: level };
    if (scores[level] < PASS_MARK) return { done: true, level, passedAll: false };
  }
  return { done: true, level: PLACEMENT_LEVELS.at(-1), passedAll: true };
}

export function questionsFor(level, random = Math.random) {
  return PLACEMENT_QUESTIONS[level].map((question) => ({ ...question, shuffled: shuffle(question.options, random) }));
}

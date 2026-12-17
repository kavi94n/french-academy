import SCENES from '../data/real-life';
import CULTURE from '../data/culture';
import { shuffle } from './placement';

// Parcours « vie réelle » : liste des scènes, recherche, scène suivante, jeu de rôle.
export const SCENARIOS = SCENES;

export const getScenario = (id) => SCENARIOS.find((scene) => scene.id === id) ?? null;

export function nextScenario(scene) {
  const index = SCENARIOS.indexOf(scene);
  return index >= 0 ? SCENARIOS[index + 1] ?? null : null;
}

// Tout le dialogue en français (pour l'écouter en entier).
export const sceneText = (scene) => scene.lines.map((line) => line.fr).join(' ');

export const learnerLines = (scene) => scene.lines.filter((line) => line.who === 'learner');

export const cultureTopic = (scene) => CULTURE.find((topic) => topic.id === scene.culture) ?? null;

// Étapes du jeu de rôle : chaque réplique de l'élève qui a des réponses fausses.
// `before` = la réplique de l'autre personne juste avant (null si l'élève commence).
// `options` = bonne réponse + réponses fausses, mélangées (`random` injectable pour les tests).
export function rolePlaySteps(scene, random = Math.random) {
  return scene.lines.flatMap((line, index) => {
    if (line.who !== 'learner' || !line.wrong) return [];
    const previous = scene.lines[index - 1];
    return [{
      index,
      before: previous && previous.who === 'partner' ? previous : null,
      answer: line.fr,
      ta: line.ta,
      why: line.why,
      options: shuffle([line.fr, ...line.wrong], random)
    }];
  });
}

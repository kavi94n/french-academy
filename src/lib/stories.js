import storiesA1 from '../data/stories/a1';
import scenesA1 from '../data/stories/a1-scenes';
import storiesA2 from '../data/stories/a2';
import storiesB1 from '../data/stories/b1';
import storiesB2 from '../data/stories/b2';

// Histoires graduées : liste, recherche par identifiant, texte complet (pour l'écoute en entier).
// Les « scènes » (scene: true) ont une image par phrase : modes Écouter / Lire / Répéter et jeu d'ordre.
export const STORIES = [...storiesA1, ...scenesA1, ...storiesA2, ...storiesB1, ...storiesB2];

export const getStory = (id) => STORIES.find((story) => story.id === id) ?? null;

export const storyText = (story) => story.sentences.map((sentence) => sentence.fr).join(' ');

export function nextStory(story) {
  const index = STORIES.indexOf(story);
  return index >= 0 ? STORIES[index + 1] ?? null : null;
}

export const isScene = (story) => Boolean(story?.scene) && story.sentences.every((sentence) => sentence.img);

// Lecture phrase par phrase (mode « Écouter ») : chaque phrase est lue par speakFrench (fichiers
// audio enregistrés quand ils existent, sinon voix du navigateur), onLine(index) avant chaque phrase.
// Renvoie stop(). Un arrêt n'appelle ni onLine ni onEnd ensuite.
export function playSentences(sentences, { speak, mode = 'slow', pauseMs = 700, from = 0, onLine, onEnd } = {}) {
  let stopped = false;
  let timer = null;
  const play = (index) => {
    if (stopped) return;
    if (index >= sentences.length) {
      onEnd?.();
      return;
    }
    onLine?.(index);
    const started = speak(sentences[index].fr, {
      mode,
      onEnd: () => {
        if (stopped) return;
        timer = setTimeout(() => play(index + 1), pauseMs);
      }
    });
    // Aucune voix disponible : on s'arrête tout de suite, sans boucle.
    if (!started && !stopped) {
      stopped = true;
      onEnd?.({ noVoice: true });
    }
  };
  play(from);
  return () => {
    stopped = true;
    clearTimeout(timer);
  };
}

// Jeu « remettre dans l'ordre » : vrai si `index` est bien la prochaine phrase attendue.
export const isNextInOrder = (placed, index) => index === placed.length;

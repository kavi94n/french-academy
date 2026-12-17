import storiesA1 from '../data/stories/a1';
import storiesA2 from '../data/stories/a2';
import storiesB1 from '../data/stories/b1';
import storiesB2 from '../data/stories/b2';

// Histoires graduées : liste, recherche par identifiant, texte complet (pour l'écoute en entier).
export const STORIES = [...storiesA1, ...storiesA2, ...storiesB1, ...storiesB2];

export const getStory = (id) => STORIES.find((story) => story.id === id) ?? null;

export const storyText = (story) => story.sentences.map((sentence) => sentence.fr).join(' ');

export function nextStory(story) {
  const index = STORIES.indexOf(story);
  return index >= 0 ? STORIES[index + 1] ?? null : null;
}

// Feuille de relecture (page /relecture, en développement seulement) : tout le contenu à relire,
// rangé dans l'ordre du kit de la bêta, avec la liste des éléments déjà vérifiés (dans ce navigateur).
import CULTURE from '../data/culture';
import CORE from '../data/glossary-core';
import { PLACEMENT_LEVELS, PLACEMENT_QUESTIONS } from '../data/placement';
import { SCENARIOS } from './real-life';
import { STORIES } from './stories';

const KEY = 'fa-review-checked';

export function getChecked() {
  try {
    return new Set(JSON.parse(window.localStorage.getItem(KEY) ?? '[]'));
  } catch {
    return new Set();
  }
}

export function saveChecked(set) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify([...set]));
  } catch {
    // non mémorisé : la coche vaut pour cette visite
  }
}

// Un élément : { key, where, fr?, ta: [textes tamouls], options?: [choix français] }.
export function placementItems() {
  return PLACEMENT_LEVELS.flatMap((level) => PLACEMENT_QUESTIONS[level].map((question) => ({
    key: `placement:${question.id}`,
    where: `Test de niveau ${level}`,
    fr: question.fr ?? question.text,
    ta: [question.ta, question.explain].filter(Boolean),
    options: question.options
  })));
}

export function lessonItems(lessons) {
  return lessons.flatMap((lesson) => [
    { key: `lesson:A1-${lesson.id}:title`, where: `Leçon A1-${lesson.id}`, fr: lesson.french, ta: [lesson.title, lesson.description].filter(Boolean) },
    ...(lesson.explanation ?? []).map((paragraph, index) => ({
      key: `lesson:A1-${lesson.id}:exp${index}`, where: `Leçon A1-${lesson.id} · explication`, ta: [paragraph]
    })),
    ...(lesson.vocabulary ?? []).map((item, index) => ({
      key: `lesson:A1-${lesson.id}:voc${index}`, where: `Leçon A1-${lesson.id} · vocabulaire`, fr: item.fr, ta: [item.ta]
    }))
  ]);
}

export function storyItems() {
  return STORIES.flatMap((story) => [
    ...story.sentences.map((sentence, index) => ({
      key: `story:${story.id}:${index}`, where: `Histoire ${story.level} · ${story.title.fr}`, fr: sentence.fr, ta: [sentence.ta]
    })),
    { key: `story:${story.id}:note`, where: `Histoire ${story.level} · ${story.title.fr} · note`, ta: [story.note] },
    ...story.questions.map((question, index) => ({
      key: `story:${story.id}:q${index}`, where: `Histoire ${story.level} · ${story.title.fr} · question`, ta: [question.prompt], options: question.options
    }))
  ]);
}

export function glossaryItems() {
  return Object.entries(CORE).map(([word, entry]) => ({
    key: `glossary:${word}`, where: 'Dictionnaire · mots de base', fr: word, ta: [entry.ta, entry.note].filter(Boolean)
  }));
}

export function cultureItems() {
  return CULTURE.flatMap((topic) => [
    ...topic.text.map((paragraph, index) => ({ key: `culture:${topic.id}:t${index}`, where: `Culture · ${topic.title.fr}`, ta: [paragraph] })),
    { key: `culture:${topic.id}:compare`, where: `Culture · ${topic.title.fr} · comparaison`, ta: [topic.compare] },
    ...topic.phrases.map((phrase, index) => ({
      key: `culture:${topic.id}:p${index}`, where: `Culture · ${topic.title.fr} · phrase`, fr: phrase.fr, ta: [phrase.ta]
    })),
    { key: `culture:${topic.id}:fact`, where: `Culture · ${topic.title.fr} · le saviez-vous`, ta: [topic.fact] }
  ]);
}

export function realLifeItems() {
  return SCENARIOS.flatMap((scene) => [
    { key: `vie:${scene.id}:goal`, where: `Vie réelle · ${scene.title.fr}`, fr: scene.title.fr, ta: [scene.title.ta, scene.goal] },
    ...scene.lines.map((line, index) => ({
      key: `vie:${scene.id}:l${index}`, where: `Vie réelle · ${scene.title.fr} · dialogue`, fr: line.fr,
      ta: [line.ta, line.why, line.wrong && `Réponses fausses : ${line.wrong.join(' / ')}`].filter(Boolean)
    })),
    ...scene.phrases.map((phrase, index) => ({
      key: `vie:${scene.id}:p${index}`, where: `Vie réelle · ${scene.title.fr} · phrase`, fr: phrase.fr, ta: [phrase.ta]
    })),
    { key: `vie:${scene.id}:tip`, where: `Vie réelle · ${scene.title.fr} · conseil`, ta: [scene.tip] }
  ]);
}

// Texte envoyé avec un signalement : d'où vient l'élément, puis la phrase (300 caractères au plus).
export const reportExcerpt = (item) => `[${item.where}] ${item.fr ?? item.ta[0]}`.slice(0, 300);

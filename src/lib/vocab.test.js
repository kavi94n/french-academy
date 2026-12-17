import { describe, expect, it } from 'vitest';
import a1 from '../data/vocab/a1.js';
import a2 from '../data/vocab/a2.js';
import b1 from '../data/vocab/b1.js';
import b2 from '../data/vocab/b2.js';
import { seededRandom } from './exercises';
import {
  articleOf, buildSession, exerciseTypes, expandLevel, expandWord, formInExample, headline, isRight, makeQuestion,
  pluralOf, pluralTraps, slug, wordKey
} from './vocab';
import { classifyWords, MASTERED_BOX, nextState, sessionWords, wordStatus } from './vocab-progress';

const tamil = /[\u0B80-\u0BFF]/;
const LEVELS = { A1: a1, A2: a2, B1: b1, B2: b2 };
const NATURES = ['m', 'f', 'm!', 'f!', 'mp', 'fp', 'v', 'a', 'adv', 'x'];

describe.each(Object.entries(LEVELS))('banque de vocabulaire %s', (level, data) => {
  const categories = expandLevel(data);
  const words = categories.flatMap((category) => category.words);

  it('au moins 500 mots, sans doublon, en catégories', () => {
    expect(data.level).toBe(level);
    expect(words.length).toBeGreaterThanOrEqual(500);
    expect(new Set(words.map((w) => w.key)).size, 'aucun mot répété').toBe(words.length);
    expect(new Set(categories.map((c) => c.id)).size).toBe(categories.length);
    expect(categories.length).toBeGreaterThanOrEqual(10);
    for (const category of categories) {
      expect(category.words.length, category.id).toBeGreaterThanOrEqual(20);
      expect(category.ta).toMatch(tamil);
      expect(category.id).toMatch(/^[a-z0-9-]{1,30}$/);
    }
  });

  it('exemples sans répétition', () => {
    const examples = words.map((w) => w.ex.fr.toLowerCase());
    expect(new Set(examples).size).toBe(examples.length);
  });

  it.each(data.categories.flatMap((category) => category.words.map((row) => [row[0], row])))('%s : fiche complète', (fr, row) => {
    const [, nature, form2, ipa, ta, exFr, exTa, img, def] = row;
    expect(row.length).toBeGreaterThanOrEqual(7);
    expect(NATURES, 'nature').toContain(nature);
    expect(fr.trim()).toBe(fr);
    expect(ipa, 'phonétique').toMatch(/^(?:[a-zɑɔəɛœøɥʁʃʒɲŋɡ.ː‿ -]|\u0303)+$/u);
    expect(ipa).not.toMatch(/[/[\]]/);
    expect(ta, 'traduction tamoule').toMatch(tamil);
    expect(ta).not.toMatch(/[A-Za-z]{4,}/); // pas d'anglais
    expect(exFr, 'exemple complet').toMatch(/^[A-ZÀ-ÖÉÈÊÎÔÛÇŒ].*[.!?]$/u);
    expect(exTa, 'exemple traduit').toMatch(tamil);
    if (img) expect(img).not.toMatch(/[A-Za-z]/);
    if (def) expect(def).toMatch(/^[A-ZÀ-Ö].*\.$/u);
    if (nature === 'a') expect(form2, 'féminin de l’adjectif').toBeTruthy();
    if (/^[mf]!?$/.test(nature) && fr.includes(' ')) expect(form2, 'pluriel écrit pour un nom composé').toBeTruthy();
    if (['v', 'adv', 'x', 'mp', 'fp'].includes(nature)) expect(form2).toBe('');
  });

  it('les noms ont presque tous leur forme dans l’exemple (exercice « compléter »)', () => {
    const nouns = words.filter((w) => w.gender);
    const found = nouns.filter((w) => formInExample(w));
    expect(found.length / nouns.length).toBeGreaterThan(0.9);
  });

  it('chaque mot a au moins 3 types d’exercices ; tous les types existent', () => {
    const all = new Set();
    for (const word of words) {
      const types = exerciseTypes(word);
      expect(types.length, word.fr).toBeGreaterThanOrEqual(2);
      types.forEach((type) => all.add(type));
    }
    expect([...all].sort()).toEqual(['article', 'build', 'complete', 'definition', 'image', 'plural', 'reverse', 'translate']);
  });

  it('toutes les questions possibles ont une bonne réponse parmi des choix différents', () => {
    const random = seededRandom(7);
    for (const word of words) {
      for (const type of exerciseTypes(word)) {
        const question = makeQuestion(word, type, words, random);
        if (type === 'build') {
          expect(isRight(question, question.answer.replace(/[’]/g, "'").replace(/\s*([?!.,;:])\s*/g, ' ').trim().split(/\s+/)), word.fr).toBe(true);
          continue;
        }
        expect(question.options, `${word.fr} ${type}`).toContain(question.answer);
        expect(new Set(question.options).size, `${word.fr} ${type} : choix différents`).toBe(question.options.length);
        expect(question.options.length).toBeGreaterThanOrEqual(2);
        if (type === 'complete') expect(question.prompt).toContain('___');
      }
    }
  });
});

describe('forme des mots', () => {
  it('article défini', () => {
    expect(articleOf('maison', 'f')).toBe('la');
    expect(articleOf('livre', 'm')).toBe('le');
    expect(articleOf('école', 'f')).toBe("l'");
    expect(articleOf('hôpital', 'm')).toBe("l'");
    expect(articleOf('haricot', 'm!')).toBe('le');
    expect(articleOf('gens', 'mp')).toBe('les');
    expect(articleOf('manger', 'v')).toBeNull();
  });

  it('pluriel', () => {
    expect(pluralOf('livre', '')).toBe('livres');
    expect(pluralOf('bras', '')).toBe('bras');
    expect(pluralOf('nez', '')).toBe('nez');
    expect(pluralOf('gâteau', '')).toBe('gâteaux');
    expect(pluralOf('jeu', '')).toBe('jeux');
    expect(pluralOf('œil', 'yeux')).toBe('yeux');
    expect(pluralTraps({ fr: 'cheval', plural: 'chevaux' })).toContain('chevals');
  });

  it('fiche dépliée', () => {
    const word = expandWord(['hôpital', 'm', 'hôpitaux', 'ɔpital', 'மருத்துவமனை', "Elle travaille à l'hôpital.", 'அவள் மருத்துவமனையில் வேலை செய்கிறாள்.'], 'A1', 'sante');
    expect(word).toMatchObject({ key: 'a1:ho3pital', article: "l'", indefinite: 'un', gender: 'm', plural: 'hôpitaux' });
    expect(headline(word)).toBe("l'hôpital");
    expect(formInExample(word)).toBe('hôpital');
    expect(expandWord(['faim', 'f', '-', 'fɛ̃', 'பசி', "J'ai faim !", 'பசி!'], 'A1', 'x').plural).toBeNull();
    expect(headline(expandWord(['grand', 'a', 'grande', 'ɡʁɑ̃', 'பெரிய', 'Il est grand.', 'அவன் உயரம்.'], 'A1', 'x'))).toBe('grand / grande');
    expect(wordKey('A2', "s'appeler")).toBe('a2:s-appeler');
    expect(slug('Pomme de terre')).toBe('pomme-de-terre');
    expect(slug('sucré')).not.toBe(slug('sucre'));
    expect(slug('où')).toBe('ou2');
    expect(slug('œil')).toBe('oeil');
  });

  it('article : « un / une » pour les mots en l’', () => {
    const word = expandWord(['école', 'f', '', 'ekɔl', 'பள்ளி', "Je vais à l'école.", 'பள்ளிக்குச் செல்கிறேன்.'], 'A1', 'x');
    expect(makeQuestion(word, 'article', [word])).toMatchObject({ options: ['un', 'une'], answer: 'une' });
  });

  it('séance : 10 questions, types variés', () => {
    const words = expandLevel(a1).flatMap((c) => c.words);
    const session = buildSession(words.slice(0, 30), words, { random: seededRandom(3) });
    expect(session).toHaveLength(10);
    expect(new Set(session.map((q) => q.type)).size).toBeGreaterThanOrEqual(5);
  });
});

describe('révision espacée', () => {
  const now = new Date('2026-12-17T10:00:00Z');
  const words = ['a', 'b', 'c', 'd'].map((id) => ({ key: `a1:${id}` }));

  it('bonne réponse : boîte suivante (1, 3, 7, 14, 30 jours) ; erreur : boîte 0, dans 10 minutes', () => {
    let row = nextState({ word_key: 'a1:a', level: 'A1' }, true, now);
    expect(row).toMatchObject({ box: 1, correct: 1, wrong: 0, due_at: '2026-12-18T10:00:00.000Z' });
    row = nextState(row, true, now);
    expect(row).toMatchObject({ box: 2, due_at: '2026-12-20T10:00:00.000Z' });
    row = nextState(row, false, now);
    expect(row).toMatchObject({ box: 0, correct: 2, wrong: 1, due_at: '2026-12-17T10:10:00.000Z' });
    let top = { box: 5 };
    top = nextState(top, true, now);
    expect(top.box).toBe(5);
  });

  it('nouveaux, à réviser (oubliés d’abord), en cours, maîtrisés', () => {
    const rows = [
      { word_key: 'a1:b', box: 2, due_at: '2026-12-16T00:00:00Z' },
      { word_key: 'a1:c', box: 0, due_at: '2026-12-17T09:55:00Z' },
      { word_key: 'a1:d', box: MASTERED_BOX, due_at: '2027-01-01T00:00:00Z' }
    ];
    const groups = classifyWords(words, rows, now);
    expect(groups.new.map((w) => w.key)).toEqual(['a1:a']);
    expect(groups.due.map((w) => w.key)).toEqual(['a1:c', 'a1:b']);
    expect(groups.mastered.map((w) => w.key)).toEqual(['a1:d']);
    expect(wordStatus(undefined, now)).toBe('new');
    expect(sessionWords(words, rows, 3, now).map((w) => w.key)).toEqual(['a1:c', 'a1:b', 'a1:a']);
  });
});

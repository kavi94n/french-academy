import { describe, expect, it } from 'vitest';
import { collectEntries, findDuplicates, newDuplicates, normalizeText } from '../../scripts/content-duplicates.mjs';
import { lessonsByLevel } from './lessons';
import { STORIES } from '../lib/stories';
import phrasesA1 from './phrases/a1';
import phrasesA2 from './phrases/a2';
import phrasesB1 from './phrases/b1';
import phrasesB2 from './phrases/b2';

// Contrôle anti-doublons (étape 1 du plan pédagogique) : une nouvelle activité ne doit pas répéter
// une activité existante du même module. Les doublons présents le 23 décembre 2026 sont listés dans
// KNOWN : ils ne bloquent pas, mais tout nouveau doublon fait échouer le test.
const skillModules = import.meta.glob('./skills/*/*.js', { eager: true });
const skills = {};
for (const [path, module] of Object.entries(skillModules)) {
  const [, level, kind] = path.match(/\.\/skills\/(\w+)\/(\w+)\.js$/);
  (skills[level] ??= {})[kind] = module.default;
}

const KNOWN = [
  ['a1/7/6', 'a2/8/1'],
  ['a1/8/1', 'a2/8/7'],
  ['a1/co/3', 'a1/co/10'],
  ['a1/co/3/1', 'a1/co/10/1', 'a2/co/8/1'],
  ['a1/co/3/4', 'a1/co/10/4', 'a2/co/8/5'],
  ['a1/co/4', 'a1/co/9'],
  ['a1/co/6/2', 'a2/co/6/6'],
  ['a1/co/10/2', 'a2/co/8/2'],
  ['a1/co/10/3', 'a2/co/8/3'],
  ['a1/pron/2', 'a2/pron/7'],
  ['a1/pron/2', 'b2/pron/1'],
  ['a1/pron/2', 'b2/pron/9'],
  ['a2/ce/9', 'b1/ce/4'],
  ['A1-27/q1', 'B1-16/q1'],
  ['A1-49/q1', 'A2-28/q2'],
  ['A2-18/q2', 'A2-24/q3']
];

const entries = collectEntries({
  phrases: { a1: phrasesA1, a2: phrasesA2, b1: phrasesB1, b2: phrasesB2 },
  skills,
  lessonsByLevel,
  stories: STORIES
});

describe('anti-doublons entre anciens et nouveaux contenus', () => {
  it('tous les modules sont bien lus', () => {
    const groups = new Set(entries.map((entry) => entry.group.split('/')[0]));
    expect([...groups].sort()).toEqual(['lesson-quiz', 'phrases', 'pron-pairs', 'skills-questions', 'skills-tasks', 'skills-texts', 'skills-titles', 'stories']);
    expect(entries.length).toBeGreaterThan(2000);
  });

  it('aucun nouveau doublon (les anciens sont listés dans KNOWN)', () => {
    const fresh = newDuplicates(findDuplicates(entries), KNOWN).map((dup) => `${dup.group} « ${dup.text} » : ${dup.places.join(', ')}`);
    expect(fresh).toEqual([]);
  });

  it('la normalisation ignore casse, ponctuation et apostrophes, pas les accents', () => {
    expect(normalizeText('Où est-ce que  VOUS habitez ?')).toBe(normalizeText('où est ce que vous habitez'));
    expect(normalizeText('J’aime')).toBe(normalizeText("j'aime"));
    expect(normalizeText('sucre')).not.toBe(normalizeText('sucré'));
  });

  it('un doublon ajouté est repéré, même partiellement connu', () => {
    const extra = [...entries, { group: 'phrases', key: normalizeText('Je ne fume jamais.'), text: 'Je ne fume jamais.', place: 'b1/3/2' }];
    const fresh = newDuplicates(findDuplicates(extra), KNOWN);
    expect(fresh.map((dup) => dup.places)).toEqual([['a1/7/6', 'a2/8/1', 'b1/3/2']]);
  });
});

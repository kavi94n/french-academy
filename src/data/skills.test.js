// @vitest-environment node
// Contrôle des unités de compétences (data/skills/<niveau>/<compétence>.js) : forme, langues, cohérence.
import { describe, expect, it } from 'vitest';
import { englishIn, tamilShare } from '../../scripts/content-rules.mjs';
import { getSkill, SKILL_LEVELS, SKILLS, skillScoresFor, unitRef, QUESTION_KINDS } from './skill-catalog';
import { buildDiscrimination, countWords, wasRecognized } from '../lib/skills';
import { seededRandom } from '../lib/exercises';

const files = import.meta.glob('./skills/*/*.js', { eager: true });
const entries = Object.entries(files).map(([path, module]) => {
  const [, level, skill] = path.match(/^\.\/skills\/([a-z0-9]+)\/([a-z]+)\.js$/) ?? [];
  return { path, level: level?.toUpperCase(), skill, units: module.default };
});
const TAMIL = /[஀-௿]/;

function expectTamil(text, label) {
  expect(TAMIL.test(text), `${label} : tamoul attendu`).toBe(true);
}

function checkQuestions(unit, label) {
  expect(unit.questions.length, `${label} : au moins 4 questions`).toBeGreaterThanOrEqual(4);
  expect(new Set(unit.questions.map((q) => q.fr)).size).toBe(unit.questions.length);
  for (const q of unit.questions) {
    expectTamil(q.ta, `${label} « ${q.fr} »`);
    expectTamil(q.explanation, `${label} explication « ${q.fr} »`);
    expect(q.options.length).toBeGreaterThanOrEqual(3);
    expect(new Set(q.options).size).toBe(q.options.length);
    expect(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length).toBe(true);
    if (q.kind !== undefined) expect(Object.keys(QUESTION_KINDS), `${label} : type de question`).toContain(q.kind);
  }
  // Aides facultatives (compréhension) : traduction par paragraphe, expressions, points de grammaire.
  if (unit.document?.ta) expect(unit.document.ta.length, `${label} : une traduction par paragraphe`).toBe(unit.document.paragraphs.length);
  for (const item of [...(unit.expressions ?? []), ...(unit.grammar ?? [])]) {
    expect(item.fr).toBeTruthy();
    expectTamil(item.ta, `${label} aide « ${item.fr} »`);
  }
}

const SHAPES = {
  pron(unit, label) {
    expect(unit.explanation.length).toBeGreaterThanOrEqual(2);
    for (const paragraph of unit.explanation) expect(tamilShare(paragraph), `${label} explication`).toBeGreaterThanOrEqual(0.7);
    expect(unit.pairs.length).toBeGreaterThanOrEqual(5);
    for (const pair of unit.pairs) {
      expect(pair.a).not.toBe(pair.b);
      expectTamil(pair.ta, `${label} paire ${pair.a}`);
    }
    expect(unit.words.length).toBeGreaterThanOrEqual(4);
    for (const word of unit.words) expectTamil(word.ta, `${label} ${word.fr}`);
  },
  co(unit, label) {
    expectTamil(unit.situation, `${label} situation`);
    expect(unit.lines.length).toBeGreaterThanOrEqual(4);
    for (const line of unit.lines) expectTamil(line.ta, `${label} ${line.fr}`);
    checkQuestions(unit, label);
  },
  ce(unit, label) {
    expectTamil(unit.situation, `${label} situation`);
    expect(unit.document.kind).toBeTruthy();
    expect(unit.document.paragraphs.length).toBeGreaterThanOrEqual(2);
    expect(unit.glossary.length).toBeGreaterThanOrEqual(4);
    for (const item of unit.glossary) expectTamil(item.ta, `${label} ${item.fr}`);
    checkQuestions(unit, label);
  },
  eo(unit, label) {
    expectTamil(unit.task.ta, `${label} consigne`);
    expect(unit.task.fr).toBeTruthy();
    for (const list of [unit.phrases, unit.model]) {
      expect(list.length).toBeGreaterThanOrEqual(4);
      for (const item of list) expectTamil(item.ta, `${label} ${item.fr}`);
    }
    expect(unit.checklist.length).toBeGreaterThanOrEqual(4);
    for (const item of unit.checklist) expectTamil(item, `${label} grille`);
  },
  ee(unit, label) {
    expectTamil(unit.task.ta, `${label} consigne`);
    expect(unit.minWords).toBeLessThan(unit.maxWords);
    const modelWords = countWords(unit.model.paragraphs.join(' '));
    expect(modelWords, `${label} : le modèle respecte la consigne de longueur`).toBeGreaterThanOrEqual(unit.minWords);
    expect(modelWords).toBeLessThanOrEqual(unit.maxWords);
    expectTamil(unit.model.ta, `${label} modèle`);
    expect(unit.phrases.length).toBeGreaterThanOrEqual(4);
    for (const item of unit.phrases) expectTamil(item.ta, `${label} ${item.fr}`);
    expect(unit.checklist.length).toBeGreaterThanOrEqual(4);
    for (const item of unit.checklist) expectTamil(item, `${label} grille`);
  }
};

describe('unités de compétences', () => {
  it('fichiers rangés par niveau et compétence connus', () => {
    expect(entries.length).toBeGreaterThan(0);
    for (const entry of entries) {
      expect(SKILL_LEVELS, entry.path).toContain(entry.level);
      expect(getSkill(entry.skill), entry.path).not.toBeNull();
    }
  });

  it.each(['A1', 'A2', 'B1', 'B2'])('%s : au moins cinq unités pour chacune des cinq compétences (étapes 4.1 à 4.5)', (level) => {
    for (const skill of SKILLS) {
      const entry = entries.find((e) => e.level === level && e.skill === skill.key);
      expect(entry?.units.length ?? 0, `${level} ${skill.key}`).toBeGreaterThanOrEqual(5);
    }
  });

  it.each(entries.map((e) => [e.path, e]))('%s : forme, tamoul, aucun mot anglais', (path, entry) => {
    expect(entry.units.map((unit) => unit.id)).toEqual(entry.units.map((_, index) => index + 1));
    for (const unit of entry.units) {
      const label = `${entry.level} ${entry.skill}-${unit.id}`;
      expect(unit.title.fr).toBeTruthy();
      expectTamil(unit.title.ta, `${label} titre`);
      expect(tamilShare(unit.intro), `${label} présentation`).toBeGreaterThanOrEqual(0.7);
      expect(englishIn(unit)).toEqual([]);
      SHAPES[entry.skill](unit, label);
    }
  });

  it('références et détail par épreuve acceptés par le serveur', () => {
    expect(unitRef('A1', 'co', 2)).toBe('co-a1-2');
    for (const entry of entries) {
      for (const unit of entry.units) expect(unitRef(entry.level, entry.skill, unit.id)).toMatch(/^[A-Za-z0-9._-]{1,40}$/);
    }
    expect(skillScoresFor('co', 3, 4)).toEqual({ co: { score: 3, total: 4 } });
    expect(skillScoresFor('ce', 4, 5)).toEqual({ ce: { score: 4, total: 5 } });
    expect(skillScoresFor('pron', 5, 6)).toBeNull();
  });

  it('outils : compteur de mots, discrimination reproductible, reconnaissance indicative', () => {
    expect(countWords('')).toBe(0);
    expect(countWords('J’ai vingt ans !')).toBe(4);
    expect(countWords('  Bonjour,   Paul ; à samedi.  ')).toBe(4);
    const pairs = [{ a: 'tu', b: 'tout' }, { a: 'rue', b: 'roue' }, { a: 'vu', b: 'vous' }];
    const first = buildDiscrimination(pairs, seededRandom(7));
    expect(buildDiscrimination(pairs, seededRandom(7))).toEqual(first);
    expect(first).toHaveLength(3);
    for (const item of first) expect([0, 1]).toContain(item.target);
    expect(wasRecognized(['tout'], 'tout')).toBe(true);
    expect(wasRecognized(['bonjour'], 'tout')).toBe(false);
  });
});

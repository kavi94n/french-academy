import { describe, expect, it } from 'vitest';
import a1 from '../data/phrases/a1.js';
import a2 from '../data/phrases/a2.js';
import b1 from '../data/phrases/b1.js';
import b2 from '../data/phrases/b2.js';
import { FOCUS, PHRASE_QUESTIONS, PHRASE_SERIES, seriesRef, TYPED, TYPES } from '../data/phrase-catalog';
import { checkPhrase, comparable, diagnose, focusScores, joinWords, phraseSummary } from './phrases';

const words = (text) => comparable(text).replace(/'/g, "' ").replace(/[.?!]/g, '').split(/\s+/).filter(Boolean);
const bag = (list) => list.reduce((counts, word) => counts.set(word, (counts.get(word) ?? 0) + 1), new Map());
const fits = (needed, available) => [...bag(needed)].every(([word, count]) => (available.get(word) ?? 0) >= count);
const tamil = /[஀-௿]/;

const LEVELS = { A1: a1, A2: a2, B1: b1, B2: b2 };

describe.each(Object.entries(LEVELS))('banque de phrases %s', (level, series) => {
  const regular = series.filter((item) => !item.final);
  const finals = series.filter((item) => item.final);

  it(`${PHRASE_SERIES} séries de ${PHRASE_QUESTIONS} questions, puis un test final à écrire soi-même`, () => {
    expect(regular.map((item) => item.id)).toEqual(Array.from({ length: PHRASE_SERIES }, (_, i) => i + 1));
    expect(finals.map((item) => item.id)).toEqual([PHRASE_SERIES + 1]);
    for (const item of finals) {
      expect(item.questions.length).toBeGreaterThanOrEqual(10);
      expect(item.questions.length).toBeLessThanOrEqual(20);
      for (const q of item.questions) expect(TYPED, 'test final : aucune proposition de réponse').toContain(q.type);
      expect(new Set(item.questions.map((q) => q.type)).size).toBeGreaterThanOrEqual(4);
    }
    for (const item of regular) {
      expect(item.questions, `série ${item.id}`).toHaveLength(PHRASE_QUESTIONS);
      expect(item.title.fr).toBeTruthy();
      expect(item.title.ta).toMatch(tamil);
    }
  });

  it('au moins 5 types d’exercices par série (pas que des QCM)', () => {
    for (const item of regular) {
      expect(new Set(item.questions.map((q) => q.type)).size, `série ${item.id}`).toBeGreaterThanOrEqual(5);
    }
  });

  const all = series.flatMap((item) => item.questions.map((q, index) => ({ q, where: `${level} série ${item.id} question ${index + 1}` })));

  it.each(all.map(({ q, where }) => [where, q]))('%s : question valide', (where, q) => {
    expect(TYPES[q.type], 'type').toBeTruthy();
    expect(FOCUS[q.focus], 'point de grammaire').toBeTruthy();
    expect(q.rule, 'règle en tamoul').toMatch(tamil);
    expect(q.rule, 'terme français dans la règle').toMatch(/[A-Za-zÀ-ÿ]/);
    if (q.type === 'choice' || q.type === 'connector') {
      expect(q.options).toHaveLength(3);
      expect(new Set(q.options).size).toBe(3);
      expect(q.options).toContain(q.answer);
      expect(q.text.split('___')).toHaveLength(2);
      expect(comparable(q.text.replace('___', q.answer).replace(/' +/g, "'"))).toBe(comparable(q.full));
      for (const option of Object.keys(q.why ?? {})) {
        expect(q.options, 'explication d’une option qui existe').toContain(option);
        expect(option).not.toBe(q.answer);
        expect(q.why[option]).toMatch(tamil);
      }
      expect(checkPhrase(q, q.answer).result).toBe('correct');
      for (const option of q.options.filter((o) => o !== q.answer)) expect(checkPhrase(q, option).result).toBe('wrong');
      return;
    }
    expect(q.answers.length).toBeGreaterThan(0);
    for (const answer of q.answers) {
      expect(answer, 'phrase complète').toMatch(/[.?!]$/);
      expect(checkPhrase(q, answer).result).toBe('correct');
    }
    if (q.type === 'order') {
      const chips = words(joinWords(q.words)).sort();
      for (const answer of q.answers) expect(words(answer).sort(), `« ${answer} » utilise exactement les mots`).toEqual(chips);
      expect(q.ta).toMatch(tamil);
    }
    if (q.type === 'build' || q.type === 'combine') {
      const available = bag(q.words.flatMap((w) => words(w)));
      for (const answer of q.answers) expect(fits(words(answer), available), `« ${answer} » peut être construite`).toBe(true);
      const chipWords = q.words.flatMap((w) => words(w)).length;
      expect(chipWords, 'des étiquettes en trop (pièges)').toBeGreaterThan(words(q.answers[0]).length);
    }
    if (q.type === 'build') expect(q.given.length).toBeGreaterThan(1);
    if (q.type === 'combine') expect(q.parts).toHaveLength(2);
    if (q.type === 'fix') expect(checkPhrase(q, q.wrong).result, 'la phrase fausse est refusée').toBe('wrong');
    if (TYPED.includes(q.type) && q.type !== 'fix') {
      expect(q.task, 'consigne en français pour l’analyse').toMatch(/[A-Za-z]/);
      expect(q.ta, 'consigne en tamoul').toMatch(tamil);
    }
    if (q.type === 'develop' || q.type === 'reformulate') {
      expect(q.base).toMatch(/[.?!]$/);
      expect(q.answers.map(comparable), 'la phrase de départ n’est pas une réponse').not.toContain(comparable(q.base));
    }
    if (q.type === 'transform') expect(q.parts).toHaveLength(2);
  });

  it('aucune phrase répétée dans le niveau', () => {
    const sentences = all.map(({ q }) => comparable(q.full ?? q.answers[0]));
    expect(new Set(sentences).size).toBe(sentences.length);
  });

  it('chaque série travaille plusieurs points de grammaire', () => {
    for (const item of series) expect(new Set(item.questions.map((q) => q.focus)).size, `série ${item.id}`).toBeGreaterThanOrEqual(2);
  });
});

describe('correction', () => {
  const order = { type: 'order', focus: 'ordre', words: ['je', 'vais', 'au', 'cinéma', 'demain'], answers: ['Je vais au cinéma demain.', 'Demain, je vais au cinéma.'] };

  it('ignore majuscules, ponctuation, virgules et espaces', () => {
    expect(checkPhrase(order, 'je vais au cinéma demain').result).toBe('correct');
    expect(checkPhrase(order, 'Demain je vais au cinéma !').result).toBe('correct');
    expect(checkPhrase(order, '  DEMAIN,  je vais au cinéma.').result).toBe('correct');
  });

  it('accepte les formulations correctes prévues et montre la bonne', () => {
    expect(checkPhrase(order, 'demain je vais au cinéma')).toMatchObject({ result: 'correct', matched: 'Demain, je vais au cinéma.' });
  });

  it('accents oubliés : presque juste', () => {
    expect(checkPhrase(order, 'Je vais au cinema demain').result).toBe('accents');
  });

  it('apostrophes et étiquettes', () => {
    expect(joinWords(["j'", 'habite', 'à', 'Paris'])).toBe("j'habite à Paris");
    expect(joinWords(['parce qu\'', 'elle', 'est', 'seule', '.'])).toBe("parce qu'elle est seule.");
    expect(checkPhrase({ type: 'fix', answers: ["J'habite à Paris."] }, 'J’habite à Paris').result).toBe('correct');
  });

  it('diagnostic : ordre, article, préposition, accord, conjugaison, négation, connecteur', () => {
    expect(diagnose('Vais je au cinéma demain', 'Je vais au cinéma demain.', 'ordre')).toBe('ordre');
    expect(diagnose('Elle achète de la riz', 'Elle achète du riz.', 'article')).toBe('article');
    expect(diagnose('Je vais à le cinéma', 'Je vais au cinéma.', 'preposition')).toBe('preposition');
    expect(diagnose('Mes sœurs sont grand', 'Mes sœurs sont grandes.', 'accord')).toBe('accord');
    expect(diagnose('Ils mange à midi', 'Ils mangent à midi.', 'conjugaison')).toBe('conjugaison');
    expect(diagnose('Je ne suis malade pas', 'Je ne suis pas malade.', 'negation')).toBe('ordre');
    expect(diagnose('Je suis malade', 'Je ne suis pas malade.', 'negation')).toBe('negation');
    expect(diagnose('Il pleut mais je prends mon parapluie', 'Il pleut donc je prends mon parapluie.', 'connecteur')).toBe('connecteur');
  });

  it('scores par point de grammaire', () => {
    const questions = [{ focus: 'article' }, { focus: 'article' }, { focus: 'connecteur' }];
    expect(focusScores(questions, ['correct', 'wrong', 'accents'])).toEqual({ article: { score: 1, total: 2 }, connecteur: { score: 1, total: 1 } });
  });
});

describe('suivi du niveau', () => {
  const row = (id, score, skills, kind = 'phrase_series', level = 'A1') => ({ kind, level, ref: seriesRef(level, id), score, total: 10, skill_scores: skills });

  it('meilleur score par série, réussites, points maîtrisés et à revoir', () => {
    const results = [
      row(1, 9, { article: { score: 4, total: 4 }, connecteur: { score: 1, total: 3 } }), // la plus récente
      row(1, 5, { article: { score: 1, total: 4 } }),
      row(2, 6, { article: { score: 3, total: 3 }, accord: { score: 3, total: 4 } }),
      row(3, 10, null, 'skill_unit'),
      row(4, 10, null, 'phrase_series', 'A2')
    ];
    const summary = phraseSummary(results, 'A1');
    expect(summary.series[0]).toMatchObject({ ref: 'phr-a1-01', best: { score: 9, total: 10 }, passed: true });
    expect(summary.series[1]).toMatchObject({ best: { score: 6, total: 10 }, passed: false });
    expect(summary.series[2].best).toBeNull();
    expect(summary).toMatchObject({ completed: 2, passed: 1, right: 15, wrong: 5, percent: 75 });
    expect(summary.mastered.map((s) => s.key)).toEqual(['article']);
    expect(summary.toImprove.map((s) => s.key)).toEqual(['connecteur']);
  });

  it('aucune tentative', () => {
    expect(phraseSummary([], 'B2')).toMatchObject({ completed: 0, right: 0, wrong: 0, percent: 0, mastered: [], toImprove: [] });
  });
});

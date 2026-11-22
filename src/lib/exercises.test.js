import { describe, expect, it } from 'vitest';
import { lessonsByLevel } from '../data/lessons';
import {
  bestPronunciationScore, buildListening, buildMatching, buildOrdering, buildPronunciation, buildTyping,
  checkAnswer, isCleanItem, normalizeAnswer, pronunciationScore, seededRandom, shuffle
} from './exercises';

const allLessons = Object.entries(lessonsByLevel).flatMap(([level, lessons]) => lessons.map((lesson) => ({ level, lesson })));

describe('réponses écrites', () => {
  it('normalise apostrophes, majuscules, espaces et ponctuation finale', () => {
    expect(normalizeAnswer('  Je M’appelle   Priya. ')).toBe("je m'appelle priya");
    expect(normalizeAnswer('Ça va ?')).toBe('ça va');
    expect(normalizeAnswer('« Bonjour » !')).toBe('bonjour');
  });

  it('juste / accents oubliés / faux', () => {
    expect(checkAnswer("je m'appelle priya", 'Je m’appelle Priya.')).toBe('correct');
    expect(checkAnswer('cafe', 'café')).toBe('accents');
    expect(checkAnswer('the', 'thé')).toBe('accents');
    expect(checkAnswer('café au lait', 'café')).toBe('wrong');
    expect(checkAnswer('', 'café')).toBe('wrong');
  });

  it('élément « propre » : ni variantes, ni parenthèses, ni listes', () => {
    expect(isCleanItem({ fr: 'Bonjour' })).toBe(true);
    expect(isCleanItem({ fr: 'je / j’' })).toBe(false);
    expect(isCleanItem({ fr: 'Je suis content(e).' })).toBe(false);
    expect(isCleanItem({ fr: 'un, deux, trois' })).toBe(false);
  });
});

describe('générateurs, sur les 209 leçons réelles', () => {
  it.each(allLessons.map(({ level, lesson }) => [`${level}-${lesson.id}`, lesson]))('%s', (_key, lesson) => {
    const random = seededRandom(lesson.id * 7 + 1);
    const vocabulary = lesson.vocabulary;

    const { left, right } = buildMatching(vocabulary, { random });
    expect(left.length).toBeGreaterThanOrEqual(3);
    expect(new Set(left.map((p) => p.fr)).size).toBe(left.length);
    expect(new Set(left.map((p) => p.ta)).size).toBe(left.length);
    expect([...right].sort((a, b) => a.id - b.id)).toEqual(left);

    for (const question of buildListening(vocabulary, { random })) {
      expect(question.options).toHaveLength(4);
      expect(new Set(question.options).size).toBe(4);
      expect(vocabulary.some((item) => item.fr === question.fr && item.ta === question.options[question.answer])).toBe(true);
    }

    for (const question of buildTyping(vocabulary, { random })) {
      expect(isCleanItem({ fr: question.answer })).toBe(true);
      expect(checkAnswer(question.answer, question.answer)).toBe('correct');
    }

    for (const question of buildOrdering(vocabulary, { random })) {
      const words = question.answer.trim().split(/\s+/);
      expect(question.tokens.map((t) => t.text).sort()).toEqual([...words].sort());
      // Remettre les mots dans l'ordre donne la bonne réponse
      const solved = words.map((word) => question.tokens.find((t) => t.text === word).text).join(' ');
      expect(checkAnswer(solved, question.answer)).toBe('correct');
    }

    expect(buildPronunciation(vocabulary, { random }).every((item) => isCleanItem(item))).toBe(true);
  });

  it('chaque leçon propose au moins 3 types d’exercices, et 99 % au moins 4', () => {
    const kindsOf = ({ lesson }) => {
      const v = lesson.vocabulary;
      return [v.length > 0, v.length >= 3, new Set(v.map((i) => i.ta)).size >= 4,
        buildTyping(v).length > 0, buildOrdering(v).length > 0, buildPronunciation(v).length > 0].filter(Boolean).length;
    };
    expect(allLessons.filter((entry) => kindsOf(entry) < 3)).toEqual([]);
    // Exception connue : B2-7 (connecteurs avec « ... », impropres à l'écriture et à la prononciation exactes).
    const fewer = allLessons.filter((entry) => kindsOf(entry) < 4).map(({ level, lesson }) => `${level}-${lesson.id}`);
    expect(fewer.length / allLessons.length).toBeLessThanOrEqual(0.01);
  });

  it('écouter : deux mots de même sens tamoul ne donnent jamais deux choix identiques', () => {
    const vocabulary = [
      { fr: 'Salut', ta: 'வணக்கம்' }, { fr: 'Bonjour', ta: 'வணக்கம்' }, { fr: 'Merci', ta: 'நன்றி' },
      { fr: 'Oui', ta: 'ஆம்' }, { fr: 'Non', ta: 'இல்லை' }
    ];
    for (let seed = 1; seed <= 30; seed += 1) {
      for (const question of buildListening(vocabulary, { random: seededRandom(seed) })) {
        expect(new Set(question.options).size).toBe(4);
      }
    }
    expect(buildListening(vocabulary.slice(0, 4))).toEqual([]); // 3 sens distincts seulement
  });

  it('mélange reproductible avec une graine, sans perte d’éléments', () => {
    const items = [1, 2, 3, 4, 5, 6];
    expect(shuffle(items, seededRandom(3))).toEqual(shuffle(items, seededRandom(3)));
    expect(shuffle(items, seededRandom(3)).sort()).toEqual(items);
  });

  it('phrase à remettre dans l’ordre jamais proposée déjà rangée (si possible)', () => {
    const [question] = buildOrdering([{ fr: 'Nous sommes amis.', ta: 'நாங்கள் நண்பர்கள்.' }], { random: seededRandom(1) });
    expect(question.tokens.map((t) => t.text).join(' ')).not.toBe('Nous sommes amis.');
  });
});

describe('score de prononciation', () => {
  it('identique (accents et ponctuation ignorés) : 100', () => {
    expect(pronunciationScore('je suis content', 'Je suis contént !')).toBe(100);
  });

  it('proche : score élevé ; sans rapport : score bas ; vide : 0', () => {
    expect(pronunciationScore('bonjour madame', 'Bonjour, Madame.')).toBe(100);
    expect(pronunciationScore('bon jour', 'bonjour')).toBeGreaterThanOrEqual(80);
    expect(pronunciationScore('au revoir', 'bonjour')).toBeLessThan(40);
    expect(pronunciationScore('', 'bonjour')).toBe(0);
  });

  it('retient la meilleure alternative de la reconnaissance vocale', () => {
    expect(bestPronunciationScore(['bon soir', 'bonsoir'], 'Bonsoir')).toBe(100);
    expect(bestPronunciationScore([], 'Bonsoir')).toBe(0);
  });
});

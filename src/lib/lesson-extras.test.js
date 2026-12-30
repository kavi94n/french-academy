import { describe, expect, it } from 'vitest';
import { lessonsByLevel } from '../data/lessons';
import { lessonExtrasProblems } from './lesson-extras';
import { SAMPLE } from '../test/lesson-extras-sample';

describe('rubriques facultatives des leçons', () => {
  it('les 209 leçons actuelles n’ont aucun problème (rubriques absentes ou bien formées)', () => {
    const problems = Object.values(lessonsByLevel).flat().flatMap(lessonExtrasProblems);
    expect(problems).toEqual([]);
  });

  it('un exemple complet est accepté', () => {
    expect(lessonExtrasProblems(SAMPLE)).toEqual([]);
  });

  it('les erreurs de forme sont signalées', () => {
    const problems = lessonExtrasProblems({
      id: 1,
      guided: [{ prompt: 'x', ta: 'pas de tamoul', steps: [], answer: '', explanation: '' }],
      sentenceBuilding: { serie: 12, ta: '' },
      situation: { ta: '', lines: [{ fr: 'Bonjour.', ta: 'hello' }] },
      checkpoint: [{ fr: 'x', question: 'q', options: ['a', 'a'], answer: 3, explanation: '' }]
    }).join('\n');
    for (const part of ['consigne ta', 'steps', 'answer (français)', 'serie = 1 à 11', 'situation.ta', '2 répliques', 'réplique 1', 'checkpoint = 5', '3 ou 4 options', 'answer hors']) {
      expect(problems).toContain(part);
    }
  });
});

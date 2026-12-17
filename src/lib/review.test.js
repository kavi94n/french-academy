import { describe, expect, it } from 'vitest';
import { dueItems, groupByLevel, isFrenchAnswer, mistakeParams, nextDueDate, reviewErrorMessage, reviewKind } from './review';

describe('carnet d’erreurs : paramètres envoyés au serveur', () => {
  it('clé stable par leçon et par réponse, sens tamoul et réponse fausse gardés', () => {
    const a = mistakeParams({ level: 'A1', lessonId: 8, fr: ' Nous mangeons du riz. ', ta: 'நாங்கள் சோறு சாப்பிடுகிறோம்.', wrong: 'Nous mangons du riz.' });
    const b = mistakeParams({ level: 'A1', lessonId: '8', fr: 'Nous mangeons du riz.', ta: 'autre', wrong: 'x' });
    expect(a.p_key).toBe(b.p_key);
    expect(a.p_key).toMatch(/^A1-8:[a-z0-9]+$/);
    expect(a).toMatchObject({ p_kind: 'sentence', p_level: 'A1', p_source: 'A1-8', p_fr: 'Nous mangeons du riz.', p_wrong: 'Nous mangons du riz.' });
    expect(a.p_key.length).toBeLessThanOrEqual(80);
  });

  it('refuse un niveau, une leçon ou une réponse invalides ; coupe les textes trop longs', () => {
    expect(mistakeParams({ level: 'C1', lessonId: 1, fr: 'x' })).toBeNull();
    expect(mistakeParams({ level: 'A1', lessonId: 0, fr: 'x' })).toBeNull();
    expect(mistakeParams({ level: 'A1', lessonId: 1, fr: '   ' })).toBeNull();
    const long = mistakeParams({ level: 'B2', lessonId: 3, fr: 'a'.repeat(400), wrong: '' });
    expect(long.p_fr).toHaveLength(300);
    expect(long.p_wrong).toBeNull();
  });

  it('seules les réponses en français vont dans le carnet', () => {
    expect(isFrenchAnswer('Je suis')).toBe(true);
    expect(isFrenchAnswer('வணக்கம்')).toBe(false);
    expect(isFrenchAnswer('3')).toBe(false);
    expect(mistakeParams({ level: 'A1', lessonId: 1, fr: 'வணக்கம்' })).toBeNull();
  });

  it('mot jusqu’à 3 mots, phrase au-delà', () => {
    expect(reviewKind('au revoir')).toBe('word');
    expect(reviewKind('Je parle tamoul ici.')).toBe('sentence');
  });
});

describe('révision du jour', () => {
  const now = new Date('2026-11-29T12:00:00Z');
  const items = [
    { item_key: 'a', level: 'A2', due_at: '2026-11-29T11:00:00Z' },
    { item_key: 'b', level: 'A1', due_at: '2026-11-28T08:00:00Z' },
    { item_key: 'c', level: 'A1', due_at: '2026-12-02T08:00:00Z' }
  ];

  it('éléments arrivés à échéance, les plus anciens d’abord, limités', () => {
    expect(dueItems(items, now).map((i) => i.item_key)).toEqual(['b', 'a']);
    expect(dueItems(items, now, 1).map((i) => i.item_key)).toEqual(['b']);
  });

  it('prochaine date et regroupement par niveau', () => {
    expect(nextDueDate(items, now).toISOString()).toBe('2026-12-02T08:00:00.000Z');
    expect(nextDueDate([], now)).toBeNull();
    expect(groupByLevel(items).map(([level, list]) => [level, list.length])).toEqual([['A1', 2], ['A2', 1]]);
  });

  it('messages d’erreur en tamoul', () => {
    expect(reviewErrorMessage({ message: 'review_item_limit' })).toMatch(/3 000/);
    expect(reviewErrorMessage({ message: 'TypeError: fetch failed' })).toMatch(/இணைய/);
    expect(reviewErrorMessage(null)).toBe('');
  });
});

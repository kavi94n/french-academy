import { describe, expect, it } from 'vitest';
import { compareWords, soundTips } from './pronunciation';

describe('laboratoire de prononciation', () => {
  it('compare mot à mot, sans tenir compte des accents ni des majuscules', () => {
    expect(compareWords('Je voudrais un café.', 'je voudrais un cafe')).toEqual([
      { word: 'Je', ok: true }, { word: 'voudrais', ok: true }, { word: 'un', ok: true }, { word: 'café', ok: true }
    ]);
    expect(compareWords('Tu habites rue Victor-Hugo ?', 'tout habites roue victor hugo').filter((w) => !w.ok).map((w) => w.word)).toEqual(['Tu', 'rue']);
  });

  it('un mot répété n’est compté qu’une fois', () => {
    expect(compareWords('le chat et le chien', 'le chat et chien').map((w) => w.ok)).toEqual([true, true, true, false, true]);
  });

  it('conseils en tamoul d’après l’orthographe des mots non reconnus', () => {
    const tips = soundTips(['rue'], 'Tu habites rue de Paris.', 5).map((t) => t.id);
    expect(tips).toContain('u');
    expect(tips).toContain('r');
    expect(tips).not.toContain('ou');
    expect(soundTips(['bonjour'], '', 5).map((t) => t.id)).toEqual(expect.arrayContaining(['nasal-on', 'ou', 'j', 'r']));
    expect(soundTips(['enfant'], '', 5).map((t) => t.id)).toContain('nasal-an');
    expect(soundTips(['montagne'], '', 5).map((t) => t.id)).toContain('gn');
    expect(soundTips([], 'Les enfants jouent.').map((t) => t.id)).toEqual(['liaison']);
    for (const tip of soundTips(['grenouille', 'deux', 'hôpital'], 'vous avez', 10)) expect(tip.ta).toMatch(/[\u0B80-\u0BFF]/);
    expect(soundTips(['rue', 'bonjour', 'enfant', 'montagne'], '').length).toBeLessThanOrEqual(3);
  });
});

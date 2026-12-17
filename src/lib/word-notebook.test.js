import { afterEach, describe, expect, it, vi } from 'vitest';
import { addWord, getWords, hasWord, MAX_WORDS, removeWord, subscribeWords } from './word-notebook';

afterEach(() => window.localStorage.clear());

describe('carnet de mots', () => {
  it('ajoute en tête, sans doublon (majuscules ignorées), puis retire', () => {
    addWord({ fr: 'parler', ta: 'பேசு', kind: 'verb' });
    addWord({ fr: 'maison', ta: 'வீடு' });
    addWord({ fr: 'Parler', ta: 'பேசு', kind: 'verb' });
    expect(getWords().map((item) => item.fr)).toEqual(['Parler', 'maison']);
    expect(hasWord('PARLER')).toBe(true);
    removeWord('parler');
    expect(getWords().map((item) => item.fr)).toEqual(['maison']);
  });

  it('refuse un mot sans traduction ; limite la taille du carnet', () => {
    expect(addWord({ fr: 'chat', ta: '' })).toBe(false);
    for (let i = 0; i < MAX_WORDS + 5; i += 1) addWord({ fr: `mot${i}`, ta: 'சொல்' });
    expect(getWords()).toHaveLength(MAX_WORDS);
  });

  it('données abîmées : carnet vide, sans erreur', () => {
    window.localStorage.setItem('fa-word-notebook', '{pas du json');
    expect(getWords()).toEqual([]);
  });

  it('prévient les abonnés à chaque changement', () => {
    const listener = vi.fn();
    const stop = subscribeWords(listener);
    addWord({ fr: 'eau', ta: 'தண்ணீர்' });
    stop();
    addWord({ fr: 'feu', ta: 'நெருப்பு' });
    expect(listener).toHaveBeenCalledTimes(1);
  });
});

import { describe, expect, it } from 'vitest';
import { TURN_SILENCE_MS, turnSilenceMs, UNFINISHED_SILENCE_MS } from './speech';

// Fin de l'intervention de l'élève : on ne le coupe pas pendant qu'il réfléchit.
describe('fin de parole : silence attendu selon ce qui a été dit', () => {
  it('phrase qui semble finie : délai normal', () => {
    expect(turnSilenceMs('Aujourd’hui, je suis allé au travail et j’ai beaucoup travaillé')).toBe(TURN_SILENCE_MS);
  });

  it('hésitation ou phrase inachevée : délai long', () => {
    for (const text of ['Je suis allé euh', 'Hier je suis allé au', 'J’ai commencé parce que', 'Je travaille avec mon', 'Alors', 'Je pense que j’', '']) {
      expect(turnSilenceMs(text), text).toBe(UNFINISHED_SILENCE_MS);
    }
  });

  it('un ou deux mots : délai intermédiaire', () => {
    const ms = turnSilenceMs('Le cricket');
    expect(ms).toBeGreaterThan(TURN_SILENCE_MS);
    expect(ms).toBeLessThan(UNFINISHED_SILENCE_MS);
  });

  it('délais réglables', () => {
    expect(turnSilenceMs('Je mange du riz tous les soirs', { complete: 1500, unfinished: 3000 })).toBe(1500);
    expect(turnSilenceMs('Je mange du', { complete: 1500, unfinished: 3000 })).toBe(3000);
  });
});

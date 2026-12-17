import { describe, expect, it } from 'vitest';
import { DEFAULT_SPEED, speakerVoices, SPEEDS } from './dialogue-audio';

describe('lecture des dialogues (compréhension de l’oral)', () => {
  const lines = [{ who: 'A', fr: 'Bonjour.' }, { who: 'B', fr: 'Salut.' }, { who: 'A', fr: 'Ça va ?' }, { who: 'C', fr: 'Oui.' }];

  it('une voix différente par personne, tant qu’il y en a assez', () => {
    const map = speakerVoices(lines, ['v1', 'v2', 'v3']);
    expect([...map.entries()]).toEqual([['A', 'v1'], ['B', 'v2'], ['C', 'v3']]);
    expect(speakerVoices(lines, ['v1', 'v2']).get('C')).toBe('v1');
    expect(speakerVoices(lines, []).get('A')).toBeNull();
  });

  it('débit : lent en A1, naturel en A2/B1, rapide en B2 ; vitesses de 0,8 à 1,15', () => {
    expect(DEFAULT_SPEED).toEqual({ A1: 'lent', A2: 'naturel', B1: 'naturel', B2: 'rapide' });
    expect(SPEEDS.lent.rate).toBeLessThan(SPEEDS.naturel.rate);
    expect(SPEEDS.naturel.rate).toBeLessThan(SPEEDS.rapide.rate);
    expect(SPEEDS.rapide.rate).toBeLessThanOrEqual(1.15);
    for (const speed of Object.values(SPEEDS)) expect(speed.ta).toMatch(/[\u0B80-\u0BFF]/);
  });
});

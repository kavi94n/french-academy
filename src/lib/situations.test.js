import { describe, expect, it } from 'vitest';
import { getSituation, SITUATIONS } from '../data/situations';
import { openingFor } from './tutor';

describe('simulations orales', () => {
  it('neuf situations de la vie réelle, chacune avec sa première réplique en français', () => {
    expect(SITUATIONS.map((s) => s.id)).toEqual(['restaurant', 'gare', 'aeroport', 'medecin', 'entretien', 'travail', 'administration', 'prefecture', 'quotidien']);
    for (const s of SITUATIONS) {
      expect(s.ta).toMatch(/[\u0B80-\u0BFF]/);
      expect(s.you).toMatch(/[\u0B80-\u0BFF]/);
      expect(s.opening).not.toMatch(/[\u0B80-\u0BFF]/);
    }
  });

  it('la conversation commence par la réplique du personnage ; identifiant inconnu : conversation normale', () => {
    expect(openingFor('A2', '', 'gare')).toBe(getSituation('gare').opening);
    expect(getSituation('banque')).toBeNull();
    expect(openingFor('A1', '', 'banque')).toBe(openingFor('A1'));
  });
});

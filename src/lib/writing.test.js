import { describe, expect, it } from 'vitest';
import { highlightErrors, scoreLabel } from './writing';

describe('atelier d’expression écrite', () => {
  it('marque les propres mots fautifs de l’élève, dans l’ordre du texte', () => {
    const text = 'Je suis allé à le marché et je achète des pomme.';
    const errors = [
      { original: 'des pomme', correction: 'des pommes' },
      { original: 'à le', correction: 'au' },
      { original: 'je achète', correction: 'j’ai acheté' },
      { original: 'absent du texte', correction: 'x' }
    ];
    const parts = highlightErrors(text, errors);
    expect(parts.map((p) => p.text).join('')).toBe(text);
    expect(parts.filter((p) => p.error).map((p) => p.text)).toEqual(['à le', 'je achète', 'des pomme']);
  });

  it('deux erreurs identiques : deux endroits différents', () => {
    const parts = highlightErrors('le maison et le voiture', [{ original: 'le' }, { original: 'le' }]);
    expect(parts.filter((p) => p.error)).toHaveLength(2);
  });

  it('texte sans erreur : un seul morceau', () => {
    expect(highlightErrors('Bonjour.', [])).toEqual([{ text: 'Bonjour.' }]);
  });

  it('mention indicative sur 25', () => {
    expect(scoreLabel(23)).toBe('மிக நன்று');
    expect(scoreLabel(17)).toBe('நன்று');
    expect(scoreLabel(12)).toBe('போதுமானது');
    expect(scoreLabel(5)).toBe('இன்னும் பயிற்சி தேவை');
  });
});

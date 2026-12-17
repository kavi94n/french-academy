import { describe, expect, it } from 'vitest';
import { compareDictation, dictationWords } from './dictation';

const statuses = (given, expected) => compareDictation(given, expected).words.map((word) => word.status);

describe('correction de dictée', () => {
  it('ignore ponctuation, majuscules et forme de l’apostrophe', () => {
    expect(dictationWords('« C’est samedi, Meena ! »')).toEqual(["c'est", 'samedi', 'meena']);
    expect(compareDictation("c'est samedi matin", 'C’est samedi matin.')).toMatchObject({ score: 3, total: 3, perfect: true });
  });

  it('distingue accent oublié, mot faux, mot manquant et mot en trop', () => {
    expect(statuses('priya va au marche', 'Priya va au marché.')).toEqual(['ok', 'ok', 'ok', 'accent']);
    const result = compareDictation('il fait bo et le ciel bleu', 'Il fait beau et le ciel est bleu.');
    expect(result.words[2]).toMatchObject({ text: 'beau', status: 'wrong', given: 'bo' });
    expect(result.words[6]).toMatchObject({ text: 'est', status: 'missing' });
    expect(result).toMatchObject({ score: 6, total: 8, perfect: false });
    expect(compareDictation('Arun habite à Paris maintenant', 'Arun habite à Paris.').extra).toEqual(['maintenant']);
  });

  it('réponse vide : tout est manquant', () => {
    expect(statuses('', 'Arun habite à Paris.')).toEqual(['missing', 'missing', 'missing', 'missing']);
  });
});

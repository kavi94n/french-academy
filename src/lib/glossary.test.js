import { describe, expect, it } from 'vitest';
import { loadGlossary, lookupWord, splitElision } from './glossary';

describe('dictionnaire au toucher (recherche)', () => {
  it('élision : l’arbre, j’habite, qu’il', () => {
    expect(splitElision('l’arbre')).toEqual(["l'", 'arbre']);
    expect(splitElision("J'habite")).toEqual(["j'", 'habite']);
    expect(splitElision('maison,')).toEqual([null, 'maison']);
  });

  it('mots-outils, vocabulaire des leçons, formes de verbes, pluriels', async () => {
    const sources = await loadGlossary();
    expect(lookupWord('avec', sources).entries[0]).toMatchObject({ kind: 'core', ta: 'உடன்' });
    expect(lookupWord('parles', sources).entries).toContainEqual({ kind: 'verb', fr: 'parler', ta: 'பேசு', form: 'parles' });
    expect(lookupWord('suis', sources).entries.map((entry) => entry.fr)).toEqual(['être', 'suivre']);
    const habite = lookupWord('J’habite', sources);
    expect(habite.prefix).toMatchObject({ fr: "j'", ta: 'நான்' });
    expect(habite.entries[0]).toMatchObject({ kind: 'verb', fr: 'habiter' });
    expect(lookupWord('école', sources).entries[0]).toMatchObject({ kind: 'word', level: 'A1' });
    expect(lookupWord('fleurs.', sources).entries.length).toBeGreaterThan(0);
    expect(lookupWord('allez-vous', sources).entries.length).toBeGreaterThan(0);
  });

  it('nom propre et mot inconnu : rien d’inventé', async () => {
    const sources = await loadGlossary();
    expect(lookupWord('Chennai', sources)).toMatchObject({ entries: [], isName: true });
    expect(lookupWord('zxqw', sources)).toMatchObject({ entries: [], isName: false });
  });
});

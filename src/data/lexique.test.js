// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { buildLexique } from '../../scripts/build-lexique.mjs';
import { filterWords, normalizeSearch } from './lexique-loader';

const LEVELS = ['a1', 'a2', 'b1', 'b2'];
const read = (level) => JSON.parse(readFileSync(new URL(`./lexique/${level}.json`, import.meta.url), 'utf8'));

describe('சொல் களஞ்சியம் (lexique par niveau)', () => {
  it.each(LEVELS)('%s : fichier à jour (sinon : npm run build:lexique)', async (level) => {
    expect(read(level)).toEqual(JSON.parse(JSON.stringify(await buildLexique(level))));
  }, 60_000);

  it.each(LEVELS)('%s : chaque mot a un sens tamoul et un thème, sans doublon', (level) => {
    const { words, themes } = read(level);
    const ids = new Set(themes.map((theme) => theme.id));
    const seen = new Set();
    for (const word of words) {
      expect(word.ta, word.fr).toMatch(/[஀-௿]/);
      expect(ids.has(word.t), word.fr).toBe(true);
      if (word.note) expect(word.note, word.fr).toMatch(/[஀-௿]/);
      if (word.ex) expect(word.ex.ta, word.fr).toMatch(/[஀-௿]/);
      const key = word.fr.toLowerCase();
      expect(seen.has(key), `doublon : ${word.fr}`).toBe(false);
      seen.add(key);
    }
    for (const theme of themes) expect(theme.ta, theme.fr).toMatch(/[஀-௿]/);
  });

  it('A1 : au moins 1000 mots, presque tous avec leur propre image', () => {
    const { words } = read('a1');
    expect(words.length).toBeGreaterThanOrEqual(1000);
    expect(words.filter((word) => word.img).length / words.length).toBeGreaterThan(0.9);
  });

  it('recherche sans accents, en français ou en tamoul, et par thème', () => {
    const words = [
      { fr: 'la fenêtre', ta: 'சன்னல்', t: 'a' },
      { fr: 'le café', ta: 'காபி', t: 'b' }
    ];
    expect(normalizeSearch('Fenêtre')).toBe('fenetre');
    expect(filterWords(words, { query: 'fenetre' }).map((w) => w.fr)).toEqual(['la fenêtre']);
    expect(filterWords(words, { query: 'காபி' }).map((w) => w.fr)).toEqual(['le café']);
    expect(filterWords(words, { theme: 'a' }).map((w) => w.fr)).toEqual(['la fenêtre']);
  });
});

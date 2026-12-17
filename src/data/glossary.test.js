// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { renderGlossary } from '../../scripts/build-glossary.mjs';
import core from './glossary-core';

describe('dictionnaire au toucher (données)', () => {
  it('glossary.json est à jour (sinon : npm run build:glossary)', async () => {
    const current = readFileSync(new URL('./glossary.json', import.meta.url), 'utf8');
    expect(current).toBe(await renderGlossary());
  });

  it('chaque entrée a un sens tamoul, sans anglais', () => {
    const vocab = JSON.parse(readFileSync(new URL('./glossary.json', import.meta.url), 'utf8'));
    expect(Object.keys(vocab).length).toBeGreaterThan(300);
    for (const [key, [ta, fr, level]] of Object.entries(vocab)) {
      expect(ta, key).toMatch(/[஀-௿]/);
      expect(fr.length, key).toBeGreaterThan(0);
      expect(['A1', 'A2', 'B1', 'B2']).toContain(level);
    }
    for (const [key, entry] of Object.entries(core)) {
      expect(key).toBe(key.toLowerCase());
      expect(entry.ta, key).toMatch(/[஀-௿]/);
      expect(`${entry.ta} ${entry.note ?? ''}`, key).not.toMatch(/\b(the|and|of|with)\b/i);
    }
  });
});

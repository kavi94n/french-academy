import { describe, expect, it } from 'vitest';

describe('environnement des tests de composants', () => {
  it('ne vise aucun projet Supabase réel (adresses factices prioritaires sur .env.test.local)', () => {
    expect(import.meta.env.VITE_SUPABASE_URL).toBe('http://supabase.invalid');
    expect(import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY).toBe('sb_publishable_vitest');
    expect(import.meta.env.VITE_SUPABASE_URL).not.toMatch(/pheosjvetkelgtaprlyh|ckeqlgfpqgyerwgusslt|zisamvztsswesfwgamjv/);
  });

  it('bloque tout appel réseau', async () => {
    await expect(fetch('https://example.com')).rejects.toThrow('Réseau interdit');
  });
});

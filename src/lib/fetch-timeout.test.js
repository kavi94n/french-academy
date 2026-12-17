import { afterEach, describe, expect, it, vi } from 'vitest';
import { withTimeout } from './fetch-timeout';

// Faux fetch qui ne répond jamais, sauf annulation (comme une connexion figée).
const hangingFetch = vi.fn((_, init) => new Promise((_, reject) => {
  init.signal.addEventListener('abort', () => reject(init.signal.reason));
}));

afterEach(() => vi.useRealTimers());

describe('délai maximal des requêtes', () => {
  it('une requête figée échoue après le délai', async () => {
    vi.useFakeTimers();
    const request = withTimeout(hangingFetch, 1000)('https://exemple.invalid');
    const outcome = expect(request).rejects.toMatchObject({ name: 'TimeoutError' });
    await vi.advanceTimersByTimeAsync(1000);
    await outcome;
  });

  it('une réponse rapide passe normalement', async () => {
    const ok = vi.fn(async () => ({ ok: true }));
    await expect(withTimeout(ok, 1000)('https://exemple.invalid', { method: 'POST' })).resolves.toEqual({ ok: true });
    expect(ok.mock.calls[0][1].method).toBe('POST');
  });

  it('l’annulation demandée par l’appelant est respectée', async () => {
    const caller = new AbortController();
    const request = withTimeout(hangingFetch, 60_000)('https://exemple.invalid', { signal: caller.signal });
    caller.abort(new DOMException('annulé', 'AbortError'));
    await expect(request).rejects.toMatchObject({ name: 'AbortError' });
  });
});

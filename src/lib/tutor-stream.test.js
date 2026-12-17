import { describe, expect, it, vi } from 'vitest';

// Streaming du professeur : la réaction française arrive tôt (Claire commence à parler), puis la réponse
// entière. Un flux coupé après la réaction garde ce qui a été dit, sans erreur.
vi.mock('../supabase', () => ({ default: {} }));
const { readTutorStream } = await import('./tutor');

function responseOf(chunks) {
  const encoder = new TextEncoder();
  let i = 0;
  return {
    body: {
      getReader: () => ({
        read: async () => (i < chunks.length ? { value: encoder.encode(chunks[i++]), done: false } : { value: undefined, done: true }),
        cancel: async () => {}
      })
    }
  };
}
const event = (e) => `data: ${JSON.stringify(e)}\n\n`;

describe('lecture du flux du professeur', () => {
  it('réaction donnée tôt, puis réponse entière avec le reste à dire', async () => {
    const onFrench = vi.fn();
    const reply = { french: 'Super ! Tu connais Lyon ?', tamil: 'நன்று', correction: '', question: 'Tu aimes cuisiner ?' };
    // Événement coupé en deux morceaux : il doit être recollé.
    const full = event({ type: 'fr', text: 'Super !' }) + event({ type: 'done', reply, rest: 'Tu connais Lyon ?' });
    const result = await readTutorStream(responseOf([full.slice(0, 15), full.slice(15)]), onFrench);
    expect(onFrench).toHaveBeenCalledTimes(1);
    expect(onFrench).toHaveBeenCalledWith('Super !');
    expect(result).toEqual({ ...reply, early: 'Super !', rest: 'Tu connais Lyon ?' });
  });

  it('sans réaction précoce : tout le français reste à dire', async () => {
    const onFrench = vi.fn();
    const reply = { french: 'Bonjour !', tamil: '', correction: '', question: 'Ça va ?' };
    const result = await readTutorStream(responseOf([event({ type: 'done', reply, rest: 'Bonjour !' })]), onFrench);
    expect(onFrench).not.toHaveBeenCalled();
    expect(result.rest).toBe('Bonjour !');
  });

  it('erreur avant la réaction : code transmis', async () => {
    const result = await readTutorStream(responseOf([event({ type: 'error', error: 'busy' })]), vi.fn());
    expect(result).toEqual({ error: 'busy' });
  });

  it('flux coupé après la réaction : ce qui a été dit est gardé', async () => {
    const result = await readTutorStream(responseOf([event({ type: 'fr', text: 'Ah, super !' })]), vi.fn());
    expect(result).toEqual({ french: 'Ah, super !', tamil: '', correction: '', question: '', early: 'Ah, super !', rest: '' });
  });

  it('flux vide : professeur indisponible', async () => {
    expect(await readTutorStream(responseOf([]), vi.fn())).toEqual({ error: 'tutor_unavailable' });
  });
});

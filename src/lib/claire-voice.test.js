import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// Voix de Claire : son tour est dit dans l'ordre réaction (français) → explication (tamoul) → question
// (français, toujours en dernier). Voix « serveur » : toutes les parties sont demandées en même temps.
const invoke = vi.fn();
const playClip = vi.fn();
const speakFrench = vi.fn();
const speakTamil = vi.fn();

vi.mock('../supabase', () => ({ default: { functions: { invoke: (...args) => invoke(...args) } } }));
vi.mock('./speech', () => ({
  playClip: (...args) => playClip(...args),
  speakFrench: (...args) => speakFrench(...args),
  speakTamil: (...args) => speakTamil(...args)
}));

const flush = async () => {
  for (let i = 0; i < 6; i += 1) await new Promise((resolve) => setTimeout(resolve, 0));
};

async function load(voice = 'azure') {
  vi.resetModules();
  vi.stubEnv('VITE_CLAIRE_VOICE', voice);
  return import('./claire-voice');
}

describe('voix de Claire', () => {
  beforeEach(() => {
    invoke.mockReset();
    playClip.mockReset();
    speakFrench.mockReset();
    speakTamil.mockReset();
    let n = 0;
    invoke.mockImplementation(async () => ({ data: new Blob(['x'], { type: 'audio/mpeg' }), error: null }));
    globalThis.URL.createObjectURL = vi.fn(() => `blob:${++n}`);
    globalThis.URL.revokeObjectURL = vi.fn();
  });
  afterEach(() => vi.unstubAllEnvs());

  it('serveur : trois demandes en parallèle, lues dans l’ordre français → tamoul → question, puis onEnd', async () => {
    playClip.mockResolvedValue('ended');
    const { sayClaire } = await load();
    const onEnd = vi.fn();
    expect(sayClaire({ fr: 'On dit : « j’ai acheté ».', ta: 'கடந்த காலம்.', q: 'Et toi ?', onEnd })).toBe(true);
    expect(invoke.mock.calls.map(([, { body }]) => body)).toEqual([
      { fr: 'On dit : « j’ai acheté ».', ta: '' },
      { fr: '', ta: 'கடந்த காலம்.' },
      { fr: 'Et toi ?', ta: '' }
    ]);
    await flush();
    expect(playClip.mock.calls.map(([url]) => url)).toEqual(['blob:1', 'blob:2', 'blob:3']);
    expect(onEnd).toHaveBeenCalledTimes(1);
    expect(speakFrench).not.toHaveBeenCalled();
  });

  it('sans note tamoule : réaction puis question', async () => {
    playClip.mockResolvedValue('ended');
    const { sayClaire } = await load();
    const onEnd = vi.fn();
    sayClaire({ fr: 'Super !', q: 'Tu habites où ?', onEnd });
    await flush();
    expect(invoke).toHaveBeenCalledTimes(2);
    expect(playClip).toHaveBeenCalledTimes(2);
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('voix serveur indisponible : les voix du navigateur lisent tout, dans le même ordre', async () => {
    invoke.mockResolvedValue({ data: null, error: new Error('down') });
    const order = [];
    speakFrench.mockImplementation((text, { onEnd }) => { order.push(text); onEnd(); return true; });
    speakTamil.mockImplementation((text, { onEnd }) => { order.push(text); onEnd(); return true; });
    const { sayClaire } = await load();
    const onEnd = vi.fn();
    sayClaire({ fr: 'Bonjour !', ta: 'வணக்கம்', q: 'Ça va ?', onEnd });
    await flush();
    expect(playClip).not.toHaveBeenCalled();
    expect(order).toEqual(['Bonjour !', 'வணக்கம்', 'Ça va ?']);
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('interrompue (stopClaire) : la suite n’est pas jouée et onEnd n’est pas appelé', async () => {
    let finishFrench;
    playClip.mockImplementationOnce(() => new Promise((resolve) => { finishFrench = resolve; }));
    const { sayClaire, stopClaire } = await load();
    const onEnd = vi.fn();
    sayClaire({ fr: 'Bonjour !', ta: 'வணக்கம்', q: 'Ça va ?', onEnd });
    await flush();
    stopClaire();
    finishFrench('stopped');
    await flush();
    expect(playClip).toHaveBeenCalledTimes(1);
    expect(onEnd).not.toHaveBeenCalled();
  });

  it('voix du navigateur seule : stopClaire empêche la partie suivante', async () => {
    let afterFrench;
    speakFrench.mockImplementationOnce((text, { onEnd }) => { afterFrench = onEnd; return true; });
    const { sayClaire, stopClaire } = await load('');
    const onEnd = vi.fn();
    expect(sayClaire({ fr: 'Bonjour !', ta: 'வணக்கம்', q: 'Ça va ?', onEnd })).toBe(true);
    stopClaire();
    afterFrench(); // la voix interrompue signale sa fin
    expect(speakTamil).not.toHaveBeenCalled();
    expect(onEnd).not.toHaveBeenCalled();
  });
  it('streaming : la réaction est dite tout de suite, la suite (tamoul, question) dès qu’elle arrive', async () => {
    let finishFrench;
    playClip.mockImplementationOnce(() => new Promise((resolve) => { finishFrench = resolve; })).mockResolvedValue('ended');
    const { sayClaire } = await load();
    const onEnd = vi.fn();
    let giveRest;
    const more = new Promise((resolve) => { giveRest = resolve; });
    expect(sayClaire({ fr: 'Super !', more, onEnd })).toBe(true);
    await flush();
    expect(playClip).toHaveBeenCalledTimes(1); // Claire parle déjà
    giveRest({ fr: '', ta: 'நன்று', q: 'Et toi ?' });
    await flush();
    // La voix de la suite est demandée pendant que Claire parle encore.
    expect(invoke.mock.calls.map(([, { body }]) => body)).toEqual([{ fr: 'Super !', ta: '' }, { fr: '', ta: 'நன்று' }, { fr: 'Et toi ?', ta: '' }]);
    finishFrench('ended');
    await flush();
    expect(playClip.mock.calls.map(([url]) => url)).toEqual(['blob:1', 'blob:2', 'blob:3']);
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('streaming : suite vide ou absente (réponse coupée) : onEnd après la réaction', async () => {
    playClip.mockResolvedValue('ended');
    const { sayClaire } = await load();
    const onEnd = vi.fn();
    sayClaire({ fr: 'Super !', more: Promise.resolve(null), onEnd });
    await flush();
    expect(playClip).toHaveBeenCalledTimes(1);
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('streaming, voix du navigateur : réaction puis suite, dans l’ordre', async () => {
    const order = [];
    speakFrench.mockImplementation((text, { onEnd }) => { order.push(text); onEnd(); return true; });
    speakTamil.mockImplementation((text, { onEnd }) => { order.push(text); onEnd(); return true; });
    const { sayClaire } = await load('');
    const onEnd = vi.fn();
    sayClaire({ fr: 'Super !', more: Promise.resolve({ ta: 'நன்று', q: 'Et toi ?' }), onEnd });
    await flush();
    expect(order).toEqual(['Super !', 'நன்று', 'Et toi ?']);
    expect(onEnd).toHaveBeenCalledTimes(1);
  });
});

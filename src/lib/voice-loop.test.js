import { describe, expect, it, vi } from 'vitest';
import { createVoiceLoop } from './voice-loop';

// Faux micro et fausse voix : chaque écoute est gardée pour que le test décide de ce qui s'y passe.
function setup(options = {}) {
  const sessions = [];
  const states = [];
  const spoken = [];
  const transcripts = [];
  const stops = [];
  const listen = vi.fn((handlers) => {
    const session = { ...handlers, stopped: false };
    sessions.push(session);
    return () => {
      session.stopped = true;
    };
  });
  const speak = vi.fn((text, onEnd) => {
    spoken.push({ text, onEnd });
    return options.canSpeak ?? true;
  });
  const loop = createVoiceLoop({
    listen,
    speak,
    onTranscript: (text) => transcripts.push(text),
    onState: (state) => states.push(state),
    onStop: (reason) => stops.push(reason)
  });
  return { loop, sessions, states, spoken, transcripts, stops, listen };
}

describe('conversation vocale mains libres', () => {
  it('salutation dite, puis écoute ; la phrase entendue est envoyée ; la réponse est dite puis le micro se rouvre', () => {
    const t = setup();
    t.loop.start('Bonjour !');
    expect(t.spoken[0].text).toBe('Bonjour !');
    expect(t.states).toEqual(['speaking']);
    t.spoken[0].onEnd();
    expect(t.states.at(-1)).toBe('listening');

    t.sessions[0].onResult('  Je m’appelle Arun  ');
    t.sessions[0].onEnd();
    expect(t.transcripts).toEqual(['Je m’appelle Arun']);
    expect(t.states.at(-1)).toBe('thinking');
    expect(t.listen).toHaveBeenCalledTimes(1); // pas de nouvelle écoute pendant la réflexion

    t.loop.replied('Enchantée, Arun !');
    expect(t.states.at(-1)).toBe('speaking');
    t.spoken[1].onEnd();
    expect(t.listen).toHaveBeenCalledTimes(2);
    expect(t.states.at(-1)).toBe('listening');
  });

  it('silence : une nouvelle écoute, puis arrêt automatique après deux silences', () => {
    const t = setup();
    t.loop.start();
    t.sessions[0].onError('no-speech');
    t.sessions[0].onEnd();
    expect(t.listen).toHaveBeenCalledTimes(2);
    t.sessions[1].onEnd();
    expect(t.loop.isActive()).toBe(false);
    expect(t.stops).toEqual(['no-speech']);
    expect(t.states.at(-1)).toBe('idle');
  });

  it('micro refusé : arrêt immédiat avec la raison, sans nouvelle écoute', () => {
    const t = setup();
    t.loop.start();
    t.sessions[0].onError('not-allowed');
    t.sessions[0].onEnd();
    expect(t.stops).toEqual(['not-allowed']);
    expect(t.listen).toHaveBeenCalledTimes(1);
  });

  it('« arrêter » ferme le micro ; une réponse arrivée ensuite n’est plus dite', () => {
    const t = setup();
    t.loop.start();
    t.loop.stop();
    expect(t.sessions[0].stopped).toBe(true);
    t.sessions[0].onEnd();
    t.loop.replied('Trop tard');
    expect(t.spoken).toEqual([]);
    expect(t.listen).toHaveBeenCalledTimes(1);
    expect(t.stops).toEqual(['user']);
  });

  it('sans voix disponible : la réponse n’est pas dite et le micro se rouvre directement', () => {
    const t = setup({ canSpeak: false });
    t.loop.start('Bonjour !');
    expect(t.listen).toHaveBeenCalledTimes(1);
    expect(t.states).toEqual(['speaking', 'listening']);
  });

  it('échec de l’envoi : la boucle s’arrête avec la raison donnée', () => {
    const t = setup();
    t.loop.start();
    t.sessions[0].onResult('Bonjour');
    t.loop.failed('daily_limit');
    expect(t.stops).toEqual(['daily_limit']);
    expect(t.loop.isActive()).toBe(false);
  });

  it('« முடித்தேன் » : finishTurn arrête l’écoute en cours (ce qui a été entendu est alors envoyé)', () => {
    const t = setup();
    t.loop.start(null);
    t.loop.finishTurn();
    expect(t.sessions[0].stopped).toBe(true);
  });

  it('pause avant le micro (iPhone) : l’écoute commence après resumeDelayMs', () => {
    vi.useFakeTimers();
    const listen = vi.fn(() => () => {});
    let end;
    const loop = createVoiceLoop({ listen, speak: (text, onEnd) => { end = onEnd; return true; }, onTranscript: () => {}, resumeDelayMs: 500 });
    loop.start('Bonjour !');
    end();
    expect(listen).not.toHaveBeenCalled();
    vi.advanceTimersByTime(500);
    expect(listen).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it('iPhone (tapToTalk) : après Claire, le micro essaie de se rouvrir seul ; si Safari refuse, un toucher sur le bouton micro suffit', () => {
    const sessions = [];
    const states = [];
    let end;
    const loop = createVoiceLoop({
      listen: (handlers) => { sessions.push(handlers); return () => {}; },
      speak: (text, onEnd) => { end = onEnd; return true; },
      onTranscript: () => {},
      onState: (state) => states.push(state),
      tapToTalk: true
    });
    loop.start('Bonjour !');
    end();
    expect(states.at(-1)).toBe('listening'); // essai automatique, sans toucher
    expect(sessions).toHaveLength(1);
    sessions[0].onError('not-allowed'); // Safari refuse sans geste
    sessions[0].onEnd();
    expect(states.at(-1)).toBe('your-turn');
    expect(loop.isActive()).toBe(true); // la conversation continue
    loop.listenNow(); // toucher sur le bouton micro
    expect(states.at(-1)).toBe('listening');
    sessions[1].onEnd(); // pas de parole : on attend de nouveau le toucher, sans arrêter
    expect(states.at(-1)).toBe('your-turn');
    expect(loop.isActive()).toBe(true);
  });

  it('iPhone qui accepte : la conversation continue sans aucun toucher', () => {
    const sessions = [];
    const transcripts = [];
    let end;
    const loop = createVoiceLoop({
      listen: (handlers) => { sessions.push(handlers); return () => {}; },
      speak: (text, onEnd) => { end = onEnd; return true; },
      onTranscript: (text) => transcripts.push(text),
      tapToTalk: true
    });
    loop.start('Bonjour !');
    end();
    sessions[0].onResult('Je m’appelle Kavi');
    sessions[0].onEnd();
    loop.replied('Enchantée !');
    end();
    expect(sessions).toHaveLength(2); // rouvert tout seul après la 2e réponse
    expect(transcripts).toEqual(['Je m’appelle Kavi']);
  });

  it('une seule réponse par écoute, rien après l’arrêt', () => {
    const sessions = [];
    const transcripts = [];
    const loop = createVoiceLoop({
      listen: (handlers) => { sessions.push(handlers); return () => {}; },
      speak: () => true,
      onTranscript: (text) => transcripts.push(text)
    });
    loop.start();
    sessions[0].onResult('Bonjour');
    sessions[0].onResult('Bonjour encore'); // résultat en double du navigateur
    expect(transcripts).toEqual(['Bonjour']);
    loop.replied('Salut !');
    loop.stop();
    sessions[0].onEnd();
    expect(sessions).toHaveLength(1); // pas de micro rouvert après l’arrêt
  });

  it('« ✋ » : l’élève coupe Claire ; sa voix s’arrête, le micro s’ouvre, et la fin tardive de la phrase ne rouvre pas le micro une 2e fois', () => {
    const sessions = [];
    const states = [];
    const onInterrupt = vi.fn();
    let end;
    const loop = createVoiceLoop({
      listen: (handlers) => { sessions.push(handlers); return () => {}; },
      speak: (text, onEnd) => { end = onEnd; return true; },
      onTranscript: () => {},
      onState: (state) => states.push(state),
      onInterrupt,
      tapToTalk: true // même sur iPhone : le toucher « ✋ » ouvre le micro directement
    });
    loop.start('Bonjour ! Comment tu t’appelles ?');
    expect(states.at(-1)).toBe('speaking');
    loop.interrupt();
    expect(onInterrupt).toHaveBeenCalledTimes(1);
    expect(states.at(-1)).toBe('listening');
    expect(sessions).toHaveLength(1);
    end(); // la voix interrompue se termine en retard
    expect(states.at(-1)).toBe('listening');
    expect(sessions).toHaveLength(1);
  });

  it('« ✋ » sans effet quand Claire ne parle pas', () => {
    const onInterrupt = vi.fn();
    const listen = vi.fn(() => () => {});
    const loop = createVoiceLoop({ listen, speak: () => true, onTranscript: () => {}, onInterrupt });
    loop.interrupt(); // conversation arrêtée
    loop.start();
    loop.interrupt(); // le micro écoute déjà
    expect(onInterrupt).not.toHaveBeenCalled();
    expect(listen).toHaveBeenCalledTimes(1);
  });

  it('« 🔁 » : Claire redit sa dernière réponse sans nouvel envoi ; ce que le micro entendait est ignoré', () => {
    const sessions = [];
    const said = [];
    const transcripts = [];
    let end;
    const loop = createVoiceLoop({
      listen: (handlers) => { const s = { ...handlers, stopped: false }; sessions.push(s); return () => { s.stopped = true; }; },
      speak: (text, onEnd) => { said.push(text); end = onEnd; return true; },
      onTranscript: (text) => transcripts.push(text)
    });
    loop.start({ fr: 'Bonjour !', q: 'Comment tu t’appelles ?' });
    end();
    expect(sessions).toHaveLength(1);
    loop.repeat();
    expect(sessions[0].stopped).toBe(true);
    expect(said).toEqual([{ fr: 'Bonjour !', q: 'Comment tu t’appelles ?' }, { fr: 'Bonjour !', q: 'Comment tu t’appelles ?' }]);
    sessions[0].onResult('bruit'); // résultat tardif de l’écoute annulée
    sessions[0].onEnd();
    expect(transcripts).toEqual([]);
    end();
    expect(sessions).toHaveLength(2); // le micro se rouvre après la répétition
  });

  it('« 🔁 » après une reprise : la dernière phrase de Claire est connue', () => {
    const said = [];
    const loop = createVoiceLoop({ listen: () => () => {}, speak: (text) => { said.push(text); return true; }, onTranscript: () => {} });
    loop.start(null, { last: 'Tu habites où ?' });
    loop.repeat();
    expect(said).toEqual(['Tu habites où ?']);
  });
});

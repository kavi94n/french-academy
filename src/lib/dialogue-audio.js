// Compréhension de l'oral : lecture d'un dialogue avec une voix par personne (voix françaises du
// navigateur) et trois débits. Sans au moins deux voix françaises, le document est lu d'un seul tenant
// par speakFrench (qui utilise les fichiers audio enregistrés quand ils existent).
import { FRENCH, frenchVoices, segmentsFor, speakFrench, speakSequence, SPEECH_MODES, stopSpeaking } from './speech';

// Débits : lent pour débuter, naturel pour les niveaux intermédiaires, rapide pour B2.
export const SPEEDS = {
  lent: { ta: 'மெதுவாக', fr: 'lent', mode: 'slow', rate: SPEECH_MODES.slow.rate, pauseMs: SPEECH_MODES.slow.pauseMs },
  naturel: { ta: 'இயல்பாக', fr: 'naturel', mode: 'normal', rate: 1, pauseMs: 250 },
  rapide: { ta: 'வேகமாக', fr: 'rapide', mode: 'normal', rate: 1.15, pauseMs: 120 }
};
export const DEFAULT_SPEED = { A1: 'lent', A2: 'naturel', B1: 'naturel', B2: 'rapide' };

// Une voix par personne, différente tant qu'il y en a assez (ordre d'apparition des personnes).
export function speakerVoices(lines, voices) {
  const map = new Map();
  for (const line of lines) {
    const who = line.who ?? '';
    if (!map.has(who)) map.set(who, voices.length ? voices[map.size % voices.length] : null);
  }
  return map;
}

export function multiVoiceAvailable() {
  return frenchVoices().length >= 2;
}

let playing = 0;

// Lit les répliques l'une après l'autre. onLine(index) avant chaque réplique ; onEnd() à la fin ou à l'arrêt.
export async function playDialogue(lines, { speed = 'naturel', multiVoice = multiVoiceAvailable(), onLine, onEnd } = {}) {
  const chosen = SPEEDS[speed] ?? SPEEDS.naturel;
  const id = ++playing;
  if (!multiVoice) {
    speakFrench(lines.map((line) => line.fr).join(' '), { mode: chosen.mode, onEnd });
    return;
  }
  const voices = speakerVoices(lines, frenchVoices());
  for (const [index, line] of lines.entries()) {
    if (id !== playing) return;
    onLine?.(index);
    const { completed } = await speakSequence(segmentsFor(line.fr, chosen.mode), {
      lang: FRENCH, rate: chosen.rate, pauseMs: chosen.pauseMs, voice: voices.get(line.who ?? '') ?? undefined
    });
    if (!completed || id !== playing) return;
    await new Promise((resolve) => setTimeout(resolve, chosen.pauseMs * 2));
  }
  if (id === playing) onEnd?.();
}

export function stopDialogue() {
  playing += 1;
  stopSpeaking();
}

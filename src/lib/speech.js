// Browser speech helpers (Web Speech API, free, no server): French (fr-FR) and Tamil (ta-IN).
// - Speech output works in all modern browsers, but a Tamil voice is not installed everywhere
//   (often present on Android/ChromeOS, often missing on Windows desktops): hasVoice('ta-IN')
//   tells the UI whether to offer it.
// - Speech recognition is available in Chrome, Edge and Safari only (canListen). In Chrome the audio
//   is processed by the browser vendor's servers: the UI says so before the first use.
//
// French reading (fixed in this version; see docs/AUDIO-FRANCAIS.md):
//   - the most natural installed French voice is chosen (neural / online / enhanced first);
//   - the text is cleaned for speech (« je / j’ », « content(e) », « … » are not read literally);
//   - the text is split into sentences, or into word groups in « répétition » mode, and real
//     silences are inserted BETWEEN utterances: the voice itself is never stretched;
//   - three modes: slow (learners), normal, répétition (groups of words with pauses).
//   The engine rate stays between 0.8 and 1, a range where voices keep their natural prosody.

export const FRENCH = 'fr-FR';
export const TAMIL = 'ta-IN';

export const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

const RecognitionClass =
  typeof window !== 'undefined'
    ? window.SpeechRecognition || window.webkitSpeechRecognition
    : undefined;

export const canListen = Boolean(RecognitionClass);

// ------------------------------------------------------------------ voices

// Higher is better. Natural (neural/online) voices sound far clearer than legacy local ones.
export function frenchVoiceScore(voice) {
  const lang = voice.lang.replace('_', '-');
  let score = 0;
  if (lang === FRENCH) score += 4;
  else if (lang.startsWith('fr')) score += 1; // fr-CA, fr-BE, fr-CH: understandable but not the target accent
  if (/natural|neural|online|enhanced|premium|google/i.test(voice.name)) score += 6;
  if (voice.localService === false) score += 1;
  if (/compact|espeak|eloquence/i.test(voice.name)) score -= 6;
  return score;
}

function voicesFor(lang) {
  if (!canSpeak) return [];
  const prefix = lang.slice(0, 2);
  const voices = window.speechSynthesis.getVoices().filter((voice) => voice.lang.startsWith(prefix));
  if (lang === FRENCH) return [...voices].sort((a, b) => frenchVoiceScore(b) - frenchVoiceScore(a));
  // Tamil: unchanged behaviour (exact language first, then the others of the same prefix).
  return [
    ...voices.filter((voice) => voice.lang === lang || voice.lang.replace('_', '-') === lang),
    ...voices.filter((voice) => voice.lang !== lang && voice.lang.replace('_', '-') !== lang)
  ];
}

export function hasVoice(lang) {
  return voicesFor(lang).length > 0;
}

export function bestVoice(lang) {
  return voicesFor(lang)[0] ?? null;
}

// Voices load asynchronously in Chrome: calls `callback` when the list changes. Returns unsubscribe.
export function onVoicesChanged(callback) {
  if (!canSpeak || !window.speechSynthesis.addEventListener) return () => {};
  window.speechSynthesis.addEventListener('voiceschanged', callback);
  return () => window.speechSynthesis.removeEventListener('voiceschanged', callback);
}

// ------------------------------------------------------------------ French text preparation

// What the learner reads is not always what should be heard: notations are turned into speech.
export function prepareFrenchForSpeech(text) {
  return String(text ?? '')
    .replace(/\s*\((?:e|s|es|x|ne|le)\)/gi, '') // content(e) -> content ; ami(e)s -> amis
    .replace(/\s*\/\s*/g, ', ') // je / j’ -> je, j’
    .replace(/\s*\(([^)]*)\)/g, ', $1,') // (DAB) -> , DAB,
    .replace(/\s*(?:\.\.\.|…)\s*/g, ', ') // ellipsis -> pause
    .replace(/[|=→←—–]+/g, ', ')
    .replace(/[\p{Extended_Pictographic}\u{FE0F}]/gu, '')
    .replace(/\s*,\s*(,\s*)+/g, ', ')
    .replace(/\s+/g, ' ')
    .replace(/^[\s,]+|[\s,]+$/g, '')
    .trim();
}

export function splitSentences(text) {
  return prepareFrenchForSpeech(text)
    .split(/(?<=[.!?;:])\s+/)
    .map((part) => part.trim())
    .filter(Boolean);
}

// Words after which a group must NOT be cut: they are bound to the next word (liaison,
// enchaînement, élision): « les | amis », « nous | avons », « c’est | un » would break the sound.
const BOUND_WORDS = new Set([
  'le', 'la', 'les', "l'", 'un', 'une', 'des', 'du', 'de', "d'", 'au', 'aux',
  'mon', 'ton', 'son', 'ma', 'ta', 'sa', 'mes', 'tes', 'ses', 'notre', 'votre', 'nos', 'vos', 'leur', 'leurs',
  'ce', 'cet', 'cette', 'ces', 'quel', 'quelle', 'quels', 'quelles',
  'je', "j'", 'tu', 'il', 'elle', 'on', 'nous', 'vous', 'ils', 'elles', 'me', "m'", 'te', "t'", 'se', "s'", 'y', 'en', 'ne', "n'",
  'très', 'plus', 'moins', 'trop', 'bien', 'tout', 'tous', 'quand', 'dont', 'sans', 'dans', 'chez', 'pour', 'avec', 'sur', 'sous', 'par',
  "c'est", 'est', 'sont', 'a', 'ont', 'qui', 'que', "qu'", 'et', 'mais', 'ou', 'à'
]);

// Words that naturally START a new group (preposition, conjunction, relative): cut before them.
const GROUP_STARTERS = new Set(['avec', 'pour', 'dans', 'chez', 'sans', 'sur', 'sous', 'et', 'mais', 'ou', 'parce', 'quand',
  'qui', 'que', 'où', 'si', 'car', 'puis', 'ensuite', 'depuis', 'pendant', 'après', 'avant']);

const normalizeWord = (word) => word.toLowerCase().replace(/[’`]/g, "'").replace(/[.,;:!?«»"]/g, '');

// « répétition » mode: groups of about 2 to 4 words, cut at punctuation or after a free word.
export function splitGroups(sentence, { maxWords = 4, starterMin = 3 } = {}) {
  const words = prepareFrenchForSpeech(sentence).split(' ').filter(Boolean);
  const groups = [];
  let current = [];
  words.forEach((word, index) => {
    current.push(word);
    const last = index === words.length - 1;
    const punctuation = /[,;:.!?]$/.test(word);
    const bound = BOUND_WORDS.has(normalizeWord(word)) || /['’]$/.test(word);
    const nextStarts = !last && GROUP_STARTERS.has(normalizeWord(words[index + 1]));
    if (last || punctuation || (!bound && (current.length >= maxWords || (current.length >= starterMin && nextStarts))) || current.length >= maxWords + 2) {
      groups.push(current.join(' '));
      current = [];
    }
  });
  return groups;
}

// ------------------------------------------------------------------ reading modes

// Measured in real browsers (docs/AUDIO-FRANCAIS.md): Chrome ignores the rate with local Windows
// voices, Edge applies 0.8 but not 0.9. The slowing that works everywhere therefore comes from
// SILENCES at the natural breaks of the sentence (punctuation, clauses), not from the rate.
//   phrase: breath groups of up to ~7 words (slow mode); group: 2-4 words (repetition mode).
export const SPEECH_MODES = {
  slow: { label: 'மெதுவாக', rate: 0.8, pauseMs: 550, sentencePauseMs: 900, unit: 'phrase' },
  normal: { label: 'இயல்பாக', rate: 1, pauseMs: 250, sentencePauseMs: 250, unit: 'sentence' },
  repeat: { label: 'பிரித்துப் படி', rate: 0.8, pauseMs: 900, sentencePauseMs: 1200, unit: 'group' }
};

const UNIT_OPTIONS = { phrase: { maxWords: 7, starterMin: 4 }, group: { maxWords: 4, starterMin: 3 } };

// Segments to read: [{ text, pauseAfter }]. The pause after the last segment of a sentence is longer.
export function segmentsFor(text, mode) {
  const config = SPEECH_MODES[mode] ?? SPEECH_MODES.normal;
  const options = UNIT_OPTIONS[config.unit];
  return splitSentences(text).flatMap((sentence) => {
    const parts = options ? splitGroups(sentence, options) : [sentence];
    return parts.map((part, index) => ({ text: part, pauseAfter: index === parts.length - 1 ? config.sentencePauseMs : config.pauseMs }));
  });
}

// ------------------------------------------------------------------ playback

let session = 0; // incremented on every new reading: older queued segments are dropped
let liveUtterance = null; // kept referenced: Chrome may garbage-collect it and never fire onend

function speakSegment(text, { lang, rate, voice }) {
  return new Promise((resolve) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate;
    if (voice) utterance.voice = voice;
    utterance.onend = () => resolve('end');
    utterance.onerror = (event) => resolve(event?.error ?? 'error');
    liveUtterance = utterance;
    window.speechSynthesis.speak(utterance);
  });
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Reads segments one after the other with real silences in between. Resolves with
// { completed, segments }; `completed` is false when another reading or stopSpeaking() interrupted it.
export async function speakSequence(segments, { lang = FRENCH, rate = 1, pauseMs = 300, onSegment, onEnd } = {}) {
  if (!canSpeak || segments.length === 0) {
    onEnd?.();
    return { completed: false, segments: 0 };
  }
  const id = ++session;
  window.speechSynthesis.cancel();
  const voice = bestVoice(lang);
  let spoken = 0;
  for (const [index, item] of segments.entries()) {
    if (id !== session) break;
    const segment = typeof item === 'string' ? { text: item, pauseAfter: pauseMs } : item;
    onSegment?.(index, segment.text);
    await speakSegment(segment.text, { lang, rate, voice });
    if (id !== session) break;
    spoken += 1;
    if (index < segments.length - 1) await wait(segment.pauseAfter ?? pauseMs);
  }
  const completed = id === session && spoken === segments.length;
  if (id === session) liveUtterance = null;
  onEnd?.();
  return { completed, segments: spoken };
}

let preferredMode = null;
let contextLevel = null; // level of the lesson on screen (sets the default mode)
const MODE_KEY = 'fa-speech-mode';
const listeners = new Set();

export function getSpeechMode(level = contextLevel) {
  if (!preferredMode) {
    try {
      const stored = window.localStorage.getItem(MODE_KEY);
      if (stored && SPEECH_MODES[stored]) preferredMode = stored;
    } catch {
      // storage unavailable (private mode): fall back to the level default
    }
  }
  return preferredMode ?? defaultModeForLevel(level);
}

export function defaultModeForLevel(level) {
  return level === 'B1' || level === 'B2' ? 'normal' : 'slow';
}

export function setSpeechMode(mode) {
  if (!SPEECH_MODES[mode]) return;
  preferredMode = mode;
  try {
    window.localStorage.setItem(MODE_KEY, mode);
  } catch {
    // not persisted: still applies for this visit
  }
  listeners.forEach((listener) => listener(mode));
}

export function setSpeechContextLevel(level) {
  if (contextLevel === level) return;
  contextLevel = level;
  listeners.forEach((listener) => listener(getSpeechMode()));
}

export function subscribeSpeechMode(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function speakFrench(text, { mode, level, onEnd } = {}) {
  if (!canSpeak || !text) return false;
  const chosen = SPEECH_MODES[mode] ? mode : getSpeechMode(level);
  const { rate, pauseMs } = SPEECH_MODES[chosen];
  speakSequence(segmentsFor(text, chosen), { lang: FRENCH, rate, pauseMs, onEnd });
  return true;
}

// One word, clearly: slow rate, no other processing.
export function speakFrenchWord(word, { onEnd } = {}) {
  const clean = prepareFrenchForSpeech(word).replace(/[.,;:!?]+$/, '');
  if (!canSpeak || !clean) return false;
  speakSequence([clean], { lang: FRENCH, rate: SPEECH_MODES.slow.rate, pauseMs: 0, onEnd });
  return true;
}

// Generic entry point. French goes through the reading modes above; Tamil keeps its original
// single-utterance behaviour (rate 1).
export function speak(text, { lang = FRENCH, rate, onEnd, mode, level } = {}) {
  if (lang === FRENCH) return speakFrench(text, { mode, level, onEnd });
  if (!canSpeak || !text) return false;
  session += 1;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = rate ?? 1;
  const voice = bestVoice(lang);
  if (voice) utterance.voice = voice;
  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = onEnd;
  }
  liveUtterance = utterance;
  window.speechSynthesis.speak(utterance);
  return true;
}

export function speakTamil(text, options = {}) {
  return speak(text, { rate: 1, ...options, lang: TAMIL });
}

export function stopSpeaking() {
  session += 1;
  // The interrupted utterance must not call back into a reading that no longer exists.
  if (liveUtterance && typeof liveUtterance.onend === 'function') {
    const finish = liveUtterance.onend;
    liveUtterance.onerror = null;
    liveUtterance.onend = null;
    finish(); // resolves the pending segment promise so the sequence ends cleanly (not completed)
  }
  liveUtterance = null;
  if (canSpeak) window.speechSynthesis.cancel();
}

// ------------------------------------------------------------------ recognition

// Starts one recognition session. onResult(bestTranscript, allAlternatives). Returns stop().
export function listen({ lang = FRENCH, maxAlternatives = 3, onResult, onError, onEnd } = {}) {
  if (!RecognitionClass) {
    onError?.('unsupported');
    onEnd?.();
    return () => {};
  }
  const recognition = new RecognitionClass();
  recognition.lang = lang;
  recognition.interimResults = false;
  recognition.maxAlternatives = maxAlternatives;
  recognition.onresult = (event) => {
    const result = event.results[0];
    const alternatives = Array.from({ length: result.length }, (_, i) => result[i].transcript);
    onResult?.(alternatives[0], alternatives);
  };
  recognition.onerror = (event) => onError?.(event.error);
  recognition.onend = () => onEnd?.();
  recognition.start();
  return () => recognition.stop();
}

export function listenFrench(handlers) {
  return listen({ ...handlers, lang: FRENCH });
}

export function listenTamil(handlers) {
  return listen({ ...handlers, lang: TAMIL });
}

// Recognition error codes -> Tamil message.
export function speechErrorMessage(code) {
  switch (code) {
    case 'not-allowed':
    case 'service-not-allowed':
      return 'மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது. உலாவியின் அமைப்புகளில் அனுமதியுங்கள்.';
    case 'no-speech':
      return 'எதுவும் கேட்கவில்லை. மீண்டும் பேசுங்கள்.';
    case 'audio-capture':
      return 'மைக்ரோஃபோன் கிடைக்கவில்லை.';
    case 'network':
      return 'இணைய இணைப்பில் சிக்கல்.';
    case 'language-not-supported':
      return 'இந்த உலாவி இந்த மொழியை அடையாளம் காணாது.';
    case 'unsupported':
      return 'இந்த உலாவியில் குரல் அடையாளம் இல்லை (Chrome, Edge அல்லது Safari பயன்படுத்துங்கள்).';
    default:
      return 'குரலை அடையாளம் காண முடியவில்லை. மீண்டும் முயலுங்கள்.';
  }
}

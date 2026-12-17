// Browser speech helpers (Web Speech API, free, no server): French (fr-FR) and Tamil (ta-IN).
// - Speech output works in all modern browsers, but a Tamil voice is not installed everywhere
//   (often present on Android/ChromeOS, often missing on Windows desktops): hasVoice('ta-IN')
//   tells the UI whether to offer it.
// - Speech recognition is available in Chrome, Edge and Safari only (canListen). In Chrome the audio
//   is processed by the browser vendor's servers: the UI says so before the first use.
//
// French reading (fixed in this version; see docs/AUDIO-FRANCAIS.md):
//   - the most natural installed French voice is chosen (neural / online / enhanced first), unless
//     the learner picked another one on the voice test page (/voix);
//   - the text is cleaned for speech (« je / j’ », « content(e) », « … » are not read literally);
//   - the text is split into sentences, or into word groups in « répétition » mode, and real
//     silences are inserted BETWEEN utterances: the voice itself is never stretched;
//   - three modes: slow (learners), normal, répétition (groups of words with pauses).
//   The engine rate stays between 0.8 and 1, a range where voices keep their natural prosody.
//
// Pre-recorded neural audio (lib/audio-library.js, public/audio/fr/): in « lent » and « normal »
// modes, a text whose every sentence has a recorded file is played from those files (a human-like
// Azure voice, the same on every device); otherwise the browser voice reads it as above.

import { AUDIO_MANIFEST, audioFilesFor, parseManifest } from './audio-library.js';

export const FRENCH = 'fr-FR';
export const TAMIL = 'ta-IN';

export const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

const RecognitionClass =
  typeof window !== 'undefined'
    ? window.SpeechRecognition || window.webkitSpeechRecognition
    : undefined;

export const canListen = Boolean(RecognitionClass);

// iPhone / iPad (iPadOS reports itself as a Mac with a touch screen): Safari only opens the
// microphone from a tap, so the spoken conversation asks for one tap per turn there.
export const needsTapToTalk = typeof navigator !== 'undefined'
  && (/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));

// ------------------------------------------------------------------ voices

// Higher is better. Neural voices (« Online (Natural) » in Microsoft Edge, « Google » in Chrome,
// « Premium / Enhanced » on Apple devices) sound close to a human reader; legacy local voices
// (Hortense, Paul, Julie on Windows) sound robotic.
export function frenchVoiceScore(voice) {
  const lang = voice.lang.replace('_', '-');
  let score = 0;
  if (lang === FRENCH) score += 4;
  else if (lang.startsWith('fr')) score += 1; // fr-CA, fr-BE, fr-CH: understandable but not the target accent
  if (/natural|neural|premium|enhanced|amélioré/i.test(voice.name)) score += 8;
  else if (/online|google/i.test(voice.name)) score += 6;
  if (voice.localService === false) score += 1;
  if (/compact|espeak|eloquence/i.test(voice.name)) score -= 6;
  // Toute l'application parle avec une voix de femme (choix pédagogique : même voix que les
  // enregistrements Azure). Une voix d'homme n'est utilisée qu'en dernier recours.
  if (FEMALE_VOICE.test(voice.name)) score += 3;
  if (MALE_VOICE.test(voice.name)) score -= 20;
  return score;
}

// Prénoms des voix françaises courantes (Apple, Microsoft, Google, Android).
const FEMALE_VOICE = /\b(am[ée]lie|audrey|aur[ée]lie|marie|denise|eloise|[ée]lo[iï]se|hortense|julie|vivienne|brigitte|c[ée]leste|coralie|jacqueline|jos[ée]phine|yvette|sylvie|chantal|caroline|virginie|c[ée]line|juliette|l[ée]a|charlotte|female|femme|google fran[çc]ais)\b/i; // « Google français » est une voix de femme
const MALE_VOICE = /\b(thomas|henri|paul|r[ée]my|jacques|daniel|nicolas|alain|claude|j[ée]r[ôo]me|antoine|fabrice|yves|jean|guillaume|f[ée]lix|maurice|alexandre|gr[ae]ndpa|grand-p[èe]re|male|homme)\b/i;

// Quality category shown to the learner: 'natural' (neural, human-like), 'standard' (clear, a little
// synthetic: Google voices), 'basic' (robotic: legacy local voices).
export function voiceQuality(voice) {
  if (!voice) return 'none';
  if (/natural|neural|premium|enhanced|amélioré/i.test(voice.name)) return 'natural';
  if (/compact|espeak|eloquence/i.test(voice.name)) return 'basic';
  if (/online|google/i.test(voice.name)) return 'standard';
  return /microsoft|desktop/i.test(voice.name) ? 'basic' : 'standard';
}

// The learner may pick a French voice on the voice test page; remembered in this browser only.
const VOICE_KEY = 'fa-french-voice';
let preferredVoiceName;

export function getPreferredVoiceName() {
  if (preferredVoiceName === undefined) {
    try {
      preferredVoiceName = window.localStorage.getItem(VOICE_KEY) || null;
    } catch {
      preferredVoiceName = null;
    }
  }
  return preferredVoiceName;
}

// name = null goes back to the automatic choice.
export function setPreferredVoiceName(name) {
  preferredVoiceName = name || null;
  try {
    if (preferredVoiceName) window.localStorage.setItem(VOICE_KEY, preferredVoiceName);
    else window.localStorage.removeItem(VOICE_KEY);
  } catch {
    // not persisted: still applies for this visit
  }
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
  const voices = voicesFor(lang);
  if (lang === FRENCH) {
    const preferred = getPreferredVoiceName();
    const chosen = preferred && voices.find((voice) => voice.name === preferred);
    if (chosen) return chosen;
  }
  return voices[0] ?? null;
}

// Installed French voices, best first (for the voice test page).
export function frenchVoices() {
  return voicesFor(FRENCH);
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
    // « vert → verte · noir → noire » : le point médian sépare des exemples, chacun est lu à part
    // (vraie pause de phrase) ; la flèche relie les deux formes d'un même exemple (courte pause).
    .replace(/\s*[·•]\s*/g, '. ')
    .replace(/[|=→←—–]+/g, ', ')
    .replace(/,\s*\./g, '.')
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
  // French typography puts a space before « ? ! : ; » : a lone mark must stay with its word,
  // otherwise the voice reads it aloud (« point d'interrogation »).
  const words = prepareFrenchForSpeech(sentence).split(' ').filter(Boolean).reduce((list, word) => {
    if (/^[?!:;.,»«"]+$/.test(word) && list.length) list[list.length - 1] += word;
    else if (!/^[?!:;.,»«"]+$/.test(word)) list.push(word);
    return list;
  }, []);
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
//   group: 1-2 words (articles and pronouns stay with their word) with a silence between groups —
//   the slow mode, chosen by default (learners asked for two speeds only, the slower one very clear,
//   with a gap between words). The rate stays at 0.8: below it voices start to sound stretched, and
//   Chrome's local voices ignore it anyway — the slowing comes from the silences.
// Only two modes are offered: « மெதுவாக » (slow, default) and « இயல்பாக » (normal). An old stored
// choice that no longer exists (e.g. « repeat ») is ignored, so the default applies again.
export const SPEECH_MODES = {
  slow: { label: 'மெதுவாக', rate: 0.8, pauseMs: 550, sentencePauseMs: 1100, unit: 'group' },
  normal: { label: 'இயல்பாக', rate: 1, pauseMs: 250, sentencePauseMs: 250, unit: 'sentence' }
};

const UNIT_OPTIONS = { phrase: { maxWords: 7, starterMin: 4 }, group: { maxWords: 2, starterMin: 2 } };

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
export async function speakSequence(segments, { lang = FRENCH, rate = 1, pauseMs = 300, voice: forcedVoice, onSegment, onEnd } = {}) {
  if (!canSpeak || segments.length === 0) {
    onEnd?.();
    return { completed: false, segments: 0 };
  }
  const id = ++session;
  window.speechSynthesis.cancel();
  const voice = forcedVoice ?? bestVoice(lang);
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

// Slow by default at every level; the learner can switch to normal speed (choice remembered).
export function defaultModeForLevel() {
  return 'slow';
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

// ------------------------------------------------------------------ pre-recorded audio

let audioLibrary = null; // { normal: Set, slow: Set } once the manifest is loaded
let manifestRequest = null;
let liveAudio = null;

// Loads the list of recorded sentences once (called at start-up by main.jsx). Missing or unreadable
// manifest: no recorded audio, the browser voice is used.
export function preloadFrenchAudio() {
  if (manifestRequest || typeof fetch !== 'function' || typeof window === 'undefined') return manifestRequest;
  manifestRequest = fetch(AUDIO_MANIFEST)
    .then((response) => (response.ok ? response.json() : null))
    .catch(() => null)
    .then((json) => {
      audioLibrary = parseManifest(json);
      return audioLibrary;
    });
  return manifestRequest;
}

// For tests: sets the recorded sentences directly.
export function setAudioLibrary(library) {
  audioLibrary = library;
}

// iPhone (Safari and in-app browsers such as Messenger) only lets an audio element play with sound if
// it was first started by a tap. One shared element is therefore reused for every file: once a tap
// has started it, the following files of the same reading (after a pause) can play too.
let sharedAudio = null;

function audioElement() {
  if (!sharedAudio || sharedAudio.constructor !== Audio) {
    sharedAudio = new Audio();
    sharedAudio.preload = 'auto';
    sharedAudio.setAttribute?.('playsinline', '');
  }
  return sharedAudio;
}

// Published site: recorded sentences are stored in packs (lib/audio-library.js). A clip is either a
// plain URL or { pack, offset, length }; a pack is downloaded once, and each clip becomes a Blob URL.
const MAX_PACKS = 48;
const MAX_CLIPS = 400;
const packCache = new Map(); // pack URL -> Promise<ArrayBuffer>
const clipCache = new Map(); // "pack#offset" -> Blob URL

function remember(map, key, value, max, onEvict) {
  map.set(key, value);
  if (map.size > max) {
    const [oldKey, oldValue] = map.entries().next().value;
    map.delete(oldKey);
    onEvict?.(oldValue);
  }
}

function loadPack(url) {
  let request = packCache.get(url);
  if (!request) {
    request = fetch(url).then((response) => {
      if (!response.ok) throw new Error(`pack ${response.status}`);
      return response.arrayBuffer();
    });
    request.catch(() => packCache.delete(url));
    remember(packCache, url, request, MAX_PACKS);
  }
  return request;
}

// A URL (string) when the clip is ready, otherwise a promise of that URL.
function resolveClip(clip) {
  if (typeof clip === 'string') return clip;
  const id = `${clip.pack}#${clip.offset}`;
  const ready = clipCache.get(id);
  if (ready) return ready;
  return loadPack(clip.pack).then((buffer) => {
    const existing = clipCache.get(id);
    if (existing) return existing;
    const url = URL.createObjectURL(new Blob([buffer.slice(clip.offset, clip.offset + clip.length)], { type: 'audio/mpeg' }));
    remember(clipCache, id, url, MAX_CLIPS, (old) => URL.revokeObjectURL?.(old));
    return url;
  });
}

// `rate` : playback speed of the file (0.8–1, same range as the browser voice; pitch is preserved).
// `alive` : false once the reading was interrupted while a pack was downloading.
async function playFile(clip, rate = 1, alive = () => true) {
  let url = resolveClip(clip);
  if (typeof url !== 'string') {
    primeAudio(); // still inside the tap on iPhone: unlocks the element before the download ends
    try {
      url = await url;
    } catch {
      return 'error';
    }
    if (!alive()) return 'stopped';
  }
  return playUrl(url, rate);
}

function playUrl(url, rate) {
  return new Promise((resolve) => {
    const audio = audioElement();
    liveAudio = audio;
    audio.onended = () => resolve('end');
    audio.onerror = () => resolve('error');
    audio.src = url;
    audio.playbackRate = rate;
    audio.defaultPlaybackRate = rate;
    const started = audio.play();
    if (started?.catch) started.catch(() => resolve('error'));
  });
}

// One recorded clip (e.g. Claire's server voice). Resolves 'end', 'error', or 'stopped' when
// stopSpeaking() (or another reading) interrupted it.
export async function playClip(url) {
  const id = ++session;
  cancelBrowserVoice();
  const result = await playFile(url);
  if (id !== session) return 'stopped';
  liveAudio = null;
  return result;
}

// iPhone: an audio element may only play after a tap. Called from the button that starts a spoken
// conversation, a silent sound "unlocks" the shared element for the clips that follow.
const SILENT_WAV = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
export function primeAudio() {
  try {
    const audio = audioElement();
    audio.src = SILENT_WAV;
    audio.play()?.catch?.(() => {});
  } catch {
    // No audio element (tests, very old browsers): the browser voice remains.
  }
}

// Only cancels the browser voice when it is really speaking: on iPhone, cancel() just before a new
// sound can make that sound silent.
function cancelBrowserVoice() {
  if (canSpeak && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) window.speechSynthesis.cancel();
}

// Plays the files one after the other with the mode's pause between sentences. If a file cannot be
// played, the rest of the text is read by the browser voice.
async function playFiles(urls, sentences, mode, onEnd, { rate = 1 } = {}) {
  const id = ++session;
  cancelBrowserVoice();
  const config = SPEECH_MODES[mode];
  for (const clip of urls) if (typeof clip !== 'string') resolveClip(clip)?.catch?.(() => {}); // download ahead
  for (const [index, url] of urls.entries()) {
    if (id !== session) break;
    let result = await playFile(url, rate, () => id === session);
    // Un échec passager (réseau, téléphone) : un second essai avant de passer à la voix du
    // navigateur, pour ne pas changer de voix au milieu d'un texte.
    if (result === 'error' && id === session) result = await playFile(url, rate, () => id === session);
    if (id !== session) break;
    if (result === 'error') {
      liveAudio = null;
      if (canSpeak) {
        speakSequence(segmentsFor(sentences.slice(index).join(' '), mode), { lang: FRENCH, rate: config.rate, pauseMs: config.pauseMs, onEnd });
      } else onEnd?.();
      return;
    }
    if (index < urls.length - 1) await wait(config.sentencePauseMs);
  }
  if (id === session) liveAudio = null;
  onEnd?.();
}

// `voice` (optional): a specific SpeechSynthesisVoice, used by the voice test page (never recorded audio).
export function speakFrench(text, { mode, level, voice, onEnd } = {}) {
  if (!text) return false;
  const chosen = SPEECH_MODES[mode] ? mode : getSpeechMode(level);
  if (!voice && audioLibrary) {
    const sentences = splitSentences(text);
    const urls = audioFilesFor(sentences, chosen, audioLibrary);
    if (urls) {
      playFiles(urls, sentences, chosen, onEnd);
      return true;
    }
  }
  if (!canSpeak) return false;
  const { rate, pauseMs } = SPEECH_MODES[chosen];
  speakSequence(segmentsFor(text, chosen), { lang: FRENCH, rate, pauseMs, voice, onEnd });
  return true;
}

// A whole recorded document (mock-exam listening): one MP3, played at its normal speed. If the file
// cannot be played, `fallbackText` is read by the browser voice instead.
export function playRecording(url, { fallbackText = '', onEnd } = {}) {
  playFiles([url], [fallbackText], 'normal', onEnd);
}

// Speed of an isolated recorded word: a single word goes by very fast, so it is played a little
// slower (still within the 0.8–1 range where the voice keeps its natural sound).
export const WORD_PLAYBACK_RATE = 0.85;

// One word, clearly: the recorded slow file when it exists (works even where the browser voice
// is silent, e.g. some in-app browsers on iPhone), otherwise the browser voice at the slow rate.
// `repeat` : the word is said this many times, with the slow mode's pause in between (listening drills).
export function speakFrenchWord(word, { onEnd, repeat = 1 } = {}) {
  const clean = prepareFrenchForSpeech(word).replace(/[.,;:!?]+$/, '');
  if (!clean) return false;
  const times = Math.max(1, Math.min(3, repeat));
  if (audioLibrary) {
    const raw = String(word).trim().replace(/[.,;:!?]+$/, '');
    const urls = audioFilesFor([raw], 'slow', audioLibrary) ?? audioFilesFor([clean], 'slow', audioLibrary);
    if (urls) {
      playFiles(Array(times).fill(urls[0]), Array(times).fill(clean), 'slow', onEnd, { rate: WORD_PLAYBACK_RATE });
      return true;
    }
  }
  if (!canSpeak) return false;
  const { rate, sentencePauseMs } = SPEECH_MODES.slow;
  speakSequence(Array(times).fill(clean), { lang: FRENCH, rate, pauseMs: sentencePauseMs, onEnd });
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

// iPhone: the browser voice may only start from a tap. Called from the button that starts a spoken
// conversation, an empty, silent utterance "unlocks" the voice for the replies that follow.
export function primeSpeech() {
  if (!canSpeak) return;
  try {
    const utterance = new SpeechSynthesisUtterance(' ');
    utterance.volume = 0;
    window.speechSynthesis.speak(utterance);
  } catch {
    // No voice: replies stay written only.
  }
}

export function stopSpeaking() {
  session += 1;
  if (liveAudio) {
    const audio = liveAudio;
    liveAudio = null;
    audio.pause();
    audio.onended?.(); // ends the pending file promise: the sequence stops (session changed)
  }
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

// End of the learner's turn: how long a silence must last before the turn is sent. A learner thinks
// while speaking, so a sentence that is plainly unfinished (« je suis allé… euh… », « parce que… »,
// « avec mon… ») gets much more time than a sentence that sounds complete.
export const TURN_SILENCE_MS = 2000; // after a sentence that sounds complete
export const UNFINISHED_SILENCE_MS = 3500; // after a hesitation or an unfinished sentence
const HESITATIONS = new Set(['euh', 'heu', 'hum', 'hmm', 'ben', 'bah', 'bon', 'alors', 'donc', 'enfin', 'voilà']);
const UNFINISHED = new Set([
  'et', 'ou', 'mais', 'que', 'qui', 'quand', 'parce', 'car', 'comme', 'si', 'puis', 'avec', 'sans', 'pour', 'de', 'du',
  'des', 'le', 'la', 'les', 'un', 'une', 'au', 'aux', 'à', 'a', 'en', 'dans', 'sur', 'chez', 'mon', 'ma', 'mes', 'ton',
  'ta', 'tes', 'son', 'sa', 'ses', 'notre', 'votre', 'leur', 'je', 'tu', 'il', 'elle', 'on', 'nous', 'vous', 'ils',
  'elles', 'ce', 'cette', 'ces', 'très', 'plus', 'pas', 'ne', 'me', 'te', 'se', "j'", "l'", "d'", "qu'", "c'", "n'", "m'", "s'"
]);

export function turnSilenceMs(text, { complete = TURN_SILENCE_MS, unfinished = UNFINISHED_SILENCE_MS } = {}) {
  const words = String(text ?? '').toLowerCase().replace(/[’]/g, "'").match(/[a-zàâçéèêëîïôûùüÿœ']+/g) ?? [];
  if (!words.length) return unfinished;
  const last = words[words.length - 1];
  if (HESITATIONS.has(last) || UNFINISHED.has(last) || /'$/.test(last)) return unfinished;
  // One or two words: the learner is often still looking for the rest of the sentence.
  if (words.length <= 2) return Math.round((complete + unfinished) / 2);
  return complete;
}

// Conversation turn: the learner may take their time. The microphone waits up to `waitMs` for the
// first word, shows what it hears as it comes (onPartial), and only ends after a silence that fits
// what was said (turnSilenceMs) — or when stop() is called: what was heard is still delivered.
export function listenConversation({ lang = FRENCH, onPartial, onResult, onError, onEnd, waitMs = 10000, silenceMs = TURN_SILENCE_MS, unfinishedSilenceMs = UNFINISHED_SILENCE_MS } = {}) {
  if (!RecognitionClass) {
    onError?.('unsupported');
    onEnd?.();
    return () => {};
  }
  const recognition = new RecognitionClass();
  recognition.lang = lang;
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;
  let finalText = '';
  let interim = '';
  let timer = null;
  let stopped = false;
  const heard = () => `${finalText} ${interim}`.replace(/\s+/g, ' ').trim();
  const finish = () => {
    if (stopped) return;
    stopped = true;
    clearTimeout(timer);
    try {
      recognition.stop();
    } catch {
      // already stopped
    }
  };
  const wait = (ms) => {
    clearTimeout(timer);
    timer = setTimeout(finish, ms);
  };
  recognition.onresult = (event) => {
    interim = '';
    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const result = event.results[i];
      if (result.isFinal) finalText += ` ${result[0].transcript}`;
      else interim += ` ${result[0].transcript}`;
    }
    onPartial?.(heard());
    wait(turnSilenceMs(heard(), { complete: silenceMs, unfinished: unfinishedSilenceMs }));
  };
  recognition.onerror = (event) => {
    if (event.error !== 'no-speech' && event.error !== 'aborted') onError?.(event.error);
  };
  recognition.onend = () => {
    clearTimeout(timer);
    const said = heard();
    if (said) onResult?.(said, [said]);
    onEnd?.();
  };
  try {
    recognition.start();
  } catch {
    // Some browsers (iPhone) refuse a microphone that was not opened by a tap: the page then asks for one.
    stopped = true;
    onError?.('not-allowed');
    onEnd?.();
    return () => {};
  }
  wait(waitMs);
  return finish;
}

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
      return 'மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது. உலாவியின் அமைப்புகளில் அனுமதியுங்கள்.';
    case 'service-not-allowed':
      // iPhone: Safari's recognition needs Dictation (it uses Apple's speech service).
      return 'குரல் அடையாளம் இயங்கவில்லை. iPhone-இல்: Réglages → Général → Clavier → «Activer la dictée» இயக்குங்கள், பிறகு மீண்டும் முயலுங்கள்.';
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

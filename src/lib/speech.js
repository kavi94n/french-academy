// Browser speech helpers (Web Speech API, free, no server): French (fr-FR) and Tamil (ta-IN).
// - Speech output works in all modern browsers, but a Tamil voice is not installed everywhere
//   (often present on Android/ChromeOS, often missing on Windows desktops): hasVoice('ta-IN')
//   tells the UI whether to offer it.
// - Speech recognition is available in Chrome, Edge and Safari only (canListen). In Chrome the audio
//   is processed by the browser vendor's servers: the UI says so before the first use.

export const FRENCH = 'fr-FR';
export const TAMIL = 'ta-IN';

export const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

const RecognitionClass =
  typeof window !== 'undefined'
    ? window.SpeechRecognition || window.webkitSpeechRecognition
    : undefined;

export const canListen = Boolean(RecognitionClass);

function voicesFor(lang) {
  if (!canSpeak) return [];
  const prefix = lang.slice(0, 2);
  const voices = window.speechSynthesis.getVoices();
  return [
    ...voices.filter((voice) => voice.lang === lang || voice.lang.replace('_', '-') === lang),
    ...voices.filter((voice) => voice.lang.startsWith(prefix) && voice.lang !== lang)
  ];
}

export function hasVoice(lang) {
  return voicesFor(lang).length > 0;
}

// Voices load asynchronously in Chrome: calls `callback` when the list changes. Returns unsubscribe.
export function onVoicesChanged(callback) {
  if (!canSpeak || !window.speechSynthesis.addEventListener) return () => {};
  window.speechSynthesis.addEventListener('voiceschanged', callback);
  return () => window.speechSynthesis.removeEventListener('voiceschanged', callback);
}

export function speak(text, { lang = FRENCH, rate = 0.9, onEnd } = {}) {
  if (!canSpeak || !text) return false;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = rate;
  const [voice] = voicesFor(lang);
  if (voice) utterance.voice = voice;
  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = onEnd;
  }
  window.speechSynthesis.speak(utterance);
  return true;
}

export function speakFrench(text, options = {}) {
  return speak(text, { ...options, lang: FRENCH });
}

export function speakTamil(text, options = {}) {
  return speak(text, { rate: 1, ...options, lang: TAMIL });
}

export function stopSpeaking() {
  if (canSpeak) window.speechSynthesis.cancel();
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

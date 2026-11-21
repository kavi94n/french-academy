// Browser speech helpers (Web Speech API). French voice output works in all
// modern browsers; speech recognition is available in Chrome, Edge and Safari.

export const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

const RecognitionClass =
  typeof window !== 'undefined'
    ? window.SpeechRecognition || window.webkitSpeechRecognition
    : undefined;

export const canListen = Boolean(RecognitionClass);

function pickFrenchVoice() {
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((voice) => voice.lang === 'fr-FR') ||
    voices.find((voice) => voice.lang.startsWith('fr')) ||
    null
  );
}

export function speakFrench(text, { rate = 0.9, onEnd } = {}) {
  if (!canSpeak || !text) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'fr-FR';
  utterance.rate = rate;
  const voice = pickFrenchVoice();
  if (voice) utterance.voice = voice;
  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = onEnd;
  }
  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking() {
  if (canSpeak) window.speechSynthesis.cancel();
}

// Starts one French speech-recognition session. Returns a stop() function.
export function listenFrench({ onResult, onError, onEnd }) {
  if (!RecognitionClass) {
    onError?.('unsupported');
    onEnd?.();
    return () => {};
  }
  const recognition = new RecognitionClass();
  recognition.lang = 'fr-FR';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.onresult = (event) => onResult?.(event.results[0][0].transcript);
  recognition.onerror = (event) => onError?.(event.error);
  recognition.onend = () => onEnd?.();
  recognition.start();
  return () => recognition.stop();
}

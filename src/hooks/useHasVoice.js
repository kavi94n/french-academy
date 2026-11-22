import { useEffect, useState } from 'react';
import { canSpeak, hasVoice, onVoicesChanged } from '../lib/speech';

// true when a speech-output voice for `lang` is installed (voices load asynchronously in Chrome).
export function useHasVoice(lang) {
  const [available, setAvailable] = useState(() => canSpeak && hasVoice(lang));
  useEffect(() => onVoicesChanged(() => setAvailable(hasVoice(lang))), [lang]);
  return available;
}

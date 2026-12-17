import { useEffect, useRef, useState } from 'react';
import { useHasVoice } from '../hooks/useHasVoice';
import { useSpeechMode } from '../hooks/useSpeechMode';
import { canSpeak, FRENCH, speak, speakFrench, stopSpeaking, TAMIL } from '../lib/speech';

// French is always offered when speech output exists (browsers fall back to a default voice);
// Tamil only when a Tamil voice is really installed, otherwise the button would read Tamil badly.
// French follows the learner's reading mode (slow by default / normal). While playing, the button stops.
// withText : affiche aussi le mot « கேளுங்கள் » (boutons principaux), le nom accessible ne change pas.
// display : texte visible à la place de « கேளுங்கள் » (ex. « 🐢 மெதுவாக »), quand plusieurs boutons se suivent.
function SpeakButton({ text, lang = FRENCH, label, level, mode, withText = false, display }) {
  const tamilAvailable = useHasVoice(TAMIL);
  const chosenMode = useSpeechMode(level);
  const [playing, setPlaying] = useState(false);
  const mounted = useRef(true);
  useEffect(() => () => {
    mounted.current = false;
  }, []);

  if (!canSpeak || (lang === TAMIL && !tamilAvailable)) return null;
  const buttonLabel = label ?? (lang === TAMIL ? 'தமிழில் கேளுங்கள்' : 'உச்சரிப்பைக் கேளுங்கள்');
  const done = () => mounted.current && setPlaying(false);

  function handleClick() {
    if (playing) {
      stopSpeaking();
      setPlaying(false);
      return;
    }
    setPlaying(true);
    if (lang === FRENCH) speakFrench(text, { mode: mode ?? chosenMode, onEnd: done });
    else speak(text, { lang, rate: 1, onEnd: done });
  }

  return (
    <button
      type="button"
      className={`speak-button ${lang === TAMIL ? 'speak-tamil' : ''} ${playing ? 'playing' : ''} ${withText || display ? 'speak-with-text' : ''}`}
      onClick={handleClick}
      aria-label={`${playing ? 'நிறுத்து' : buttonLabel}: ${text}`}
      aria-pressed={playing}
      title={buttonLabel}
    >
      <span aria-hidden="true">{playing ? '⏹' : lang === TAMIL ? '🔈த' : '🔊'}</span>
      {(withText || display) && <span className="speak-text" aria-hidden="true">{playing ? 'நிறுத்து' : display ?? 'கேளுங்கள்'}</span>}
    </button>
  );
}

export default SpeakButton;

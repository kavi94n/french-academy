import { useHasVoice } from '../hooks/useHasVoice';
import { canSpeak, FRENCH, speak, TAMIL } from '../lib/speech';

// French is always offered when speech output exists (browsers fall back to a default voice);
// Tamil only when a Tamil voice is really installed, otherwise the button would read Tamil badly.
function SpeakButton({ text, lang = FRENCH, label }) {
  const tamilAvailable = useHasVoice(TAMIL);
  if (!canSpeak || (lang === TAMIL && !tamilAvailable)) return null;
  const buttonLabel = label ?? (lang === TAMIL ? 'தமிழில் கேளுங்கள்' : 'உச்சரிப்பைக் கேளுங்கள்');

  return (
    <button
      type="button"
      className={`speak-button ${lang === TAMIL ? 'speak-tamil' : ''}`}
      onClick={() => speak(text, { lang, rate: lang === TAMIL ? 1 : 0.9 })}
      aria-label={`${buttonLabel}: ${text}`}
      title={buttonLabel}
    >
      {lang === TAMIL ? '🔈த' : '🔊'}
    </button>
  );
}

export default SpeakButton;

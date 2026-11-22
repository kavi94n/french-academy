import { useSpeechMode } from '../hooks/useSpeechMode';
import { canSpeak, setSpeechMode, SPEECH_MODES } from '../lib/speech';

// Choice of the French reading mode, remembered for the visitor (local storage).
function SpeechModeSelector({ level }) {
  const mode = useSpeechMode(level);
  if (!canSpeak) return null;
  return (
    <div className="speech-mode" role="radiogroup" aria-label="பிரெஞ்சு வாசிப்பு வேகம்">
      <span aria-hidden="true">🔊</span>
      {Object.entries(SPEECH_MODES).map(([key, value]) => (
        <button
          key={key}
          type="button"
          role="radio"
          aria-checked={mode === key}
          className={mode === key ? 'active' : ''}
          onClick={() => setSpeechMode(key)}
        >
          {value.label}
        </button>
      ))}
    </div>
  );
}

export default SpeechModeSelector;

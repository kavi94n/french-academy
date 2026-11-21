import { canSpeak, speakFrench } from '../lib/speech';

function SpeakButton({ text, label = 'உச்சரிப்பைக் கேளுங்கள்' }) {
  if (!canSpeak) return null;

  return (
    <button
      type="button"
      className="speak-button"
      onClick={() => speakFrench(text)}
      aria-label={`${label}: ${text}`}
      title={label}
    >
      🔊
    </button>
  );
}

export default SpeakButton;

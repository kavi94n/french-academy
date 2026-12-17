import { Link } from 'react-router-dom';
import { useEasyReading } from '../hooks/useEasyReading';
import { useHasVoice } from '../hooks/useHasVoice';
import { setEasyReading } from '../lib/easy-reading';
import { canSpeak, TAMIL } from '../lib/speech';

// Interrupteur « 📖 எளிதாகப் படிக்க » : texte aéré dans toute l'application et explications
// tamoules à écouter. Si l'appareil n'a pas de voix tamoule, on le dit et on indique la page d'aide.
function EasyReadingToggle() {
  const on = useEasyReading();
  const tamilVoice = useHasVoice(TAMIL);
  return (
    <div className="easy-reading-toggle">
      <button type="button" className={`secondary-button ${on ? 'active' : ''}`} aria-pressed={on} onClick={() => setEasyReading(!on)}>
        📖 எளிதாகப் படிக்க: {on ? 'இயக்கத்தில்' : 'நிறுத்தத்தில்'}
      </button>
      {on && (!canSpeak || !tamilVoice) && (
        <p className="hint small" role="note">
          தமிழ் விளக்கங்களைக் கேட்க உங்கள் சாதனத்தில் தமிழ்க் குரல் தேவை. <Link to="/voix">குரலைச் சரிபாருங்கள் →</Link>
        </p>
      )}
    </div>
  );
}

export default EasyReadingToggle;

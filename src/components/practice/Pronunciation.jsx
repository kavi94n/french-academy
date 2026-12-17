import { useEffect, useRef, useState } from 'react';
import SpeakButton from '../SpeakButton';
import { bestPronunciationScore, buildPronunciation } from '../../lib/exercises';
import { canListen, listenFrench, speechErrorMessage } from '../../lib/speech';

// Ce que dit la comparaison : seulement si la reconnaissance du navigateur a compris le mot. Ce n'est
// pas une note de prononciation (aucun système d'évaluation validé de l'accent), donc pas de pourcentage.
function verdict(score) {
  if (score >= 85) return { text: '✓ உலாவி சரியாகப் புரிந்துகொண்டது! 🌟', kind: 'success' };
  if (score >= 60) return { text: 'உலாவி ஏறக்குறையப் புரிந்துகொண்டது. இன்னும் ஒருமுறை முயலுங்கள்.', kind: 'success' };
  return { text: 'உலாவி வேறு சொல்லைக் கேட்டது. மீண்டும் கேட்டு, மெதுவாகச் சொல்லுங்கள்.', kind: 'error' };
}

// Prononcer : la reconnaissance vocale du navigateur (fr-FR) compare ce qu'elle entend à la cible.
function Pronunciation({ vocabulary, onRestart }) {
  const [items] = useState(() => buildPronunciation(vocabulary));
  const [index, setIndex] = useState(0);
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState(null); // { text, score }
  const [error, setError] = useState('');
  const stopRef = useRef(null);

  useEffect(() => () => stopRef.current?.(), []);

  if (!canListen) {
    return (
      <p className="hint">
        இந்த உலாவியில் குரல் அடையாளம் இல்லை. உச்சரிப்புப் பயிற்சிக்கு Chrome, Edge அல்லது Safari பயன்படுத்துங்கள்.
      </p>
    );
  }

  if (index >= items.length) {
    return (
      <div className="practice-done" role="status">
        <p>🎉 உச்சரிப்புப் பயிற்சி முடிந்தது!</p>
        <button type="button" className="secondary-button" onClick={onRestart}>புதிய சுற்று</button>
      </div>
    );
  }

  const item = items[index];

  function record() {
    setError('');
    setHeard(null);
    setListening(true);
    // Recognition can end with neither a result nor an error (seen in real Chrome): always give feedback.
    let answered = false;
    stopRef.current = listenFrench({
      onResult: (best, alternatives) => {
        answered = true;
        setHeard({ text: best, score: bestPronunciationScore(alternatives, item.fr) });
      },
      onError: (code) => {
        answered = true;
        setError(speechErrorMessage(code));
      },
      onEnd: () => {
        setListening(false);
        if (!answered) setError(speechErrorMessage('no-speech'));
      }
    });
  }

  const result = heard && verdict(heard.score);

  return (
    <div className="pronunciation">
      <p className="hint">{index + 1} / {items.length} · முதலில் கேளுங்கள், பிறகு மைக்கை அழுத்திச் சொல்லுங்கள்.</p>
      <p className="typing-prompt"><strong lang="fr">{item.fr}</strong> <SpeakButton text={item.fr} /></p>
      <p className="hint">{item.ta}</p>
      <button type="button" className={`primary-button mic-button ${listening ? 'listening' : ''}`} onClick={record} disabled={listening}>
        {listening ? '🎙️ கேட்கிறது...' : '🎙️ சொல்லுங்கள்'}
      </button>
      <p className="hint small">உங்கள் குரல் உலாவியின் குரல் அடையாளச் சேவையால் செயலாக்கப்படும்; நாங்கள் அதைச் சேமிப்பதில்லை.</p>
      {error && <p className="hint error" role="alert">{error}</p>}
      {heard && (
        <div role="status">
          <p>உலாவி புரிந்துகொண்டது: <strong lang="fr">«{heard.text}»</strong></p>
          <p className={`hint ${result.kind}`}>{result.text}</p>
          <p className="hint small">இது உச்சரிப்புக்கான மதிப்பெண் அல்ல: உலாவியின் குரல் அடையாளம் புரிந்துகொண்டதை மட்டும் காட்டுகிறது.</p>
        </div>
      )}
      <button type="button" className="secondary-button" onClick={() => { setIndex((i) => i + 1); setHeard(null); setError(''); }}>
        அடுத்தது →
      </button>
    </div>
  );
}

export default Pronunciation;

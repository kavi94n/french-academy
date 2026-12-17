import { useEffect, useRef, useState } from 'react';
import SpeakButton from '../SpeakButton';
import { wasRecognized } from '../../lib/skills';
import { compareWords, soundTips } from '../../lib/pronunciation';
import { canListen, listenFrench, speechErrorMessage } from '../../lib/speech';

// Répéter : l'élève écoute le modèle puis parle ; on affiche ce que la reconnaissance vocale du navigateur
// a compris, mot à mot, et des conseils sur les sons difficiles des mots non reconnus. Ce n'est pas une
// note de prononciation (aucun système d'évaluation validé de l'accent).
function RepeatWords({ items, level }) {
  const [active, setActive] = useState(null);
  const [results, setResults] = useState({});
  const stopRef = useRef(null);

  useEffect(() => () => stopRef.current?.(), []);

  function record(item) {
    stopRef.current?.();
    setActive(item.fr);
    let answered = false;
    stopRef.current = listenFrench({
      onResult: (best, alternatives) => {
        answered = true;
        setResults((prev) => ({ ...prev, [item.fr]: { heard: best, ok: wasRecognized(alternatives, item.fr) } }));
      },
      onError: (code) => {
        answered = true;
        setResults((prev) => ({ ...prev, [item.fr]: { error: speechErrorMessage(code) } }));
      },
      onEnd: () => {
        setActive(null);
        if (!answered) setResults((prev) => ({ ...prev, [item.fr]: { error: speechErrorMessage('no-speech') } }));
      }
    });
  }

  return (
    <>
      <p className="hint small">
        குரல் அடையாளம் உலாவி புரிந்துகொண்டதை மட்டும் காட்டுகிறது; இது உங்கள் உச்சரிப்புக்கான மதிப்பெண் அல்ல.
        உங்கள் குரல் உலாவியின் சேவையால் செயலாக்கப்படும்; நாங்கள் அதைச் சேமிப்பதில்லை.
      </p>
      {!canListen && <p className="hint">இந்த உலாவியில் குரல் அடையாளம் இல்லை: கேட்டுச் சத்தமாகத் திரும்பச் சொல்லுங்கள்.</p>}
      <ul className="skill-phrases repeat-list">
        {items.map((item) => {
          const result = results[item.fr];
          const words = result?.heard !== undefined && !result.ok ? compareWords(item.fr, result.heard) : [];
          const missed = words.filter((word) => !word.ok).map((word) => word.word);
          const tips = missed.length ? soundTips(missed, item.fr) : [];
          return (
            <li key={item.fr}>
              <span lang="fr"><strong>{item.fr}</strong></span> <SpeakButton text={item.fr} level={level} />
              {canListen && (
                <button
                  type="button"
                  className={`secondary-button mic-button ${active === item.fr ? 'listening' : ''}`}
                  onClick={() => record(item)}
                  disabled={active !== null}
                  aria-label={`சொல்லுங்கள்: ${item.fr}`}
                >
                  {active === item.fr ? '🎙️ கேட்கிறது...' : '🎙️'}
                </button>
              )}
              {item.ta && <><br /><span className="hint">{item.ta}</span></>}
              {result?.error && <p className="hint error" role="alert">{result.error}</p>}
              {result?.heard !== undefined && (
                <div className={`hint ${result.ok ? 'success' : ''}`} role="status">
                  <p>
                    உலாவி புரிந்துகொண்டது: <strong lang="fr">«{result.heard}»</strong>
                    {result.ok ? ' ✓' : ' — மீண்டும் கேட்டு, மெதுவாகச் சொல்லிப் பாருங்கள்.'}
                  </p>
                  {words.length > 0 && (
                    <p className="pron-words" lang="fr">
                      {words.map((word, index) => (
                        <span key={`${word.word}-${index}`} className={word.ok ? 'pron-ok' : 'pron-missed'}>{word.word}</span>
                      ))}
                    </p>
                  )}
                  {tips.length > 0 && (
                    <ul className="pron-tips">
                      {tips.map((tip) => <li key={tip.id}>💡 {tip.ta}</li>)}
                    </ul>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default RepeatWords;

import { useState } from 'react';
import { Link } from 'react-router-dom';
import SpeakButton from '../components/SpeakButton';
import Flashcards from '../components/practice/Flashcards';
import { useWordNotebook } from '../hooks/useWordNotebook';
import { removeWord } from '../lib/word-notebook';

// Carnet « என் சொற்கள் » (/mes-mots) : les mots gardés depuis la fiche d'un mot touché,
// la liste (écouter, retirer) et la révision en cartes.
function MyWords() {
  const words = useWordNotebook();
  const [practice, setPractice] = useState(false);
  const [round, setRound] = useState(0);

  return (
    <section className="section my-words-page">
      <div className="section-heading">
        <span>என் சொல் பட்டியல்</span>
        <h2>📒 என் சொற்கள்</h2>
        <p>பாடங்களிலும் கதைகளிலும் ஒரு சொல்லைத் தொட்டு «➕ என் சொற்களில் சேர்» அழுத்துங்கள். அந்தச் சொற்கள் இங்கே சேரும்; அட்டைகளாகப் பயிற்சி செய்யலாம்.</p>
      </div>

      {words.length === 0 ? (
        <div className="lesson-block my-words-empty">
          <p>இன்னும் சொற்கள் இல்லை.</p>
          <ol>
            <li>ஒரு கதையைத் திறங்கள்.</li>
            <li>தெரியாத பிரெஞ்சுச் சொல்லைத் தொடுங்கள்.</li>
            <li>«➕ என் சொற்களில் சேர்» பொத்தானை அழுத்துங்கள்.</li>
          </ol>
          <Link to="/histoires" className="primary-button cta-button">📚 கதைகளுக்குச் செல்லுங்கள் →</Link>
        </div>
      ) : (
        <>
          <div className="lesson-block">
            <p className="my-words-count">📒 {words.length} சொற்கள்</p>
            {practice ? (
              <>
                <Flashcards key={round} vocabulary={words} onRestart={() => setRound((value) => value + 1)} />
                <button type="button" className="secondary-button" onClick={() => setPractice(false)}>← பட்டியலுக்குத் திரும்பு</button>
              </>
            ) : (
              <button type="button" className="primary-button cta-button" onClick={() => setPractice(true)}>
                🃏 அட்டைகளாகப் பயிற்சி செய்
              </button>
            )}
          </div>

          {!practice && (
            <ul className="vocab-list my-words-list" aria-label="என் சொற்கள்">
              {words.map((item) => (
                <li key={item.fr}>
                  <SpeakButton text={item.fr} />
                  <strong lang="fr" className="vocab-fr">{item.fr}</strong>
                  <span className="vocab-ta">{item.ta}</span>
                  <button type="button" className="my-words-remove" onClick={() => removeWord(item.fr)}
                    aria-label={`«${item.fr}» நீக்கு`}>
                    🗑️
                  </button>
                </li>
              ))}
            </ul>
          )}
          <p className="hint small">இந்தப் பட்டியல் இந்தச் சாதனத்தில் மட்டுமே சேமிக்கப்படுகிறது.</p>
        </>
      )}
    </section>
  );
}

export default MyWords;

import { useState } from 'react';
import SpeakButton from '../SpeakButton';
import { shuffle } from '../../lib/exercises';
import { TAMIL } from '../../lib/speech';

// Cartes FR -> TA : retourner, puis « je savais » / « à revoir » (la carte revient en fin de paquet).
function Flashcards({ vocabulary, onRestart }) {
  const [queue, setQueue] = useState(() => shuffle(vocabulary));
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const [reviews, setReviews] = useState(0);
  const total = vocabulary.length;

  if (queue.length === 0) {
    return (
      <div className="practice-done" role="status">
        <p>🎉 எல்லா அட்டைகளும் முடிந்தன! முதல் முறையிலேயே தெரிந்தவை: {known} / {total}.</p>
        <button type="button" className="secondary-button" onClick={onRestart}>மீண்டும் தொடங்கு</button>
      </div>
    );
  }

  const [card, ...rest] = queue;

  function answer(knewIt) {
    setFlipped(false);
    if (knewIt) {
      if (!card.reviewed) setKnown((k) => k + 1);
      setQueue(rest);
    } else {
      setReviews((r) => r + 1);
      setQueue([...rest, { ...card, reviewed: true }]);
    }
  }

  return (
    <div className="flashcards">
      <p className="hint">மீதம்: {queue.length} · மீண்டும் பார்க்க: {reviews}</p>
      <div className={`flashcard ${flipped ? 'flipped' : ''}`}>
        {card.emoji && <span className="visual-emoji" aria-hidden="true">{card.emoji}</span>}
        <strong lang="fr">{card.fr}</strong> <SpeakButton text={card.fr} />
        {flipped && (
          <p className="flashcard-back">
            {card.ta} <SpeakButton text={card.ta} lang={TAMIL} />
          </p>
        )}
      </div>
      {!flipped ? (
        <button type="button" className="primary-button" onClick={() => setFlipped(true)}>பொருளைக் காட்டு</button>
      ) : (
        <div className="button-row">
          <button type="button" className="primary-button" onClick={() => answer(true)}>✓ தெரியும்</button>
          <button type="button" className="secondary-button" onClick={() => answer(false)}>↻ மீண்டும் பார்க்க</button>
        </div>
      )}
    </div>
  );
}

export default Flashcards;

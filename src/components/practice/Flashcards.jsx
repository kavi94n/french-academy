import { useState } from 'react';
import SpeakButton from '../SpeakButton';
import { shuffle } from '../../lib/exercises';
import { TAMIL } from '../../lib/speech';
import { ExerciseProgress, PracticeDone } from './ExerciseFeedback';

// Cartes FR -> TA : retourner pour voir le sens, puis un seul bouton « அடுத்து » (carte suivante).
// (Décision du responsable, 1er décembre 2026 : plus de choix « je savais / à revoir ».)
function Flashcards({ vocabulary, onRestart }) {
  const [queue, setQueue] = useState(() => shuffle(vocabulary));
  const [flipped, setFlipped] = useState(false);
  const total = vocabulary.length;

  if (queue.length === 0) {
    return (
      <PracticeDone score={total} total={total} onRestart={onRestart} restartLabel="மீண்டும் தொடங்கு"
        summary={<>🎉 எல்லா அட்டைகளும் முடிந்தன! ({total} சொற்கள்)</>} />
    );
  }

  const [card, ...rest] = queue;

  function next() {
    setFlipped(false);
    setQueue(rest);
  }

  return (
    <div className="flashcards">
      <ExerciseProgress value={total - queue.length} total={total} label={`அட்டைகள்: ${total - queue.length + 1} / ${total}`}>
        மீதம்: {queue.length}
      </ExerciseProgress>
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
        <button type="button" className="primary-button" onClick={next}>அடுத்து →</button>
      )}
    </div>
  );
}

export default Flashcards;

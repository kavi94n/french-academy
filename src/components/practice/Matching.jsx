import { useState } from 'react';
import { buildMatching } from '../../lib/exercises';
import { ExerciseProgress, PracticeDone } from './ExerciseFeedback';
import { useReviewRecorder } from '../../hooks/useReviewRecorder';

// Associer chaque mot français à son sens en tamoul.
function Matching({ vocabulary, onRestart }) {
  const [{ left, right }] = useState(() => buildMatching(vocabulary));
  const [selected, setSelected] = useState(null); // id choisi à gauche
  const [matched, setMatched] = useState(() => new Set());
  const [wrong, setWrong] = useState(null); // id choisi à droite, faux
  const [mistakes, setMistakes] = useState(0);
  const recordMistake = useReviewRecorder();

  function pickRight(id) {
    if (selected === null) return;
    if (id === selected) {
      setMatched((current) => new Set(current).add(id));
      setSelected(null);
      setWrong(null);
    } else {
      setWrong(id);
      setMistakes((m) => m + 1);
      const pair = left.find((item) => item.id === selected);
      const chosen = right.find((item) => item.id === id);
      if (pair) recordMistake({ fr: pair.fr, ta: pair.ta, wrong: chosen?.ta });
    }
  }

  const done = matched.size === left.length;

  return (
    <div className="matching">
      <ExerciseProgress value={matched.size} total={left.length} label={`பொருந்தியவை: ${matched.size} / ${left.length}`}>
        பிரெஞ்சுச் சொல்லைத் தேர்ந்தெடுத்து, அதன் தமிழ்ப் பொருளைத் தொடுங்கள்.
      </ExerciseProgress>
      <div className="matching-columns">
        <div className="matching-column" role="group" aria-label="பிரெஞ்சு">
          {left.map((pair) => (
            <button key={pair.id} type="button" lang="fr"
              className={`match-item ${selected === pair.id ? 'selected' : ''} ${matched.has(pair.id) ? 'matched' : ''}`}
              aria-pressed={selected === pair.id}
              disabled={matched.has(pair.id)}
              onClick={() => { setSelected(pair.id); setWrong(null); }}>
              {pair.fr}
            </button>
          ))}
        </div>
        <div className="matching-column" role="group" aria-label="தமிழ்">
          {right.map((pair) => (
            <button key={pair.id} type="button"
              className={`match-item ${matched.has(pair.id) ? 'matched' : ''} ${wrong === pair.id ? 'wrong' : ''}`}
              disabled={matched.has(pair.id) || selected === null}
              onClick={() => pickRight(pair.id)}>
              {pair.ta}
            </button>
          ))}
        </div>
      </div>
      {wrong !== null && (
        <p className="exercise-feedback wrong" role="alert">
          <span className="exercise-feedback-icon" aria-hidden="true">🔁</span>
          <span className="exercise-feedback-text">✗ தவறு — மீண்டும் முயலுங்கள்.</span>
        </p>
      )}
      {done && (
        <PracticeDone score={Math.max(0, left.length - mistakes)} total={left.length} onRestart={onRestart}
          summary={<>🎉 எல்லாம் பொருந்தின! தவறுகள்: {mistakes}.</>} />
      )}
    </div>
  );
}

export default Matching;

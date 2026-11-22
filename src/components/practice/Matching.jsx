import { useState } from 'react';
import { buildMatching } from '../../lib/exercises';

// Associer chaque mot français à son sens en tamoul.
function Matching({ vocabulary, onRestart }) {
  const [{ left, right }] = useState(() => buildMatching(vocabulary));
  const [selected, setSelected] = useState(null); // id choisi à gauche
  const [matched, setMatched] = useState(() => new Set());
  const [wrong, setWrong] = useState(null); // id choisi à droite, faux
  const [mistakes, setMistakes] = useState(0);

  function pickRight(id) {
    if (selected === null) return;
    if (id === selected) {
      setMatched((current) => new Set(current).add(id));
      setSelected(null);
      setWrong(null);
    } else {
      setWrong(id);
      setMistakes((m) => m + 1);
    }
  }

  const done = matched.size === left.length;

  return (
    <div className="matching">
      <p className="hint">பிரெஞ்சுச் சொல்லைத் தேர்ந்தெடுத்து, அதன் தமிழ்ப் பொருளைத் தொடுங்கள்.</p>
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
      {wrong !== null && <p className="hint error" role="alert">தவறு — மீண்டும் முயலுங்கள்.</p>}
      {done && (
        <div className="practice-done" role="status">
          <p>🎉 எல்லாம் பொருந்தின! தவறுகள்: {mistakes}.</p>
          <button type="button" className="secondary-button" onClick={onRestart}>புதிய சுற்று</button>
        </div>
      )}
    </div>
  );
}

export default Matching;

import { useState } from 'react';
import { buildDiscrimination } from '../../lib/skills';
import { canSpeak, speakFrenchWord } from '../../lib/speech';

// Discrimination auditive : un des deux mots d'une paire est prononcé deux fois, lentement, et l'élève
// choisit celui qu'il a entendu. Le bouton change d'aspect pendant l'écoute (le toucher a bien marché). Sans synthèse vocale, l'exercice n'est pas proposé (rien à entendre).
function Discrimination({ pairs, onFinish }) {
  const [items, setItems] = useState(() => buildDiscrimination(pairs));
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null);
  const [score, setScore] = useState(0);
  const [playing, setPlaying] = useState(false);

  if (!canSpeak) {
    return <p className="hint">இந்த உலாவியில் பிரெஞ்சுக் குரல் இல்லை; கேட்டு வேறுபடுத்தும் பயிற்சி கிடைக்காது.</p>;
  }

  if (index >= items.length) {
    return (
      <div className="practice-done" role="status">
        <p>🎉 மதிப்பெண்: {score} / {items.length}</p>
        <button
          type="button"
          className="secondary-button"
          onClick={() => {
            setItems(buildDiscrimination(pairs));
            setIndex(0);
            setScore(0);
            setChoice(null);
          }}
        >
          புதிய சுற்று
        </button>
      </div>
    );
  }

  const item = items[index];
  const words = [item.a, item.b];
  const answered = choice !== null;

  function listen() {
    setPlaying(true);
    const started = speakFrenchWord(words[item.target], { repeat: 2, onEnd: () => setPlaying(false) });
    if (!started) setPlaying(false);
  }

  function pick(option) {
    if (answered) return;
    setChoice(option);
    const correct = option === item.target;
    const newScore = score + (correct ? 1 : 0);
    setScore(newScore);
    if (index === items.length - 1) onFinish?.(newScore, items.length);
  }

  return (
    <div className="discrimination">
      <p className="hint">{index + 1} / {items.length} · கேட்டு, நீங்கள் கேட்ட சொல்லைத் தேர்ந்தெடுங்கள்.</p>
      <button type="button" className={`primary-button listen-button ${playing ? 'playing' : ''}`} onClick={listen}>
        🔊 கேளுங்கள்
      </button>
      <p className="hint small">சொல் இரண்டு முறை, மெதுவாகச் சொல்லப்படும். தேவையானால் மீண்டும் அழுத்துங்கள்.</p>
      <div className="quiz-options">
        {words.map((word, optionIndex) => (
          <button
            key={word}
            type="button"
            lang="fr"
            disabled={answered}
            onClick={() => pick(optionIndex)}
            className={`quiz-option ${answered && optionIndex === item.target ? 'correct' : ''} ${answered && optionIndex === choice && choice !== item.target ? 'wrong' : ''}`}
          >
            {word}
          </button>
        ))}
      </div>
      {answered && (
        <>
          <p className={`hint ${choice === item.target ? 'success' : 'error'}`} role="status">
            {choice === item.target ? '✓ சரி!' : `✗ கேட்டது: ${words[item.target]}`}
          </p>
          <button type="button" className="secondary-button" onClick={() => { setIndex((i) => i + 1); setChoice(null); }}>
            அடுத்தது →
          </button>
        </>
      )}
    </div>
  );
}

export default Discrimination;

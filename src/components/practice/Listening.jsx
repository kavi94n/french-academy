import { useState } from 'react';
import { buildListening } from '../../lib/exercises';
import { canSpeak, speakFrench } from '../../lib/speech';

// Écouter le français, choisir le sens en tamoul. Sans synthèse vocale, le texte est affiché.
function Listening({ vocabulary, onRestart }) {
  const [questions] = useState(() => buildListening(vocabulary));
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null);
  const [score, setScore] = useState(0);

  if (index >= questions.length) {
    return (
      <div className="practice-done" role="status">
        <p>🎉 மதிப்பெண்: {score} / {questions.length}</p>
        <button type="button" className="secondary-button" onClick={onRestart}>புதிய சுற்று</button>
      </div>
    );
  }

  const question = questions[index];
  const answered = choice !== null;

  function pick(option) {
    if (answered) return;
    setChoice(option);
    if (option === question.answer) setScore((s) => s + 1);
  }

  return (
    <div className="listening">
      <p className="hint">{index + 1} / {questions.length} · கேட்டு, சரியான பொருளைத் தேர்ந்தெடுங்கள்.</p>
      {canSpeak ? (
        <button type="button" className="primary-button listen-button" onClick={() => speakFrench(question.fr)}>
          🔊 கேளுங்கள்
        </button>
      ) : (
        <p className="hint">இந்த உலாவியில் குரல் இல்லை; சொல்லைப் படியுங்கள்: <strong lang="fr">{question.fr}</strong></p>
      )}
      {answered && <p lang="fr" className="listening-reveal"><strong>{question.fr}</strong></p>}
      <div className="quiz-options">
        {question.options.map((option, optionIndex) => (
          <button key={option} type="button" disabled={answered} onClick={() => pick(optionIndex)}
            className={`quiz-option ${answered && optionIndex === question.answer ? 'correct' : ''} ${answered && optionIndex === choice && choice !== question.answer ? 'wrong' : ''}`}>
            {option}
          </button>
        ))}
      </div>
      {answered && (
        <>
          <p className={`hint ${choice === question.answer ? 'success' : 'error'}`} role="status">
            {choice === question.answer ? '✓ சரி!' : '✗ தவறு'}
          </p>
          <button type="button" className="secondary-button" onClick={() => { setIndex((i) => i + 1); setChoice(null); }}>
            அடுத்தது →
          </button>
        </>
      )}
    </div>
  );
}

export default Listening;

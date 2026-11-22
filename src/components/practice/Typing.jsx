import { useRef, useState } from 'react';
import SpeakButton from '../SpeakButton';
import { buildTyping, checkAnswer } from '../../lib/exercises';

const ACCENTS = ['é', 'è', 'ê', 'à', 'â', 'ç', 'ô', 'î', 'ï', 'û', 'ù', 'œ'];

const FEEDBACK = {
  correct: '✓ சரி!',
  accents: '≈ கிட்டத்தட்ட சரி — உச்சரிப்புக் குறிகளைக் கவனியுங்கள்:',
  wrong: '✗ சரியான விடை:'
};

// Le tamoul est affiché, l'élève écrit le français (clavier d'accents fourni).
function Typing({ vocabulary, onRestart }) {
  const [questions] = useState(() => buildTyping(vocabulary));
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState('');
  const [result, setResult] = useState(null);
  const [score, setScore] = useState(0);
  const inputRef = useRef(null);

  if (index >= questions.length) {
    return (
      <div className="practice-done" role="status">
        <p>🎉 மதிப்பெண்: {score} / {questions.length}</p>
        <button type="button" className="secondary-button" onClick={onRestart}>புதிய சுற்று</button>
      </div>
    );
  }

  const question = questions[index];

  function submit(event) {
    event.preventDefault();
    if (result) {
      setIndex((i) => i + 1);
      setValue('');
      setResult(null);
      return;
    }
    const outcome = checkAnswer(value, question.answer);
    setResult(outcome);
    if (outcome !== 'wrong') setScore((s) => s + 1);
  }

  function insert(char) {
    const input = inputRef.current;
    const start = input?.selectionStart ?? value.length;
    const end = input?.selectionEnd ?? value.length;
    setValue(value.slice(0, start) + char + value.slice(end));
    requestAnimationFrame(() => {
      input?.focus();
      input?.setSelectionRange(start + 1, start + 1);
    });
  }

  return (
    <form className="typing" onSubmit={submit}>
      <p className="hint">{index + 1} / {questions.length} · பிரெஞ்சில் எழுதுங்கள்:</p>
      <p className="typing-prompt">{question.emoji && <span aria-hidden="true">{question.emoji} </span>}{question.prompt}</p>
      <input ref={inputRef} className="auth-input" lang="fr" autoComplete="off" autoCapitalize="off" spellCheck={false}
        aria-label="பிரெஞ்சில் உங்கள் விடை" value={value} readOnly={Boolean(result)}
        onChange={(event) => setValue(event.target.value)} />
      {!result && (
        <div className="accent-keys" role="group" aria-label="உச்சரிப்புக் குறிகள்">
          {ACCENTS.map((char) => (
            <button key={char} type="button" className="accent-key" onClick={() => insert(char)}>{char}</button>
          ))}
        </div>
      )}
      {result && (
        <p className={`hint ${result === 'wrong' ? 'error' : 'success'}`} role="status">
          {FEEDBACK[result]} {result !== 'correct' && <strong lang="fr">{question.answer}</strong>} <SpeakButton text={question.answer} />
        </p>
      )}
      <button type="submit" className="primary-button" disabled={!result && !value.trim()}>
        {result ? 'அடுத்தது →' : 'சரிபார்'}
      </button>
    </form>
  );
}

export default Typing;

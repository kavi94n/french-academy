import { useRef, useState } from 'react';
import SpeakButton from '../SpeakButton';
import { buildTyping, checkAnswer } from '../../lib/exercises';
import { ExerciseFeedback, ExerciseProgress, PracticeDone } from './ExerciseFeedback';
import { outcomeOf } from '../../lib/exercise-outcome';
import { useReviewRecorder } from '../../hooks/useReviewRecorder';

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
  const recordMistake = useReviewRecorder();

  if (index >= questions.length) {
    return <PracticeDone score={score} total={questions.length} onRestart={onRestart} />;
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
    else recordMistake({ fr: question.answer, ta: question.prompt, wrong: value });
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
      <ExerciseProgress value={index} total={questions.length}>பிரெஞ்சில் எழுதுங்கள்:</ExerciseProgress>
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
        <ExerciseFeedback outcome={outcomeOf(result)}>
          {FEEDBACK[result]} {result !== 'correct' && <strong lang="fr">{question.answer}</strong>} <SpeakButton text={question.answer} />
        </ExerciseFeedback>
      )}
      <button type="submit" className={`primary-button ${result ? 'cta-button next-button' : ''}`} disabled={!result && !value.trim()}>
        {result ? 'அடுத்தது →' : 'சரிபார்'}
      </button>
    </form>
  );
}

export default Typing;

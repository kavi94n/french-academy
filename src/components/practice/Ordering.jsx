import { useState } from 'react';
import SpeakButton from '../SpeakButton';
import { buildOrdering, checkAnswer } from '../../lib/exercises';
import { ExerciseFeedback, ExerciseProgress, PracticeDone } from './ExerciseFeedback';
import { outcomeOf } from '../../lib/exercise-outcome';
import { useReviewRecorder } from '../../hooks/useReviewRecorder';

// Remettre les mots d'une phrase dans l'ordre (toucher un mot pour l'ajouter ou le retirer).
function Ordering({ vocabulary, onRestart }) {
  const [questions] = useState(() => buildOrdering(vocabulary));
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState([]); // ids des mots choisis, dans l'ordre
  const [result, setResult] = useState(null);
  const [score, setScore] = useState(0);
  const recordMistake = useReviewRecorder();

  if (index >= questions.length) {
    return <PracticeDone score={score} total={questions.length} onRestart={onRestart} />;
  }

  const question = questions[index];
  const byId = Object.fromEntries(question.tokens.map((token) => [token.id, token]));
  const sentence = picked.map((id) => byId[id].text).join(' ');
  const complete = picked.length === question.tokens.length;

  function check() {
    const outcome = checkAnswer(sentence, question.answer);
    setResult(outcome);
    if (outcome !== 'wrong') setScore((s) => s + 1);
    else recordMistake({ fr: question.answer, ta: question.ta, wrong: sentence });
  }

  function next() {
    setIndex((i) => i + 1);
    setPicked([]);
    setResult(null);
  }

  return (
    <div className="ordering">
      <ExerciseProgress value={index} total={questions.length}>சொற்களைச் சரியான வரிசையில் அமையுங்கள்:</ExerciseProgress>
      <p className="typing-prompt">{question.ta}</p>
      <div className="ordering-answer" aria-label="உங்கள் வாக்கியம்" aria-live="polite">
        {picked.length === 0 && <span className="hint">…</span>}
        {picked.map((id) => (
          <button key={id} type="button" lang="fr" className="word-chip placed" disabled={Boolean(result)}
            onClick={() => setPicked(picked.filter((p) => p !== id))}>
            {byId[id].text}
          </button>
        ))}
      </div>
      <div className="ordering-bank" role="group" aria-label="சொற்கள்">
        {question.tokens.filter((token) => !picked.includes(token.id)).map((token) => (
          <button key={token.id} type="button" lang="fr" className="word-chip" disabled={Boolean(result)}
            onClick={() => setPicked([...picked, token.id])}>
            {token.text}
          </button>
        ))}
      </div>
      {result && (
        <ExerciseFeedback outcome={outcomeOf(result)}>
          {result === 'wrong' ? '✗ சரியான வாக்கியம்:' : '✓ சரி!'} <strong lang="fr">{question.answer}</strong> <SpeakButton text={question.answer} />
        </ExerciseFeedback>
      )}
      {result ? (
        <button type="button" className="primary-button cta-button next-button" onClick={next}>அடுத்தது →</button>
      ) : (
        <button type="button" className="primary-button" disabled={!complete} onClick={check}>சரிபார்</button>
      )}
    </div>
  );
}

export default Ordering;

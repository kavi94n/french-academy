import { useState } from 'react';
import { buildListening } from '../../lib/exercises';
import { canSpeak, speakFrench } from '../../lib/speech';
import { ExerciseFeedback, ExerciseProgress, PracticeDone } from './ExerciseFeedback';
import { useReviewRecorder } from '../../hooks/useReviewRecorder';

// Écouter le français, choisir le sens en tamoul. Sans synthèse vocale, le texte est affiché.
function Listening({ vocabulary, onRestart }) {
  const [questions] = useState(() => buildListening(vocabulary));
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null);
  const [score, setScore] = useState(0);
  const recordMistake = useReviewRecorder();

  if (index >= questions.length) {
    return <PracticeDone score={score} total={questions.length} onRestart={onRestart} />;
  }

  const question = questions[index];
  const answered = choice !== null;
  const correct = choice === question.answer;

  function pick(option) {
    if (answered) return;
    setChoice(option);
    if (option === question.answer) setScore((s) => s + 1);
    else recordMistake({ fr: question.fr, ta: question.options[question.answer], wrong: question.options[option] });
  }

  return (
    <div className="listening">
      <ExerciseProgress value={index} total={questions.length}>கேட்டு, சரியான பொருளைத் தேர்ந்தெடுங்கள்.</ExerciseProgress>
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
            className={`quiz-option ${answered && optionIndex === question.answer ? 'correct' : ''} ${answered && optionIndex === choice && !correct ? 'wrong' : ''}`}>
            {option}
          </button>
        ))}
      </div>
      {answered && (
        <>
          <ExerciseFeedback outcome={correct ? 'correct' : 'wrong'}>
            {correct ? '✓ சரி!' : (
              <>✗ தவறு. சரியான பொருள்: <strong>{question.options[question.answer]}</strong></>
            )}
          </ExerciseFeedback>
          <button type="button" className="primary-button cta-button next-button"
            onClick={() => { setIndex((i) => i + 1); setChoice(null); }}>
            அடுத்தது →
          </button>
        </>
      )}
    </div>
  );
}

export default Listening;

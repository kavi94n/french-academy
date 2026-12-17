import { useState } from 'react';
import { ExerciseProgress } from './practice/ExerciseFeedback';
import { useReviewRecorder } from '../hooks/useReviewRecorder';

// Multiple-choice quiz. Calls onFinish(score, total, answers) when the learner checks answers
// (answers[i] = index of the option chosen for question i).
function Quiz({ questions, onFinish }) {
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);
  const recordMistake = useReviewRecorder();

  const answeredAll = questions.every((_, index) => answers[index] !== undefined);
  const score = questions.filter((q, index) => answers[index] === q.answer).length;
  const answeredCount = questions.filter((_, index) => answers[index] !== undefined).length;
  const perfect = score === questions.length;

  function choose(questionIndex, optionIndex) {
    if (checked) return;
    setAnswers((prev) => ({ ...prev, [questionIndex]: optionIndex }));
  }

  function check() {
    setChecked(true);
    // Chaque question manquée va dans le carnet (seulement si la bonne réponse est en français).
    questions.forEach((q, index) => {
      if (answers[index] !== q.answer) recordMistake({ fr: q.options[q.answer], ta: q.question, wrong: q.options[answers[index]] });
    });
    onFinish?.(score, questions.length, answers);
  }

  function retry() {
    setAnswers({});
    setChecked(false);
  }

  return (
    <div className="quiz">
      {!checked && (
        <ExerciseProgress value={answeredCount} total={questions.length}
          label={`பதிலளித்தவை: ${answeredCount} / ${questions.length}`}>
          ஒவ்வொரு கேள்விக்கும் ஒரு விடையை அழுத்துங்கள்.
        </ExerciseProgress>
      )}
      {questions.map((q, qIndex) => (
        <fieldset className="quiz-question" key={q.question}>
          {/* French first, then (Tamil). The number and the question stay one piece of text. */}
          <legend lang={q.fr ? 'fr' : undefined}>
            {`${qIndex + 1}. ${q.fr ?? q.question}`}
            {q.fr && (
              <>
                <br />
                <span className="hint" lang="ta">({q.question})</span>
              </>
            )}
          </legend>

          <div className="quiz-options">
            {q.options.map((option, oIndex) => {
              const selected = answers[qIndex] === oIndex;
              let state = '';
              if (checked && oIndex === q.answer) state = 'correct';
              else if (checked && selected) state = 'wrong';
              else if (selected) state = 'selected';

              return (
                <button
                  type="button"
                  key={option}
                  className={`quiz-option ${state}`}
                  aria-pressed={selected}
                  disabled={checked}
                  onClick={() => choose(qIndex, oIndex)}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}

      {!checked ? (
        <>
          <button
            type="button"
            className="primary-button cta-button next-button"
            disabled={!answeredAll}
            onClick={check}
          >
            விடைகளைச் சரிபாருங்கள்
          </button>
          {!answeredAll && (
            <p className="hint">இன்னும் {questions.length - answeredCount} கேள்வி(கள்) மீதம் உள்ளன.</p>
          )}
        </>
      ) : (
        <div className={`quiz-result exercise-feedback ${perfect ? 'correct' : score * 2 >= questions.length ? 'almost' : 'wrong'}`} aria-live="polite">
          <p className="practice-done-score">
            உங்கள் மதிப்பெண்: <strong>{score} / {questions.length}</strong>
            {perfect ? ' 🎉 Bravo !' : ''}
          </p>
          <p className="practice-done-message">
            {perfect
              ? 'அருமை! எல்லா விடைகளும் சரி.'
              : 'பச்சை = சரியான விடை, சிவப்பு = உங்கள் தவறான விடை. மேலே பார்த்துவிட்டு மீண்டும் முயலுங்கள்.'}
          </p>
          <button type="button" className="secondary-button" onClick={retry}>
            மீண்டும் முயற்சிக்கவும்
          </button>
        </div>
      )}
    </div>
  );
}

export default Quiz;

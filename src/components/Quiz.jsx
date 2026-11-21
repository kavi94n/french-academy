import { useState } from 'react';

// Multiple-choice quiz. Calls onFinish(score, total) when the learner checks answers.
function Quiz({ questions, onFinish }) {
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);

  const answeredAll = questions.every((_, index) => answers[index] !== undefined);
  const score = questions.filter((q, index) => answers[index] === q.answer).length;

  function choose(questionIndex, optionIndex) {
    if (checked) return;
    setAnswers((prev) => ({ ...prev, [questionIndex]: optionIndex }));
  }

  function check() {
    setChecked(true);
    onFinish?.(score, questions.length);
  }

  function retry() {
    setAnswers({});
    setChecked(false);
  }

  return (
    <div className="quiz">
      {questions.map((q, qIndex) => (
        <fieldset className="quiz-question" key={q.question}>
          <legend>
            {qIndex + 1}. {q.question}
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
        <button
          type="button"
          className="primary-button"
          disabled={!answeredAll}
          onClick={check}
        >
          விடைகளைச் சரிபாருங்கள்
        </button>
      ) : (
        <div className="quiz-result">
          <p>
            உங்கள் மதிப்பெண்: <strong>{score} / {questions.length}</strong>
            {score === questions.length ? ' 🎉 Bravo !' : ''}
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

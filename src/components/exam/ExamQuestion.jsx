// Une question à choix multiple d'épreuve : énoncé en français, traduction tamoule ; après la
// correction, bonne réponse et explication en tamoul.
function ExamQuestion({ number, question, value, checked, onChoose }) {
  const correct = value === question.answer;
  return (
    <fieldset className="quiz-question exam-question">
      <legend>
        {number}. <span lang="fr">{question.fr}</span>
        <br />
        <span className="hint">{question.ta}</span>
      </legend>
      <div className="quiz-options">
        {question.options.map((option, index) => {
          const selected = value === index;
          let state = '';
          if (checked && index === question.answer) state = 'correct';
          else if (checked && selected) state = 'wrong';
          else if (selected) state = 'selected';
          return (
            <button
              type="button"
              key={option}
              lang="fr"
              className={`quiz-option ${state}`}
              aria-pressed={selected}
              disabled={checked}
              onClick={() => onChoose(index)}
            >
              {option}
            </button>
          );
        })}
      </div>
      {checked && (
        <p className={`hint ${correct ? 'success' : 'error'}`}>
          {correct ? '✓ சரி' : value === undefined ? '— பதில் இல்லை' : '✗ தவறு'} · {question.explanation}
        </p>
      )}
    </fieldset>
  );
}

export default ExamQuestion;

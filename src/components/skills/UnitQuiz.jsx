import { useState } from 'react';
import Quiz from '../Quiz';
import { QUESTION_KINDS } from '../../data/skill-catalog';
import { kindSummary } from '../../lib/skills';



// Questions de compréhension (CO / CE) : énoncé en français, traduction tamoule entre parenthèses ;
// après la vérification, l'explication de chaque réponse (en tamoul).
function UnitQuiz({ questions, onFinish }) {
  const [checked, setChecked] = useState(null); // réponses de l'élève, après vérification
  const items = questions.map((q) => ({
    question: `${q.kind && QUESTION_KINDS[q.kind] ? `[${QUESTION_KINDS[q.kind].ta}] ` : ''}${q.fr} (${q.ta})`,
    options: q.options,
    answer: q.answer
  }));
  const summary = checked ? kindSummary(questions, checked) : [];

  return (
    <>
      <Quiz
        questions={items}
        onFinish={(score, total, answers) => {
          setChecked(answers ?? []);
          onFinish?.(score, total);
        }}
      />
      {checked && (
        <div className="lesson-block skill-explanations">
          <h3>💡 விளக்கம்</h3>
          <ol>
            {questions.map((q) => (
              <li key={q.fr}>
                <span lang="fr">{q.options[q.answer]}</span> — {q.explanation}
              </li>
            ))}
          </ol>
          {summary.length > 0 && (
            <>
              <h3>📊 திறன் வாரியாக</h3>
              <ul className="skill-kind-summary">
                {summary.map((row) => (
                  <li key={row.kind} className={row.right === row.total ? 'success' : 'error'}>
                    {QUESTION_KINDS[row.kind].ta} <span lang="fr" className="hint">({QUESTION_KINDS[row.kind].fr})</span>: {row.right} / {row.total}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </>
  );
}

export default UnitQuiz;

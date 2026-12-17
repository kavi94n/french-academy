import { useState } from 'react';
import SpeakButton from '../SpeakButton';
import { gradeTyped } from '../../lib/exercises';
import { ExerciseFeedback } from '../practice/ExerciseFeedback';
import { outcomeOf } from '../../lib/exercise-outcome';
import { useReviewRecorder } from '../../hooks/useReviewRecorder';

const LEVELS = [
  { key: 'easy', label: '🟢 எளிது' },
  { key: 'medium', label: '🟡 நடுத்தரம்' },
  { key: 'hard', label: '🔴 கடினம்' }
];

const TYPE_HINT = {
  choice: 'சரியான விடையைத் தேர்ந்தெடுங்கள்',
  fill: 'விடுபட்டதை நிரப்புங்கள்',
  fix: 'தவறைத் திருத்தி முழு வாக்கியத்தையும் எழுதுங்கள்',
  translate: 'பிரெஞ்சில் மொழிபெயர்த்து எழுதுங்கள்'
};

function Exercise({ exercise, index }) {
  const [value, setValue] = useState('');
  const [result, setResult] = useState(null); // 'correct' | 'accents' | 'wrong'
  const recordMistake = useReviewRecorder();

  // given : ce que l'élève a répondu (texte écrit, ou option choisie).
  function check(outcome, given) {
    setResult(outcome);
    if (outcome !== 'wrong') return;
    const answer = exercise.type === 'choice' ? exercise.options[exercise.answer] : exercise.answer;
    recordMistake({ fr: answer, ta: exercise.prompt, wrong: given });
  }

  return (
    <li className="graded-exercise">
      <p className="hint small">{TYPE_HINT[exercise.type]}</p>
      <p className="graded-prompt">
        <span>{index + 1}. </span>
        <span lang={exercise.type === 'translate' ? 'ta' : 'fr'}>{exercise.prompt}</span>
      </p>
      {exercise.type === 'choice' ? (
        <div className="quiz-options">
          {exercise.options.map((option, optionIndex) => (
            <button key={option} type="button" lang="fr" disabled={Boolean(result)}
              className={`quiz-option ${result && optionIndex === exercise.answer ? 'correct' : ''} ${result === 'wrong' && optionIndex === value ? 'wrong' : ''}`}
              onClick={() => {
                setValue(optionIndex);
                check(optionIndex === exercise.answer ? 'correct' : 'wrong', option);
              }}>
              {option}
            </button>
          ))}
        </div>
      ) : (
        <form className="graded-form" onSubmit={(event) => {
          event.preventDefault();
          if (value.trim()) check(gradeTyped(value, exercise), value);
        }}>
          <input className="auth-input" lang="fr" autoComplete="off" autoCapitalize="off" spellCheck={false}
            aria-label={`விடை ${index + 1}`} value={value} readOnly={Boolean(result)}
            onChange={(event) => setValue(event.target.value)} />
          {!result && <button type="submit" className="primary-button" disabled={!value.trim()}>சரிபார்</button>}
        </form>
      )}
      {result && (
        <ExerciseFeedback outcome={outcomeOf(result)} className="graded-correction">
          <p>
            {result === 'correct' ? '✓ சரி!' : result === 'accents' ? '≈ கிட்டத்தட்ட சரி — உச்சரிப்புக் குறிகளைக் கவனியுங்கள்.' : '✗ தவறு.'}{' '}
            {exercise.type !== 'choice' && (
              <>சரியான விடை: <strong lang="fr">{exercise.answer}</strong> <SpeakButton text={exercise.answer} /></>
            )}
          </p>
          <p className="correction-detail">💡 {exercise.explanation}</p>
          <button type="button" className="link-button" onClick={() => { setResult(null); setValue(''); }}>🔁 மீண்டும் முயல்</button>
        </ExerciseFeedback>
      )}
    </li>
  );
}

// Exercices par difficulté, chacun avec sa correction détaillée en tamoul.
function GradedExercises({ exercises }) {
  const available = LEVELS.filter((level) => exercises?.[level.key]?.length);
  const [active, setActive] = useState(available[0]?.key);
  if (available.length === 0) return null;
  const list = exercises[active];
  return (
    <section className="lesson-block graded-exercises">
      <h3>🏋️ நிலைவாரிப் பயிற்சிகள்</h3>
      <div className="section-tabs" role="tablist" aria-label="பயிற்சியின் கடினம்">
        {available.map((level) => (
          <button key={level.key} type="button" role="tab" aria-selected={level.key === active}
            className={level.key === active ? 'active' : ''} onClick={() => setActive(level.key)}>
            {level.label} <small>({exercises[level.key].length})</small>
          </button>
        ))}
      </div>
      <ol className="graded-list" key={active}>
        {list.map((exercise, index) => <Exercise key={exercise.prompt} exercise={exercise} index={index} />)}
      </ol>
    </section>
  );
}

export default GradedExercises;

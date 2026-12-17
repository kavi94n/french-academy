import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useReviewItems } from '../hooks/useReviewItems';
import { dueItems } from '../lib/review';
import { clearStudyPlan, PLAN_DAYS, PLAN_MINUTES, saveStudyPlan, todayTasks } from '../lib/study-plan';

// Plan d'étude : l'élève choisit ses jours et ses minutes ; le tableau de bord propose les tâches du jour.
function StudyPlan({ plan, onChange, nextLesson }) {
  const { items, loading } = useReviewItems();
  const [draft, setDraft] = useState({ days: plan?.days ?? 5, minutes: plan?.minutes ?? 20 });
  const [editing, setEditing] = useState(!plan);

  if (editing) {
    return (
      <form className="lesson-block study-plan" onSubmit={(event) => {
        event.preventDefault();
        onChange(saveStudyPlan(draft));
        setEditing(false);
      }}>
        <h3>🗓️ என் படிப்புத் திட்டம்</h3>
        <p className="hint">வாரத்தில் எத்தனை நாட்கள், ஒரு நாளில் எத்தனை நிமிடங்கள் படிக்க முடியும்? சிறிய, தொடர்ச்சியான பயிற்சியே சிறந்தது.</p>
        <Choice legend="வாரத்தில் நாட்கள்" values={PLAN_DAYS} value={draft.days} unit="நாட்கள்"
          onPick={(days) => setDraft((current) => ({ ...current, days }))} />
        <Choice legend="ஒரு நாளில் நேரம்" values={PLAN_MINUTES} value={draft.minutes} unit="நிமிடம்"
          onPick={(minutes) => setDraft((current) => ({ ...current, minutes }))} />
        <div className="practice-done-actions">
          <button type="submit" className="primary-button">திட்டத்தைச் சேமி</button>
          {plan && <button type="button" className="secondary-button" onClick={() => setEditing(false)}>ரத்து</button>}
        </div>
      </form>
    );
  }

  const due = loading ? 0 : dueItems(items, new Date(), Infinity).length;
  const tasks = todayTasks({ minutes: plan.minutes, dueCount: due, nextLesson });
  return (
    <div className="lesson-block study-plan">
      <h3>🗓️ இன்றைய திட்டம் · {plan.minutes} நிமிடம்</h3>
      <p className="hint small">இலக்கு: வாரத்துக்கு {plan.days} நாட்கள், ஒரு நாளுக்கு {plan.minutes} நிமிடம்.</p>
      <ol className="study-tasks">
        {tasks.map((task) => (
          <li key={task.key}>
            <Link to={task.to}>
              <span aria-hidden="true">{task.icon}</span> {task.label}
            </Link>
            <span className="study-task-minutes">{task.minutes} நிமிடம்</span>
          </li>
        ))}
      </ol>
      <div className="practice-done-actions">
        <button type="button" className="link-button" onClick={() => setEditing(true)}>✏️ திட்டத்தை மாற்று</button>
        <button type="button" className="link-button" onClick={() => {
          clearStudyPlan();
          onChange(null);
          setEditing(true);
        }}>
          🗑️ திட்டத்தை நீக்கு
        </button>
      </div>
    </div>
  );
}

function Choice({ legend, values, value, unit, onPick }) {
  return (
    <fieldset className="plan-choice">
      <legend>{legend}</legend>
      <div className="polarity-toggle" role="radiogroup" aria-label={legend}>
        {values.map((item) => (
          <button key={item} type="button" role="radio" aria-checked={value === item} className={value === item ? 'active' : ''}
            onClick={() => onPick(item)}>
            {item} {unit}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default StudyPlan;

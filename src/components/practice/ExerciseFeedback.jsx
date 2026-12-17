// Éléments communs à tous les exercices, pour un retour toujours identique et facile à lire :
// barre de progression, grand message coloré après chaque réponse, écran de fin avec deux boutons.

const ICONS = { correct: '🎉', almost: '💡', wrong: '🔁' };

// « கேள்வி 3 / 10 » + barre. `label` remplace le compteur (ex. paires trouvées).
export function ExerciseProgress({ value, total, label, children }) {
  const percent = total ? Math.round((value / total) * 100) : 0;
  return (
    <div className="exercise-progress">
      <p className="exercise-progress-top">
        <span className="exercise-count">{label ?? `கேள்வி ${Math.min(value + 1, total)} / ${total}`}</span>
        {children && <span className="hint">{children}</span>}
      </p>
      <div className="progress-bar" role="progressbar" aria-label="பயிற்சி முன்னேற்றம்"
        aria-valuemin={0} aria-valuemax={total} aria-valuenow={value}>
        <div className="progress-bar-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

// outcome : 'correct' (vert) | 'almost' (jaune) | 'wrong' (orange). Le texte reste fourni par l'exercice.
export function ExerciseFeedback({ outcome, children, className = '' }) {
  return (
    <div className={`exercise-feedback ${outcome} ${className}`} role="status">
      <span className="exercise-feedback-icon" aria-hidden="true">{ICONS[outcome]}</span>
      <div className="exercise-feedback-text">{children}</div>
    </div>
  );
}

function encouragement(score, total) {
  const percent = total ? score / total : 0;
  if (percent === 1) return 'அருமை! எல்லாம் சரி. 🌟';
  if (percent >= 0.6) return 'நன்று! இன்னும் ஒரு சுற்று செய்தால் இன்னும் நன்றாக நினைவில் நிற்கும்.';
  return 'பரவாயில்லை! மீண்டும் முயலுங்கள் — ஒவ்வொரு சுற்றிலும் முன்னேறுவீர்கள்.';
}

// Passe à l'étape suivante de la leçon (le quiz), si elle existe sur la page.
function goToNextStep() {
  const target = document.getElementById('lesson-step-quiz');
  if (!target) return;
  target.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
  target.focus?.({ preventScroll: true });
}

// Écran de fin : score, encouragement, « recommencer » et « étape suivante ».
export function PracticeDone({ score, total, summary, onRestart, restartLabel = 'புதிய சுற்று' }) {
  const hasNextStep = typeof document !== 'undefined' && Boolean(document.getElementById('lesson-step-quiz'));
  return (
    <div className="practice-done" role="status">
      <p className="practice-done-score">{summary ?? <>🎉 மதிப்பெண்: {score} / {total}</>}</p>
      <p className="practice-done-message">{encouragement(score, total)}</p>
      <div className="practice-done-actions">
        <button type="button" className="secondary-button" onClick={onRestart}>
          <span aria-hidden="true">🔁 </span>{restartLabel}
        </button>
        {hasNextStep && (
          <button type="button" className="primary-button cta-button" onClick={goToNextStep}>
            அடுத்த படி: வினாடி வினா →
          </button>
        )}
      </div>
    </div>
  );
}

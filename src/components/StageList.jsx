import { Link } from 'react-router-dom';
import { getLessonSummary } from '../data/lesson-catalog';
import { getStages, stageProgress } from '../data/stages';
import { progressKey } from '../lib/progress';

// Étapes d'un niveau : progression, leçons (✓ terminées), prochaines leçons, test d'étape.
function StageList({ level, progress, signedIn }) {
  const stages = getStages(level);
  return (
    <>
    <ol className="stage-list">
      {stages.map((stage) => {
        const p = stageProgress(stage, progress, progressKey);
        return (
          <li key={stage.id} className={`stage-card ${p.percent === 100 ? 'completed' : ''}`}>
            <details open={stage.index === 0 || (p.done > 0 && p.percent < 100)}>
              <summary>
                <span className="stage-id">{stage.id}</span>
                <span className="stage-titles">
                  <strong lang="fr">{stage.fr}</strong>
                  <small>({stage.ta})</small>
                </span>
                {signedIn && (
                  <span className="stage-progress" aria-label={`${p.done} / ${p.total} பாடங்கள் முடிந்தன`}>
                    {p.done}/{p.total} · {p.percent}%
                  </span>
                )}
              </summary>
              {signedIn && (
                <div className="progress-bar" aria-hidden="true">
                  <div className="progress-bar-fill" style={{ width: `${p.percent}%` }} />
                </div>
              )}
              <p className="hint" lang="fr">{stage.goal}</p>
              <ul className="stage-lessons">
                {stage.lessonIds.map((id) => {
                  const lesson = getLessonSummary(level, id);
                  const result = progress[progressKey(level, id)];
                  return (
                    <li key={id} className={result ? 'done' : ''}>
                      <Link to={`/cours/${level}/${id}`}>
                        <span aria-hidden="true">{result ? '✓' : lesson?.cover ?? '•'}</span> <span lang="fr">{lesson?.french}</span>
                        <small> ({lesson?.title})</small>
                      </Link>
                      {result && <span className="lesson-done">{result.score}/{result.total}</span>}
                    </li>
                  );
                })}
              </ul>
              {signedIn && p.next.length > 0 && p.done > 0 && (
                <p className="hint">அடுத்து: <span lang="fr">{getLessonSummary(level, p.next[0])?.french}</span> ({getLessonSummary(level, p.next[0])?.title})</p>
              )}
              <Link to={`/cours/${level}/etape/${stage.id}`} className="secondary-button">📝 {stage.id} படிநிலைத் தேர்வு</Link>
            </details>
          </li>
        );
      })}
    </ol>
    <p className="level-evaluation">
      <Link to={`/cours/${level}/evaluation`} className="primary-button">🏁 {level} நிலை இறுதி மதிப்பீடு</Link>
    </p>
    </>
  );
}

export default StageList;

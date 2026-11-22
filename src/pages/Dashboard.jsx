import { Link } from 'react-router-dom';
import SubscriptionBanner from '../components/SubscriptionBanner';
import { currentStage, stageProgress } from '../data/stages';
import { levels } from '../data/levels';
import { getLessonSummaries, getLessonSummary, totalLessonCount } from '../data/lesson-catalog';
import { getOrderedLessons } from '../data/programme';
import { useAuth } from '../hooks/useAuth';
import { useProgress } from '../hooks/useProgress';
import { progressKey } from '../lib/progress';

function Dashboard() {
  const { displayName, profile, updateProfile } = useAuth();
  const { progress, loading, error } = useProgress();

  const rows = Object.values(progress);
  const completed = rows.length;
  const totalScore = rows.reduce((sum, row) => sum + row.score, 0);
  const totalPossible = rows.reduce((sum, row) => sum + row.total, 0);
  const accuracy = totalPossible ? Math.round((totalScore / totalPossible) * 100) : 0;

  // First not-yet-completed lesson, starting from the learner's chosen level.
  const startIndex = Math.max(
    0,
    levels.findIndex((item) => item.level === profile?.current_level)
  );
  let nextLesson = null;
  for (const item of levels.slice(startIndex)) {
    const lesson = getOrderedLessons(item.level).find(
      (candidate) => !progress[progressKey(item.level, candidate.id)]
    );
    if (lesson) {
      nextLesson = { level: item.level, lesson };
      break;
    }
  }

  const recent = rows.slice(0, 5);

  return (
    <section className="dashboard section">
      <div className="section-heading">
        <span>என் முன்னேற்றம்</span>
        <h2>வணக்கம், {displayName}! 👋</h2>
        <p>உங்கள் பிரெஞ்சு கற்றல் பயணம் இங்கே.</p>
      </div>

      <SubscriptionBanner />

      {error && <p className="hint error" role="alert">முன்னேற்றத்தை ஏற்ற முடியவில்லை. சிறிது நேரம் கழித்து மீண்டும் முயலுங்கள்.</p>}

      <div className="stats-grid">
        <div className="stat-card">
          <strong>
            {completed} / {totalLessonCount}
          </strong>
          <span>முடிந்த பாடங்கள்</span>
        </div>
        <div className="stat-card">
          <strong>{accuracy}%</strong>
          <span>சராசரி மதிப்பெண்</span>
        </div>
        <div className="stat-card">
          <label htmlFor="current-level">என் இலக்கு நிலை</label>
          <select
            id="current-level"
            className="auth-input"
            value={profile?.current_level ?? 'A1'}
            onChange={(event) => updateProfile({ current_level: event.target.value })}
            disabled={!profile}
          >
            {levels.map((item) => (
              <option key={item.level} value={item.level}>
                {item.level} — {item.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <CurrentStage level={profile?.current_level ?? 'A1'} progress={progress} />

      {nextLesson ? (
        <div className="next-lesson">
          <div>
            <span className="lesson-number">அடுத்த பாடம் · {nextLesson.level}</span>
            <h3>{nextLesson.lesson.title}</h3>
            <p>{nextLesson.lesson.french}</p>
          </div>
          <Link
            to={`/cours/${nextLesson.level}/${nextLesson.lesson.id}`}
            className="primary-button"
          >
            தொடருங்கள் →
          </Link>
        </div>
      ) : (
        !loading && (
          <div className="next-lesson">
            <h3>🎉 Félicitations ! எல்லாப் பாடங்களையும் முடித்துவிட்டீர்கள்.</h3>
          </div>
        )
      )}

      <h3 className="dashboard-subtitle">நிலை வாரியாக</h3>
      <div className="levels-grid">
        {levels.map((item) => {
          const lessons = getLessonSummaries(item.level);
          const done = lessons.filter((lesson) => progress[progressKey(item.level, lesson.id)]).length;
          const percent = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
          return (
            <Link to={`/cours/${item.level}`} className="level-card" key={item.level}>
              <span className="level-badge">{item.level}</span>
              <h3>{item.title}</h3>
              <div className="progress-bar" aria-hidden="true">
                <div className="progress-bar-fill" style={{ width: `${percent}%` }} />
              </div>
              <p>
                {done} / {lessons.length} ({percent}%)
              </p>
            </Link>
          );
        })}
      </div>

      {recent.length > 0 && (
        <>
          <h3 className="dashboard-subtitle">சமீபத்திய செயல்பாடு</h3>
          <ul className="recent-list">
            {recent.map((row) => {
              const lesson = getLessonSummary(row.level, row.lesson_id);
              return (
                <li key={progressKey(row.level, row.lesson_id)}>
                  <Link to={`/cours/${row.level}/${row.lesson_id}`}>
                    <span className="level-badge small">{row.level}</span>
                    {lesson ? lesson.title : `Leçon ${row.lesson_id}`}
                  </Link>
                  <span>
                    {row.score}/{row.total} ·{' '}
                    {new Date(row.completed_at).toLocaleDateString('ta-IN')}
                  </span>
                </li>
              );
            })}
          </ul>
        </>
      )}

      <div className="tutor-cta lesson-block">
        <p>AI ஆசிரியருடன் பிரெஞ்சில் பேசிப் பயிற்சி செய்யுங்கள்.</p>
        <Link to="/tuteur" className="secondary-button">
          🎙️ AI ஆசிரியர்
        </Link>
      </div>
    </section>
  );
}

export default Dashboard;

// Étape en cours du niveau choisi : progression et prochaines leçons recommandées.
function CurrentStage({ level, progress }) {
  const stage = currentStage(level, progress, progressKey);
  if (!stage) return null;
  const p = stageProgress(stage, progress, progressKey);
  return (
    <div className="lesson-block current-stage">
      <span className="lesson-number">என் படிநிலை · {stage.id}</span>
      <h3>{stage.ta}</h3>
      <p lang="fr" className="hint">{stage.fr}</p>
      <div className="progress-bar" aria-hidden="true">
        <div className="progress-bar-fill" style={{ width: `${p.percent}%` }} />
      </div>
      <p>{p.done} / {p.total} பாடங்கள் முடிந்தன ({p.percent}%){p.average !== null && ` · சராசரி ${p.average}%`}</p>
      {p.next.length > 0 && (
        <>
          <h4>பரிந்துரைக்கப்பட்ட அடுத்த பாடங்கள்</h4>
          <ul className="stage-lessons">
            {p.next.map((id) => {
              const lesson = getLessonSummary(level, id);
              return <li key={id}><Link to={`/cours/${level}/${id}`}>{lesson?.cover} {lesson?.title}</Link></li>;
            })}
          </ul>
        </>
      )}
      <Link to={`/cours/${level}`} className="secondary-button">எல்லாப் படிநிலைகளும் →</Link>
    </div>
  );
}

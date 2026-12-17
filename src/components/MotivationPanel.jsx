import { useState } from 'react';
import { getLessonSummaries } from '../data/lesson-catalog';
import { LEVEL_CODES } from '../data/levels';
import { DAILY_GOALS, getDailyGoal, getLocalLessonLog, setDailyGoal } from '../lib/activity-log';
import { activityDays, badgeStatus, currentStreak, lastSevenDays, longestStreak, todayCount } from '../lib/motivation';

const DAY_SHORT = ['ஞா', 'தி', 'செ', 'பு', 'வி', 'வெ', 'ச'];
const DAY_LONG = ['ஞாயிறு', 'திங்கள்', 'செவ்வாய்', 'புதன்', 'வியாழன்', 'வெள்ளி', 'சனி'];

// Série de jours, objectif du jour (choisi par l'élève) et badges, sur le tableau de bord.
// `progress` : table de useProgress() ; `results` : tentatives de useAssessments().
function MotivationPanel({ progress, results, now = new Date() }) {
  const [goal, setGoal] = useState(getDailyGoal);
  const [localLog] = useState(getLocalLessonLog);

  const progressRows = Object.values(progress);
  const days = activityDays({ progressRows, results, localLog });
  const streak = currentStreak(days, now);
  const today = todayCount(days, now);
  const week = lastSevenDays(days, now);
  const lessonsByLevel = Object.fromEntries(LEVEL_CODES.map((level) => [level, getLessonSummaries(level).map((lesson) => lesson.id)]));
  const badges = badgeStatus({ progressRows, results, longest: longestStreak(days), lessonsByLevel });
  const earnedCount = badges.filter((badge) => badge.earned).length;
  const goalDone = today >= goal;

  function chooseGoal(value) {
    setGoal(value);
    setDailyGoal(value);
  }

  let streakMessage = 'இன்று ஒரு பாடத்துடன் தொடங்குங்கள்!';
  if (streak > 0 && today > 0) streakMessage = 'இன்றும் பயிற்சி செய்துவிட்டீர்கள் ✓ நாளையும் தொடருங்கள்!';
  else if (streak > 0) streakMessage = 'இன்று ஒரு பாடம் செய்தால் தொடர்ச்சி தொடரும்.';

  return (
    <section className="motivation" aria-labelledby="motivation-title">
      <h3 id="motivation-title" className="dashboard-subtitle">🌟 என் உந்துதல்</h3>
      <div className="motivation-grid">
        <div className="motivation-card streak-card">
          <p className="streak-number"><span aria-hidden="true">🔥</span> {streak} <small>நாள் தொடர்ச்சி</small></p>
          <p className="motivation-message">{streakMessage}</p>
          <ol className="week-dots" aria-label="கடந்த 7 நாட்கள்">
            {week.map((day) => (
              <li key={day.key} className={`week-dot ${day.active ? 'active' : ''} ${day.today ? 'today' : ''}`}
                aria-label={`${DAY_LONG[day.date.getDay()]}${day.today ? ' (இன்று)' : ''}: ${day.active ? 'பயிற்சி செய்தீர்கள்' : 'பயிற்சி இல்லை'}`}>
                <span aria-hidden="true">{day.active ? '✓' : ''}</span>
                <small aria-hidden="true">{DAY_SHORT[day.date.getDay()]}</small>
              </li>
            ))}
          </ol>
        </div>

        <div className={`motivation-card goal-card ${goalDone ? 'done' : ''}`}>
          <p className="goal-title"><span aria-hidden="true">🎯</span> இன்றைய இலக்கு: <strong>{Math.min(today, goal)} / {goal}</strong> செயல்பாடு</p>
          <div className="progress-bar" role="progressbar" aria-label="இன்றைய இலக்கு" aria-valuemin={0} aria-valuemax={goal} aria-valuenow={Math.min(today, goal)}>
            <div className="progress-bar-fill" style={{ width: `${Math.min(100, Math.round((today / goal) * 100))}%` }} />
          </div>
          <p className="motivation-message" aria-live="polite">
            {goalDone ? '🎉 இன்றைய இலக்கு முடிந்தது! அருமை.' : `இன்னும் ${goal - today} செயல்பாடு மீதம்.`}
          </p>
          <div className="goal-choice" role="radiogroup" aria-label="தினசரி இலக்கு">
            {DAILY_GOALS.map((value) => (
              <button key={value} type="button" role="radio" aria-checked={goal === value}
                className={goal === value ? 'active' : ''} onClick={() => chooseGoal(value)}>
                {value} / நாள்
              </button>
            ))}
          </div>
          <p className="hint small">செயல்பாடு = முடித்த பாட வினாடி வினா, பயிற்சி அலகு அல்லது தேர்வு.</p>
        </div>
      </div>

      <h4 className="badges-title">🏅 என் பதக்கங்கள் ({earnedCount} / {badges.length})</h4>
      <ul className="badge-list">
        {badges.map((badge) => (
          <li key={badge.id} className={`badge ${badge.earned ? 'earned' : 'locked'}`}>
            <span className="badge-icon" aria-hidden="true">{badge.earned ? badge.icon : '🔒'}</span>
            <strong>{badge.ta}</strong>
            <small>{badge.earned ? '✓ பெற்றுவிட்டீர்கள்' : badge.how}</small>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default MotivationPanel;

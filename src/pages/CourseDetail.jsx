import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getLevel } from '../data/levels';
import { getLessonSummaries, getLessonSummary } from '../data/lesson-catalog';
import { getProgramme, referencedLessonIds } from '../data/programme';
import { useAuth } from '../hooks/useAuth';
import { useLevelAccess } from '../hooks/useLevelAccess';
import StageList from '../components/StageList';
import { useProgress } from '../hooks/useProgress';
import { progressKey } from '../lib/progress';
import NotFound from './NotFound';

const SECTION_ICONS = { grammaire: '📐', conjugaison: '🔄', vocabulaire: '🗂️', extra: '➕' };

function TopicCard({ level, topic, sectionTitle, progress }) {
  const lessons = topic.lessons.map((id) => getLessonSummary(level, id)).filter(Boolean);

  if (lessons.length === 0) {
    return (
      <div className="lesson-card topic-card upcoming">
        <span className="lesson-card-cover" aria-hidden="true">⏳</span>
        <span className="lesson-number">
          {sectionTitle} · {topic.n}
        </span>
        <h4>{topic.fr}</h4>
        <p>விரைவில் சேர்க்கப்படும்.</p>
      </div>
    );
  }

  const [main, ...others] = lessons;
  const results = lessons.map((lesson) => progress[progressKey(level, lesson.id)]);
  const allDone = results.every(Boolean);

  return (
    <div className={`lesson-card topic-card ${allDone ? 'completed' : ''}`}>
      <Link to={`/cours/${level}/${main.id}`} className="topic-card-link">
        <span className="lesson-card-cover" aria-hidden="true">
          {main.cover}
        </span>
        <span className="lesson-number">
          {sectionTitle} · {topic.n}
          {results[0] && (
            <span className="lesson-done">
              ✓ {results[0].score}/{results[0].total}
            </span>
          )}
        </span>
        <h4>{topic.fr}</h4>
        <h3>{main.title}</h3>
        <p>{main.description}</p>
      </Link>

      {others.length > 0 && (
        <div className="topic-more">
          {others.map((lesson, index) => (
            <Link key={lesson.id} to={`/cours/${level}/${lesson.id}`} className="topic-chip">
              {results[index + 1] ? '✓ ' : '+ '}
              {lesson.title}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function CourseDetail() {
  const { niveau } = useParams();
  const level = getLevel(niveau);
  const programme = getProgramme(niveau);
  const { user } = useAuth();
  const { progress } = useProgress();
  const [filter, setFilter] = useState('stages');
  const access = useLevelAccess(niveau);

  if (!level || !programme) return <NotFound />;

  const lessons = getLessonSummaries(level.level);
  const doneCount = lessons.filter((lesson) => progress[progressKey(level.level, lesson.id)]).length;
  const percent = lessons.length ? Math.round((doneCount / lessons.length) * 100) : 0;

  // Lessons that exist but aren't listed in the programme.
  const referenced = referencedLessonIds(level.level);
  const extraLessons = lessons.filter((lesson) => !referenced.has(lesson.id));
  const sections = [...programme.sections];
  if (extraLessons.length) {
    sections.push({
      key: 'extra',
      title: 'Compléments',
      ta: 'கூடுதல் பாடங்கள்',
      topics: extraLessons.map((lesson, index) => ({
        n: index + 1,
        fr: lesson.french,
        lessons: [lesson.id]
      }))
    });
  }

  const visibleSections = filter === 'all' ? sections : sections.filter((s) => s.key === filter);

  return (
    <section className="course-detail section">
      <Link to="/cours" className="back-link">
        ← பாடநெறிகளுக்குத் திரும்ப
      </Link>

      <div className="course-header">
        <span className="course-level-badge">{level.level}</span>
        <h1>{programme.title}</h1>
        <p className="programme-subtitle">
          <strong>{programme.subtitle}</strong> — {level.title}
        </p>
        <p lang="fr" className="programme-goal">
          {programme.goalFr}
        </p>
        <p>{programme.goalTa}</p>

        {user ? (
          <div className="progress-summary">
            <div className="progress-bar" aria-hidden="true">
              <div className="progress-bar-fill" style={{ width: `${percent}%` }} />
            </div>
            <span>
              {doneCount} / {lessons.length} பாடங்கள் முடிந்தன ({percent}%)
            </span>
          </div>
        ) : (
          <p className="hint">
            <Link to="/connexion">உள்நுழைந்து</Link> உங்கள் முன்னேற்றத்தைச் சேமியுங்கள்.
          </p>
        )}
      </div>

      {access === 'locked' && (
        <div className="subscription-banner free" role="status">
          <span>🔒 இந்த நிலையின் பாடங்கள் பிரீமியம் சந்தாவில் உள்ளன. {user ? '' : 'பதிவு செய்தால் முதல் மாதம் இலவசம்!'}</span>
          <Link to={user ? '/abonnement' : '/inscription'}>{user ? 'சந்தா விவரங்கள்' : 'இலவசமாகப் பதிவு செய்யுங்கள்'}</Link>
        </div>
      )}

      <div className="section-tabs" role="tablist" aria-label="பிரிவுகள்">
        <button
          type="button"
          role="tab"
          aria-selected={filter === 'stages'}
          className={filter === 'stages' ? 'active' : ''}
          onClick={() => setFilter('stages')}
        >
          🪜 படிநிலைகள்
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={filter === 'all'}
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          அனைத்தும்
        </button>
        {sections.map((section) => (
          <button
            type="button"
            role="tab"
            key={section.key}
            aria-selected={filter === section.key}
            className={filter === section.key ? 'active' : ''}
            onClick={() => setFilter(section.key)}
          >
            {SECTION_ICONS[section.key]} {section.title}
            <small> ({section.topics.length})</small>
          </button>
        ))}
      </div>

      {filter === 'stages' && <StageList level={level.level} progress={progress} signedIn={Boolean(user)} />}

      {filter !== 'stages' && visibleSections.map((section) => {
        const sectionLessonIds = [...new Set(section.topics.flatMap((t) => t.lessons))];
        const sectionDone = sectionLessonIds.filter((id) => progress[progressKey(level.level, id)]).length;

        return (
          <div className="programme-section" key={section.key} id={section.key}>
            <div className="programme-section-heading">
              <h2>
                {SECTION_ICONS[section.key]} {level.level} – {section.title}
                <span> · {section.ta}</span>
              </h2>
              {user && (
                <span className="programme-section-progress">
                  {sectionDone} / {sectionLessonIds.length} ✓
                </span>
              )}
            </div>

            <div className="lessons-grid">
              {section.topics.map((topic) => (
                <TopicCard
                  key={`${section.key}-${topic.n}`}
                  level={level.level}
                  topic={topic}
                  sectionTitle={section.title}
                  progress={progress}
                />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default CourseDetail;

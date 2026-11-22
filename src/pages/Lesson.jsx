import { Component, Suspense, use, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import LessonVisual from '../components/LessonVisual';
import LevelLock from '../components/LevelLock';
import Practice from '../components/practice/Practice';
import TamilNotes from '../components/TamilNotes';
import GradedExercises from '../components/lesson/GradedExercises';
import { Comparison, ConversationTips, Details, DraftNotice, Examples, Objectives, RulesAndFormation, Summary } from '../components/lesson/LessonParts';
import Quiz from '../components/Quiz';
import SpeakableText from '../components/SpeakableText';
import SpeakButton from '../components/SpeakButton';
import SpeechModeSelector from '../components/SpeechModeSelector';
import { forgetFailedLevel, loadLevelLessons } from '../data/content-loader';
import { getLessonSummary } from '../data/lesson-catalog';
import { findTopic, getOrderedLessons } from '../data/programme';
import { useAuth } from '../hooks/useAuth';
import { useLevelAccess } from '../hooks/useLevelAccess';
import { saveLessonResult } from '../lib/progress';
import { setSpeechContextLevel, TAMIL } from '../lib/speech';
import NotFound from './NotFound';

function Lesson() {
  const { niveau, lessonId } = useParams();
  const access = useLevelAccess(niveau);
  // The light index tells at once whether the lesson exists; its full content is loaded per level.
  const summary = getLessonSummary(niveau, lessonId);

  if (!summary) return <NotFound />;
  if (access === 'loading') return <p className="page-loading">ஏற்றுகிறது...</p>;
  if (access === 'locked') return <LevelLock level={niveau} />;

  // key resets quiz + save-message state (and a failed load) when moving to another lesson
  return (
    <LessonLoadBoundary key={`${niveau}-${summary.id}`} onRetry={() => forgetFailedLevel(niveau)}>
      <Suspense fallback={<p className="page-loading">ஏற்றுகிறது...</p>}>
        <LessonContent niveau={niveau} lessonId={summary.id} />
      </Suspense>
    </LessonLoadBoundary>
  );
}

// Reads the level's content (src/data/levels/<level>.js), downloaded only when a lesson is opened.
function LessonContent({ niveau, lessonId }) {
  const lessons = use(loadLevelLessons(niveau));
  const lesson = lessons.find((item) => item.id === lessonId);
  if (!lesson) return <NotFound />;
  return <LessonView niveau={niveau} lesson={lesson} />;
}

// Shown when the level's content cannot be downloaded (e.g. the connection dropped).
class LessonLoadBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <section className="lesson-page section">
        <p className="hint error">பாடத்தை ஏற்ற முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயலுங்கள்.</p>
        <button type="button" className="primary-button" onClick={() => {
            this.props.onRetry?.();
            this.setState({ failed: false });
          }}>
          மீண்டும் முயலுங்கள்
        </button>
      </section>
    );
  }
}

function LessonView({ niveau, lesson }) {
  const { user } = useAuth();
  const [saveMessage, setSaveMessage] = useState('');
  useEffect(() => setSpeechContextLevel(niveau), [niveau]);

  const { cover, visuals } = lesson; // resolved by buildLevel (src/data/level-data.js)
  const found = findTopic(niveau, lesson.id);
  const hasPictureVocab = lesson.vocabulary.some((item) => item.emoji);
  const lessons = getOrderedLessons(niveau);
  const index = lessons.findIndex((item) => item.id === lesson.id);
  const previous = lessons[index - 1];
  const next = lessons[index + 1];

  async function handleFinish(score, total) {
    if (!user) {
      setSaveMessage('login');
      return;
    }
    setSaveMessage('saving');
    const { error, improved } = await saveLessonResult({
      userId: user.id,
      level: niveau,
      lessonId: lesson.id,
      score,
      total
    });
    if (error) setSaveMessage('error');
    else setSaveMessage(improved ? 'saved' : 'kept');
  }

  return (
    <article className="lesson-page section">
      <Link to={`/cours/${niveau}`} className="back-link">
        ← {niveau} பாடங்களுக்குத் திரும்ப
      </Link>

      <header className="lesson-header">
        <span className="lesson-cover" aria-hidden="true">
          {cover}
        </span>
        <span className="course-level-badge">
          {found ? `${niveau} – ${found.section.title} · ${found.topic.n}` : `${niveau} · Leçon ${lesson.id}`}
        </span>
        <h1>{lesson.title}</h1>
        <h2>
          {lesson.french} <SpeakButton text={lesson.french} />
        </h2>
        <p>{lesson.description}</p>
        <SpeechModeSelector />
        <DraftNotice lesson={lesson} />
      </header>

      <Objectives lesson={lesson} />

      <section className="lesson-block">
        <h3>📖 விளக்கம்</h3>
        {lesson.explanation.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {visuals.map((visual, visualIndex) => (
          <LessonVisual key={visualIndex} visual={visual} />
        ))}
      </section>

      <Details lesson={lesson} />
      <RulesAndFormation lesson={lesson} />
      <Examples lesson={lesson} />
      <TamilNotes notes={lesson.tamilNotes} />
      <Comparison lesson={lesson} />

      <section className="lesson-block">
        <h3>🗣️ சொற்களும் சொற்றொடர்களும்</h3>
        {hasPictureVocab ? (
          <div className="visual-cards vocab-cards">
            {lesson.vocabulary.map((item) => (
              <div className="visual-card" key={item.fr}>
                <span className="visual-emoji" aria-hidden="true">
                  {item.emoji ?? '💬'}
                </span>
                <strong><SpeakableText text={item.fr} /></strong>
                <small>{item.ta} <SpeakButton text={item.ta} lang={TAMIL} /></small>
                <SpeakButton text={item.fr} />
              </div>
            ))}
          </div>
        ) : (
          <ul className="vocab-list">
            {lesson.vocabulary.map((item) => (
              <li key={item.fr}>
                <SpeakButton text={item.fr} />
                <SpeakableText text={item.fr} className="vocab-fr" />
                <span className="vocab-ta">{item.ta} <SpeakButton text={item.ta} lang={TAMIL} /></span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <Practice vocabulary={lesson.vocabulary} />
      <GradedExercises exercises={lesson.exercises} />

      <section className="lesson-block">
        <h3>✍️ வினாடி வினா</h3>
        <Quiz questions={lesson.quiz} onFinish={handleFinish} />

        {saveMessage === 'login' && (
          <p className="hint">
            உங்கள் மதிப்பெண்ணைச் சேமிக்க <Link to="/connexion">உள்நுழையுங்கள்</Link>.
          </p>
        )}
        {saveMessage === 'saving' && <p className="hint">சேமிக்கிறது...</p>}
        {saveMessage === 'saved' && <p className="hint success">✓ உங்கள் முன்னேற்றம் சேமிக்கப்பட்டது!</p>}
        {saveMessage === 'kept' && (
          <p className="hint">உங்கள் முந்தைய சிறந்த மதிப்பெண் வைத்திருக்கப்பட்டது.</p>
        )}
        {saveMessage === 'error' && (
          <p className="hint error">சேமிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.</p>
        )}
      </section>

      <Summary lesson={lesson} />
      <ConversationTips lesson={lesson} />

      <section className="lesson-block tutor-cta">
        <p>இந்தப் பாடத்தை AI ஆசிரியருடன் பேசிப் பயிற்சி செய்யுங்கள்!</p>
        <Link
          to={`/tuteur?niveau=${niveau}&sujet=${encodeURIComponent(lesson.french)}`}
          className="secondary-button"
        >
          🎙️ AI ஆசிரியருடன் பயிற்சி
        </Link>
      </section>

      <nav className="lesson-nav">
        {previous ? (
          <Link to={`/cours/${niveau}/${previous.id}`} className="secondary-button">
            ← {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/cours/${niveau}/${next.id}`} className="primary-button">
            {next.title} →
          </Link>
        )}
      </nav>
    </article>
  );
}

export default Lesson;

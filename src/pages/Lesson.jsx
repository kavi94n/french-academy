import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import LessonVisual from '../components/LessonVisual';
import Quiz from '../components/Quiz';
import SpeakButton from '../components/SpeakButton';
import { getLesson } from '../data/lessons';
import { findTopic, getOrderedLessons } from '../data/programme';
import { getLessonVisuals } from '../data/visuals';
import { useAuth } from '../hooks/useAuth';
import { saveLessonResult } from '../lib/progress';
import NotFound from './NotFound';

function Lesson() {
  const { niveau, lessonId } = useParams();
  const lesson = getLesson(niveau, lessonId);

  if (!lesson) return <NotFound />;

  // key resets quiz + save-message state when moving to another lesson
  return <LessonView key={`${niveau}-${lesson.id}`} niveau={niveau} lesson={lesson} />;
}

function LessonView({ niveau, lesson }) {
  const { user } = useAuth();
  const [saveMessage, setSaveMessage] = useState('');

  const { cover, visuals } = getLessonVisuals(niveau, lesson.id);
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
      </header>

      <section className="lesson-block">
        <h3>📖 விளக்கம்</h3>
        {lesson.explanation.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {visuals.map((visual, visualIndex) => (
          <LessonVisual key={visualIndex} visual={visual} />
        ))}
      </section>

      <section className="lesson-block">
        <h3>🗣️ சொற்களும் சொற்றொடர்களும்</h3>
        {hasPictureVocab ? (
          <div className="visual-cards vocab-cards">
            {lesson.vocabulary.map((item) => (
              <div className="visual-card" key={item.fr}>
                <span className="visual-emoji" aria-hidden="true">
                  {item.emoji ?? '💬'}
                </span>
                <strong lang="fr">{item.fr}</strong>
                <small>{item.ta}</small>
                <SpeakButton text={item.fr} />
              </div>
            ))}
          </div>
        ) : (
          <ul className="vocab-list">
            {lesson.vocabulary.map((item) => (
              <li key={item.fr}>
                <SpeakButton text={item.fr} />
                <span className="vocab-fr">{item.fr}</span>
                <span className="vocab-ta">{item.ta}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="lesson-block">
        <h3>✍️ பயிற்சி</h3>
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

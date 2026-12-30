import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import SpeakableText from '../components/SpeakableText';
import SpeakButton from '../components/SpeakButton';
import SpeechModeSelector from '../components/SpeechModeSelector';
import EasyReadingToggle from '../components/EasyReadingToggle';
import TamilText from '../components/TamilText';
import ReportError from '../components/ReportError';
import { ExerciseFeedback } from '../components/practice/ExerciseFeedback';
import { shuffle } from '../lib/placement';
import { getStory, isScene, nextStory, STORIES, storyText } from '../lib/stories';
import { SceneOrder, StoryListen, StoryModeTabs, StoryRepeat } from '../components/stories/StoryModes';
import NotFound from './NotFound';

// Histoires graduées : la liste (/histoires) et la lecture d'une histoire (/histoires/:id).
function Stories() {
  const { storyId } = useParams();
  if (!storyId) return <StoryList />;
  const story = getStory(storyId);
  return story ? <StoryReader key={story.id} story={story} /> : <NotFound />;
}

function StoryList() {
  return (
    <section className="section stories-page">
      <div className="section-heading">
        <span>வாசிப்பு</span>
        <h2>📚 சிறு கதைகள்</h2>
        <p>எளிய பிரெஞ்சுக் கதைகள்: படியுங்கள், கேளுங்கள், தெரியாத சொல்லைத் தொட்டுப் பொருளைப் பாருங்கள்.</p>
      </div>
      {['A1', 'A2', 'B1', 'B2'].map((level) => (
        <div key={level} className="stories-level">
          <h3><span className="level-badge">{level}</span> நிலைக் கதைகள்</h3>
          <ul className="story-cards">
            {STORIES.filter((story) => story.level === level).map((story) => (
              <li key={story.id}>
                <Link to={`/histoires/${story.id}`} className="story-card">
                  <span className="story-emoji" aria-hidden="true">{story.emoji}</span>
                  <strong lang="fr">{story.title.fr}</strong>
                  <span>{story.title.ta}</span>
                  <small>{story.sentences.length} வாக்கியங்கள் · 3 கேள்விகள்</small>
                  {isScene(story) && <small className="story-scene-tag">🖼️ படக் காட்சி</small>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

function StoryReader({ story }) {
  const [mode, setMode] = useState('lire');
  const [showAll, setShowAll] = useState(false);
  const scene = isScene(story);
  const [shown, setShown] = useState(() => new Set());
  const next = nextStory(story);

  function toggleLine(index) {
    setShown((current) => {
      const copy = new Set(current);
      if (copy.has(index)) copy.delete(index);
      else copy.add(index);
      return copy;
    });
  }

  return (
    <article className="section story-page">
      <Link to="/histoires" className="back-link">← எல்லாக் கதைகளும்</Link>
      <header className="lesson-header story-header">
        <span className="lesson-cover" aria-hidden="true">{story.emoji}</span>
        <span className="course-level-badge">{story.level} · சிறு கதை</span>
        <h1 lang="fr">{story.title.fr}</h1>
        <p>{story.title.ta}</p>
        <div className="lesson-tools">
          <SpeakButton text={storyText(story)} label="முழுக் கதையையும் கேளுங்கள்" withText />
          <SpeechModeSelector />
          <EasyReadingToggle />
        </div>
      </header>

      <StoryModeTabs mode={mode} onChange={setMode} />

      {mode === 'ecouter' && <StoryListen story={story} />}
      {mode === 'repeter' && <StoryRepeat story={story} />}

      {mode === 'lire' && (
      <section className="lesson-block story-text" aria-label="கதை">
        <p className="hint small">💡 முதலில் பிரெஞ்சில் மட்டும் படியுங்கள். தெரியாத சொல்லைத் தொடுங்கள்; பிறகு தேவைப்பட்டால் «தமிழ்» பொத்தானை அழுத்துங்கள்.</p>
        <button type="button" className="secondary-button" aria-pressed={showAll} onClick={() => setShowAll((value) => !value)}>
          {showAll ? '🙈 தமிழ் மொழிபெயர்ப்பை மறை' : '👀 எல்லா மொழிபெயர்ப்புகளையும் காட்டு'}
        </button>
        <ol className="story-lines">
          {story.sentences.map((sentence, index) => {
            const visible = showAll || shown.has(index);
            return (
              <li key={sentence.fr}>
                <span className="story-line-fr">
                  {sentence.img && <span className="story-line-img" aria-hidden="true">{sentence.img}</span>}
                  <SpeakButton text={sentence.fr} />
                  <SpeakableText text={sentence.fr} />
                </span>
                {!showAll && (
                  <button type="button" className="story-line-toggle" aria-expanded={visible} onClick={() => toggleLine(index)}>
                    தமிழ்
                  </button>
                )}
                {visible && <span className="story-line-ta">{sentence.ta}</span>}
              </li>
            );
          })}
        </ol>
      </section>
      )}

      {scene && <SceneOrder story={story} />}

      <section className="lesson-block story-note">
        <h3>📌 கவனியுங்கள்</h3>
        <TamilText text={story.note} />
      </section>

      <StoryQuestions story={story} />

      <p className="story-practice">
        <Link to={`/atelier-ecoute?mode=dictee&histoire=${story.id}`}>✍️ இந்தக் கதையில் சொல்வதை எழுதுதல் (dictée)</Link>
        <Link to={`/atelier-ecoute?mode=shadowing&histoire=${story.id}`}>🗣️ கூடவே சொல்லுதல் (shadowing)</Link>
      </p>

      <div className="report-error-row">
        <ReportError excerpt={story.title.fr} />
      </div>

      {next && (
        <Link to={`/histoires/${next.id}`} className="primary-button cta-button next-button story-next">
          அடுத்த கதை: <span lang="fr">{next.title.fr}</span> →
        </Link>
      )}
    </article>
  );
}

function StoryQuestions({ story }) {
  const [order] = useState(() => story.questions.map((question) => shuffle(question.options)));
  const [answers, setAnswers] = useState({});
  const done = Object.keys(answers).length === story.questions.length;
  const score = story.questions.filter((question, index) => answers[index] === question.options[0]).length;

  return (
    <section className="lesson-block story-questions">
      <h3>❓ புரிந்ததா? ({story.questions.length} கேள்விகள்)</h3>
      {story.questions.map((question, index) => {
        const chosen = answers[index];
        const right = question.options[0];
        return (
          <fieldset key={question.prompt} className="story-question">
            <legend>
              {index + 1}. <span lang="fr">{question.fr}</span>
              <br />
              <span className="hint">({question.prompt})</span>
            </legend>
            <div className="placement-options">
              {order[index].map((option) => {
                const state = chosen ? (option === right ? 'right' : option === chosen ? 'wrong' : '') : '';
                return (
                  <button key={option} type="button" lang="fr" className={`answer-button placement-option ${state}`}
                    aria-pressed={chosen === option} disabled={Boolean(chosen)}
                    onClick={() => setAnswers((current) => ({ ...current, [index]: option }))}>
                    {option}
                  </button>
                );
              })}
            </div>
            {chosen && (
              <ExerciseFeedback outcome={chosen === right ? 'correct' : 'wrong'}>
                {chosen === right ? '✓ சரி!' : <>✗ சரியான விடை: <strong lang="fr">{right}</strong></>}
              </ExerciseFeedback>
            )}
          </fieldset>
        );
      })}
      {done && (
        <p className="practice-done-score">🎉 மதிப்பெண்: {score} / {story.questions.length}</p>
      )}
    </section>
  );
}

export default Stories;

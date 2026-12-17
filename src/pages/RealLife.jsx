import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import EasyReadingToggle from '../components/EasyReadingToggle';
import ReportError from '../components/ReportError';
import SpeakableText from '../components/SpeakableText';
import SpeakButton from '../components/SpeakButton';
import SpeechModeSelector from '../components/SpeechModeSelector';
import TamilText from '../components/TamilText';
import Recorder from '../components/skills/Recorder';
import { ExerciseFeedback, ExerciseProgress, PracticeDone } from '../components/practice/ExerciseFeedback';
import {
  cultureTopic, getScenario, learnerLines, nextScenario, rolePlaySteps, SCENARIOS, sceneText
} from '../lib/real-life';
import NotFound from './NotFound';

// Parcours « vie réelle » : la liste (/vie-reelle) et une scène (/vie-reelle/:scenarioId).
function RealLife() {
  const { scenarioId } = useParams();
  if (!scenarioId) return <ScenarioList />;
  const scene = getScenario(scenarioId);
  return scene ? <SceneView key={scene.id} scene={scene} /> : <NotFound />;
}

function ScenarioList() {
  return (
    <section className="section stories-page real-life-page">
      <div className="section-heading">
        <span>அன்றாட வாழ்க்கை</span>
        <h2>🗺️ வாழ்க்கைச் சூழல்கள்</h2>
        <p>பேக்கரி, மருந்தகம், மருத்துவர், பள்ளி, வேலை, வீடு: உரையாடலைக் கேளுங்கள், பிறகு உங்கள் பதிலைத் தேர்ந்தெடுத்து நீங்களே பேசிப் பழகுங்கள்.</p>
      </div>
      {['A1', 'A2'].map((level) => (
        <div key={level} className="stories-level">
          <h3><span className="level-badge">{level}</span> நிலைச் சூழல்கள்</h3>
          <ul className="story-cards">
            {SCENARIOS.filter((scene) => scene.level === level).map((scene) => (
              <li key={scene.id}>
                <Link to={`/vie-reelle/${scene.id}`} className="story-card">
                  <span className="story-emoji" aria-hidden="true">{scene.emoji}</span>
                  <strong>{scene.title.ta}</strong>
                  <span lang="fr">{scene.title.fr}</span>
                  <small>{rolePlaySteps(scene).length} பதில்களைத் தேர்ந்தெடுக்கும் பயிற்சி</small>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

function SceneView({ scene }) {
  const next = nextScenario(scene);
  const topic = cultureTopic(scene);
  return (
    <article className="section story-page real-life-scene">
      <Link to="/vie-reelle" className="back-link">← எல்லாச் சூழல்களும்</Link>
      <header className="lesson-header story-header">
        <span className="lesson-cover" aria-hidden="true">{scene.emoji}</span>
        <span className="course-level-badge">{scene.level} · வாழ்க்கைச் சூழல்</span>
        <h1>{scene.title.ta}</h1>
        <h2 lang="fr">{scene.title.fr}</h2>
        <div className="lesson-tools">
          <SpeakButton text={sceneText(scene)} label="முழு உரையாடலையும் கேளுங்கள்" withText />
          <SpeechModeSelector />
          <EasyReadingToggle />
        </div>
      </header>

      <section className="lesson-block">
        <h3>🎯 இந்தச் சூழலில் நீங்கள் கற்பது</h3>
        <TamilText text={scene.goal} />
        <p className="scene-cast">
          👤 நீங்கள்: <strong>{scene.learner.ta}</strong> · 🧑‍💼 பேசுபவர்: <strong>{scene.partner.ta}</strong> (<span lang="fr">{scene.partner.fr}</span>)
        </p>
      </section>

      <Dialogue scene={scene} />
      <RolePlay scene={scene} />

      <section className="lesson-block scene-speak">
        <h3>🗣️ இப்போது நீங்கள் பேசுங்கள்</h3>
        <p className="hint">உங்கள் வரிகளைக் கேளுங்கள், சத்தமாகச் சொல்லுங்கள், பதிவு செய்து மீண்டும் கேட்டு ஒப்பிடுங்கள்.</p>
        <ol className="story-lines">
          {learnerLines(scene).map((line) => (
            <li key={line.fr}>
              <span className="story-line-fr">
                <SpeakButton text={line.fr} />
                <SpeakableText text={line.fr} />
              </span>
            </li>
          ))}
        </ol>
        <Recorder />
      </section>

      <section className="lesson-block lesson-examples">
        <h3>🔑 முக்கிய வாக்கியங்கள்</h3>
        <ul className="vocab-list">
          {scene.phrases.map((phrase) => (
            <li key={phrase.fr}>
              <SpeakButton text={phrase.fr} />
              <SpeakableText text={phrase.fr} className="vocab-fr" />
              <span className="vocab-ta">{phrase.ta}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="lesson-block story-note">
        <h3>💡 பயனுள்ள குறிப்பு</h3>
        <TamilText text={scene.tip} />
        {topic && (
          <p>
            <Link to={`/culture/${topic.id}`}>🇫🇷 மேலும் படிக்க: {topic.title.ta}</Link>
          </p>
        )}
      </section>

      <div className="report-error-row">
        <ReportError excerpt={scene.title.fr} />
      </div>

      {next && (
        <Link to={`/vie-reelle/${next.id}`} className="primary-button cta-button next-button story-next">
          அடுத்த சூழல்: {next.title.ta} →
        </Link>
      )}
    </article>
  );
}

function speakerName(scene, line) {
  return line.who === 'learner' ? `${scene.learner.ta} (நீங்கள்)` : scene.partner.ta;
}

function Dialogue({ scene }) {
  const [showAll, setShowAll] = useState(false);
  const [shown, setShown] = useState(() => new Set());

  function toggleLine(index) {
    setShown((current) => {
      const copy = new Set(current);
      if (copy.has(index)) copy.delete(index);
      else copy.add(index);
      return copy;
    });
  }

  return (
    <section className="lesson-block" aria-label="உரையாடல்">
      <h3>💬 உரையாடல்</h3>
      <p className="hint small">💡 முதலில் பிரெஞ்சில் மட்டும் கேட்டுப் படியுங்கள்; தேவைப்பட்டால் «தமிழ்» பொத்தானை அழுத்துங்கள்.</p>
      <button type="button" className="secondary-button" aria-pressed={showAll} onClick={() => setShowAll((value) => !value)}>
        {showAll ? '🙈 தமிழ் மொழிபெயர்ப்பை மறை' : '👀 எல்லா மொழிபெயர்ப்புகளையும் காட்டு'}
      </button>
      <ol className="scene-lines">
        {scene.lines.map((line, index) => {
          const visible = showAll || shown.has(index);
          return (
            <li key={line.fr} className={`scene-line ${line.who}`}>
              <span className="scene-speaker">{speakerName(scene, line)}</span>
              <span className="story-line-fr">
                <SpeakButton text={line.fr} />
                <SpeakableText text={line.fr} />
              </span>
              {!showAll && (
                <button type="button" className="story-line-toggle" aria-expanded={visible} onClick={() => toggleLine(index)}>
                  தமிழ்
                </button>
              )}
              {visible && <span className="story-line-ta">{line.ta}</span>}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function RolePlay({ scene }) {
  const [round, setRound] = useState(0);
  return <RolePlayRound key={round} scene={scene} onRestart={() => setRound((value) => value + 1)} />;
}

function RolePlayRound({ scene, onRestart }) {
  const [steps] = useState(() => rolePlaySteps(scene));
  const [position, setPosition] = useState(0);
  const [chosen, setChosen] = useState(null);
  const [score, setScore] = useState(0);
  const finished = position >= steps.length;
  const step = steps[position];

  function choose(option) {
    if (chosen) return;
    setChosen(option);
    if (option === step.answer) setScore((value) => value + 1);
  }

  function goNext() {
    setChosen(null);
    setPosition((value) => value + 1);
  }

  return (
    <section className="lesson-block role-play">
      <h3>🎭 உங்கள் பதிலைத் தேர்ந்தெடுங்கள்</h3>
      <p className="hint">நீங்கள் <strong>{scene.learner.ta}</strong>. மற்றவர் சொல்வதைக் கேட்டு, சரியான, மரியாதையான பதிலைத் தேர்ந்தெடுங்கள்.</p>
      {finished ? (
        <PracticeDone score={score} total={steps.length} onRestart={onRestart} />
      ) : (
        <>
          <ExerciseProgress value={position} total={steps.length} />
          <div className="role-play-prompt">
            {step.before ? (
              <p>
                <span className="scene-speaker">{scene.partner.ta}:</span>{' '}
                <SpeakButton text={step.before.fr} />
                <span lang="fr">{step.before.fr}</span>
              </p>
            ) : (
              <p className="hint">நீங்கள்தான் முதலில் பேச வேண்டும்.</p>
            )}
          </div>
          <div className="placement-options">
            {step.options.map((option) => {
              const state = chosen ? (option === step.answer ? 'right' : option === chosen ? 'wrong' : '') : '';
              return (
                <button key={option} type="button" lang="fr" className={`answer-button placement-option ${state}`}
                  aria-pressed={chosen === option} disabled={Boolean(chosen)} onClick={() => choose(option)}>
                  {option}
                </button>
              );
            })}
          </div>
          {chosen && (
            <>
              <ExerciseFeedback outcome={chosen === step.answer ? 'correct' : 'wrong'}>
                <p>{chosen === step.answer ? '✓ சரி!' : <>✗ சரியான பதில்: <strong lang="fr">{step.answer}</strong></>}</p>
                <p>{step.ta}</p>
                <p>{step.why}</p>
              </ExerciseFeedback>
              <button type="button" className="primary-button cta-button" onClick={goNext}>
                {position + 1 < steps.length ? 'அடுத்த பதில் →' : 'மதிப்பெண்ணைப் பார் →'}
              </button>
            </>
          )}
        </>
      )}
    </section>
  );
}

export default RealLife;

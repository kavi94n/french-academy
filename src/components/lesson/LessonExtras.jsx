import { useState } from 'react';
import { Link } from 'react-router-dom';
import Quiz from '../Quiz';
import SpeakButton from '../SpeakButton';
import SpeakableText from '../SpeakableText';
import TamilText from '../TamilText';

// Rubriques facultatives d'une leçon (forme : lib/lesson-extras.js). Chacune n'apparaît que si la leçon
// la contient : les leçons actuelles s'affichent comme avant.

// Exercices guidés : les indices s'affichent un par un, puis la réponse et son explication.
export function Guided({ lesson }) {
  if (!lesson.guided?.length) return null;
  return (
    <section className="lesson-block lesson-guided">
      <h3>🧭 வழிகாட்டப்பட்ட பயிற்சிகள்</h3>
      <ol className="guided-list">
        {lesson.guided.map((item) => <GuidedItem key={item.prompt} item={item} />)}
      </ol>
    </section>
  );
}

function GuidedItem({ item }) {
  const [shown, setShown] = useState(0);
  const [answer, setAnswer] = useState(false);
  return (
    <li className="guided-item">
      <p className="hint">{item.ta}</p>
      <p lang="fr"><strong><SpeakableText text={item.prompt} /></strong></p>
      {item.steps.slice(0, shown).map((step) => <p key={step} className="guided-step">💡 {step}</p>)}
      <div className="guided-actions">
        {shown < item.steps.length && !answer && (
          <button type="button" className="secondary-button" onClick={() => setShown((n) => n + 1)}>
            💡 குறிப்பு {shown + 1} / {item.steps.length}
          </button>
        )}
        {!answer && (
          <button type="button" className="secondary-button" onClick={() => setAnswer(true)}>✓ விடையைக் காட்டு</button>
        )}
      </div>
      {answer && (
        <div className="guided-answer" role="status">
          <p lang="fr"><strong>{item.answer}</strong> <SpeakButton text={item.answer} /></p>
          <TamilText text={item.explanation} />
        </div>
      )}
    </li>
  );
}

// Construction de phrases : renvoi vers la série de l'atelier qui fait pratiquer la leçon.
export function SentenceBuilding({ lesson, level }) {
  if (!lesson.sentenceBuilding) return null;
  const { serie, ta } = lesson.sentenceBuilding;
  return (
    <section className="lesson-block lesson-sentence-building">
      <h3>🧱 வாக்கியம் அமைத்தல்</h3>
      <p>{ta}</p>
      <Link to={`/cours/${level}/phrases/${serie}`} className="secondary-button">
        வாக்கியப் பயிற்சி · <span lang="fr">série {serie}</span> →
      </Link>
    </section>
  );
}

// Mise en situation : un court dialogue de la vie réelle, traduction à la demande.
export function Situation({ lesson }) {
  const [showTa, setShowTa] = useState(false);
  if (!lesson.situation) return null;
  const { ta, lines, task } = lesson.situation;
  return (
    <section className="lesson-block lesson-situation">
      <h3>🎭 நடைமுறைச் சூழல்</h3>
      <TamilText text={ta} />
      <button type="button" className="secondary-button" aria-pressed={showTa} onClick={() => setShowTa((v) => !v)}>
        {showTa ? '🙈 தமிழ் மொழிபெயர்ப்பை மறை' : '👀 தமிழ் மொழிபெயர்ப்பைக் காட்டு'}
      </button>
      <ul className="situation-lines">
        {lines.map((line) => (
          <li key={line.fr}>
            {line.who && <strong className="situation-who">{line.who} : </strong>}
            <SpeakButton text={line.fr} /> <SpeakableText text={line.fr} />
            {showTa && <span className="situation-ta">{line.ta}</span>}
          </li>
        ))}
      </ul>
      {task && (
        <p className="situation-task">✍️ <span lang="fr">{task.fr}</span><br /><span className="hint">{task.ta}</span></p>
      )}
    </section>
  );
}

// Évaluation des acquis : 5 questions au format du quiz, puis les explications.
export function Checkpoint({ lesson }) {
  const [result, setResult] = useState(null);
  if (!lesson.checkpoint?.length) return null;
  return (
    <section className="lesson-block lesson-checkpoint">
      <h3>🏁 கற்றதைச் சோதித்தல் ({lesson.checkpoint.length} கேள்விகள்)</h3>
      <Quiz questions={lesson.checkpoint} onFinish={(score, total) => setResult({ score, total })} />
      {result && (
        <div className="checkpoint-result" role="status">
          <p>மதிப்பெண்: {result.score} / {result.total}{result.score === result.total ? ' 🎉' : ''}</p>
          <ol>
            {lesson.checkpoint.map((q) => (
              <li key={q.fr}><span lang="fr">{q.options[q.answer]}</span> — {q.explanation}</li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}

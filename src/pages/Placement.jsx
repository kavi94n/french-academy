import { useState } from 'react';
import { Link } from 'react-router-dom';
import SpeakButton from '../components/SpeakButton';
import { ExerciseFeedback, ExerciseProgress } from '../components/practice/ExerciseFeedback';
import { levels } from '../data/levels';
import { PASS_MARK, PLACEMENT_LEVELS } from '../data/placement';
import { correctOption, placementStep, questionsFor } from '../lib/placement';

const DONT_KNOW = 'dont-know';

// Test de positionnement : 6 questions par niveau, on monte tant que le niveau est réussi.
// Aucun enregistrement, aucun compte nécessaire. Ce n'est pas un examen officiel.
function Placement() {
  const [started, setStarted] = useState(false);
  const [scores, setScores] = useState({});
  const step = placementStep(scores);

  const restart = () => {
    setScores({});
    setStarted(false);
  };

  return (
    <section className="section placement-page">
      <div className="section-heading">
        <span>நிலைத் தேர்வு</span>
        <h2>🎯 உங்கள் பிரெஞ்சு நிலையைக் கண்டறியுங்கள்</h2>
        <p>ஒவ்வொரு நிலைக்கும் 6 கேள்விகள். சரியாகச் செய்தால் அடுத்த நிலைக்குச் செல்வீர்கள். சுமார் 5–15 நிமிடம்.</p>
      </div>

      {!started ? (
        <div className="lesson-block placement-intro">
          <ul className="placement-rules">
            <li>✍️ ஒவ்வொரு கேள்விக்கும் ஒரு விடையைத் தொடுங்கள்.</li>
            <li>🤷 தெரியவில்லை என்றால் «தெரியவில்லை» என்பதைத் தொடுங்கள் — ஊகிக்க வேண்டாம், அப்போதுதான் முடிவு சரியாக இருக்கும்.</li>
            <li>✅ ஒரு நிலையில் 6-இல் {PASS_MARK} சரியானால், அடுத்த நிலைக்குச் செல்வீர்கள்.</li>
            <li>🔒 பதிவு தேவையில்லை; உங்கள் விடைகள் சேமிக்கப்படுவதில்லை.</li>
          </ul>
          <button type="button" className="primary-button cta-button next-button" onClick={() => setStarted(true)}>
            தொடங்கு →
          </button>
        </div>
      ) : step.done ? (
        <PlacementResult step={step} scores={scores} onRestart={restart} />
      ) : (
        <LevelBlock
          key={step.next}
          level={step.next}
          onDone={(score) => setScores((current) => ({ ...current, [step.next]: score }))}
        />
      )}

      <p className="hint small placement-note">
        ℹ️ இது அதிகாரப்பூர்வ DELF தேர்வு அல்ல; தொடங்க வேண்டிய நிலையைப் பரிந்துரைக்கும் சிறு வழிகாட்டல் மட்டுமே.
      </p>
    </section>
  );
}

function LevelBlock({ level, onDone }) {
  const [questions] = useState(() => questionsFor(level));
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null);
  const [score, setScore] = useState(0);
  const question = questions[index];
  const answer = correctOption(question);
  const isCorrect = choice === answer;

  function pick(option) {
    if (choice) return;
    setChoice(option);
    if (option === answer) setScore((s) => s + 1);
  }

  function next() {
    if (index + 1 >= questions.length) {
      onDone(score);
      return;
    }
    setIndex((i) => i + 1);
    setChoice(null);
  }

  return (
    <div className="lesson-block placement-block" aria-labelledby="placement-level">
      <h3 id="placement-level">நிலை <span className="level-badge">{level}</span></h3>
      <ExerciseProgress value={index} total={questions.length}>
        {question.text ? 'படித்துவிட்டு விடையைத் தேர்ந்தெடுங்கள்:' : 'காலியிடத்துக்குச் சரியான சொல்லைத் தேர்ந்தெடுங்கள்:'}
      </ExerciseProgress>

      {question.text ? (
        <>
          <blockquote className="placement-text" lang="fr">
            {question.text} <SpeakButton text={question.text} />
          </blockquote>
          <p className="placement-ask">{question.ta}</p>
        </>
      ) : (
        <p className="placement-sentence" lang="fr"><strong>{question.fr}</strong></p>
      )}

      <div className="placement-options" role="group" aria-label="விடைகள்">
        {question.shuffled.map((option) => {
          const state = choice ? (option === answer ? 'right' : option === choice ? 'wrong' : '') : '';
          return (
            <button key={option} type="button" lang="fr" className={`answer-button placement-option ${state}`}
              aria-pressed={choice === option} disabled={Boolean(choice)} onClick={() => pick(option)}>
              {option}
            </button>
          );
        })}
        <button type="button" className={`answer-button placement-option dont-know ${choice === DONT_KNOW ? 'wrong' : ''}`}
          aria-pressed={choice === DONT_KNOW} disabled={Boolean(choice)} onClick={() => pick(DONT_KNOW)}>
          🤷 தெரியவில்லை
        </button>
      </div>

      {choice && (
        <>
          <ExerciseFeedback outcome={isCorrect ? 'correct' : 'wrong'}>
            {isCorrect ? '✓ சரி! ' : <>✗ சரியான விடை: <strong lang="fr">{answer}</strong>. </>}
            {question.explain}
          </ExerciseFeedback>
          <button type="button" className="primary-button cta-button next-button" onClick={next}>
            {index + 1 >= questions.length ? 'முடிவைப் பார் →' : 'அடுத்தது →'}
          </button>
        </>
      )}
    </div>
  );
}

function PlacementResult({ step, scores, onRestart }) {
  const info = levels.find((item) => item.level === step.level);
  return (
    <div className="lesson-block placement-result" role="status">
      <p className="practice-done-score">
        பரிந்துரைக்கப்படும் தொடக்க நிலை: <span className="level-badge">{step.level}</span> {info?.title}
      </p>
      <p>
        {step.passedAll
          ? 'அருமை! எல்லா நிலைகளிலும் நன்றாகச் செய்தீர்கள். B2 பாடங்களையும் DELF B2 பயிற்சியையும் தொடருங்கள்.'
          : step.level === 'A1'
            ? 'அடிப்படையிலிருந்து தொடங்குவது சிறந்தது. A1 பாடங்கள் படிப்படியாக, தமிழ் விளக்கத்துடன் உள்ளன.'
            : `முந்தைய நிலைகளை நன்றாக அறிவீர்கள். ${step.level} பாடங்களிலிருந்து தொடங்குங்கள்; தேவைப்பட்டால் முந்தைய பாடங்களைப் பார்க்கலாம்.`}
      </p>
      <ul className="placement-scores" aria-label="நிலைவாரியான மதிப்பெண்கள்">
        {PLACEMENT_LEVELS.filter((level) => scores[level] !== undefined).map((level) => (
          <li key={level}>
            <span className="level-badge">{level}</span> {scores[level]} / 6 {scores[level] >= PASS_MARK ? '✅' : '🔸'}
          </li>
        ))}
      </ul>
      <div className="practice-done-actions">
        <Link to={`/cours/${step.level}`} className="primary-button cta-button">{step.level} பாடங்களைத் திறக்கவும் →</Link>
        <button type="button" className="secondary-button" onClick={onRestart}>
          <span aria-hidden="true">🔁 </span>மீண்டும் செய்
        </button>
      </div>
    </div>
  );
}

export default Placement;

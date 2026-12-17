import { useState } from 'react';
import { Link } from 'react-router-dom';
import SpeakButton from './SpeakButton';
import { levels } from '../data/levels';
import { LEVEL_QUESTIONS, recommendLevel } from '../lib/level-finder';

// « Je ne connais pas mon niveau » : 3 questions, une seule touche par réponse, puis un niveau conseillé.
function LevelFinder() {
  const [open, setOpen] = useState(false);
  const [answers, setAnswers] = useState([]);
  const result = recommendLevel(answers);
  const question = LEVEL_QUESTIONS[answers.length];

  if (!open) {
    return (
      <div className="level-finder level-finder-closed">
        <button type="button" className="secondary-button level-finder-open" onClick={() => setOpen(true)}>
          🤔 என் நிலை தெரியவில்லை — உதவுங்கள்
        </button>
        <Link to="/test-niveau" className="secondary-button level-finder-open">🎯 சிறு நிலைத் தேர்வு (5–15 நிமிடம்)</Link>
      </div>
    );
  }

  const restart = () => setAnswers([]);
  const info = result && levels.find((item) => item.level === result);

  return (
    <section className="level-finder lesson-block" aria-labelledby="level-finder-title">
      <h3 id="level-finder-title">🧭 உங்களுக்கு ஏற்ற நிலை எது?</h3>
      <div aria-live="polite">
        {!result ? (
          <div className="level-finder-question">
            <p className="exercise-count">கேள்வி {answers.length + 1} / {LEVEL_QUESTIONS.length}</p>
            <p className="level-finder-ask">{question.ta}</p>
            <blockquote className="level-finder-example">
              <p lang="fr"><strong>{question.example}</strong> <SpeakButton text={question.example} /></p>
              <p className="hint">{question.exampleTa}</p>
            </blockquote>
            <div className="level-finder-answers">
              <button type="button" className="answer-button answer-yes" onClick={() => setAnswers([...answers, true])}>
                ✓ ஆம், முடியும்
              </button>
              <button type="button" className="answer-button answer-no" onClick={() => setAnswers([...answers, false])}>
                ✗ இல்லை / தெரியவில்லை
              </button>
            </div>
          </div>
        ) : (
          <div className="level-finder-result">
            <p className="practice-done-score">
              பரிந்துரைக்கப்படும் நிலை: <span className="level-badge">{result}</span> {info?.title}
            </p>
            <p>{info?.description}</p>
            <div className="practice-done-actions">
              <Link to={`/cours/${result}`} className="primary-button cta-button">
                {result} பாடங்களைத் திறக்கவும் →
              </Link>
              <button type="button" className="secondary-button" onClick={restart}>
                <span aria-hidden="true">🔁 </span>மீண்டும் பதில் சொல்ல
              </button>
              <Link to="/test-niveau" className="secondary-button">🎯 உறுதிசெய்ய: சிறு நிலைத் தேர்வு</Link>
            </div>
          </div>
        )}
      </div>
      <p className="hint small level-finder-note">
        ℹ️ இது தேர்வு அல்ல — நிலையைத் தேர்ந்தெடுக்க ஒரு சிறு வழிகாட்டல் மட்டுமே. சந்தேகம் இருந்தால் A1-இலிருந்து தொடங்குங்கள்;
        தெரிந்த பாடங்களை விரைவாகக் கடந்து செல்லலாம்.
      </p>
    </section>
  );
}

export default LevelFinder;

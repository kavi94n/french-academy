import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SpeakButton from '../components/SpeakButton';
import { ExerciseFeedback, ExerciseProgress } from '../components/practice/ExerciseFeedback';
import { useReviewItems } from '../hooks/useReviewItems';
import { checkAnswer } from '../lib/exercises';
import { outcomeOf } from '../lib/exercise-outcome';
import { dueItems, nextDueDate, recordReviewResult, reviewErrorMessage } from '../lib/review';

const ACCENTS = ['é', 'è', 'ê', 'à', 'â', 'ç', 'ô', 'î', 'û', 'ù'];
const FEEDBACK = {
  correct: '✓ சரி! அடுத்த மீள்பார்வை பின்னர் வரும்.',
  accents: '≈ கிட்டத்தட்ட சரி — உச்சரிப்புக் குறிகளைக் கவனியுங்கள்:',
  wrong: '✗ சரியான விடை:'
};

const formatDate = (date) => date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });

// Révision du jour : les éléments du carnet arrivés à échéance, un par un. Le tamoul est affiché,
// l'élève écrit le français ; le serveur décide de la prochaine date (1, 3, 7, 14 ou 30 jours).
function Review() {
  const { items, error, loading, reload } = useReviewItems();
  const [session, setSession] = useState(null); // éléments figés au début de la séance

  if (loading && !session) return <p className="page-loading">ஏற்றுகிறது...</p>;
  if (error && !session) {
    return (
      <section className="section review-page">
        <p className="hint error" role="alert">{reviewErrorMessage({ message: error })}</p>
        <button type="button" className="secondary-button" onClick={reload}>🔁 மீண்டும் முயல</button>
      </section>
    );
  }

  const due = dueItems(items);
  if (session) {
    return <ReviewSession items={session} onDone={() => { setSession(null); reload(); }} />;
  }

  return (
    <section className="section review-page">
      <div className="section-heading">
        <span>மீள்பார்வை</span>
        <h2>🔁 இன்றைய மீள்பார்வை</h2>
        <p>நீங்கள் தவறு செய்த சொற்களும் வாக்கியங்களும், மறக்கும் முன் சரியான நேரத்தில் திரும்ப வரும்.</p>
      </div>
      {due.length > 0 ? (
        <div className="review-start lesson-block">
          <p className="practice-done-score">இன்று மீள்பார்க்க: <strong>{due.length}</strong></p>
          <p className="hint">சுமார் {Math.max(1, Math.round(due.length / 3))} நிமிடம்.</p>
          <button type="button" className="primary-button cta-button next-button" onClick={() => setSession(due)}>
            ▶ தொடங்குங்கள்
          </button>
        </div>
      ) : (
        <div className="review-start lesson-block">
          <p className="practice-done-score">🎉 இன்று மீள்பார்வை இல்லை!</p>
          {items.length === 0 ? (
            <p>பயிற்சிகளில் தவறு செய்தால், அந்தச் சொற்கள் இங்கே தானாக வரும். ஒரு பாடத்துடன் தொடங்குங்கள்.</p>
          ) : (
            <p>அடுத்த மீள்பார்வை: <strong>{formatDate(nextDueDate(items))}</strong></p>
          )}
          <Link to="/cours" className="primary-button cta-button">📚 பாடங்களுக்குச் செல்ல</Link>
        </div>
      )}
      <p className="help-link-line"><Link to="/carnet">📕 என் தவறுகள் அனைத்தையும் பார்க்க ({items.length}) →</Link></p>
    </section>
  );
}

function ReviewSession({ items, onDone }) {
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState('');
  const [result, setResult] = useState(null);
  const [score, setScore] = useState(0);
  const [saveError, setSaveError] = useState('');
  const inputRef = useRef(null);

  if (index >= items.length) {
    return (
      <section className="section review-page">
        <div className="practice-done" role="status">
          <p className="practice-done-score">🎉 மீள்பார்வை முடிந்தது: {score} / {items.length}</p>
          <p className="practice-done-message">
            {score === items.length ? 'அருமை! எல்லாம் நினைவில் உள்ளது.' : 'தவறியவை சில நிமிடங்களில் மீண்டும் வரும் — அது இயல்பானது.'}
          </p>
          <div className="practice-done-actions">
            <button type="button" className="primary-button cta-button" onClick={onDone}>✓ முடிந்தது</button>
            <Link to="/carnet" className="secondary-button">📕 என் தவறுகள்</Link>
          </div>
        </div>
      </section>
    );
  }

  const item = items[index];

  async function submit(event) {
    event.preventDefault();
    if (result) {
      setIndex((i) => i + 1);
      setValue('');
      setResult(null);
      setSaveError('');
      return;
    }
    const outcome = checkAnswer(value, item.fr);
    setResult(outcome);
    if (outcome !== 'wrong') setScore((s) => s + 1);
    const { error } = await recordReviewResult(item.item_key, outcome !== 'wrong');
    if (error) setSaveError(reviewErrorMessage(error));
  }

  function insert(char) {
    const input = inputRef.current;
    const start = input?.selectionStart ?? value.length;
    const end = input?.selectionEnd ?? value.length;
    setValue(value.slice(0, start) + char + value.slice(end));
    requestAnimationFrame(() => {
      input?.focus();
      input?.setSelectionRange(start + 1, start + 1);
    });
  }

  return (
    <section className="section review-page">
      <form className="typing review-card lesson-block" onSubmit={submit}>
        <ExerciseProgress value={index} total={items.length}>பிரெஞ்சில் எழுதுங்கள்:</ExerciseProgress>
        {item.ta ? (
          <p className="typing-prompt">{item.ta}</p>
        ) : (
          <p className="typing-prompt">🔊 கேட்டு எழுதுங்கள் <SpeakButton text={item.fr} withText /></p>
        )}
        <p className="hint small">பாடம் {item.source} · {item.kind === 'word' ? 'சொல்' : 'வாக்கியம்'}</p>
        <input ref={inputRef} className="auth-input" lang="fr" autoComplete="off" autoCapitalize="off" spellCheck={false}
          aria-label="பிரெஞ்சில் உங்கள் விடை" value={value} readOnly={Boolean(result)}
          onChange={(event) => setValue(event.target.value)} />
        {!result && (
          <div className="accent-keys" role="group" aria-label="உச்சரிப்புக் குறிகள்">
            {ACCENTS.map((char) => (
              <button key={char} type="button" className="accent-key" onClick={() => insert(char)}>{char}</button>
            ))}
          </div>
        )}
        {result && (
          <ExerciseFeedback outcome={outcomeOf(result)}>
            <p>{FEEDBACK[result]} {result !== 'correct' && <strong lang="fr">{item.fr}</strong>} <SpeakButton text={item.fr} /></p>
            {item.last_wrong && <p className="correction-detail">முன்பு நீங்கள் எழுதியது: <s lang="fr">{item.last_wrong}</s></p>}
          </ExerciseFeedback>
        )}
        {saveError && <p className="hint error" role="alert">{saveError}</p>}
        <button type="submit" className={`primary-button ${result ? 'cta-button next-button' : ''}`} disabled={!result && !value.trim()}>
          {result ? 'அடுத்தது →' : 'சரிபார்'}
        </button>
      </form>
    </section>
  );
}

export default Review;

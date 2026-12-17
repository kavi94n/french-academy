import { Suspense, use, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import LevelLock from '../components/LevelLock';
import PhraseQuestion from '../components/phrases/PhraseQuestion';
import { ExerciseProgress } from '../components/practice/ExerciseFeedback';
import SaveStatus from '../components/skills/SaveStatus';
import { loadPhraseSeries } from '../data/phrase-loader';
import { FOCUS, PHRASE_LEVELS, PHRASE_PASS, seriesRef } from '../data/phrase-catalog';
import { useAuth } from '../hooks/useAuth';
import { useLevelAccess } from '../hooks/useLevelAccess';
import { saveAssessmentResult } from '../lib/assessments';
import { isBetaMode } from '../lib/beta';
import { saveGuestAssessment } from '../lib/guest-progress';
import { focusScores } from '../lib/phrases';
import NotFound from './NotFound';

function SeriesContent({ niveau, serie }) {
  const all = use(loadPhraseSeries(niveau));
  const { user } = useAuth();
  const [results, setResults] = useState([]);
  const [round, setRound] = useState(0);
  const [saveState, setSaveState] = useState('');

  if (!all) return <p className="hint error" role="alert">பயிற்சியை ஏற்ற முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயலுங்கள்.</p>;
  const index = all.findIndex((item) => item.id === Number(serie));
  if (index === -1) return <NotFound />;
  const series = all[index];
  const next = all[index + 1];
  const { questions } = series;
  const finished = results.length >= questions.length;
  const score = results.filter((result) => result !== 'wrong').length;

  async function answered(result) {
    const done = [...results, result];
    setResults(done);
    if (done.length < questions.length) return;
    const attempt = {
      kind: 'phrase_series',
      level: niveau,
      ref: seriesRef(niveau, series.id),
      score: done.filter((item) => item !== 'wrong').length,
      total: questions.length,
      skillScores: focusScores(questions, done)
    };
    if (!user) {
      setSaveState(isBetaMode() ? (saveGuestAssessment(attempt).error ? 'error' : 'saved-device') : 'login');
      return;
    }
    setSaveState('saving');
    const { error, limitReached } = await saveAssessmentResult(attempt);
    if (limitReached) setSaveState('limit');
    else setSaveState(error ? 'error' : 'saved');
  }

  function restart() {
    setResults([]);
    setSaveState('');
    setRound((value) => value + 1);
  }

  if (finished) {
    const scores = focusScores(questions, results);
    return (
      <div className="practice-done phrase-done" role="status">
        <h2>🎉 மதிப்பெண்: {score} / {questions.length}</h2>
        <SaveStatus result={{ score, total: questions.length }} pass={PHRASE_PASS} saveState={saveState} />
        <ul className="phrase-focus-scores">
          {Object.entries(scores).map(([key, part]) => (
            <li key={key} className={part.score === part.total ? 'success' : 'error'}>
              {FOCUS[key].ta} <span lang="fr" className="hint">({FOCUS[key].fr})</span>: {part.score} / {part.total}
            </li>
          ))}
        </ul>
        <div className="practice-done-actions">
          <button type="button" className="secondary-button" onClick={restart}><span aria-hidden="true">🔁 </span>மீண்டும் செய்</button>
          {next ? (
            <Link to={`/cours/${niveau}/phrases/${next.id}`} className="primary-button cta-button">அடுத்த தொடர் →</Link>
          ) : (
            <Link to={`/cours/${niveau}/phrases`} className="primary-button cta-button">எல்லாத் தொடர்களும் →</Link>
          )}
        </div>
      </div>
    );
  }

  return (
    <>
      <h1><span lang="fr">{series.final ? '🏁 ' : `${series.id}. `}{series.title.fr}</span></h1>
      <p className="hint">({series.title.ta})</p>
      {series.final && <p>இங்கே தேர்வுகள் இல்லை: ஒவ்வொரு வாக்கியத்தையும் நீங்களே எழுத வேண்டும். AI ஆசிரியர் உங்கள் வாக்கியத்தைச் சரிபார்ப்பார் (பல சரியான வடிவங்கள் ஏற்கப்படும்).</p>}
      <ExerciseProgress value={results.length} total={questions.length} />
      <PhraseQuestion key={`${round}-${results.length}`} question={questions[results.length]} level={niveau} onNext={answered} />
    </>
  );
}

function PhraseSeries() {
  const { niveau, serie } = useParams();
  const access = useLevelAccess(niveau);
  if (!PHRASE_LEVELS.includes(niveau)) return <NotFound />;
  if (access === 'loading') return <p className="page-loading">ஏற்றுகிறது...</p>;
  if (access === 'locked') return <LevelLock level={niveau} />;
  return (
    <section className="section phrase-series">
      <Link to={`/cours/${niveau}/phrases`} className="back-link">← {niveau} · வாக்கியம் அமைத்தல்</Link>
      <Suspense fallback={<p className="page-loading">ஏற்றுகிறது...</p>}>
        <SeriesContent key={`${niveau}-${serie}`} niveau={niveau} serie={serie} />
      </Suspense>
    </section>
  );
}

export default PhraseSeries;

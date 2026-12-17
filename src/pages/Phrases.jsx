import { Suspense, use } from 'react';
import { Link, useParams } from 'react-router-dom';
import LevelLock from '../components/LevelLock';
import { loadPhraseSeries } from '../data/phrase-loader';
import { FOCUS, PHRASE_LEVELS } from '../data/phrase-catalog';
import { useAssessments } from '../hooks/useAssessments';
import { useAuth } from '../hooks/useAuth';
import { useLevelAccess } from '../hooks/useLevelAccess';
import { isBetaMode } from '../lib/beta';
import { phraseSummary } from '../lib/phrases';
import NotFound from './NotFound';

const skillName = (key) => `${FOCUS[key].ta} (${FOCUS[key].fr})`;

// Suivi du niveau : séries terminées, questions réussies / ratées, points de grammaire.
function PhraseProgress({ summary }) {
  return (
    <section className="lesson-block phrase-progress" aria-labelledby="phrase-progress-title">
      <h2 id="phrase-progress-title">📊 என் முன்னேற்றம்</h2>
      <ul className="phrase-stats">
        <li><strong>{summary.completed} / {summary.series.length}</strong> தொடர்கள் முடிந்தன</li>
        <li><strong>{summary.passed}</strong> தொடர்களில் தேர்ச்சி (70%+)</li>
        <li><strong>{summary.right}</strong> சரியான விடைகள் · <strong>{summary.wrong}</strong> தவறுகள்</li>
        <li><strong>{summary.percent}%</strong> வெற்றி</li>
      </ul>
      {summary.mastered.length > 0 && (
        <p>✅ நன்கு கற்றவை: {summary.mastered.map((skill) => skillName(skill.key)).join(', ')}</p>
      )}
      {summary.toImprove.length > 0 && (
        <p>🔁 மீண்டும் பயிற்சி செய்ய வேண்டியவை: {summary.toImprove.map((skill) => `${skillName(skill.key)} ${skill.percent}%`).join(', ')}</p>
      )}
      {summary.completed === 0 && <p className="hint">முதல் தொடரைத் தொடங்குங்கள்: உங்கள் முன்னேற்றம் இங்கே தெரியும்.</p>}
    </section>
  );
}

function PhraseList({ niveau }) {
  const series = use(loadPhraseSeries(niveau));
  const { user } = useAuth();
  const { results } = useAssessments();
  if (!series) {
    return <p className="hint error" role="alert">பயிற்சிகளை ஏற்ற முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயலுங்கள்.</p>;
  }
  if (series.length === 0) return <p className="hint">விரைவில்…</p>;
  const summary = phraseSummary(results, niveau, series.length);
  const tracked = Boolean(user) || isBetaMode();
  return (
    <>
      {tracked ? <PhraseProgress summary={summary} /> : (
        <p className="hint"><Link to="/connexion">உள்நுழைந்து</Link> உங்கள் முன்னேற்றத்தைச் சேமியுங்கள்.</p>
      )}
      <ol className="stage-lessons phrase-series-list">
        {series.map((item, index) => {
          const status = summary.series[index];
          return (
            <li key={item.id} className={status?.passed ? 'done' : ''}>
              <Link to={`/cours/${niveau}/phrases/${item.id}`}>
                <span className="phrase-series-number">{item.final ? '🏁' : item.id}</span>
                <span>
                  <span lang="fr">{item.title.fr}</span> <span className="hint">({item.title.ta})</span>
                  {status?.best && <span className="hint"> · {status.best.score}/{status.best.total}{status.passed ? ' ✓' : ''}</span>}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );
}

// Page « construire des phrases » d'un niveau : 10 séries de 10 questions et le suivi de l'élève.
function Phrases() {
  const { niveau } = useParams();
  const access = useLevelAccess(niveau);
  if (!PHRASE_LEVELS.includes(niveau)) return <NotFound />;
  if (access === 'loading') return <p className="page-loading">ஏற்றுகிறது...</p>;
  if (access === 'locked') return <LevelLock level={niveau} />;
  return (
    <section className="section phrases-page">
      <Link to={`/cours/${niveau}`} className="back-link">← {niveau}</Link>
      <h1>{niveau} · வாக்கியம் அமைத்தல் <span lang="fr" className="hint">(Construire des phrases)</span></h1>
      <p>
        சொற்களை அடுக்கி, சரியான சுட்டுச்சொல், முன்னிடைச்சொல், இணைப்புச்சொல், வினை வடிவத்தைத் தேர்ந்தெடுத்து, பிரெஞ்சு
        வாக்கியங்களை நீங்களே அமையுங்கள். ஒவ்வொரு தொடரிலும் 10 கேள்விகள்; ஒவ்வொரு விடைக்கும் விதி தமிழில் விளக்கப்படும்.
      </p>
      <p className="draft-notice hint" role="note">
        ✏️ வரைவு: இந்தப் பயிற்சிகள் தமிழ் பேசும் பிரெஞ்சு ஆசிரியரின் சரிபார்ப்புக்குக் காத்திருக்கின்றன.
      </p>
      <Suspense fallback={<p className="page-loading">ஏற்றுகிறது...</p>}>
        <PhraseList niveau={niveau} />
      </Suspense>
    </section>
  );
}

export default Phrases;

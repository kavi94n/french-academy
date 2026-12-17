import { Suspense, use, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import LevelLock from '../components/LevelLock';
import { VocabSession, VocabWordCard } from '../components/vocab/VocabParts';
import { loadVocab } from '../data/vocab-loader';
import { useAuth } from '../hooks/useAuth';
import { useLevelAccess } from '../hooks/useLevelAccess';
import { useVocabProgress } from '../hooks/useVocabProgress';
import { saveAssessmentResult } from '../lib/assessments';
import { isBetaMode } from '../lib/beta';
import { saveGuestAssessment } from '../lib/guest-progress';
import { buildSession, VOCAB_LEVELS } from '../lib/vocab';
import { classifyWords, sessionWords, wordStatus } from '../lib/vocab-progress';
import NotFound from './NotFound';

const REVIEW = 'revision';

function CategoryContent({ niveau, categorie }) {
  const categories = use(loadVocab(niveau));
  const { user } = useAuth();
  const { rows, tracked, record } = useVocabProgress(niveau);
  const [session, setSession] = useState(null); // { round, questions } de la séance en cours
  const [saveState, setSaveState] = useState('');

  if (!categories) return <p className="hint error" role="alert">சொற்களை ஏற்ற முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயலுங்கள்.</p>;
  const all = categories.flatMap((category) => category.words);
  const review = categorie === REVIEW;
  const category = review ? null : categories.find((item) => item.id === categorie);
  if (!review && !category) return <NotFound />;
  const words = review ? classifyWords(all, rows).due : category.words;
  const byKey = new Map(rows.map((row) => [row.word_key, row]));

  function start() {
    const chosen = review ? words.slice(0, 10) : sessionWords(words, rows, 10);
    setSaveState('');
    setSession((old) => ({ round: (old?.round ?? 0) + 1, questions: buildSession(chosen, all) }));
  }

  async function finish(score, total) {
    const attempt = { kind: 'vocab_session', level: niveau, ref: `voc-${niveau.toLowerCase()}-${review ? REVIEW : category.id}`, score, total };
    if (!user) {
      setSaveState(isBetaMode() ? (saveGuestAssessment(attempt).error ? 'error' : 'saved-device') : 'login');
      return;
    }
    setSaveState('saving');
    const { error, limitReached } = await saveAssessmentResult(attempt);
    if (limitReached) setSaveState('limit');
    else setSaveState(error ? 'error' : 'saved');
  }

  const title = review ? { fr: 'Révision', ta: 'மீள்பார்வை', icon: '🔁' } : category;

  if (session) {
    return (
      <>
        <h1>{title.icon} <span lang="fr">{title.fr}</span> <span className="hint">({title.ta})</span></h1>
        <VocabSession key={session.round} questions={session.questions} record={record} onFinish={finish} saveState={saveState} onRestart={start}>
          <button type="button" className="primary-button cta-button" onClick={() => setSession(null)}>சொற்களின் பட்டியல் →</button>
        </VocabSession>
      </>
    );
  }

  return (
    <>
      <h1>{title.icon} <span lang="fr">{title.fr}</span> <span className="hint">({title.ta})</span></h1>
      {words.length === 0 ? (
        <p className="hint">🎉 இப்போது மீள்பார்வை செய்ய வேண்டிய சொல் எதுவும் இல்லை.</p>
      ) : (
        <>
          <p>{words.length} சொற்கள். பட்டியலைப் படித்து, கேட்டு, பிறகு பயிற்சி செய்யுங்கள் (ஒரு சுற்றில் 10 சொற்கள்).</p>
          <button type="button" className="primary-button cta-button" onClick={start}>✍️ பயிற்சியைத் தொடங்கு</button>
          {!tracked && <p className="hint"><Link to="/connexion">உள்நுழைந்தால்</Link> உங்கள் மீள்பார்வை சேமிக்கப்படும்.</p>}
          <ul className="lexique-grid vocab-grid">
            {words.map((word) => (
              <VocabWordCard key={word.key} word={word} level={niveau} status={tracked ? wordStatus(byKey.get(word.key)) : null} />
            ))}
          </ul>
        </>
      )}
    </>
  );
}

function VocabCategory() {
  const { niveau, categorie } = useParams();
  const access = useLevelAccess(niveau);
  if (!VOCAB_LEVELS.includes(niveau)) return <NotFound />;
  if (access === 'loading') return <p className="page-loading">ஏற்றுகிறது...</p>;
  if (access === 'locked') return <LevelLock level={niveau} />;
  return (
    <section className="section vocab-page">
      <Link to={`/cours/${niveau}/vocabulaire`} className="back-link">← {niveau} · சொல்வளம்</Link>
      <Suspense fallback={<p className="page-loading">ஏற்றுகிறது...</p>}>
        <CategoryContent key={`${niveau}-${categorie}`} niveau={niveau} categorie={categorie} />
      </Suspense>
    </section>
  );
}

export default VocabCategory;

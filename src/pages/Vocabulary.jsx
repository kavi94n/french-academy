import { Suspense, use } from 'react';
import { Link, useParams } from 'react-router-dom';
import LevelLock from '../components/LevelLock';
import { loadVocab } from '../data/vocab-loader';
import { useAssessments } from '../hooks/useAssessments';
import { useLevelAccess } from '../hooks/useLevelAccess';
import { useVocabProgress } from '../hooks/useVocabProgress';
import { VOCAB_LEVELS } from '../lib/vocab';
import { classifyWords, WORD_STATUS } from '../lib/vocab-progress';
import NotFound from './NotFound';

const dateFormat = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

function VocabHome({ niveau }) {
  const categories = use(loadVocab(niveau));
  const { rows, tracked } = useVocabProgress(niveau);
  const { results } = useAssessments();
  if (!categories) {
    return <p className="hint error" role="alert">சொற்களை ஏற்ற முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயலுங்கள்.</p>;
  }
  if (categories.length === 0) return <p className="hint">விரைவில்…</p>;
  const all = categories.flatMap((category) => category.words);
  const groups = classifyWords(all, rows);
  const names = new Map(categories.map((category) => [`voc-${niveau.toLowerCase()}-${category.id}`, category]));
  const history = results.filter((row) => row.kind === 'vocab_session' && row.level === niveau).slice(0, 10);

  return (
    <>
      <p className="hint">{all.length} சொற்கள் · {categories.length} தலைப்புகள்</p>
      {tracked ? (
        <section className="lesson-block vocab-summary" aria-labelledby="vocab-summary-title">
          <h2 id="vocab-summary-title">📊 என் சொற்கள்</h2>
          <ul className="vocab-counts">
            {Object.keys(WORD_STATUS).map((status) => (
              <li key={status} className={`vocab-status ${status}`}>
                <strong>{groups[status].length}</strong> {WORD_STATUS[status].icon} {WORD_STATUS[status].ta}
              </li>
            ))}
          </ul>
          {groups.due.length > 0 ? (
            <Link to={`/cours/${niveau}/vocabulaire/revision`} className="primary-button cta-button">
              🔁 இப்போது மீள்பார்வை செய்யுங்கள் ({groups.due.length} சொற்கள்)
            </Link>
          ) : (
            <p className="hint">இப்போது மீள்பார்வை செய்ய வேண்டிய சொல் எதுவும் இல்லை. புதிய தலைப்பைத் தொடங்குங்கள்!</p>
          )}
        </section>
      ) : (
        <p className="hint"><Link to="/connexion">உள்நுழைந்து</Link> உங்கள் முன்னேற்றத்தையும் மீள்பார்வையையும் சேமியுங்கள்.</p>
      )}

      <ul className="vocab-categories">
        {categories.map((category) => {
          const own = classifyWords(category.words, rows);
          return (
            <li key={category.id}>
              <Link to={`/cours/${niveau}/vocabulaire/${category.id}`} className="vocab-category">
                <span className="vocab-category-icon" aria-hidden="true">{category.icon}</span>
                <span>
                  <strong lang="fr">{category.fr}</strong><br />
                  <span>{category.ta}</span><br />
                  <span className="hint">{category.words.length} சொற்கள்{tracked && ` · ✅ ${own.mastered.length} · 🔁 ${own.due.length}`}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      {tracked && history.length > 0 && (
        <section className="lesson-block" aria-labelledby="vocab-history-title">
          <h2 id="vocab-history-title">🕘 முந்தைய பயிற்சிகள்</h2>
          <ul className="vocab-history">
            {history.map((row) => {
              const category = names.get(row.ref);
              return (
                <li key={`${row.ref}-${row.created_at}`}>
                  {dateFormat.format(new Date(row.created_at))} · <span lang="fr">{category ? category.fr : 'Révision'}</span> · {row.score} / {row.total} {row.passed ? '✓' : ''}
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </>
  );
}

// Banque de vocabulaire d'un niveau : catégories, mots nouveaux / à réviser / maîtrisés, historique.
function Vocabulary() {
  const { niveau } = useParams();
  const access = useLevelAccess(niveau);
  if (!VOCAB_LEVELS.includes(niveau)) return <NotFound />;
  if (access === 'loading') return <p className="page-loading">ஏற்றுகிறது...</p>;
  if (access === 'locked') return <LevelLock level={niveau} />;
  return (
    <section className="section vocab-page">
      <Link to={`/cours/${niveau}`} className="back-link">← {niveau}</Link>
      <h1>🗂️ {niveau} · சொல்வளம் <span lang="fr" className="hint">(Vocabulaire)</span></h1>
      <p>
        ஒவ்வொரு சொல்லுக்கும்: சுட்டுச்சொல், பால், பன்மை, உச்சரிப்பு, தமிழ்ப் பொருள், எடுத்துக்காட்டு வாக்கியம். பயிற்சிகளில்
        தவறிய சொற்கள் தானாக மீண்டும் வரும்; சரியாகச் சொன்ன சொற்கள் 1, 3, 7, 14, 30 நாட்களுக்குப் பிறகு மீள்பார்வைக்கு வரும்.
      </p>
      <p className="draft-notice hint" role="note">
        ✏️ வரைவு: இந்தச் சொற்கள் தமிழ் பேசும் பிரெஞ்சு ஆசிரியரின் சரிபார்ப்புக்குக் காத்திருக்கின்றன.
      </p>
      <Suspense fallback={<p className="page-loading">ஏற்றுகிறது...</p>}>
        <VocabHome niveau={niveau} />
      </Suspense>
    </section>
  );
}

export default Vocabulary;

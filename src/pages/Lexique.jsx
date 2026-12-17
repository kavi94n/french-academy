import { Suspense, use, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import LevelLock from '../components/LevelLock';
import SpeakButton from '../components/SpeakButton';
import { filterWords, loadLexique } from '../data/lexique-loader';
import { useLevelAccess } from '../hooks/useLevelAccess';
import NotFound from './NotFound';

const LEVELS = ['A1', 'A2', 'B1', 'B2'];
const PAGE = 60;

// Une carte du lexique : image, mot français (avec son audio français), sens et explication en
// tamoul (texte seulement), exemple traduit.
function WordCard({ word, theme, level }) {
  return (
    <li className="lexique-card">
      <span className="lexique-img" aria-hidden="true">{word.img ?? theme?.icon ?? '📘'}</span>
      <div className="lexique-body">
        <p className="lexique-fr">
          <strong lang="fr">{word.fr}</strong> <SpeakButton text={word.fr} level={level} />
        </p>
        <p className="lexique-ta">{word.ta}</p>
        {word.note && <p className="hint small">{word.note}</p>}
        {word.ex && (
          <p className="lexique-ex">
            <span lang="fr">« {word.ex.fr} »</span>
            <br />
            <span className="hint small">{word.ex.ta}</span>
          </p>
        )}
      </div>
    </li>
  );
}

function LexiqueContent({ niveau }) {
  const lexique = use(loadLexique(niveau));
  const [query, setQuery] = useState('');
  const [theme, setTheme] = useState('all');
  const [shown, setShown] = useState(PAGE);
  const themes = useMemo(() => new Map((lexique?.themes ?? []).map((item) => [item.id, item])), [lexique]);
  const words = useMemo(() => (lexique ? filterWords(lexique.words, { query, theme }) : []), [lexique, query, theme]);

  if (!lexique) {
    return (
      <p className="hint error" role="alert">
        சொல் களஞ்சியத்தை ஏற்ற முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து <a href={`/cours/${niveau}/mots`}>மீண்டும் முயலுங்கள்</a>.
      </p>
    );
  }

  return (
    <>
      <p>
        {niveau} நிலையின் பாடங்களில் வரும் சொற்கள்: மொத்தம் <strong>{lexique.words.length}</strong> சொற்கள், {lexique.themes.length} தலைப்புகளில்.
        ஒவ்வொரு சொல்லுக்கும் படம், தமிழ்ப் பொருள், தேவையான இடத்தில் விளக்கம், பிரெஞ்சு உச்சரிப்பு.
      </p>
      <div className="lexique-tools">
        <label>
          🔍 தேடுக (பிரெஞ்சு அல்லது தமிழ்)
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setShown(PAGE);
            }}
            placeholder="maison / வீடு"
          />
        </label>
        <label>
          📂 தலைப்பு
          <select
            value={theme}
            onChange={(event) => {
              setTheme(event.target.value);
              setShown(PAGE);
            }}
          >
            <option value="all">எல்லாத் தலைப்புகளும்</option>
            {lexique.themes.map((item) => (
              <option key={item.id} value={item.id}>
                {item.icon} {item.fr} ({item.ta})
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="hint" role="status">{words.length} சொற்கள்</p>
      <ul className="lexique-grid">
        {words.slice(0, shown).map((word) => (
          <WordCard key={`${word.t}-${word.fr}`} word={word} theme={themes.get(word.t)} level={niveau} />
        ))}
      </ul>
      {shown < words.length && (
        <button type="button" className="secondary-button" onClick={() => setShown((n) => n + PAGE)}>
          மேலும் காட்டு ({words.length - shown} மீதம்)
        </button>
      )}
    </>
  );
}

// « சொல் களஞ்சியம் » (lexique) d'un niveau.
function Lexique() {
  const { niveau } = useParams();
  const access = useLevelAccess(niveau);
  if (!LEVELS.includes(niveau)) return <NotFound />;
  if (access === 'loading') return <p className="page-loading">ஏற்றுகிறது...</p>;
  if (access === 'locked') return <LevelLock level={niveau} />;
  return (
    <section className="section lexique-page">
      <Link to={`/cours/${niveau}`} className="back-link">← {niveau}</Link>
      <h1>📚 <span lang="fr">Lexique {niveau}</span> (சொல் களஞ்சியம்)</h1>
      <Suspense fallback={<p className="page-loading">ஏற்றுகிறது...</p>}>
        <LexiqueContent key={niveau} niveau={niveau} />
      </Suspense>
    </section>
  );
}

export default Lexique;

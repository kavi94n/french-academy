import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SpeakButton from '../components/SpeakButton';
import ReportError from '../components/ReportError';
import { ExerciseFeedback, ExerciseProgress } from '../components/practice/ExerciseFeedback';
import { ALL_TENSES, conjugate, getVerb, searchVerbs, TENSE_LEVEL, verbBadges } from '../lib/conjugate';
import { checkAnswer } from '../lib/exercises';
import { outcomeOf } from '../lib/exercise-outcome';

// Explication de chaque temps, en tamoul, avec un exemple.
const TENSE_INFO = {
  present: {
    title: 'நிகழ்காலம் — Présent',
    text: 'இப்போது நடப்பதும் வழக்கமாக நடப்பதும். Je parle tamoul = நான் தமிழ் பேசுகிறேன்.'
  },
  imperative: {
    title: 'கட்டளை — Impératif',
    text: 'கட்டளை, அறிவுரை, அழைப்பு. எழுவாய் (tu, nous, vous) சொல்லப்படுவதில்லை. Parle ! = பேசு!'
  },
  futurProche: {
    title: 'அண்மை எதிர்காலம் — Futur proche',
    text: 'விரைவில் நடக்கப்போவது: aller + வினையின் அடிப்படை வடிவம். தமிழில் «…ப் போகிறேன்» போல: Je vais parler = நான் பேசப் போகிறேன்.'
  },
  passeCompose: {
    title: 'இறந்த காலம் — Passé composé',
    text: 'முடிந்துபோன செயல்: avoir அல்லது être + participe passé. J’ai parlé = நான் பேசினேன். être உடன் வந்தால், பால் மற்றும் எண்ணிக்கைக்கு ஏற்ப (e), (s) சேர்க்கவும்.'
  },
  imparfait: {
    title: 'தொடர் இறந்த காலம் — Imparfait',
    text: 'கடந்த காலத்தில் வழக்கமாக நடந்தது, அல்லது பின்னணி விவரம். nous-இன் நிகழ்கால வடிவத்திலிருந்து -ons நீக்கி -ais, -ais, -ait, -ions, -iez, -aient சேர்க்கவும். Je parlais = நான் பேசிக்கொண்டிருந்தேன் / பேசுவேன்.'
  },
  futurSimple: {
    title: 'எதிர்காலம் — Futur simple',
    text: 'பிறகு நடக்கும் செயல்: பொதுவாக infinitif + -ai, -as, -a, -ons, -ez, -ont (-re வினைகளில் e நீங்கும்: attendre → j’attendrai). Je parlerai = நான் பேசுவேன். சில வினைகளுக்குத் தனி அடிப்படை: être → ser-, avoir → aur-, aller → ir-.'
  },
  conditionnel: {
    title: 'நிபந்தனை — Conditionnel présent',
    text: 'நிபந்தனை, மரியாதையான வேண்டுகோள், விருப்பம்: எதிர்காலத்தின் அடிப்படை + imparfait முடிவுகள். Je voudrais un café = எனக்கு ஒரு காபி வேண்டும் (மரியாதையாக). Si j’avais le temps, je parlerais = நேரம் இருந்தால் பேசுவேன்.'
  },
  subjonctif: {
    title: 'விருப்ப வினை — Subjonctif présent',
    text: 'கட்டாயம், விருப்பம், உணர்வு காட்டும் சொற்களுக்குப் பின் (il faut que, je veux que…): ils-இன் வடிவத்திலிருந்து -ent நீக்கி -e, -es, -e, -ions, -iez, -ent. Il faut que je parle = நான் பேச வேண்டும்.'
  },
  plusQueParfait: {
    title: 'முற்றிய இறந்த காலம் — Plus-que-parfait',
    text: 'கடந்த காலத்தில், வேறொரு செயலுக்கு முன்பே முடிந்தது: avoir / être-இன் imparfait + participe passé. Quand il est arrivé, j’avais mangé = அவன் வந்தபோது நான் ஏற்கனவே சாப்பிட்டிருந்தேன்.'
  }
};
const LEVELS = ['A1', 'A2', 'B1'];
const TENSE_SHORT = {
  present: 'நிகழ்காலம்', imperative: 'கட்டளை', futurProche: 'அண்மை எதிர்காலம்', passeCompose: 'இறந்த காலம்',
  imparfait: 'imparfait', futurSimple: 'futur simple', conditionnel: 'conditionnel', subjonctif: 'subjonctif',
  plusQueParfait: 'plus-que-parfait'
};
const POPULAR = ['être', 'avoir', 'aller', 'faire', 'parler', 'manger', 'finir', 'prendre', 'venir', 'se lever'];
const GROUP_LABEL = { 1: '1ஆம் குழு (-er)', 2: '2ஆம் குழு (-ir)', 3: '3ஆம் குழு' };
const ACCENTS = ['é', 'è', 'ê', 'à', 'â', 'ç', 'ô', 'î', 'û', "'"];

// Conjugueur : chercher un verbe (infinitif, forme conjuguée ou tamoul), voir ses 4 temps A1,
// l'écouter, passer à la forme négative, puis s'entraîner sur ce verbe.
function Conjugation() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const verb = getVerb(params.get('verbe') ?? '');
  const results = searchVerbs(query);

  function open(id) {
    setParams({ verbe: id });
    setQuery('');
  }

  return (
    <section className="section conjugation-page">
      <div className="section-heading">
        <span>வினைச்சொற்கள்</span>
        <h2>🔤 வினை அட்டவணை</h2>
        <p>ஒரு பிரெஞ்சு வினையின் எல்லா வடிவங்களும், தமிழ் விளக்கத்துடன். பிரெஞ்சிலோ (parler, suis) தமிழிலோ (பேசு) தேடுங்கள்.</p>
      </div>

      <div className="conjugation-search lesson-block">
        <label htmlFor="verb-search" className="tool-label">🔎 வினையைத் தேடுங்கள்</label>
        <input id="verb-search" className="auth-input" autoComplete="off" autoCapitalize="off" spellCheck={false}
          placeholder="parler, suis, பேசு…" value={query} onChange={(event) => setQuery(event.target.value)} />
        {query.trim() ? (
          results.length ? (
            <ul className="verb-results" aria-label="தேடல் முடிவுகள்">
              {results.map((item) => (
                <li key={item.id}>
                  <button type="button" className="verb-chip" onClick={() => open(item.id)}>
                    <strong lang="fr">{item.id}</strong> <span>{item.ta}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="hint" role="status">இந்த வினை இன்னும் பட்டியலில் இல்லை. பிரெஞ்சு அடிப்படை வடிவத்தில் தேடுங்கள் (எ.கா. parler).</p>
          )
        ) : (
          <div className="verb-popular" role="group" aria-label="அடிக்கடி பயன்படும் வினைகள்">
            {POPULAR.map((id) => (
              <button key={id} type="button" className="verb-chip" lang="fr" onClick={() => open(id)}>{id}</button>
            ))}
          </div>
        )}
      </div>

      {verb && <VerbView key={verb.id} verb={verb} />}
    </section>
  );
}

function VerbView({ verb }) {
  const [negative, setNegative] = useState(false);
  const [level, setLevel] = useState('A1');
  const [training, setTraining] = useState(null);
  const badges = verbBadges(verb);
  const tenses = ALL_TENSES.filter((tense) => TENSE_LEVEL[tense] === level);

  function chooseLevel(next) {
    setLevel(next);
    setTraining(null);
  }

  function startTraining() {
    const rows = tenses.flatMap((tense) => (conjugate(verb, tense) ?? []).map((row) => ({ ...row, tense })));
    const picked = [...rows].sort(() => Math.random() - 0.5).slice(0, 5);
    setTraining(picked);
  }

  return (
    <article className="verb-view" aria-labelledby="verb-title">
      <header className="verb-header lesson-block">
        <h3 id="verb-title" lang="fr">{verb.id} <SpeakButton text={verb.id} withText /></h3>
        <p className="verb-meaning">= {verb.ta}</p>
        <p className="verb-badges">
          <span className="verb-badge">{GROUP_LABEL[badges.group]}</span>
          {badges.irregular && <span className="verb-badge warn">⚠️ ஒழுங்கற்ற / மாறும் வடிவங்கள்</span>}
          <span className="verb-badge">இறந்த காலம்: {badges.etre ? 'être' : 'avoir'}</span>
        </p>
        {badges.auxNote && (
          <p className="hint small">💡 பொருளுடன் வந்தால் avoir: J’ai monté la valise. (பெட்டியை மேலே கொண்டு சென்றேன்.)</p>
        )}
        <div className="polarity-toggle" role="radiogroup" aria-label="வாக்கிய வகை">
          <button type="button" role="radio" aria-checked={!negative} className={!negative ? 'active' : ''} onClick={() => setNegative(false)}>
            ➕ உடன்பாடு
          </button>
          <button type="button" role="radio" aria-checked={negative} className={negative ? 'active' : ''} onClick={() => setNegative(true)}>
            ➖ எதிர்மறை (ne … pas)
          </button>
        </div>
        <div className="polarity-toggle" role="radiogroup" aria-label="காலங்களின் நிலை">
          {LEVELS.map((item) => (
            <button key={item} type="button" role="radio" aria-checked={level === item} className={level === item ? 'active' : ''}
              onClick={() => chooseLevel(item)}>
              {item} காலங்கள்
            </button>
          ))}
        </div>
      </header>

      <div className="tense-grid">
        {tenses.map((tense) => {
          const rows = conjugate(verb, tense, { negative });
          return (
            <section key={tense} className="tense-card" aria-labelledby={`tense-${tense}`}>
              <h4 id={`tense-${tense}`}>{TENSE_INFO[tense].title} <span className="level-badge">{TENSE_LEVEL[tense]}</span></h4>
              <p className="hint small">{TENSE_INFO[tense].text}</p>
              {rows ? (
                <table className="tense-table">
                  <tbody>
                    {rows.map((row) => (
                      <tr key={row.person}>
                        <th scope="row" lang="fr">{row.subject}</th>
                        <td lang="fr">{row.text}</td>
                        <td className="tense-speak"><SpeakButton text={row.text.replace(/\((e|s)\)/g, '')} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="hint">இந்த வினைக்குக் கட்டளை வடிவம் பொதுவாகப் பயன்படுத்தப்படுவதில்லை.</p>
              )}
            </section>
          );
        })}
      </div>

      <div className="lesson-block verb-training">
        {training ? (
          <Training key={training.map((row) => row.quiz).join('|')} verb={verb} rows={training} onAgain={startTraining} />
        ) : (
          <button type="button" className="primary-button cta-button next-button" onClick={startTraining}>
            🎯 இந்த வினையில் பயிற்சி செய்
          </button>
        )}
      </div>

      <div className="report-error-row">
        <ReportError excerpt={verb.id} />
      </div>
    </article>
  );
}

function Training({ verb, rows, onAgain }) {
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState('');
  const [result, setResult] = useState(null);
  const [score, setScore] = useState(0);

  if (index >= rows.length) {
    return (
      <div className="practice-done" role="status">
        <p className="practice-done-score">🎉 மதிப்பெண்: {score} / {rows.length}</p>
        <div className="practice-done-actions">
          <button type="button" className="secondary-button" onClick={onAgain}><span aria-hidden="true">🔁 </span>புதிய சுற்று</button>
        </div>
      </div>
    );
  }

  const row = rows[index];
  // Sujet à donner : « je », « j' », « que je », « qu'il »… (tout ce qui précède la forme du verbe).
  const subject = row.tense === 'imperative'
    ? row.subject
    : row.quiz.match(/^(?:que |qu')?(?:je |j'|tu |il |nous |vous |ils )/)?.[0].trim() ?? row.quiz.split(' ')[0];

  function submit(event) {
    event.preventDefault();
    if (result) {
      setIndex((i) => i + 1);
      setValue('');
      setResult(null);
      return;
    }
    const outcomes = row.accept.map((expected) => checkAnswer(value, expected));
    const outcome = outcomes.includes('correct') ? 'correct' : outcomes.includes('accents') ? 'accents' : 'wrong';
    setResult(outcome);
    if (outcome !== 'wrong') setScore((s) => s + 1);
  }

  return (
    <form className="typing" onSubmit={submit}>
      <ExerciseProgress value={index} total={rows.length}>முழு வடிவத்தையும் எழுதுங்கள் (எழுவாயுடன்):</ExerciseProgress>
      <p className="typing-prompt">
        <span lang="fr">{verb.id}</span> · {TENSE_SHORT[row.tense]} · <strong lang="fr">{subject}</strong>
      </p>
      <input className="auth-input" lang="fr" autoComplete="off" autoCapitalize="off" spellCheck={false}
        aria-label="பிரெஞ்சில் உங்கள் விடை" value={value} readOnly={Boolean(result)}
        onChange={(event) => setValue(event.target.value)} />
      {!result && (
        <div className="accent-keys" role="group" aria-label="உச்சரிப்புக் குறிகள்">
          {ACCENTS.map((char) => (
            <button key={char} type="button" className="accent-key" onClick={() => setValue((v) => v + char)}>{char}</button>
          ))}
        </div>
      )}
      {result && (
        <ExerciseFeedback outcome={outcomeOf(result)}>
          {result === 'correct' ? '✓ சரி!' : result === 'accents' ? '≈ கிட்டத்தட்ட சரி — உச்சரிப்புக் குறிகளைக் கவனியுங்கள்:' : '✗ சரியான விடை:'}{' '}
          {result !== 'correct' && <strong lang="fr">{row.quiz}</strong>} <SpeakButton text={row.quiz} />
        </ExerciseFeedback>
      )}
      <button type="submit" className={`primary-button ${result ? 'cta-button next-button' : ''}`} disabled={!result && !value.trim()}>
        {result ? 'அடுத்தது →' : 'சரிபார்'}
      </button>
    </form>
  );
}

export default Conjugation;

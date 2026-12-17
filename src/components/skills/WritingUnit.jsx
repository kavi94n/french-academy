import { useEffect, useState } from 'react';
import Checklist from './Checklist';
import PhraseList from './PhraseList';
import { useAuth } from '../../hooks/useAuth';
import { AI_ERROR_MESSAGES, correctText, ERROR_TYPE_TA } from '../../lib/ai-check';
import { countWords } from '../../lib/skills';
import { fetchWritings, highlightErrors, saveWriting, scoreLabel } from '../../lib/writing';

const CRITERIA_TA = {
  consigne: 'பணிக்கு ஏற்ற பதில் (consigne)',
  coherence: 'ஒழுங்கும் இணைப்பும் (cohérence)',
  lexique: 'சொல்வளம் (lexique)',
  grammaire: 'இலக்கணம் (grammaire)',
  orthographe: 'எழுத்துப்பிழை, நிறுத்தக்குறி (orthographe)'
};
const dateFormat = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

// Correction détaillée : le texte de l'élève avec SES erreurs marquées, le texte corrigé, chaque
// erreur expliquée en tamoul, des améliorations possibles et une note indicative sur 25.
export function CorrectionView({ body, correction }) {
  const parts = highlightErrors(body, correction.errors);
  return (
    <div className="writing-correction">
      <h4>✍️ உங்கள் உரை (பிழைகள் குறிக்கப்பட்டுள்ளன)</h4>
      <p className="writing-original" lang="fr">
        {parts.map((part, index) => (part.error
          ? <mark key={index} title={part.error.correction} className="writing-error">{part.text}</mark>
          : <span key={index}>{part.text}</span>))}
      </p>
      <h4>✅ திருத்திய உரை</h4>
      <p className="writing-corrected" lang="fr">{correction.corrected}</p>
      {correction.errors.length > 0 && (
        <>
          <h4>🔎 பிழைகள் ({correction.errors.length})</h4>
          <ol className="phrase-ai-errors">
            {correction.errors.map((error, index) => (
              <li key={index}>
                <strong>{ERROR_TYPE_TA[error.type] ?? ERROR_TYPE_TA.autre}</strong> :{' '}
                <span lang="fr" className="phrase-wrong-words">{error.original}</span> → <span lang="fr">{error.correction}</span>
                <br />{error.ta}
              </li>
            ))}
          </ol>
        </>
      )}
      {correction.improvements?.length > 0 && (
        <>
          <h4>💡 இன்னும் சிறப்பாக எழுத</h4>
          <ul>
            {correction.improvements.map((item, index) => (
              <li key={index}><span lang="fr">{item.fr}</span> — {item.ta}</li>
            ))}
          </ul>
        </>
      )}
      <h4>📊 மதிப்பீடு (வழிகாட்டும் மதிப்பெண், அதிகாரப்பூர்வமானது அல்ல): {correction.score} / 25 — {scoreLabel(correction.score)}</h4>
      <ul className="writing-criteria">
        {correction.criteria.map((criterion) => (
          <li key={criterion.id}>{CRITERIA_TA[criterion.id]}: <strong>{criterion.score} / 5</strong>{criterion.ta && <> — {criterion.ta}</>}</li>
        ))}
      </ul>
      {correction.summary_ta && <p>{correction.summary_ta}</p>}
    </div>
  );
}

// Production écrite : consigne, phrases utiles, rédaction (l'élève écrit lui-même, rien n'est
// prérempli), correction par le professeur IA, historique de ses textes pour comparer ses progrès,
// modèle à consulter après avoir écrit, puis auto-évaluation.
function WritingUnit({ unit, level }) {
  const { user } = useAuth();
  const signedIn = Boolean(user);
  const ref = `ee-${String(level).toLowerCase()}-${unit.id}`;
  const [text, setText] = useState('');
  const [showModel, setShowModel] = useState(false);
  const [state, setState] = useState({ status: 'idle', correction: null, body: '', error: '', saved: '' });
  const [history, setHistory] = useState({ rows: [], where: 'device' });
  const [open, setOpen] = useState(null);
  const words = countWords(text);
  const inRange = words >= unit.minWords && words <= unit.maxWords;

  useEffect(() => {
    let alive = true;
    fetchWritings(ref, { signedIn }).then((result) => alive && setHistory(result));
    return () => {
      alive = false;
    };
  }, [ref, signedIn, state.saved]);

  async function correct() {
    setState({ status: 'pending', correction: null, body: text, error: '', saved: '' });
    const result = await correctText({ level, task: unit.task.fr, minWords: unit.minWords, maxWords: unit.maxWords, text });
    if (result.error) {
      setState({ status: 'error', correction: null, body: text, error: AI_ERROR_MESSAGES[result.error] ?? AI_ERROR_MESSAGES.tutor_unavailable, saved: '' });
      return;
    }
    const saved = await saveWriting({ level, unitRef: ref, body: text, correction: result, score: result.score }, { signedIn });
    setState({ status: 'done', correction: result, body: text, error: '', saved: saved.where ?? 'none' });
  }

  return (
    <>
      <div className="lesson-block">
        <h3>📝 பணி</h3>
        <p>{unit.task.ta}</p>
        <p lang="fr" className="hint"><em>{unit.task.fr}</em></p>
        <p className="hint">{unit.minWords}–{unit.maxWords} சொற்கள்</p>
      </div>
      <div className="lesson-block">
        <h3>🧰 பயனுள்ள தொடர்கள்</h3>
        <PhraseList items={unit.phrases} level={level} />
      </div>
      <div className="lesson-block">
        <h3>✍️ நீங்கள் எழுதுங்கள்</h3>
        <label htmlFor="skill-writing" className="hint">உங்கள் உரை (பிரெஞ்சில்)</label>
        <textarea id="skill-writing" lang="fr" rows={8} className="skill-textarea" value={text} spellCheck={false}
          onChange={(event) => setText(event.target.value)} disabled={state.status === 'pending'} />
        <p className={`hint ${words === 0 ? '' : inRange ? 'success' : 'error'}`} role="status">
          சொற்கள்: {words} {words > 0 && (inRange ? '✓' : words < unit.minWords ? `(குறைந்தது ${unit.minWords})` : `(அதிகபட்சம் ${unit.maxWords})`)}
        </p>
        <button type="button" className="primary-button" disabled={words < 3 || state.status === 'pending'} onClick={correct}>
          🤖 AI ஆசிரியரிடம் திருத்தம் கேள்
        </button>
        <p className="hint small">
          திருத்தத்துக்காக உங்கள் உரை AI ஆசிரியருக்கு அனுப்பப்படும் (இன்றைய AI பயிற்சி வரம்பில் ஒன்று கணக்கிடப்படும்).
          உங்கள் உரையும் திருத்தமும் {signedIn ? 'உங்கள் கணக்கில்' : 'இந்தச் சாதனத்தில்'} சேமிக்கப்படும், பின்னர் ஒப்பிட்டுப் பார்க்க.
        </p>
        {state.status === 'pending' && <p className="hint" role="status">🤖 AI ஆசிரியர் உங்கள் உரையைத் திருத்துகிறார்…</p>}
        {state.status === 'error' && <p className="hint error" role="alert">{state.error}</p>}
      </div>
      {state.status === 'done' && (
        <div className="lesson-block">
          <h3>🧑‍🏫 திருத்தம்</h3>
          <CorrectionView body={state.body} correction={state.correction} />
          {state.saved === 'none' && <p className="hint error">இந்தத் திருத்தத்தைச் சேமிக்க முடியவில்லை.</p>}
        </div>
      )}
      {history.rows.length > 0 && (
        <div className="lesson-block">
          <h3>🕘 என் முந்தைய உரைகள் ({history.rows.length})</h3>
          <p className="hint small">பழைய உரைகளைப் புதியவற்றுடன் ஒப்பிட்டு உங்கள் முன்னேற்றத்தைப் பாருங்கள்.</p>
          <ul className="writing-history">
            {history.rows.map((row, index) => (
              <li key={`${row.created_at}-${index}`}>
                <button type="button" className="link-button" aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)}>
                  {dateFormat.format(new Date(row.created_at))} · {row.score ?? '–'} / 25 · {countWords(row.body)} சொற்கள்
                </button>
                {open === index && row.correction && <CorrectionView body={row.body} correction={row.correction} />}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="lesson-block">
        <h3>💬 மாதிரி</h3>
        {showModel ? (
          <>
            <article className="skill-document" lang="fr">
              {unit.model.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </article>
            <p className="hint">{unit.model.ta}</p>
          </>
        ) : (
          <button type="button" className="secondary-button" onClick={() => setShowModel(true)}>மாதிரியைக் காட்டு</button>
        )}
      </div>
      <div className="lesson-block">
        <h3>✅ சுய மதிப்பீடு</h3>
        <Checklist items={unit.checklist} />
      </div>
    </>
  );
}

export default WritingUnit;

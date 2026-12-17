import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { MAX_COMMENT, REPORT_CATEGORIES, reportErrorMessage, submitErrorReport } from '../lib/error-report';

// Bouton « ⚠️ பிழையைத் தெரிவி » : l'élève connecté signale une erreur de contenu (traduction, français,
// son, exercice). `excerpt` : le texte concerné, proposé d'avance (l'élève peut le changer).
function ReportError({ excerpt = '' }) {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState('translation');
  const [text, setText] = useState(excerpt);
  const [comment, setComment] = useState('');
  const [state, setState] = useState({ status: 'idle' });

  if (!open) {
    return (
      <button type="button" className="link-button report-error-open" onClick={() => setOpen(true)}>
        ⚠️ பிழையைத் தெரிவி
      </button>
    );
  }

  if (!user) {
    return (
      <div className="report-error lesson-block" role="note">
        <p>பிழையைத் தெரிவிக்க உள்நுழைய வேண்டும். <Link to="/connexion">உள்நுழை →</Link></p>
        <button type="button" className="secondary-button" onClick={() => setOpen(false)}>மூடு</button>
      </div>
    );
  }

  if (state.status === 'sent') {
    return (
      <div className="report-error lesson-block" role="status">
        <p>✅ நன்றி! உங்கள் தகவல் அனுப்பப்பட்டது (எண் {state.id}). ஆசிரியர் சரிபார்த்துத் திருத்துவார்.</p>
        <button type="button" className="secondary-button" onClick={() => {
          setComment('');
          setState({ status: 'idle' });
          setOpen(false);
        }}>
          மூடு
        </button>
      </div>
    );
  }

  async function send(event) {
    event.preventDefault();
    setState({ status: 'sending' });
    const result = await submitErrorReport({ pathname, category, comment, excerpt: text });
    setState(result.error ? { status: 'error', message: reportErrorMessage(result.error) } : { status: 'sent', id: result.id });
  }

  return (
    <form className="report-error lesson-block" onSubmit={send} aria-labelledby="report-error-title">
      <h3 id="report-error-title">⚠️ பிழையைத் தெரிவி</h3>
      <fieldset className="report-error-categories">
        <legend>என்ன தவறு?</legend>
        {REPORT_CATEGORIES.map((item) => (
          <label key={item.key} className="report-error-choice">
            <input type="radio" name="report-category" value={item.key} checked={category === item.key}
              onChange={() => setCategory(item.key)} />
            {item.label}
          </label>
        ))}
      </fieldset>
      <label htmlFor="report-excerpt" className="tool-label">எந்த வாக்கியம் / சொல்? (விருப்பம்)</label>
      <input id="report-excerpt" className="auth-input" maxLength={300} value={text} onChange={(event) => setText(event.target.value)} />
      <label htmlFor="report-comment" className="tool-label">என்ன பிரச்சினை? சரியானது என்ன என்று நினைக்கிறீர்கள்?</label>
      <textarea id="report-comment" className="auth-input" rows={3} maxLength={MAX_COMMENT} required value={comment}
        onChange={(event) => setComment(event.target.value)} />
      {state.status === 'error' && <p className="hint error" role="alert">{state.message}</p>}
      <div className="practice-done-actions">
        <button type="submit" className="primary-button" disabled={!comment.trim() || state.status === 'sending'}>
          {state.status === 'sending' ? 'அனுப்புகிறது…' : 'அனுப்பு'}
        </button>
        <button type="button" className="secondary-button" onClick={() => setOpen(false)}>ரத்து</button>
      </div>
      <p className="hint small">பக்கத்தின் முகவரியும் நீங்கள் எழுதியதும் மட்டுமே அனுப்பப்படும்.</p>
    </form>
  );
}

export default ReportError;

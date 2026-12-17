import { useState } from 'react';
import { Link } from 'react-router-dom';
import SpeakButton from '../components/SpeakButton';
import { useReviewItems } from '../hooks/useReviewItems';
import { MAX_BOX, groupByLevel, removeReviewItem, reviewErrorMessage } from '../lib/review';

const formatDate = (value) => new Date(value).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });

// Le carnet d'erreurs complet, classé par niveau : la bonne réponse, le sens tamoul, la dernière
// réponse fausse, la progression (boîte 0 à 5) et la prochaine révision.
function ReviewNotebook() {
  const { items, error, loading, reload } = useReviewItems();
  const [removed, setRemoved] = useState(() => new Set());
  const [message, setMessage] = useState('');

  if (loading) return <p className="page-loading">ஏற்றுகிறது...</p>;

  const visible = items.filter((item) => !removed.has(item.item_key));

  async function remove(item) {
    setRemoved((current) => new Set(current).add(item.item_key));
    const { error: removeError } = await removeReviewItem(item.item_key);
    if (removeError) {
      setRemoved((current) => {
        const next = new Set(current);
        next.delete(item.item_key);
        return next;
      });
      setMessage(reviewErrorMessage(removeError));
    } else {
      setMessage(`✓ «${item.fr}» பட்டியலிலிருந்து நீக்கப்பட்டது.`);
    }
  }

  return (
    <section className="section review-page">
      <div className="section-heading">
        <span>மீள்பார்வை</span>
        <h2>📕 என் தவறுகள்</h2>
        <p>பயிற்சிகளில் நீங்கள் தவறு செய்தவை இங்கே சேமிக்கப்படுகின்றன. 🌱 முதல் 🌳 வரை: ஒவ்வொரு சரியான மீள்பார்வையும் ஒரு படி மேலே.</p>
      </div>
      <p><Link to="/revision" className="primary-button cta-button">🔁 இன்றைய மீள்பார்வை</Link></p>
      {error && (
        <p className="hint error" role="alert">
          {reviewErrorMessage({ message: error })} <button type="button" className="link-button" onClick={reload}>மீண்டும் முயல</button>
        </p>
      )}
      <p className="hint" aria-live="polite">{message}</p>
      {visible.length === 0 && !error && (
        <p className="lesson-block">இன்னும் எதுவும் இல்லை. பயிற்சிகளில் தவறு செய்தால், அவை இங்கே தானாக வரும் 🙂</p>
      )}
      {groupByLevel(visible).map(([level, list]) => (
        <section key={level} className="notebook-level" aria-labelledby={`notebook-${level}`}>
          <h3 id={`notebook-${level}`}><span className="level-badge">{level}</span> {list.length}</h3>
          <ul className="notebook-list">
            {list.map((item) => (
              <li key={item.item_key} className="notebook-item">
                <div className="notebook-main">
                  <p className="notebook-fr" lang="fr"><strong>{item.fr}</strong> <SpeakButton text={item.fr} /></p>
                  {item.ta && <p className="notebook-ta">{item.ta}</p>}
                  {item.last_wrong && <p className="notebook-wrong">❌ <s lang="fr">{item.last_wrong}</s></p>}
                </div>
                <div className="notebook-meta">
                  <span className="notebook-box" title="முன்னேற்றம்">
                    <span aria-hidden="true">{item.box >= MAX_BOX ? '🌳' : '🌱'}</span> {item.box} / {MAX_BOX}
                  </span>
                  <span className="hint small">அடுத்தது: {formatDate(item.due_at)} · தவறுகள்: {item.mistakes}</span>
                  <button type="button" className="secondary-button notebook-remove" onClick={() => remove(item)}
                    aria-label={`புரிந்தது, நீக்கு: ${item.fr}`}>
                    ✓ புரிந்தது, நீக்கு
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}

export default ReviewNotebook;

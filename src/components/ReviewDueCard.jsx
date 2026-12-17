import { Link } from 'react-router-dom';
import { useReviewItems } from '../hooks/useReviewItems';
import { dueItems } from '../lib/review';

// Tableau de bord : combien d'éléments du carnet sont à revoir aujourd'hui.
function ReviewDueCard() {
  const { items, loading, error } = useReviewItems();
  if (loading || error) return null;
  const due = dueItems(items, new Date(), Infinity).length;
  return (
    <div className={`review-due-card ${due > 0 ? 'has-due' : ''}`}>
      <p className="goal-title">
        <span aria-hidden="true">🔁</span> இன்று மீள்பார்வை: <strong>{due}</strong>
      </p>
      <p className="motivation-message">
        {due > 0 ? 'மறக்கும் முன் இப்போதே மீள்பாருங்கள் — சில நிமிடங்கள் போதும்.' : items.length > 0 ? 'இன்று எதுவும் இல்லை 🎉' : 'பயிற்சிகளில் செய்த தவறுகள் இங்கே மீள்பார்வைக்கு வரும்.'}
      </p>
      <div className="practice-done-actions">
        {due > 0 && <Link to="/revision" className="primary-button cta-button">▶ மீள்பார்வை</Link>}
        <Link to="/carnet" className="secondary-button">📕 என் தவறுகள் ({items.length})</Link>
      </div>
    </div>
  );
}

export default ReviewDueCard;

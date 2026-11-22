import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { daysLeft } from '../lib/subscription';

// État de l'abonnement de l'élève connecté (essai, gratuit, premium).
function SubscriptionBanner() {
  const { entitlements } = useAuth();
  if (!entitlements) return null;

  if (entitlements.is_trial) {
    const days = daysLeft(entitlements.trial_ends_at);
    return (
      <div className="subscription-banner trial" role="status">
        <span>🎁 இலவச முதல் மாதம்: இன்னும் <strong>{days} நாட்கள்</strong>. எல்லா நிலைகளும் AI ஆசிரியரும் திறந்துள்ளன.</span>
        <Link to="/abonnement">விவரங்கள்</Link>
      </div>
    );
  }

  if (entitlements.plan_id === 'free') {
    return (
      <div className="subscription-banner free" role="status">
        <span>இலவசத் திட்டம்: A1 நிலை, நாளுக்கு {entitlements.tutor_daily_limit} AI செய்திகள்.</span>
        <Link to="/abonnement">பிரீமியத்துக்கு மாறுங்கள்</Link>
      </div>
    );
  }

  return (
    <div className="subscription-banner premium" role="status">
      <span>⭐ {entitlements.plan_name_ta} சந்தா செயலில் உள்ளது.</span>
      <Link to="/abonnement">நிர்வகி</Link>
    </div>
  );
}

export default SubscriptionBanner;

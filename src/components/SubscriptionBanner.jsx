import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { daysLeft, trialTimeLeft } from '../lib/subscription';

// État de l'abonnement de l'élève connecté (essai de 24 h, essai terminé, abonné).
function SubscriptionBanner() {
  const { entitlements, launchOffer } = useAuth();
  if (launchOffer?.active) {
    // Fin à plus d'un an (ouverture « jusqu'à nouvel ordre ») : pas de date, elle induirait en erreur.
    const openEnded = daysLeft(launchOffer.ends_at) > 365;
    return (
      <div className="subscription-banner trial" role="status">
        <span>
          {openEnded
            ? '🎉 வெளியீட்டுச் சலுகை: இப்போது எல்லா நிலைகளும் எல்லாப் பாடங்களும் இலவசம்.'
            : `🎉 வெளியீட்டுச் சலுகை: ${new Date(launchOffer.ends_at).toLocaleDateString('ta-IN', { day: 'numeric', month: 'long', year: 'numeric' })} வரை எல்லா நிலைகளும் எல்லாப் பாடங்களும் இலவசம்.`}
        </span>
        <Link to="/cours">பாடங்கள்</Link>
      </div>
    );
  }
  if (!entitlements) return null;

  if (entitlements.is_trial) {
    return (
      <div className="subscription-banner trial" role="status">
        <span>🎁 இலவசச் சோதனை: இன்னும் <strong>{trialTimeLeft(entitlements.trial_ends_at)}</strong>. எல்லாப் பாடங்களும் AI ஆசிரியரும் திறந்துள்ளன.</span>
        <Link to="/abonnement">விவரங்கள்</Link>
      </div>
    );
  }

  if (entitlements.plan_id === 'free') {
    return (
      <div className="subscription-banner free" role="status">
        <span>உங்கள் இலவசச் சோதனை முடிந்துவிட்டது. பாடங்களைத் தொடர ஒரு திட்டத்தைத் தேர்ந்தெடுங்கள்.</span>
        <Link to="/abonnement">திட்டங்களைப் பாருங்கள்</Link>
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

import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

// Affiché à la place d'un contenu réservé aux abonnés (après l'essai de 24 h, tout est payant).
function LevelLock({ level }) {
  const { user } = useAuth();
  return (
    <section className="section level-lock lesson-block" aria-live="polite">
      <span className="level-lock-icon" aria-hidden="true">🔒</span>
      <h2>{level} நிலைக்குச் சந்தா தேவை</h2>
      {user ? (
        <>
          <p>உங்கள் இலவசச் சோதனை முடிந்துவிட்டது. பாடங்களைத் தொடர ஒரு திட்டத்தைத் தேர்ந்தெடுங்கள்.</p>
          <Link to="/abonnement" className="primary-button">சந்தா விவரங்கள்</Link>
        </>
      ) : (
        <>
          <p>பதிவு செய்தால் <strong>24 மணிநேரம் இலவசம்</strong>: எல்லாப் பாடங்களும், AI ஆசிரியருடன் 5 நிமிடங்களும். கட்டண அட்டை தேவையில்லை.</p>
          <div className="button-row">
            <Link to="/inscription" className="primary-button">இலவசமாகப் பதிவு செய்யுங்கள்</Link>
            <Link to="/connexion" className="secondary-button">உள்நுழைய</Link>
          </div>
        </>
      )}
    </section>
  );
}

export default LevelLock;

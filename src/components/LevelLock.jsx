import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

// Affiché à la place d'un contenu réservé à la formule premium.
function LevelLock({ level }) {
  const { user } = useAuth();
  return (
    <section className="section level-lock lesson-block" aria-live="polite">
      <span className="level-lock-icon" aria-hidden="true">🔒</span>
      <h2>{level} நிலை பிரீமியம் சந்தாவில் உள்ளது</h2>
      {user ? (
        <>
          <p>உங்கள் இலவசக் காலம் முடிந்துவிட்டது. A1 நிலை எப்போதும் இலவசம்; மற்ற நிலைகளுக்கு பிரீமியம் சந்தா தேவை.</p>
          <Link to="/abonnement" className="primary-button">சந்தா விவரங்கள்</Link>
        </>
      ) : (
        <>
          <p>பதிவு செய்தால் <strong>முதல் மாதம் முழுவதும் இலவசம்</strong>: எல்லா நிலைகளும், AI ஆசிரியரும். கட்டண அட்டை தேவையில்லை.</p>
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

import { Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { isBetaMode } from '../lib/beta';

// Bêta publique, visiteur sans compte, page qui a besoin d'un compte (professeur IA, révisions,
// profil) : un message à la place de la page, jamais de redirection vers la connexion.
function AccountNeeded() {
  return (
    <section className="section account-needed" role="status">
      <h1>🔐 இந்தப் பகுதிக்கு ஒரு கணக்கு தேவை</h1>
      <p lang="fr" className="hint">Cette partie demande un compte.</p>
      <p>
        சோதனைப் பதிப்பில் எல்லாப் பாடங்களும் கணக்கு இல்லாமல் திறந்திருக்கும். AI ஆசிரியர், மீள்பார்வை, சுயவிவரம்
        ஆகியவற்றுக்கு மட்டும் கணக்கு வேண்டும்.
      </p>
      <p className="account-needed-actions">
        <Link to="/cours" className="primary-button">📚 பாடங்களுக்குச் செல்</Link>
        <Link to="/connexion" className="secondary-button">உள்நுழைய</Link>
        <Link to="/inscription" className="secondary-button">கணக்கு உருவாக்கு</Link>
      </p>
    </section>
  );
}

// Redirects to /connexion when signed out, then back here after login.
// Beta mode (VITE_BETA_MODE=true): no redirect. A page marked `guestAllowed` (its data then comes from
// this browser) is shown to visitors; the others show AccountNeeded.
function ProtectedRoute({ children, guestAllowed = false }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <p className="page-loading">ஏற்றுகிறது...</p>;

  if (!user) {
    if (isBetaMode()) return guestAllowed ? children : <AccountNeeded />;
    return <Navigate to="/connexion" replace state={{ from: location.pathname }} />;
  }

  return children;
}

export default ProtectedRoute;

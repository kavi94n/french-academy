import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

function Header() {
  const { user, displayName, signOut } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  async function handleSignOut() {
    closeMenu();
    // Leave the page first: on a protected page, ProtectedRoute would otherwise redirect to
    // /connexion as soon as the session disappears (bug found by the real-browser tests).
    navigate('/');
    await signOut();
  }

  return (
    <header className={`header ${menuOpen ? 'menu-open' : ''}`}>
      <Link to="/" className="logo" onClick={closeMenu}>
        <span className="logo-icon">F</span>
        <span>
          <strong>பிரெஞ்சு அகாடமி</strong>
          <small>FRENCH ACADEMY</small>
        </span>
      </Link>

      <button
        type="button"
        className="menu-toggle"
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        aria-label={menuOpen ? 'பட்டியலை மூடு' : 'பட்டியலைத் திற'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
      </button>

      <nav id="main-navigation" className="navigation" aria-label="முதன்மை" onClick={(event) => {
        if (event.target.closest('a')) closeMenu();
      }}>
        <NavLink to="/" end>முகப்பு</NavLink>
        <NavLink to="/cours">பாடநெறிகள்</NavLink>
        <NavLink to="/tuteur">AI ஆசிரியர்</NavLink>
        <NavLink to="/abonnement">சந்தா</NavLink>
        {user ? (
          <NavLink to="/tableau-de-bord">என் முன்னேற்றம்</NavLink>
        ) : (
          <Link to="/#fonctionnalites">சிறப்பம்சங்கள்</Link>
        )}
      </nav>

      {user ? (
        <div className="header-user">
          <NavLink to="/profil" className="header-user-name" title={user.email} onClick={closeMenu}>
            👤 <span>{displayName}</span>
          </NavLink>
          <button type="button" className="logout-button" onClick={handleSignOut}>
            வெளியேறு
          </button>
        </div>
      ) : (
        <Link to="/connexion" className="login-button" onClick={closeMenu}>
          உள்நுழைய
        </Link>
      )}
    </header>
  );
}

export default Header;

import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

function Header() {
  const { user, displayName, signOut } = useAuth();
  const navigate = useNavigate();

  async function handleSignOut() {
    await signOut();
    navigate('/');
  }

  return (
    <header className="header">
      <Link to="/" className="logo">
        <span className="logo-icon">F</span>
        <span>
          <strong>பிரெஞ்சு அகாடமி</strong>
          <small>FRENCH ACADEMY</small>
        </span>
      </Link>

      <nav className="navigation">
        <NavLink to="/" end>முகப்பு</NavLink>
        <NavLink to="/cours">பாடநெறிகள்</NavLink>
        <NavLink to="/tuteur">AI ஆசிரியர்</NavLink>
        {user ? (
          <NavLink to="/tableau-de-bord">என் முன்னேற்றம்</NavLink>
        ) : (
          <Link to="/#fonctionnalites">சிறப்பம்சங்கள்</Link>
        )}
      </nav>

      {user ? (
        <div className="header-user">
          <span className="header-user-name" title={user.email}>
            👤 {displayName}
          </span>
          <button type="button" className="logout-button" onClick={handleSignOut}>
            வெளியேறு
          </button>
        </div>
      ) : (
        <Link to="/connexion" className="login-button">
          உள்நுழைய
        </Link>
      )}
    </header>
  );
}

export default Header;

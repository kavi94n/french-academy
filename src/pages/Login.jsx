import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import supabase from '../supabase';
import { useAuth } from '../hooks/useAuth';

const ERRORS = {
  'Invalid login credentials': 'மின்னஞ்சல் அல்லது கடவுச்சொல் தவறு.',
  'Email not confirmed': 'உங்கள் மின்னஞ்சலை முதலில் உறுதிப்படுத்துங்கள்.'
};

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const redirectTo = location.state?.from ?? '/tableau-de-bord';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  if (user && !loading) return <Navigate to={redirectTo} replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage('');
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password
    });

    setLoading(false);

    if (error) {
      setMessage(ERRORS[error.message] ?? error.message);
      return;
    }
    navigate(redirectTo, { replace: true });
  }

  return (
    <section className="auth-section">
      <h2>உள்நுழையுங்கள்</h2>

      <form onSubmit={handleSubmit}>
        <input
          className="auth-input"
          type="email"
          autoComplete="email"
          placeholder="உங்கள் மின்னஞ்சல்"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <input
          className="auth-input"
          type="password"
          autoComplete="current-password"
          placeholder="கடவுச்சொல்"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <button className="auth-submit" type="submit" disabled={loading}>
          {loading ? 'காத்திருக்கவும்...' : 'உள்நுழையுங்கள்'}
        </button>
      </form>

      {message && <p className="auth-message error">{message}</p>}

      <p className="hint">
        <Link to="/mot-de-passe-oublie">கடவுச்சொல் மறந்துவிட்டதா?</Link>
      </p>

      <p className="hint">
        கணக்கு இல்லையா? <Link to="/inscription">புதிய கணக்கை உருவாக்குங்கள்</Link>
      </p>
    </section>
  );
}

export default Login;

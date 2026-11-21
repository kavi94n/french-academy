import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import supabase from '../supabase';
import { useAuth } from '../hooks/useAuth';
import { translateAuthError } from '../lib/auth-errors';

// Landing page for the password-reset email link. Supabase signs the user in
// from the link, so we only need to set the new password.
function ResetPassword() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  if (authLoading) return <p className="page-loading">ஏற்றுகிறது...</p>;

  if (!user) {
    return (
      <section className="auth-section">
        <h2>இணைப்பு காலாவதியானது</h2>
        <p>இந்த இணைப்பு செல்லாது அல்லது காலாவதியானது.</p>
        <p className="hint">
          <Link to="/mot-de-passe-oublie">புதிய இணைப்பைக் கேளுங்கள்</Link>
        </p>
      </section>
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (password !== confirmPassword) {
      setMessage('இரண்டு கடவுச்சொற்களும் ஒன்றாக இல்லை!');
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (error) {
      setMessage(translateAuthError(error));
      return;
    }
    navigate('/tableau-de-bord', { replace: true });
  }

  return (
    <section className="auth-section">
      <h2>புதிய கடவுச்சொல்</h2>

      <form onSubmit={handleSubmit}>
        <input
          className="auth-input"
          type="password"
          autoComplete="new-password"
          placeholder="புதிய கடவுச்சொல்"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          minLength={6}
          required
        />
        <input
          className="auth-input"
          type="password"
          autoComplete="new-password"
          placeholder="மீண்டும் உள்ளிடுங்கள்"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          minLength={6}
          required
        />
        <button className="auth-submit" type="submit" disabled={loading}>
          {loading ? 'காத்திருக்கவும்...' : 'கடவுச்சொல்லை மாற்று'}
        </button>
      </form>

      {message && <p className="auth-message error" role="alert">{message}</p>}
    </section>
  );
}

export default ResetPassword;

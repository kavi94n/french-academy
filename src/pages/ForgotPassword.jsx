import { useState } from 'react';
import { Link } from 'react-router-dom';
import supabase from '../supabase';
import { translateAuthError } from '../lib/auth-errors';

function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage('');
    setLoading(true);

    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/nouveau-mot-de-passe`
    });

    setLoading(false);
    setIsError(Boolean(error));
    setMessage(
      error
        ? translateAuthError(error)
        : 'கடவுச்சொல்லை மாற்றுவதற்கான இணைப்பு உங்கள் மின்னஞ்சலுக்கு அனுப்பப்பட்டது.'
    );
  }

  return (
    <section className="auth-section">
      <h2>கடவுச்சொல் மறந்துவிட்டதா?</h2>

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
        <button className="auth-submit" type="submit" disabled={loading}>
          {loading ? 'காத்திருக்கவும்...' : 'இணைப்பை அனுப்பு'}
        </button>
      </form>

      {message && <p className={`auth-message ${isError ? 'error' : ''}`}>{message}</p>}

      <p className="hint">
        <Link to="/connexion">← உள்நுழைவுக்குத் திரும்ப</Link>
      </p>
    </section>
  );
}

export default ForgotPassword;

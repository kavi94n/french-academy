import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import supabase from '../supabase';
import { useAuth } from '../hooks/useAuth';
import { LEGAL } from '../data/legal';
import { translateAuthError } from '../lib/auth-errors';

// Private beta (migration 20261127000000_beta_invites.sql): only announced when VITE_BETA_PRIVATE=true.
const betaPrivate = import.meta.env.VITE_BETA_PRIVATE === 'true';
const BETA_REFUSED = 'இந்த மின்னஞ்சல் பீட்டாவுக்கு அழைக்கப்படவில்லை. அழைப்பு கிடைத்த முகவரியைப் பயன்படுத்துங்கள்.';

function isSignupRefusedByDatabase(error) {
  return error?.code === 'unexpected_failure' || /database error saving new user/i.test(String(error?.message));
}

function Signup() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [fullName, setFullName] = useState('');
  const [gender, setGender] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [accepted, setAccepted] = useState(false);

  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  if (user && !done) return <Navigate to="/tableau-de-bord" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage('');
    setIsError(false);

    if (password !== confirmPassword) {
      setIsError(true);
      setMessage('இரண்டு கடவுச்சொற்களும் ஒன்றாக இல்லை!');
      return;
    }

    if (!accepted) {
      setIsError(true);
      setMessage('தொடர, விதிமுறைகளையும் தனியுரிமைக் கொள்கையையும் ஏற்க வேண்டும்.');
      return;
    }

    setLoading(true);

    // Profile fields go into user metadata; a database trigger copies them
    // into public.profiles (see supabase/migrations).
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/tableau-de-bord`,
        data: {
          full_name: fullName.trim(),
          gender,
          // Optional (data minimisation): left empty, they become NULL in profiles.
          date_of_birth: dateOfBirth || null,
          phone: phone.trim() || null,
          // Proof of consent: version (date) of the terms and privacy policy accepted.
          terms_version: LEGAL.lastUpdated
        }
      }
    });

    setLoading(false);

    if (error) {
      setIsError(true);
      // Private beta: a non-invited address is refused by the database trigger, which Supabase Auth
      // reports as a generic "Database error saving new user".
      setMessage(betaPrivate && isSignupRefusedByDatabase(error) ? BETA_REFUSED : translateAuthError(error));
      return;
    }

    if (!data.session) {
      // Email confirmation is enabled in Supabase.
      setDone(true);
      setMessage(
        'பதிவு வெற்றிகரமாக முடிந்தது! உங்கள் மின்னஞ்சலைத் திறந்து உறுதிப்படுத்தல் இணைப்பைக் கிளிக் செய்யுங்கள்.'
      );
    } else {
      navigate('/tableau-de-bord', { replace: true });
    }
  }

  if (done) {
    return (
      <section className="auth-section">
        <h2>📧 மின்னஞ்சலைச் சரிபாருங்கள்</h2>
        <p className="auth-message">{message}</p>
        <p className="hint">
          <Link to="/connexion">உள்நுழைவுப் பக்கத்திற்குச் செல்லுங்கள்</Link>
        </p>
      </section>
    );
  }

  return (
    <section className="auth-section">
      <h2>புதிய கணக்கை உருவாக்குங்கள்</h2>
      {betaPrivate && (
        <p className="subscription-banner free" role="note">
          🔒 தனிப்பட்ட பீட்டா: அழைப்பு பெற்ற மின்னஞ்சல் முகவரிகள் மட்டுமே பதிவு செய்யலாம்.
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <input
          className="auth-input"
          type="text"
          autoComplete="name"
          placeholder="உங்கள் முழுப் பெயர்"
          value={fullName}
          maxLength={100}
          onChange={(event) => setFullName(event.target.value)}
          required
        />

        <select
          className="auth-input"
          value={gender}
          onChange={(event) => setGender(event.target.value)}
          aria-label="பாலினம் (விருப்பத்தேர்வு)"
        >
          <option value="">பாலினம் (விருப்பத்தேர்வு)</option>
          <option value="male">ஆண்</option>
          <option value="female">பெண்</option>
          <option value="other">மற்றவை</option>
          <option value="prefer_not_to_say">குறிப்பிட விரும்பவில்லை</option>
        </select>

        <label className="auth-label" htmlFor="dob">
          பிறந்த தேதி (விருப்பத்தேர்வு)
        </label>
        <input
          id="dob"
          className="auth-input"
          type="date"
          value={dateOfBirth}
          min="1900-01-01"
          max={new Date().toISOString().slice(0, 10)}
          onChange={(event) => setDateOfBirth(event.target.value)}
        />

        <input
          className="auth-input"
          type="tel"
          autoComplete="tel"
          placeholder="தொலைபேசி எண் (விருப்பத்தேர்வு)"
          value={phone}
          maxLength={30}
          onChange={(event) => setPhone(event.target.value)}
        />

        <p className="hint">
          பெயர், மின்னஞ்சல், கடவுச்சொல் மட்டுமே கட்டாயம். மற்ற தகவல்கள் விருப்பத்தேர்வு; அவற்றை எப்போது
          வேண்டுமானாலும் உங்கள் சுயவிவரத்தில் மாற்றலாம் அல்லது நீக்கலாம்.
        </p>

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
          autoComplete="new-password"
          placeholder="கடவுச்சொல் (குறைந்தது 6 எழுத்துகள்)"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          minLength={6}
          required
        />

        <input
          className="auth-input"
          type="password"
          autoComplete="new-password"
          placeholder="கடவுச்சொல்லை மீண்டும் உள்ளிடுங்கள்"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          minLength={6}
          required
        />

        <label className="auth-consent">
          <input type="checkbox" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} required />{' '}
          <span>
            <Link to="/conditions" target="_blank">பயன்பாட்டு விதிமுறைகளையும்</Link>{' '}
            <Link to="/confidentialite" target="_blank">தனியுரிமைக் கொள்கையையும்</Link> ஏற்கிறேன்.
          </span>
        </label>

        <button className="auth-submit" type="submit" disabled={loading}>
          {loading ? 'காத்திருக்கவும்...' : 'கணக்கை உருவாக்குங்கள்'}
        </button>
      </form>

      {message && <p className={`auth-message ${isError ? 'error' : ''}`}>{message}</p>}

      <p className="hint">
        ஏற்கனவே கணக்கு உள்ளதா? <Link to="/connexion">உள்நுழையுங்கள்</Link>
      </p>
    </section>
  );
}

export default Signup;

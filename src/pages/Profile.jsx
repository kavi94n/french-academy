import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { deleteMyAccount, exportMyData, GENDERS, LEVELS, LIMITS, translateDbError, validateProfile } from '../lib/account';
import { translateAuthError } from '../lib/auth-errors';
import { openBillingPortal } from '../lib/subscription';

const GENDER_LABELS = {
  male: 'ஆண்',
  female: 'பெண்',
  other: 'மற்றவை',
  prefer_not_to_say: 'குறிப்பிட விரும்பவில்லை'
};

const DELETE_WORD = 'நீக்கு';

const NOT_DELETED = 'உங்கள் கணக்கு நீக்கப்படவில்லை.';
const DELETE_ERRORS = {
  invalid_password: translateAuthError({ code: 'invalid_credentials' }),
  subscription_active: `${NOT_DELETED} உங்கள் சந்தாவுக்கு இன்னும் கட்டணம் வசூலிக்கப்படலாம். முதலில் சந்தாவை ரத்து செய்யுங்கள் (நிலுவைத் தொகை இருந்தால் செலுத்துங்கள்), பின்னர் மீண்டும் முயலுங்கள். கட்டணத்தைப் பாதியில் நிறுத்தியிருந்தால், 24 மணிநேரம் கழித்து முயலுங்கள்.`,
  deletion_check_failed: `${NOT_DELETED} உங்கள் சந்தாவை இப்போது சரிபார்க்க முடியவில்லை. சிறிது நேரம் கழித்து மீண்டும் முயலுங்கள்.`,
  deletion_failed: `${NOT_DELETED} சிறிது நேரம் கழித்து மீண்டும் முயலுங்கள்.`,
  too_many_attempts: 'பல முறை முயன்றுவிட்டீர்கள். சில நிமிடங்கள் கழித்து மீண்டும் முயலுங்கள்.',
  not_authenticated: 'உங்கள் அமர்வு முடிந்துவிட்டது. மீண்டும் உள்நுழைந்து முயலுங்கள்.',
  no_answer: 'பதில் கிடைக்கவில்லை. இணைய இணைப்பைச் சரிபார்த்து, இந்தப் பக்கத்தை மீண்டும் ஏற்றிப் பாருங்கள்.'
};

function formFromProfile(profile, user) {
  return {
    fullName: profile?.full_name ?? user?.user_metadata?.full_name ?? '',
    gender: profile?.gender ?? '',
    dateOfBirth: profile?.date_of_birth ?? '',
    phone: profile?.phone ?? '',
    currentLevel: profile?.current_level ?? 'A1'
  };
}

function Profile() {
  const { user, profile, profileLoading } = useAuth();
  // Le formulaire n'apparaît qu'une fois le profil chargé : sinon, une saisie faite avant son
  // arrivée serait perdue (défaut trouvé par les tests en navigateur réel).
  if (profileLoading) return <p className="page-loading">ஏற்றுகிறது...</p>;
  return <ProfileForm user={user} profile={profile} />;
}

function ProfileForm({ user, profile }) {
  const { updateProfile } = useAuth();
  const [form, setForm] = useState(() => formFromProfile(profile, user));
  const [status, setStatus] = useState(null); // { kind: 'error' | 'ok', text }
  const [saving, setSaving] = useState(false);

  const set = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));

  async function handleSave(event) {
    event.preventDefault();
    const { changes, error } = validateProfile(form);
    if (error) {
      setStatus({ kind: 'error', text: error });
      return;
    }
    setSaving(true);
    const result = await updateProfile(changes);
    setSaving(false);
    setStatus(result.error
      ? { kind: 'error', text: translateDbError(result.error) }
      : { kind: 'ok', text: 'உங்கள் சுயவிவரம் சேமிக்கப்பட்டது.' });
  }

  return (
    <section className="section profile-page">
      <div className="section-heading">
        <h1>என் சுயவிவரம்</h1>
        <p>{user.email}</p>
      </div>

      <form className="profile-form lesson-block" onSubmit={handleSave} noValidate>
        <h2>தனிப்பட்ட தகவல்கள்</h2>

        <label className="auth-label" htmlFor="profile-name">முழுப் பெயர்</label>
        <input id="profile-name" className="auth-input" type="text" autoComplete="name"
          value={form.fullName} maxLength={LIMITS.fullName} onChange={set('fullName')} required />

        <label className="auth-label" htmlFor="profile-level">என் நிலை</label>
        <select id="profile-level" className="auth-input" value={form.currentLevel} onChange={set('currentLevel')}>
          {LEVELS.map((level) => <option key={level} value={level}>{level}</option>)}
        </select>

        <label className="auth-label" htmlFor="profile-gender">பாலினம் (விருப்பத்தேர்வு)</label>
        <select id="profile-gender" className="auth-input" value={form.gender} onChange={set('gender')}>
          <option value="">—</option>
          {GENDERS.map((gender) => <option key={gender} value={gender}>{GENDER_LABELS[gender]}</option>)}
        </select>

        <label className="auth-label" htmlFor="profile-dob">பிறந்த தேதி (விருப்பத்தேர்வு)</label>
        <input id="profile-dob" className="auth-input" type="date" value={form.dateOfBirth}
          min={LIMITS.minBirthDate} max={new Date().toISOString().slice(0, 10)} onChange={set('dateOfBirth')} />

        <label className="auth-label" htmlFor="profile-phone">தொலைபேசி எண் (விருப்பத்தேர்வு)</label>
        <input id="profile-phone" className="auth-input" type="tel" autoComplete="tel"
          value={form.phone} maxLength={LIMITS.phone} onChange={set('phone')} />

        <button className="primary-button" type="submit" disabled={saving}>
          {saving ? 'சேமிக்கிறது...' : 'சேமி'}
        </button>
        {status && (
          <p className={`auth-message ${status.kind === 'error' ? 'error' : ''}`} role={status.kind === 'error' ? 'alert' : 'status'}>
            {status.text}
          </p>
        )}
      </form>

      <DataExport user={user} />
      <DeleteAccount />
    </section>
  );
}

function DataExport({ user }) {
  const [message, setMessage] = useState('');

  async function handleExport() {
    setMessage('');
    const { data, error } = await exportMyData(user);
    if (error) {
      setMessage(translateDbError(error));
      return;
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'frenchmaster-mes-donnees.json';
    link.click();
    URL.revokeObjectURL(url);
    setMessage('உங்கள் தரவு பதிவிறக்கம் செய்யப்பட்டது.');
  }

  return (
    <div className="lesson-block">
      <h2>என் தரவு</h2>
      <p>உங்களைப் பற்றி நாங்கள் சேமிக்கும் எல்லாத் தகவல்களையும் (சுயவிவரம், முன்னேற்றம், AI ஆசிரியர் பயன்பாடு) ஒரு கோப்பாகப் பதிவிறக்கலாம்.</p>
      <button type="button" className="secondary-button" onClick={handleExport}>என் தரவைப் பதிவிறக்கு</button>
      {message && <p className="auth-message" role="status">{message}</p>}
    </div>
  );
}

function DeleteAccount() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [word, setWord] = useState('');
  const [message, setMessage] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [mustCancel, setMustCancel] = useState(false); // abonnement encore facturable : portail Stripe
  const running = useRef(false); // double clic : `deleting` n'est visible qu'au rendu suivant

  async function handleDelete(event) {
    event.preventDefault();
    if (word.trim() !== DELETE_WORD) {
      setMessage(`உறுதிப்படுத்த «${DELETE_WORD}» என்று தட்டச்சு செய்யுங்கள்.`);
      return;
    }
    if (running.current) return;
    running.current = true;
    setDeleting(true);
    setMessage('');
    const { error } = await deleteMyAccount({ password });
    running.current = false;
    setDeleting(false);
    setMustCancel(error === 'subscription_active');
    if (error) {
      setMessage(DELETE_ERRORS[error] ?? DELETE_ERRORS.no_answer);
      return;
    }
    navigate('/', { replace: true, state: { accountDeleted: true } });
  }

  async function openPortal() {
    const { url, error } = await openBillingPortal();
    if (error) setMessage('சந்தா நிர்வாகப் பக்கத்தைத் திறக்க முடியவில்லை. சிறிது நேரம் கழித்து மீண்டும் முயலுங்கள்.');
    else window.location.assign(url);
  }

  return (
    <div className="lesson-block danger-zone">
      <h2>கணக்கை நீக்குதல்</h2>
      <p>உங்கள் கணக்கும் எல்லாத் தரவும் (சுயவிவரம், முன்னேற்றம்) நிரந்தரமாக நீக்கப்படும். இதைத் திரும்பப் பெற முடியாது.</p>
      {!open ? (
        <button type="button" className="danger-button" onClick={() => setOpen(true)}>என் கணக்கை நீக்கு</button>
      ) : (
        <form onSubmit={handleDelete}>
          <label className="auth-label" htmlFor="delete-password">உங்கள் கடவுச்சொல்</label>
          <input id="delete-password" className="auth-input" type="password" autoComplete="current-password"
            value={password} onChange={(event) => setPassword(event.target.value)} required />
          <label className="auth-label" htmlFor="delete-word">உறுதிப்படுத்த «{DELETE_WORD}» என்று தட்டச்சு செய்யுங்கள்</label>
          <input id="delete-word" className="auth-input" type="text" value={word}
            onChange={(event) => setWord(event.target.value)} required />
          <div className="button-row">
            <button type="submit" className="danger-button" disabled={deleting}>
              {deleting ? 'நீக்குகிறது...' : 'நிரந்தரமாக நீக்கு'}
            </button>
            <button type="button" className="secondary-button" onClick={() => { setOpen(false); setMessage(''); setMustCancel(false); }}>ரத்து</button>
          </div>
        </form>
      )}
      {message && <p className="auth-message error" role="alert">{message}</p>}
      {mustCancel && (
        <button type="button" className="secondary-button" onClick={openPortal}>சந்தாவை ரத்து செய்யும் பக்கம்</button>
      )}
    </div>
  );
}

export default Profile;

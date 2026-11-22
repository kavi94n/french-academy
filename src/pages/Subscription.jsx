import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { daysLeft, fetchPlans, formatPrice, openBillingPortal, paymentsEnabled, startCheckout } from '../lib/subscription';

const ERRORS = {
  payments_disabled: 'இணையக் கட்டணம் இன்னும் தொடங்கப்படவில்லை. விரைவில்!',
  checkout_failed: 'கட்டணப் பக்கத்தைத் திறக்க முடியவில்லை. சிறிது நேரம் கழித்து மீண்டும் முயலுங்கள்.',
  portal_failed: 'சந்தா நிர்வாகப் பக்கத்தைத் திறக்க முடியவில்லை. சிறிது நேரம் கழித்து மீண்டும் முயலுங்கள்.'
};

function formatDate(date) {
  return new Date(date).toLocaleDateString('ta-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

function CurrentStatus({ entitlements }) {
  if (entitlements.is_trial) {
    return (
      <p>
        🎁 இலவச முதல் மாதம்: <strong>{formatDate(entitlements.trial_ends_at)}</strong> வரை
        ({daysLeft(entitlements.trial_ends_at)} நாட்கள்). அதன் பிறகு, கட்டணம் இல்லாவிட்டால் இலவசத் திட்டத்துக்கு
        மாறுவீர்கள்; தானாகக் கட்டணம் எதுவும் வசூலிக்கப்படாது.
      </p>
    );
  }
  if (entitlements.plan_id === 'free') {
    return <p>நீங்கள் இலவசத் திட்டத்தில் உள்ளீர்கள்.</p>;
  }
  return (
    <p>
      ⭐ {entitlements.plan_name_ta} சந்தா
      {entitlements.current_period_end && (
        <> — {entitlements.cancel_at_period_end ? 'முடிவு' : 'புதுப்பித்தல்'}: <strong>{formatDate(entitlements.current_period_end)}</strong></>
      )}
      {entitlements.status === 'past_due' && ' · கட்டணம் நிலுவையில் உள்ளது; உங்கள் அட்டையைச் சரிபாருங்கள்.'}
    </p>
  );
}

function Subscription() {
  const { user, entitlements, refreshEntitlements } = useAuth();
  const [searchParams] = useSearchParams();
  const [plans, setPlans] = useState([]);
  const [plansError, setPlansError] = useState(false);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const checkout = searchParams.get('paiement'); // 'ok' | 'annule' (retour de Stripe Checkout)

  useEffect(() => {
    let cancelled = false;
    fetchPlans().then(({ plans: list, error }) => {
      if (cancelled) return;
      setPlans(list);
      setPlansError(Boolean(error));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Après un paiement, le webhook met à jour l'abonnement : relire les droits.
  useEffect(() => {
    if (checkout === 'ok') refreshEntitlements?.();
  }, [checkout, refreshEntitlements]);

  async function go(action) {
    setMessage('');
    setBusy(true);
    const { url, error } = await action();
    setBusy(false);
    if (error) {
      setMessage(ERRORS[error] ?? ERRORS.checkout_failed);
      return;
    }
    window.location.assign(url);
  }

  const isPaid = entitlements && !entitlements.is_trial && entitlements.plan_id !== 'free';

  return (
    <section className="section subscription-page">
      <div className="section-heading">
        <span>சந்தா</span>
        <h1>உங்களுக்கான திட்டம்</h1>
        <p><strong>முதல் மாதம் முழுவதும் இலவசம்</strong> — பதிவு செய்தவுடன் எல்லா நிலைகளும் AI ஆசிரியரும் திறக்கும். கட்டண அட்டை தேவையில்லை.</p>
      </div>

      {checkout === 'ok' && <p className="auth-message" role="status">நன்றி! உங்கள் கட்டணம் பெறப்பட்டது. சந்தா சில நொடிகளில் செயல்படும்.</p>}
      {checkout === 'annule' && <p className="auth-message error" role="status">கட்டணம் ரத்து செய்யப்பட்டது. எந்தத் தொகையும் வசூலிக்கப்படவில்லை.</p>}

      {user && entitlements && (
        <div className="lesson-block">
          <h2>என் சந்தா</h2>
          <CurrentStatus entitlements={entitlements} />
          <p className="hint">இன்று AI ஆசிரியர்: {entitlements.tutor_used_today} / {entitlements.tutor_daily_limit} செய்திகள்</p>
          {isPaid && (
            <button type="button" className="secondary-button" disabled={busy} onClick={() => go(openBillingPortal)}>
              சந்தாவை நிர்வகி / ரத்து செய்
            </button>
          )}
        </div>
      )}

      {plansError && <p className="hint error" role="alert">திட்டங்களை ஏற்ற முடியவில்லை.</p>}

      <div className="plans-grid">
        {plans.map((plan) => {
          const current = entitlements?.plan_id === plan.id && !entitlements?.is_trial;
          return (
            <div key={plan.id} className={`plan-card ${plan.id === 'premium' ? 'featured' : ''}`}>
              <h3>{plan.name_ta}</h3>
              <p className="plan-price">{formatPrice(plan)}</p>
              <ul>
                <li>நிலைகள்: {plan.levels.join(', ')}</li>
                <li>AI ஆசிரியர்: நாளுக்கு {plan.tutor_daily_limit} செய்திகள்</li>
                <li>பிரெஞ்சு / தமிழ் குரல் பயிற்சி</li>
                <li>முன்னேற்றக் கண்காணிப்பு</li>
              </ul>
              {current && <p className="plan-current">✓ உங்கள் தற்போதைய திட்டம்</p>}
              {plan.price_cents > 0 && !current && (
                user ? (
                  <>
                    <button type="button" className="primary-button" disabled={busy || !paymentsEnabled}
                      onClick={() => go(() => startCheckout(plan.id))}>
                      {plan.name_ta} எடுக்க
                    </button>
                    {!paymentsEnabled && <p className="hint">இணையக் கட்டணம் விரைவில் தொடங்கும்.</p>}
                  </>
                ) : (
                  <Link to="/inscription" className="primary-button">முதல் மாதம் இலவசம் — பதிவு செய்யுங்கள்</Link>
                )
              )}
            </div>
          );
        })}
      </div>

      {message && <p className="auth-message error" role="alert">{message}</p>}
    </section>
  );
}

export default Subscription;

import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { fetchPlans, formatAmount, formatPrice, openBillingPortal, paymentsEnabled, startCheckout, trialTimeLeft } from '../lib/subscription';

const ERRORS = {
  payments_disabled: 'இணையக் கட்டணம் இன்னும் தொடங்கப்படவில்லை. விரைவில்!',
  checkout_failed: 'கட்டணப் பக்கத்தைத் திறக்க முடியவில்லை. சிறிது நேரம் கழித்து மீண்டும் முயலுங்கள்.',
  subscription_exists: 'உங்களுக்கு ஏற்கனவே ஒரு சந்தா உள்ளது. புதிய கட்டணம் எதுவும் வசூலிக்கப்படவில்லை. திட்டத்தை மாற்ற கீழே உள்ள பொத்தானை அழுத்துங்கள்.',
  checkout_in_progress: 'கட்டணப் பக்கம் வேறொரு பக்கத்தில் ஏற்கனவே திறக்கப்பட்டுள்ளது. அங்கே தொடருங்கள், அல்லது சில நொடிகள் கழித்து மீண்டும் முயலுங்கள்.',
  subscription_check_failed: 'உங்கள் சந்தாவை இப்போது சரிபார்க்க முடியவில்லை. எந்தத் தொகையும் வசூலிக்கப்படவில்லை. சிறிது நேரம் கழித்து மீண்டும் முயலுங்கள்.',
  no_customer: 'இந்தச் சந்தாவுக்கு இணையக் கட்டணம் எதுவும் இணைக்கப்படவில்லை; அதனால் நிர்வாகப் பக்கம் இல்லை.',
  portal_failed: 'சந்தா நிர்வாகப் பக்கத்தைத் திறக்க முடியவில்லை. சிறிது நேரம் கழித்து மீண்டும் முயலுங்கள்.'
};

function formatDate(date) {
  return new Date(date).toLocaleDateString('ta-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

function formatDateTime(date) {
  return new Date(date).toLocaleString('ta-IN', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
}

// Ce que comprend une formule : cours seuls, ou cours + professeur IA (minutes par semaine).
// Le prix d'une formule avec IA est affiché en détail : prix des cours + supplément IA.
function PlanFeatures({ plan, coursesPlan }) {
  const withTutor = plan.tutor_daily_limit > 0;
  const addOn = withTutor && coursesPlan ? plan.price_cents - coursesPlan.price_cents : 0;
  return (
    <>
      {addOn > 0 && (
        <p className="hint plan-breakdown">
          பாடங்கள் {formatAmount(coursesPlan.price_cents, plan.currency)} + AI ஆசிரியர் {formatAmount(addOn, plan.currency)}
        </p>
      )}
      <ul>
        <li>எல்லாப் பாடங்களும்: {plan.levels.join(', ')}</li>
        {withTutor ? (
          <li>
            AI ஆசிரியர்: வாரத்துக்கு {plan.tutor_weekly_minutes ?? plan.tutor_daily_limit * 7} நிமிடங்கள்
            (நாளுக்கு {plan.tutor_daily_limit} செய்திகள் வரை)
          </li>
        ) : (
          <li>AI ஆசிரியர் இல்லை (பாடங்கள் மட்டும்)</li>
        )}
        <li>பிரெஞ்சு / தமிழ் குரல் பயிற்சி</li>
        <li>முன்னேற்றக் கண்காணிப்பு</li>
      </ul>
    </>
  );
}

function CurrentStatus({ entitlements }) {
  if (entitlements.is_trial) {
    return (
      <p>
        🎁 இலவசச் சோதனை: <strong>{formatDateTime(entitlements.trial_ends_at)}</strong> வரை
        (இன்னும் {trialTimeLeft(entitlements.trial_ends_at)}). அதன் பிறகு, பாடங்களைத் தொடர ஒரு திட்டத்தைத்
        தேர்ந்தெடுக்க வேண்டும்; தானாகக் கட்டணம் எதுவும் வசூலிக்கப்படாது.
      </p>
    );
  }
  if (entitlements.plan_id === 'free') {
    return <p>உங்கள் இலவசச் சோதனை முடிந்துவிட்டது. பாடங்களைத் தொடர கீழே ஒரு திட்டத்தைத் தேர்ந்தெடுங்கள்.</p>;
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
  const { user, entitlements, entitlementsLoading, refreshEntitlements } = useAuth();
  const [searchParams] = useSearchParams();
  const [plans, setPlans] = useState([]);
  const [plansError, setPlansError] = useState(false);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [alreadySubscribed, setAlreadySubscribed] = useState(false); // réponse 409 du serveur
  const running = useRef(false); // double clic : `busy` n'est visible qu'au rendu suivant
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
    if (running.current) return;
    running.current = true;
    setMessage('');
    setBusy(true);
    const { url, error } = await action();
    running.current = false;
    setBusy(false);
    if (error) {
      if (error === 'subscription_exists') {
        setAlreadySubscribed(true);
        refreshEntitlements?.(); // le webhook est peut-être arrivé entre-temps
      }
      setMessage(ERRORS[error] ?? ERRORS.checkout_failed);
      return;
    }
    window.location.assign(url);
  }

  // Abonnement en cours (et non l'essai ou l'offre de lancement) : jamais de deuxième achat, le
  // changement de formule passe par le portail Stripe.
  const isPaid = Boolean(entitlements) && !entitlements.is_trial && entitlements.plan_id !== 'free'
    && ['active', 'past_due'].includes(entitlements.status);
  const canBuy = !isPaid && !alreadySubscribed && !entitlementsLoading;
  const portalButton = (
    <button type="button" className="secondary-button" disabled={busy} onClick={() => go(openBillingPortal)}>
      திட்டத்தை மாற்று / ரத்து செய்
    </button>
  );

  return (
    <section className="section subscription-page">
      <div className="section-heading">
        <span>சந்தா</span>
        <h1>உங்களுக்கான திட்டம்</h1>
        <p><strong>24 மணிநேரம் இலவசம்</strong> — பதிவு செய்தவுடன் எல்லாப் பாடங்களும், AI ஆசிரியருடன் 5 நிமிடங்களும் திறக்கும். கட்டண அட்டை தேவையில்லை.</p>
      </div>

      {checkout === 'ok' && <p className="auth-message" role="status">நன்றி! உங்கள் கட்டணம் பெறப்பட்டது. சந்தா சில நொடிகளில் செயல்படும்.</p>}
      {checkout === 'annule' && <p className="auth-message error" role="status">கட்டணம் ரத்து செய்யப்பட்டது. எந்தத் தொகையும் வசூலிக்கப்படவில்லை.</p>}

      {user && entitlements && (
        <div className="lesson-block">
          <h2>என் சந்தா</h2>
          <CurrentStatus entitlements={entitlements} />
          <p className="hint">
            {entitlements.tutor_daily_limit > 0
              ? `இன்று AI ஆசிரியர்: ${entitlements.tutor_used_today} / ${entitlements.tutor_daily_limit} செய்திகள்`
              : 'இந்தத் திட்டத்தில் AI ஆசிரியர் இல்லை.'}
          </p>
          {isPaid && (
            <>
              <p>
                உங்களுக்கு ஏற்கனவே ஒரு சந்தா உள்ளது; மீண்டும் பணம் செலுத்த வேண்டாம். திட்டத்தை மாற்ற, அட்டையைப்
                புதுப்பிக்க அல்லது ரத்து செய்ய இந்தப் பொத்தானை அழுத்துங்கள்.
              </p>
              {portalButton}
            </>
          )}
        </div>
      )}

      {plansError && <p className="hint error" role="alert">திட்டங்களை ஏற்ற முடியவில்லை.</p>}

      <div className="plans-grid">
        {plans.filter((plan) => plan.price_cents > 0).map((plan) => {
          const current = entitlements?.plan_id === plan.id && !entitlements?.is_trial;
          return (
            <div key={plan.id} className={`plan-card ${plan.id === 'premium' ? 'featured' : ''}`}>
              <h3>{plan.name_ta}</h3>
              <p className="plan-price">{formatPrice(plan)}</p>
              <PlanFeatures plan={plan} coursesPlan={plans.find((p) => p.id === 'cours')} />
              {current && <p className="plan-current">✓ உங்கள் தற்போதைய திட்டம்</p>}
              {plan.price_cents > 0 && !current && (
                user ? canBuy && (
                  <>
                    <button type="button" className="primary-button" disabled={busy || !paymentsEnabled}
                      onClick={() => go(() => startCheckout(plan.id))}>
                      {plan.name_ta} எடுக்க
                    </button>
                    {!paymentsEnabled && <p className="hint">இணையக் கட்டணம் விரைவில் தொடங்கும்.</p>}
                  </>
                ) : (
                  <Link to="/inscription" className="primary-button">24 மணிநேரம் இலவசம் — பதிவு செய்யுங்கள்</Link>
                )
              )}
            </div>
          );
        })}
      </div>

      {message && <p className="auth-message error" role="alert">{message}</p>}
      {alreadySubscribed && !isPaid && portalButton}
    </section>
  );
}

export default Subscription;

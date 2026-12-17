import { useState } from 'react';
import { Link } from 'react-router-dom';
import { dismissWelcome, isWelcomeDismissed } from '../lib/welcome';

// Carte de bienvenue (accueil) : comment utiliser l'application en 3 étapes, avec de grandes icônes.
// Intégrée à la page (pas de fenêtre par-dessus) : elle ne bloque jamais l'écran. Fermée une fois, elle ne revient
// pas dans ce navigateur ; la page « உதவி » permet de la réafficher.
const STEPS = [
  { icon: '📚', title: 'நிலையைத் தேர்ந்தெடுங்கள்', text: 'தொடக்கமா? A1. ஒரு நிலையின் அட்டையை ஒருமுறை அழுத்தினால் போதும்.', to: '/cours', action: 'நிலைகளைப் பார்க்க' },
  { icon: '🎯', title: 'பாடத்தைப் படிப்படியாகச் செய்யுங்கள்', text: 'ஒவ்வொரு பாடத்திலும் 4 படிகள்: கற்போம் → சொற்கள் → பயிற்சி → வினாடி வினா.', to: '/cours/A1/1', action: 'முதல் பாடம்' },
  { icon: '🎙️', title: 'ஆசிரியருடன் பேசுங்கள்', text: 'AI ஆசிரியருடன் பிரெஞ்சில் பேசிப் பழகுங்கள்; விளக்கங்கள் தமிழில்.', to: '/tuteur', action: 'AI ஆசிரியர்' }
];

function WelcomeGuide() {
  const [hidden, setHidden] = useState(isWelcomeDismissed);
  if (hidden) return null;

  function close() {
    dismissWelcome();
    setHidden(true);
  }

  return (
    <section className="welcome-guide section" aria-labelledby="welcome-title">
      <div className="welcome-head">
        <h2 id="welcome-title">👋 வரவேற்கிறோம்! இப்படிப் பயன்படுத்துங்கள்</h2>
        <button type="button" className="welcome-close" aria-label="வழிகாட்டியை மூடு" onClick={close}>✕</button>
      </div>
      <ol className="welcome-steps">
        {STEPS.map((step, index) => (
          <li key={step.title} className="welcome-step">
            <span className="welcome-icon" aria-hidden="true">{step.icon}</span>
            <div>
              <h3><span className="lesson-step-number" aria-hidden="true">{index + 1}</span> {step.title}</h3>
              <p>{step.text}</p>
              <Link to={step.to} className="card-cta">{step.action} →</Link>
            </div>
          </li>
        ))}
      </ol>
      <div className="welcome-actions">
        <button type="button" className="primary-button cta-button" onClick={close}>✓ புரிந்தது, தொடங்குவோம்</button>
        <Link to="/aide" className="secondary-button">❓ முழு வழிகாட்டி</Link>
      </div>
    </section>
  );
}

export default WelcomeGuide;

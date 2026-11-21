import { Link } from 'react-router-dom';
import LevelPicker from '../components/LevelPicker';
import { features } from '../data/levels';
import { useAuth } from '../hooks/useAuth';
import { useProgress } from '../hooks/useProgress';

function Hero() {
  const { user } = useAuth();

  return (
    <section className="hero" id="accueil">
      <div className="hero-content">
        <span className="hero-label">✨ புதிய முறையில் பிரெஞ்சு கற்போம்</span>

        <h1>
          நம்பிக்கையுடன்
          <br />
          <span>பிரெஞ்சு பேசுங்கள்!</span>
        </h1>

        <p>
          A1 முதல் B2 வரை பிரெஞ்சு மொழியைக் கற்றுக்கொள்ளுங்கள். ஊடாடும் பாடங்கள் மற்றும் AI
          குரல் ஆசிரியர் மூலம் உங்கள் சொந்த வேகத்தில் முன்னேறுங்கள்!
        </p>

        <div className="hero-buttons">
          {user ? (
            <Link to="/tableau-de-bord" className="primary-button">
              கற்றலைத் தொடருங்கள் →
            </Link>
          ) : (
            <Link to="/inscription" className="primary-button">
              இலவசமாகத் தொடங்குங்கள் →
            </Link>
          )}

          <Link to="/#niveaux" className="secondary-button">
            பாடநெறிகளைப் பாருங்கள்
          </Link>
        </div>
      </div>

      <div className="hero-illustration">
        <div className="illustration-circle">
          <span>🇫🇷</span>
        </div>

        <Link to="/tuteur" className="floating-card">
          <span>🎙️</span>
          <div>
            <strong>AI ஆசிரியர்</strong>
            <small>உங்களுடன் பேசத் தயாராக உள்ளார்</small>
          </div>
        </Link>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="features section" id="fonctionnalites">
      <div className="section-heading">
        <span>எங்களை ஏன் தேர்வு செய்ய வேண்டும்?</span>
        <h2>புதிய முறையில் கற்றுக்கொள்ளுங்கள்</h2>
        <p>பிரெஞ்சு மொழியில் முன்னேறத் தேவையான அனைத்தும் ஒரே இடத்தில்.</p>
      </div>

      <div className="features-grid">
        {features.map((feature) => (
          <div className="feature-card" key={feature.title}>
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Levels() {
  const { user } = useAuth();
  const { progress } = useProgress();

  return (
    <section className="levels section" id="niveaux">
      <div className="section-heading">
        <span>எங்கள் பாடநெறிகள்</span>
        <h2>உங்கள் மொழி நிலையைத் தேர்ந்தெடுங்கள்</h2>
        <p>தொடக்கநிலையிலிருந்து உயர்நிலை வரை பிரெஞ்சு கற்றுக்கொள்ளுங்கள்.</p>
      </div>

      <LevelPicker progress={user ? progress : null} />
    </section>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Levels />
    </>
  );
}

export default Home;

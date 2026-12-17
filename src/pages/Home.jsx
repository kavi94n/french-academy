import { Link } from 'react-router-dom';
import LevelFinder from '../components/LevelFinder';
import LevelPicker from '../components/LevelPicker';
import WelcomeGuide from '../components/WelcomeGuide';
import { useAuth } from '../hooks/useAuth';
import { useProgress } from '../hooks/useProgress';
import { findNextLesson, firstLesson } from '../lib/next-lesson';

function Hero() {
  const { user, profile } = useAuth();
  const { progress } = useProgress();
  // Un seul bouton pour reprendre (élève connecté) ou commencer tout de suite, sans compte (A1 est libre).
  const target = user ? findNextLesson(progress, profile?.current_level) : firstLesson();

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
          {target && (
            <Link to={`/cours/${target.level}/${target.lesson.id}`} className="primary-button cta-button">
              {user ? '▶ பாடத்தைத் தொடருங்கள்' : '▶ முதல் பாடத்தைத் தொடங்குங்கள்'}
            </Link>
          )}
          {user ? (
            <Link to="/tableau-de-bord" className="secondary-button">
              என் முன்னேற்றம்
            </Link>
          ) : (
            <Link to="/inscription" className="secondary-button">
              இலவசமாகப் பதிவு செய்யுங்கள்
            </Link>
          )}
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

      <LevelFinder />
      <LevelPicker progress={user ? progress : null} />
    </section>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <WelcomeGuide />
      <Levels />
    </>
  );
}

export default Home;

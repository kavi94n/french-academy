import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <nav className="footer-links" aria-label="சட்டத் தகவல்">
        <Link to="/aide">❓ உதவி</Link>
        <Link to="/conjugaison">🔤 வினை அட்டவணை</Link>
        <Link to="/test-niveau">🎯 நிலைத் தேர்வு</Link>
        <Link to="/histoires">📚 சிறு கதைகள்</Link>
        <Link to="/atelier-ecoute">🎧 கேட்டல் பட்டறை</Link>
        <Link to="/culture">🇫🇷 பிரெஞ்சுப் பண்பாடு</Link>
        <Link to="/abonnement">சந்தா</Link>
        <Link to="/conditions">பயன்பாட்டு விதிமுறைகள்</Link>
        <Link to="/confidentialite">தனியுரிமைக் கொள்கை</Link>
        <Link to="/mentions-legales">சட்டத் தகவல்கள்</Link>
      </nav>
      <p>© {new Date().getFullYear()} பிரெஞ்சு அகாடமி. பிரெஞ்சு மொழியைக் கற்றுக்கொள்வோம்!</p>
    </footer>
  );
}

export default Footer;

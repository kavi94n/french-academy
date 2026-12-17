import { facebookUrl, isBetaMode } from '../lib/beta';

// Bandeau discret en haut de chaque page, seulement en mode bêta (VITE_BETA_MODE=true).
function BetaBanner() {
  if (!isBetaMode()) return null;
  const url = facebookUrl();
  return (
    <div className="beta-banner" role="note">
      <span lang="ta">🧪 சோதனைப் பதிப்பு – பிழை கண்டால் Facebook-இல் எங்களுக்குச் செய்தி அனுப்புங்கள் 🙏</span>
      <span lang="fr" className="beta-banner-fr">Version test – Si vous trouvez une erreur, envoyez-nous un message sur Facebook 🙏</span>
      {url && (
        <a href={url} target="_blank" rel="noopener noreferrer">
          Facebook →
        </a>
      )}
    </div>
  );
}

export default BetaBanner;

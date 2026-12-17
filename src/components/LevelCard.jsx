import { Link } from 'react-router-dom';

// Carte d'un niveau : toute la carte est un lien, un seul clic ouvre le niveau (pas de « choisir »
// puis « valider »). Le bouton vert en bas dit clairement que l'on peut cliquer.
function LevelCard({ level, title, description, to, footer }) {
  return (
    <Link to={to} className="level-card level-card-link">
      <span className="level-badge">{level}</span>
      <h3>{title}</h3>
      <p>{description}</p>
      {footer}
      <span className="card-cta" aria-hidden="true">
        தொடங்குங்கள் →
      </span>
    </Link>
  );
}

export default LevelCard;

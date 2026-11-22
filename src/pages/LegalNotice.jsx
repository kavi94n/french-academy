import { Link } from 'react-router-dom';
import { LEGAL, PLACEHOLDER } from '../data/legal';

// Mentions légales (LCEN, art. 6-III). Les informations manquantes s'affichent « à compléter » :
// aucune identité n'est inventée.
function LegalNotice() {
  const value = (field) => LEGAL[field] ?? PLACEHOLDER;
  return (
    <article className="section legal-page">
      <h1>சட்டத் தகவல்கள் (Mentions légales)</h1>
      <p className="hint">கடைசியாகப் புதுப்பிக்கப்பட்டது: {LEGAL.lastUpdated}</p>

      <h2>வெளியீட்டாளர் (Éditeur)</h2>
      <ul>
        <li>பெயர்: {value('publisher')}</li>
        <li>முகவரி: {value('address')}</li>
        <li>பதிவு எண் / VAT: {value('registration')}</li>
        <li>தொடர்பு: {value('contactEmail')}</li>
        <li>வெளியீட்டு இயக்குநர் (Directeur de la publication): {value('publicationDirector')}</li>
      </ul>

      <h2>ஹோஸ்ட் (Hébergement)</h2>
      <ul>
        <li>தளம்: {value('siteHost')} — {value('siteHostAddress')}</li>
        <li>தரவு: {LEGAL.host}</li>
      </ul>

      <h2>நுகர்வோர் நடுவர் (Médiateur de la consommation)</h2>
      <p>{value('mediator')}</p>

      <p>
        <Link to="/conditions">பயன்பாட்டு விதிமுறைகள்</Link> · <Link to="/confidentialite">தனியுரிமைக் கொள்கை</Link>
      </p>
    </article>
  );
}

export default LegalNotice;

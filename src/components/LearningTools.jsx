import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LEARNING_TOOLS } from '../lib/learning-tools';

// Grille des outils d'apprentissage : une carte par outil, entièrement cliquable, avec une couleur,
// un titre tamoul, le nom français, une phrase d'explication et un bouton « திற ».
function LearningTools({ title = '🧰 கற்றல் கருவிகள்', exclude = [] }) {
  const { user } = useAuth();
  const tools = LEARNING_TOOLS.filter((tool) => !exclude.includes(tool.key));
  return (
    <section className="learning-tools" aria-labelledby="learning-tools-title">
      <h3 id="learning-tools-title" className="learning-tools-title">{title}</h3>
      <p className="hint learning-tools-intro">பாடங்களுடன் சேர்த்துப் பயன்படுத்துங்கள்: ஒவ்வொரு கருவியும் ஒரு திறனைப் பலப்படுத்துகிறது.</p>
      <ul className="learning-tools-grid">
        {tools.map((tool) => {
          const locked = tool.login && !user;
          return (
            <li key={tool.key}>
              <Link to={locked ? '/connexion' : tool.to} className="tool-card" style={{ '--tool-color': tool.color }}>
                <span className="tool-card-icon" aria-hidden="true">{tool.icon}</span>
                <span className="tool-card-text">
                  <strong className="tool-card-title">{tool.ta}</strong>
                  <span className="tool-card-fr" lang="fr">{tool.fr}</span>
                  <span className="tool-card-desc">{tool.desc}</span>
                </span>
                <span className="tool-card-action" aria-hidden="true">{locked ? '🔒 உள்நுழைக →' : 'திற →'}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default LearningTools;

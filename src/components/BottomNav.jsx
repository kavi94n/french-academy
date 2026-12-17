import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { isBetaMode } from '../lib/beta';
import { useProgress } from '../hooks/useProgress';
import { findNextLesson, firstLesson } from '../lib/next-lesson';

// Barre de navigation fixe en bas de l'écran, sur téléphone seulement (CSS) : les 5 destinations
// principales, avec une grande icône et un mot. Au centre, le bouton vert « continuer » ouvre la
// prochaine leçon (ou la première, pour un visiteur).
function BottomNav() {
  const { user, profile } = useAuth();
  const { progress } = useProgress();
  // Bêta publique : le visiteur a aussi sa progression (gardée dans ce navigateur).
  const tracked = Boolean(user) || isBetaMode();
  const target = tracked ? findNextLesson(progress, profile?.current_level) : firstLesson();
  const continueTo = target ? `/cours/${target.level}/${target.lesson.id}` : '/cours';

  return (
    <nav className="bottom-nav" aria-label="விரைவு வழிசெலுத்தல்">
      <NavLink to="/" end>
        <span aria-hidden="true">🏠</span>
        முகப்பு
      </NavLink>
      <NavLink to="/cours" end>
        <span aria-hidden="true">📚</span>
        பாடங்கள்
      </NavLink>
      <Link to={continueTo} className="bottom-nav-continue">
        <span aria-hidden="true">▶</span>
        தொடர்
      </Link>
      <NavLink to={tracked ? '/tableau-de-bord' : '/connexion'}>
        <span aria-hidden="true">📊</span>
        முன்னேற்றம்
      </NavLink>
      <NavLink to="/tuteur">
        <span aria-hidden="true">🎙️</span>
        ஆசிரியர்
      </NavLink>
    </nav>
  );
}

export default BottomNav;

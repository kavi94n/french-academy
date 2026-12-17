import LevelCard from './LevelCard';
import { levels } from '../data/levels';
import { getLessonSummaries } from '../data/lesson-catalog';

// Grille des niveaux (accueil et /cours) : un clic sur une carte ouvre directement le niveau.
// `progress` (facultatif) : la table de useProgress().
function LevelPicker({ progress }) {
  return (
    <div className="levels-grid">
      {levels.map((item) => {
        const lessons = getLessonSummaries(item.level);
        const done = progress ? lessons.filter((lesson) => progress[`${item.level}-${lesson.id}`]).length : null;

        return (
          <LevelCard
            key={item.level}
            level={item.level}
            title={item.title}
            description={item.description}
            to={`/cours/${item.level}`}
            footer={
              <p className="level-card-meta">
                {lessons.length} பாடங்கள்
                {done !== null && ` · ${done} முடிந்தது`}
              </p>
            }
          />
        );
      })}
    </div>
  );
}

export default LevelPicker;

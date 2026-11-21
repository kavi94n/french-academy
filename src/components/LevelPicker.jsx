import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LevelCard from './LevelCard';
import { levels } from '../data/levels';
import { getLessonSummaries } from '../data/lesson-catalog';

// Grid of level cards + "start" button. Used on the home page and /cours.
// `progress` (optional) is the map from useProgress().
function LevelPicker({ progress }) {
  const [selectedLevel, setSelectedLevel] = useState(null);
  const navigate = useNavigate();

  return (
    <>
      <div className="levels-grid">
        {levels.map((item) => {
          const lessons = getLessonSummaries(item.level);
          const done = progress
            ? lessons.filter((lesson) => progress[`${item.level}-${lesson.id}`]).length
            : null;

          return (
            <LevelCard
              key={item.level}
              level={item.level}
              title={item.title}
              description={item.description}
              selected={selectedLevel === item.level}
              onSelect={() => setSelectedLevel(item.level)}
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

      {selectedLevel && (
        <div className="level-picker-action">
          <p className="selected-level-message">
            நீங்கள் தேர்ந்தெடுத்த நிலை: {selectedLevel}
          </p>
          <button
            type="button"
            className="primary-button"
            onClick={() => navigate(`/cours/${selectedLevel}`)}
          >
            {selectedLevel} பாடநெறியைத் தொடங்குங்கள் →
          </button>
        </div>
      )}
    </>
  );
}

export default LevelPicker;

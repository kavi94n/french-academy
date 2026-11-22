import { useState } from 'react';
import Flashcards from './Flashcards';
import Listening from './Listening';
import Matching from './Matching';
import Ordering from './Ordering';
import Pronunciation from './Pronunciation';
import Typing from './Typing';
import { isCleanItem, isOrderingItem } from '../../lib/exercises';

// Exercices variés générés à partir du vocabulaire de la leçon.
const EXERCISES = [
  { key: 'cards', label: '🃏 அட்டைகள்', Component: Flashcards, available: (v) => v.length > 0 },
  { key: 'match', label: '🔗 பொருத்துக', Component: Matching, available: (v) => v.length >= 3 },
  { key: 'listen', label: '👂 கேட்டு அறிக', Component: Listening, available: (v) => new Set(v.map((item) => item.ta)).size >= 4 },
  { key: 'type', label: '⌨️ எழுதுக', Component: Typing, available: (v) => v.some(isCleanItem) },
  { key: 'order', label: '🧩 வரிசைப்படுத்துக', Component: Ordering, available: (v) => v.some(isOrderingItem) },
  { key: 'speak', label: '🎙️ உச்சரிக்க', Component: Pronunciation, available: (v) => v.some(isCleanItem) }
];

function Practice({ vocabulary }) {
  const exercises = EXERCISES.filter((exercise) => exercise.available(vocabulary));
  const [active, setActive] = useState(exercises[0]?.key);
  const [round, setRound] = useState(0);
  if (exercises.length === 0) return null;
  const current = exercises.find((exercise) => exercise.key === active) ?? exercises[0];
  const { Component } = current;

  return (
    <section className="lesson-block practice">
      <h3>🎯 பயிற்சிகள்</h3>
      <div className="section-tabs practice-tabs" role="tablist" aria-label="பயிற்சி வகை">
        {exercises.map((exercise) => (
          <button
            key={exercise.key}
            type="button"
            role="tab"
            id={`practice-tab-${exercise.key}`}
            aria-selected={exercise.key === current.key}
            aria-controls="practice-panel"
            className={exercise.key === current.key ? 'active' : ''}
            onClick={() => {
              setActive(exercise.key);
              setRound(0);
            }}
          >
            {exercise.label}
          </button>
        ))}
      </div>
      <div id="practice-panel" role="tabpanel" aria-labelledby={`practice-tab-${current.key}`} className="practice-panel">
        <Component key={`${current.key}-${round}`} vocabulary={vocabulary} onRestart={() => setRound((r) => r + 1)} />
      </div>
    </section>
  );
}

export default Practice;

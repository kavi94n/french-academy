import { useEffect, useRef, useState } from 'react';
import Flashcards from './Flashcards';
import Listening from './Listening';
import Matching from './Matching';
import Ordering from './Ordering';
import Pronunciation from './Pronunciation';
import Typing from './Typing';
import { isCleanItem, isOrderingItem } from '../../lib/exercises';

// Exercices variés générés à partir du vocabulaire de la leçon.
// Chaque type a son icône et sa couleur (classe exercise-<clé>), toujours les mêmes dans l'application.
const EXERCISES = [
  { key: 'cards', icon: '🃏', label: 'அட்டைகள்', Component: Flashcards, available: (v) => v.length > 0 },
  { key: 'match', icon: '🔗', label: 'பொருத்துக', Component: Matching, available: (v) => v.length >= 3 },
  { key: 'listen', icon: '👂', label: 'கேட்டு அறிக', Component: Listening, available: (v) => new Set(v.map((item) => item.ta)).size >= 4 },
  { key: 'type', icon: '⌨️', label: 'எழுதுக', Component: Typing, available: (v) => v.some(isCleanItem) },
  { key: 'order', icon: '🧩', label: 'வரிசைப்படுத்துக', Component: Ordering, available: (v) => v.some(isOrderingItem) },
  { key: 'speak', icon: '🎙️', label: 'உச்சரிக்க', Component: Pronunciation, available: (v) => v.some(isCleanItem) }
];

// Haut de l'exercice juste sous l'en-tête fixe (90 px, comme scroll-margin-top dans App.css).
const HEADER_OFFSET = 90;

function scrollToPanel(panel) {
  const top = panel.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
  const smooth = !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  try {
    window.scrollTo({ top: Math.max(0, top), behavior: smooth ? 'smooth' : 'auto' });
  } catch {
    window.scrollTo(0, Math.max(0, top));
  }
}

function Practice({ vocabulary }) {
  const exercises = EXERCISES.filter((exercise) => exercise.available(vocabulary));
  const [active, setActive] = useState(exercises[0]?.key);
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState(0); // incrémenté à chaque choix de l'élève
  const panelRef = useRef(null);

  // Sur téléphone, l'exercice s'affiche sous la grille, hors de l'écran : après un choix, on y descend.
  // Le focus vient d'abord (sans défilement), puis on fait défiler la fenêtre nous-mêmes à l'image
  // suivante : sur iPhone, focus() après scrollIntoView() annulait le défilement.
  useEffect(() => {
    if (!picked || !panelRef.current) return undefined;
    const panel = panelRef.current;
    panel.focus?.({ preventScroll: true });
    const frame = window.requestAnimationFrame?.(() => scrollToPanel(panel));
    return () => frame && window.cancelAnimationFrame?.(frame);
  }, [picked]);

  if (exercises.length === 0) return null;
  const current = exercises.find((exercise) => exercise.key === active) ?? exercises[0];
  const { Component } = current;

  return (
    <section className="lesson-block practice">
      <h3>🎯 பயிற்சிகள்</h3>
      <p className="hint">ஒரு பயிற்சியைத் தேர்ந்தெடுக்க அதன் மேல் ஒருமுறை அழுத்துங்கள்.</p>
      <div className="exercise-picker" role="tablist" aria-label="பயிற்சி வகை">
        {exercises.map((exercise) => {
          const selected = exercise.key === current.key;
          return (
            <button
              key={exercise.key}
              type="button"
              role="tab"
              id={`practice-tab-${exercise.key}`}
              aria-selected={selected}
              aria-controls="practice-panel"
              className={`exercise-tile exercise-${exercise.key} ${selected ? 'active' : ''}`}
              onClick={() => {
                setActive(exercise.key);
                setRound(0);
                setPicked((value) => value + 1);
              }}
            >
              <span className="exercise-tile-icon" aria-hidden="true">{exercise.icon}</span>
              <span className="exercise-tile-label">{exercise.label}</span>
              <span className="exercise-tile-hint" aria-hidden="true">{selected ? '✓ இப்போது' : '👆 இங்கே அழுத்துங்கள்'}</span>
            </button>
          );
        })}
      </div>
      <div id="practice-panel" ref={panelRef} tabIndex={-1} role="tabpanel" aria-labelledby={`practice-tab-${current.key}`} className="practice-panel">
        <p className="practice-panel-title"><span aria-hidden="true">{current.icon}</span> {current.label}</p>
        <Component key={`${current.key}-${round}`} vocabulary={vocabulary} onRestart={() => setRound((r) => r + 1)} />
      </div>
    </section>
  );
}

export default Practice;

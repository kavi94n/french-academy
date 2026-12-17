import { useEffect, useState } from 'react';

// Les 4 étapes d'une leçon, toujours dans le même ordre : apprendre, les mots, s'entraîner, le quiz.
// Une barre fixe en haut montre où l'on est ; chaque étape finit par un gros bouton « étape suivante ».
// Tout le contenu reste sur la page : les boutons ne font que faire défiler.
const LESSON_STEPS = [
  { id: 'learn', icon: '📖', ta: 'கற்போம்' },
  { id: 'words', icon: '🗣️', ta: 'சொற்கள்' },
  { id: 'practice', icon: '🎯', ta: 'பயிற்சி' },
  { id: 'quiz', icon: '✍️', ta: 'வினாடி வினா' }
];

const stepAnchor = (id) => `lesson-step-${id}`;

function goTo(id) {
  const element = document.getElementById(stepAnchor(id));
  element?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
  element?.focus?.({ preventScroll: true });
}

export function LessonStepBar() {
  const [current, setCurrent] = useState(LESSON_STEPS[0].id);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setCurrent(visible[0].target.dataset.step);
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    LESSON_STEPS.forEach((step) => {
      const element = document.getElementById(stepAnchor(step.id));
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="lesson-stepbar" aria-label="பாடத்தின் படிகள்">
      <ol>
        {LESSON_STEPS.map((step, index) => (
          <li key={step.id}>
            <button
              type="button"
              className={current === step.id ? 'active' : ''}
              aria-current={current === step.id ? 'step' : undefined}
              onClick={() => goTo(step.id)}
            >
              <span className="lesson-step-number" aria-hidden="true">{index + 1}</span>
              <span aria-hidden="true">{step.icon}</span> {step.ta}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}

// Une étape : son ancre (pour la barre), son titre d'étape, son contenu, puis le bouton suivant.
export function LessonStep({ id, children }) {
  const index = LESSON_STEPS.findIndex((step) => step.id === id);
  const step = LESSON_STEPS[index];
  const next = LESSON_STEPS[index + 1];
  return (
    <div id={stepAnchor(id)} data-step={id} className="lesson-step" tabIndex={-1}>
      <p className="lesson-step-title">
        <span className="lesson-step-number" aria-hidden="true">{index + 1}</span> படி {index + 1} / {LESSON_STEPS.length}: {step.icon} {step.ta}
      </p>
      {children}
      {next && (
        <p className="lesson-step-next">
          <button type="button" className="primary-button cta-button" onClick={() => goTo(next.id)}>
            அடுத்த படி: {next.icon} {next.ta} →
          </button>
        </p>
      )}
    </div>
  );
}

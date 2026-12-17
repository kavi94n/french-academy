import { useEffect, useRef, useState } from 'react';
import ExamQuestion from './ExamQuestion';
import { LISTENING_TIMING, listeningPlays } from '../../data/exam-catalog';
import { answerKey, formatClock } from '../../lib/exams';
import { canSpeak, playRecording, primeAudio, primeSpeech, speakFrench, stopSpeaking } from '../../lib/speech';

// Durée maximale d'une lecture (sécurité si la fin de l'audio n'est jamais signalée) : environ
// 10 caractères par seconde, plus une marge.
function maxPlaySeconds(text) {
  return Math.ceil(text.length / 10) + 20;
}

const PHASE_LABEL = {
  read: '📖 கேள்விகளைப் படியுங்கள்',
  play: '🔊 கேளுங்கள்',
  pause: '⏸ இடைவேளை: பதில் எழுதலாம்',
  answer: '✍️ பதில்களை முடியுங்கள்'
};

// Compréhension de l'oral en MODE EXAMEN : déroulé automatique, document par document, comme le
// jour de l'examen. Pour chaque document : temps de lecture des questions, écoute(s) lancée(s)
// automatiquement (nombre fixé par l'exercice), pause entre deux écoutes, temps de réponse, puis le
// document suivant. Pas de pause manuelle, pas de retour en arrière, pas de changement de vitesse,
// pas de transcription. Les réponses restent modifiables tant que le document est affiché.
//
// Machine à états dans une référence (`step`) : toutes les transitions ont lieu dans des rappels
// (minuterie d'une seconde, fin d'audio, bouton), jamais pendant le rendu.
function ExamListening({ exercises, level, examId, audioUrlFor, answers, onAnswer, offsets, onFinished }) {
  const timing = LISTENING_TIMING[level] ?? LISTENING_TIMING.A1;
  const [view, setView] = useState({ index: -1, phase: 'read', left: 0, played: 0, unavailable: false });
  const step = useRef(view);
  const token = useRef(0); // ignore les fins d'audio d'une étape déjà dépassée
  const props = useRef({ exercises, level, audioUrlFor, onFinished, timing });
  useEffect(() => {
    props.current = { exercises, level, audioUrlFor, onFinished, timing };
  });

  function show(next) {
    step.current = next;
    setView(next);
  }

  function textOf(index) {
    return props.current.exercises[index].lines.map((line) => line.fr).join(' ');
  }

  function goTo(index) {
    token.current += 1;
    stopSpeaking();
    const { exercises: list, onFinished: finished, timing: t } = props.current;
    if (index >= list.length) {
      show({ ...step.current, index: list.length });
      finished();
      return;
    }
    // Aucun moyen de faire entendre ce document (ni enregistrement ni voix du navigateur) : on le
    // dit tout de suite et on montre son texte, avec le temps de lecture et de réponse.
    if (!props.current.audioUrlFor(index) && !canSpeak) {
      show({ index, phase: 'answer', left: t.read + t.answer, played: 0, unavailable: true });
      return;
    }
    show({ index, phase: 'read', left: t.read, played: 0, unavailable: false });
  }

  function afterPlay() {
    const current = step.current;
    const { exercises: list, timing: t } = props.current;
    const played = current.played + 1;
    if (played < listeningPlays(list[current.index])) show({ ...current, phase: 'pause', left: t.pause, played });
    else show({ ...current, phase: 'answer', left: t.answer, played });
  }

  // Une écoute : enregistrement réaliste s'il existe, sinon voix du navigateur (vitesse normale).
  function startPlay() {
    const current = step.current;
    const { audioUrlFor: urlFor, level: lvl, timing: t } = props.current;
    const url = urlFor(current.index);
    const text = textOf(current.index);
    if (!url && !canSpeak) {
      show({ ...current, phase: 'answer', left: t.answer + t.read, unavailable: true });
      return;
    }
    const mine = ++token.current;
    const ended = () => {
      if (mine !== token.current) return;
      token.current += 1;
      afterPlay();
    };
    show({ ...current, phase: 'play', left: maxPlaySeconds(text) });
    if (url) playRecording(url, { fallbackText: text, onEnd: ended });
    else speakFrench(text, { mode: 'normal', level: lvl, onEnd: ended });
  }

  // Une seconde de moins ; à zéro, l'étape suivante.
  function tick() {
    const current = step.current;
    if (current.index < 0 || current.index >= props.current.exercises.length) return;
    if (current.left > 1) {
      show({ ...current, left: current.left - 1 });
      return;
    }
    if (current.phase === 'read' || current.phase === 'pause') startPlay();
    else if (current.phase === 'play') {
      // Fin d'audio jamais signalée : on passe quand même à la suite.
      token.current += 1;
      stopSpeaking();
      afterPlay();
    } else goTo(current.index + 1);
  }

  useEffect(() => {
    const id = setInterval(() => tick(), 1000);
    return () => {
      clearInterval(id);
      stopSpeaking();
    };
    // La minuterie lit l'état dans des références : elle n'a pas besoin d'être recréée.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { index, phase, left, played, unavailable } = view;
  const exercise = exercises[index];

  if (index < 0) {
    return (
      <div className="lesson-block exam-exercise">
        <p>
          🎧 {exercises.length} ஆவணங்கள். ஒவ்வொன்றுக்கும்: முதலில் கேள்விகளைப் படிக்க நேரம், பிறகு ஆவணம் தானாக ஒலிக்கும்
          (பெரும்பாலும் இரண்டு முறை; சில ஆவணங்கள் ஒரே ஒரு முறை), பிறகு பதில் எழுத நேரம். இடைநிறுத்தவோ திரும்பிச் செல்லவோ முடியாது.
        </p>
        <p className="hint small">ஒலியை இயக்கி, ஹெட்ஃபோன் அணியுங்கள். அமைதியான இடத்தில் செய்யுங்கள்.</p>
        <button
          type="button"
          className="primary-button cta-button"
          onClick={() => {
            primeAudio();
            primeSpeech();
            goTo(0);
          }}
        >
          ▶ கேட்டலைத் தொடங்கு
        </button>
      </div>
    );
  }
  if (!exercise) return <p className="hint">✓ கேட்டல் பகுதி முடிந்தது.</p>;
  const plays = listeningPlays(exercise);

  return (
    <div className="lesson-block exam-exercise exam-listening" key={`${examId}-${index}`}>
      <h3>
        🎧 {index + 1} / {exercises.length}. <span lang="fr">{exercise.title.fr}</span>{' '}
        <span className="hint small">({exercise.title.ta})</span>
      </h3>
      <p className="hint">{exercise.situation}</p>
      <p className={`exam-listening-phase phase-${phase}`} role="status">
        {PHASE_LABEL[phase]} · {formatClock(left)}
        <span className="hint small">
          {' '}· கேட்டது: {Math.min(played + (phase === 'play' ? 1 : 0), plays)} / {plays}
          {plays === 1 ? ' (இந்த ஆவணம் ஒரே ஒரு முறை மட்டும்)' : ''}
        </span>
      </p>
      {unavailable && (
        <>
          <p className="hint error" role="alert">
            ⚠️ இந்தச் சாதனத்தில் பிரெஞ்சு ஒலியை இயக்க முடியவில்லை. இந்த ஆவணத்தின் எழுத்து வடிவைப் படித்துப் பதிலளியுங்கள் (இது உண்மையான தேர்வு நிலை அல்ல).
          </p>
          <ul className="skill-transcript">
            {exercise.lines.map((line, i) => (
              <li key={`${i}-${line.fr}`}>
                {line.who && <strong>{line.who} : </strong>}
                <span lang="fr">{line.fr}</span>
              </li>
            ))}
          </ul>
        </>
      )}
      {exercise.questions.map((question, q) => {
        const key = answerKey(index, q);
        return (
          <ExamQuestion
            key={key}
            number={offsets[index] + q + 1}
            question={question}
            value={answers[key]}
            checked={false}
            onChoose={(option) => onAnswer(key, option)}
          />
        );
      })}
      {unavailable && (
        <button type="button" className="secondary-button" onClick={() => goTo(index + 1)}>
          அடுத்த ஆவணம் →
        </button>
      )}
    </div>
  );
}

export default ExamListening;

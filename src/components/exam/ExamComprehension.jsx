import { useCallback, useEffect, useRef, useState } from 'react';
import ExamListening from './ExamListening';
import ExamQuestion from './ExamQuestion';
import ExamTimer from './ExamTimer';
import SpeechModeSelector from '../SpeechModeSelector';
import { answerKey, countCorrect, toSectionPoints } from '../../lib/exams';
import { examAudioId, examAudioUrl, loadExamAudio } from '../../lib/exam-audio';
import { canSpeak, playRecording, speakFrench, stopSpeaking } from '../../lib/speech';

// Écoute d'un document en MODE ENTRAÎNEMENT : réécoute libre, vitesse réglable ; la transcription
// et sa traduction apparaissent à la correction (ou tout de suite sans aucune voix disponible).
// `audioUrl` : enregistrement réaliste (voix multiples, ambiance) quand il existe ; sinon la voix
// du navigateur lit le texte.
function ListenBlock({ exercise, level, checked, audioUrl }) {
  const [plays, setPlays] = useState(0);
  const text = exercise.lines.map((line) => line.fr).join(' ');
  const canListen = canSpeak || Boolean(audioUrl);
  const showTranscript = checked || !canListen;
  return (
    <>
      {canListen && (
        <p>
          <button
            type="button"
            className="primary-button listen-button"
            onClick={() => {
              stopSpeaking();
              if (audioUrl) playRecording(audioUrl, { fallbackText: text });
              else speakFrench(text, { level });
              setPlays((n) => n + 1);
            }}
          >
            🔊 {plays === 0 ? 'கேளுங்கள்' : 'மீண்டும் கேளுங்கள்'}
          </button>{' '}
          <span className="hint small">கேட்ட முறை: {plays} (பயிற்சி முறை: வரம்பு இல்லை)</span>
        </p>
      )}
      {!canListen && !checked && (
        <p className="hint">இந்த உலாவியில் பிரெஞ்சுக் குரல் இல்லை: கீழே உள்ள எழுத்து வடிவைப் படியுங்கள்.</p>
      )}
      {showTranscript && <Transcript exercise={exercise} withTamil={checked} />}
    </>
  );
}

function Transcript({ exercise, withTamil }) {
  return (
    <ul className="skill-transcript">
      {exercise.lines.map((line, index) => (
        <li key={`${index}-${line.fr}`}>
          {line.who && <strong>{line.who} : </strong>}
          <span lang="fr">{line.fr}</span>
          {withTamil && (
            <>
              <br />
              <span className="hint">{line.ta}</span>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

function ExerciseHeading({ sectionKey, exercise, index }) {
  return (
    <>
      <h3>
        {sectionKey === 'co' ? '🎧' : '📄'} {index + 1}. <span lang="fr">{exercise.title.fr}</span>{' '}
        <span className="hint small">({exercise.title.ta})</span>
      </h3>
      <p className="hint">{exercise.situation}</p>
    </>
  );
}

function WrittenDocument({ exercise }) {
  return (
    <article className="skill-document" lang="fr">
      <p className="skill-document-kind">{exercise.document.kind}</p>
      {exercise.document.title && <h4>{exercise.document.title}</h4>}
      {exercise.document.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    </article>
  );
}

// Correction détaillée d'une épreuve déjà remise (fin du mode examen) : documents, transcriptions
// et traductions, bonnes réponses et explications tamoules.
export function ComprehensionReview({ sectionKey, exercises, answers }) {
  const offsets = exerciseOffsets(exercises);
  const { score, total } = countCorrect(exercises, answers);
  return (
    <>
      <p role="status">சரியான விடைகள்: <strong>{score} / {total}</strong> · <strong>{toSectionPoints(score, total)} / 25</strong></p>
      {exercises.map((exercise, e) => (
        <div className="lesson-block exam-exercise" key={exercise.title.fr}>
          <ExerciseHeading sectionKey={sectionKey} exercise={exercise} index={e} />
          {sectionKey === 'co' ? <Transcript exercise={exercise} withTamil /> : <WrittenDocument exercise={exercise} />}
          {exercise.questions.map((question, q) => (
            <ExamQuestion key={answerKey(e, q)} number={offsets[e] + q + 1} question={question} value={answers[answerKey(e, q)]} checked onChoose={() => {}} />
          ))}
        </div>
      ))}
    </>
  );
}

// Numéro de la première question de chaque exercice (numérotation continue dans l'épreuve).
function exerciseOffsets(exercises) {
  return exercises.map((_, e) => exercises.slice(0, e).reduce((sum, item) => sum + item.questions.length, 0));
}

// Épreuve de compréhension (oral ou écrits).
// - training : tous les exercices, une remise, puis la correction détaillée et la note sur 25 ;
// - exam : écoute automatique document par document (oral), chronomètre qui remet l'épreuve à
//   zéro, aucune correction avant la fin de l'examen.
// onDone(points, answers).
function ExamComprehension({ sectionKey, exercises, level, examId, minutes, mode = 'training', onDone }) {
  const exam = mode === 'exam';
  const [answers, setAnswers] = useState({});
  const [recorded, setRecorded] = useState(() => new Set());
  const [checked, setChecked] = useState(false);
  const [listeningDone, setListeningDone] = useState(false);
  const [audioReady, setAudioReady] = useState(false);
  useEffect(() => {
    if (sectionKey !== 'co') return undefined;
    let active = true;
    loadExamAudio().then((ids) => {
      if (!active) return;
      setRecorded(ids);
      setAudioReady(true);
    });
    return () => {
      active = false;
    };
  }, [sectionKey]);

  const { score, total } = countCorrect(exercises, answers);
  const answered = Object.keys(answers).length;
  const unanswered = total - answered;
  const offsets = exerciseOffsets(exercises);
  const audioUrlFor = useCallback(
    (e) => (recorded.has(examAudioId(level, examId, e)) ? examAudioUrl(examAudioId(level, examId, e)) : null),
    [recorded, level, examId]
  );
  // Les réponses sont aussi gardées dans une référence : la remise automatique (fin du temps) lit
  // toujours les dernières réponses données.
  const latest = useRef({});
  const submitted = useRef(false);
  const choose = useCallback((key, option) => {
    latest.current = { ...latest.current, [key]: option };
    setAnswers(latest.current);
  }, []);

  // Remise : en mode examen, la note part directement (pas de correction affichée).
  const submit = useCallback(() => {
    stopSpeaking();
    if (!exam) {
      setChecked(true);
      return;
    }
    if (submitted.current) return;
    submitted.current = true;
    const result = countCorrect(exercises, latest.current);
    onDone(toSectionPoints(result.score, result.total), latest.current);
  }, [exam, exercises, onDone]);

  if (exam && sectionKey === 'co') {
    return (
      <>
        <ExamTimer minutes={minutes} onExpire={submit} answered={answered} questions={total} />
        {!audioReady ? (
          <p className="page-loading">ஒலிக் கோப்புகளை ஏற்றுகிறது...</p>
        ) : !listeningDone ? (
          <ExamListening
            exercises={exercises}
            level={level}
            examId={examId}
            audioUrlFor={audioUrlFor}
            answers={answers}
            onAnswer={choose}
            offsets={offsets}
            onFinished={() => setListeningDone(true)}
          />
        ) : (
          <div className="lesson-block">
            <p>✓ எல்லா ஆவணங்களும் ஒலித்து முடிந்தன. {unanswered > 0 ? `பதிலளிக்காத கேள்விகள்: ${unanswered}.` : ''}</p>
            <button type="button" className="primary-button" onClick={submit}>இந்தப் பகுதியைச் சமர்ப்பி</button>
          </div>
        )}
      </>
    );
  }

  return (
    <>
      {!checked && <ExamTimer minutes={minutes} onExpire={exam ? submit : undefined} answered={answered} questions={total} />}
      {sectionKey === 'co' && canSpeak && !checked && <SpeechModeSelector level={level} />}
      {exercises.map((exercise, e) => (
        <div className="lesson-block exam-exercise" key={exercise.title.fr}>
          <ExerciseHeading sectionKey={sectionKey} exercise={exercise} index={e} />
          {sectionKey === 'co' ? (
            <ListenBlock exercise={exercise} level={level} checked={checked} audioUrl={audioUrlFor(e)} />
          ) : (
            <WrittenDocument exercise={exercise} />
          )}
          {exercise.questions.map((question, q) => {
            const key = answerKey(e, q);
            return (
              <ExamQuestion
                key={key}
                number={offsets[e] + q + 1}
                question={question}
                value={answers[key]}
                checked={checked}
                onChoose={(option) => choose(key, option)}
              />
            );
          })}
        </div>
      ))}
      {!checked ? (
        <>
          {unanswered > 0 && <p className="hint">பதிலளிக்காத கேள்விகள்: {unanswered} (அவை தவறாகக் கணக்கிடப்படும்)</p>}
          <button type="button" className="primary-button" onClick={submit}>
            இந்தப் பகுதியைச் சமர்ப்பி
          </button>
        </>
      ) : (
        <div className="lesson-block exam-section-score" role="status">
          <p>
            சரியான விடைகள்: <strong>{score} / {total}</strong> · இந்தப் பகுதியின் மதிப்பெண்:{' '}
            <strong>{toSectionPoints(score, total)} / 25</strong>
          </p>
          <button type="button" className="primary-button" onClick={() => onDone(toSectionPoints(score, total), answers)}>
            அடுத்த பகுதி →
          </button>
        </div>
      )}
    </>
  );
}

export default ExamComprehension;

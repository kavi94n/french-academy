import { useState } from 'react';
import ExamDialogue from './ExamDialogue';
import SelfGrid from './SelfGrid';
import Recorder from '../skills/Recorder';
import { gridPoints } from '../../lib/exams';

// Production orale : les parties de l'épreuve individuelle, chacune avec un enregistrement local
// pour se réécouter ; ensuite, les modèles et la grille d'auto-évaluation.
// Mode examen : pas de modèle pendant l'épreuve ; l'auto-évaluation (modèles + grille) se fait à
// la fin de l'examen (`gradeOnly`). onDone(points) ; points vaut null quand elle est reportée.
function ExamSpeaking({ parts, grid, format, mode = 'training', gradeOnly = false, onDone }) {
  const exam = mode === 'exam';
  const [finished, setFinished] = useState(gradeOnly);
  const [grades, setGrades] = useState({});
  const points = gridPoints(grid, grades);

  return (
    <>
      {!gradeOnly && <p className="hint">
        உண்மையான தேர்வில் இது இரண்டு தேர்வாளர்கள் முன் நடக்கும் தனி நேர்காணல்: சுமார் {format.duration} நிமிடம், {format.prep} நிமிடத் தயாரிப்புடன். இங்கே ஒவ்வொரு பகுதியையும் சத்தமாகப் பேசிப் பதிவு செய்து, மீண்டும் கேளுங்கள்.
      </p>}
      {parts.map((part, p) => (
        <div className="lesson-block exam-exercise" key={part.title.fr}>
          <h3>🗣️ {p + 1}. <span lang="fr">{part.title.fr}</span> <span className="hint small">({part.title.ta})</span></h3>
          <p>{part.task.ta}</p>
          <p lang="fr" className="hint"><em>{part.task.fr}</em></p>
          {part.cues && (
            <ul className="exam-cues" lang="fr">
              {part.cues.map((cue) => <li key={cue}>{cue}</li>)}
            </ul>
          )}
          {!gradeOnly && (part.dialogue ? <ExamDialogue steps={part.dialogue} /> : <Recorder />)}
          {finished && (
            <>
              <h4>💬 மாதிரி</h4>
              <ul className="skill-transcript">
                {part.model.map((line) => (
                  <li key={line.fr}>
                    <span lang="fr">{line.fr}</span>
                    <br />
                    <span className="hint">{line.ta}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      ))}
      {!finished && exam ? (
        <button type="button" className="primary-button" onClick={() => onDone(null)}>
          பேசி முடித்தேன் →
        </button>
      ) : !finished ? (
        <button type="button" className="primary-button" onClick={() => setFinished(true)}>
          பேசி முடித்தேன்: மாதிரியையும் மதிப்பீட்டையும் காட்டு
        </button>
      ) : (
        <>
          <SelfGrid name="po" grid={grid} answers={grades} onChange={setGrades} />
          <button type="button" className="primary-button" disabled={points === null} onClick={() => onDone(points)}>
            முடிவைக் காட்டு →
          </button>
        </>
      )}
    </>
  );
}

export default ExamSpeaking;

import { useEffect, useRef, useState } from 'react';
import ExamTimer from './ExamTimer';
import SelfGrid from './SelfGrid';
import { countWords } from '../../lib/skills';
import { gridPoints } from '../../lib/exams';

// Production écrite : les tâches du niveau (formulaire ou texte), avec compteur de mots ; une fois
// terminé, les modèles et la grille d'auto-évaluation. Rien n'est envoyé ni enregistré, sauf la
// note estimée à la fin de l'examen.
// Mode examen : le chronomètre ferme l'épreuve et l'auto-évaluation est reportée à la fin de
// l'examen (`gradeOnly` : même composant, textes déjà écrits, modèles et grille).
// onDone(points, texts) ; points vaut null quand l'évaluation est reportée.
function ExamWriting({ tasks, grid, minutes, mode = 'training', gradeOnly = false, initialTexts, onDone }) {
  const exam = mode === 'exam';
  const [texts, setTexts] = useState(() => initialTexts ?? {});
  const [finished, setFinished] = useState(gradeOnly);
  const latest = useRef(texts);
  useEffect(() => {
    latest.current = texts;
  }, [texts]);
  const handedIn = useRef(false);
  const handIn = () => {
    if (handedIn.current) return;
    handedIn.current = true;
    onDone(null, latest.current);
  };
  const [grades, setGrades] = useState({});
  const points = gridPoints(grid, grades);

  return (
    <>
      {!finished && <ExamTimer minutes={minutes} onExpire={exam ? handIn : undefined} />}
      {gradeOnly && <p className="hint">✍️ நீங்கள் எழுதியதை மாதிரியுடன் ஒப்பிட்டு, கீழே உள்ள கட்டத்தின் மூலம் மதிப்பிடுங்கள்.</p>}
      {tasks.map((task, t) => {
        const words = countWords(texts[t] ?? '');
        return (
          <div className="lesson-block exam-exercise" key={task.title.fr}>
            <h3>✍️ {t + 1}. <span lang="fr">{task.title.fr}</span> <span className="hint small">({task.title.ta})</span></h3>
            <p>{task.task.ta}</p>
            <p lang="fr" className="hint"><em>{task.task.fr}</em></p>
            {task.fields ? (
              <div className="exam-form" lang="fr">
                {task.fields.map((field, f) => (
                  <label key={field.fr}>
                    {field.fr} <span className="hint small">({field.ta})</span>
                    <input
                      type="text"
                      value={texts[`${t}-${f}`] ?? ''}
                      disabled={finished}
                      onChange={(event) => setTexts((prev) => ({ ...prev, [`${t}-${f}`]: event.target.value }))}
                    />
                  </label>
                ))}
              </div>
            ) : (
              <>
                <label htmlFor={`exam-writing-${t}`} className="hint">உங்கள் உரை (பிரெஞ்சில்) · குறைந்தது {task.minWords} சொற்கள்</label>
                <textarea
                  id={`exam-writing-${t}`}
                  lang="fr"
                  rows={8}
                  className="skill-textarea"
                  value={texts[t] ?? ''}
                  disabled={finished}
                  onChange={(event) => setTexts((prev) => ({ ...prev, [t]: event.target.value }))}
                />
                <p className={`hint ${words === 0 ? '' : words >= task.minWords ? 'success' : 'error'}`}>சொற்கள்: {words}</p>
              </>
            )}
            {finished && (
              <>
                <h4>💬 மாதிரி</h4>
                <article className="skill-document" lang="fr">
                  {task.model.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </article>
                <p className="hint">{task.model.ta}</p>
              </>
            )}
          </div>
        );
      })}
      <p className="hint small">நீங்கள் எழுதியவை இந்தப் பக்கத்தில் மட்டுமே இருக்கும்; அவை அனுப்பப்படுவதோ சேமிக்கப்படுவதோ இல்லை.</p>
      {!finished && exam ? (
        <button type="button" className="primary-button" onClick={handIn}>
          எழுதி முடித்தேன்: அடுத்த பகுதி →
        </button>
      ) : !finished ? (
        <button type="button" className="primary-button" onClick={() => setFinished(true)}>
          எழுதி முடித்தேன்: மாதிரியையும் மதிப்பீட்டையும் காட்டு
        </button>
      ) : (
        <>
          <SelfGrid name="pe" grid={grid} answers={grades} onChange={setGrades} />
          <button type="button" className="primary-button" disabled={points === null} onClick={() => onDone(points, texts)}>
            அடுத்த பகுதி →
          </button>
        </>
      )}
    </>
  );
}

export default ExamWriting;

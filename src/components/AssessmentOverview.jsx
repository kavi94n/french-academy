import { Link } from 'react-router-dom';
import { EXAM_SECTIONS } from '../data/exam-catalog';
import { examSummary, skillSummary, stagesPassed, strengths } from '../lib/assessment-summary';

// Épreuve → section des unités de compétences (pages/Skills.jsx : id « skill-<clé> »).
const SKILL_ANCHOR = { co: 'co', ce: 'ce', pe: 'ee', po: 'eo' };

function sectionLabel(key) {
  const section = EXAM_SECTIONS.find((item) => item.key === key);
  return `${section.icon} ${section.fr} (${section.ta})`;
}

// Bilan des évaluations dans le tableau de bord : niveau par épreuve, point fort et point à
// travailler, examens blancs, tests d'étape validés pour le niveau visé.
function AssessmentOverview({ results, error, loading, level }) {
  const skills = skillSummary(results);
  const highlight = strengths(skills);
  const exams = examSummary(results);
  const stages = stagesPassed(results, level);

  return (
    <div className="lesson-block assessment-overview">
      <h3>📊 என் மதிப்பீடுகள்</h3>
      {error && <p className="hint error" role="alert">மதிப்பீட்டு முடிவுகளை ஏற்ற முடியவில்லை. சிறிது நேரம் கழித்து மீண்டும் முயலுங்கள்.</p>}
      {!error && !loading && results.length === 0 && (
        <p className="hint">
          இன்னும் எந்த மதிப்பீடும் இல்லை. ஒரு <Link to={`/cours/${level}/competences`}>திறன் பயிற்சி</Link> அல்லது{' '}
          <Link to={`/cours/${level}/examen-blanc/1`}>மாதிரித் தேர்வு</Link> செய்து உங்கள் நிலையை அறியுங்கள்.
        </p>
      )}
      {results.length > 0 && (
        <>
          <h4>பகுதி வாரியாக</h4>
          <ul className="skill-summary">
            {skills.map((item) => (
              <li key={item.key}>
                <span>
                  {sectionLabel(item.key)}
                  {(item.key === 'pe' || item.key === 'po') && <span className="hint small"> · சுய மதிப்பீடு</span>}
                </span>
                {item.percent === null ? (
                  <span className="hint">இன்னும் முடிவு இல்லை</span>
                ) : (
                  <>
                    <div className="progress-bar" aria-hidden="true">
                      <div className="progress-bar-fill" style={{ width: `${item.percent}%` }} />
                    </div>
                    <span>{item.percent}%</span>
                  </>
                )}
              </li>
            ))}
          </ul>
          {highlight && (
            <p className="hint" role="status">
              💪 வலுவான பகுதி: <strong>{sectionLabel(highlight.best.key)}</strong> ({highlight.best.percent}%) · 🎯 மேம்படுத்த வேண்டியது:{' '}
              <strong>{sectionLabel(highlight.weakest.key)}</strong> ({highlight.weakest.percent}%) ·{' '}
              <Link to={`/cours/${level}/competences#skill-${SKILL_ANCHOR[highlight.weakest.key]}`}>{level} பயிற்சிகள் →</Link>
            </p>
          )}
          <p className="hint small">ஒவ்வொரு பயிற்சியின் கடைசி முயற்சியை வைத்துக் கணக்கிடப்படுகிறது. எழுத்து, பேச்சு மதிப்பெண்கள் உங்கள் சுய மதிப்பீடு.</p>

          <h4>மாதிரித் தேர்வுகள் (DELF வகை)</h4>
          {exams.length === 0 ? (
            <p className="hint">
              இன்னும் மாதிரித் தேர்வு இல்லை. <Link to={`/cours/${level}/examen-blanc/1`}>{level} மாதிரித் தேர்வைத் தொடங்குங்கள் →</Link>
            </p>
          ) : (
            <table className="exam-table">
              <thead>
                <tr>
                  <th scope="col">நிலை</th>
                  <th scope="col">சிறந்த மதிப்பெண்</th>
                  <th scope="col">கடைசி மதிப்பெண்</th>
                  <th scope="col">முயற்சிகள்</th>
                </tr>
              </thead>
              <tbody>
                {exams.map((exam) => (
                  <tr key={exam.level}>
                    <th scope="row">
                      <Link to={`/cours/${exam.level}/examen-blanc/1`}>{exam.level}</Link> {exam.passed ? '✅' : ''}
                    </th>
                    <td>{exam.best.score} / {exam.best.total}</td>
                    <td>{exam.latest.score} / {exam.latest.total}</td>
                    <td>{exam.attempts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <h4>படிநிலைத் தேர்வுகள் · {level}</h4>
          <p>
            {stages.passed} / {stages.total} படிநிலைகள் தேர்ச்சி பெற்றன{' '}
            <Link to={`/cours/${level}`} className="hint">({level} பாடங்கள் →)</Link>
          </p>
        </>
      )}
    </div>
  );
}

export default AssessmentOverview;

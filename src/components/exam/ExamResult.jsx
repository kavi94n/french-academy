import { Link } from 'react-router-dom';
import { EXAM_PASS_POINTS, EXAM_SECTIONS, SECTION_MIN_POINTS, SECTION_POINTS } from '../../data/exam-catalog';
import { examOutcome } from '../../lib/exams';

// Bilan de l'examen blanc : note par épreuve, total, verdict selon la règle du DELF, état de
// l'enregistrement. Les productions sont marquées comme auto-évaluées.
// `sections` : épreuves passées (toutes, ou une seule en entraînement ciblé).
function ExamResult({ level, points, sections, saveState, onRestart }) {
  const shown = EXAM_SECTIONS.filter((section) => !sections || sections.includes(section.key));
  const complete = shown.length === EXAM_SECTIONS.length;
  const { total, passed } = examOutcome(Object.fromEntries(shown.map((section) => [section.key, points[section.key] ?? 0])));
  return (
    <div className="lesson-block exam-result">
      <h2>📊 உங்கள் முடிவு</h2>
      <table className="exam-table">
        <thead>
          <tr>
            <th scope="col">பகுதி</th>
            <th scope="col">மதிப்பெண்</th>
          </tr>
        </thead>
        <tbody>
          {shown.map((section) => (
            <tr key={section.key} className={points[section.key] < SECTION_MIN_POINTS ? 'error' : ''}>
              <th scope="row">
                {section.icon} <span lang="fr">{section.fr}</span> <span className="hint small">({section.ta})</span>
                {section.grading === 'self' && <span className="hint small"> · சுய மதிப்பீடு</span>}
              </th>
              <td>{points[section.key]} / {SECTION_POINTS}</td>
            </tr>
          ))}
          <tr>
            <th scope="row">மொத்தம்</th>
            <td><strong>{total} / {shown.length * SECTION_POINTS}</strong></td>
          </tr>
        </tbody>
      </table>
      {complete && <p className={`hint ${passed ? 'success' : 'error'}`} role="status">
        {passed
          ? `🎉 ${total}/100: DELF தேர்ச்சி விதியின்படி இந்த மாதிரித் தேர்வில் தேர்ச்சி நிலையை அடைந்தீர்கள்.`
          : total >= EXAM_PASS_POINTS
            ? `${total}/100: மொத்தம் போதுமானது, ஆனால் ஒரு பகுதியில் ${SECTION_MIN_POINTS}/25 க்குக் குறைவு. உண்மையான தேர்வில் இது தோல்விக்குக் காரணமாகும்.`
            : `${total}/100: தேர்ச்சிக்கு ${EXAM_PASS_POINTS}/100 தேவை. பலவீனமான பகுதிகளை மீண்டும் பயிற்சி செய்யுங்கள்.`}
      </p>}
      {!complete && (
        <p className="hint" role="status">
          ஒரு பகுதி மட்டும்: {points[shown[0]?.key] ?? 0}/25 {(points[shown[0]?.key] ?? 0) < SECTION_MIN_POINTS ? `(உண்மையான தேர்வில் ${SECTION_MIN_POINTS}/25 க்குக் குறைவு நீக்கப்படும்)` : ''}
        </p>
      )}
      <p className="hint small">
        கேட்டல், வாசிப்புப் பகுதிகள் தானாகத் திருத்தப்பட்டன. எழுத்து, பேச்சுப் பகுதிகளின் மதிப்பெண் உங்கள் சுய மதிப்பீடு மட்டுமே. இது ஒரு பயிற்சித் தேர்வு: உண்மையான DELF முடிவை இது உறுதியளிக்காது.
      </p>
      {saveState === 'login' && (
        <p className="hint">உங்கள் முடிவைச் சேமிக்க <Link to="/connexion">உள்நுழையுங்கள்</Link>.</p>
      )}
      {saveState === 'partial' && <p className="hint">ஒரு பகுதி மட்டும் செய்ததால் இந்த முடிவு சேமிக்கப்படவில்லை.</p>}
      {saveState === 'saving' && <p className="hint">சேமிக்கிறது...</p>}
      {saveState === 'saved-device' && <p className="hint success">✓ இந்த முயற்சி இந்தச் சாதனத்தில் சேமிக்கப்பட்டது.</p>}
      {saveState === 'saved' && <p className="hint success">✓ இந்த முயற்சி உங்கள் கணக்கில் சேமிக்கப்பட்டது.</p>}
      {saveState === 'limit' && <p className="hint error">இன்றைய முயற்சிகளின் வரம்பை அடைந்துவிட்டீர்கள். நாளை மீண்டும் முயலுங்கள்.</p>}
      {saveState === 'error' && <p className="hint error">சேமிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.</p>}
      <p>
        <button type="button" className="secondary-button" onClick={onRestart}>மீண்டும் தொடங்கு</button>{' '}
        <Link to={`/cours/${level}`} className="primary-button">{level} பாடங்களுக்குத் திரும்பு</Link>
      </p>
    </div>
  );
}

export default ExamResult;

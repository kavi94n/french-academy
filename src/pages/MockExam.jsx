import { Suspense, use, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import LevelLock from '../components/LevelLock';
import ExamComprehension, { ComprehensionReview } from '../components/exam/ExamComprehension';
import ExamResult from '../components/exam/ExamResult';
import ExamSpeaking from '../components/exam/ExamSpeaking';
import ExamWriting from '../components/exam/ExamWriting';
import {
  EXAM_FORMAT,
  EXAM_MODES,
  EXAM_PASS_POINTS,
  EXAM_SECTIONS,
  SECTION_MIN_POINTS,
  examRef
} from '../data/exam-catalog';
import { loadExams } from '../data/exam-loader';
import { useAuth } from '../hooks/useAuth';
import { useLevelAccess } from '../hooks/useLevelAccess';
import { saveAssessmentResult } from '../lib/assessments';
import { isBetaMode } from '../lib/beta';
import { saveGuestAssessment } from '../lib/guest-progress';
import { examOutcome, examSkillScores } from '../lib/exams';
import NotFound from './NotFound';

const ALL = 'all';

// Présentation de l'examen : les 4 épreuves, leur durée, la règle de réussite, l'avertissement,
// puis le choix du mode (examen ou entraînement) et de l'épreuve (examen complet ou une seule).
function ExamIntro({ niveau, exam, onStart }) {
  const format = EXAM_FORMAT[niveau];
  const [mode, setMode] = useState('exam');
  const [only, setOnly] = useState(ALL);
  return (
    <>
      <p>{exam.intro}</p>
      <p className="note" role="note">
        ⚠️ இது பயிற்சிக்காக நாங்கள் உருவாக்கிய மாதிரித் தேர்வு; அதிகாரப்பூர்வ DELF தேர்வுத் தாள் அல்ல. அதன் அமைப்பும் நேரமும் France Éducation international வெளியிட்ட DELF {niveau} (tout public) தேர்வு முறையைப் பின்பற்றுகின்றன. இதில் தேர்ச்சி பெறுவது உண்மையான தேர்வில் வெற்றியை உறுதி செய்யாது.
      </p>
      <table className="exam-table">
        <thead>
          <tr>
            <th scope="col">பகுதி</th>
            <th scope="col">நேரம்</th>
            <th scope="col">மதிப்பெண்</th>
          </tr>
        </thead>
        <tbody>
          {EXAM_SECTIONS.map((section) => (
            <tr key={section.key}>
              <th scope="row">
                {section.icon} <span lang="fr">{section.fr}</span> <span className="hint small">({section.ta})</span>
              </th>
              <td>
                {section.key === 'po'
                  ? `${format.po.duration} நிமிடம் (+ ${format.po.prep} நிமிடத் தயாரிப்பு)`
                  : `${format[section.key]} நிமிடம்`}
              </td>
              <td>/ 25</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="hint">
        தேர்ச்சி விதி: மொத்தம் 100க்கு குறைந்தது {EXAM_PASS_POINTS}, ஒவ்வொரு பகுதியிலும் குறைந்தது 25க்கு {SECTION_MIN_POINTS}. கேட்டல், வாசிப்புப் பகுதிகள் தானாகத் திருத்தப்படும்; எழுத்து, பேச்சுப் பகுதிகளை மாதிரியுடன் ஒப்பிட்டு நீங்களே ஒரு கட்டத்தின் மூலம் மதிப்பிடுவீர்கள் (இது மதிப்பீட்டுக்கான வழிகாட்டி மட்டுமே, அதிகாரப்பூர்வ நடுவர் மதிப்பீடு அல்ல).
      </p>

      <fieldset className="exam-choice">
        <legend>முறையைத் தேர்ந்தெடுங்கள்</legend>
        {EXAM_MODES.map((item) => (
          <label key={item.key} className={`exam-choice-option ${mode === item.key ? 'selected' : ''}`}>
            <input type="radio" name="exam-mode" value={item.key} checked={mode === item.key} onChange={() => setMode(item.key)} />
            <span>
              <strong>{item.icon} <span lang="fr">{item.fr}</span> ({item.ta})</strong>
              <br />
              <span className="hint small">{item.hint}</span>
            </span>
          </label>
        ))}
      </fieldset>

      <fieldset className="exam-choice">
        <legend>எந்தப் பகுதி?</legend>
        <label className={`exam-choice-option ${only === ALL ? 'selected' : ''}`}>
          <input type="radio" name="exam-only" value={ALL} checked={only === ALL} onChange={() => setOnly(ALL)} />
          <span><strong>📚 <span lang="fr">Examen complet</span> (முழுத் தேர்வு: 4 பகுதிகளும்)</strong></span>
        </label>
        {EXAM_SECTIONS.map((section) => (
          <label key={section.key} className={`exam-choice-option ${only === section.key ? 'selected' : ''}`}>
            <input type="radio" name="exam-only" value={section.key} checked={only === section.key} onChange={() => setOnly(section.key)} />
            <span>{section.icon} <span lang="fr">{section.fr}</span> <span className="hint small">({section.ta})</span></span>
          </label>
        ))}
      </fieldset>
      {only !== ALL && <p className="hint small">ஒரு பகுதி மட்டும் செய்தால், முடிவு உங்கள் கணக்கில் சேமிக்கப்படாது (முழுத் தேர்வு மட்டுமே சேமிக்கப்படும்).</p>}

      <button
        type="button"
        className="primary-button cta-button"
        onClick={() => onStart({ mode, sections: only === ALL ? EXAM_SECTIONS.map((s) => s.key) : [only] })}
      >
        தேர்வைத் தொடங்கு
      </button>
    </>
  );
}

function ExamContent({ niveau, examId }) {
  const exams = use(loadExams(niveau));
  const { user } = useAuth();
  // step : -1 présentation ; 0..n-1 épreuves ; 'grade' auto-évaluation différée (mode examen) ;
  // 'result' bilan.
  const [step, setStep] = useState(-1);
  const [plan, setPlan] = useState({ mode: 'exam', sections: EXAM_SECTIONS.map((s) => s.key) });
  const [points, setPoints] = useState({});
  const [answers, setAnswers] = useState({});
  const [texts, setTexts] = useState({});
  const [graded, setGraded] = useState({});
  const [saveState, setSaveState] = useState('');
  const [attempt, setAttempt] = useState(0);
  const startedAt = useRef(0);
  const topRef = useRef(null);

  useEffect(() => {
    if (step !== -1) topRef.current?.scrollIntoView?.({ block: 'start' });
  }, [step]);

  if (!exams) {
    return <p className="hint error" role="alert">தேர்வை ஏற்ற முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயலுங்கள்.</p>;
  }
  const exam = exams.find((item) => item.id === Number(examId));
  if (!exam) return <NotFound />;
  const format = EXAM_FORMAT[niveau];
  const sections = plan.sections.map((key) => EXAM_SECTIONS.find((s) => s.key === key));
  const section = typeof step === 'number' && step >= 0 ? sections[step] : null;
  const complete = plan.sections.length === EXAM_SECTIONS.length;
  const examMode = plan.mode === 'exam';
  // Épreuves de production dont l'auto-évaluation reste à faire (mode examen).
  const toGrade = plan.sections.filter((key) => (key === 'pe' || key === 'po') && points[key] === null);

  // Fin de l'examen : un examen COMPLET est enregistré (détail par épreuve) ; « réussi » est
  // recalculé par le serveur avec la même règle (50 % et 20 % par épreuve).
  async function finish(finalPoints) {
    setPoints(finalPoints);
    setStep('result');
    if (!complete) {
      setSaveState('partial');
      return;
    }
    const { total } = examOutcome(finalPoints);
    const durationSeconds = Math.min(36000, Math.max(0, Math.round((Date.now() - startedAt.current) / 1000)));
    const attempt = {
      kind: 'level_exam',
      level: niveau,
      ref: examRef(niveau, exam.id),
      score: total,
      total: 100,
      skillScores: examSkillScores(finalPoints),
      durationSeconds
    };
    if (!user) {
      // Bêta publique : tentative gardée dans ce navigateur.
      setSaveState(isBetaMode() ? (saveGuestAssessment(attempt).error ? 'error' : 'saved-device') : 'login');
      return;
    }
    setSaveState('saving');
    const { error, limitReached } = await saveAssessmentResult(attempt);
    if (limitReached) setSaveState('limit');
    else setSaveState(error ? 'error' : 'saved');
  }

  function sectionDone(key, value, detail) {
    const next = { ...points, [key]: value };
    setPoints(next);
    if (key === 'co' || key === 'ce') setAnswers((prev) => ({ ...prev, [key]: detail ?? {} }));
    if (key === 'pe' && detail) setTexts(detail);
    if (step < sections.length - 1) {
      setStep(step + 1);
      return;
    }
    const pending = plan.sections.filter((k) => (k === 'pe' || k === 'po') && next[k] === null);
    if (pending.length > 0) setStep('grade');
    else finish(next);
  }

  function gradeDone(key, value) {
    const next = { ...points, [key]: value };
    setPoints(next);
    setGraded((prev) => ({ ...prev, [key]: true }));
    if (plan.sections.every((k) => next[k] !== null && next[k] !== undefined)) finish(next);
  }

  function restart() {
    setPoints({});
    setAnswers({});
    setTexts({});
    setGraded({});
    setSaveState('');
    setStep(-1);
    setAttempt((n) => n + 1);
  }

  const modeLabel = EXAM_MODES.find((m) => m.key === plan.mode);

  return (
    <div ref={topRef}>
      <h1>{niveau} மாதிரித் தேர்வு {exam.id} (DELF வகை)</h1>
      <p lang="fr" className="hint"><strong>{exam.title.fr}</strong> ({exam.title.ta})</p>
      {step === -1 && exams.length > 1 && (
        <nav className="exam-series" aria-label="மாதிரித் தேர்வுத் தொடர்">
          <span>📚 {niveau} மாதிரித் தேர்வுகள்:</span>
          {exams.map((item) => (
            <Link key={item.id} to={`/cours/${niveau}/examen-blanc/${item.id}`} className={`exam-series-link ${item.id === exam.id ? 'current' : ''}`}
              aria-current={item.id === exam.id ? 'page' : undefined} title={item.title.ta}>
              {item.id}
            </Link>
          ))}
        </nav>
      )}
      {step === -1 && (
        <ExamIntro
          niveau={niveau}
          exam={exam}
          onStart={(choice) => {
            setPlan(choice);
            startedAt.current = Date.now();
            setStep(0);
          }}
        />
      )}
      {step !== -1 && modeLabel && (
        <p className={`exam-mode-badge mode-${plan.mode}`}>{modeLabel.icon} <span lang="fr">{modeLabel.fr}</span> ({modeLabel.ta})</p>
      )}
      {section && (
        <section key={`${attempt}-${section.key}`} aria-labelledby="exam-section-title">
          <h2 id="exam-section-title">
            {section.icon} <span lang="fr">{section.fr}</span>{' '}
            <span className="hint small">({section.ta}) · பகுதி {step + 1} / {sections.length}</span>
          </h2>
          {(section.key === 'co' || section.key === 'ce') && (
            <ExamComprehension
              sectionKey={section.key}
              exercises={exam[section.key].exercises}
              level={niveau}
              examId={exam.id}
              minutes={format[section.key]}
              mode={plan.mode}
              onDone={(value, detail) => sectionDone(section.key, value, detail)}
            />
          )}
          {section.key === 'pe' && (
            <ExamWriting tasks={exam.pe.tasks} grid={exam.pe.grid} minutes={format.pe} mode={plan.mode}
              onDone={(value, detail) => sectionDone('pe', value, detail)} />
          )}
          {section.key === 'po' && (
            <ExamSpeaking parts={exam.po.parts} grid={exam.po.grid} format={format.po} mode={plan.mode}
              onDone={(value) => sectionDone('po', value)} />
          )}
        </section>
      )}
      {step === 'grade' && (
        <section aria-labelledby="exam-grade-title">
          <h2 id="exam-grade-title">📝 சுய மதிப்பீடு (Auto-évaluation)</h2>
          <p className="hint">
            தேர்வு முடிந்தது. எழுத்து, பேச்சுப் பகுதிகளுக்கு மாதிரியைப் பார்த்து, ஒவ்வொரு அளவுகோலுக்கும் நேர்மையாகப் பதில் சொல்லுங்கள். இந்த மதிப்பெண் ஒரு மதிப்பீடு மட்டுமே.
          </p>
          {toGrade.includes('pe') && !graded.pe && (
            <ExamWriting tasks={exam.pe.tasks} grid={exam.pe.grid} minutes={format.pe} mode="exam" gradeOnly initialTexts={texts}
              onDone={(value) => gradeDone('pe', value)} />
          )}
          {toGrade.includes('po') && !graded.po && (!toGrade.includes('pe') || graded.pe) && (
            <ExamSpeaking parts={exam.po.parts} grid={exam.po.grid} format={format.po} mode="exam" gradeOnly
              onDone={(value) => gradeDone('po', value)} />
          )}
        </section>
      )}
      {step === 'result' && (
        <>
          <ExamResult level={niveau} points={points} sections={plan.sections} saveState={saveState} onRestart={restart} />
          {examMode && plan.sections.some((key) => key === 'co' || key === 'ce') && (
            <details className="lesson-block exam-review">
              <summary>📖 திருத்தங்களைப் பார் (Voir les corrections)</summary>
              {plan.sections.filter((key) => key === 'co' || key === 'ce').map((key) => {
                const info = EXAM_SECTIONS.find((s) => s.key === key);
                return (
                  <section key={key}>
                    <h3>{info.icon} <span lang="fr">{info.fr}</span> <span className="hint small">({info.ta})</span></h3>
                    <ComprehensionReview sectionKey={key} exercises={exam[key].exercises} answers={answers[key] ?? {}} />
                  </section>
                );
              })}
            </details>
          )}
        </>
      )}
    </div>
  );
}

function MockExam() {
  const { niveau, examId } = useParams();
  const access = useLevelAccess(niveau);
  if (!EXAM_FORMAT[niveau]) return <NotFound />;
  if (access === 'loading') return <p className="page-loading">ஏற்றுகிறது...</p>;
  if (access === 'locked') return <LevelLock level={niveau} />;
  return (
    <section className="section mock-exam">
      <Link to={`/cours/${niveau}`} className="back-link">← {niveau}</Link>
      <Suspense fallback={<p className="page-loading">ஏற்றுகிறது...</p>}>
        <ExamContent key={examId} niveau={niveau} examId={examId} />
      </Suspense>
    </section>
  );
}

export default MockExam;

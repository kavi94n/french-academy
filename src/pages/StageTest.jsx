import { Suspense, use, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import LevelLock from '../components/LevelLock';
import Quiz from '../components/Quiz';
import { loadLevelLessons } from '../data/content-loader';
import { buildLevelTest, buildStageTest, LEVEL_PASS, STAGE_PASS } from '../data/stage-tests';
import { getStage, getStages } from '../data/stages';
import { useAuth } from '../hooks/useAuth';
import { useLevelAccess } from '../hooks/useLevelAccess';
import { saveAssessmentResult } from '../lib/assessments';
import { isBetaMode } from '../lib/beta';
import { saveGuestAssessment } from '../lib/guest-progress';
import NotFound from './NotFound';

function TestContent({ niveau, stageId }) {
  const lessons = use(loadLevelLessons(niveau));
  const stage = stageId ? getStage(niveau, stageId) : null;
  const { user } = useAuth();
  const [result, setResult] = useState(null);
  const [saveState, setSaveState] = useState('');
  if (stageId && !stage) return <NotFound />;
  const questions = stage ? buildStageTest(stage, lessons) : buildLevelTest(niveau, lessons);
  const pass = stage ? STAGE_PASS : LEVEL_PASS;
  const percent = result ? Math.round((result.score / result.total) * 100) : null;

  // Chaque tentative est enregistrée (historique) ; « réussi » est recalculé par le serveur.
  // L'évaluation de fin de niveau actuelle ne contient que des questions de langue : son détail
  // par épreuve se limite donc à « langue » (version v0, avant les examens blancs en 4 épreuves).
  async function handleFinish(score, total) {
    setResult({ score, total });
    const attempt = stage
      ? { kind: 'stage', level: niveau, ref: stage.id, score, total }
      : { kind: 'level_exam', level: niveau, ref: `${niveau}-eval-v0`, score, total, skillScores: { langue: { score, total } } };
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

  return (
    <section className="section stage-test">
      <Link to={`/cours/${niveau}`} className="back-link">← {niveau}</Link>
      <h1>{stage ? `${stage.id} படிநிலைத் தேர்வு` : `${niveau} நிலை இறுதி மதிப்பீடு`}</h1>
      {stage && <p><strong lang="fr">{stage.fr}</strong> <span className="hint">({stage.ta})</span></p>}
      <p className="hint">{questions.length} கேள்விகள் · தேர்ச்சி: {pass}%</p>
      <Quiz questions={questions} onFinish={handleFinish} />
      {result && (
        <p className={`hint ${percent >= pass ? 'success' : 'error'}`} role="status">
          {percent >= pass
            ? `🎉 ${percent}% — தேர்ச்சி பெற்றீர்கள்!`
            : `${percent}% — இன்னும் ${pass}% தேவை. பாடங்களை மீண்டும் படித்து முயலுங்கள்.`}
        </p>
      )}
      {saveState === 'login' && (
        <p className="hint">உங்கள் மதிப்பெண்ணைச் சேமிக்க <Link to="/connexion">உள்நுழையுங்கள்</Link>.</p>
      )}
      {saveState === 'saving' && <p className="hint">சேமிக்கிறது...</p>}
      {saveState === 'saved-device' && <p className="hint success">✓ இந்த முயற்சி இந்தச் சாதனத்தில் சேமிக்கப்பட்டது.</p>}
      {saveState === 'saved' && <p className="hint success">✓ இந்த முயற்சி உங்கள் கணக்கில் சேமிக்கப்பட்டது.</p>}
      {saveState === 'limit' && <p className="hint error">இன்றைய முயற்சிகளின் வரம்பை அடைந்துவிட்டீர்கள். நாளை மீண்டும் முயலுங்கள்.</p>}
      {saveState === 'error' && <p className="hint error">சேமிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.</p>}
    </section>
  );
}

function StageTest() {
  const { niveau, etape } = useParams();
  const access = useLevelAccess(niveau);
  if (!getStages(niveau).length) return <NotFound />;
  if (access === 'loading') return <p className="page-loading">ஏற்றுகிறது...</p>;
  if (access === 'locked') return <LevelLock level={niveau} />;
  return (
    <Suspense fallback={<p className="page-loading">ஏற்றுகிறது...</p>}>
      <TestContent niveau={niveau} stageId={etape} />
    </Suspense>
  );
}

export default StageTest;

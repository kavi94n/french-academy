import { Suspense, use, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import LevelLock from '../components/LevelLock';
import Quiz from '../components/Quiz';
import { loadLevelLessons } from '../data/content-loader';
import { buildLevelTest, buildStageTest, LEVEL_PASS, STAGE_PASS } from '../data/stage-tests';
import { getStage, getStages } from '../data/stages';
import { useLevelAccess } from '../hooks/useLevelAccess';
import NotFound from './NotFound';

function TestContent({ niveau, stageId }) {
  const lessons = use(loadLevelLessons(niveau));
  const stage = stageId ? getStage(niveau, stageId) : null;
  const [result, setResult] = useState(null);
  if (stageId && !stage) return <NotFound />;
  const questions = stage ? buildStageTest(stage, lessons) : buildLevelTest(niveau, lessons);
  const pass = stage ? STAGE_PASS : LEVEL_PASS;
  const percent = result ? Math.round((result.score / result.total) * 100) : null;

  return (
    <section className="section stage-test">
      <Link to={`/cours/${niveau}`} className="back-link">← {niveau}</Link>
      <h1>{stage ? `${stage.id} படிநிலைத் தேர்வு` : `${niveau} நிலை இறுதி மதிப்பீடு`}</h1>
      {stage && <p><strong>{stage.ta}</strong> · <span lang="fr">{stage.fr}</span></p>}
      <p className="hint">{questions.length} கேள்விகள் · தேர்ச்சி: {pass}%</p>
      <Quiz questions={questions} onFinish={(score, total) => setResult({ score, total })} />
      {result && (
        <p className={`hint ${percent >= pass ? 'success' : 'error'}`} role="status">
          {percent >= pass
            ? `🎉 ${percent}% — தேர்ச்சி பெற்றீர்கள்!`
            : `${percent}% — இன்னும் ${pass}% தேவை. பாடங்களை மீண்டும் படித்து முயலுங்கள்.`}
        </p>
      )}
      <p className="hint small">இந்தத் தேர்வின் மதிப்பெண் இன்னும் உங்கள் கணக்கில் சேமிக்கப்படுவதில்லை.</p>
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

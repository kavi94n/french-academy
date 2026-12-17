import { Suspense, use, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import LevelLock from '../components/LevelLock';
import ListeningUnit from '../components/skills/ListeningUnit';
import PronunciationUnit from '../components/skills/PronunciationUnit';
import ReadingUnit from '../components/skills/ReadingUnit';
import SaveStatus from '../components/skills/SaveStatus';
import SpeakingUnit from '../components/skills/SpeakingUnit';
import WritingUnit from '../components/skills/WritingUnit';
import { loadSkillUnits } from '../data/skill-loader';
import { getSkill, SKILL_LEVELS, SKILL_PASS, skillScoresFor, unitRef } from '../data/skill-catalog';
import { useAuth } from '../hooks/useAuth';
import { useLevelAccess } from '../hooks/useLevelAccess';
import { saveAssessmentResult } from '../lib/assessments';
import { isBetaMode } from '../lib/beta';
import { saveGuestAssessment } from '../lib/guest-progress';
import NotFound from './NotFound';

const VIEWS = { pron: PronunciationUnit, co: ListeningUnit, ce: ReadingUnit, eo: SpeakingUnit, ee: WritingUnit };

function UnitContent({ niveau, skill, unitId }) {
  const units = use(loadSkillUnits(niveau, skill.key));
  const { user } = useAuth();
  const [result, setResult] = useState(null);
  const [saveState, setSaveState] = useState('');

  if (!units) {
    return <p className="hint error" role="alert">பயிற்சியை ஏற்ற முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயலுங்கள்.</p>;
  }
  const index = units.findIndex((item) => item.id === Number(unitId));
  if (index === -1) return <NotFound />;
  const unit = units[index];
  const next = units[index + 1];
  const View = VIEWS[skill.key];

  // Unités notées (prononciation, CO, CE) : chaque tentative est enregistrée, « réussi » est calculé
  // par le serveur (seuil 70 %). EO et EE sont des exercices auto-évalués : rien n'est envoyé.
  // extra.seconds : temps passé sur l'unité (compréhension des écrits), enregistré avec le résultat.
  async function handleFinish(score, total, extra) {
    setResult({ score, total });
    const attempt = {
      kind: 'skill_unit',
      level: niveau,
      ref: unitRef(niveau, skill.key, unit.id),
      score,
      total,
      skillScores: skillScoresFor(skill.key, score, total),
      ...(Number.isInteger(extra?.seconds) ? { durationSeconds: Math.min(extra.seconds, 36000) } : {})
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

  return (
    <>
      <h1><span lang="fr">{unit.title.fr}</span></h1>
      <p className="hint">({unit.title.ta})</p>
      <p>{unit.intro}</p>
      <View unit={unit} level={niveau} onFinish={skill.graded ? handleFinish : undefined} />
      {skill.graded && <SaveStatus result={result} pass={SKILL_PASS} saveState={saveState} />}
      {next && (
        <p>
          <Link to={`/cours/${niveau}/competences/${skill.key}/${next.id}`} className="primary-button">
            அடுத்த பயிற்சி: <span lang="fr">{next.title.fr}</span> ({next.title.ta}) →
          </Link>
        </p>
      )}
    </>
  );
}

function SkillUnit() {
  const { niveau, skill: skillKey, unitId } = useParams();
  const access = useLevelAccess(niveau);
  const skill = getSkill(skillKey);
  if (!SKILL_LEVELS.includes(niveau) || !skill) return <NotFound />;
  if (access === 'loading') return <p className="page-loading">ஏற்றுகிறது...</p>;
  if (access === 'locked') return <LevelLock level={niveau} />;
  return (
    <section className="section skill-unit">
      <Link to={`/cours/${niveau}/competences`} className="back-link">← {niveau} · {skill.icon} {skill.fr} ({skill.ta})</Link>
      <p className="draft-notice hint" role="note">
        ✏️ வரைவு: இந்தப் பயிற்சி தமிழ் பேசும் பிரெஞ்சு ஆசிரியரின் சரிபார்ப்புக்குக் காத்திருக்கிறது.
      </p>
      <Suspense fallback={<p className="page-loading">ஏற்றுகிறது...</p>}>
        <UnitContent key={`${niveau}-${skill.key}-${unitId}`} niveau={niveau} skill={skill} unitId={unitId} />
      </Suspense>
    </section>
  );
}

export default SkillUnit;

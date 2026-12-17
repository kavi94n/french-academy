import { Suspense, use } from 'react';
import { Link, useParams } from 'react-router-dom';
import LevelLock from '../components/LevelLock';
import { loadAllSkillUnits } from '../data/skill-loader';
import { SKILL_LEVELS, SKILLS } from '../data/skill-catalog';
import { useAssessments } from '../hooks/useAssessments';
import { useLevelAccess } from '../hooks/useLevelAccess';
import { unitRef } from '../data/skill-catalog';
import NotFound from './NotFound';

function SkillsContent({ niveau }) {
  const units = use(loadAllSkillUnits(niveau));
  const { results } = useAssessments();
  // Meilleur résultat de l'élève pour chaque unité notée (« 4/5 ✓ »).
  const best = new Map();
  for (const row of results) {
    if (row.kind !== 'skill_unit' || row.level !== niveau) continue;
    const old = best.get(row.ref);
    if (!old || row.score * old.total > old.score * row.total) best.set(row.ref, row);
  }
  if (!units) {
    return (
      <p className="hint error" role="alert">
        பயிற்சிகளை ஏற்ற முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து <a href={`/cours/${niveau}/competences`}>மீண்டும் முயலுங்கள்</a>.
      </p>
    );
  }
  return (
    <div className="skills-grid">
      {SKILLS.map((skill) => (
        <section key={skill.key} className="lesson-block skill-card" aria-labelledby={`skill-${skill.key}`}>
          <h2 id={`skill-${skill.key}`}>
            {skill.icon} <span lang="fr">{skill.fr}</span> <span className="hint">({skill.ta})</span>
          </h2>
          {units[skill.key].length === 0 ? (
            <p className="hint">விரைவில்…</p>
          ) : (
            <ol className="skill-unit-list">
              {units[skill.key].map((unit) => (
                <li key={unit.id}>
                  <Link to={`/cours/${niveau}/competences/${skill.key}/${unit.id}`}>
                    <span lang="fr">{unit.title.fr}</span> <span className="hint">({unit.title.ta})</span>
                    {best.get(unitRef(niveau, skill.key, unit.id)) && (
                      <span className="hint">
                        {' · '}{best.get(unitRef(niveau, skill.key, unit.id)).score}/{best.get(unitRef(niveau, skill.key, unit.id)).total}
                        {best.get(unitRef(niveau, skill.key, unit.id)).passed ? ' ✓' : ''}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </section>
      ))}
    </div>
  );
}

// Page des compétences d'un niveau : prononciation, compréhension et production, orales et écrites.
function Skills() {
  const { niveau } = useParams();
  const access = useLevelAccess(niveau);
  if (!SKILL_LEVELS.includes(niveau)) return <NotFound />;
  if (access === 'loading') return <p className="page-loading">ஏற்றுகிறது...</p>;
  if (access === 'locked') return <LevelLock level={niveau} />;
  return (
    <section className="section skills-page">
      <Link to={`/cours/${niveau}`} className="back-link">← {niveau}</Link>
      <h1>{niveau} · திறன் பயிற்சிகள்</h1>
      <p>
        பாடங்களில் கற்றதை ஐந்து திறன்களில் பயிற்சி செய்யுங்கள்: உச்சரிப்பு, கேட்டுப் புரிதல், படித்துப் புரிதல்,
        பேசுதல், எழுதுதல். இவை DELF தேர்வின் திறன்களைப் பின்பற்றுகின்றன, ஆனால் அதிகாரப்பூர்வத் தேர்வுப் பாடங்கள் அல்ல.
      </p>
      <p className="draft-notice hint" role="note">
        ✏️ வரைவு: இந்தப் பயிற்சிகள் தமிழ் பேசும் பிரெஞ்சு ஆசிரியரின் சரிபார்ப்புக்குக் காத்திருக்கின்றன.
      </p>
      <Suspense fallback={<p className="page-loading">ஏற்றுகிறது...</p>}>
        <SkillsContent niveau={niveau} />
      </Suspense>
    </section>
  );
}

export default Skills;

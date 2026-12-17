import { useEffect, useMemo, useState } from 'react';
import ReportError from '../components/ReportError';
import SpeakButton from '../components/SpeakButton';
import { loadLevelLessons } from '../data/content-loader';
import {
  cultureItems, getChecked, glossaryItems, lessonItems, placementItems, realLifeItems, reportExcerpt, saveChecked, storyItems
} from '../lib/review-sheet';

// Page de relecture du contenu (développement seulement : la route n'existe pas dans la version
// publiée). Chaque phrase française est à côté de sa traduction ; « ✓ » la marque comme vérifiée
// (dans ce navigateur), « ⚠️ » envoie une correction dans error_reports, comme les testeurs.
const SECTIONS = [
  { key: 'placement', label: '1. Test de niveau', items: placementItems },
  { key: 'lessons', label: '2. Leçons A1 (1 à 10)', items: null },
  { key: 'stories', label: '3. Histoires', items: storyItems },
  { key: 'glossary', label: '4. Dictionnaire', items: glossaryItems },
  { key: 'culture', label: '5. Culture', items: cultureItems },
  { key: 'real-life', label: '6. Vie réelle', items: realLifeItems }
];

function Proofread() {
  const [section, setSection] = useState('placement');
  const [checked, setChecked] = useState(getChecked);
  const [hideChecked, setHideChecked] = useState(false);
  const [lessons, setLessons] = useState(null);

  useEffect(() => {
    if (section !== 'lessons' || lessons) return;
    loadLevelLessons('A1').then((list) => setLessons(list.slice(0, 10)), () => setLessons([]));
  }, [section, lessons]);

  const items = useMemo(() => {
    const current = SECTIONS.find((item) => item.key === section);
    if (current.items) return current.items();
    return lessons ? lessonItems(lessons) : [];
  }, [section, lessons]);
  const done = items.filter((item) => checked.has(item.key)).length;
  const shown = hideChecked ? items.filter((item) => !checked.has(item.key)) : items;

  function toggle(key) {
    setChecked((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      saveChecked(next);
      return next;
    });
  }

  return (
    <section className="section proofread-page">
      <div className="section-heading">
        <span>Relecture (TEST)</span>
        <h2>📝 உள்ளடக்கச் சரிபார்ப்பு</h2>
        <p>ஒவ்வொரு பிரெஞ்சு வாக்கியமும் அதன் தமிழ் மொழிபெயர்ப்பும். சரி என்றால் ✓; தவறு என்றால் ⚠️ அழுத்தித் திருத்தத்தை எழுதுங்கள்.</p>
      </div>

      <div className="lesson-block proofread-controls">
        <div className="polarity-toggle" role="radiogroup" aria-label="பகுதி">
          {SECTIONS.map((item) => (
            <button key={item.key} type="button" role="radio" aria-checked={section === item.key}
              className={section === item.key ? 'active' : ''} onClick={() => setSection(item.key)}>
              {item.label}
            </button>
          ))}
        </div>
        <p className="proofread-count" role="status">
          சரிபார்த்தவை: <strong>{done} / {items.length}</strong>
        </p>
        <label className="report-error-choice">
          <input type="checkbox" checked={hideChecked} onChange={(event) => setHideChecked(event.target.checked)} />
          சரிபார்த்தவற்றை மறை
        </label>
      </div>

      {section === 'lessons' && !lessons && <p className="hint">…</p>}

      <ol className="proofread-list">
        {shown.map((item) => {
          const ok = checked.has(item.key);
          return (
            <li key={item.key} className={`proofread-item ${ok ? 'checked' : ''}`}>
              <small className="proofread-where">{item.where}</small>
              {item.fr && (
                <p className="proofread-fr" lang="fr">
                  <SpeakButton text={item.fr} /> {item.fr}
                </p>
              )}
              {item.ta.map((text) => <p key={text} className="proofread-ta">{text}</p>)}
              {item.options && (
                <p className="proofread-options" lang="fr">
                  {item.options.map((option, index) => (
                    <span key={option} className={index === 0 ? 'right' : ''}>{index === 0 ? '✓ ' : ''}{option}</span>
                  ))}
                </p>
              )}
              <div className="proofread-actions">
                <button type="button" className={ok ? 'primary-button' : 'secondary-button'} aria-pressed={ok} onClick={() => toggle(item.key)}>
                  {ok ? '✓ சரிபார்த்தது' : '✓ சரி'}
                </button>
                <ReportError excerpt={reportExcerpt(item)} />
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default Proofread;

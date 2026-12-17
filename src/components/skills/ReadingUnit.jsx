import { useState } from 'react';
import UnitQuiz from './UnitQuiz';

const time = (seconds) => `${Math.floor(seconds / 60)} நிமி ${String(seconds % 60).padStart(2, '0')} வி`;

// Un paragraphe du document ; sa traduction tamoule n'apparaît qu'à la demande (on lit d'abord en
// français : le but est de comprendre directement, pas de tout traduire).
function Paragraph({ fr, ta }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="skill-paragraph">
      <p lang="fr">{fr}</p>
      {ta && (
        <>
          <button type="button" className="link-button" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? 'தமிழை மறை' : 'புரியவில்லையா? இந்தப் பத்தி தமிழில்'}
          </button>
          {open && <p className="hint skill-paragraph-ta">{ta}</p>}
        </>
      )}
    </div>
  );
}

// Compréhension des écrits : un document authentique par sa forme (message, affiche, courriel…),
// rédigé pour l'application, des aides à consulter si besoin (mots, expressions, grammaire,
// traduction d'un paragraphe), puis les questions. Le temps de lecture est mesuré (de l'ouverture
// de l'unité à la vérification) et envoyé avec le résultat.
function ReadingUnit({ unit, onFinish }) {
  const [started] = useState(() => Date.now());
  const [seconds, setSeconds] = useState(null);
  const translations = unit.document.ta ?? [];

  return (
    <>
      <div className="lesson-block">
        <h3>📄 ஆவணம்</h3>
        <p className="hint">{unit.situation}</p>
        <article className="skill-document" lang="fr">
          <p className="skill-document-kind">{unit.document.kind}</p>
          {unit.document.title && <h4>{unit.document.title}</h4>}
          {unit.document.paragraphs.map((paragraph, index) => (
            <Paragraph key={paragraph} fr={paragraph} ta={translations[index]} />
          ))}
        </article>
        <p className="hint small">முதலில் பிரெஞ்சிலேயே படித்துப் புரிந்துகொள்ள முயலுங்கள்; தேவைப்பட்டால் மட்டும் கீழே உள்ள உதவிகளைப் பாருங்கள்.</p>
      </div>
      <div className="lesson-block skill-help">
        <details>
          <summary>📚 கடினமான சொற்கள் ({unit.glossary.length})</summary>
          <ul className="skill-phrases">
            {unit.glossary.map((item) => (
              <li key={item.fr}><span lang="fr"><strong>{item.fr}</strong></span> — {item.ta}</li>
            ))}
          </ul>
        </details>
        {unit.expressions?.length > 0 && (
          <details>
            <summary>💬 பிரெஞ்சுச் சொற்றொடர்கள் ({unit.expressions.length})</summary>
            <ul className="skill-phrases">
              {unit.expressions.map((item) => (
                <li key={item.fr}><span lang="fr"><strong>{item.fr}</strong></span> — {item.ta}</li>
              ))}
            </ul>
          </details>
        )}
        {unit.grammar?.length > 0 && (
          <details>
            <summary>📘 இலக்கணக் குறிப்பு</summary>
            <ul className="skill-phrases">
              {unit.grammar.map((item) => (
                <li key={item.fr}><span lang="fr"><strong>{item.fr}</strong></span> — {item.ta}</li>
              ))}
            </ul>
          </details>
        )}
      </div>
      <div className="lesson-block">
        <h3>❓ கேள்விகள்</h3>
        <UnitQuiz
          questions={unit.questions}
          onFinish={(score, total) => {
            const spent = Math.max(1, Math.round((Date.now() - started) / 1000));
            setSeconds(spent);
            onFinish?.(score, total, { seconds: spent });
          }}
        />
        {seconds !== null && <p className="hint" role="status">⏱️ படித்துப் பதிலளிக்க எடுத்த நேரம்: {time(seconds)}</p>}
      </div>
    </>
  );
}

export default ReadingUnit;

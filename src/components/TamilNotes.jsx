import SpeakButton from './SpeakButton';

// Notes contrastives français / tamoul d'une leçon (data/tamil-notes/<niveau>.js).
function TamilNotes({ notes }) {
  if (!notes) return null;
  return (
    <section className="lesson-block tamil-notes">
      <h3>🧠 தமிழ் பேசுபவர்களுக்கு</h3>
      <p>{notes.contrast}</p>

      {notes.mistakes?.length > 0 && (
        <>
          <h4>பொதுவான தவறுகள்</h4>
          <ul className="mistake-list">
            {notes.mistakes.map((mistake) => (
              <li key={mistake.wrong}>
                <span className="mistake-wrong" lang="fr"><s>{mistake.wrong}</s></span>
                <span aria-hidden="true"> → </span>
                <strong className="mistake-right" lang="fr">{mistake.right}</strong> <SpeakButton text={mistake.right} />
                <small>{mistake.why}</small>
              </li>
            ))}
          </ul>
        </>
      )}

      {notes.examples?.length > 0 && (
        <>
          <h4>எடுத்துக்காட்டுகள்</h4>
          <ul className="vocab-list">
            {notes.examples.map((example) => (
              <li key={example.fr}>
                <SpeakButton text={example.fr} />
                <span className="vocab-fr" lang="fr">{example.fr}</span>
                <span className="vocab-ta">{example.ta}</span>
              </li>
            ))}
          </ul>
        </>
      )}

      {notes.tip && <p className="hint">💡 {notes.tip}</p>}
    </section>
  );
}

export default TamilNotes;

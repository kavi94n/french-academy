import { useState } from 'react';
import Checklist from './Checklist';
import PhraseList from './PhraseList';
import Recorder from './Recorder';

// Production orale : consigne, phrases utiles, enregistrement personnel (local), modèle à écouter
// après avoir essayé, puis auto-évaluation. Non noté : aucune machine ne juge ici l'oral de l'élève.
function SpeakingUnit({ unit, level }) {
  const [showModel, setShowModel] = useState(false);
  return (
    <>
      <div className="lesson-block">
        <h3>📝 பணி</h3>
        <p>{unit.task.ta}</p>
        <p lang="fr" className="hint"><em>{unit.task.fr}</em></p>
      </div>
      <div className="lesson-block">
        <h3>🧰 பயனுள்ள தொடர்கள்</h3>
        <PhraseList items={unit.phrases} level={level} />
      </div>
      <div className="lesson-block">
        <h3>🎙️ நீங்கள் பேசுங்கள்</h3>
        <p className="hint">முதலில் நீங்களே முயலுங்கள், பிறகு மாதிரியைக் கேளுங்கள்.</p>
        <Recorder />
      </div>
      <div className="lesson-block">
        <h3>💬 மாதிரி</h3>
        {showModel ? (
          <PhraseList items={unit.model} level={level} />
        ) : (
          <button type="button" className="secondary-button" onClick={() => setShowModel(true)}>மாதிரியைக் காட்டு</button>
        )}
      </div>
      <div className="lesson-block">
        <h3>✅ சுய மதிப்பீடு</h3>
        <Checklist items={unit.checklist} />
      </div>
    </>
  );
}

export default SpeakingUnit;

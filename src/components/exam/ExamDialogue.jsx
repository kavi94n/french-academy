import { useState } from 'react';
import SpeakButton from '../SpeakButton';
import Recorder from '../skills/Recorder';
import { speakFrench, stopSpeaking } from '../../lib/speech';

// Partie « interaction » de l'oral, tour par tour : l'examinateur parle (voix française), l'élève
// répond à voix haute (consigne en tamoul, exemple sur demande), puis l'examinateur répond, etc.
// Aucune note automatique : l'élève peut enregistrer toute la conversation pour se réécouter.
function ExamDialogue({ steps }) {
  const [started, setStarted] = useState(false);
  const [position, setPosition] = useState(0);
  const [showExample, setShowExample] = useState(false);
  const done = position >= steps.length;
  const step = steps[position];

  // Le passage au tour suivant se fait au toucher : la voix démarre dans ce même geste (iPhone).
  function goTo(index) {
    setShowExample(false);
    setPosition(index);
    const next = steps[index];
    if (next?.who === 'examiner') speakFrench(next.fr);
  }

  function start() {
    setStarted(true);
    goTo(0);
  }

  function restart() {
    stopSpeaking();
    setStarted(false);
    setPosition(0);
    setShowExample(false);
  }

  if (!started) {
    return (
      <div className="exam-dialogue">
        <p className="hint">தேர்வாளர் முதலில் பேசுவார்; பிறகு நீங்கள் சத்தமாகப் பதில் சொல்லுங்கள். ஒவ்வொரு முறையும் நீங்கள் பேசி முடித்ததும் பொத்தானை அழுத்துங்கள்.</p>
        <Recorder />
        <button type="button" className="primary-button cta-button" onClick={start}>▶ உரையாடலைத் தொடங்கு</button>
      </div>
    );
  }

  return (
    <div className="exam-dialogue">
      <Recorder />
      <ol className="scene-lines exam-dialogue-lines">
        {steps.slice(0, done ? steps.length : position + 1).map((item, index) => (
          <li key={index} className={`scene-line ${item.who === 'examiner' ? 'partner' : 'learner'} ${index === position ? 'current' : ''}`}>
            {item.who === 'examiner' ? (
              <>
                <span className="scene-speaker">🧑‍💼 தேர்வாளர்</span>
                <span className="story-line-fr">
                  <SpeakButton text={item.fr} />
                  <span lang="fr">{item.fr}</span>
                </span>
                <details className="exam-dialogue-ta">
                  <summary>தமிழ்</summary>
                  {item.ta}
                </details>
              </>
            ) : (
              <>
                <span className="scene-speaker">🎙️ நீங்கள்</span>
                <span className="exam-dialogue-task">{item.ta}</span>
                {(index < position || showExample) && (
                  <span className="exam-dialogue-example">
                    💡 <span lang="fr">{item.example.fr}</span>
                    <small>{item.example.ta}</small>
                  </span>
                )}
              </>
            )}
          </li>
        ))}
      </ol>

      {done ? (
        <div className="exam-dialogue-end" role="status">
          <p>✅ உரையாடல் முடிந்தது. உங்கள் பதிவைக் கேட்டு, கீழே உள்ள மாதிரியுடன் ஒப்பிடுங்கள்.</p>
          <button type="button" className="secondary-button" onClick={restart}>🔁 மீண்டும் தொடங்கு</button>
        </div>
      ) : step.who === 'examiner' ? (
        <button type="button" className="primary-button cta-button" onClick={() => goTo(position + 1)}>
          {position + 1 < steps.length ? '🎙️ இப்போது நீங்கள் பதில் சொல்லுங்கள் →' : 'உரையாடலை முடி ✓'}
        </button>
      ) : (
        <div className="button-row">
          {!showExample && (
            <button type="button" className="secondary-button" onClick={() => setShowExample(true)}>💡 உதாரணம் காட்டு</button>
          )}
          <button type="button" className="primary-button cta-button" onClick={() => goTo(position + 1)}>
            ✓ சொன்னேன்: அடுத்து →
          </button>
        </div>
      )}
    </div>
  );
}

export default ExamDialogue;

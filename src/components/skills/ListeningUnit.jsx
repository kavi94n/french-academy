import { useEffect, useState } from 'react';
import SpeakButton from '../SpeakButton';
import UnitQuiz from './UnitQuiz';
import { canSpeak } from '../../lib/speech';
import { DEFAULT_SPEED, multiVoiceAvailable, playDialogue, SPEEDS, stopDialogue } from '../../lib/dialogue-audio';

// Compréhension de l'oral : la situation est expliquée en tamoul, le document est écouté (une voix
// par personne quand le navigateur en a plusieurs ; débit lent, naturel ou rapide selon le niveau),
// puis les questions. Si l'unité fixe `maxPlays` (comme à l'examen), le nombre d'écoutes est limité.
// La transcription n'apparaît qu'à la demande ; sans synthèse vocale, elle est affichée d'emblée.
function ListeningUnit({ unit, level, onFinish }) {
  const [plays, setPlays] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(null);
  const [speed, setSpeed] = useState(unit.speed ?? DEFAULT_SPEED[level] ?? 'naturel');
  const [showTranscript, setShowTranscript] = useState(!canSpeak);
  const [multiVoice] = useState(() => multiVoiceAvailable());
  const limit = Number.isInteger(unit.maxPlays) ? unit.maxPlays : null;
  const exhausted = limit !== null && plays >= limit;

  useEffect(() => () => stopDialogue(), []);

  function listen() {
    if (playing) {
      stopDialogue();
      setPlaying(false);
      setCurrent(null);
      return;
    }
    if (exhausted) return;
    setPlays((n) => n + 1);
    setPlaying(true);
    playDialogue(unit.lines, {
      speed,
      multiVoice,
      onLine: setCurrent,
      onEnd: () => {
        setPlaying(false);
        setCurrent(null);
      }
    });
  }

  return (
    <>
      <div className="lesson-block">
        <h3>🎧 சூழல்</h3>
        <p>{unit.situation}</p>
        {canSpeak ? (
          <>
            <div className="listening-speeds" role="group" aria-label="வேகம்">
              {Object.entries(SPEEDS).map(([key, value]) => (
                <button key={key} type="button" className={`word-chip${speed === key ? ' placed' : ''}`} aria-pressed={speed === key}
                  disabled={playing} onClick={() => setSpeed(key)}>
                  {value.ta} <span lang="fr" className="hint">({value.fr})</span>
                </button>
              ))}
            </div>
            <p>
              <button type="button" className="primary-button listen-button" onClick={listen} disabled={exhausted && !playing}>
                {playing ? '⏹ நிறுத்து' : `🔊 ${plays === 0 ? 'கேளுங்கள்' : 'மீண்டும் கேளுங்கள்'}`}
              </button>
            </p>
            <p className="hint small">
              {limit !== null
                ? `தேர்வு போல: ${limit} முறை மட்டும் கேட்கலாம் (கேட்டது: ${plays} / ${limit}).`
                : `தேர்வில் ஆவணம் இரண்டு முறை ஒலிக்கும்; இங்கே தேவையான அளவு கேட்கலாம். கேட்ட முறை: ${plays}`}
              {multiVoice ? ' 🎙️ ஒவ்வொருவருக்கும் வேறு குரல்.' : ''}
            </p>
          </>
        ) : (
          <p className="hint">இந்த உலாவியில் பிரெஞ்சுக் குரல் இல்லை: கீழே உள்ள எழுத்து வடிவைப் படியுங்கள்.</p>
        )}
        {canSpeak && (
          <button type="button" className="secondary-button" onClick={() => setShowTranscript((v) => !v)} aria-expanded={showTranscript}>
            {showTranscript ? 'எழுத்து வடிவை மறை' : 'எழுத்து வடிவைக் காட்டு'}
          </button>
        )}
        {showTranscript && (
          <ul className="skill-transcript">
            {unit.lines.map((line, index) => (
              <li key={`${index}-${line.fr}`} className={current === index ? 'speaking' : ''}>
                {line.who && <strong>{line.who} : </strong>}
                <span lang="fr">{line.fr}</span> <SpeakButton text={line.fr} level={level} />
                <br />
                <span className="hint">{line.ta}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="lesson-block">
        <h3>❓ கேள்விகள்</h3>
        <UnitQuiz questions={unit.questions} onFinish={onFinish} />
      </div>
    </>
  );
}

export default ListeningUnit;

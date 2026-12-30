import { useEffect, useRef, useState } from 'react';
import RepeatWords from '../skills/RepeatWords';
import { ExerciseFeedback } from '../practice/ExerciseFeedback';
import { shuffle } from '../../lib/placement';
import { isNextInOrder, playSentences } from '../../lib/stories';
import { canSpeak, speakFrench, stopSpeaking } from '../../lib/speech';

// Les trois façons de travailler une histoire. « Lire » reste le texte de la page (Stories.jsx).
const STORY_MODES = [
  { key: 'ecouter', icon: '🎧', ta: 'கேளுங்கள்', fr: 'Écouter' },
  { key: 'lire', icon: '📖', ta: 'படியுங்கள்', fr: 'Lire' },
  { key: 'repeter', icon: '🗣️', ta: 'திரும்பச் சொல்லுங்கள்', fr: 'Répéter' }
];

export function StoryModeTabs({ mode, onChange }) {
  return (
    <div className="story-mode-tabs" role="tablist" aria-label="பயிற்சி முறை">
      {STORY_MODES.map((item) => (
        <button key={item.key} type="button" role="tab" aria-selected={mode === item.key}
          className={`story-mode-tab${mode === item.key ? ' active' : ''}`} onClick={() => onChange(item.key)}>
          <span aria-hidden="true">{item.icon}</span> {item.ta} <span lang="fr" className="hint">({item.fr})</span>
        </button>
      ))}
    </div>
  );
}

// Écouter : les phrases sont lues l'une après l'autre ; la phrase en cours est surlignée et, pour une
// scène, son image est affichée en grand. Toucher une phrase relance la lecture à partir d'elle.
export function StoryListen({ story }) {
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(null);
  const [speed, setSpeed] = useState(story.level === 'A1' ? 'slow' : 'normal');
  const [noVoice, setNoVoice] = useState(!canSpeak);
  const stopRef = useRef(null);

  useEffect(() => () => {
    stopRef.current?.();
    stopSpeaking();
  }, []);

  function stop() {
    stopRef.current?.();
    stopRef.current = null;
    stopSpeaking();
    setPlaying(false);
  }

  function start(from = 0) {
    stop();
    setPlaying(true);
    setCurrent(from);
    stopRef.current = playSentences(story.sentences, {
      speak: speakFrench,
      mode: speed,
      from,
      onLine: setCurrent,
      onEnd: (info) => {
        stopRef.current = null;
        setPlaying(false);
        if (info?.noVoice) setNoVoice(true);
        else setCurrent(null);
      }
    });
  }

  const shown = current ?? 0;
  const sentence = story.sentences[shown];

  return (
    <section className="lesson-block story-listen" aria-label="கேளுங்கள்">
      {story.scene && sentence?.img && (
        <div className="story-stage" aria-live="polite">
          <span className="story-stage-img" aria-hidden="true">{sentence.img}</span>
          <p lang="fr" className="story-stage-fr">{sentence.fr}</p>
          <p className="story-stage-count">{shown + 1} / {story.sentences.length}</p>
        </div>
      )}
      <div className="story-listen-controls">
        <button type="button" className="primary-button listen-button" onClick={() => (playing ? stop() : start(current ?? 0))}>
          {playing ? '⏸️ நிறுத்து' : current ? '▶️ தொடர்ந்து கேளுங்கள்' : '▶️ முழுவதும் கேளுங்கள்'}
        </button>
        <div className="listening-speeds" role="group" aria-label="வேகம்">
          {[['slow', 'மெதுவாக', 'lent'], ['normal', 'இயல்பாக', 'normal']].map(([key, ta, fr]) => (
            <button key={key} type="button" className={`word-chip${speed === key ? ' placed' : ''}`} aria-pressed={speed === key}
              disabled={playing} onClick={() => setSpeed(key)}>
              {ta} <span lang="fr" className="hint">({fr})</span>
            </button>
          ))}
        </div>
      </div>
      {noVoice && <p className="hint">இந்த உலாவியில் பிரெஞ்சுக் குரல் இல்லை: «படியுங்கள்» முறையைப் பயன்படுத்துங்கள்.</p>}
      <ol className="story-lines story-listen-lines">
        {story.sentences.map((item, index) => (
          <li key={item.fr} className={current === index ? 'speaking' : ''} aria-current={current === index ? 'true' : undefined}>
            <button type="button" className="story-listen-line" onClick={() => start(index)}>
              {item.img && <span className="story-line-img" aria-hidden="true">{item.img}</span>}
              <span lang="fr">{item.fr}</span>
            </button>
          </li>
        ))}
      </ol>
      <p className="hint small">💡 ஒரு வாக்கியத்தைத் தொட்டால், அங்கிருந்து மீண்டும் கேட்கலாம்.</p>
    </section>
  );
}

// Répéter : chaque phrase est écoutée puis dite par l'élève (comparaison mot à mot, sans note d'accent).
export function StoryRepeat({ story }) {
  return (
    <section className="lesson-block story-repeat" aria-label="திரும்பச் சொல்லுங்கள்">
      <h3>🗣️ கேட்டுவிட்டுத் திரும்பச் சொல்லுங்கள்</h3>
      <RepeatWords items={story.sentences.map((sentence) => ({ fr: sentence.fr }))} level={story.level} />
    </section>
  );
}

// Jeu d'ordre (scènes) : les images sont mélangées ; l'élève touche les étapes dans l'ordre de l'histoire.
export function SceneOrder({ story }) {
  const [order, setOrder] = useState(() => shuffleNotSorted(story.sentences.map((_, index) => index)));
  const [placed, setPlaced] = useState([]);
  const [wrong, setWrong] = useState(null);
  const [mistakes, setMistakes] = useState(0);
  const done = placed.length === story.sentences.length;

  function pick(index) {
    if (isNextInOrder(placed, index)) {
      setPlaced((current) => [...current, index]);
      setWrong(null);
    } else {
      setWrong(index);
      setMistakes((n) => n + 1);
    }
  }

  function restart() {
    setOrder(shuffleNotSorted(story.sentences.map((_, index) => index)));
    setPlaced([]);
    setWrong(null);
    setMistakes(0);
  }

  return (
    <section className="lesson-block scene-order" aria-label="வரிசைப்படுத்துங்கள்">
      <h3>🧩 கதையை வரிசைப்படுத்துங்கள்</h3>
      <p className="hint">கதையில் நடக்கும் வரிசையில் படங்களைத் தொடுங்கள். அடுத்தது: <strong>{Math.min(placed.length + 1, story.sentences.length)}</strong> / {story.sentences.length}</p>
      <ol className="scene-order-placed">
        {placed.map((index) => (
          <li key={index}>
            <span aria-hidden="true">{story.sentences[index].img}</span> <span lang="fr">{story.sentences[index].fr}</span>
          </li>
        ))}
      </ol>
      {!done && (
        <div className="scene-order-choices">
          {order.filter((index) => !placed.includes(index)).map((index) => (
            <button key={index} type="button" className={`scene-order-card${wrong === index ? ' wrong' : ''}`} onClick={() => pick(index)}>
              <span className="story-line-img" aria-hidden="true">{story.sentences[index].img}</span>
              <span lang="fr">{story.sentences[index].fr}</span>
            </button>
          ))}
        </div>
      )}
      {wrong !== null && !done && (
        <ExerciseFeedback outcome="wrong">✗ இது அடுத்த படி அல்ல. மீண்டும் முயலுங்கள்.</ExerciseFeedback>
      )}
      {done && (
        <>
          <ExerciseFeedback outcome="correct">
            🎉 சரியான வரிசை! {mistakes === 0 ? 'ஒரு தவறும் இல்லை.' : `${mistakes} தவறு(கள்).`}
          </ExerciseFeedback>
          <button type="button" className="secondary-button" onClick={restart}>🔄 மீண்டும் விளையாடு</button>
        </>
      )}
    </section>
  );
}

// Mélange qui ne laisse jamais les étapes déjà dans le bon ordre (sinon le jeu serait trivial).
function shuffleNotSorted(indexes) {
  if (indexes.length < 2) return indexes;
  let result = shuffle(indexes);
  for (let tries = 0; tries < 5 && result.every((value, position) => value === position); tries += 1) result = shuffle(indexes);
  if (result.every((value, position) => value === position)) result = [...indexes].reverse();
  return result;
}

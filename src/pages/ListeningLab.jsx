import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Recorder from '../components/skills/Recorder';
import SpeakButton from '../components/SpeakButton';
import { ExerciseProgress } from '../components/practice/ExerciseFeedback';
import { compareDictation } from '../lib/dictation';
import { canSpeak } from '../lib/speech';
import { STORIES } from '../lib/stories';

const ACCENTS = ['é', 'è', 'ê', 'à', 'â', 'ç', 'ô', 'î', 'û', "'"];
const MODES = {
  dictee: { icon: '✍️', label: 'சொல்வதை எழுதுதல் (dictée)' },
  shadowing: { icon: '🗣️', label: 'கூடவே சொல்லுதல் (shadowing)' }
};
const STATUS_LABEL = { ok: 'சரி', accent: 'உச்சரிப்புக் குறி', wrong: 'தவறு', missing: 'விடுபட்டது' };

// Atelier d'écoute : dictée et shadowing sur les phrases des histoires graduées.
// Rien n'est enregistré sur le serveur ; la voix de l'élève reste dans son navigateur.
function ListeningLab() {
  const [params, setParams] = useSearchParams();
  const mode = MODES[params.get('mode')] ? params.get('mode') : 'dictee';
  const story = STORIES.find((item) => item.id === params.get('histoire')) ?? STORIES[0];
  const update = (changes) => setParams({ mode, histoire: story.id, ...changes });

  return (
    <section className="section listening-lab">
      <div className="section-heading">
        <span>கேட்டல் பட்டறை</span>
        <h2>🎧 கேளுங்கள், எழுதுங்கள், சொல்லுங்கள்</h2>
        <p>சிறு கதைகளின் வாக்கியங்களை வைத்துப் பயிற்சி: கேட்டதை எழுதுங்கள், அல்லது குரலோடு சேர்ந்து சொல்லுங்கள்.</p>
      </div>

      <div className="lab-controls lesson-block">
        <div className="polarity-toggle" role="radiogroup" aria-label="பயிற்சி வகை">
          {Object.entries(MODES).map(([key, item]) => (
            <button key={key} type="button" role="radio" aria-checked={mode === key} className={mode === key ? 'active' : ''}
              onClick={() => update({ mode: key })}>
              {item.icon} {item.label}
            </button>
          ))}
        </div>
        <label htmlFor="lab-story" className="tool-label">📚 கதை</label>
        <select id="lab-story" className="auth-input" value={story.id} onChange={(event) => update({ histoire: event.target.value })}>
          {STORIES.map((item) => (
            <option key={item.id} value={item.id}>{item.level} · {item.title.fr} — {item.title.ta}</option>
          ))}
        </select>
      </div>

      {!canSpeak ? (
        <p className="hint lesson-block" role="status">
          இந்த உலாவியில் பிரெஞ்சுக் குரல் இல்லை; இந்தப் பயிற்சிக்குக் குரல் தேவை. Chrome அல்லது Edge உலாவியில் திறந்து பாருங்கள்.
        </p>
      ) : mode === 'dictee' ? (
        <Dictation key={story.id} story={story} />
      ) : (
        <Shadowing key={story.id} story={story} />
      )}
    </section>
  );
}

function Dictation({ story }) {
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState('');
  const [result, setResult] = useState(null);
  const [total, setTotal] = useState({ score: 0, words: 0 });
  const sentence = story.sentences[index];

  if (!sentence) {
    return (
      <div className="lesson-block practice-done" role="status">
        <p className="practice-done-score">🎉 சரியான சொற்கள்: {total.score} / {total.words}</p>
        <button type="button" className="secondary-button" onClick={() => {
          setIndex(0);
          setTotal({ score: 0, words: 0 });
        }}>
          <span aria-hidden="true">🔁 </span>மீண்டும் தொடங்கு
        </button>
      </div>
    );
  }

  function submit(event) {
    event.preventDefault();
    if (result) {
      setIndex((i) => i + 1);
      setValue('');
      setResult(null);
      return;
    }
    const checked = compareDictation(value, sentence.fr);
    setResult(checked);
    setTotal((current) => ({ score: current.score + checked.score, words: current.words + checked.total }));
  }

  return (
    <form className="lesson-block dictation" onSubmit={submit}>
      <ExerciseProgress value={index} total={story.sentences.length}>
        வாக்கியத்தைக் கேட்டு, அப்படியே எழுதுங்கள். எத்தனை முறை வேண்டுமானாலும் கேட்கலாம்.
      </ExerciseProgress>
      <div className="lab-listen">
        <SpeakButton text={sentence.fr} mode="slow" label="மெதுவாகக் கேளுங்கள்" display="🐢 மெதுவாக" />
        <SpeakButton text={sentence.fr} mode="normal" label="சாதாரண வேகத்தில் கேளுங்கள்" display="▶ இயல்பாக" />
      </div>
      <textarea className="auth-input dictation-input" lang="fr" rows={2} autoComplete="off" autoCapitalize="off" spellCheck={false}
        aria-label="நீங்கள் கேட்ட பிரெஞ்சு வாக்கியம்" value={value} readOnly={Boolean(result)}
        onChange={(event) => setValue(event.target.value)} />
      {!result && (
        <div className="accent-keys" role="group" aria-label="உச்சரிப்புக் குறிகள்">
          {ACCENTS.map((char) => (
            <button key={char} type="button" className="accent-key" onClick={() => setValue((v) => v + char)}>{char}</button>
          ))}
        </div>
      )}
      {result && (
        <div className="dictation-result" role="status">
          <p className="dictation-words" lang="fr">
            {result.words.map((word, i) => (
              <span key={i} className={`dict-word ${word.status}`} title={STATUS_LABEL[word.status]}>
                {word.text}
                {word.status !== 'ok' && word.given && <small> ({word.given})</small>}
                {word.status === 'missing' && <span className="visually-hidden"> — {STATUS_LABEL.missing}</span>}
              </span>
            ))}
          </p>
          <p>
            {result.perfect ? '🎉 முழுவதும் சரி!' : `சரியான சொற்கள்: ${result.score} / ${result.total}`}
            {result.extra.length > 0 && <> · கூடுதல் சொற்கள்: <span lang="fr">{result.extra.join(', ')}</span></>}
          </p>
          <p className="hint small">🟩 சரி · 🟨 உச்சரிப்புக் குறி மட்டும் தவறு · 🟥 தவறு (அடைப்புக்குள் நீங்கள் எழுதியது) · ⬜ விடுபட்டது</p>
          <p className="story-line-ta">{sentence.ta}</p>
        </div>
      )}
      <button type="submit" className={`primary-button ${result ? 'cta-button next-button' : ''}`} disabled={!result && !value.trim()}>
        {result ? 'அடுத்த வாக்கியம் →' : 'சரிபார்'}
      </button>
    </form>
  );
}

function Shadowing({ story }) {
  const [index, setIndex] = useState(0);
  const sentence = story.sentences[index];
  const last = index === story.sentences.length - 1;

  return (
    <div className="lesson-block shadowing">
      <ExerciseProgress value={index} total={story.sentences.length}>
        நான்கு படிகள்: ① மெதுவாகக் கேளுங்கள் ② சாதாரண வேகத்தில் கேளுங்கள் ③ குரலோடு சேர்ந்து ஒரே நேரத்தில் சொல்லுங்கள் ④ பதிவு செய்து ஒப்பிடுங்கள்.
      </ExerciseProgress>
      <p className="shadowing-sentence" lang="fr">{sentence.fr}</p>
      <p className="story-line-ta">{sentence.ta}</p>
      <div className="lab-listen">
        <SpeakButton text={sentence.fr} mode="slow" label="① மெதுவாகக் கேளுங்கள்" display="① 🐢 மெதுவாக" />
        <SpeakButton text={sentence.fr} mode="normal" label="②③ சாதாரண வேகம் — கூடவே சொல்லுங்கள்" display="②③ ▶ இயல்பாக" />
      </div>
      <p className="hint small">③ ஒலியைக் கேட்டுக்கொண்டே, அதே வேகத்திலும் அதே இசையிலும் சொல்லுங்கள் — முதலில் முணுமுணுத்தால் போதும்.</p>
      <h3 className="shadowing-step">④ உங்கள் குரலைப் பதிவு செய்து, மாதிரியுடன் ஒப்பிடுங்கள்</h3>
      <Recorder key={index} />
      <p className="hint small">இந்தப் பயிற்சி உங்கள் உச்சரிப்பை மதிப்பிடுவதில்லை; காதால் கேட்டு நீங்களே ஒப்பிட்டுப் பாருங்கள்.</p>
      <div className="practice-done-actions">
        {index > 0 && <button type="button" className="secondary-button" onClick={() => setIndex((i) => i - 1)}>← முந்தையது</button>}
        <button type="button" className="primary-button cta-button next-button" onClick={() => setIndex((i) => (last ? 0 : i + 1))}>
          {last ? '🔁 முதலிலிருந்து' : 'அடுத்த வாக்கியம் →'}
        </button>
      </div>
    </div>
  );
}

export default ListeningLab;

import { useEffect, useState } from 'react';
import SpeakButton from './SpeakButton';
import { useWordNotebook } from '../hooks/useWordNotebook';
import { loadGlossary, lookupWord } from '../lib/glossary';
import { addWord, removeWord, wordKey } from '../lib/word-notebook';

const KIND_LABEL = { verb: 'வினை', core: 'சிறு சொல்', word: 'சொல்' };

// Fiche d'un mot touché : sens tamoul, forme de base pour un verbe, écoute. Aucune traduction
// n'est inventée : un mot absent du dictionnaire est signalé comme tel.
function WordCard({ word, onClose }) {
  const [state, setState] = useState({ status: 'loading' });

  useEffect(() => {
    let alive = true;
    loadGlossary().then(
      (sources) => alive && setState({ status: 'ready', result: lookupWord(word, sources) }),
      () => alive && setState({ status: 'error' })
    );
    return () => {
      alive = false;
    };
  }, [word]);

  const result = state.result;
  const notebook = useWordNotebook();
  const first = result?.entries[0];
  const saved = Boolean(first) && notebook.some((item) => wordKey(item.fr) === wordKey(first.fr));
  return (
    <span className="word-card" role="status" lang="ta">
      <span className="word-card-head">
        <strong lang="fr">{word}</strong> <SpeakButton text={word} />
        <button type="button" className="word-card-close" onClick={onClose} aria-label="மூடு">✕</button>
      </span>
      {state.status === 'loading' && <span className="word-card-line">…</span>}
      {state.status === 'error' && <span className="word-card-line">அகராதியை ஏற்ற முடியவில்லை. இணைய இணைப்பைச் சரிபார்க்கவும்.</span>}
      {result?.prefix && (
        <span className="word-card-line">
          <strong lang="fr">{result.prefix.fr}</strong> = {result.prefix.ta}
          {result.prefix.note && <small> — {result.prefix.note}</small>}
        </span>
      )}
      {result?.entries.map((entry, index) => (
        <span key={index} className="word-card-line">
          <span className="word-card-kind">{KIND_LABEL[entry.kind]}</span>{' '}
          {entry.kind === 'verb' && entry.form !== entry.fr ? (
            <>
              <span lang="fr">{entry.form}</span> → <strong lang="fr">{entry.fr}</strong>
            </>
          ) : (
            <strong lang="fr">{entry.fr}</strong>
          )}{' '}
          = {entry.ta}
          {entry.level && <span className="level-badge">{entry.level}</span>}
          {entry.note && <small> — {entry.note}</small>}
        </span>
      ))}
      {first && (
        <span className="word-card-line word-card-save-line">
          <button type="button" className={`word-card-save ${saved ? 'saved' : ''}`} aria-pressed={saved}
            onClick={() => (saved ? removeWord(first.fr) : addWord(first))}>
            {saved ? '✓ என் சொற்களில் உள்ளது' : '➕ என் சொற்களில் சேர்'}
          </button>
          {saved && <small> 📒 «என் சொற்கள்» பக்கத்தில் அட்டைகளாகப் பயிற்சி செய்யலாம்.</small>}
        </span>
      )}
      {result && !result.entries.length && (
        <span className="word-card-line">
          {result.isName ? 'பெயர்ச்சொல் — ஒரு நபர் அல்லது இடத்தின் பெயர்.' : 'இந்தச் சொல் இன்னும் அகராதியில் இல்லை. முழு வாக்கியத்தின் தமிழ்ப் பொருளைப் பாருங்கள்.'}
        </span>
      )}
    </span>
  );
}

export default WordCard;

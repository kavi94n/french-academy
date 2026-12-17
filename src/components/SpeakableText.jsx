import { useState } from 'react';
import WordCard from './WordCard';
import { speakFrenchWord } from '../lib/speech';

// Texte français dont chaque mot se touche : on l'entend (lentement, si le navigateur peut parler)
// et sa fiche s'ouvre dessous avec le sens tamoul (dictionnaire au toucher, 📖).
// La ponctuation et les notations restent visibles mais ne sont pas des boutons.
function SpeakableText({ text, className }) {
  const [selected, setSelected] = useState(null);
  const parts = String(text).split(/(\s+)/);

  function touch(index, word) {
    if (selected?.index === index) {
      setSelected(null);
      return;
    }
    speakFrenchWord(word);
    setSelected({ index, word });
  }

  return (
    <span lang="fr" className={`speakable ${className ?? ''}`}>
      {parts.map((part, index) => {
        const word = part.replace(/^[«"(]+|[»",.;:!?)]+$/g, '');
        if (!word.trim() || !/\p{L}/u.test(word) || /[\u0B80-\u0BFF]/.test(word)) return part;
        return (
          <button key={index} type="button" className={`speakable-word ${selected?.index === index ? 'selected' : ''}`}
            aria-expanded={selected?.index === index} onClick={() => touch(index, word)}
            aria-label={`«${word}» — பொருளும் உச்சரிப்பும்`}>
            {part}
          </button>
        );
      })}
      {selected && <WordCard key={selected.index} word={selected.word} onClose={() => setSelected(null)} />}
    </span>
  );
}

export default SpeakableText;

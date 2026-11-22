import { canSpeak, speakFrenchWord } from '../lib/speech';

// French text whose words can each be tapped to hear them alone (slow). Punctuation and notations
// stay visible but are not buttons. Without speech output, plain text.
function SpeakableText({ text, className }) {
  if (!canSpeak) return <span lang="fr" className={className}>{text}</span>;
  const parts = String(text).split(/(\s+)/);
  return (
    <span lang="fr" className={`speakable ${className ?? ''}`}>
      {parts.map((part, index) => {
        const word = part.replace(/^[«"(]+|[»",.;:!?)]+$/g, '');
        if (!word.trim() || !/\p{L}/u.test(word)) return part;
        return (
          <button key={index} type="button" className="speakable-word" onClick={() => speakFrenchWord(word)}
            aria-label={`«${word}» கேளுங்கள்`}>
            {part}
          </button>
        );
      })}
    </span>
  );
}

export default SpeakableText;

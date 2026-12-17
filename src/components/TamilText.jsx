import SpeakButton from './SpeakButton';
import { useEasyReading } from '../hooks/useEasyReading';
import { TAMIL } from '../lib/speech';

// Paragraphe d'explication en tamoul. En mode « எளிதாகப் படிக்க », un bouton permet de l'écouter
// (seulement si une voix tamoule est installée : SpeakButton ne s'affiche pas sinon).
function TamilText({ text, as: Tag = 'p', className }) {
  const easy = useEasyReading();
  return (
    <Tag className={className}>
      {text}
      {easy && (
        <>
          {' '}
          <SpeakButton text={text} lang={TAMIL} label="இந்த விளக்கத்தைக் கேளுங்கள்" />
        </>
      )}
    </Tag>
  );
}

export default TamilText;

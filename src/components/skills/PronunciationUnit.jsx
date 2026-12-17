import Discrimination from './Discrimination';
import RepeatWords from './RepeatWords';
import SpeakButton from '../SpeakButton';

// Unité de prononciation : explication en tamoul, paires minimales à écouter, discrimination auditive
// (notée), puis répétition de mots et de phrases.
function PronunciationUnit({ unit, level, onFinish }) {
  return (
    <>
      <div className="lesson-block">
        <h3>📘 விளக்கம்</h3>
        {unit.explanation.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <div className="lesson-block">
        <h3>👂 இணைச் சொற்கள்: கேட்டு ஒப்பிடுங்கள்</h3>
        <table className="skill-pairs">
          <tbody>
            {unit.pairs.map((pair) => (
              <tr key={`${pair.a}-${pair.b}`}>
                <td lang="fr"><strong>{pair.a}</strong> <SpeakButton text={pair.a} level={level} mode="slow" /></td>
                <td lang="fr"><strong>{pair.b}</strong> <SpeakButton text={pair.b} level={level} mode="slow" /></td>
                <td className="hint">{pair.ta}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="lesson-block">
        <h3>🎯 கேட்டு வேறுபடுத்துங்கள்</h3>
        <Discrimination pairs={unit.pairs} onFinish={onFinish} />
      </div>
      <div className="lesson-block">
        <h3>🗣️ திரும்பச் சொல்லுங்கள்</h3>
        <RepeatWords items={unit.words} level={level} />
      </div>
    </>
  );
}

export default PronunciationUnit;

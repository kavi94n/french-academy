import { useTextSize } from '../hooks/useTextSize';
import { stepTextSize, TEXT_SIZES } from '../lib/text-size';

const NAMES = { normal: 'சாதாரணம்', large: 'பெரியது', xlarge: 'மிகப் பெரியது' };

// « அ− / அ+ » : agrandir ou réduire le texte des leçons ; le choix est retenu pour les prochaines visites.
function TextSizeControl() {
  const size = useTextSize();
  const index = TEXT_SIZES.indexOf(size);
  return (
    <div className="text-size-control" role="group" aria-label="எழுத்து அளவு">
      <span className="tool-label">🔤 எழுத்து அளவு:</span>
      <button type="button" className="text-size-button" aria-label="எழுத்தைச் சிறிதாக்கு"
        disabled={index <= 0} onClick={() => stepTextSize(-1)}>
        அ−
      </button>
      <span className="text-size-value" aria-live="polite">{NAMES[size]}</span>
      <button type="button" className="text-size-button text-size-bigger" aria-label="எழுத்தைப் பெரிதாக்கு"
        disabled={index >= TEXT_SIZES.length - 1} onClick={() => stepTextSize(1)}>
        அ+
      </button>
    </div>
  );
}

export default TextSizeControl;

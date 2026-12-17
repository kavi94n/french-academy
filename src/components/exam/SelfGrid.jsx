import { GRID_CHOICES } from '../../data/exam-catalog';
import { gridMax, gridPoints } from '../../lib/exams';

// Grille d'auto-évaluation d'une production : pour chaque critère, « non / en partie / oui ».
// La note obtenue est une ESTIMATION personnelle, pas une note d'examinateur.
function SelfGrid({ name, grid, answers, onChange }) {
  const points = gridPoints(grid, answers);
  return (
    <div className="lesson-block self-grid">
      <h3>✅ சுய மதிப்பீட்டுக் கட்டம்</h3>
      <p className="hint">
        மாதிரியுடன் உங்கள் பதிலை ஒப்பிட்டு, ஒவ்வொரு அளவுகோலுக்கும் நேர்மையாகப் பதில் சொல்லுங்கள். இது உங்கள் சொந்த மதிப்பீடு மட்டுமே; தேர்வாளர் தரும் மதிப்பெண் அல்ல.
      </p>
      {grid.map((criterion, index) => (
        <fieldset className="self-grid-row" key={criterion.ta}>
          <legend>
            {criterion.ta} <span className="hint small">({criterion.points} புள்ளி)</span>
          </legend>
          {GRID_CHOICES.map((choice) => (
            <label key={choice.value} className="self-grid-choice">
              <input
                type="radio"
                name={`${name}-${index}`}
                checked={answers[index] === choice.value}
                onChange={() => onChange({ ...answers, [index]: choice.value })}
              />{' '}
              {choice.ta}
            </label>
          ))}
        </fieldset>
      ))}
      <p className="hint" role="status">
        {points === null
          ? `எல்லா அளவுகோல்களுக்கும் பதில் சொல்லுங்கள் (${Object.keys(answers).length} / ${grid.length}).`
          : `மதிப்பிடப்பட்ட மதிப்பெண்: ${points} / ${gridMax(grid)}`}
      </p>
    </div>
  );
}

export default SelfGrid;

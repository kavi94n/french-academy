import { useState } from 'react';

// Grille d'auto-évaluation (non notée, non enregistrée) : l'élève coche ce qu'il a réussi.
function Checklist({ items }) {
  const [done, setDone] = useState({});
  const count = items.filter((_, index) => done[index]).length;
  return (
    <div className="checklist">
      <ul>
        {items.map((item, index) => (
          <li key={item}>
            <label>
              <input type="checkbox" checked={Boolean(done[index])} onChange={() => setDone((prev) => ({ ...prev, [index]: !prev[index] }))} />{' '}
              {item}
            </label>
          </li>
        ))}
      </ul>
      <p className="hint" role="status">{count} / {items.length}</p>
    </div>
  );
}

export default Checklist;

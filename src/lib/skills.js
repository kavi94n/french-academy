import { bestPronunciationScore, shuffle } from './exercises';

// Nombre de mots d'un texte français (les élisions « l’ami », « j’ai » comptent pour deux mots,
// comme dans les consignes du DELF ; les signes de ponctuation isolés ne comptent pas).
export function countWords(text) {
  return String(text ?? '')
    .replace(/[’']/g, ' ')
    .split(/\s+/)
    .filter((word) => /[A-Za-zÀ-ÿŒœ0-9]/.test(word)).length;
}

// Discrimination auditive : pour chaque paire, le mot qui sera prononcé (0 = a, 1 = b), dans un ordre mélangé.
export function buildDiscrimination(pairs, random = Math.random) {
  return shuffle(pairs, random).map((pair) => ({ ...pair, target: random() < 0.5 ? 0 : 1 }));
}

// La reconnaissance vocale du navigateur a-t-elle compris la cible ? Ce n'est PAS une évaluation de
// l'accent : seulement l'indication que le mot a été reconnu (seuil volontairement large).
export function wasRecognized(alternatives, target) {
  return bestPronunciationScore(alternatives, target) >= 80;
}

// Bilan par type de question : { kind, right, total }, dans l'ordre d'apparition.
export function kindSummary(questions, answers) {
  const rows = [];
  questions.forEach((q, index) => {
    if (!q.kind) return;
    let row = rows.find((item) => item.kind === q.kind);
    if (!row) rows.push((row = { kind: q.kind, right: 0, total: 0 }));
    row.total += 1;
    if (answers?.[index] === q.answer) row.right += 1;
  });
  return rows;
}

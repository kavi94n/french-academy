// Correction de dictée, mot par mot. Les mots sont comparés après avoir retiré la ponctuation et les
// majuscules ; un mot juste à l'accent près est signalé à part (« accent »), pas compté comme faux.
const PUNCTUATION = /[«»"“”.,;:!?…()—–]/g;

export const stripAccents = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export function dictationWords(text) {
  return String(text)
    .replace(/[’‘]/g, "'")
    .replace(PUNCTUATION, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.toLowerCase());
}

// Alignement (plus longue sous-suite commune) sur les mots sans accents.
// Résultat : words = mots attendus avec leur état (ok | accent | wrong | missing ; `given` = ce que
// l'élève a écrit), extra = mots écrits en trop, score = mots parfaitement justes.
export function compareDictation(given, expected) {
  const shown = String(expected).replace(PUNCTUATION, ' ').split(/\s+/).filter(Boolean);
  const target = dictationWords(expected);
  const typed = dictationWords(given);
  const base = (word) => stripAccents(word);
  const rows = target.length;
  const cols = typed.length;
  const table = Array.from({ length: rows + 1 }, () => new Array(cols + 1).fill(0));
  for (let i = rows - 1; i >= 0; i -= 1) {
    for (let j = cols - 1; j >= 0; j -= 1) {
      table[i][j] = base(target[i]) === base(typed[j]) ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }
  const words = [];
  const extra = [];
  let i = 0;
  let j = 0;
  while (i < rows || j < cols) {
    if (i < rows && j < cols && base(target[i]) === base(typed[j])) {
      words.push({ text: shown[i], status: target[i] === typed[j] ? 'ok' : 'accent', given: typed[j] });
      i += 1;
      j += 1;
    } else if (j < cols && (i >= rows || table[i][j + 1] >= table[i + 1][j])) {
      // Mot écrit à la place du mot attendu suivant (s'il manque) : on le montre en face.
      if (i < rows && table[i + 1][j + 1] === table[i][j]) {
        words.push({ text: shown[i], status: 'wrong', given: typed[j] });
        i += 1;
      } else {
        extra.push(typed[j]);
      }
      j += 1;
    } else {
      words.push({ text: shown[i], status: 'missing' });
      i += 1;
    }
  }
  const score = words.filter((word) => word.status === 'ok').length;
  return { words, extra, score, total: rows, perfect: score === rows && extra.length === 0 };
}

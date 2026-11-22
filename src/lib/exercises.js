// Exercices générés à partir du vocabulaire d'une leçon ({ fr, ta, emoji? }).
// Fonctions pures : le hasard est injecté (`random`) pour que les tests soient reproductibles.

export function shuffle(items, random = Math.random) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Générateur pseudo-aléatoire déterministe (mulberry32), pour les tests.
export function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const stripAccents = (text) => text.normalize('NFD').replace(/[̀-ͯ]/g, '');

// Forme comparable d'une réponse : minuscules, apostrophes et espaces unifiés, ponctuation
// finale ignorée. Les accents sont conservés (voir checkAnswer).
export function normalizeAnswer(text) {
  return String(text ?? '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/[«»"“”]/g, '')
    .replace(/\s*'\s*/g, "'")
    .replace(/\s+([,;:!?.])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[.!?…]+$/u, '')
    .trim();
}

// 'correct' | 'accents' (juste, sauf les accents) | 'wrong'
export function checkAnswer(given, expected) {
  const a = normalizeAnswer(given);
  const b = normalizeAnswer(expected);
  if (!a) return 'wrong';
  if (a === b) return 'correct';
  if (stripAccents(a) === stripAccents(b)) return 'accents';
  return 'wrong';
}

// Éléments utilisables tels quels comme réponse à écrire ou à prononcer : pas de variantes
// (« je / j’ »), d'annotations entre parenthèses, ni de listes.
export function isCleanItem(item) {
  return Boolean(item?.fr) && !/[/()|=…]|\.\.\./.test(item.fr) && item.fr.split(',').length <= 2;
}

const words = (text) => text.trim().split(/\s+/).filter(Boolean);

// Phrase à remettre dans l'ordre : 3 à 10 mots, élément « propre ».
export function isOrderingItem(item) {
  if (!isCleanItem(item)) return false;
  const count = words(item.fr).length;
  return count >= 3 && count <= 10;
}

// Associer : jusqu'à `size` paires, colonne tamoule mélangée.
export function buildMatching(vocabulary, { size = 5, random = Math.random } = {}) {
  const unique = [];
  const seen = new Set();
  for (const item of vocabulary) {
    if (seen.has(item.fr) || seen.has(`ta:${item.ta}`)) continue;
    seen.add(item.fr);
    seen.add(`ta:${item.ta}`);
    unique.push(item);
  }
  const pairs = shuffle(unique, random).slice(0, size).map((item, index) => ({ id: index, fr: item.fr, ta: item.ta }));
  return { left: pairs, right: shuffle(pairs, random) };
}

// Écouter : le français est lu à voix haute, l'élève choisit le sens en tamoul (4 choix).
export function buildListening(vocabulary, { count = 5, random = Math.random } = {}) {
  // Un seul élément par sens tamoul : les 4 choix sont toujours distincts.
  const pool = [...new Map(vocabulary.filter((item) => item.fr && item.ta).map((item) => [item.ta, item])).values()];
  if (pool.length < 4) return [];
  return shuffle(pool, random).slice(0, count).map((item) => {
    const distractors = shuffle(pool.filter((other) => other.ta !== item.ta), random).slice(0, 3).map((other) => other.ta);
    const options = shuffle([item.ta, ...distractors], random);
    return { fr: item.fr, options, answer: options.indexOf(item.ta) };
  });
}

// Écrire : le tamoul est affiché, l'élève écrit le français.
export function buildTyping(vocabulary, { count = 5, random = Math.random } = {}) {
  return shuffle(vocabulary.filter(isCleanItem), random).slice(0, count).map((item) => ({ prompt: item.ta, answer: item.fr, emoji: item.emoji }));
}

// Remettre dans l'ordre : mots mélangés (jamais dans l'ordre d'origine si c'est évitable).
export function buildOrdering(vocabulary, { count = 3, random = Math.random } = {}) {
  return shuffle(vocabulary.filter(isOrderingItem), random).slice(0, count).map((item) => {
    const tokens = words(item.fr);
    let shuffled = shuffle(tokens, random);
    for (let attempt = 0; attempt < 5 && shuffled.join(' ') === tokens.join(' '); attempt += 1) shuffled = shuffle(tokens, random);
    return { ta: item.ta, answer: item.fr, tokens: shuffled.map((text, id) => ({ id, text })) };
  });
}

// Prononcer : éléments courts et propres.
export function buildPronunciation(vocabulary, { count = 5, random = Math.random } = {}) {
  return shuffle(vocabulary.filter((item) => isCleanItem(item) && words(item.fr).length <= 8), random)
    .slice(0, count)
    .map((item) => ({ fr: item.fr, ta: item.ta }));
}

// Distance de Levenshtein (sur les caractères).
function levenshtein(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    let previous = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const current = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, previous + (a[i - 1] === b[j - 1] ? 0 : 1));
      previous = current;
    }
  }
  return row[b.length];
}

// Ressemblance 0–100 entre ce que la reconnaissance vocale a entendu et la cible. Accents et
// ponctuation ignorés : la reconnaissance vocale n'est pas fiable sur ces points.
export function pronunciationScore(heard, target) {
  const clean = (text) => stripAccents(normalizeAnswer(text)).replace(/[^a-z0-9' ]/g, '').replace(/\s+/g, ' ').trim();
  const a = clean(heard);
  const b = clean(target);
  if (!a || !b) return 0;
  return Math.round((1 - levenshtein(a, b) / Math.max(a.length, b.length)) * 100);
}

// Meilleur score parmi les alternatives proposées par la reconnaissance vocale.
export function bestPronunciationScore(alternatives, target) {
  return Math.max(0, ...alternatives.map((text) => pronunciationScore(text, target)));
}

// Résultat d'une réponse écrite : la réponse attendue ou une variante acceptée.
export function gradeTyped(value, exercise) {
  const outcomes = [exercise.answer, ...(exercise.accept ?? [])].map((expected) => checkAnswer(value, expected));
  if (outcomes.includes('correct')) return 'correct';
  if (outcomes.includes('accents')) return 'accents';
  return 'wrong';
}

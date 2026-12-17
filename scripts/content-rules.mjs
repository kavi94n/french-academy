// Règles de qualité du contenu pédagogique, partagées par check-content.mjs (et testables sans Vite).
// Chaque fonction renvoie une liste de messages ; une liste vide = conforme.

const TAMIL = /[஀-௿]/g;
const LATIN = /[A-Za-zÀ-ÿŒœ]/g;

// Mots anglais interdits dans les textes des leçons (règle du projet : uniquement français et tamoul).
// Liste volontairement courte et sans homographe français, pour éviter les fausses alertes.
export const ENGLISH_WORDS = ['participle', 'vs', 'verb', 'verbs', 'noun', 'nouns', 'adjective', 'pronoun', 'tense', 'sentence', 'grammar', 'masculine', 'feminine', 'singular', 'plural', 'example', 'meaning', 'answer', 'question mark', 'informal', 'formal', 'goodness', 'size', 'vandertramp'];
const ENGLISH_RE = new RegExp(`(^|[^A-Za-zÀ-ÿ])(${ENGLISH_WORDS.join('|')})(?=$|[^A-Za-zÀ-ÿ])`, 'i');

// Minimums du format complet en 18 rubriques (leçons enrichies, voir data/enrichments/).
export const MINIMUMS = { objectives: 3, details: 2, rules: 3, formation: 2, examples: 6, summary: 3, conversationTips: 3 };
export const EXERCISES_PER_DIFFICULTY = 4;
export const DETAILS_MIN_TAMIL_SHARE = 0.7;

// Part de lettres tamoules parmi les lettres d'un texte (0 à 1).
export function tamilShare(text) {
  const ta = (text.match(TAMIL) ?? []).length;
  const la = (text.match(LATIN) ?? []).length;
  return ta + la === 0 ? 0 : ta / (ta + la);
}

// Toutes les chaînes d'un objet (valeurs seulement, jamais les clés).
export function stringsOf(value, out = []) {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => stringsOf(v, out));
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => stringsOf(v, out));
  return out;
}

export function englishIn(lesson) {
  const found = new Set();
  for (const text of stringsOf(lesson)) {
    const m = text.match(ENGLISH_RE);
    if (m) found.add(m[2].toLowerCase());
  }
  return [...found].map((word) => `English word "${word}" in lesson text (use French or Tamil)`);
}

// Règles du format complet : appliquées seulement aux leçons enrichies (qui ont des objectifs).
export function fullFormatProblems(lesson) {
  if (!lesson.objectives) return [];
  const out = [];
  for (const [field, min] of Object.entries(MINIMUMS)) {
    const n = (lesson[field] ?? []).length;
    if (n < min) out.push(`${field}: ${n} (minimum ${min})`);
  }
  if (!lesson.comparison?.ta || !(lesson.comparison.items ?? []).length) out.push('comparison missing');
  // Erreurs fréquentes des tamoulophones (notes tamoules de la leçon ou de son fichier complet).
  if ((lesson.commonErrors ?? lesson.tamilNotes?.mistakes ?? []).length < 2) out.push('tamilNotes.mistakes: at least 2 frequent errors of Tamil speakers');
  for (const difficulty of ['easy', 'medium', 'hard']) {
    const n = (lesson.exercises?.[difficulty] ?? []).length;
    if (n < EXERCISES_PER_DIFFICULTY) out.push(`exercises.${difficulty}: ${n} (minimum ${EXERCISES_PER_DIFFICULTY})`);
    for (const exercise of lesson.exercises?.[difficulty] ?? []) {
      if (exercise.type === 'choice') {
        const options = exercise.options ?? [];
        if (options.length < 3 || options.length > 4) out.push(`exercises.${difficulty} "${exercise.prompt}": 3 or 4 options expected`);
        if (new Set(options).size !== options.length) out.push(`exercises.${difficulty} "${exercise.prompt}": duplicate options`);
      }
    }
  }
  const details = (lesson.details ?? []).map((d) => d.ta ?? '').join(' ');
  const share = tamilShare(details);
  if (details && share < DETAILS_MIN_TAMIL_SHARE) out.push(`details: ${Math.round(share * 100)} % Tamil letters (minimum ${DETAILS_MIN_TAMIL_SHARE * 100} %)`);
  for (const d of lesson.details ?? []) if (!d.title || !d.ta) out.push('details: title and ta required');
  if (typeof lesson.draft !== 'boolean') out.push('draft flag missing (true until a Tamil-speaking teacher validates the lesson)');
  return out;
}

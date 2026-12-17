// Banque de vocabulaire A1–B2 : forme des mots (article, genre, pluriel, féminin) et exercices.
// Fonctions pures, le hasard est injecté (`random`) : testées par src/lib/vocab.test.js.
//
// Données : src/data/vocab/<niveau>.js = { level, categories: [{ id, fr, ta, icon, words: [ligne] }] }.
// Une ligne : [fr, nature, forme2, phonétique, tamoul, exemple fr, exemple tamoul, image?, définition?]
//   nature : 'm' / 'f' (nom masculin / féminin), 'm!' / 'f!' (h aspiré : le haricot), 'mp' / 'fp'
//            (nom toujours au pluriel : les gens), 'v' (verbe), 'a' (adjectif), 'adv' (adverbe),
//            'x' (autre : préposition, expression…)
//   forme2 : nom → pluriel s'il n'est pas régulier ('-' : pas de pluriel, ex. la faim) ;
//            adjectif → féminin (toujours écrit) ; sinon ''
//   phonétique : alphabet phonétique international, sans barres (ex. « fa.mij »)
//   définition : courte définition en français (facultative), pour l'exercice « trouver le mot ».
import { shuffle } from './exercises';
import { comparable, joinWords } from './phrases';

export const VOCAB_LEVELS = ['A1', 'A2', 'B1', 'B2'];
export const SESSION_WORDS = 10;
export const VOCAB_PASS = 70;

export const POS = {
  m: { ta: 'ஆண்பால் பெயர்ச்சொல்', fr: 'nom masculin' },
  f: { ta: 'பெண்பால் பெயர்ச்சொல்', fr: 'nom féminin' },
  v: { ta: 'வினைச்சொல்', fr: 'verbe' },
  a: { ta: 'பெயரடை', fr: 'adjectif' },
  adv: { ta: 'வினையடை', fr: 'adverbe' },
  x: { ta: 'சொற்றொடர் / இடைச்சொல்', fr: 'expression' }
};

export const EXERCISES = {
  translate: { ta: 'தமிழ்ப் பொருளைத் தேர்ந்தெடுங்கள்', fr: 'Retrouver la traduction' },
  reverse: { ta: 'பிரெஞ்சுச் சொல்லைத் தேர்ந்தெடுங்கள்', fr: 'Retrouver le mot français' },
  article: { ta: 'சரியான சுட்டுச்சொல்லைத் தேர்ந்தெடுங்கள்', fr: 'Choisir le bon article' },
  plural: { ta: 'பன்மை வடிவத்தைத் தேர்ந்தெடுங்கள்', fr: 'Trouver le pluriel' },
  image: { ta: 'படத்துக்குரிய சொல்லைத் தேர்ந்தெடுங்கள்', fr: 'Associer le mot à l’image' },
  complete: { ta: 'வாக்கியத்தை நிறைவு செய்யுங்கள்', fr: 'Compléter la phrase' },
  build: { ta: 'சொற்களை அடுக்கி வாக்கியம் அமையுங்கள்', fr: 'Construire la phrase' },
  definition: { ta: 'விளக்கத்துக்குரிய சொல்லைக் கண்டுபிடியுங்கள்', fr: 'Retrouver le mot' }
};

const stripAccents = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// Identifiant stable d'un mot : minuscules, tirets ; chaque accent devient un chiffre (é → e1, è → e2,
// ê → e3, ë → e4, ç → c5), pour que « sucre » et « sucré », « ou » et « où » restent deux mots.
const ACCENT_CODES = { '\u0301': '1', '\u0300': '2', '\u0302': '3', '\u0308': '4', '\u0327': '5' };

export function slug(text) {
  return String(text)
    .toLowerCase()
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, (mark) => ACCENT_CODES[mark] ?? '')
    .replace(/['’]/g, '-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

export function wordKey(level, fr) {
  return `${String(level).toLowerCase()}:${slug(fr)}`;
}

const startsWithVowel = (fr) => /^[aeiouyàâäéèêëîïôöûüœæh]/i.test(stripAccents(fr).replace(/^[^a-z]+/i, ''));

// Article défini : le, la, l', les (null pour ce qui n'est pas un nom).
export function articleOf(fr, nature) {
  if (nature === 'mp' || nature === 'fp') return 'les';
  if (!/^[mf]!?$/.test(nature)) return null;
  if (!nature.endsWith('!') && startsWithVowel(fr)) return "l'";
  return nature.startsWith('m') ? 'le' : 'la';
}

export function indefiniteOf(nature) {
  if (nature === 'mp' || nature === 'fp') return 'des';
  if (!/^[mf]!?$/.test(nature)) return null;
  return nature.startsWith('m') ? 'un' : 'une';
}

// Pluriel d'un nom : forme2 si elle est écrite, sinon la règle générale (-s ; -s/-x/-z ne changent pas ;
// -eau, -au, -eu → -x). Les mots composés et les exceptions sont toujours écrits dans les données.
export function pluralOf(fr, form2) {
  if (form2) return form2;
  if (/[sxz]$/i.test(fr)) return fr;
  if (/(eau|au|eu)$/i.test(fr)) return `${fr}x`;
  return `${fr}s`;
}

export function withArticle(fr, article) {
  if (!article) return fr;
  return article === "l'" ? `l'${fr}` : `${article} ${fr}`;
}

export function expandWord(row, level, category) {
  const [fr, nature, form2, ipa, ta, exFr, exTa, img, def] = row;
  const noun = /^[mf]/.test(nature);
  const pluralOnly = nature === 'mp' || nature === 'fp';
  return {
    key: wordKey(level, fr),
    level,
    category,
    fr,
    nature,
    pos: noun ? nature[0] : nature,
    gender: noun ? nature[0] : null,
    article: articleOf(fr, nature),
    indefinite: indefiniteOf(nature),
    pluralOnly,
    plural: noun && !pluralOnly && form2 !== '-' ? pluralOf(fr, form2) : null,
    feminine: nature === 'a' ? form2 || fr : null,
    ipa,
    ta,
    ex: { fr: exFr, ta: exTa },
    img: img || null,
    def: def || null
  };
}

// Toutes les catégories d'un niveau, avec leurs mots déjà « dépliés ».
export function expandLevel(data) {
  return data.categories.map((category) => ({
    ...category,
    words: category.words.map((row) => expandWord(row, data.level, category.id))
  }));
}

// Forme affichée : « l'école », « le livre », « les gens », « grand / grande ».
export function headline(word) {
  if (word.article) return withArticle(word.fr, word.article);
  if (word.feminine && word.feminine !== word.fr) return `${word.fr} / ${word.feminine}`;
  return word.fr;
}

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Forme du mot présente telle quelle dans l'exemple (pour « compléter la phrase »), ou null.
export function formInExample(word) {
  if (word.pos === 'v') return null; // les verbes sont conjugués dans les exemples
  const forms = [word.fr, word.plural, word.feminine, word.feminine && `${word.feminine}s`, word.fr && `${word.fr}s`].filter(Boolean);
  for (const form of [...new Set(forms)].sort((a, b) => b.length - a.length)) {
    const match = word.ex.fr.match(new RegExp(`(^|[^\\p{L}-])(${escapeRegExp(form)})(?=$|[^\\p{L}-])`, 'iu'));
    if (match) return match[2];
  }
  return null;
}

const buildWords = (sentence) => sentence.replace(/[’]/g, "'").replace(/\s*([?!.,;:])\s*/g, ' ').trim().split(/\s+/).filter(Boolean);

// Types d'exercices possibles pour un mot.
export function exerciseTypes(word) {
  const types = ['translate', 'reverse'];
  if (word.gender && !word.pluralOnly) types.push('article');
  if (word.plural) types.push('plural');
  if (word.img) types.push('image');
  if (formInExample(word)) types.push('complete');
  const count = buildWords(word.ex.fr).length;
  if (count >= 3 && count <= 10) types.push('build');
  if (word.def) types.push('definition');
  return types;
}

// Faux pluriels plausibles (« journals », « chevals », « yeus »…).
export function pluralTraps(word) {
  const { fr, plural } = word;
  const candidates = [`${fr}s`, `${fr}x`, fr, fr.replace(/al$/, 'aux'), fr.replace(/ail$/, 'aux'), fr.replace(/(eau|au|eu)$/, '$1s')];
  if (/ /.test(fr)) candidates.push(fr.split(' ').map((part) => (part.length > 3 ? `${part}s` : part)).join(' '));
  return [...new Set(candidates)].filter((candidate) => candidate !== plural);
}

function pickOthers(word, pool, count, keep, random) {
  const seen = new Set([keep(word)]);
  const sameCategory = shuffle(pool.filter((other) => other.category === word.category), random);
  const rest = shuffle(pool.filter((other) => other.category !== word.category), random);
  const picked = [];
  for (const other of [...sameCategory, ...rest]) {
    const value = keep(other);
    if (!value || seen.has(value) || other.key === word.key) continue;
    seen.add(value);
    picked.push(other);
    if (picked.length === count) break;
  }
  return picked;
}

// Une question pour `word`, du type `type`. `pool` = mots du niveau (pour les mauvaises réponses).
export function makeQuestion(word, type, pool, random = Math.random) {
  const base = { type, key: word.key, word };
  if (type === 'translate') {
    const others = pickOthers(word, pool, 3, (w) => w.ta, random);
    return { ...base, prompt: headline(word), options: shuffle([word.ta, ...others.map((w) => w.ta)], random), answer: word.ta };
  }
  if (type === 'reverse') {
    const others = pickOthers(word, pool, 3, (w) => headline(w), random);
    return { ...base, prompt: word.ta, options: shuffle([headline(word), ...others.map(headline)], random), answer: headline(word) };
  }
  if (type === 'article') {
    const elided = word.article === "l'";
    const options = elided ? ['un', 'une'] : ['le', 'la'];
    return { ...base, prompt: elided ? `___ ${word.fr}` : `___ ${word.fr}`, options, answer: elided ? word.indefinite : word.article };
  }
  if (type === 'plural') {
    const traps = shuffle(pluralTraps(word), random).slice(0, 2);
    return { ...base, prompt: withArticle(word.fr, word.article), options: shuffle([word.plural, ...traps], random), answer: word.plural };
  }
  if (type === 'image') {
    const others = pickOthers(word, pool.filter((w) => w.img), 3, (w) => headline(w), random);
    return { ...base, prompt: word.img, options: shuffle([headline(word), ...others.map(headline)], random), answer: headline(word) };
  }
  if (type === 'definition') {
    const others = pickOthers(word, pool, 3, (w) => headline(w), random);
    return { ...base, prompt: word.def, options: shuffle([headline(word), ...others.map(headline)], random), answer: headline(word) };
  }
  if (type === 'complete') {
    const form = formInExample(word);
    const text = word.ex.fr.replace(new RegExp(`(^|[^\\p{L}-])${escapeRegExp(form)}(?=$|[^\\p{L}-])`, 'iu'), '$1___');
    const sameKind = pool.filter((w) => w.pos === word.pos && formInExample(w));
    const others = pickOthers(word, sameKind.length >= 4 ? sameKind : pool.filter((w) => w.pos !== 'v'), 3, (w) => (formInExample(w) || w.fr).toLowerCase(), random);
    const wrong = others.map((w) => {
      const own = formInExample(w) || w.fr;
      return /^\p{Lu}/u.test(form) ? own.charAt(0).toUpperCase() + own.slice(1) : own;
    });
    return { ...base, prompt: text, hint: word.ex.ta, options: shuffle([form, ...wrong], random), answer: form };
  }
  if (type === 'build') {
    return { ...base, prompt: word.ex.ta, words: shuffle(buildWords(word.ex.fr), random), answer: word.ex.fr };
  }
  throw new Error(`exercice inconnu : ${type}`);
}

// Juste ou faux.
export function isRight(question, given) {
  if (question.type === 'build') return comparable(joinWords(given)) === comparable(question.answer);
  return given === question.answer;
}

// Séance : un exercice par mot, en variant les types (chaque mot reçoit le type le moins utilisé
// parmi ceux qui lui conviennent, au hasard en cas d'égalité).
export function buildSession(words, pool, { random = Math.random, size = SESSION_WORDS } = {}) {
  const used = {};
  return words.slice(0, size).map((word) => {
    const types = shuffle(exerciseTypes(word), random).sort((a, b) => (used[a] ?? 0) - (used[b] ?? 0));
    const type = types[0];
    used[type] = (used[type] ?? 0) + 1;
    return makeQuestion(word, type, pool, random);
  });
}

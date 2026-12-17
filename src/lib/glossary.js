// Dictionnaire au toucher : sens tamoul d'un mot français touché dans une leçon ou une histoire.
// Trois sources, chargées seulement au premier mot touché (fichiers séparés du bundle) :
//   1. data/glossary-core.js : mots-outils (le, de, avec, pourquoi…) ;
//   2. data/glossary.json : vocabulaire des leçons (npm run build:glossary) ;
//   3. le conjugueur : les formes des 122 verbes, du présent au subjonctif (parlais → parler, suis → être / suivre).
// Un mot introuvable est signalé honnêtement : aucune traduction n'est inventée.
export const normalizeWord = (word) => word.toLowerCase().replace(/[’‘]/g, "'").replace(/^[«"(\-–—]+|[»",.;:!?)…]+$/g, '').replace(/\(\p{L}*\)?$/u, '').trim();

// « l'arbre » → ["l'", "arbre"] ; « jusqu'à » → ["jusqu'", "à"].
export function splitElision(word) {
  const match = normalizeWord(word).match(/^((?:l|j|d|n|m|t|s|c|qu|jusqu|lorsqu|puisqu)')(.+)$/);
  return match ? [match[1], match[2]] : [null, normalizeWord(word)];
}

// Formes de verbes : forme → [{ inf, ta }], construit à partir du conjugueur.
export function buildVerbForms({ VERB_LIST, conjugate, pastParticiple }) {
  const forms = new Map();
  const add = (form, verb) => {
    const key = normalizeWord(form);
    if (!key) return;
    const list = forms.get(key) ?? [];
    if (!list.some((item) => item.inf === verb.id)) list.push({ inf: verb.id, ta: verb.ta });
    forms.set(key, list);
  };
  for (const verb of VERB_LIST) {
    add(verb.inf, verb);
    for (const tense of ['present', 'imparfait', 'futurSimple', 'conditionnel', 'subjonctif']) {
      for (const row of conjugate(verb, tense) ?? []) add(splitElision(row.text.split(' ').at(-1))[1], verb);
    }
    for (const row of conjugate(verb, 'imperative') ?? []) add(row.text.split('-')[0], verb);
    const pp = pastParticiple(verb);
    for (const ending of ['', 'e', 's', 'es']) if (!pp.endsWith('s') || ending !== 's') add(pp + ending, verb);
  }
  return forms;
}

let sources = null;
export function loadGlossary() {
  sources ??= Promise.all([import('../data/glossary-core'), import('../data/glossary.json'), import('./conjugate')]).then(
    ([core, vocab, conjugator]) => ({ core: core.default, vocab: vocab.default, verbs: buildVerbForms(conjugator) }),
    (error) => {
      sources = null; // hors connexion : on pourra réessayer au prochain mot touché
      throw error;
    }
  );
  return sources;
}

// Résultat : { word, prefix?, isName, entries: [{ kind: 'core'|'word'|'verb', fr, ta, note?, level?, form? }] }.
export function lookupWord(raw, { core, vocab, verbs }) {
  const [prefix, word] = splitElision(raw);
  const entries = [];
  const fromKey = (key) => {
    if (core[key]) entries.push({ kind: 'core', fr: key, ta: core[key].ta, note: core[key].note });
    if (vocab[key] && vocab[key][0] !== core[key]?.ta) entries.push({ kind: 'word', fr: vocab[key][1], ta: vocab[key][0], level: vocab[key][2] });
    for (const verb of verbs.get(key) ?? []) entries.push({ kind: 'verb', fr: verb.inf, ta: verb.ta, form: key });
  };
  fromKey(word);
  // Inversion et mots composés : « est-ce », « allez-vous », « travaille-t-elle ».
  if (!entries.length && word.includes('-')) for (const part of word.split('-')) if (part.length > 1) fromKey(part);
  // Pluriel ou féminin d'un mot connu : fleurs → fleur, grande → grand, chevaux → cheval.
  if (!entries.length) {
    const candidates = [word.replace(/s$/, ''), word.replace(/x$/, ''), word.replace(/aux$/, 'al'), word.replace(/es$/, ''), word.replace(/e$/, '')];
    for (const candidate of new Set(candidates)) if (candidate !== word && candidate.length > 1) fromKey(candidate);
  }
  // Nom propre (Paris, Priya…) : majuscule dans le texte, absent du dictionnaire.
  const isName = !entries.length && /^\p{Lu}/u.test(raw.replace(/^[«"(]+/, '')) && !/^\p{Lu}/u.test(raw.slice(1).replace(/[^\p{L}]/gu, '') || 'a');
  const prefixEntry = prefix && core[prefix] ? { fr: prefix, ta: core[prefix].ta, note: core[prefix].note } : null;
  return { word, prefix: prefixEntry, entries, isName };
}

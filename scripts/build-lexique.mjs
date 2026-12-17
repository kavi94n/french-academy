// Génère src/data/lexique/<niveau>.json : le « சொல் களஞ்சியம் » (lexique) de chaque niveau.
// Sources, dans cet ordre :
//   1. les listes de vocabulaire de toutes les leçons du niveau (traduction tamoule déjà relue),
//      classées par leçon (= thème), avec un exemple tiré de la leçon quand le mot y apparaît ;
//   2. les mots ajoutés à la main dans src/data/lexique-extra/<niveau>/*.js (mots présents dans les
//      contenus du niveau mais absents des listes), avec image, sens et explication en tamoul.
// Image : l'émoji du mot (liste, ajout ou src/data/lexique-emoji.js), sinon celui de son thème.
//
// Run: npm run build:lexique            (écrit les 4 fichiers)
//      npm run build:lexique -- --missing A1   (liste les mots des contenus A1 encore absents)
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { collectFrenchStrings } from '../src/lib/audio-library.js';
import { ALL_TENSES, VERB_LIST, conjugate } from '../src/lib/conjugate.js';
import CORE from '../src/data/glossary-core.js';
import EMOJI from '../src/data/lexique-emoji.js';

const dataDir = fileURLToPath(new URL('../src/data/', import.meta.url));
const LEVELS = ['a1', 'a2', 'b1', 'b2'];
const ARTICLE = /^(?:le |la |les |l'|un |une |des |du |de la |de l'|mon |ma |mes |son |sa |ses |ce |cet |cette |ces )/i;
const TAMIL = /[஀-௿]/;
const LETTER = /\p{L}{2,}/u;

const clean = (text) => String(text).replace(/[’‘]/g, "'").trim();
export const headword = (fr) =>
  clean(fr)
    .split(/ — | \/ |, /)[0]
    .replace(/\s*\(.*?\)\s*/g, ' ')
    .replace(/[.!?;:]+$/, '')
    .replace(ARTICLE, '')
    .trim()
    .toLowerCase();

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function load(path) {
  return (await import(pathToFileURL(path).href)).default;
}

async function lessonsOf(level) {
  const files = [`original/${level}.js`, ...readdirSync(join(dataDir, 'content')).filter((name) => name.startsWith(`${level}-`)).sort().map((name) => `content/${name}`)];
  const lessons = [];
  for (const file of files) lessons.push(...(await load(join(dataDir, file))));
  return lessons;
}

async function examplesOf(level, lessonId) {
  const path = join(dataDir, 'enrichments', level, `${lessonId}.js`);
  if (!existsSync(path)) return [];
  const data = await load(path);
  return (data.examples ?? []).filter((example) => example?.fr && TAMIL.test(example.ta ?? ''));
}

function findExample(examples, word) {
  if (!word || word.length < 2) return null;
  const pattern = new RegExp(`(^|[^\\p{L}])${escapeRegExp(word)}([^\\p{L}]|$)`, 'iu');
  const found = examples.find((example) => pattern.test(clean(example.fr)));
  return found ? { fr: found.fr, ta: found.ta } : null;
}

async function extrasOf(level) {
  const dir = join(dataDir, 'lexique-extra', level);
  if (!existsSync(dir)) return [];
  const groups = [];
  for (const name of readdirSync(dir).filter((file) => file.endsWith('.js')).sort()) groups.push(await load(join(dir, name)));
  return groups;
}

export async function buildLexique(level) {
  const themes = [];
  const words = [];
  const seen = new Set();
  const heads = new Set();
  const add = (entry, { skipKnownHeadword = false } = {}) => {
    const key = clean(entry.fr).toLowerCase();
    const head = headword(entry.fr);
    if (seen.has(key) || (skipKnownHeadword && heads.has(head))) return;
    seen.add(key);
    heads.add(head);
    words.push(entry);
  };

  for (const lesson of await lessonsOf(level)) {
    const vocabulary = (lesson.vocabulary ?? []).filter((item) => LETTER.test(item.fr) && TAMIL.test(item.ta));
    if (vocabulary.length === 0) continue;
    const theme = `l${lesson.id}`;
    themes.push({ id: theme, fr: lesson.french, ta: lesson.title, icon: lesson.cover ?? '📘', lesson: lesson.id });
    const examples = await examplesOf(level, lesson.id);
    for (const item of vocabulary) {
      const word = headword(item.fr);
      const entry = { fr: clean(item.fr), ta: item.ta.trim(), t: theme, img: item.emoji ?? EMOJI[word] ?? null };
      const example = findExample(examples, word);
      if (example) entry.ex = example;
      add(entry);
    }
  }

  for (const [index, group] of (await extrasOf(level)).entries()) {
    const theme = `x${index + 1}`;
    themes.push({ id: theme, fr: group.theme.fr, ta: group.theme.ta, icon: group.theme.icon });
    for (const item of group.words) {
      const entry = { fr: clean(item.fr), ta: item.ta.trim(), t: theme, img: item.img ?? EMOJI[headword(item.fr)] ?? null };
      if (item.note) entry.note = item.note;
      if (item.ex) entry.ex = { fr: item.ex[0], ta: item.ex[1] };
      add(entry, { skipKnownHeadword: true }); // déjà dans une liste de leçon : pas de doublon
    }
  }
  return { level: level.toUpperCase(), themes, words };
}

// ------------------------------------------------------------------ couverture des contenus
function dataFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return dataFiles(path);
    return name.endsWith('.js') && !name.includes('.test.') ? [path] : [];
  });
}

function verbForms() {
  const forms = new Map();
  for (const verb of VERB_LIST) {
    forms.set(verb.inf, verb.inf);
    for (const tense of ALL_TENSES) {
      try {
        for (const row of conjugate(verb, tense)) {
          // Seul le dernier mot est le verbe lui-même (« j'ai parlé » → parlé) : les auxiliaires
          // et les pronoms ne doivent pas être ramenés à ce verbe.
          const token = clean(row.text).toLowerCase().split(/[\s']+/).pop();
          if (token && token.length > 2 && !forms.has(token)) forms.set(token, verb.inf);
        }
      } catch {
        // temps indisponible pour ce verbe
      }
    }
  }
  return forms;
}

// Mots (formes de base approchées) des contenus d'un niveau absents du lexique et des mots-outils.
export async function missingWords(level, known) {
  const strings = new Set();
  for (const path of dataFiles(dataDir)) {
    const rel = path.slice(dataDir.length).replace(/\\/g, '/').toLowerCase();
    if (!new RegExp(`(^|/)${level}([/.-])`).test(rel) || rel.startsWith('lexique')) continue;
    try {
      collectFrenchStrings(await load(path), strings);
    } catch {
      // chargeur Vite (import.meta.glob) : ignoré
    }
  }
  const verbs = verbForms();
  const counts = new Map();
  const lowerSeen = new Set();
  for (const text of strings) for (const raw of clean(text).split(/[^\p{L}'-]+/u)) if (raw && raw === raw.toLowerCase()) lowerSeen.add(raw.replace(/^(?:[a-z]|qu)'/, ''));
  for (const text of strings) {
    for (const raw of clean(text).toLowerCase().split(/[^a-zàâäçéèêëîïôöùûüÿœæ'-]+/)) {
      let word = raw.replace(/^(?:[a-z]|qu)'/, '').replace(/^-+|-+$/g, '');
      if (word.length < 3 || CORE[word] || !lowerSeen.has(word)) continue; // noms propres : ignorés
      word = verbs.get(word) ?? word;
      if (known.has(word) || known.has(word.replace(/s$|x$/, '')) || known.has(word.replace(/e?s$/, '')) || known.has(word.replace(/e$/, ''))) continue;
      counts.set(word, (counts.get(word) ?? 0) + 1);
    }
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]);
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const missingIndex = process.argv.indexOf('--missing');
  const outDir = join(dataDir, 'lexique');
  mkdirSync(outDir, { recursive: true });
  const known = new Set();
  for (const level of LEVELS) {
    const lexique = await buildLexique(level);
    lexique.words.forEach((word) => known.add(headword(word.fr)));
    if (missingIndex === -1) {
      writeFileSync(join(outDir, `${level}.json`), `${JSON.stringify(lexique)}\n`);
      const withImage = lexique.words.filter((word) => word.img).length;
      console.log(`${lexique.level} : ${lexique.words.length} mots, ${lexique.themes.length} thèmes, ${withImage} avec leur propre image.`);
    } else if (process.argv[missingIndex + 1]?.toLowerCase() === level) {
      const missing = await missingWords(level, known);
      console.log(`${lexique.level} : ${missing.length} mots des contenus encore absents du lexique (les plus fréquents d'abord) :`);
      console.log(missing.map(([word, count]) => `${word} (${count})`).join(', '));
    }
  }
}

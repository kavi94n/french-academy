// « Construire des phrases » : vérification des réponses, diagnostic de l'erreur, scores par point
// de grammaire et bilan d'un niveau. Fonctions pures (testées par src/lib/phrases.test.js).
import { normalizeAnswer } from './exercises';
import { FOCUS, PHRASE_PASS, seriesRef } from '../data/phrase-catalog';

const stripAccents = (text) => text.normalize('NFD').replace(/[̀-ͯ]/g, '');

// Comme normalizeAnswer, et en plus : virgules ignorées (« Hier, je… » = « Hier je… »),
// espace avant « ? » / « ! » ignorée, tirets unifiés.
export function comparable(text) {
  return normalizeAnswer(String(text ?? '').replace(/[‐-―]/g, '-').replace(/,/g, ' '))
    .replace(/\s+([?!])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

// Phrase écrite avec des étiquettes : « j' » + « ai » donne « j'ai ».
export function joinWords(words) {
  return words.join(' ').replace(/'\s+/g, "'").replace(/\s+([,.?!])/g, '$1');
}

// { result: 'correct' | 'accents' | 'wrong', expected, matched }
export function checkPhrase(question, given) {
  if (question.type === 'choice' || question.type === 'connector') {
    const ok = given === question.answer;
    return { result: ok ? 'correct' : 'wrong', expected: question.full, matched: ok ? question.full : null };
  }
  const answer = comparable(given);
  if (!answer) return { result: 'wrong', expected: question.answers[0], matched: null };
  for (const expected of question.answers) {
    if (comparable(expected) === answer) return { result: 'correct', expected, matched: expected };
  }
  for (const expected of question.answers) {
    if (stripAccents(comparable(expected)) === stripAccents(answer)) return { result: 'accents', expected, matched: expected };
  }
  return { result: 'wrong', expected: closest(question.answers, answer), matched: null };
}

const tokens = (text) => comparable(text).replace(/'/g, "' ").replace(/[.?!]/g, '').split(/\s+/).filter(Boolean);

// Réponse acceptée la plus proche de celle de l'élève (le plus de mots en commun).
function closest(answers, given) {
  const mine = tokens(given);
  let best = answers[0];
  let bestScore = -1;
  for (const answer of answers) {
    const theirs = tokens(answer);
    const score = theirs.filter((word) => mine.includes(word)).length - Math.abs(theirs.length - mine.length);
    if (score > bestScore) {
      best = answer;
      bestScore = score;
    }
  }
  return best;
}

const WORDS = {
  negation: ["ne", "n'", 'pas', 'plus', 'jamais', 'rien', 'personne', 'aucun', 'aucune'],
  article: ['le', 'la', 'les', "l'", 'un', 'une', 'des', 'du', 'de', "d'"],
  preposition: ['à', 'au', 'aux', 'en', 'dans', 'sur', 'sous', 'chez', 'pour', 'avec', 'sans', 'par', 'vers', 'entre', 'depuis', 'pendant', 'avant', 'après', 'devant', 'derrière', 'de', "d'", 'du'],
  connecteur: ['et', 'mais', 'ou', 'donc', 'parce', 'que', "qu'", 'quand', 'lorsque', 'puis', 'ensuite', 'car', 'si', "s'", 'comme', 'pourtant', 'cependant', 'alors', 'puisque', 'tandis', 'même', 'bien', 'afin', 'pour'],
  pronom: ['je', "j'", 'tu', 'il', 'elle', 'on', 'nous', 'vous', 'ils', 'elles', 'me', "m'", 'te', "t'", 'se', "s'", 'lui', 'leur', 'y', 'en', 'le', 'la', 'les', 'moi', 'toi', 'eux'],
  relatif: ['qui', 'que', "qu'", 'où', 'dont', 'lequel', 'laquelle']
};

// Deux mots de même racine (« acheté » / « acheter », « petit » / « petite »).
const sameStem = (a, b) => {
  const x = stripAccents(a);
  const y = stripAccents(b);
  const n = Math.min(4, x.length, y.length);
  return n >= 3 && x.slice(0, n) === y.slice(0, n);
};
const agreementOnly = (a, b) => {
  const strip = (word) => stripAccents(word).replace(/(es|e|s|x)$/, '');
  return strip(a) === strip(b);
};

// Nature de l'erreur : 'ordre' | 'negation' | 'article' | … | 'accord' | 'conjugaison' | 'autre'.
// `focus` (point travaillé par la question) départage les mots qui ont deux natures (« du », « le »).
export function diagnose(given, expected, focus) {
  const mine = tokens(given);
  const right = tokens(expected);
  if (!mine.length) return 'autre';
  if ([...mine].sort().join(' ') === [...right].sort().join(' ')) return 'ordre';
  const missing = right.filter((word) => !mine.includes(word));
  const extra = mine.filter((word) => !right.includes(word));
  const changed = [...missing, ...extra];
  for (const a of missing) {
    for (const b of extra) {
      if (sameStem(a, b)) {
        if (agreementOnly(a, b) && focus !== 'conjugaison' && focus !== 'temps') return 'accord';
        return focus === 'temps' || focus === 'subjonctif' || focus === 'hypothese' ? focus : 'conjugaison';
      }
    }
  }
  const kinds = Object.keys(WORDS).filter((kind) => changed.some((word) => WORDS[kind].includes(word)));
  if (kinds.includes(focus)) return focus;
  if (kinds.includes('negation')) return 'negation';
  return kinds[0] ?? 'autre';
}

// Explication courte de la nature de l'erreur (tamoul, terme français entre parenthèses).
export const DIAGNOSIS = {
  ordre: 'சொற்கள் சரி, ஆனால் வரிசை தவறு (ordre des mots).',
  negation: 'எதிர்மறை (négation) தவறு: ne … pas வினைச்சொல்லைச் சுற்றி வரும்.',
  article: 'சுட்டுச்சொல் (article) தவறு: le, la, les, un, une, des, du…',
  preposition: 'முன்னிடைச்சொல் (préposition) தவறு: à, au, en, dans, chez…',
  connecteur: 'இணைப்புச்சொல் (connecteur) தவறு: இரண்டு கருத்துகளுக்கு இடையிலான உறவைப் பாருங்கள்.',
  pronom: 'பதிலிடுபெயர் (pronom) தவறு.',
  relatif: 'தொடர்புப் பதிலிடுபெயர் (pronom relatif) தவறு: qui, que, où, dont.',
  accord: 'பால் / எண் இசைவு (accord) தவறு: ஆண்பால், பெண்பால், ஒருமை, பன்மை.',
  conjugaison: 'வினை வடிவம் (conjugaison) தவறு: எழுவாய்க்கு ஏற்ற வடிவம் தேவை.',
  temps: 'காலம் (temps) தவறு: நிகழ்ந்த நேரத்துக்கு ஏற்ற காலத்தைத் தேர்ந்தெடுங்கள்.',
  subjonctif: 'விருப்ப வினை வடிவம் (subjonctif) தேவை.',
  hypothese: 'நிபந்தனை வாக்கியத்தின் (hypothèse avec si) காலங்கள் தவறு.',
  autre: 'சொல் தேர்வு தவறு. சரியான வாக்கியத்தை ஒப்பிட்டுப் பாருங்கள்.'
};

// Scores par point de grammaire d'une série : { article: { score, total }, … }.
export function focusScores(questions, results) {
  const scores = {};
  questions.forEach((question, index) => {
    const key = FOCUS[question.focus] ? question.focus : null;
    if (!key) return;
    scores[key] ??= { score: 0, total: 0 };
    scores[key].total += 1;
    if (results[index] && results[index] !== 'wrong') scores[key].score += 1;
  });
  return scores;
}

// Bilan d'un niveau à partir des tentatives (assessment_results, kind phrase_series), les plus récentes
// d'abord : meilleur score par série, questions réussies / ratées (meilleure tentative), points de
// grammaire (dernière tentative de chaque série) maîtrisés (≥ 80 %) ou à revoir (< 60 %).
export function phraseSummary(results, level, seriesCount = 10) {
  const best = {};
  const latest = {};
  for (const row of results) {
    if (row.kind !== 'phrase_series' || row.level !== level) continue;
    if (!latest[row.ref]) latest[row.ref] = row;
    const old = best[row.ref];
    if (!old || row.score * old.total > old.score * row.total) best[row.ref] = row;
  }
  const series = Array.from({ length: seriesCount }, (_, index) => {
    const ref = seriesRef(level, index + 1);
    const row = best[ref];
    return { id: index + 1, ref, best: row ? { score: row.score, total: row.total } : null, passed: Boolean(row && row.score * 100 >= PHRASE_PASS * row.total) };
  });
  const done = series.filter((item) => item.best);
  const right = done.reduce((sum, item) => sum + item.best.score, 0);
  const asked = done.reduce((sum, item) => sum + item.best.total, 0);
  const skills = {};
  for (const row of Object.values(latest)) {
    for (const [key, part] of Object.entries(row.skill_scores ?? {})) {
      if (!FOCUS[key] || !(part?.total > 0)) continue;
      skills[key] ??= { score: 0, total: 0 };
      skills[key].score += part.score;
      skills[key].total += part.total;
    }
  }
  const skillList = Object.entries(skills).map(([key, part]) => ({ key, ...part, percent: Math.round((part.score * 100) / part.total) }));
  return {
    series,
    completed: done.length,
    passed: series.filter((item) => item.passed).length,
    right,
    wrong: asked - right,
    percent: asked ? Math.round((right * 100) / asked) : 0,
    mastered: skillList.filter((skill) => skill.total >= 2 && skill.percent >= 80),
    toImprove: skillList.filter((skill) => skill.percent < 60)
  };
}

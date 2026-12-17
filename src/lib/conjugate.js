// Conjugueur A1–B2, à la forme affirmative ou négative :
//   A1 présent, impératif, futur proche, passé composé ; A2 imparfait, futur simple ;
//   B1 conditionnel présent, subjonctif présent, plus-que-parfait.
// Les verbes réguliers suivent des règles ; les irréguliers ont leurs formes enregistrées
// (src/data/conjugation/irregular.js). Un verbe absent de la liste n'est jamais conjugué au hasard.
import { AUX_NOTE, VERBS } from '../data/conjugation/verbs.js';
import { IRREGULAR } from '../data/conjugation/irregular.js';

export const TENSES = ['present', 'imperative', 'futurProche', 'passeCompose'];
export const ALL_TENSES = [...TENSES, 'imparfait', 'futurSimple', 'conditionnel', 'subjonctif', 'plusQueParfait'];
export const TENSE_LEVEL = {
  present: 'A1', imperative: 'A1', futurProche: 'A1', passeCompose: 'A1',
  imparfait: 'A2', futurSimple: 'A2',
  conditionnel: 'B1', subjonctif: 'B1', plusQueParfait: 'B1'
};
const SUBJECTS = ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles'];
const QUIZ_SUBJECTS = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
const REFLEXIVE = ['me', 'te', 'se', 'nous', 'vous', 'se'];
const ALLER = ['vais', 'vas', 'va', 'allons', 'allez', 'vont'];
const AVOIR = ['ai', 'as', 'a', 'avons', 'avez', 'ont'];
const ETRE = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'];
const IMPARFAIT_ENDINGS = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'];
const FUTUR_ENDINGS = ['ai', 'as', 'a', 'ons', 'ez', 'ont'];
const SUBJONCTIF_ENDINGS = ['e', 'es', 'e', 'ions', 'iez', 'ent'];
const SUBJONCTIF_SUBJECTS = ['que je', 'que tu', "qu'il / elle", 'que nous', 'que vous', "qu'ils / elles"];
const SUBJONCTIF_QUIZ = ['que je', 'que tu', "qu'il", 'que nous', 'que vous', "qu'ils"];
// Radicaux du futur et du conditionnel qui ne viennent pas de l'infinitif.
const FUTURE_STEMS = {
  être: 'ser', avoir: 'aur', aller: 'ir', faire: 'fer', venir: 'viendr', revenir: 'reviendr', devenir: 'deviendr',
  tenir: 'tiendr', pouvoir: 'pourr', vouloir: 'voudr', devoir: 'devr', savoir: 'saur', voir: 'verr',
  recevoir: 'recevr', courir: 'courr', mourir: 'mourr', envoyer: 'enverr'
};
// Subjonctif à radical propre (les autres : ils → je, tu, il, ils ; nous → nous, vous).
const SUBJONCTIF_IRREGULAR = {
  être: ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient'],
  avoir: ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'],
  aller: ['aille', 'ailles', 'aille', 'allions', 'alliez', 'aillent'],
  faire: ['fasse', 'fasses', 'fasse', 'fassions', 'fassiez', 'fassent'],
  pouvoir: ['puisse', 'puisses', 'puisse', 'puissions', 'puissiez', 'puissent'],
  savoir: ['sache', 'saches', 'sache', 'sachions', 'sachiez', 'sachent'],
  vouloir: ['veuille', 'veuilles', 'veuille', 'voulions', 'vouliez', 'veuillent']
};
// Accord avec être : (e) au singulier, (e)s au pluriel, (e)(s) pour « vous ».
const AGREEMENT = ['(e)', '(e)', '(e)', '(e)s', '(e)(s)', '(e)s'];
const startsWithVowel = (word) => /^[aeiouyhàâäéèêëîïôöùûü]/i.test(word);
// Élision de je, me, te, se, ne devant une voyelle ou un h muet : « me » + « appelle » → « m'appelle ».
const ELIDABLE = new Set(['je', 'me', 'te', 'se', 'ne']);
const elide = (short, next) => (ELIDABLE.has(short) && startsWithVowel(next) ? `${short.slice(0, -1)}'` : `${short} `);

export const verbId = (verb) => (verb.pron ? `${startsWithVowel(verb.inf) ? "s'" : 'se '}${verb.inf}` : verb.inf);
export const VERB_LIST = VERBS.map((verb) => ({ ...verb, id: verbId(verb) }));
const BY_ID = new Map(VERB_LIST.map((verb) => [verb.id, verb]));

export function getVerb(id) {
  return BY_ID.get(id) ?? null;
}

// Radical modifié devant un e muet (je, tu, il, ils) pour les verbes en -er à changement d'orthographe.
function erPresent(verb) {
  const stem = verb.inf.slice(0, -2);
  const endings = ['e', 'es', 'e', 'ons', 'ez', 'ent'];
  return endings.map((ending, person) => {
    const mute = person !== 3 && person !== 4;
    let base = stem;
    if (person === 3 && verb.pattern === 'ger') base = `${stem}e`;
    if (person === 3 && verb.pattern === 'cer') base = `${stem.slice(0, -1)}ç`;
    if (mute && verb.pattern === 'yer') base = `${stem.slice(0, -1)}i`;
    if (mute && verb.pattern === 'double') base = `${stem}${stem.at(-1)}`;
    if (mute && (verb.pattern === 'egrave' || verb.pattern === 'eaigu')) {
      // dernier e (ou é) du radical → è : achet → achèt, préfér → préfèr
      const index = Math.max(stem.lastIndexOf('e'), stem.lastIndexOf('é'));
      base = `${stem.slice(0, index)}è${stem.slice(index + 1)}`;
    }
    return base + ending;
  });
}

export function presentForms(verb) {
  if (verb.type === 'irr') return IRREGULAR[verb.inf].present;
  if (verb.type === 'er') return erPresent(verb);
  const stem = verb.inf.slice(0, -2);
  if (verb.type === 'ir') return ['is', 'is', 'it', 'issons', 'issez', 'issent'].map((e) => stem + e);
  return ['s', 's', '', 'ons', 'ez', 'ent'].map((e) => stem + e); // -re : attend
}

export function pastParticiple(verb) {
  if (verb.type === 'irr') return IRREGULAR[verb.inf].pp;
  const stem = verb.inf.slice(0, -2);
  if (verb.type === 'er') return `${stem}é`;
  if (verb.type === 'ir') return `${stem}i`;
  return `${stem}u`;
}

export function usesEtre(verb) {
  return verb.pron || verb.aux === 'etre';
}

export function hasImperative(verb) {
  return !verb.noImp;
}

function imperativeForms(verb) {
  if (verb.type === 'irr' && IRREGULAR[verb.inf].imperative) return IRREGULAR[verb.inf].imperative;
  const present = presentForms(verb);
  const tu = verb.type === 'er' ? present[0] : present[1]; // parle (sans s) ; finis, attends, fais
  return [tu, present[3], present[4]];
}

// Sujet + (pronom réfléchi) + forme, avec élision du dernier mot du sujet : j'aime, que j'aime,
// je m'appelle, tu t'habilles.
function withSubject(subject, person, verb, form) {
  if (verb.pron) return `${subject} ${elide(REFLEXIVE[person], form)}${form}`;
  const words = subject.split(' ');
  const last = words.pop();
  return `${words.length ? `${words.join(' ')} ` : ''}${elide(last, form)}${form}`;
}

// Devant -ions / -iez, « mange- » et « commenç- » redeviennent « mang- » et « commenc- » : mangions.
const softStem = (stem, ending) => (ending.startsWith('i') ? stem.replace(/ge$/, 'g').replace(/ç$/, 'c') : stem);

export function imparfaitForms(verb) {
  const stem = verb.inf === 'être' ? 'ét' : presentForms(verb)[3].replace(/ons$/, '');
  return IMPARFAIT_ENDINGS.map((ending) => softStem(stem, ending) + ending);
}

// Radical du futur et du conditionnel : achèter-, paier-, appeller-, attendr-, ser-…
export function futureStem(verb) {
  if (FUTURE_STEMS[verb.inf]) return FUTURE_STEMS[verb.inf];
  if (verb.type === 'er' && ['yer', 'egrave', 'double'].includes(verb.pattern)) return `${erPresent(verb)[0]}r`; // paie → paier
  if (verb.inf.endsWith('re')) return verb.inf.slice(0, -1);
  return verb.inf;
}

export function subjonctifForms(verb) {
  if (verb.type === 'irr' && SUBJONCTIF_IRREGULAR[verb.inf]) return SUBJONCTIF_IRREGULAR[verb.inf];
  const present = presentForms(verb);
  const strong = present[5].replace(/ent$/, '');
  const weak = present[3].replace(/ons$/, '');
  return SUBJONCTIF_ENDINGS.map((ending, person) => (person === 3 || person === 4 ? softStem(weak, ending) : strong) + ending);
}

const IMPARFAIT_AVOIR = ['avais', 'avais', 'avait', 'avions', 'aviez', 'avaient'];
const IMPARFAIT_ETRE = ['étais', 'étais', 'était', 'étions', 'étiez', 'étaient'];

// Forme négative : ne (n') + [pronom réfléchi] + verbe conjugué + pas (+ reste : participe, infinitif).
function negate(subject, person, verb, conjugated, rest = '') {
  const core = verb.pron
    ? `ne ${elide(REFLEXIVE[person], conjugated)}${conjugated}`
    : `${elide('ne', conjugated)}${conjugated}`;
  return `${subject} ${core} pas${rest ? ` ${rest}` : ''}`;
}

// Variantes d'accord acceptées dans l'exercice : allé / allée ; allés / allées ; vous : les quatre.
function agreementVariants(person) {
  if (person === 4) return ['', 'e', 's', 'es'];
  return person >= 3 ? ['s', 'es'] : ['', 'e'];
}

function personRows(build) {
  return SUBJECTS.map((subject, person) => {
    const quiz = build(QUIZ_SUBJECTS[person], person, null);
    return { person, subject, text: build(subject, person, undefined), quiz: quiz[0], accept: quiz };
  });
}

// Une ligne par personne : { person, subject, text (affichage), quiz (réponse attendue), accept (réponses
// acceptées) }. Renvoie null si le temps n'est pas utilisé pour ce verbe (impératif de pouvoir…).
// build(sujet, personne, mode) : mode undefined → texte affiché ; null → liste des réponses acceptées.
export function conjugate(verb, tense, { negative = false } = {}) {
  if (tense === 'present') {
    const forms = presentForms(verb);
    return personRows((subject, person, mode) => {
      const text = negative ? negate(subject, person, verb, forms[person]) : withSubject(subject, person, verb, forms[person]);
      return mode === null ? [text] : text;
    });
  }

  if (tense === 'futurProche') {
    const infinitive = (person) => (verb.pron ? `${elide(REFLEXIVE[person], verb.inf)}${verb.inf}` : verb.inf);
    return personRows((subject, person, mode) => {
      const text = negative
        ? negate(subject, person, { ...verb, pron: false }, ALLER[person], infinitive(person))
        : `${subject} ${ALLER[person]} ${infinitive(person)}`;
      return mode === null ? [text] : text;
    });
  }

  if (tense === 'passeCompose') {
    const pp = pastParticiple(verb);
    const etre = usesEtre(verb);
    return personRows((subject, person, mode) => {
      const aux = etre ? ETRE[person] : AVOIR[person];
      const build = (participle) =>
        negative ? negate(subject, person, verb, aux, participle) : `${withSubject(subject, person, verb, aux)} ${participle}`;
      if (mode !== null) return build(etre ? pp + AGREEMENT[person] : pp);
      return etre ? agreementVariants(person).map((ending) => build(pp + ending)) : [build(pp)];
    });
  }

  // Temps simples à six personnes : imparfait, futur simple, conditionnel, subjonctif.
  const simple = {
    imparfait: () => imparfaitForms(verb),
    futurSimple: () => FUTUR_ENDINGS.map((ending) => futureStem(verb) + ending),
    conditionnel: () => IMPARFAIT_ENDINGS.map((ending) => futureStem(verb) + ending),
    subjonctif: () => subjonctifForms(verb)
  }[tense];
  if (simple) {
    const forms = simple();
    const subjunctive = tense === 'subjonctif';
    return SUBJECTS.map((plain, person) => {
      const build = (subject) => (negative ? negate(subject, person, verb, forms[person]) : withSubject(subject, person, verb, forms[person]));
      const subject = subjunctive ? SUBJONCTIF_SUBJECTS[person] : plain;
      const quiz = build(subjunctive ? SUBJONCTIF_QUIZ[person] : QUIZ_SUBJECTS[person]);
      // Au subjonctif, la réponse est aussi acceptée sans « que » ; au futur des verbes en -yer,
      // la forme sans i (« je payerai ») est aussi correcte.
      const accept = [quiz];
      if (subjunctive) accept.push(build(QUIZ_SUBJECTS[person]));
      if (verb.pattern === 'yer' && verb.inf !== 'envoyer' && (tense === 'futurSimple' || tense === 'conditionnel')) {
        accept.push(quiz.replace(/ai(?=er)/, 'ay').replace(/oi(?=er)/, 'oy'));
      }
      return { person, subject, text: build(subject), quiz, accept };
    });
  }

  if (tense === 'plusQueParfait') {
    const pp = pastParticiple(verb);
    const etre = usesEtre(verb);
    return personRows((subject, person, mode) => {
      const aux = etre ? IMPARFAIT_ETRE[person] : IMPARFAIT_AVOIR[person];
      const build = (participle) =>
        negative ? negate(subject, person, verb, aux, participle) : `${withSubject(subject, person, verb, aux)} ${participle}`;
      if (mode !== null) return build(etre ? pp + AGREEMENT[person] : pp);
      return etre ? agreementVariants(person).map((ending) => build(pp + ending)) : [build(pp)];
    });
  }

  if (tense === 'imperative') {
    if (!hasImperative(verb)) return null;
    const forms = imperativeForms(verb);
    const persons = [1, 3, 4];
    return forms.map((form, index) => {
      const person = persons[index];
      let text;
      if (verb.pron) {
        text = negative ? `ne ${elide(REFLEXIVE[person], form)}${form} pas` : `${form}-${['toi', 'nous', 'vous'][index]}`;
      } else {
        text = negative ? `${elide('ne', form)}${form} pas` : form;
      }
      return { person, subject: ['(tu)', '(nous)', '(vous)'][index], text, quiz: text, accept: [text] };
    });
  }
  return null;
}

// Toutes les formes conjuguées d'un verbe (sans sujet) → pour retrouver l'infinitif depuis « suis ».
function bareForms(verb) {
  const forms = new Set([verb.inf, verbId(verb), pastParticiple(verb), ...presentForms(verb), ...imparfaitForms(verb),
    ...subjonctifForms(verb), ...FUTUR_ENDINGS.map((ending) => futureStem(verb) + ending),
    ...IMPARFAIT_ENDINGS.map((ending) => futureStem(verb) + ending)]);
  if (hasImperative(verb)) imperativeForms(verb).forEach((form) => forms.add(form));
  return forms;
}

const fold = (text) => String(text ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

// Recherche : début d'infinitif, forme conjuguée exacte, ou sens tamoul. Au plus `limit` verbes.
export function searchVerbs(query, limit = 8) {
  const q = fold(query).replace(/^(se |s'|je |j'|tu |il |elle |nous |vous |ils |elles )/, '');
  if (!q) return [];
  const raw = String(query).trim();
  const scored = [];
  for (const verb of VERB_LIST) {
    let score = 0;
    if (fold(verb.inf) === q || fold(verb.id) === fold(raw)) score = 4;
    else if ([...bareForms(verb)].some((form) => fold(form) === q)) score = 3;
    else if (fold(verb.inf).startsWith(q)) score = 2;
    else if (/[஀-௿]/.test(raw) && verb.ta.includes(raw)) score = 1;
    if (score) scored.push({ verb, score });
  }
  return scored.sort((a, b) => b.score - a.score || a.verb.id.localeCompare(b.verb.id, 'fr')).slice(0, limit).map((entry) => entry.verb);
}

export function verbBadges(verb) {
  return {
    group: verb.type === 'er' ? 1 : verb.type === 'ir' ? 2 : 3,
    irregular: verb.type === 'irr' || Boolean(verb.pattern),
    etre: usesEtre(verb),
    auxNote: AUX_NOTE.has(verb.inf) && !verb.pron
  };
}

// Étapes pédagogiques (sous-niveaux) : chaque niveau est découpé en 5 étapes.
// Construction à partir du PROGRAMME (programme.js), sans liste saisie à la main : l'étape k reçoit
// la k-ième part (dans l'ordre du programme, donc de difficulté) des sujets de grammaire, de
// conjugaison et de vocabulaire. Chaque leçon appartient à une seule étape (la première où elle
// apparaît). Les intitulés décrivent les sujets réellement contenus (titres tamouls à faire relire).
import { getProgramme } from './programme';

export const STAGE_COUNT = 5;

const STAGE_INFO = {
  A1: [
    { fr: 'Premiers pas en français', ta: 'பிரெஞ்சில் முதல் அடிகள்', goal: 'saluer, épeler, utiliser les articles, être et avoir' },
    { fr: 'Construire des phrases', ta: 'வாக்கியங்களை அமைத்தல்', goal: 'genre, pluriel, adjectifs, verbes au présent' },
    { fr: 'Parler de soi et de son environnement', ta: 'தன்னைப் பற்றியும் சுற்றுப்புறத்தைப் பற்றியும் பேசுதல்', goal: 'possessifs, pronoms, questions simples, maison et école' },
    { fr: 'Communiquer dans la vie quotidienne', ta: 'அன்றாட வாழ்க்கையில் தொடர்புகொள்ளுதல்', goal: 'négation, questions, prépositions, ville et transports' },
    { fr: 'Projeter, raconter et consolider', ta: 'திட்டமிடுதல், கூறுதல், வலுப்படுத்துதல்', goal: 'quantités, futur proche, premier passé composé, révision' }
  ],
  A2: [
    { fr: 'Raconter sa journée', ta: 'என் நாளைப் பற்றிக் கூறுதல்', goal: 'partitifs, pronoms COD/COI, passé composé, routine et travail' },
    { fr: 'Comparer et décrire le passé', ta: 'ஒப்பிடுதல், கடந்த காலத்தை விவரித்தல்', goal: 'relatifs, comparatifs, imparfait, voyages et achats' },
    { fr: 'Situer dans le temps et faire des démarches', ta: 'காலத்தைக் குறித்தல், அலுவல்களைச் செய்தல்', goal: 'adverbes, prépositions de temps, futur, banque et administration' },
    { fr: 'Exprimer ses sentiments et ses relations', ta: 'உணர்வுகளையும் உறவுகளையும் வெளிப்படுத்துதல்', goal: 'négation, accord du participe passé, impératif, émotions' },
    { fr: 'Expliquer, s’orienter et inviter', ta: 'விளக்குதல், வழி அறிதல், அழைத்தல்', goal: 'cause et but, conditionnel de politesse, itinéraires, invitations' }
  ],
  B1: [
    { fr: 'Le monde du travail et le récit', ta: 'பணி உலகமும் நிகழ்வுகளைக் கூறுதலும்', goal: 'pronoms approfondis, temps du passé, emploi et formation' },
    { fr: 'Informer et s’informer', ta: 'தகவல் தருதல், தகவல் பெறுதல்', goal: 'possessifs et indéfinis, futur et conditionnel, médias' },
    { fr: 'Expliquer, justifier, nuancer', ta: 'விளக்குதல், நியாயப்படுத்துதல், நுணுக்கமாகச் சொல்லுதல்', goal: 'cause, conséquence, concession, subjonctif, culture et économie' },
    { fr: 'Faire des hypothèses et rapporter des paroles', ta: 'கருதுகோள்களும் பிறர் கூற்றுகளும்', goal: 'conditions, discours indirect, passif, santé et expériences' },
    { fr: 'Débattre et argumenter', ta: 'விவாதித்தல், வாதிடுதல்', goal: 'connecteurs, mise en relief, opinions et débats' }
  ],
  B2: [
    { fr: 'Modes et hypothèses', ta: 'வினை வடிவங்களும் கருதுகோள்களும்', goal: 'subjonctif, conditionnel, hypothèses irréelles, institutions et sciences' },
    { fr: 'Le récit soutenu', ta: 'உயர் நடையில் நிகழ்வுகளைக் கூறுதல்', goal: 'plus-que-parfait, futur antérieur, passé simple, éthique et droit' },
    { fr: 'Relier et nuancer les idées', ta: 'கருத்துகளை இணைத்தல், நுணுக்கப்படுத்துதல்', goal: 'pronoms complexes, participes, médias et culture' },
    { fr: 'Argumenter avec précision', ta: 'துல்லியமாக வாதிடுதல்', goal: 'nominalisation, cause et conséquence complexes, débats' },
    { fr: 'Registres et nuances', ta: 'மொழி நடைகளும் நுணுக்கங்களும்', goal: 'connecteurs, registres, expressions idiomatiques, vocabulaire abstrait' }
  ]
};

// Découpe une liste en `parts` morceaux contigus de tailles presque égales (les premiers plus grands).
export function chunk(list, parts) {
  const out = [];
  let start = 0;
  for (let i = 0; i < parts; i += 1) {
    const size = Math.floor(list.length / parts) + (i < list.length % parts ? 1 : 0);
    out.push(list.slice(start, start + size));
    start += size;
  }
  return out;
}

const cache = {};

export function getStages(level) {
  if (cache[level]) return cache[level];
  const programme = getProgramme(level);
  const info = STAGE_INFO[level];
  if (!programme || !info) return [];
  const perSection = programme.sections.map((section) => chunk(section.topics, STAGE_COUNT));
  const seen = new Set();
  const stages = info.map((stage, index) => {
    const lessonIds = [];
    for (const sectionChunks of perSection) {
      for (const topic of sectionChunks[index]) {
        for (const id of topic.lessons) {
          if (!seen.has(id)) {
            seen.add(id);
            lessonIds.push(id);
          }
        }
      }
    }
    return { id: `${level}.${index + 1}`, level, index, ...stage, lessonIds };
  });
  cache[level] = stages;
  return stages;
}

export function getStage(level, stageId) {
  return getStages(level).find((stage) => stage.id === stageId) ?? null;
}

export function stageOfLesson(level, lessonId) {
  return getStages(level).find((stage) => stage.lessonIds.includes(Number(lessonId))) ?? null;
}

// Progression d'une étape à partir de la carte de progression (useProgress) : terminées, restantes,
// pourcentage, moyenne, prochaines leçons recommandées (ordre de l'étape).
export function stageProgress(stage, progress, key) {
  const done = stage.lessonIds.filter((id) => progress[key(stage.level, id)]);
  const remaining = stage.lessonIds.filter((id) => !progress[key(stage.level, id)]);
  const rows = done.map((id) => progress[key(stage.level, id)]);
  const scored = rows.reduce((acc, row) => ({ score: acc.score + row.score, total: acc.total + row.total }), { score: 0, total: 0 });
  return {
    done: done.length,
    total: stage.lessonIds.length,
    percent: stage.lessonIds.length ? Math.round((done.length / stage.lessonIds.length) * 100) : 0,
    average: scored.total ? Math.round((scored.score / scored.total) * 100) : null,
    remaining,
    next: remaining.slice(0, 3)
  };
}

// Étape en cours d'un niveau : la première qui n'est pas terminée (ou la dernière si tout est fait).
export function currentStage(level, progress, key) {
  const stages = getStages(level);
  return stages.find((stage) => stageProgress(stage, progress, key).remaining.length > 0) ?? stages.at(-1) ?? null;
}

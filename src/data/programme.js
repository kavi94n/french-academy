// The official A1–B2 programme (Programme pédagogique français A1–B2).
// Each level has three sections (grammaire, conjugaison, vocabulaire) whose topics keep
// the programme's numbering. `lessons` lists the lesson ids (in that level) that teach
// the topic; several topics may share a lesson. Lesson ids never change once published
// because saved progress refers to them.

import { getLessonSummaries } from './lesson-catalog';

const S = (key, title, ta, topics) => ({ key, title, ta, topics });
const T = (n, fr, lessons) => ({ n, fr, lessons });

export const programme = {
  A1: {
    title: 'A1 – Débutant',
    subtitle: 'Premiers échanges',
    goalFr: 'Apprendre les bases et communiquer dans des situations simples.',
    goalTa: 'அடிப்படைகளைக் கற்று, எளிய சூழ்நிலைகளில் உரையாடுங்கள்.',
    sections: [
      S('grammaire', 'Grammaire', 'இலக்கணம்', [
        T(1, 'Alphabet et prononciation', [1]),
        T(2, 'Les accents français', [14]),
        T(3, 'Les articles définis : le, la, les', [7]),
        T(4, 'Les articles indéfinis : un, une, des', [15]),
        T(5, 'Les articles contractés : au, aux, du, des', [16]),
        T(6, 'Le genre masculin et féminin', [17]),
        T(7, 'Le singulier et le pluriel', [18]),
        T(8, 'Les noms communs et les noms propres', [19]),
        T(9, 'Les adjectifs qualificatifs', [20]),
        T(10, 'L’accord des adjectifs', [21]),
        T(11, 'Les adjectifs possessifs : mon, ma, mes', [22]),
        T(12, 'Les adjectifs démonstratifs : ce, cet, cette, ces', [23]),
        T(13, 'Les pronoms personnels sujets', [5]),
        T(14, 'Les pronoms toniques : moi, toi, lui…', [24]),
        T(15, 'Les pronoms interrogatifs simples', [25]),
        T(16, 'La négation : ne… pas', [13]),
        T(17, 'Les questions avec est-ce que', [26]),
        T(18, 'Les mots interrogatifs : qui, quoi, où, quand, comment', [27]),
        T(19, 'Les prépositions de lieu', [28]),
        T(20, 'Les prépositions à et de', [29]),
        T(21, 'Les expressions de quantité simples', [30]),
        T(22, 'C’est / Il est / Elle est', [31]),
        T(23, 'Il y a', [32]),
        T(24, 'Les phrases affirmatives, négatives et interrogatives', [33]),
        T(25, 'La phrase simple : sujet + verbe + complément', [34])
      ]),
      S('conjugaison', 'Conjugaison', 'வினைச்சொல் வடிவங்கள்', [
        T(1, 'Le présent des verbes en -ER', [8]),
        T(2, 'Être et avoir', [6]),
        T(3, 'Aller et venir', [35]),
        T(4, 'Faire et prendre', [36]),
        T(5, 'Vouloir, pouvoir et devoir', [37]),
        T(6, 'Les verbes pronominaux au présent', [38]),
        T(7, 'Les verbes réguliers et irréguliers courants', [39]),
        T(8, 'L’impératif simple', [40]),
        T(9, 'Le futur proche', [41]),
        T(10, 'Le passé composé : introduction avec avoir et être', [42])
      ]),
      S('vocabulaire', 'Vocabulaire', 'சொற்களஞ்சியம்', [
        T(1, 'Salutations et présentations', [2, 3]),
        T(2, 'Nationalités et pays', [43]),
        T(3, 'Famille', [9]),
        T(4, 'Nombres et chiffres', [4]),
        T(5, 'Dates, jours et mois', [44]),
        T(6, 'Heure et horaires', [12]),
        T(7, 'Couleurs', [10]),
        T(8, 'Corps humain', [45]),
        T(9, 'Vêtements', [46]),
        T(10, 'Nourriture et boissons', [11]),
        T(11, 'Maison et meubles', [47]),
        T(12, 'École et études', [48]),
        T(13, 'Professions', [49]),
        T(14, 'Transports', [50]),
        T(15, 'Ville et lieux publics', [51]),
        T(16, 'Loisirs', [52]),
        T(17, 'Météo', [53]),
        T(18, 'Animaux', [54]),
        T(19, 'Courses et magasins', [55]),
        T(20, 'Activités quotidiennes', [56])
      ])
    ]
  },

  A2: {
    title: 'A2 – Élémentaire',
    subtitle: 'Communication quotidienne',
    goalFr: 'Raconter, décrire, comparer et parler de ses expériences.',
    goalTa: 'நிகழ்வுகளைச் சொல்லுங்கள், விவரியுங்கள், ஒப்பிடுங்கள், உங்கள் அனுபவங்களைப் பகிருங்கள்.',
    sections: [
      S('grammaire', 'Grammaire', 'இலக்கணம்', [
        T(1, 'Les articles partitifs : du, de la, de l’, des', [12]),
        T(2, 'La quantité : beaucoup de, peu de, assez de', [13]),
        T(3, 'Les pronoms COD : me, te, le, la, nous, vous, les', [9]),
        T(4, 'Les pronoms COI : lui, leur', [9]),
        T(5, 'Les pronoms y et en : introduction', [14]),
        T(6, 'Les pronoms relatifs simples : qui, que, où', [15]),
        T(7, 'Les adjectifs possessifs approfondis', [16]),
        T(8, 'Les adjectifs démonstratifs approfondis', [17]),
        T(9, 'Les comparatifs : plus, moins, aussi… que', [10]),
        T(10, 'Les superlatifs : le plus, le moins', [10]),
        T(11, 'Les adverbes de fréquence', [18]),
        T(12, 'Les adverbes de manière en -ment', [19]),
        T(13, 'Les prépositions de temps', [20]),
        T(14, 'Les prépositions de lieu et de déplacement', [21]),
        T(15, 'Les expressions de durée', [22]),
        T(16, 'Les pronoms indéfinis : quelqu’un, personne, rien', [23]),
        T(17, 'La négation : ne… jamais, plus, rien, personne', [24]),
        T(18, 'L’interrogation avec inversion', [25]),
        T(19, 'L’accord du participe passé avec être', [26]),
        T(20, 'L’accord du participe passé : introduction avec avoir', [27]),
        T(21, 'Les verbes suivis de l’infinitif', [28]),
        T(22, 'Les verbes suivis de à et de', [29]),
        T(23, 'Les expressions de cause simples', [30]),
        T(24, 'Les expressions de but simples', [31])
      ]),
      S('conjugaison', 'Conjugaison', 'வினைச்சொல் வடிவங்கள்', [
        T(1, 'Présent des verbes irréguliers', [32]),
        T(2, 'Passé composé avec avoir', [1]),
        T(3, 'Passé composé avec être', [33]),
        T(4, 'Accord du participe passé avec être', [26]),
        T(5, 'Imparfait : introduction', [34]),
        T(6, 'Passé composé et imparfait : première distinction', [35]),
        T(7, 'Futur simple : introduction', [36]),
        T(8, 'Futur proche et futur simple', [5, 36]),
        T(9, 'Impératif affirmatif et négatif', [37]),
        T(10, 'Les verbes pronominaux au passé composé', [38]),
        T(11, 'Conditionnel de politesse : je voudrais, j’aimerais', [39]),
        T(12, 'Les verbes devoir, pouvoir, vouloir', [40])
      ]),
      S('vocabulaire', 'Vocabulaire', 'சொற்களஞ்சியம்', [
        T(1, 'Vie quotidienne et routine', [4]),
        T(2, 'Travail et entreprise', [41]),
        T(3, 'Logement et location', [8]),
        T(4, 'Santé et rendez-vous médicaux', [7]),
        T(5, 'Restaurant et alimentation', [2]),
        T(6, 'Voyages et vacances', [11]),
        T(7, 'Hôtel et réservation', [42]),
        T(8, 'Achats et consommation', [6]),
        T(9, 'Banque et argent', [43]),
        T(10, 'Administration française', [44]),
        T(11, 'Téléphone et communication', [45]),
        T(12, 'Technologie et Internet', [46]),
        T(13, 'Sports et activités physiques', [47]),
        T(14, 'Émotions et sentiments', [48]),
        T(15, 'Relations sociales', [49]),
        T(16, 'Environnement', [50]),
        T(17, 'Orientation et itinéraires', [3]),
        T(18, 'Services publics', [51]),
        T(19, 'Incidents et problèmes', [52]),
        T(20, 'Invitations et événements', [53])
      ])
    ]
  },

  B1: {
    title: 'B1 – Intermédiaire',
    subtitle: 'Autonomie',
    goalFr: 'Exprimer ses opinions, raconter des événements et argumenter simplement.',
    goalTa: 'கருத்துகளை வெளிப்படுத்துங்கள், நிகழ்வுகளை விவரியுங்கள், எளிமையாக வாதிடுங்கள்.',
    sections: [
      S('grammaire', 'Grammaire', 'இலக்கணம்', [
        T(1, 'Les pronoms COD et COI approfondis', [11]),
        T(2, 'La double pronominalisation', [12]),
        T(3, 'Les pronoms y et en', [8]),
        T(4, 'Les pronoms relatifs : qui, que, dont, où', [4]),
        T(5, 'Les pronoms démonstratifs', [13]),
        T(6, 'Les pronoms possessifs', [14]),
        T(7, 'Les pronoms indéfinis', [15]),
        T(8, 'Les adjectifs et pronoms interrogatifs', [16]),
        T(9, 'Les propositions subordonnées relatives', [17]),
        T(10, 'Les propositions complétives', [18]),
        T(11, 'La cause : parce que, puisque, comme, étant donné que', [19]),
        T(12, 'La conséquence : donc, alors, si bien que', [20]),
        T(13, 'Le but : pour que, afin que, pour', [21]),
        T(14, 'L’opposition : mais, pourtant, cependant', [22]),
        T(15, 'La concession : bien que, même si, malgré', [23]),
        T(16, 'La condition : si + présent, futur', [24]),
        T(17, 'La condition : si + imparfait, conditionnel', [25]),
        T(18, 'Le discours indirect', [26]),
        T(19, 'La voix passive : introduction', [27]),
        T(20, 'Le gérondif', [28]),
        T(21, 'Les participes présents', [29]),
        T(22, 'Les connecteurs logiques', [30]),
        T(23, 'La mise en relief : c’est… qui / que', [31]),
        T(24, 'L’expression de l’hypothèse', [32])
      ]),
      S('conjugaison', 'Conjugaison', 'வினைச்சொல் வடிவங்கள்', [
        T(1, 'Présent approfondi', [33]),
        T(2, 'Passé composé et imparfait', [1]),
        T(3, 'Plus-que-parfait', [7]),
        T(4, 'Futur simple', [3]),
        T(5, 'Futur antérieur : introduction', [34]),
        T(6, 'Conditionnel présent', [6]),
        T(7, 'Conditionnel passé : introduction', [35]),
        T(8, 'Subjonctif présent', [36]),
        T(9, 'Impératif approfondi', [37]),
        T(10, 'Discours indirect et concordance des temps', [26]),
        T(11, 'Passé récent', [38]),
        T(12, 'Gérondif et participe présent', [28, 29])
      ]),
      S('vocabulaire', 'Vocabulaire', 'சொற்களஞ்சியம்', [
        T(1, 'Monde professionnel', [39]),
        T(2, 'Recherche d’emploi et entretien', [5]),
        T(3, 'Formation et éducation', [40]),
        T(4, 'Société et vie collective', [41]),
        T(5, 'Environnement et écologie', [42]),
        T(6, 'Médias et actualités', [10]),
        T(7, 'Réseaux sociaux', [43]),
        T(8, 'Technologie et intelligence artificielle', [44]),
        T(9, 'Culture et traditions', [45]),
        T(10, 'Économie et consommation', [46]),
        T(11, 'Immigration et intégration', [47]),
        T(12, 'Relations humaines', [48]),
        T(13, 'Sentiments complexes', [9]),
        T(14, 'Santé et prévention', [49]),
        T(15, 'Événements et expériences', [50]),
        T(16, 'Voyages et découvertes', [51]),
        T(17, 'Justice et règles sociales', [52]),
        T(18, 'Problèmes et solutions', [53]),
        T(19, 'Opinions et débats', [2]),
        T(20, 'Expressions idiomatiques courantes', [54])
      ])
    ]
  },

  B2: {
    title: 'B2 – Avancé',
    subtitle: 'Maîtrise indépendante',
    goalFr: 'Argumenter, nuancer, débattre et comprendre des discours complexes.',
    goalTa: 'வாதிடுங்கள், நுணுக்கமாகப் பேசுங்கள், விவாதியுங்கள், சிக்கலான உரைகளைப் புரிந்துகொள்ளுங்கள்.',
    sections: [
      S('grammaire', 'Grammaire', 'இலக்கணம்', [
        T(1, 'Subjonctif présent approfondi', [1]),
        T(2, 'Subjonctif passé', [11]),
        T(3, 'Indicatif ou subjonctif', [12]),
        T(4, 'Concordance des temps', [13]),
        T(5, 'Conditionnel présent et passé', [14]),
        T(6, 'Hypothèses irréelles du passé', [2]),
        T(7, 'Plus-que-parfait approfondi', [15]),
        T(8, 'Futur antérieur', [16]),
        T(9, 'Passé simple : compréhension et emploi', [17]),
        T(10, 'Voix passive approfondie', [3]),
        T(11, 'Discours indirect au passé', [5]),
        T(12, 'Double pronominalisation approfondie', [18]),
        T(13, 'Pronoms relatifs composés : lequel, auquel, duquel', [19]),
        T(14, 'Pronoms relatifs complexes', [20]),
        T(15, 'Participes présents et adjectifs verbaux', [21]),
        T(16, 'Gérondif approfondi', [6]),
        T(17, 'Infinitif passé', [22]),
        T(18, 'Nominalisation', [23]),
        T(19, 'Mise en relief et emphase', [24]),
        T(20, 'Concession et opposition complexes', [9]),
        T(21, 'Cause et conséquence complexes', [25]),
        T(22, 'Condition et hypothèse complexes', [26]),
        T(23, 'Connecteurs argumentatifs', [4]),
        T(24, 'Registre soutenu et registre courant', [27, 10]),
        T(25, 'Expressions idiomatiques avancées', [8]),
        T(26, 'Nuances de sens et précision lexicale', [28])
      ]),
      S('conjugaison', 'Conjugaison', 'வினைச்சொல் வடிவங்கள்', [
        T(1, 'Subjonctif présent et passé', [1, 11]),
        T(2, 'Conditionnel présent et passé', [14]),
        T(3, 'Plus-que-parfait', [15]),
        T(4, 'Futur antérieur', [16]),
        T(5, 'Passé simple', [17]),
        T(6, 'Concordance des temps', [13]),
        T(7, 'Discours indirect au passé', [5]),
        T(8, 'Formes passives à différents temps', [3]),
        T(9, 'Hypothèses et conditionnel passé', [2]),
        T(10, 'Valeurs et nuances des temps du passé', [29])
      ]),
      S('vocabulaire', 'Vocabulaire', 'சொற்களஞ்சியம்', [
        T(1, 'Politique et institutions', [30]),
        T(2, 'Économie et mondialisation', [31]),
        T(3, 'Sciences et innovations', [32]),
        T(4, 'Intelligence artificielle et numérique', [33]),
        T(5, 'Éthique et société', [34]),
        T(6, 'Enjeux environnementaux', [35]),
        T(7, 'Éducation et égalité des chances', [36]),
        T(8, 'Droit et citoyenneté', [37]),
        T(9, 'Travail et transformations professionnelles', [38]),
        T(10, 'Médias et désinformation', [39]),
        T(11, 'Culture et patrimoine', [40]),
        T(12, 'Littérature et arts', [41]),
        T(13, 'Psychologie et comportement', [42]),
        T(14, 'Relations internationales', [43]),
        T(15, 'Débats de société', [44]),
        T(16, 'Argumentation et persuasion', [7]),
        T(17, 'Expressions idiomatiques avancées', [8]),
        T(18, 'Synonymes et antonymes nuancés', [45]),
        T(19, 'Registres de langue', [27]),
        T(20, 'Vocabulaire abstrait', [46])
      ])
    ]
  }
};

// Lesson summaries (id, title, french, description, cover) of a level in programme order
// (used for prev/next and "next lesson"). Full content: content-loader.js.
export function getOrderedLessons(level) {
  const lessons = getLessonSummaries(level);
  const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]));
  return getOrderedLessonIds(level, [...byId.keys()]).map((id) => byId.get(id));
}

export function getProgramme(level) {
  return programme[level] ?? null;
}

// Lesson ids of a level in programme order (each id once), followed by any lesson
// the programme doesn't reference. `existingIds` = ids that actually have content.
export function getOrderedLessonIds(level, existingIds) {
  const seen = new Set();
  const ordered = [];
  for (const section of programme[level]?.sections ?? []) {
    for (const topic of section.topics) {
      for (const id of topic.lessons) {
        if (!seen.has(id) && existingIds.includes(id)) {
          seen.add(id);
          ordered.push(id);
        }
      }
    }
  }
  for (const id of [...existingIds].sort((a, b) => a - b)) {
    if (!seen.has(id)) ordered.push(id);
  }
  return ordered;
}

// First programme topic that teaches the lesson: { section, topic } or null.
export function findTopic(level, lessonId) {
  for (const section of programme[level]?.sections ?? []) {
    for (const topic of section.topics) {
      if (topic.lessons.includes(lessonId)) return { section, topic };
    }
  }
  return null;
}

export function referencedLessonIds(level) {
  const ids = new Set();
  for (const section of programme[level]?.sections ?? []) {
    for (const topic of section.topics) topic.lessons.forEach((id) => ids.add(id));
  }
  return ids;
}

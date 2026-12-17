// Unités de compétences (étape 4 du plan pédagogique) : prononciation, compréhension de l'oral (CO),
// compréhension des écrits (CE), production orale (EO) et production écrite (EE).
//
// Un fichier par niveau et par compétence : data/skills/<niveau>/<compétence>.js, dont l'export par
// défaut est la liste des unités. Chaque fichier est chargé à la demande (import dynamique), comme les
// leçons : il n'alourdit ni la page d'accueil ni le reste de l'application.
//
// Contenus ORIGINAUX, en BROUILLON tant qu'un enseignant de FLE tamoulophone ne les a pas relus.
// Les exercices ne sont pas des sujets officiels du DELF : ils en reprennent seulement les compétences.
//
// Formes des unités (toutes : id (nombre), title { fr, ta }, intro (tamoul)) :
//   pron : explanation [tamoul], pairs [{ a, b, ta }], words [{ fr, ta }]
//   co   : situation (tamoul), lines [{ who, fr, ta }], questions [{ fr, ta, options, answer, explanation }]
//   ce   : document { kind, title, paragraphs [fr] }, glossary [{ fr, ta }], questions (comme co)
//   eo   : task { fr, ta }, phrases [{ fr, ta }], model [{ fr, ta }], checklist [tamoul]
//   ee   : task { fr, ta }, minWords, maxWords, phrases [{ fr, ta }], model { paragraphs [fr], ta }, checklist [tamoul]

export const SKILLS = [
  { key: 'pron', icon: '🗣️', ta: 'உச்சரிப்பு', fr: 'Prononciation', graded: true, delf: null },
  { key: 'co', icon: '👂', ta: 'கேட்டுப் புரிதல்', fr: 'Compréhension de l’oral', graded: true, delf: 'co' },
  { key: 'ce', icon: '📖', ta: 'படித்துப் புரிதல்', fr: 'Compréhension des écrits', graded: true, delf: 'ce' },
  { key: 'eo', icon: '🎙️', ta: 'பேசுதல்', fr: 'Production orale', graded: false, delf: 'po' },
  { key: 'ee', icon: '✍️', ta: 'எழுதுதல்', fr: 'Production écrite', graded: false, delf: 'pe' }
];

export const SKILL_LEVELS = ['A1', 'A2', 'B1', 'B2'];

// Type d'une question de compréhension (facultatif, champ `kind`) : affiché avec la question, et
// sert au bilan « ce que je réussis / ce que je dois travailler » à la fin de l'unité.
export const QUESTION_KINDS = {
  qcm: { ta: 'புரிதல்', fr: 'Compréhension' },
  vf: { ta: 'சரியா, தவறா?', fr: 'Vrai ou faux' },
  info: { ta: 'தகவலைக் கண்டுபிடி', fr: 'Information précise' },
  idee: { ta: 'முக்கியக் கருத்து', fr: 'Idée principale' },
  mot: { ta: 'சூழலில் சொல்லின் பொருள்', fr: 'Sens d’un mot' },
  intention: { ta: 'எழுதியவரின் / பேசுபவரின் நோக்கம்', fr: 'Intention' },
  resume: { ta: 'சுருக்கம்', fr: 'Résumé' },
  lieu: { ta: 'இடம்', fr: 'Lieu' },
  qui: { ta: 'பேசுபவர்கள் யார்?', fr: 'Interlocuteurs' },
  nombre: { ta: 'எண்கள், தேதிகள், நேரம்', fr: 'Nombres, dates, horaires' },
  completer: { ta: 'கேட்ட வாக்கியத்தை நிறைவு செய்', fr: 'Compléter une phrase entendue' },
  expression: { ta: 'பிரெஞ்சு வழக்குச் சொற்றொடர்', fr: 'Expression française' }
};

// Seuil de réussite d'une unité notée : le même que celui du serveur (save_assessment_result, 70 %).
export const SKILL_PASS = 70;

export function getSkill(key) {
  return SKILLS.find((skill) => skill.key === key) ?? null;
}

// Référence enregistrée dans assessment_results (ex. « co-a1-2 »), conforme au format du serveur.
export function unitRef(level, skillKey, unitId) {
  return `${skillKey}-${String(level).toLowerCase()}-${Number(unitId)}`;
}

// Détail par épreuve envoyé au serveur (clés acceptées : co, ce, po, pe, langue) ; null pour la prononciation.
export function skillScoresFor(skillKey, score, total) {
  const delf = getSkill(skillKey)?.delf;
  return delf ? { [delf]: { score, total } } : null;
}

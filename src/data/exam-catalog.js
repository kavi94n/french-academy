// Examens blancs « type DELF » (étape 5) : une épreuve d'entraînement par niveau, en 4 parties
// notées sur 25. Sujets ORIGINAUX rédigés pour l'application : ce ne sont pas des sujets officiels.
// Format (durées, nombre de productions, longueurs minimales) d'après les pages « DELF tout public »
// de France Éducation international, consultées le 28/11/2026 :
// https://www.france-education-international.fr/diplome/delf-tout-public
// Règle de réussite du DELF : 50/100 au total et au moins 5/25 dans chaque épreuve
// (même règle côté serveur : save_assessment_result, 50 % + 20 % par épreuve).

export const SECTION_POINTS = 25;
export const EXAM_PASS_POINTS = 50;
export const SECTION_MIN_POINTS = 5;

// auto : questions à choix multiple corrigées par l'application ;
// self : production auto-évaluée par l'élève avec une grille (note ESTIMÉE, pas une note officielle).
export const EXAM_SECTIONS = [
  { key: 'co', icon: '🎧', ta: 'கேட்டுப் புரிதல்', fr: 'Compréhension de l’oral', grading: 'auto' },
  { key: 'ce', icon: '📖', ta: 'படித்துப் புரிதல்', fr: 'Compréhension des écrits', grading: 'auto' },
  { key: 'pe', icon: '✍️', ta: 'எழுத்து வெளிப்பாடு', fr: 'Production écrite', grading: 'self' },
  { key: 'po', icon: '🗣️', ta: 'வாய்மொழி வெளிப்பாடு', fr: 'Production orale', grading: 'self' }
];

// Durées en minutes. Production orale : durée de l'épreuve et temps de préparation.
export const EXAM_FORMAT = {
  A1: { co: 20, ce: 30, pe: 30, po: { duration: '5–7', prep: 10 } },
  A2: { co: 25, ce: 30, pe: 45, po: { duration: '6–8', prep: 10 } },
  B1: { co: 25, ce: 45, pe: 45, po: { duration: '15', prep: 10 } },
  B2: { co: 30, ce: 60, pe: 60, po: { duration: '20', prep: 30 } }
};

export const EXAM_LEVELS = Object.keys(EXAM_FORMAT);

// Deux modes, clairement séparés :
// - exam : conditions proches de l'examen (écoute automatique et limitée, chronomètre qui ferme
//   l'épreuve, aucune correction avant la fin) ;
// - training : réécoute libre, vitesse réglable, correction et transcription après chaque épreuve.
export const EXAM_MODES = [
  { key: 'exam', icon: '📝', fr: 'Examen blanc', ta: 'தேர்வு முறை', hint: 'உண்மையான தேர்வு போல: நேரக் கட்டுப்பாடு, குறைந்த முறை கேட்டல், திருத்தம் இறுதியில் மட்டும்.' },
  { key: 'training', icon: '🎯', fr: 'Entraînement', ta: 'பயிற்சி முறை', hint: 'எத்தனை முறையும் கேட்கலாம், வேகத்தை மாற்றலாம், ஒவ்வொரு பகுதிக்குப் பிறகும் திருத்தம்.' }
];

// Nombre d'écoutes par document (DELF tout public, FEI) : deux écoutes en A1, A2 et B1 ; en B2,
// deux écoutes pour un exposé, une émission ou une chronique, une seule pour une interview ou un
// bulletin d'informations. Un exercice peut préciser `plays` (1 ou 2) ; sinon 2.
export const DEFAULT_PLAYS = 2;

export function listeningPlays(exercise) {
  return exercise?.plays === 1 ? 1 : DEFAULT_PLAYS;
}

// Déroulé automatique de l'écoute en mode examen, en secondes : lecture des questions avant
// l'écoute, pause entre deux écoutes, temps pour répondre après la dernière écoute.
// ADAPTATION DE LA PLATEFORME : les sujets officiels fixent ces temps exercice par exercice ;
// ces valeurs sont des repères proches des exemples de sujets publiés, pas des durées officielles.
export const LISTENING_TIMING = {
  A1: { read: 30, pause: 30, answer: 30 },
  A2: { read: 30, pause: 30, answer: 30 },
  B1: { read: 60, pause: 60, answer: 60 },
  B2: { read: 60, pause: 60, answer: 90 }
};

// Trois réponses possibles pour chaque critère d'une grille d'auto-évaluation.
export const GRID_CHOICES = [
  { value: 0, ta: 'இல்லை' },
  { value: 1, ta: 'ஓரளவு' },
  { value: 2, ta: 'ஆம், முழுமையாக' }
];

export function getSection(key) {
  return EXAM_SECTIONS.find((section) => section.key === key) ?? null;
}

// Identifiant enregistré (assessment_results.ref) : « A1-blanc-1 ».
export function examRef(level, examId) {
  return `${level}-blanc-${Number(examId)}`;
}

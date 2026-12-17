// « Construire des phrases » : 10 séries de 10 questions par niveau (A1 à B2).
// Un fichier par niveau : data/phrases/<niveau>.js, chargé à la demande (comme les compétences).
//
// Contenus ORIGINAUX, en BROUILLON tant qu'un enseignant de FLE tamoulophone ne les a pas relus.
//
// Forme d'une série : { id (1-10), title { fr, ta }, theme (tamoul), questions [10] }.
// Forme d'une question (toutes : type, focus (clé de FOCUS), rule (explication en tamoul, avec le terme
// français entre parenthèses), ta (consigne ou sens en tamoul, facultatif)) :
//   order     : words [mots, tous à utiliser], answers [phrases acceptées]
//   choice    : text (avec ___), options [3], answer, full (phrase complète), why { option: tamoul }
//   connector : comme choice (focus « connecteur » en général)
//   build     : given [mots imposés], words [étiquettes : les bons mots + des pièges], answers
//   fix       : wrong (phrase fausse), answers
//   combine   : parts [2 propositions], words [étiquettes], answers
// Types à écrire soi-même (atelier ; réponse libre vérifiée d'abord par les variantes, puis par le
// professeur IA) — task (consigne en français, envoyée à l'IA), example? (autre exemple français) :
//   develop     : base (phrase courte à développer), answers
//   reformulate : base (phrase à reformuler), answers
//   transform   : parts [2 phrases à relier en une seule], answers
//   free        : situation en tamoul (ta), given? [mots imposés], answers (modèles, pas les seules réponses)
// Une série « final: true » (id 11) est le test final du niveau : uniquement des réponses à écrire.
// La première réponse de `answers` est la correction affichée ; les autres sont des variantes
// grammaticalement correctes, acceptées aussi.

export const PHRASE_LEVELS = ['A1', 'A2', 'B1', 'B2'];
export const PHRASE_SERIES = 10;
export const PHRASE_QUESTIONS = 10;
export const PHRASE_PASS = 70; // comme le serveur (save_assessment_result, kind phrase_series)

export const TYPES = {
  order: { ta: 'சொற்களைச் சரியான வரிசையில் அமையுங்கள்', fr: 'Remettre dans l’ordre' },
  choice: { ta: 'சரியான சொல்லைத் தேர்ந்தெடுங்கள்', fr: 'Compléter la phrase' },
  connector: { ta: 'சரியான இணைப்புச்சொல்லைத் தேர்ந்தெடுங்கள்', fr: 'Choisir le connecteur' },
  build: { ta: 'கொடுக்கப்பட்ட சொற்களால் வாக்கியம் அமையுங்கள் (சில அட்டைகள் பொறிகள்!)', fr: 'Construire la phrase' },
  fix: { ta: 'தவறான வாக்கியத்தைத் திருத்தி எழுதுங்கள்', fr: 'Corriger la phrase' },
  combine: { ta: 'இரண்டு பகுதிகளையும் ஒரே வாக்கியமாக இணையுங்கள்', fr: 'Relier deux idées' },
  develop: { ta: 'சிறிய வாக்கியத்தை விரிவாக்கி எழுதுங்கள்', fr: 'Développer la phrase' },
  reformulate: { ta: 'வாக்கியத்தை வேறு விதமாக எழுதுங்கள்', fr: 'Reformuler' },
  transform: { ta: 'இரண்டு வாக்கியங்களை ஒரே வாக்கியமாக எழுதுங்கள்', fr: 'Transformer en une phrase' },
  free: { ta: 'சூழலுக்கு ஏற்ப உங்கள் சொந்த வாக்கியத்தை எழுதுங்கள்', fr: 'Phrase libre' }
};

// Réponses écrites par l'élève (zone de texte), sans étiquettes ni choix.
export const TYPED = ['fix', 'develop', 'reformulate', 'transform', 'free'];

// Points de grammaire suivis (mêmes clés que le serveur : phrase_skills_ok).
export const FOCUS = {
  article: { ta: 'சுட்டுச்சொற்கள்', fr: 'Articles' },
  preposition: { ta: 'முன்னிடைச்சொற்கள்', fr: 'Prépositions' },
  connecteur: { ta: 'இணைப்புச்சொற்கள்', fr: 'Connecteurs' },
  pronom: { ta: 'பதிலிடுபெயர்கள்', fr: 'Pronoms' },
  accord: { ta: 'பால், எண் இசைவு', fr: 'Accords' },
  conjugaison: { ta: 'வினை வடிவங்கள்', fr: 'Conjugaison' },
  temps: { ta: 'காலங்கள்', fr: 'Temps verbaux' },
  ordre: { ta: 'சொல் வரிசை', fr: 'Ordre des mots' },
  negation: { ta: 'எதிர்மறை', fr: 'Négation' },
  question: { ta: 'கேள்வி வாக்கியங்கள்', fr: 'Questions' },
  adverbe: { ta: 'வினையடைகள்', fr: 'Adverbes' },
  relatif: { ta: 'தொடர்புப் பதிலிடுபெயர்கள்', fr: 'Pronoms relatifs' },
  subordonnee: { ta: 'சார்பு வாக்கியங்கள்', fr: 'Subordonnées' },
  hypothese: { ta: 'நிபந்தனை (si)', fr: 'Hypothèse' },
  subjonctif: { ta: 'விருப்ப வினை வடிவம்', fr: 'Subjonctif' },
  passif: { ta: 'செயப்பாட்டு வினை', fr: 'Voix passive' },
  discours: { ta: 'அயற்கூற்று', fr: 'Discours indirect' }
};

// « phr-a1-03 »
export function seriesRef(level, id) {
  return `phr-${String(level).toLowerCase()}-${String(id).padStart(2, '0')}`;
}

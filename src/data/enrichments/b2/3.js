// Leçon B2-3 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் செயப்பாட்டு வினை "-ப்படு" விகுதியால் அமைகிறது: "கட்டப்பட்டது". பிரெஞ்சில் être + participe passé; participe எழுவாயின் (sujet) பால், எண்ணுக்கு ஏற்ப மாறுகிறது. செய்பவரைக் குறிக்கத் தமிழில் "-ஆல்", பிரெஞ்சில் "par" (சில உணர்வு வினைகளுடன் "de").',
    mistakes: [
      { wrong: 'La maison a été construite par 1900.', right: 'La maison a été construite en 1900.', why: 'ஆண்டு → en; par செய்பவருக்கு மட்டும்.' },
      { wrong: 'Les lettres ont été écrit.', right: 'Les lettres ont été écrites.', why: 'participe எழுவாயுடன் (sujet) இணங்கும் (பெண்பால் பன்மை).' },
      { wrong: 'Il est aimé par tout le monde.', right: 'Il est aimé de tout le monde.', why: 'உணர்வு வினைகளுடன் (aimer, apprécier, respecter) → de.' }
    ],
    tip: 'செய்பவர் முக்கியமில்லை என்றால் "on" பயன்படுத்தலாம்: "On a volé mon vélo" = "Mon vélo a été volé".'
  },
  objectives: [
    'எல்லாக் காலங்களிலும் செயப்பாட்டு வினையை அமைத்தல் (est construit, a été construit, sera construit, était construit).',
    'participe passé-ஐ எழுவாயுடன் (sujet) இணக்குதலும் (accord) செய்பவரை par / de கொண்டு குறித்தலும்.',
    'செயப்பாட்டு வினைக்கு மாற்றுகளைப் பயன்படுத்துதல் (on, se faire + infinitif, se + வினை).'
  ],
  details: [
    {
      title: 'அமைப்பு',
      ta: 'செயப்பாட்டு வினை = être (தேவையான காலத்தில்) + participe passé. காலத்தை être வினையே காட்டுகிறது: நிகழ்காலம் "est construit", கடந்த காலம் "a été construit", முடிவுறாக் கடந்த காலம் "était construit", எதிர்காலம் "sera construit". செய்வினையிலிருந்து மாற்ற: செயப்படுபொருள் (complément) எழுவாயாக மாறுகிறது, எழுவாய் (sujet) "par" உடன் செய்பவராக வருகிறது. செய்வினையின் காலமும் செயப்பாட்டு வினையின் காலமும் ஒன்றாகவே இருக்க வேண்டும்.'
    },
    {
      title: 'இணக்கமும் (accord) செய்பவரும்',
      ta: 'செயப்பாட்டு வினையில் participe passé எப்போதும் எழுவாயின் (sujet) பாலுடனும் எண்ணுடனும் இணங்குகிறது: பெண்பாலுக்கு e, ஆண் பன்மைக்கு s, பெண் பன்மைக்கு es சேர்க்கப்படுகிறது: "La lettre a été écrite". நடுவில் வரும் "été" மட்டும் ஒருபோதும் மாறாது. செயலைச் செய்பவர் பொதுவாக "par" என்ற முன்னிடைச்சொல்லுடன் (préposition) வருகிறார். அன்பு, மதிப்பு போன்ற உணர்வுகளையோ ஒரு நிலையையோ குறிக்கும் வினைகளுடன் "de" பயன்படுகிறது: "aimé de tous". செய்பவர் தெரியாதவர் அல்லது முக்கியமில்லாதவர் என்றால் அவரைக் குறிப்பிடாமலே விடலாம்.'
    },
    {
      title: 'மாற்று வடிவங்கள்',
      ta: 'அன்றாடப் பேச்சில் பிரெஞ்சு மக்கள் செயப்பாட்டு வினையை விட "on" அதிகம் பயன்படுத்துகிறார்கள்: "On a réparé la machine". எழுவாய் (sujet) ஒரு செயலை அனுபவிக்கும்போது "se faire + infinitif": "Il s’est fait voler son portefeuille" (அவனுடைய பணப்பை திருடப்பட்டது). பொதுவான உண்மைகளுக்குத் தற்சுட்டு வினை: "Ce plat se mange froid" (இந்த உணவு குளிர்ந்த நிலையில் உண்ணப்படுகிறது). செய்திகளிலும் அறிக்கைகளிலும் செயப்பாட்டு வினை அதிகம்.'
    }
  ],
  rules: [
    { fr: 'être (au temps voulu) + participe passé : est / a été / était / sera construit', ta: 'அமைப்பு' },
    { fr: 'Le participe s’accorde avec le sujet : La loi a été votée. Les routes ont été fermées.', ta: 'இணக்கம் (accord)' },
    { fr: 'par + agent (action) · de + agent (sentiment, état) : aimé de, respecté de, entouré de', ta: 'செய்பவர்' },
    { fr: 'on + actif · se faire + infinitif · se + verbe (Ça se dit.)', ta: 'மாற்றுகள்' }
  ],
  formation: [
    { pattern: 'COD (devient sujet) + être (temps) + participe accordé + par + agent', ta: 'Le chef prépare le repas. → Le repas est préparé par le chef.' },
    { pattern: 'sujet + se faire + infinitif + (par + agent)', ta: 'Elle s’est fait arrêter par la police.' }
  ],
  examples: [
    { fr: 'Le pont a été construit en 1900.', ta: 'அந்தப் பாலம் 1900 இல் கட்டப்பட்டது.' },
    { fr: 'Les résultats seront publiés demain.', ta: 'முடிவுகள் நாளை வெளியிடப்படும்.' },
    { fr: 'La route était bloquée par la neige.', ta: 'சாலை பனியால் அடைக்கப்பட்டிருந்தது.' },
    { fr: 'Cette professeure est respectée de tous ses élèves.', ta: 'இந்த ஆசிரியை தன் எல்லா மாணவர்களாலும் மதிக்கப்படுகிறார்.' },
    { fr: 'Les colis sont livrés chaque matin.', ta: 'பொதிகள் ஒவ்வொரு காலையும் விநியோகிக்கப்படுகின்றன.' },
    { fr: 'On a fermé l’usine l’année dernière.', ta: 'கடந்த ஆண்டு தொழிற்சாலை மூடப்பட்டது.' },
    { fr: 'Il s’est fait voler son téléphone dans le métro.', ta: 'மெட்ரோவில் அவனுடைய தொலைபேசி திருடப்பட்டது.' },
    { fr: 'Ce mot ne s’écrit pas comme il se prononce.', ta: 'இந்தச் சொல் உச்சரிக்கப்படுவது போல் எழுதப்படுவதில்லை.' }
  ],
  comparison: {
    ta: 'ஒரே பொருள், மூன்று வடிவங்கள்.',
    items: [
      { fr: 'Le vélo a été volé.', ta: 'செயப்பாட்டு வினை (எழுத்து நடை)' },
      { fr: 'On a volé le vélo.', ta: 'on (பேச்சு நடை)' },
      { fr: 'Il s’est fait voler son vélo.', ta: 'se faire + infinitif (பாதிக்கப்பட்டவர் முன்னே)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'La lettre a été ___ .', options: ['écrite', 'écrit', 'écrits'], answer: 0, explanation: 'lettre பெண்பால் → écrite.' },
      { type: 'choice', prompt: 'Le repas est préparé ___ le chef.', options: ['par', 'de', 'avec'], answer: 0, explanation: 'செயலைச் செய்பவர் → par.' },
      { type: 'choice', prompt: 'Il est aimé ___ tous.', options: ['de', 'par', 'à'], answer: 0, explanation: 'உணர்வு வினை → de.' },
      { type: 'choice', prompt: 'Futur : la décision ___ prise demain.', options: ['sera', 'est', 'a été'], answer: 0, explanation: 'எதிர்காலம் → sera.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Les routes ont été ___ . (fermer)', answer: 'fermées', explanation: 'routes பெண்பால் பன்மை → fermées.' },
      { type: 'fill', prompt: 'Le musée ___ rénové l’an dernier. (passé composé)', answer: 'a été', explanation: 'சரியான வடிவம்: passé composé → a été.' },
      { type: 'fill', prompt: 'Elle s’est ___ voler son sac.', answer: 'fait', explanation: 'se faire + infinitif → fait (மாறாது).' },
      { type: 'fill', prompt: 'Ce plat se mange ___ . (குளிர்ந்த)', answer: 'froid', explanation: 'சரியான வடிவம்: se manger froid.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Les fenêtres ont été nettoyé.', answer: 'Les fenêtres ont été nettoyées.', explanation: 'fenêtres பெண்பால் பன்மை → nettoyées.' },
      { type: 'fix', prompt: 'Le pont a été construit par 1900.', answer: 'Le pont a été construit en 1900.', explanation: 'ஆண்டு → en.' },
      { type: 'translate', prompt: 'முடிவுகள் நாளை வெளியிடப்படும்.', answer: 'Les résultats seront publiés demain.', explanation: 'சரியான வடிவம்: sera / seront + participe accordé.' },
      { type: 'translate', prompt: 'மெட்ரோவில் அவனுடைய தொலைபேசி திருடப்பட்டது.', answer: 'Il s’est fait voler son téléphone dans le métro.', accept: ["Il s'est fait voler son téléphone dans le métro.", 'Son téléphone a été volé dans le métro.', 'On lui a volé son téléphone dans le métro.'], explanation: 'சரியான வடிவம்: se faire voler / a été volé.' }
    ]
  },
  summary: [
    'être (காலம்) + participe passé; participe எழுவாயுடன் (sujet) இணங்கும்.',
    'par + செய்பவர்; உணர்வு வினைகளுடன் de (aimé de, respecté de).',
    'மாற்றுகள்: on, se faire + infinitif, se + வினை.'
  ],
  conversationTips: [
    { fr: 'Je me suis fait avoir !', ta: 'நான் ஏமாற்றப்பட்டேன்!' },
    { fr: 'C’est déjà réglé.', ta: 'அது ஏற்கெனவே தீர்க்கப்பட்டுவிட்டது.' },
    { fr: 'Ça ne se fait pas.', ta: 'அப்படிச் செய்யக்கூடாது (அது முறையல்ல).' }
  ]
};

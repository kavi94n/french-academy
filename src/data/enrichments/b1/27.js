// Leçon B1-27 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் செயப்பாட்டு வினை "-படு" சேர்த்து அமைகிறது: "கட்டப்பட்டது", "படிக்கப்படுகிறது"; செய்பவர் "-ஆல்" உருபுடன். பிரெஞ்சில் être + participe passé, செய்பவர் "par" உடன். காலம் être-இல் தெரிகிறது; participe எழுவாயுடன் (sujet) இணக்கம் (accord) பெறுகிறது. பேச்சில் பிரெஞ்சுக்காரர்கள் பெரும்பாலும் "on" கொண்ட செய்வினையை விரும்புகிறார்கள்.',
    mistakes: [
      { wrong: 'La maison a construit en 1990.', right: 'La maison a été construite en 1990.', why: 'செயப்பாட்டு வினை → être (a été) + இணக்கம் (accord).' },
      { wrong: 'Le gâteau est préparé de ma mère.', right: 'Le gâteau est préparé par ma mère.', why: 'செய்பவர் → par.' },
      { wrong: 'Les lettres sont écrit.', right: 'Les lettres sont écrites.', why: 'பெண் பன்மை → écrites.' }
    ],
    tip: 'உணர்வு, நிலை வினைகளுடன் par-க்குப் பதில் de: "Il est aimé de tous", "La table est couverte de livres".'
  },
  objectives: [
    'செய்வினை வாக்கியத்தைச் செயப்பாட்டு வினையாக மாற்றுதல் (être + participe passé + par).',
    'être-இன் காலம் மூலம் செயப்பாட்டு வினையின் காலத்தைக் காட்டுதலும் participe-ஐ இணக்கம் (accord) செய்தலும்.',
    'செய்பவர் தெரியாதபோது on கொண்ட செய்வினையைப் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'அமைப்பு',
      ta: 'செய்வினையில் செய்பவர் எழுவாயாக (sujet) இருக்கிறார்; செயப்பாட்டு வினையில் செயலை ஏற்கும் பொருள் எழுவாயாகிறது. மாற்றம் மூன்று படிகள்: செயப்படுபொருள் எழுவாயாகிறது; வினை être + participe passé ஆகிறது; செய்பவர் "par" உடன் இறுதியில் வருகிறார்: "Ma mère prépare le gâteau" → "Le gâteau est préparé par ma mère". செய்பவர் முக்கியமில்லை என்றால் "par" பகுதியை விடலாம்: "Le magasin est fermé". நேரடிச் செயப்படுபொருள் (COD) கொண்ட வினைகள் மட்டுமே செயப்பாட்டு வடிவுக்கு மாறலாம்.'
    },
    {
      title: 'காலமும் இணக்கமும் (accord)',
      ta: 'செயப்பாட்டு வினையின் காலம் துணை வினை (auxiliaire) être-இன் வடிவத்தில் மட்டுமே தெரிகிறது; participe passé ஒருபோதும் காலத்தைக் காட்டுவதில்லை. நிகழ்காலம், கடந்த காலம், கடந்தகாலத் தொடர், எதிர்காலம் என எல்லாக் காலங்களிலும் être மட்டுமே மாறுகிறது (வடிவங்கள் விதிகள் பகுதியில்). participe எப்போதும் எழுவாயின் (sujet) பாலுடனும் எண்ணுடனும் இணக்கம் (accord) பெறுகிறது: பெண்ணுக்கு e, பன்மைக்கு s. கடந்த காலத்தில் இரண்டு participe அடுத்தடுத்து வருகின்றன; இணக்கம் இரண்டாவதில் மட்டுமே, முதலாவது ஒருபோதும் மாறாது. தமிழின் "-பட்டது", "-படுகிறது", "-படும்" போலவே இங்கேயும் ஒரே அமைப்பு, காலம் மட்டும் மாறுகிறது.'
    },
    {
      title: 'எப்போது பயன்படுத்துவது?',
      ta: 'செயப்பாட்டு வினை செய்திகள், அறிவிப்புகள், வரலாறு, அறிவியல், நிர்வாகக் கடிதங்கள் ஆகியவற்றில் அதிகம்: "Le château a été construit en 1500", "Votre demande a été acceptée". அன்றாடப் பேச்சில் பிரெஞ்சுக்காரர்கள் பெரும்பாலும் "on" கொண்ட செய்வினையை விரும்புகிறார்கள், குறிப்பாகச் செய்பவர் தெரியாதபோது: "On a volé ma voiture" (என் காரைத் திருடிவிட்டார்கள்). இரண்டையும் புரிந்துகொள்வது முக்கியம்; எழுதும்போது சூழலுக்கு ஏற்பத் தேர்ந்தெடுங்கள்.'
    }
  ],
  rules: [
    { fr: 'COD → sujet + être + participe passé (+ par + agent)', ta: 'அமைப்பு' },
    { fr: 'est préparé · a été préparé · était préparé · sera préparé', ta: 'காலங்கள்' },
    { fr: 'accord du participe avec le sujet : la lettre est écrite · elles ont été invitées', ta: 'இணக்கம் (accord)' },
    { fr: 'agent inconnu → on + voix active · sentiments / états → de (aimé de tous)', ta: 'மாற்றுகள்' }
  ],
  formation: [
    { pattern: 'sujet + a été / ont été + participe accordé + par + agent', ta: 'Les résultats ont été publiés par le ministère.' },
    { pattern: 'On + verbe actif (agent inconnu)', ta: 'On a réparé l’ascenseur.' }
  ],
  examples: [
    { fr: 'Ce château a été construit en 1500.', ta: 'இந்தக் கோட்டை 1500-இல் கட்டப்பட்டது.' },
    { fr: 'Ce livre est lu par des millions de personnes.', ta: 'இந்தப் புத்தகம் கோடிக்கணக்கானோரால் படிக்கப்படுகிறது.' },
    { fr: 'Le prix sera remis demain par le maire.', ta: 'பரிசு நாளை மேயரால் வழங்கப்படும்.' },
    { fr: 'Votre demande a été acceptée.', ta: 'உங்கள் விண்ணப்பம் ஏற்றுக்கொள்ளப்பட்டது.' },
    { fr: 'Les invitations ont été envoyées hier.', ta: 'அழைப்பிதழ்கள் நேற்று அனுப்பப்பட்டன.' },
    { fr: 'Le magasin est fermé le dimanche.', ta: 'கடை ஞாயிறன்று மூடப்பட்டிருக்கும்.' },
    { fr: 'On a volé ma voiture.', ta: 'என் காரைத் திருடிவிட்டார்கள்.' },
    { fr: 'Ce professeur est aimé de tous ses élèves.', ta: 'இந்த ஆசிரியர் தன் எல்லா மாணவர்களாலும் நேசிக்கப்படுகிறார்.' }
  ],
  comparison: {
    ta: 'செய்வினை → செயப்பாட்டு வினை.',
    items: [
      { fr: 'Le maire inaugure l’école. → L’école est inaugurée par le maire.', ta: 'நிகழ்காலம்' },
      { fr: 'Le maire a inauguré l’école. → L’école a été inaugurée par le maire.', ta: 'passé composé' },
      { fr: 'Le maire inaugurera l’école. → L’école sera inaugurée par le maire.', ta: 'எதிர்காலம்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Le gâteau est préparé ___ ma mère.', options: ['par', 'de', 'pour'], answer: 0, explanation: 'செய்பவர் → par.' },
      { type: 'choice', prompt: 'La lettre est ___ .', options: ['écrit', 'écrite', 'écrits'], answer: 1, explanation: 'lettre பெண்பால் → écrite.' },
      { type: 'choice', prompt: 'La maison ___ construite en 1990.', options: ['a été', 'a', 'est été'], answer: 0, explanation: 'passé composé செயப்பாட்டு → a été.' },
      { type: 'choice', prompt: 'Agent inconnu : ___ a volé mon sac.', options: ['On', 'Il', 'Par'], answer: 0, explanation: 'செய்பவர் தெரியாது → on.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Les maisons ont été ___ en 2010. (construire)', answer: 'construites', explanation: 'பெண் பன்மை → construites.' },
      { type: 'fill', prompt: 'Le prix ___ remis demain. (être, futur)', answer: 'sera', explanation: 'எதிர்காலம் → sera.' },
      { type: 'fill', prompt: 'Votre demande a été ___ . (accepter)', answer: 'acceptée', explanation: 'demande பெண்பால் → acceptée.' },
      { type: 'fill', prompt: 'Il est aimé ___ tous.', answer: 'de', explanation: 'உணர்வு வினை → de.' }
    ],
    hard: [
      { type: 'fix', prompt: 'La maison a construit en 1990.', answer: 'La maison a été construite en 1990.', explanation: 'être (a été) + இணக்கம் (accord).' },
      { type: 'fix', prompt: 'Les lettres ont été envoyé hier.', answer: 'Les lettres ont été envoyées hier.', explanation: 'பெண் பன்மை → envoyées.' },
      { type: 'translate', prompt: 'உங்கள் விண்ணப்பம் ஏற்றுக்கொள்ளப்பட்டது.', answer: 'Votre demande a été acceptée.', explanation: 'சரியான வடிவம்: a été + acceptée.' },
      { type: 'translate', prompt: 'இந்தக் கோட்டை 1500-இல் கட்டப்பட்டது.', answer: 'Ce château a été construit en 1500.', explanation: 'சரியான வடிவம்: a été + construit.' }
    ]
  },
  summary: [
    'être + participe passé (+ par + செய்பவர்).',
    'காலம் être-இல்: est / a été / était / sera ; participe எழுவாயுடன் (sujet) இணக்கம் (accord).',
    'செய்பவர் தெரியாவிட்டால் on + செய்வினை; உணர்வுகளுடன் de.'
  ],
  conversationTips: [
    { fr: 'C’est fait par qui ?', ta: 'இது யாரால் செய்யப்பட்டது?' },
    { fr: 'Le colis a été livré ?', ta: 'பொட்டலம் வழங்கப்பட்டதா?' },
    { fr: 'C’est compris !', ta: 'புரிந்தது!' }
  ]
};

// Leçon A1-56 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "முதலில்", "பிறகு", "கடைசியாக" என்ற சொற்கள் வாக்கியங்களை இணைக்கின்றன. பிரெஞ்சிலும் இதே போன்ற இணைப்புச் சொற்கள் உள்ளன: d’abord, ensuite, puis, après, enfin. இவை வாக்கியத்தின் தொடக்கத்தில், பின்னால் காற்புள்ளியுடன் வருகின்றன. பல அன்றாடச் செயல்கள் பிரதிபலிப்பு வினைகள் (பாடம் A1-38).',
    mistakes: [
      { wrong: 'D’abord je réveille.', right: 'D’abord, je me réveille.', why: 'se réveiller பிரதிபலிப்பு வினை; காற்புள்ளியும் தேவை.' },
      { wrong: 'Après, je douche.', right: 'Après, je prends une douche.', why: 'குளித்தல் = prendre une douche.' },
      { wrong: 'Je mange le dîner à huit heures.', right: 'Je dîne à huit heures.', why: 'dîner என்பது வினையாகவும் வருகிறது.' }
    ],
    tip: 'உங்கள் நாளை ஐந்து வாக்கியங்களில் பிரெஞ்சில் எழுதுங்கள், ஒவ்வொன்றையும் ஓர் இணைப்புச் சொல்லுடன் தொடங்குங்கள்.'
  },
  objectives: [
    'அன்றாடச் செயல்களை வரிசையாக விவரித்தல்.',
    'd’abord, ensuite, puis, après, enfin ஆகிய இணைப்புச் சொற்களைப் பயன்படுத்துதல்.',
    'நேரம், உணவு நேரங்களுடன் ஒரு நாளை விவரித்தல் (A1 நிலையின் மீள்பார்வை).'
  ],
  details: [
    {
      title: 'நாளின் வரிசை',
      ta: 'ஒரு நாளை விவரிக்கும்போது செயல்களை வரிசைப்படுத்த இணைப்புச் சொற்கள் உதவுகின்றன: முதலில் (d’abord), பிறகு (ensuite அல்லது puis), அதன் பின் (après), இறுதியாக (enfin). இவை வாக்கியத்தின் தொடக்கத்தில் வருகின்றன, பெரும்பாலும் காற்புள்ளியுடன்: "D’abord, je me lève. Ensuite, je prends une douche." எழுத்துப் பயிற்சியிலும் DELF A1 தேர்விலும் இவை மிகவும் பயனுள்ளவை.'
    },
    {
      title: 'அன்றாடச் செயல்கள்',
      ta: 'காலையில்: விழித்தல், எழுதல், குளித்தல், உடை அணிதல், காலை உணவு. பகலில்: வேலைக்குப் போதல், மதிய உணவு, வேலையை முடித்தல். மாலையில்: வீடு திரும்புதல், இரவு உணவு தயாரித்தல், தூங்கச் செல்லுதல். இவற்றில் பல பிரதிபலிப்பு வினைகள் (பாடம் A1-38), பல faire, prendre கொண்ட தொடர்கள் (பாடம் A1-36). முழுப் பட்டியல் சொற்களஞ்சியப் பகுதியில் உள்ளது.'
    },
    {
      title: 'நேரமும் உணவு நேரங்களும்',
      ta: 'ஒவ்வொரு செயலுக்கும் நேரம் சேர்க்கலாம் (பாடம் A1-12): "Je me lève à six heures". பகுதிகளுக்கு: காலையில் le matin, பிற்பகலில் l’après-midi, மாலையில் le soir. பிரெஞ்சு உணவு நேரங்கள்: காலை உணவு, மதிய உணவு, குழந்தைகளுக்கான மாலைச் சிற்றுண்டி, இரவு உணவு. déjeuner, dîner என்ற சொற்கள் பெயர்ச்சொல்லாகவும் வினையாகவும் வருகின்றன: "Je dîne à huit heures".'
    }
  ],
  rules: [
    { fr: 'd’abord · ensuite / puis · après · enfin', ta: 'முதலில் · பிறகு · அதன் பின் · இறுதியாக' },
    { fr: 'le matin · l’après-midi · le soir · la nuit', ta: 'நாளின் பகுதிகள்' },
    { fr: 'le petit-déjeuner · le déjeuner · le goûter · le dîner', ta: 'உணவு நேரங்கள்' },
    { fr: 'déjeuner / dîner = aussi des verbes : je dîne', ta: 'வினையாகவும்' }
  ],
  formation: [
    { pattern: 'D’abord, + phrase. Ensuite, + phrase. Enfin, + phrase.', ta: 'செயல்களை வரிசைப்படுத்த' },
    { pattern: 'Le matin, je + verbe + à + heure.', ta: 'Le matin, je pars à sept heures.' }
  ],
  examples: [
    { fr: 'D’abord, je me réveille à six heures.', ta: 'முதலில், நான் ஆறு மணிக்கு விழிக்கிறேன்.' },
    { fr: 'Ensuite, je prends une douche et je m’habille.', ta: 'பிறகு, குளித்து உடை அணிகிறேன்.' },
    { fr: 'Puis, je prends le petit-déjeuner avec ma famille.', ta: 'பிறகு, குடும்பத்துடன் காலை உணவு சாப்பிடுகிறேன்.' },
    { fr: 'Je pars au travail à sept heures et demie.', ta: 'ஏழரை மணிக்கு வேலைக்குக் கிளம்புகிறேன்.' },
    { fr: 'À midi, je déjeune à la cantine.', ta: 'நண்பகல் உணவகத்தில் மதிய உணவு சாப்பிடுகிறேன்.' },
    { fr: 'Après le travail, je fais les courses.', ta: 'வேலைக்குப் பிறகு பொருட்கள் வாங்குகிறேன்.' },
    { fr: 'Le soir, je prépare le dîner et j’aide les enfants.', ta: 'மாலையில் இரவு உணவு தயாரித்து, குழந்தைகளுக்கு உதவுகிறேன்.' },
    { fr: 'Enfin, je me couche à onze heures.', ta: 'இறுதியாக, பதினொரு மணிக்குத் தூங்கச் செல்கிறேன்.' }
  ],
  comparison: {
    ta: 'ஒரே சொல் பெயர்ச்சொல்லாகவும் வினையாகவும்.',
    items: [
      { fr: 'le dîner / je dîne', ta: 'இரவு உணவு / இரவு உணவு சாப்பிடுகிறேன்' },
      { fr: 'le déjeuner / je déjeune', ta: 'மதிய உணவு / மதிய உணவு சாப்பிடுகிறேன்' },
      { fr: 'd’abord… enfin…', ta: 'முதலில்… இறுதியாக…' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '___, je me lève. Ensuite, je me lave.', options: ['D’abord', 'Enfin', 'Après'], answer: 0, explanation: 'முதல் செயல் → d’abord.' },
      { type: 'choice', prompt: 'Le repas du soir, c’est…', options: ['le petit-déjeuner', 'le déjeuner', 'le dîner'], answer: 2, explanation: 'இரவு உணவு = le dîner.' },
      { type: 'choice', prompt: 'Je ___ couche à dix heures.', options: ['me', 'se', 'te'], answer: 0, explanation: 'je உடன் me.' },
      { type: 'choice', prompt: 'Le dernier mot d’une liste d’actions :', options: ['d’abord', 'ensuite', 'enfin'], answer: 2, explanation: 'இறுதியாக = enfin.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Je ___ une douche. (prendre)', answer: 'prends', explanation: 'குளித்தல் = prendre une douche; நான் → prends.' },
      { type: 'fill', prompt: 'Je m’___ vite. (s’habiller)', answer: 'habille', explanation: 'நான் → je m’habille.' },
      { type: 'fill', prompt: 'À midi, nous ___ . (déjeuner)', answer: 'déjeunons', explanation: 'déjeuner வினை; நாங்கள் → déjeunons.' },
      { type: 'fill', prompt: '___ matin, je bois du thé.', answer: 'Le', explanation: 'காலையில் = le matin.' }
    ],
    hard: [
      { type: 'fix', prompt: 'D’abord je réveille à six heures.', answer: 'D’abord, je me réveille à six heures.', explanation: 'பிரதிபலிப்பு வினை; காற்புள்ளி.' },
      { type: 'fix', prompt: 'Je mange le dîner à huit heures.', answer: 'Je dîne à huit heures.', explanation: 'dîner வினையாக.' },
      { type: 'translate', prompt: 'முதலில் நான் விழிக்கிறேன், பிறகு காலை உணவு சாப்பிடுகிறேன்.', answer: 'D’abord, je me réveille, ensuite je prends le petit-déjeuner.', accept: ['D’abord, je me réveille, puis je prends le petit-déjeuner.', 'D’abord, je me réveille. Ensuite, je prends le petit-déjeuner.'], explanation: 'முதலில் = d’abord ; பிறகு = ensuite / puis.' },
      { type: 'translate', prompt: 'மாலையில் நான் இரவு உணவு தயாரிக்கிறேன்.', answer: 'Le soir, je prépare le dîner.', accept: ['Je prépare le dîner le soir.'], explanation: 'மாலையில் = le soir ; préparer le dîner.' }
    ]
  },
  summary: [
    'd’abord, ensuite, puis, après, enfin — செயல்களை வரிசைப்படுத்த.',
    'se réveiller, se lever, prendre une douche, s’habiller, se coucher.',
    'petit-déjeuner, déjeuner, goûter, dîner ; je déjeune, je dîne.'
  ],
  conversationTips: [
    { fr: 'Tu te lèves à quelle heure le matin ?', ta: 'காலையில் எத்தனை மணிக்கு எழுகிறாய்?' },
    { fr: 'Ma journée est très chargée.', ta: 'என் நாள் மிகவும் பரபரப்பானது.' },
    { fr: 'Bonne nuit, à demain !', ta: 'இனிய இரவு, நாளை சந்திப்போம்!' }
  ]
};

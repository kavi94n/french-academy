// Leçon A2-4 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் அன்றாட வழக்கத்தைச் சொல்ல நிகழ்கால வினையும் "வழக்கமாக", "ஒவ்வொரு நாளும்" போன்ற சொற்களும் போதும். பிரெஞ்சிலும் நிகழ்காலம் பயன்படுகிறது, ஆனால் அன்றாடச் செயல்கள் பல பிரதிபலிப்பு வினைகள். A2 நிலையில் இவற்றுடன் அதிர்வெண் சொற்கள் (toujours, souvent, parfois, jamais) சேர்த்து விரிவாகப் பேசுவதே இலக்கு.',
    mistakes: [
      { wrong: 'Je douche à six heures.', right: 'Je me douche à six heures.', why: 'se doucher பிரதிபலிப்பு வினை.' },
      { wrong: 'Je jamais me couche tôt.', right: 'Je ne me couche jamais tôt.', why: 'ne … jamais வினையைச் சுற்றி.' },
      { wrong: 'Je toujours prends le bus.', right: 'Je prends toujours le bus.', why: 'அதிர்வெண் சொல் வினைக்குப் பின்.' }
    ],
    tip: 'உங்கள் வார நாளையும் ஞாயிறையும் ஒப்பிட்டு இரண்டு சிறு பத்திகள் எழுதுங்கள்.'
  },
  objectives: [
    'அன்றாட வழக்கத்தைப் பிரதிபலிப்பு வினைகளுடன் விரிவாகக் கூறுதல்.',
    'அதிர்வெண் சொற்களை (toujours, souvent, parfois, rarement, ne … jamais) சரியான இடத்தில் வைத்தல்.',
    'வார நாட்களையும் வார இறுதியையும் ஒப்பிட்டுப் பேசுதல்.'
  ],
  details: [
    {
      title: 'வழக்கமான செயல்கள்',
      ta: 'அன்றாட வழக்கம் பெரும்பாலும் பிரதிபலிப்பு வினைகளால் சொல்லப்படுகிறது: விழித்தல், எழுதல், குளித்தல், பல் துலக்குதல், உடை அணிதல், தயாராதல், ஓய்வெடுத்தல், தூங்கச் செல்லுதல் (பிரெஞ்சு வடிவங்கள் விதிகள் பகுதியில்). A1-இல் (பாடம் A1-38, A1-56) இவற்றின் அடிப்படையைக் கற்றோம். A2-இல் இவற்றை நேரம், அதிர்வெண், காரணம் ஆகியவற்றுடன் இணைத்து நீண்ட வாக்கியங்களாகச் சொல்கிறோம்.'
    },
    {
      title: 'அதிர்வெண் சொற்கள்',
      ta: 'ஒரு செயல் எவ்வளவு அடிக்கடி நடக்கிறது என்று சொல்ல அதிர்வெண் சொற்கள் பயன்படுகின்றன: எப்போதும், அடிக்கடி, சில நேரம், அரிதாக, ஒருபோதும் இல்லை (பிரெஞ்சு வடிவங்கள் விதிகள் பகுதியில்). இவை பொதுவாக இணைக்கப்பட்ட வினைக்கு உடனே பின்னால் வருகின்றன; தமிழில் போல வினைக்கு முன் வருவதில்லை. "ஒருபோதும் இல்லை" என்பது எதிர்மறை (négation) என்பதால் ne சேர்க்க வேண்டும்: "Je ne me couche jamais tard".'
    },
    {
      title: 'வார நாள், வார இறுதி',
      ta: 'வார நாட்களுக்கும் வார இறுதிக்கும் உள்ள வேறுபாட்டைக் காட்ட "en semaine", "le week-end" என்ற தொடர்கள் பயன்படுகின்றன; இரண்டையும் mais (ஆனால்) இணைக்கிறது. ஒரு காரணத்தைச் சேர்க்க parce que (ஏனென்றால்). இப்படி இணைப்புச் சொற்களுடன் நீண்ட வாக்கியங்கள் அமைப்பதே A2 நிலையின் முக்கிய இலக்கு. DELF A2 வாய்மொழித் தேர்வில் "உங்கள் வழக்கமான நாளை விவரியுங்கள்" என்ற கேள்வி அடிக்கடி வருகிறது.'
    }
  ],
  rules: [
    { fr: 'se réveiller · se lever · se doucher · se brosser les dents · s’habiller · se préparer · se reposer · se coucher', ta: 'வழக்கமான பிரதிபலிப்பு வினைகள்' },
    { fr: 'toujours · souvent · parfois · rarement · ne … jamais · tous les jours', ta: 'அதிர்வெண்' },
    { fr: 'verbe conjugué + adverbe : je me lève toujours…', ta: 'அதிர்வெண் சொல்லின் இடம்' },
    { fr: 'en semaine … mais le week-end …', ta: 'ஒப்பீடு' }
  ],
  formation: [
    { pattern: 'sujet + pronom + verbe + adverbe + à + heure', ta: 'Je me couche souvent à onze heures.' },
    { pattern: 'sujet + ne + pronom + verbe + jamais', ta: 'Il ne se repose jamais.' }
  ],
  examples: [
    { fr: 'En semaine, je me réveille à cinq heures et demie.', ta: 'வார நாட்களில் நான் ஐந்தரை மணிக்கு விழிக்கிறேன்.' },
    { fr: 'Je me douche et je m’habille en dix minutes.', ta: 'பத்து நிமிடத்தில் குளித்து உடை அணிகிறேன்.' },
    { fr: 'Ma femme se lève toujours avant moi.', ta: 'என் மனைவி எப்போதும் எனக்கு முன் எழுகிறாள்.' },
    { fr: 'Les enfants se brossent les dents après le repas.', ta: 'குழந்தைகள் உணவுக்குப் பின் பல் துலக்குகிறார்கள்.' },
    { fr: 'Je prends souvent le bus, parfois le métro.', ta: 'அடிக்கடி பேருந்தில், சில நேரம் மெட்ரோவில் போகிறேன்.' },
    { fr: 'Le week-end, je me repose et je vois des amis.', ta: 'வார இறுதியில் ஓய்வெடுத்து நண்பர்களைச் சந்திக்கிறேன்.' },
    { fr: 'Je ne me couche jamais avant onze heures.', ta: 'நான் பதினொரு மணிக்கு முன் ஒருபோதும் தூங்கச் செல்வதில்லை.' },
    { fr: 'Le dimanche, nous nous levons tard parce que nous sommes fatigués.', ta: 'ஞாயிறன்று சோர்வாக இருப்பதால் தாமதமாக எழுகிறோம்.' }
  ],
  comparison: {
    ta: 'அதிர்வெண்ணின் அளவுகோல்.',
    items: [
      { fr: 'toujours → souvent → parfois', ta: 'எப்போதும் → அடிக்கடி → சில நேரம்' },
      { fr: 'rarement → ne … jamais', ta: 'அரிதாக → ஒருபோதும் இல்லை' },
      { fr: 'tous les jours / le week-end', ta: 'ஒவ்வொரு நாளும் / வார இறுதியில்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je ___ douche le matin.', options: ['me', 'se', 'te'], answer: 0, explanation: 'je உடன் me.' },
      { type: 'choice', prompt: 'Place correcte :', options: ['Je toujours me lève tôt.', 'Je me lève toujours tôt.', 'Toujours je me lève tôt.'], answer: 1, explanation: 'அதிர்வெண் சொல் வினைக்குப் பின்.' },
      { type: 'choice', prompt: 'Il ___ se repose jamais.', options: ['ne', 'pas', 'non'], answer: 0, explanation: 'சரியான வடிவம்: ne … jamais.' },
      { type: 'choice', prompt: '« அடிக்கடி » =', options: ['rarement', 'souvent', 'jamais'], answer: 1, explanation: 'அடிக்கடி = souvent.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Nous nous ___ à six heures. (se lever)', answer: 'levons', explanation: 'நாங்கள் → nous nous levons.' },
      { type: 'fill', prompt: 'Elle s’___ vite. (s’habiller)', answer: 'habille', explanation: 'அவள் → elle s’habille.' },
      { type: 'fill', prompt: 'Je fais du sport ___ les jours.', answer: 'tous', explanation: 'ஒவ்வொரு நாளும் = tous les jours.' },
      { type: 'fill', prompt: 'En semaine je travaille, ___ le week-end je me repose.', answer: 'mais', explanation: 'எதிர் கருத்து = mais.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je jamais me couche tard.', answer: 'Je ne me couche jamais tard.', explanation: 'ne … jamais வினையைச் சுற்றி.' },
      { type: 'fix', prompt: 'Ils lèvent à sept heures.', answer: 'Ils se lèvent à sept heures.', explanation: 'se lever பிரதிபலிப்பு வினை.' },
      { type: 'translate', prompt: 'நான் எப்போதும் ஆறு மணிக்கு எழுகிறேன்.', answer: 'Je me lève toujours à six heures.', explanation: 'toujours வினைக்குப் பின்.' },
      { type: 'translate', prompt: 'வார இறுதியில் நான் ஓய்வெடுக்கிறேன்.', answer: 'Le week-end, je me repose.', accept: ['Je me repose le week-end.'], explanation: 'சரியான வடிவம்: se reposer ; le week-end.' }
    ]
  },
  summary: [
    'அன்றாட வழக்கம்: பிரதிபலிப்பு வினைகள் + நேரம்.',
    'toujours, souvent, parfois, rarement, ne … jamais — வினைக்குப் பின்.',
    'en semaine … mais le week-end … parce que …'
  ],
  conversationTips: [
    { fr: 'Ta journée type, c’est comment ?', ta: 'உன் வழக்கமான நாள் எப்படி?' },
    { fr: 'Je suis du matin. / Je suis du soir.', ta: 'நான் காலையில் சுறுசுறுப்பானவன் / இரவில் சுறுசுறுப்பானவன்.' },
    { fr: 'Je n’ai jamais le temps !', ta: 'எனக்கு நேரமே இருப்பதில்லை!' }
  ]
};

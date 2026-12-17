// Leçon A2-18 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "எப்போதும்", "அடிக்கடி" போன்ற சொற்கள் பொதுவாக வினைக்கு முன் வருகின்றன ("நான் எப்போதும் தேநீர் குடிப்பேன்"). பிரெஞ்சில் அவை இணைக்கப்பட்ட வினைக்குப் பின் வருகின்றன: "Je bois toujours du thé". passé composé-இல் துணை வினைக்கும் (auxiliaire) participe-க்கும் இடையில்: "J’ai souvent mangé ici".',
    mistakes: [
      { wrong: 'Je toujours bois du thé.', right: 'Je bois toujours du thé.', why: 'அதிர்வெண் சொல் வினைக்குப் பின்.' },
      { wrong: 'J’ai mangé souvent ici.', right: 'J’ai souvent mangé ici.', why: 'passé composé-இல் துணை வினைக்குப் (auxiliaire) பின்.' },
      { wrong: 'Je vais jamais au cinéma.', right: 'Je ne vais jamais au cinéma.', why: 'எழுத்தில் ne … jamais இரண்டும் தேவை.' }
    ],
    tip: '"une fois par semaine" (வாரம் ஒருமுறை) போன்ற தொடர்கள் வாக்கியத்தின் இறுதியில் அல்லது தொடக்கத்தில் வருகின்றன; ஒற்றைச் சொற்கள் வினைக்குப் பின்.'
  },
  objectives: [
    'அதிர்வெண் வினையடைகளை வரிசைப்படி அறிதல் (toujours → ne … jamais).',
    'அவற்றை நிகழ்காலத்திலும் passé composé-இலும் சரியான இடத்தில் வைத்தல்.',
    'அதிர்வெண் தொடர்களைப் பயன்படுத்துதல் (une fois par semaine, de temps en temps).'
  ],
  details: [
    {
      title: 'அதிர்வெண் அளவுகோல்',
      ta: 'ஒரு செயல் எவ்வளவு அடிக்கடி நடக்கிறது என்பதை ஓர் அளவுகோலில் வைக்கலாம்: எப்போதும், பெரும்பாலும், அடிக்கடி, சில நேரம், அரிதாக, ஒருபோதும் இல்லை (பிரெஞ்சு வடிவங்கள் விதிகள் பகுதியில்). பாடம் A2-4-இல் இவற்றை அன்றாட வழக்கத்துடன் பார்த்தோம்; இங்கே அவற்றின் இடத்தையும் நுணுக்கங்களையும் விரிவாகப் பார்க்கிறோம். "ஒருபோதும் இல்லை" எதிர்மறை (négation) என்பதால் ne தேவை; பேச்சில் ne பெரும்பாலும் விடப்படுகிறது, எழுத்தில் கட்டாயம்.'
    },
    {
      title: 'வாக்கியத்தில் இடம்',
      ta: 'நிகழ்காலத்தில் அதிர்வெண் வினையடை இணைக்கப்பட்ட வினைக்கு உடனே பின்னால் வருகிறது. passé composé-இல் அது துணை வினைக்கும் (verbe modal) participe passé-க்கும் இடையில் வருகிறது. இரண்டு வினைகள் உள்ள வாக்கியத்தில் (aimer, vouloir + அடிப்படை வினை) முதல் வினைக்குப் பின். தமிழில் இவை வினைக்கு முன் வருவதால், இந்த இடமாற்றம் தொடக்கத்தில் கடினமாக இருக்கும்; எடுத்துக்காட்டுகளை உரக்கப் படித்துப் பழகுங்கள்.'
    },
    {
      title: 'அதிர்வெண் தொடர்கள்',
      ta: 'எண்ணிக்கையுடன் துல்லியமாகச் சொல்ல தொடர்கள் உள்ளன: ஒவ்வொரு நாளும், ஒவ்வொரு வாரமும், வாரம் ஒருமுறை, மாதம் இருமுறை, அவ்வப்போது (விதிகள் பகுதியில்). ஒற்றைச் சொற்களைப் போலன்றி, இந்தத் தொடர்கள் வாக்கியத்தின் இறுதியில் அல்லது தொடக்கத்தில் வருகின்றன. "எவ்வளவு அடிக்கடி?" என்று கேட்க "Tu fais du sport souvent ?" அல்லது "Combien de fois par semaine ?".'
    }
  ],
  rules: [
    { fr: 'toujours > presque toujours > souvent > parfois / quelquefois > rarement > ne … jamais', ta: 'அதிர்வெண் வரிசை' },
    { fr: 'présent : verbe + adverbe · passé composé : avoir / être + adverbe + participe', ta: 'இடம்' },
    { fr: 'tous les jours · toutes les semaines · une fois par semaine · deux fois par mois · de temps en temps', ta: 'அதிர்வெண் தொடர்கள்' },
    { fr: 'Combien de fois par… ?', ta: 'எத்தனை முறை என்று கேட்டல்' }
  ],
  formation: [
    { pattern: 'sujet + verbe + adverbe + complément', ta: 'Nous allons souvent au parc.' },
    { pattern: 'sujet + avoir + adverbe + participe passé', ta: 'Il a rarement pris le métro.' }
  ],
  examples: [
    { fr: 'Je bois toujours du thé le matin.', ta: 'நான் காலையில் எப்போதும் தேநீர் குடிப்பேன்.' },
    { fr: 'Nous allons souvent au marché de La Chapelle.', ta: 'நாங்கள் அடிக்கடி லா சப்பெல் சந்தைக்குப் போகிறோம்.' },
    { fr: 'Parfois, je travaille le dimanche.', ta: 'சில நேரம் ஞாயிறன்றும் வேலை செய்கிறேன்.' },
    { fr: 'Il prend rarement le taxi.', ta: 'அவன் அரிதாகவே டாக்ஸியில் போகிறான்.' },
    { fr: 'Je ne mange jamais de viande.', ta: 'நான் ஒருபோதும் இறைச்சி சாப்பிடுவதில்லை.' },
    { fr: 'J’ai souvent pensé à ma famille.', ta: 'நான் அடிக்கடி என் குடும்பத்தைப் பற்றி நினைத்தேன்.' },
    { fr: 'J’appelle mes parents deux fois par semaine.', ta: 'நான் வாரம் இருமுறை பெற்றோரை அழைக்கிறேன்.' },
    { fr: 'De temps en temps, nous mangeons au restaurant.', ta: 'அவ்வப்போது நாங்கள் உணவகத்தில் சாப்பிடுகிறோம்.' }
  ],
  comparison: {
    ta: 'அதிர்வெண் சொல்லின் இடம்: காலத்தைப் பொறுத்து.',
    items: [
      { fr: 'Je mange souvent ici.', ta: 'நிகழ்காலம்: வினைக்குப் பின்' },
      { fr: 'J’ai souvent mangé ici.', ta: 'passé composé: துணை வினைக்குப் (auxiliaire) பின்' },
      { fr: 'Je vais souvent marcher le soir.', ta: 'இரண்டு வினைகள்: முதல் வினைக்குப் பின்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Place correcte :', options: ['Je souvent vais au parc.', 'Je vais souvent au parc.', 'Souvent je vais parc.'], answer: 1, explanation: 'வினைக்குப் பின்: je vais souvent.' },
      { type: 'choice', prompt: '« ஒருபோதும் இல்லை » =', options: ['toujours', 'rarement', 'ne … jamais'], answer: 2, explanation: 'ஒருபோதும் இல்லை = ne … jamais.' },
      { type: 'choice', prompt: 'J’___ toujours aimé la musique.', options: ['ai', 'suis', 'avais été'], answer: 0, explanation: 'aimer → avoir ; வினையடை துணை வினைக்குப் (auxiliaire) பின்.' },
      { type: 'choice', prompt: '« வாரம் ஒருமுறை » =', options: ['une fois par semaine', 'chaque fois', 'tous les mois'], answer: 0, explanation: 'வாரம் ஒருமுறை = une fois par semaine.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Il ne fume ___ . (ஒருபோதும்)', answer: 'jamais', explanation: 'சரியான வடிவம்: ne … jamais.' },
      { type: 'fill', prompt: 'Je fais du sport trois ___ par semaine.', answer: 'fois', explanation: 'எத்தனை முறை = fois.' },
      { type: 'fill', prompt: 'Nous avons ___ visité Lyon. (அடிக்கடி)', answer: 'souvent', explanation: 'துணை வினைக்கும் (auxiliaire) participe-க்கும் இடையில்.' },
      { type: 'fill', prompt: 'De temps en ___ , je vais au temple.', answer: 'temps', explanation: 'அவ்வப்போது = de temps en temps.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je toujours prends le bus.', answer: 'Je prends toujours le bus.', explanation: 'வினையடை வினைக்குப் பின்.' },
      { type: 'fix', prompt: 'Elle a mangé rarement ici.', answer: 'Elle a rarement mangé ici.', explanation: 'passé composé: துணை வினைக்குப் (auxiliaire) பின்.' },
      { type: 'translate', prompt: 'நான் ஒருபோதும் தாமதமாக வருவதில்லை.', answer: 'Je n’arrive jamais en retard.', accept: ["Je n'arrive jamais en retard."], explanation: 'ne … jamais வினையைச் சுற்றி.' },
      { type: 'translate', prompt: 'நான் வாரம் இருமுறை அம்மாவை அழைக்கிறேன்.', answer: 'J’appelle ma mère deux fois par semaine.', accept: ["J'appelle ma mère deux fois par semaine."], explanation: 'deux fois par semaine — இறுதியில்.' }
    ]
  },
  summary: [
    'toujours, souvent, parfois, rarement, ne … jamais.',
    'நிகழ்காலம்: வினைக்குப் பின் ; passé composé: துணை வினைக்குப் (auxiliaire) பின்.',
    'tous les jours, une fois par semaine, de temps en temps — இறுதியில் அல்லது தொடக்கத்தில்.'
  ],
  conversationTips: [
    { fr: 'Tu viens souvent ici ?', ta: 'நீ அடிக்கடி இங்கே வருவாயா?' },
    { fr: 'Ça m’arrive de temps en temps.', ta: 'அவ்வப்போது எனக்கு அப்படி நடக்கும்.' },
    { fr: 'Jamais de la vie !', ta: 'ஒருபோதும் இல்லை! (வலுவான மறுப்பு)' }
  ]
};

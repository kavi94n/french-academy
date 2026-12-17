// Leçon A1-34 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழ் வாக்கிய அமைப்பு: எழுவாய் (sujet) + செயப்படுபொருள் (complément) + வினை (நான் ஆப்பிள் சாப்பிடுகிறேன்). பிரெஞ்சு அமைப்பு: எழுவாய் + வினை + செயப்படுபொருள் (Je mange une pomme). வினை வாக்கியத்தின் நடுவில் வருகிறது; எழுவாய் எப்போதும் சொல்லப்பட வேண்டும்.',
    mistakes: [
      { wrong: 'Je une pomme mange.', right: 'Je mange une pomme.', why: 'வினை எழுவாய்க்குப் (sujet) பின் உடனே.' },
      { wrong: 'Mange une pomme. (கூற்றாக)', right: 'Je mange une pomme.', why: 'எழுவாய் (sujet) கட்டாயம்; இல்லையெனில் கட்டளையாகிவிடும்.' },
      { wrong: 'Je vais demain à Paris au travail.', right: 'Demain, je vais au travail à Paris.', why: 'நேரம் தொடக்கத்தில் அல்லது இறுதியில்.' }
    ],
    tip: 'ஒரு தமிழ் வாக்கியத்தைப் பிரெஞ்சுக்கு மாற்றும்போது, முதலில் எழுவாயையும் (sujet) வினையையும் எழுதுங்கள்; பிறகு மற்றவற்றைச் சேர்க்கவும்.'
  },
  objectives: [
    'எழுவாய் (sujet) + வினை + செயப்படுபொருள் (complément) வரிசையில் வாக்கியம் அமைத்தல்.',
    'நேரம், இடம் போன்ற கூடுதல் தகவல்களைச் சரியான இடத்தில் வைத்தல்.',
    'தமிழ் வரிசையைப் பிரெஞ்சு வரிசையாக மாற்றும் பழக்கத்தை வளர்த்தல்.'
  ],
  details: [
    {
      title: 'அடிப்படை வரிசை',
      ta: 'தமிழில் வினை வாக்கியத்தின் இறுதியில் வருகிறது; பிரெஞ்சில் வினை எழுவாய்க்கு (sujet) உடனே பின்னால், செயப்படுபொருளுக்கு முன்னால் வருகிறது. இது தொடக்கநிலையில் மிகப் பெரிய மாற்றம்: "நான் ஒரு ஆப்பிள் சாப்பிடுகிறேன்" என்பது "Je mange une pomme" (நான் / சாப்பிடுகிறேன் / ஒரு ஆப்பிள்). செயப்படுபொருள் (complément) இல்லாத வினைகளும் உண்டு: "Les enfants dorment" (குழந்தைகள் தூங்குகிறார்கள்).'
    },
    {
      title: 'எழுவாய் (sujet) கட்டாயம்',
      ta: 'தமிழில் "சாப்பிடுகிறேன்" என்று எழுவாய் (sujet) இல்லாமல் சொல்லலாம், ஏனெனில் வினையின் முடிவே யார் என்று காட்டுகிறது. பிரெஞ்சில் பல வினை வடிவங்கள் ஒரே மாதிரி ஒலிப்பதால் எழுவாய் கட்டாயம் (பாடம் A1-5). எழுவாய் இல்லாத வாக்கியம் கட்டளையாகப் புரிந்துகொள்ளப்படும் (பாடம் A1-40). வானிலை போன்றவற்றுக்கும் வெற்று எழுவாய் il தேவை: "Il pleut".'
    },
    {
      title: 'நேரமும் இடமும்',
      ta: 'எப்போது, எங்கே போன்ற கூடுதல் தகவல்கள் பொதுவாக வாக்கியத்தின் இறுதியில் வருகின்றன: "Je mange une pomme le matin". நேரத்தை வலியுறுத்த வாக்கியத்தின் தொடக்கத்திலும் வைக்கலாம், அப்போது பின்னால் காற்புள்ளி: "Le matin, je mange une pomme". எழுவாய்க்கும் (sujet) வினைக்கும் இடையில் இத்தகைய தகவல்களை வைக்கக் கூடாது. இடமும் நேரமும் சேர்ந்து வந்தால் பெரும்பாலும் இடம் முதலில், நேரம் பின்னால்.'
    }
  ],
  rules: [
    { fr: 'sujet + verbe + complément : Je mange une pomme.', ta: 'அடிப்படை வரிசை' },
    { fr: 'sujet obligatoire : Je mange (pas « Mange »)', ta: 'எழுவாய் (sujet) கட்டாயம்' },
    { fr: 'complément de temps : au début (+ virgule) ou à la fin', ta: 'நேரத்தின் இடம்' },
    { fr: 'rien entre le sujet et le verbe (sauf ne et les pronoms)', ta: 'எழுவாய் (sujet)–வினை இடையில் எதுவும் இல்லை' }
  ],
  formation: [
    { pattern: 'sujet + verbe + complément + lieu + temps', ta: 'Je travaille dans un entrepôt le samedi.' },
    { pattern: 'Temps, + sujet + verbe + complément.', ta: 'Le soir, nous regardons la télé.' }
  ],
  examples: [
    { fr: 'Je mange une pomme.', ta: 'நான் ஒரு ஆப்பிள் சாப்பிடுகிறேன்.' },
    { fr: 'Mon père regarde la télé.', ta: 'என் அப்பா தொலைக்காட்சி பார்க்கிறார்.' },
    { fr: 'Les enfants jouent au foot dans le parc.', ta: 'குழந்தைகள் பூங்காவில் கால்பந்து விளையாடுகிறார்கள்.' },
    { fr: 'Ma mère prépare le dîner.', ta: 'என் அம்மா இரவு உணவு தயாரிக்கிறார்.' },
    { fr: 'Le samedi, je fais les courses.', ta: 'சனிக்கிழமைகளில் நான் பொருட்கள் வாங்குகிறேன்.' },
    { fr: 'Nous apprenons le français à l’école.', ta: 'நாங்கள் பள்ளியில் பிரெஞ்சு கற்கிறோம்.' },
    { fr: 'Il pleut.', ta: 'மழை பெய்கிறது.' },
    { fr: 'Ravi lit le journal le matin.', ta: 'ரவி காலையில் செய்தித்தாள் படிக்கிறார்.' }
  ],
  comparison: {
    ta: 'ஒரே வாக்கியம், இரண்டு வரிசைகள்.',
    items: [
      { fr: 'Je bois du thé.', ta: 'நான் தேநீர் குடிக்கிறேன் (நான் / குடிக்கிறேன் / தேநீர்)' },
      { fr: 'Ma sœur aime les fleurs.', ta: 'என் சகோதரிக்குப் பூக்கள் பிடிக்கும்' },
      { fr: 'Le matin, je bois du thé.', ta: 'காலையில் நான் தேநீர் குடிக்கிறேன்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '« நான் தேநீர் குடிக்கிறேன் » :', options: ['Je du thé bois.', 'Je bois du thé.', 'Bois je du thé.'], answer: 1, explanation: 'எழுவாய் (sujet) + வினை + செயப்படுபொருள் (complément).' },
      { type: 'choice', prompt: '« என் அம்மா சமைக்கிறார் » :', options: ['Ma mère la cuisine fait.', 'Fait ma mère la cuisine.', 'Ma mère fait la cuisine.'], answer: 2, explanation: 'வினை எழுவாய்க்குப் (sujet) பின்.' },
      { type: 'choice', prompt: '« சாப்பிடுகிறேன் » en français :', options: ['Mange.', 'Je mange.', 'Mange je.'], answer: 1, explanation: 'எழுவாய் (sujet) கட்டாயம்.' },
      { type: 'choice', prompt: '« மாலையில் நான் தொலைக்காட்சி பார்க்கிறேன் » :', options: ['Le soir, je regarde la télé.', 'Je le soir regarde la télé.', 'Je regarde le soir, la télé.'], answer: 0, explanation: 'நேரம் தொடக்கத்தில், காற்புள்ளியுடன்.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Les enfants ___ au parc. (jouer)', answer: 'jouent', explanation: 'எழுவாய் (sujet) பன்மை → jouent.' },
      { type: 'fill', prompt: '___ pleut ce matin.', answer: 'Il', explanation: 'வானிலைக்கு வெற்று எழுவாய் (sujet) il.' },
      { type: 'fill', prompt: 'Nous ___ le bus à huit heures. (prendre)', answer: 'prenons', explanation: 'prendre; நாங்கள் → prenons.' },
      { type: 'fill', prompt: 'Le dimanche, ___ vais au temple. (நான்)', answer: 'je', explanation: 'நேரத்துக்குப் பின் எழுவாய் (sujet), பிறகு வினை.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je le journal lis.', answer: 'Je lis le journal.', explanation: 'வினை எழுவாய்க்குப் (sujet) பின்.' },
      { type: 'fix', prompt: 'Mon frère demain va à Lyon.', answer: 'Demain, mon frère va à Lyon.', accept: ['Mon frère va à Lyon demain.'], explanation: 'எழுவாய் (sujet)–வினை இடையில் நேரம் இல்லை.' },
      { type: 'translate', prompt: 'என் அப்பா செய்தித்தாள் படிக்கிறார்.', answer: 'Mon père lit le journal.', explanation: 'எழுவாய் (sujet) + வினை + செயப்படுபொருள் (complément).' },
      { type: 'translate', prompt: 'காலையில் நான் காபி குடிக்கிறேன்.', answer: 'Le matin, je bois du café.', accept: ['Je bois du café le matin.'], explanation: 'நேரம் தொடக்கத்தில் அல்லது இறுதியில்.' }
    ]
  },
  summary: [
    'பிரெஞ்சு வரிசை: எழுவாய் (sujet) + வினை + செயப்படுபொருள் (complément).',
    'எழுவாய் (sujet) கட்டாயம் ; வானிலைக்கு il.',
    'நேரம், இடம்: இறுதியில், அல்லது தொடக்கத்தில் காற்புள்ளியுடன்.'
  ],
  conversationTips: [
    { fr: 'Je cherche la gare.', ta: 'எளிய வாக்கியத்தால் உதவி கேட்க.' },
    { fr: 'J’apprends le français.', ta: 'நான் பிரெஞ்சு கற்கிறேன் என்று விளக்க.' },
    { fr: 'Je ne comprends pas cette phrase.', ta: 'இந்த வாக்கியம் புரியவில்லை.' }
  ]
};

// Leçon A2-5 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "சாப்பிடப் போகிறேன்" (அண்மை எதிர்காலம்), "இப்போதுதான் சாப்பிட்டேன்" (அண்மைக் கடந்த காலம்), "சாப்பிட்டுக்கொண்டிருக்கிறேன்" (நடந்துகொண்டிருப்பது) என்று மூன்று வடிவங்கள் உள்ளன. பிரெஞ்சிலும் மூன்று இணையான அமைப்புகள்: aller + infinitif, venir de + infinitif, être en train de + infinitif.',
    mistakes: [
      { wrong: 'Je viens manger. (இப்போதுதான் சாப்பிட்டேன் என்ற பொருளில்)', right: 'Je viens de manger.', why: 'அண்மைக் கடந்த காலம் → venir de.' },
      { wrong: 'Je vais le ne pas faire.', right: 'Je ne vais pas le faire.', why: 'ne … pas aller-ஐச் சுற்றி; பிரதிப்பெயர் (pronom) அடிப்படை வினைக்கு முன்.' },
      { wrong: 'Je suis en train manger.', right: 'Je suis en train de manger.', why: 'être en train de + அடிப்படை வினை.' }
    ],
    tip: 'தொலைபேசியில் "Je suis en train de conduire, je te rappelle" (ஓட்டிக்கொண்டிருக்கிறேன், பிறகு அழைக்கிறேன்) என்பது மிகவும் பயனுள்ள தொடர்.'
  },
  objectives: [
    'aller + அடிப்படை வினை (அண்மை எதிர்காலம்) பிரதிப்பெயர்களுடனும் (pronom) எதிர்மறையுடனும் (négation) பயன்படுத்துதல்.',
    'venir de + அடிப்படை வினை (அண்மைக் கடந்த காலம்) பயன்படுத்துதல்.',
    'être en train de + அடிப்படை வினை (நடந்துகொண்டிருக்கும் செயல்) பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'அண்மை எதிர்காலம், A2 நிலையில்',
      ta: 'A1-இல் (பாடம் A1-41) aller + அடிப்படை வினை கொண்டு அண்மை எதிர்காலத்தைக் கற்றோம். A2-இல் இதைப் பிரதிப்பெயர்களுடன் (pronom) பயன்படுத்துகிறோம்: பிரதிப்பெயர் அடிப்படை வினைக்கு முன் வருகிறது: "Je vais le faire" (அதைச் செய்யப் போகிறேன்), "Tu vas lui téléphoner ?". எதிர்மறையில் (négation) ne … pas aller-ஐச் சுற்றி: "Je ne vais pas le faire". பிரதிபலிப்பு வினைகளுடன்: "Je vais me coucher".'
    },
    {
      title: 'அண்மைக் கடந்த காலம்',
      ta: 'ஒரு செயல் இப்போதுதான் முடிந்தது என்று சொல்ல venir (நிகழ்காலம்) + de + அடிப்படை வினை: "Je viens de manger" (இப்போதுதான் சாப்பிட்டேன்). தமிழின் "இப்போதுதான்" என்ற சொல்லுக்கு இணையான அமைப்பு. de இல்லாமல் "je viens manger" என்றால் "சாப்பிட வருகிறேன்" என்று முற்றிலும் வேறு பொருள். உயிரெழுத்துக்கு முன் d’: "Il vient d’arriver" (அவன் இப்போதுதான் வந்தான்).'
    },
    {
      title: 'நடந்துகொண்டிருக்கும் செயல்',
      ta: 'ஒரு செயல் இந்த நொடியில் நடந்துகொண்டிருக்கிறது என்று வலியுறுத்த être en train de + அடிப்படை வினை: "Je suis en train de cuisiner" (சமைத்துக்கொண்டிருக்கிறேன்). பிரெஞ்சு நிகழ்காலமே பெரும்பாலும் இந்தப் பொருளைத் தருகிறது; இந்த அமைப்பு "இப்போது, இந்த நொடியில்" என்று வலியுறுத்துகிறது. இந்த மூன்று அமைப்புகளையும் அறிந்தால், சிக்கலான காலங்கள் இல்லாமலேயே நிறையச் சொல்லலாம்.'
    }
  ],
  rules: [
    { fr: 'aller + (pronom) + infinitif : je vais le faire', ta: 'அண்மை எதிர்காலம்' },
    { fr: 'ne + aller + pas + infinitif : je ne vais pas sortir', ta: 'எதிர்மறை (négation)' },
    { fr: 'venir de (d’) + infinitif : je viens de finir', ta: 'அண்மைக் கடந்த காலம்' },
    { fr: 'être en train de + infinitif : je suis en train de lire', ta: 'நடந்துகொண்டிருப்பது' }
  ],
  formation: [
    { pattern: 'sujet + venir (présent) + de + infinitif', ta: 'Nous venons de rentrer.' },
    { pattern: 'sujet + être + en train de + infinitif', ta: 'Elle est en train de travailler.' }
  ],
  examples: [
    { fr: 'Je vais étudier ce soir.', ta: 'இன்று மாலை படிக்கப் போகிறேன்.' },
    { fr: 'Ton dossier ? Je vais le préparer demain.', ta: 'உன் கோப்பா? நாளை அதைத் தயார் செய்யப் போகிறேன்.' },
    { fr: 'Je ne vais pas sortir, il pleut.', ta: 'வெளியே போகப் போவதில்லை, மழை பெய்கிறது.' },
    { fr: 'Je viens de manger, merci.', ta: 'இப்போதுதான் சாப்பிட்டேன், நன்றி.' },
    { fr: 'Le train vient d’arriver.', ta: 'ரயில் இப்போதுதான் வந்தது.' },
    { fr: 'Nous venons de déménager.', ta: 'நாங்கள் இப்போதுதான் வீடு மாறினோம்.' },
    { fr: 'Je suis en train de conduire, je te rappelle.', ta: 'ஓட்டிக்கொண்டிருக்கிறேன், பிறகு அழைக்கிறேன்.' },
    { fr: 'Les enfants sont en train de faire leurs devoirs.', ta: 'குழந்தைகள் வீட்டுப்பாடம் செய்துகொண்டிருக்கிறார்கள்.' }
  ],
  comparison: {
    ta: 'மூன்று அண்மை வடிவங்கள்.',
    items: [
      { fr: 'Je vais manger.', ta: 'சாப்பிடப் போகிறேன் (சற்று பின்)' },
      { fr: 'Je suis en train de manger.', ta: 'சாப்பிட்டுக்கொண்டிருக்கிறேன் (இப்போது)' },
      { fr: 'Je viens de manger.', ta: 'இப்போதுதான் சாப்பிட்டேன் (சற்று முன்)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je ___ de finir mon travail. (இப்போதுதான்)', options: ['vais', 'viens', 'suis'], answer: 1, explanation: 'அண்மைக் கடந்த காலம் → venir de.' },
      { type: 'choice', prompt: 'Nous ___ partir dans cinq minutes.', options: ['allons', 'venons de', 'sommes en train de'], answer: 0, explanation: 'அண்மை எதிர்காலம் → aller.' },
      { type: 'choice', prompt: 'Elle est en train ___ lire.', options: ['à', 'de', 'pour'], answer: 1, explanation: 'சரியான வடிவம்: être en train de.' },
      { type: 'choice', prompt: 'Négatif : « Je vais le faire. »', options: ['Je ne vais pas le faire.', 'Je vais ne le pas faire.', 'Je ne le vais pas faire.'], answer: 0, explanation: 'ne … pas aller-ஐச் சுற்றி.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Il vient ___ arriver.', answer: 'd’', accept: ["d'"], explanation: 'உயிரெழுத்துக்கு முன் d’.' },
      { type: 'fill', prompt: 'Ta mère ? Je vais ___ appeler. (அவளை)', answer: 'l’', accept: ["l'", 'la'], explanation: 'பிரதிப்பெயர் (pronom) அடிப்படை வினைக்கு முன்.' },
      { type: 'fill', prompt: 'Nous sommes ___ train de manger.', answer: 'en', explanation: 'சரியான வடிவம்: être en train de.' },
      { type: 'fill', prompt: 'Ils ___ de déménager. (venir)', answer: 'viennent', explanation: 'venir; அவர்கள் → viennent.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je viens manger, je n’ai plus faim.', answer: 'Je viens de manger, je n’ai plus faim.', explanation: 'இப்போதுதான் → venir de.' },
      { type: 'fix', prompt: 'Je suis en train manger.', answer: 'Je suis en train de manger.', explanation: 'de தேவை.' },
      { type: 'translate', prompt: 'ரயில் இப்போதுதான் புறப்பட்டது.', answer: 'Le train vient de partir.', explanation: 'சரியான வடிவம்: venir de + partir.' },
      { type: 'translate', prompt: 'நான் சமைத்துக்கொண்டிருக்கிறேன்.', answer: 'Je suis en train de cuisiner.', accept: ['Je suis en train de faire la cuisine.'], explanation: 'சரியான வடிவம்: être en train de.' }
    ]
  },
  summary: [
    'aller + (பிரதிப்பெயர் — pronom) + அடிப்படை வினை = அண்மை எதிர்காலம்.',
    'venir de + அடிப்படை வினை = இப்போதுதான் நடந்தது.',
    'être en train de + அடிப்படை வினை = இப்போது நடந்துகொண்டிருக்கிறது.'
  ],
  conversationTips: [
    { fr: 'Je viens de rentrer, je te rappelle dans cinq minutes.', ta: 'இப்போதுதான் வீடு திரும்பினேன், ஐந்து நிமிடத்தில் அழைக்கிறேன்.' },
    { fr: 'Tu es en train de faire quoi ?', ta: 'இப்போது என்ன செய்துகொண்டிருக்கிறாய்?' },
    { fr: 'Je vais y réfléchir.', ta: 'யோசித்துப் பார்க்கிறேன்.' }
  ]
};

// Leçon A1-13 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  objectives: [
    'ne… pas கொண்டு ஒரு வாக்கியத்தை மறுப்பு (négation) வடிவத்துக்கு மாற்றுதல்.',
    'ஆம்/இல்லை கேள்வியை மூன்று வழிகளில் கேட்டல்: குரல், Est-ce que, இடமாற்றம்.',
    'மறுப்புக் (négation) கேள்விக்கு si கொண்டு பதில் சொல்லுதல்.'
  ],
  details: [
    {
      title: 'மறுப்பு (négation): இரண்டு பகுதிகள்',
      ta: 'தமிழில் மறுப்பு (négation) வினையின் முடிவில் ஒட்டிக்கொள்கிறது (பேசுகிறேன் → பேசுவதில்லை). பிரெஞ்சில் மறுப்பு இரண்டு சொற்களால் ஆனது, அவை வினையைச் சுற்றி நிற்கின்றன: ne + வினை + pas. "Je parle" → "Je ne parle pas". வினை உயிரெழுத்தில் தொடங்கினால் ne → n’: "Je n’aime pas".'
    },
    {
      title: 'கேள்வி கேட்பதற்கான மூன்று வழிகள்',
      ta: 'ஆம்/இல்லை கேள்விக்குத் தமிழில் "-ஆ" சேர்க்கிறோம் (வருகிறாயா?). பிரெஞ்சில் மூன்று வழிகள்: (1) பேச்சில் குரலை உயர்த்துவது: "Tu viens ?" (2) தொடக்கத்தில் "Est-ce que" சேர்ப்பது: "Est-ce que tu viens ?" — இது எப்போதும் சரியானது, எளிதானது. (3) எழுவாயையும் (sujet) வினையையும் இடம் மாற்றுவது (inversion): "Viens-tu ?" — இது மரியாதையான அல்லது எழுத்து நடை.'
    },
    {
      title: 'மறுப்புக் (négation) கேள்விக்குப் பதில்: si',
      ta: '"Tu ne viens pas ?" (நீ வரவில்லையா?) என்ற கேள்விக்கு "ஆம், வருகிறேன்" என்று சொல்ல பிரெஞ்சில் "oui" அல்ல, "si" பயன்படும்: "Si, je viens !" தமிழில் இந்த வேறுபாடு இல்லாததால் இது புதிய விதி.'
    }
  ],
  rules: [
    { fr: 'ne + verbe conjugué + pas', ta: 'மறுப்பு (négation) வினையைச் சுற்றி' },
    { fr: 'ne → n’ devant voyelle ou h muet : je n’habite pas', ta: 'உயிரெழுத்துக்கு முன் n’' },
    { fr: 'un / une / des → de (d’) après la négation : je n’ai pas de voiture', ta: 'மறுப்புக்குப் (négation) பின் un/une/des → de' },
    { fr: 'Question : intonation · Est-ce que + phrase · verbe-sujet', ta: 'கேள்வி: குரல் · Est-ce que · இடமாற்றம்' }
  ],
  formation: [
    { pattern: 'Sujet + ne + verbe + pas + complément', ta: 'Je ne mange pas de viande.' },
    { pattern: 'Est-ce que + sujet + verbe + complément ?', ta: 'Est-ce que vous parlez anglais ?' },
    { pattern: 'Verbe-sujet + complément ? (inversion)', ta: 'Parlez-vous anglais ?' }
  ],
  examples: [
    { fr: 'Je ne parle pas chinois.', ta: 'நான் சீன மொழி பேசுவதில்லை.' },
    { fr: 'Elle n’aime pas le café.', ta: 'அவளுக்குக் காபி பிடிக்காது.' },
    { fr: 'Nous n’avons pas de voiture.', ta: 'எங்களிடம் கார் இல்லை.' },
    { fr: 'Est-ce que tu habites à Paris ?', ta: 'நீ பாரிஸில் வசிக்கிறாயா?' },
    { fr: 'Vous êtes étudiant ?', ta: 'நீங்கள் மாணவரா?' },
    { fr: 'Parlez-vous tamoul ?', ta: 'நீங்கள் தமிழ் பேசுவீர்களா?' },
    { fr: 'Tu ne viens pas ? — Si, je viens !', ta: 'நீ வரவில்லையா? — வருகிறேன்!' }
  ],
  comparison: {
    ta: 'மூன்று கேள்வி வடிவங்களும் ஒரே பொருள்; வேறுபாடு நடையில் மட்டும். பேச்சில் குரல், அன்றாடம் "Est-ce que", மரியாதை அல்லது எழுத்தில் இடமாற்றம்.',
    items: [
      { fr: 'Tu parles anglais ?', ta: 'பேச்சு நடை (நண்பர்களிடம்)' },
      { fr: 'Est-ce que tu parles anglais ?', ta: 'நடுநிலை, எப்போதும் சரி' },
      { fr: 'Parles-tu anglais ?', ta: 'உயர் நடை, எழுத்து' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je ___ parle ___ anglais.', options: ['ne … pas', 'pas … ne', 'non … pas'], answer: 0, explanation: 'ne வினைக்கு முன், pas வினைக்குப் பின்.' },
      { type: 'choice', prompt: '___ tu aimes le thé ?', options: ['Est-ce que', 'Est-ce', 'Que'], answer: 0, explanation: 'ஆம்/இல்லை கேள்வியின் தொடக்கம்: "Est-ce que".' },
      { type: 'choice', prompt: 'Tu n’as pas faim ? — ___, j’ai faim !', options: ['Oui', 'Si', 'Non'], answer: 1, explanation: 'மறுப்புக் (négation) கேள்விக்கு "ஆம்" என்று பதில் சொல்ல "si".' },
      { type: 'choice', prompt: 'Elle ___ aime pas le sport.', options: ['ne', 'n’', 'non'], answer: 1, explanation: '"aime" உயிரெழுத்தில் தொடங்குவதால் ne → n’.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Nous ___ regardons ___ la télé. (négation)', answer: 'ne … pas', accept: ['ne pas', 'ne ... pas'], explanation: 'வினையைச் (regardons) சுற்றி ne … pas : Nous ne regardons pas la télé.' },
      { type: 'fill', prompt: 'Je n’ai pas ___ frère.', answer: 'de', explanation: 'மறுப்புக்குப் (négation) பின் "un" → "de".' },
      { type: 'fill', prompt: '___ -vous à Lyon ? (habiter, inversion)', answer: 'Habitez', explanation: 'இடமாற்றம்: வினை-எழுவாய் (sujet) → Habitez-vous ?' },
      { type: 'fill', prompt: 'Il ___ est pas content. ', answer: 'n’', explanation: '"est" உயிரெழுத்தில் தொடங்குகிறது → n’est pas.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je pas comprends.', answer: 'Je ne comprends pas.', explanation: 'இரண்டு பகுதிகளும் வேண்டும், வினையைச் சுற்றி: ne comprends pas.' },
      { type: 'fix', prompt: 'Je n’ai pas une voiture.', answer: 'Je n’ai pas de voiture.', explanation: 'மறுப்புக்குப் (négation) பின் une → de.' },
      { type: 'translate', prompt: 'நீங்கள் பிரெஞ்சு பேசுவீர்களா? (Est-ce que)', answer: 'Est-ce que vous parlez français ?', explanation: 'கேள்வியின் தொடக்கத்தில் Est-ce que, பிறகு எழுவாய் (sujet) vous, வினை parlez : Est-ce que vous parlez français ?' },
      { type: 'translate', prompt: 'அவன் இறைச்சி சாப்பிடுவதில்லை.', answer: 'Il ne mange pas de viande.', explanation: 'ne mange pas + de (மறுப்புக்குப் (négation) பின் du → de).' }
    ]
  },
  summary: [
    'மறுப்பு (négation) = ne + வினை + pas ; உயிரெழுத்துக்கு முன் n’.',
    'மறுப்புக்குப் (négation) பின் un/une/des/du → de.',
    'கேள்வி: குரல் (பேச்சு), Est-ce que (எப்போதும் சரி), இடமாற்றம் (உயர் நடை).',
    'மறுப்புக் (négation) கேள்விக்கு "ஆம்" = si.'
  ],
  conversationTips: [
    { fr: 'Pardon, je ne comprends pas. Vous pouvez répéter ?', ta: 'புரியாதபோது இந்த வாக்கியம் மிகவும் பயன்படும்.' },
    { fr: 'Est-ce que vous parlez anglais ?', ta: 'தெரியாதவர்களிடம் மரியாதையாகக் கேட்க "Est-ce que" + "vous".' },
    { fr: 'Je ne sais pas.', ta: 'பேச்சில் பிரெஞ்சுக்காரர்கள் "ne"-வை விடுவார்கள் ("Je sais pas"); நீங்கள் எழுதும்போது இரண்டையும் வையுங்கள்.' }
  ]
};

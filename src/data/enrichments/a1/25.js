// Leçon A1-25 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "யார்?", "என்ன?" கேள்விச் சொற்கள் வாக்கியத்தின் எந்த இடத்திலும் வரலாம். பிரெஞ்சில் qui (யார்) மனிதர்களுக்கு, que அல்லது qu’est-ce que (என்ன) பொருட்களுக்கு; பேச்சில் quoi வாக்கியத்தின் இறுதியில் அல்லது முன்னிடைச்சொல்லுக்குப் (préposition) பின் வருகிறது.',
    mistakes: [
      { wrong: 'Qui tu manges ?', right: 'Qu’est-ce que tu manges ?', why: 'பொருளுக்கு qu’est-ce que ; qui மனிதருக்கு மட்டும்.' },
      { wrong: 'Quoi est-ce ?', right: 'Qu’est-ce que c’est ?', why: '"இது என்ன?" என்பதற்கு நிலையான வடிவம்.' },
      { wrong: 'De que tu parles ?', right: 'De quoi tu parles ?', why: 'முன்னிடைச்சொல்லுக்குப் (préposition) பின் quoi.' }
    ],
    tip: 'மூன்று நிலையான கேள்விகளை மனப்பாடம் செய்யுங்கள்: Qui est-ce ? Qu’est-ce que c’est ? Qu’est-ce que tu fais ?'
  },
  objectives: [
    'qui கொண்டு மனிதர்களைப் பற்றிக் கேட்டல் (Qui est-ce ?).',
    'qu’est-ce que, que, quoi கொண்டு பொருட்கள், செயல்களைப் பற்றிக் கேட்டல்.',
    'மரியாதையான வடிவத்தையும் பேச்சுவழக்கு வடிவத்தையும் வேறுபடுத்துதல்.'
  ],
  details: [
    {
      title: 'qui: யார்?',
      ta: 'மனிதர்களைப் பற்றிக் கேட்க qui பயன்படுகிறது. ஒருவரைக் காட்டி "இவர் யார்?" என்று கேட்க "Qui est-ce ?". செய்பவரைக் கேட்க qui நேரடியாக வினைக்கு முன்: "Qui parle ?" (யார் பேசுகிறார்கள்?). முன்னிடைச்சொல்லுடனும் (préposition) வரலாம்: "C’est pour qui ?" (இது யாருக்காக?), "Tu pars avec qui ?" (யாருடன் போகிறாய்?). qui ஒருபோதும் சுருங்குவதில்லை: qui est, qui a.'
    },
    {
      title: 'qu’est-ce que: என்ன?',
      ta: 'பொருட்கள், செயல்களைப் பற்றிக் கேட்க மிகவும் பொதுவான வடிவம் qu’est-ce que; அதன் பின் இயல்பான வாக்கிய வரிசை வருகிறது: "Qu’est-ce que tu manges ?" (நீ என்ன சாப்பிடுகிறாய்?). ஒரு பொருளைக் காட்டி "இது என்ன?" என்று கேட்க "Qu’est-ce que c’est ?". எழுத்தில் அல்லது மரியாதையான நடையில் que + வினை + எழுவாய் (sujet) வரிசை: "Que faites-vous ?".'
    },
    {
      title: 'quoi: பேச்சுவழக்கில்',
      ta: 'நண்பர்களிடம் பேசும்போது கேள்விச் சொல்லை வாக்கியத்தின் இறுதியில் வைப்பது இயல்பு; அப்போது quoi வருகிறது: "Tu fais quoi ?" (என்ன செய்கிறாய்?). முன்னிடைச்சொல்லுக்குப் (préposition) பின் எப்போதும் quoi: "De quoi tu parles ?" (எதைப் பற்றிப் பேசுகிறாய்?), "Avec quoi ?" (எதைக் கொண்டு?). மரியாதை தேவைப்படும் இடங்களில் qu’est-ce que வடிவத்தையே பயன்படுத்துங்கள்.'
    }
  ],
  rules: [
    { fr: 'qui = personne : Qui est-ce ? Qui parle ?', ta: 'யார்?' },
    { fr: 'qu’est-ce que + sujet + verbe : Qu’est-ce que tu fais ?', ta: 'என்ன? (பொதுவான வடிவம்)' },
    { fr: 'que + verbe + sujet : Que fais-tu ? (soutenu)', ta: 'என்ன? (மரியாதை, எழுத்து)' },
    { fr: 'quoi : en fin de phrase ou après préposition', ta: 'என்ன? (பேச்சு, முன்னிடைச்சொல்லுக்குப் (préposition) பின்)' }
  ],
  formation: [
    { pattern: 'Qu’est-ce que + sujet + verbe ?', ta: 'Qu’est-ce que vous voulez ?' },
    { pattern: 'préposition + qui / quoi ?', ta: 'avec qui ? de quoi ?' }
  ],
  examples: [
    { fr: 'Qui est-ce ? — C’est mon cousin.', ta: 'இவர் யார்? — என் உறவினன்.' },
    { fr: 'Qui habite ici ?', ta: 'இங்கே யார் வசிக்கிறார்கள்?' },
    { fr: 'Qu’est-ce que c’est ? — C’est un cadeau.', ta: 'இது என்ன? — ஒரு பரிசு.' },
    { fr: 'Qu’est-ce que tu cherches ?', ta: 'நீ என்ன தேடுகிறாய்?' },
    { fr: 'Que voulez-vous boire ?', ta: 'நீங்கள் என்ன குடிக்க விரும்புகிறீர்கள்?' },
    { fr: 'Tu manges quoi ce soir ?', ta: 'இன்று இரவு என்ன சாப்பிடுகிறாய்?' },
    { fr: 'Tu parles avec qui ?', ta: 'நீ யாருடன் பேசுகிறாய்?' },
    { fr: 'Vous avez besoin de quoi ?', ta: 'உங்களுக்கு என்ன தேவை?' }
  ],
  comparison: {
    ta: 'ஒரே கேள்வி, மூன்று நடைகள்: மரியாதை, பொது, பேச்சு.',
    items: [
      { fr: 'Que faites-vous ?', ta: 'மரியாதையான நடை' },
      { fr: 'Qu’est-ce que vous faites ?', ta: 'பொதுவான நடை' },
      { fr: 'Tu fais quoi ?', ta: 'நண்பர்களிடம் பேச்சு நடை' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '___ est-ce ? — C’est ma sœur.', options: ['Qui', 'Que', 'Quoi'], answer: 0, explanation: 'மனிதர் → qui.' },
      { type: 'choice', prompt: 'Qu’est-ce que ___ ? — C’est un stylo.', options: ['c’est', 'est-ce', 'qui'], answer: 0, explanation: 'இது என்ன? = Qu’est-ce que c’est ?' },
      { type: 'choice', prompt: 'Tu fais ___ ?', options: ['que', 'quoi', 'qui'], answer: 1, explanation: 'வாக்கிய இறுதியில் பொருளுக்கு quoi.' },
      { type: 'choice', prompt: 'C’est pour ___ ? — Pour ma mère.', options: ['quoi', 'qui', 'que'], answer: 1, explanation: 'பதில் ஒரு மனிதர் → qui.' }
    ],
    medium: [
      { type: 'fill', prompt: '___ parle ? — C’est le directeur.', answer: 'Qui', explanation: 'செய்பவர் மனிதர் → qui.' },
      { type: 'fill', prompt: '___ tu manges ? — Du riz.', answer: 'Qu’est-ce que', accept: ["Qu'est-ce que"], explanation: 'பொருளைக் கேட்க qu’est-ce que.' },
      { type: 'fill', prompt: 'De ___ tu parles ?', answer: 'quoi', explanation: 'முன்னிடைச்சொல்லுக்குப் (préposition) பின் quoi.' },
      { type: 'fill', prompt: '___ faites-vous ? (மரியாதை)', answer: 'Que', explanation: 'வினை முன்னால் → que.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Qui tu bois ?', answer: 'Qu’est-ce que tu bois ?', accept: ['Tu bois quoi ?'], explanation: 'பொருளுக்கு qui அல்ல.' },
      { type: 'fix', prompt: 'Avec que tu travailles ?', answer: 'Avec qui tu travailles ?', explanation: 'மனிதரைப் பற்றி → avec qui.' },
      { type: 'translate', prompt: 'இது என்ன?', answer: 'Qu’est-ce que c’est ?', explanation: 'நிலையான வடிவம்.' },
      { type: 'translate', prompt: 'நீ யாருடன் வருகிறாய்?', answer: 'Tu viens avec qui ?', accept: ['Avec qui tu viens ?', 'Avec qui viens-tu ?'], explanation: 'யாருடன் = avec qui.' }
    ]
  },
  summary: [
    'qui = யார் ; Qui est-ce ?',
    'qu’est-ce que = என்ன ; Qu’est-ce que c’est ?',
    'பேச்சில் quoi வாக்கிய இறுதியிலும் முன்னிடைச்சொல்லுக்குப் (préposition) பின்னும்.'
  ],
  conversationTips: [
    { fr: 'Qu’est-ce que ça veut dire ?', ta: 'ஒரு சொல்லின் பொருள் கேட்க.' },
    { fr: 'Qui est à l’appareil ?', ta: 'தொலைபேசியில்: யார் பேசுகிறீர்கள்?' },
    { fr: 'Pardon ? Quoi ?', ta: 'கேட்கவில்லை என்றால் (நண்பர்களிடம்); மரியாதைக்கு "Pardon ?" மட்டும்.' }
  ]
};

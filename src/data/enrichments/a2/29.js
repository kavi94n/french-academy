// Leçon A2-29 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "ஓட்டக் கற்கிறேன்", "மூட மறந்தேன்" என்று வினைகளை இணைக்க ஒரே "-க்க" வடிவம் போதும். பிரெஞ்சில் சில வினைகள் à உடனும் சில de உடனும் அடிப்படை வினையை இணைக்கின்றன; இதற்குப் பொது விதி இல்லை, ஒவ்வொரு வினையையும் அதன் முன்னிடைச்சொல்லுடன் (préposition) சேர்த்து மனப்பாடம் செய்ய வேண்டும்.',
    mistakes: [
      { wrong: 'J’apprends de conduire.', right: 'J’apprends à conduire.', why: 'apprendre à.' },
      { wrong: 'J’ai oublié à fermer la porte.', right: 'J’ai oublié de fermer la porte.', why: 'oublier de.' },
      { wrong: 'J’essaie à comprendre.', right: 'J’essaie de comprendre.', why: 'essayer de.' }
    ],
    tip: 'ஒவ்வொரு வினையையும் "commencer à", "décider de" என்று ஜோடியாகவே எழுதி வைத்துப் படியுங்கள்.'
  },
  objectives: [
    'à + அடிப்படை வினை எடுக்கும் வினைகளைப் பயன்படுத்துதல் (commencer à, apprendre à, aider à, réussir à).',
    'de + அடிப்படை வினை எடுக்கும் வினைகளைப் பயன்படுத்துதல் (décider de, essayer de, oublier de, arrêter de).',
    'நபருடன் வரும் அமைப்பைப் பயன்படுத்துதல்: demander à quelqu’un de faire quelque chose.'
  ],
  details: [
    {
      title: 'à எடுக்கும் வினைகள்',
      ta: 'சில வினைகள் அடிப்படை வினைக்கு முன் à எடுக்கின்றன. இவை பெரும்பாலும் ஒரு செயலின் தொடக்கம், கற்றல், முயற்சியின் வெற்றி, தொடர்ச்சி ஆகியவற்றைக் குறிக்கின்றன: தொடங்குதல், கற்றல், உதவுதல், வெற்றி பெறுதல், தொடர்தல், நினைத்தல். எடுத்துக்காட்டு: "J’apprends à conduire" (கார் ஓட்டக் கற்கிறேன்). இயற்கை நிகழ்வுகளுக்கும்: "Il commence à pleuvoir" (மழை தொடங்குகிறது). முழுப் பட்டியல் விதிகள் பகுதியில் உள்ளது.'
    },
    {
      title: 'de எடுக்கும் வினைகள்',
      ta: 'இன்னும் பல வினைகள் de எடுக்கின்றன. இவை பெரும்பாலும் முடிவு, முயற்சி, மறதி, நிறுத்தம், மறுப்பு (négation) ஆகியவற்றைக் குறிக்கின்றன: முடிவு செய்தல், முயலுதல், மறத்தல், முடித்தல், நிறுத்துதல், மறுத்தல், தேவைப்படுதல். எடுத்துக்காட்டு: "J’ai oublié de fermer la porte" (கதவை மூட மறந்தேன்). உயிரெழுத்துக்கு முன் de என்பது d’ ஆகிறது: "J’ai décidé d’apprendre le français". de எடுக்கும் வினைகள் à எடுப்பவற்றை விட அதிகம்.'
    },
    {
      title: 'நபரும் செயலும்',
      ta: 'ஒருவரிடம் ஒரு செயலைச் செய்யச் சொல்லும்போது இரண்டு முன்னிடைச்சொற்களும் ஒரே வாக்கியத்தில் வருகின்றன: நபருக்கு à, செயலுக்கு de: "Je demande à Paul de venir" (பாலை வரச் சொல்கிறேன்). இதே அமைப்பு "dire à … de" (சொல்லுதல்), "conseiller à … de" (அறிவுரை கூறுதல்) ஆகியவற்றுக்கும் பொருந்தும். நபர் பிரதிப்பெயராக (pronom) மாறினால்: "Je lui demande de venir". அலுவலகக் கடிதங்களிலும் மின்னஞ்சல்களிலும் இது அடிக்கடி வருகிறது.'
    }
  ],
  rules: [
    { fr: 'commencer à · apprendre à · aider à · réussir à · continuer à · penser à + infinitif', ta: 'à எடுக்கும் வினைகள்' },
    { fr: 'décider de · essayer de · oublier de · finir de · arrêter de · refuser de · avoir besoin de + infinitif', ta: 'de எடுக்கும் வினைகள்' },
    { fr: 'de + voyelle → d’ : décider d’apprendre', ta: 'சுருக்கம்' },
    { fr: 'demander / dire / conseiller à quelqu’un de + infinitif', ta: 'நபர் + செயல்' }
  ],
  formation: [
    { pattern: 'sujet + verbe + à + infinitif', ta: 'Mon fils apprend à lire.' },
    { pattern: 'sujet + demander + à + personne + de + infinitif', ta: 'Je demande à ma sœur de m’aider.' }
  ],
  examples: [
    { fr: 'Mon fils apprend à lire.', ta: 'என் மகன் படிக்கக் கற்கிறான்.' },
    { fr: 'Il commence à faire froid.', ta: 'குளிர் தொடங்குகிறது.' },
    { fr: 'J’ai réussi à trouver un appartement.', ta: 'ஒரு வீட்டைக் கண்டுபிடிப்பதில் வெற்றி பெற்றேன்.' },
    { fr: 'J’essaie de parler français tous les jours.', ta: 'தினமும் பிரெஞ்சு பேச முயல்கிறேன்.' },
    { fr: 'Elle a arrêté de fumer l’année dernière.', ta: 'கடந்த ஆண்டு அவள் புகைப்பதை நிறுத்தினாள்.' },
    { fr: 'N’oublie pas de prendre tes clés !', ta: 'உன் சாவிகளை எடுக்க மறக்காதே!' },
    { fr: 'J’ai besoin de dormir.', ta: 'எனக்குத் தூக்கம் தேவை.' },
    { fr: 'Le médecin m’a conseillé de marcher.', ta: 'மருத்துவர் நடக்கும்படி எனக்கு அறிவுரை சொன்னார்.' }
  ],
  comparison: {
    ta: 'à அல்லது de?',
    items: [
      { fr: 'Je commence à travailler.', ta: 'à — தொடக்கம்' },
      { fr: 'Je finis de travailler.', ta: 'de — முடிவு' },
      { fr: 'Je demande à mon chef de partir.', ta: 'நபருக்கு à, செயலுக்கு de' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'J’apprends ___ nager.', options: ['à', 'de', '—'], answer: 0, explanation: 'இந்த வினை à எடுக்கிறது: apprendre à.' },
      { type: 'choice', prompt: 'J’ai oublié ___ fermer la fenêtre.', options: ['à', 'de', '—'], answer: 1, explanation: 'இந்த வினை de எடுக்கிறது: oublier de.' },
      { type: 'choice', prompt: 'Il commence ___ pleuvoir.', options: ['de', 'à', '—'], answer: 1, explanation: 'இந்த வினை à எடுக்கிறது: commencer à.' },
      { type: 'choice', prompt: 'Elle a décidé ___ partir.', options: ['à', 'de', '—'], answer: 1, explanation: 'இந்த வினை de எடுக்கிறது: décider de.' }
    ],
    medium: [
      { type: 'fill', prompt: 'J’essaie ___ comprendre.', answer: 'de', explanation: 'இந்த வினை de எடுக்கிறது: essayer de.' },
      { type: 'fill', prompt: 'Tu m’aides ___ porter la valise ?', answer: 'à', explanation: 'இந்த வினை à எடுக்கிறது: aider à.' },
      { type: 'fill', prompt: 'Il a arrêté ___ boire du café.', answer: 'de', explanation: 'இந்த வினை de எடுக்கிறது: arrêter de.' },
      { type: 'fill', prompt: 'J’ai décidé ___ apprendre le piano.', answer: 'd’', accept: ["d'"], explanation: 'de + உயிரெழுத்து → d’.' }
    ],
    hard: [
      { type: 'fix', prompt: 'J’apprends de conduire.', answer: 'J’apprends à conduire.', accept: ["J'apprends à conduire."], explanation: 'இந்த வினை à எடுக்கிறது: apprendre à.' },
      { type: 'fix', prompt: 'Je demande Paul de venir.', answer: 'Je demande à Paul de venir.', explanation: 'demander à + நபர்.' },
      { type: 'translate', prompt: 'உன் சாவிகளை எடுக்க மறக்காதே!', answer: 'N’oublie pas de prendre tes clés !', accept: ["N'oublie pas de prendre tes clés !"], explanation: 'இந்த வினை de எடுக்கிறது: oublier de.' },
      { type: 'translate', prompt: 'தினமும் பிரெஞ்சு பேச முயல்கிறேன்.', answer: 'J’essaie de parler français tous les jours.', accept: ["J'essaie de parler français tous les jours."], explanation: 'இந்த வினை de எடுக்கிறது: essayer de.' }
    ]
  },
  summary: [
    'à: commencer, apprendre, aider, réussir, continuer.',
    'de: décider, essayer, oublier, finir, arrêter, refuser, avoir besoin.',
    'demander à quelqu’un de faire quelque chose.'
  ],
  conversationTips: [
    { fr: 'N’oublie pas de m’appeler !', ta: 'எனக்குத் தொலைபேச மறக்காதே!' },
    { fr: 'J’essaie de faire de mon mieux.', ta: 'என்னால் முடிந்ததைச் செய்ய முயல்கிறேன்.' },
    { fr: 'Tu peux m’aider à porter ça ?', ta: 'இதைத் தூக்க உதவ முடியுமா?' }
  ]
};

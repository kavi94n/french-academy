// Leçon B1-37 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் கட்டளையின் மரியாதை வினை விகுதியால் மாறுகிறது: "வா", "வாருங்கள்", "வரவும்". பிரெஞ்சில் tu / vous கட்டளை வடிவங்களுடன், மென்மையான கேள்வி (Tu pourrais… ?), முறைசார் "Veuillez…", அறிவிப்பு நடை "Merci de…" எனப் பல நிலைகள் உள்ளன. y, en உடன் -er வினைகளின் tu கட்டளை மீண்டும் s பெறுகிறது: Vas-y !',
    mistakes: [
      { wrong: 'Va-y !', right: 'Vas-y !', why: 'y-க்கு முன் s திரும்ப வருகிறது.' },
      { wrong: 'Donne-moi-le.', right: 'Donne-le-moi.', why: 'நேர்மறைக் கட்டளை: COD முதலில்.' },
      { wrong: 'Veuillez de patienter.', right: 'Veuillez patienter.', why: 'veuillez + நேரடியாக அடிப்படை வினை.' }
    ],
    tip: 'எழுத்து அறிவிப்புகளில் "Merci de ne pas…" (… செய்ய வேண்டாம்) மிகவும் மரியாதையான தடை.'
  },
  objectives: [
    'y, en உடன் -er வினைகளின் tu கட்டளையில் s சேர்த்தல் (Vas-y, Manges-en, Penses-y).',
    'இரண்டு பிரதிப்பெயர்கள் (pronom) கொண்ட நேர்மறை, எதிர்மறைக் (négation) கட்டளைகளை அமைத்தல் (Donne-le-moi / Ne me le donne pas).',
    'மென்மையான, முறைசார் கட்டளைகளைப் பயன்படுத்துதல் (Tu pourrais… ? Veuillez… Merci de…).'
  ],
  details: [
    {
      title: 'y, en உடன் திரும்பும் s',
      ta: 'A2 நிலையில் கட்டளையுடன் பிரதிப்பெயர்களைக் (pronom) கற்றோம் (பாடம் A2-37). -er வினைகளின் "நீ" கட்டளை வடிவம் பொதுவாக s இல்லாமல் எழுதப்படுகிறது: "Mange !", "Va !". ஆனால் y அல்லது en பின்னால் வந்தால், ஒலியை எளிதாக்க s திரும்ப வருகிறது: "Vas-y !" (போ! / தொடங்கு!), "Manges-en !" (அதில் கொஞ்சம் சாப்பிடு!), "Penses-y !" (அதைப் பற்றி யோசி!). இந்த s இணைப்பு ஒலியாக z போல உச்சரிக்கப்படுகிறது.'
    },
    {
      title: 'இரண்டு பிரதிப்பெயர்கள் (pronom)',
      ta: 'இரண்டு பிரதிப்பெயர்களுடன் (பாடம் B1-12), நேர்மறைக் கட்டளையில் வரிசை: வினை, நேரடிப் பொருள் (COD), மறைமுகப் பொருள் (COI), அனைத்தும் இணைப்புக்கோடுகளுடன்: "Donne-le-moi", "Envoie-les-leur". எதிர்மறைக் (négation) கட்டளையில் வழக்கமான வரிசை திரும்புகிறது, வினைக்கு முன்: "Ne me le donne pas", "Ne le leur dis pas". y, en இருந்தால் அவை எப்போதும் இறுதியில்: "Donne-m’en" (எனக்குக் கொஞ்சம் கொடு). இந்த வரிசைகளைச் சத்தமாகப் பலமுறை சொல்லிப் பழகுவதே சிறந்த வழி.'
    },
    {
      title: 'மென்மையான, முறைசார் கட்டளைகள்',
      ta: 'நேரடிக் கட்டளை சில நேரம் கடுமையாக ஒலிக்கிறது. மென்மையாக்க மூன்று வழிகள்: நிபந்தனை வடிவக் கேள்வி "Tu pourrais fermer la porte ?" (பாடம் B1-6); முறைசார் "Veuillez" + அடிப்படை வினை, தொலைபேசி, கடிதம், அலுவலகத்தில்: "Veuillez patienter" (தயவுசெய்து காத்திருங்கள்); எழுத்து அறிவிப்புகளில் "Merci de" + அடிப்படை வினை: "Merci de ne pas fumer". இவற்றைப் புரிந்துகொள்வது நிர்வாக அலுவலகங்களிலும் பொது இடங்களிலும் மிகவும் தேவை.'
    }
  ],
  rules: [
    { fr: 'Va ! → Vas-y ! · Mange ! → Manges-en ! · Pense ! → Penses-y !', ta: 'y, en உடன் s' },
    { fr: 'Donne-le-moi · Envoie-les-leur · Donne-m’en · Ne me le donne pas', ta: 'இரண்டு பிரதிப்பெயர்கள் (pronom)' },
    { fr: 'Tu pourrais / Vous pourriez + infinitif ?', ta: 'மென்மையான கேள்வி' },
    { fr: 'Veuillez + infinitif · Merci de (ne pas) + infinitif', ta: 'முறைசார், அறிவிப்பு' }
  ],
  formation: [
    { pattern: 'verbe-le/la/les-moi/lui/leur (affirmatif)', ta: 'Ces documents ? Envoie-les-leur demain.' },
    { pattern: 'Veuillez + infinitif + complément', ta: 'Veuillez remplir ce formulaire.' }
  ],
  examples: [
    { fr: 'Vas-y, tu peux le faire !', ta: 'தொடங்கு, உன்னால் முடியும்!' },
    { fr: 'Il reste du gâteau, manges-en !', ta: 'கேக் இருக்கிறது, கொஞ்சம் சாப்பிடு!' },
    { fr: 'Prends-en deux.', ta: 'இரண்டு எடுத்துக்கொள்.' },
    { fr: 'Ton passeport ? Donne-le-moi.', ta: 'உன் கடவுச்சீட்டா? அதை என்னிடம் கொடு.' },
    { fr: 'Ne le leur dis pas, c’est un secret.', ta: 'அதை அவர்களிடம் சொல்லாதே, இது ரகசியம்.' },
    { fr: 'Tu pourrais baisser le son, s’il te plaît ?', ta: 'சத்தத்தைக் குறைக்க முடியுமா, தயவுசெய்து?' },
    { fr: 'Veuillez patienter, un conseiller va vous répondre.', ta: 'தயவுசெய்து காத்திருங்கள், ஓர் ஆலோசகர் பதிலளிப்பார்.' },
    { fr: 'Merci de ne pas fumer.', ta: 'தயவுசெய்து புகைக்க வேண்டாம்.' }
  ],
  comparison: {
    ta: 'கடுமையானது → மென்மையானது.',
    items: [
      { fr: 'Ferme la porte !', ta: 'நேரடிக் கட்டளை' },
      { fr: 'Tu pourrais fermer la porte ?', ta: 'மென்மையான கேள்வி' },
      { fr: 'Veuillez fermer la porte. / Merci de fermer la porte.', ta: 'முறைசார் / அறிவிப்பு' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '___ -y, je t’attends ! (aller)', options: ['Vas', 'Va', 'Allez-vous'], answer: 0, explanation: 'y-க்கு முன் s → Vas-y.' },
      { type: 'choice', prompt: 'Ton livre ? Donne-___ .', options: ['le-moi', 'moi-le', 'me-le'], answer: 0, explanation: 'COD முதலில் → le-moi.' },
      { type: 'choice', prompt: '___ patienter. (முறைசார்)', options: ['Veuillez', 'Voulez', 'Vouliez'], answer: 0, explanation: 'முறைசார் → Veuillez.' },
      { type: 'choice', prompt: 'Merci ___ ne pas fumer.', options: ['de', 'à', '—'], answer: 0, explanation: 'Merci de + அடிப்படை வினை.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Il y a des fruits, ___ -en ! (manger, tu)', answer: 'manges', explanation: 'en-க்கு முன் s → manges.' },
      { type: 'fill', prompt: 'Ces photos ? Envoie-les-___ . (அவர்களுக்கு)', answer: 'leur', explanation: 'COI பன்மை → leur.' },
      { type: 'fill', prompt: 'Ne me ___ dis pas ! (அதை)', answer: 'le', explanation: 'எதிர்மறை (négation) → me le.' },
      { type: 'fill', prompt: 'Tu ___ m’aider ? (pouvoir, conditionnel)', answer: 'pourrais', explanation: 'மென்மை → tu pourrais.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Va-y, commence !', answer: 'Vas-y, commence !', explanation: 'y-க்கு முன் s.' },
      { type: 'fix', prompt: 'Ne donne-le-moi pas.', answer: 'Ne me le donne pas.', explanation: 'எதிர்மறை (négation) → வழக்கமான வரிசை.' },
      { type: 'translate', prompt: 'உன் கடவுச்சீட்டா? அதை என்னிடம் கொடு.', answer: 'Ton passeport ? Donne-le-moi.', explanation: 'சரியான வடிவம்: Donne-le-moi.' },
      { type: 'translate', prompt: 'தயவுசெய்து காத்திருங்கள்.', answer: 'Veuillez patienter.', accept: ['Merci de patienter.'], explanation: 'முறைசார் → Veuillez.' }
    ]
  },
  summary: [
    'Vas-y, Manges-en, Penses-y — y, en-க்கு முன் s.',
    'Donne-le-moi, Envoie-les-leur, Donne-m’en ; Ne me le donne pas.',
    'Tu pourrais… ? · Veuillez + அடிப்படை வினை · Merci de (ne pas) + அடிப்படை வினை.'
  ],
  conversationTips: [
    { fr: 'Vas-y, je t’écoute.', ta: 'சொல், கேட்கிறேன்.' },
    { fr: 'Veuillez m’excuser.', ta: 'தயவுசெய்து மன்னியுங்கள் (முறைசார்).' },
    { fr: 'Dis-le-moi franchement.', ta: 'அதை என்னிடம் வெளிப்படையாகச் சொல்.' }
  ]
};

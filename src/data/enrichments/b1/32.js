// Leçon B1-32 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "ஒருவேளை மழை பெய்தால்", "நீ வந்தால் மட்டும்", "அவசரம் ஏற்பட்டால்" என்று பல நிபந்தனைகள் "-ஆல்" கொண்டே சொல்லப்படுகின்றன. பிரெஞ்சில் si தவிர ஒவ்வொரு அமைப்புக்கும் தனி வினை வடிவம்: au cas où + conditionnel, à condition que + subjonctif, en cas de + பெயர்ச்சொல். இதுவே இந்தப் பாடத்தின் முக்கியச் சவால்.',
    mistakes: [
      { wrong: 'au cas où il pleut', right: 'au cas où il pleuvrait', why: 'au cas où → conditionnel.' },
      { wrong: 'à condition que tu viens', right: 'à condition que tu viennes', why: 'à condition que → subjonctif.' },
      { wrong: 'En cas de il y a un incendie…', right: 'En cas d’incendie…', why: 'en cas de + பெயர்ச்சொல் மட்டும்.' }
    ],
    tip: 'பொது இட அறிவிப்புகள்: "En cas d’urgence, appelez le 15", "En cas de panne, …" — இவை நாள்தோறும் கண்ணில் படுகின்றன.'
  },
  objectives: [
    'au cas où + conditionnel கொண்டு ஒரு சாத்தியத்துக்குத் தயாராவதைச் சொல்லுதல்.',
    'à condition que / pourvu que + subjonctif, à condition de + infinitif கொண்டு நிபந்தனை விதித்தல்.',
    'en cas de + பெயர்ச்சொல், supposons que / imaginons que கொண்டு கருதுகோளை முன்வைத்தல்.'
  ],
  details: [
    {
      title: 'au cas où: ஒருவேளை',
      ta: 'ஒரு சாத்தியத்துக்கு முன்கூட்டியே தயாராவதைச் சொல்ல "au cas où" (ஒருவேளை … என்றால்), அதன் பின் நிபந்தனை வடிவம் (பாடம் B1-6): "Prends un parapluie au cas où il pleuvrait" (ஒருவேளை மழை பெய்தால் குடை எடுத்துக்கொள்). si-க்கு நேர்மாறாக, இதற்குப் பின் conditionnel வருகிறது; இந்த வேறுபாட்டைக் கவனியுங்கள். பேச்சில் தனியாகவும் வரலாம்: "Je prends mon téléphone, au cas où" (ஏதாவது நடந்தால் என்று கைப்பேசி எடுக்கிறேன்).'
    },
    {
      title: 'நிபந்தனை விதித்தல்',
      ta: 'ஒரு செயல் ஒரு நிபந்தனையின் பேரில் மட்டுமே நடக்கும் என்று சொல்ல "à condition que" (… என்ற நிபந்தனையில்), அதன் பின் subjonctif (பாடம் B1-36). இரண்டு செயல்களையும் செய்பவர் ஒருவரே என்றால், "à condition de" + அடிப்படை வினை போதும்; subjonctif தேவையில்லை. "pourvu que" அதே பொருள் தருகிறது. ஆனால் வாக்கியத் தொடக்கத்தில் தனியாக வந்தால், அது ஒரு வேண்டுதலாக மாறுகிறது: "… ஆகட்டும்!". தமிழின் "-ஆல் மட்டும்" என்ற அமைப்புக்கு இது நெருக்கமானது. எடுத்துக்காட்டுகள் உதாரணப் பகுதியில் உள்ளன.'
    },
    {
      title: 'en cas de, supposons que',
      ta: 'மூன்றாவது அமைப்பு "en cas de" + பெயர்ச்சொல் (… ஏற்பட்டால்). இது பொது அறிவிப்புகள், விதிமுறைகள், பாதுகாப்பு வழிகாட்டுதல்களில் மிகவும் அதிகம்: தீ, அவசரம், பழுது போன்ற சூழல்களில். இதற்குப் பின் ஒருபோதும் வினை வராது; பெயர்ச்சொல் மட்டுமே. ஒரு கற்பனை நிலையை விவாதத்துக்காக முன்வைக்க "Supposons que" அல்லது "Imaginons que" + subjonctif (… என்று வைத்துக்கொள்வோம்). இவை வாய்மொழித் தேர்வில் ஒரு கருதுகோளை வளர்த்து, அதன் விளைவுகளைப் பற்றிப் பேச மிகவும் பயனுள்ளவை.'
    }
  ],
  rules: [
    { fr: 'au cas où + conditionnel', ta: 'ஒருவேளை' },
    { fr: 'à condition que / pourvu que + subjonctif · à condition de + infinitif (même sujet)', ta: 'நிபந்தனை' },
    { fr: 'en cas de + nom (sans article souvent)', ta: 'அறிவிப்பு நடை' },
    { fr: 'supposons que / imaginons que + subjonctif · Pourvu que… ! (souhait)', ta: 'கருதுகோள், வேண்டுதல்' }
  ],
  formation: [
    { pattern: 'action + au cas où + sujet + conditionnel', ta: 'Note mon numéro au cas où tu aurais besoin d’aide.' },
    { pattern: 'action + à condition que + sujet + subjonctif', ta: 'Je te prête ma voiture à condition que tu fasses le plein.' }
  ],
  examples: [
    { fr: 'Prends un parapluie au cas où il pleuvrait.', ta: 'ஒருவேளை மழை பெய்தால் குடை எடுத்துக்கொள்.' },
    { fr: 'Je prends mon chargeur, au cas où.', ta: 'ஏதாவது தேவைப்பட்டால் என்று சார்ஜரை எடுக்கிறேன்.' },
    { fr: 'En cas d’incendie, sortez calmement.', ta: 'தீ விபத்து ஏற்பட்டால் அமைதியாக வெளியேறுங்கள்.' },
    { fr: 'En cas d’urgence, appelez le 15.', ta: 'அவசரம் ஏற்பட்டால் 15-ஐ அழையுங்கள்.' },
    { fr: 'Je t’aide à condition que tu m’écoutes.', ta: 'நீ நான் சொல்வதைக் கேட்டால் மட்டுமே உதவுகிறேன்.' },
    { fr: 'Tu peux sortir à condition de rentrer avant minuit.', ta: 'நள்ளிரவுக்கு முன் திரும்பினால் வெளியே போகலாம்.' },
    { fr: 'Pourvu qu’il fasse beau demain !', ta: 'நாளை வானிலை நன்றாக இருக்கட்டும்!' },
    { fr: 'Supposons que tu gagnes : que ferais-tu ?', ta: 'நீ வென்றுவிட்டாய் என்று வைத்துக்கொள்வோம்: என்ன செய்வாய்?' }
  ],
  comparison: {
    ta: 'ஒவ்வொரு இணைப்புக்கும் அதன் வடிவம்.',
    items: [
      { fr: 's’il pleut', ta: 'si + நிகழ்காலம்' },
      { fr: 'au cas où il pleuvrait', ta: 'au cas où + conditionnel' },
      { fr: 'à condition qu’il ne pleuve pas', ta: 'à condition que + subjonctif' },
      { fr: 'en cas de pluie', ta: 'en cas de + பெயர்ச்சொல்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Prends ta veste au cas où il ___ froid.', options: ['ferait', 'fait', 'fasse'], answer: 0, explanation: 'சரியான வடிவம்: au cas où → conditionnel.' },
      { type: 'choice', prompt: 'Je viens à condition que tu ___ là.', options: ['sois', 'es', 'serais'], answer: 0, explanation: 'சரியான வடிவம்: à condition que → subjonctif.' },
      { type: 'choice', prompt: 'En cas ___ urgence, appelez le 15.', options: ['d’', 'que', 'où'], answer: 0, explanation: 'en cas de + பெயர்ச்சொல்.' },
      { type: 'choice', prompt: '___ qu’il fasse beau ! (வேண்டுதல்)', options: ['Pourvu', 'Au cas', 'En cas'], answer: 0, explanation: 'வேண்டுதல் → Pourvu que.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Tu peux sortir à condition ___ rentrer tôt.', answer: 'de', explanation: 'ஒரே எழுவாய் (sujet) → à condition de.' },
      { type: 'fill', prompt: 'Note mon numéro au cas où tu ___ besoin d’aide. (avoir)', answer: 'aurais', explanation: 'சரியான வடிவம்: au cas où → conditionnel.' },
      { type: 'fill', prompt: 'Supposons que tu ___ au loto. (gagner)', answer: 'gagnes', explanation: 'சரியான வடிவம்: supposons que → subjonctif.' },
      { type: 'fill', prompt: 'Je te prête ma voiture à condition que tu ___ attention. (faire)', answer: 'fasses', explanation: 'சரியான வடிவம்: à condition que → subjonctif.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Prends un parapluie au cas où il pleut.', answer: 'Prends un parapluie au cas où il pleuvrait.', explanation: 'சரியான வடிவம்: au cas où → conditionnel.' },
      { type: 'fix', prompt: 'En cas de il y a une panne, appelez ce numéro.', answer: 'En cas de panne, appelez ce numéro.', explanation: 'en cas de + பெயர்ச்சொல் மட்டும்.' },
      { type: 'translate', prompt: 'தீ விபத்து ஏற்பட்டால் அமைதியாக வெளியேறுங்கள்.', answer: 'En cas d’incendie, sortez calmement.', accept: ["En cas d'incendie, sortez calmement."], explanation: 'en cas de + பெயர்ச்சொல்.' },
      { type: 'translate', prompt: 'நாளை வானிலை நன்றாக இருக்கட்டும்!', answer: 'Pourvu qu’il fasse beau demain !', accept: ["Pourvu qu'il fasse beau demain !"], explanation: 'சரியான வடிவம்: Pourvu que + subjonctif.' }
    ]
  },
  summary: [
    'au cas où + conditionnel (ஒருவேளை).',
    'à condition que / pourvu que + subjonctif ; à condition de + அடிப்படை வினை.',
    'en cas de + பெயர்ச்சொல் ; supposons / imaginons que + subjonctif ; Pourvu que… !'
  ],
  conversationTips: [
    { fr: 'Je te donne mon numéro, au cas où.', ta: 'ஏதாவது தேவைப்பட்டால் என்று என் எண்ணைத் தருகிறேன்.' },
    { fr: 'D’accord, à condition que ce soit rapide.', ta: 'சரி, விரைவாக முடிந்தால் மட்டும்.' },
    { fr: 'Pourvu que ça marche !', ta: 'இது வேலை செய்யட்டும்!' }
  ]
};

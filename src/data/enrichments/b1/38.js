// Leçon B1-38 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "இப்போதுதான் சாப்பிட்டேன்" என்று "இப்போதுதான்" + கடந்த காலம் போதும். பிரெஞ்சில் இதற்குத் தனி அமைப்பு: venir (நிகழ்காலம்) + de + அடிப்படை வினை: Je viens de manger. "venir" இங்கே "வருதல்" என்ற பொருளை இழக்கிறது. இது futur proche-இன் (aller + அடிப்படை வினை) கண்ணாடி வடிவம்.',
    mistakes: [
      { wrong: 'Je viens de mangé.', right: 'Je viens de manger.', why: 'de-க்குப் பின் அடிப்படை வினை.' },
      { wrong: 'Il vient de arriver.', right: 'Il vient d’arriver.', why: 'உயிரெழுத்துக்கு முன் d’.' },
      { wrong: 'Je suis venu de finir.', right: 'Je viens de finir.', why: 'venir நிகழ்காலத்தில் (அல்லது imparfait), passé composé இல்லை.' }
    ],
    tip: 'கடந்த காலக் கதையில்: "Je venais de sortir quand il a appelé" (அவன் அழைத்தபோது நான் அப்போதுதான் வெளியே வந்திருந்தேன்).'
  },
  objectives: [
    'venir (நிகழ்காலம்) + de + அடிப்படை வினை கொண்டு அண்மையில் முடிந்த செயலைச் சொல்லுதல்.',
    'venir-இன் வடிவங்களையும் de / d’ மாற்றத்தையும் பிரதிப்பெயர் (pronom) இடத்தையும் சரியாகப் பயன்படுத்துதல்.',
    'venir (imparfait) + de கொண்டு கடந்த காலக் கதையில் அண்மைச் செயலைச் சொல்லுதல்.'
  ],
  details: [
    {
      title: 'அமைப்பு',
      ta: 'அண்மைக் கடந்த காலம் (passé récent) ஒரு செயல் சற்று முன்புதான் முடிந்தது என்று சொல்கிறது. அமைப்பு: "venir" நிகழ்காலத்தில், அதன் பின் "de", பிறகு அடிப்படை வினை: "Je viens de manger" (இப்போதுதான் சாப்பிட்டேன்). இங்கே venir "வருதல்" என்ற பொருளை இழந்து, ஒரு துணை வினையாகச் (auxiliaire) செயல்படுகிறது. இது futur proche-இன் (aller + அடிப்படை வினை, பாடம் A1-49) கண்ணாடி: "Je vais manger" (சாப்பிடப் போகிறேன்) ↔ "Je viens de manger".'
    },
    {
      title: 'வடிவங்களும் பிரதிப்பெயர்களும் (pronom)',
      ta: 'venir ஒழுங்கற்ற வினை; அதன் நிகழ்கால வடிவங்கள் விதிகள் பகுதியில் உள்ளன. "de" உயிரெழுத்துக்கு முன் "d’" ஆகிறது: "Il vient d’arriver". பிரதிப்பெயர் (pronom) அடிப்படை வினைக்கு முன் வருகிறது, venir-க்கு முன் அல்ல: "Je viens de l’appeler" (இப்போதுதான் அவனை அழைத்தேன்). எதிர்மறை (négation) அரிது, ஆனால் சாத்தியம்: "Je ne viens pas de manger, j’ai mangé il y a deux heures". அன்றாடச் செய்திகளிலும் இது அடிக்கடி வருகிறது: "Le gouvernement vient d’annoncer…".'
    },
    {
      title: 'கடந்த காலக் கதையில்',
      ta: 'ஒரு கடந்த காலக் கதையில், ஒரு நிகழ்வுக்குச் சற்று முன்பு முடிந்த செயலைச் சொல்ல, venir கடந்தகாலத் தொடர் வடிவத்தில் (imparfait): "Je venais de sortir quand il a appelé" (அவன் அழைத்தபோது நான் அப்போதுதான் வெளியே வந்திருந்தேன்). இது plus-que-parfait-க்கு (பாடம் B1-7) நெருக்கமான பொருள் தருகிறது, ஆனால் "சற்று முன்புதான்" என்ற அண்மையை வலியுறுத்துகிறது. இந்த அமைப்பு கதை சொல்லலுக்கு நுணுக்கம் சேர்க்கிறது.'
    }
  ],
  rules: [
    { fr: 'venir (présent) + de / d’ + infinitif', ta: 'அமைப்பு' },
    { fr: 'je viens · tu viens · il vient · nous venons · vous venez · ils viennent', ta: 'venir வடிவங்கள்' },
    { fr: 'Je viens de l’appeler. (pronom avant l’infinitif)', ta: 'பிரதிப்பெயர் (pronom) இடம்' },
    { fr: 'venir (imparfait) + de + infinitif : je venais de sortir', ta: 'கடந்த காலக் கதை' }
  ],
  formation: [
    { pattern: 'sujet + venir (présent) + de + infinitif', ta: 'Nous venons de déménager.' },
    { pattern: 'sujet + venir (imparfait) + de + infinitif + quand + passé composé', ta: 'Elle venait de se coucher quand le téléphone a sonné.' }
  ],
  examples: [
    { fr: 'Il vient d’arriver.', ta: 'அவன் இப்போதுதான் வந்தான்.' },
    { fr: 'Je viens de l’appeler.', ta: 'நான் இப்போதுதான் அவனை அழைத்தேன்.' },
    { fr: 'Elle vient de finir ses études.', ta: 'அவள் இப்போதுதான் படிப்பை முடித்தாள்.' },
    { fr: 'Le bus vient de partir.', ta: 'பேருந்து இப்போதுதான் கிளம்பியது.' },
    { fr: 'Nous venons de déménager.', ta: 'நாங்கள் இப்போதுதான் வீடு மாறினோம்.' },
    { fr: 'Le gouvernement vient d’annoncer de nouvelles mesures.', ta: 'அரசு இப்போதுதான் புதிய நடவடிக்கைகளை அறிவித்தது.' },
    { fr: 'Je venais de sortir quand il a appelé.', ta: 'அவன் அழைத்தபோது நான் அப்போதுதான் வெளியே வந்திருந்தேன்.' },
    { fr: 'Ils venaient de se marier.', ta: 'அவர்கள் அப்போதுதான் திருமணம் செய்திருந்தார்கள்.' }
  ],
  comparison: {
    ta: 'அண்மைக் கடந்த காலம் ↔ அண்மை எதிர்காலம்.',
    items: [
      { fr: 'Je viens de manger.', ta: 'இப்போதுதான் சாப்பிட்டேன்' },
      { fr: 'Je mange.', ta: 'சாப்பிடுகிறேன்' },
      { fr: 'Je vais manger.', ta: 'சாப்பிடப் போகிறேன்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Le train ___ partir. (இப்போதுதான்)', options: ['vient de', 'va', 'est venu de'], answer: 0, explanation: 'சரியான வடிவம்: passé récent → vient de.' },
      { type: 'choice', prompt: 'Il vient ___ arriver.', options: ['d’', 'de', 'à'], answer: 0, explanation: 'உயிரெழுத்துக்கு முன் d’.' },
      { type: 'choice', prompt: 'Nous ___ de finir.', options: ['venons', 'venez', 'viennent'], answer: 0, explanation: 'சரியான வடிவம்: nous → venons.' },
      { type: 'choice', prompt: 'Je viens de ___ . (manger)', options: ['manger', 'mangé', 'mange'], answer: 0, explanation: 'de + அடிப்படை வினை.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Ils ___ de se marier. (venir, présent)', answer: 'viennent', explanation: 'சரியான வடிவம்: ils → viennent.' },
      { type: 'fill', prompt: 'Je viens de ___ appeler. (அவளை)', answer: 'l’', accept: ["l'", 'la'], explanation: 'பிரதிப்பெயர் (pronom) அடிப்படை வினைக்கு முன்.' },
      { type: 'fill', prompt: 'Je ___ de sortir quand il a appelé. (venir, imparfait)', answer: 'venais', explanation: 'கடந்த காலக் கதை → venais.' },
      { type: 'fill', prompt: 'Vous ___ d’arriver ? (venir)', answer: 'venez', explanation: 'சரியான வடிவம்: vous → venez.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je suis venu de finir mon travail.', answer: 'Je viens de finir mon travail.', explanation: 'venir நிகழ்காலத்தில்.' },
      { type: 'fix', prompt: 'Elle vient de partie.', answer: 'Elle vient de partir.', explanation: 'de + அடிப்படை வினை.' },
      { type: 'translate', prompt: 'பேருந்து இப்போதுதான் கிளம்பியது.', answer: 'Le bus vient de partir.', explanation: 'venir de + அடிப்படை வினை.' },
      { type: 'translate', prompt: 'அவன் அழைத்தபோது நான் அப்போதுதான் வெளியே வந்திருந்தேன்.', answer: 'Je venais de sortir quand il a appelé.', explanation: 'சரியான வடிவம்: venais de + passé composé.' }
    ]
  },
  summary: [
    'venir (நிகழ்காலம்) + de / d’ + அடிப்படை வினை = இப்போதுதான் முடிந்தது.',
    'பிரதிப்பெயர் (pronom) அடிப்படை வினைக்கு முன்: Je viens de l’appeler.',
    'கடந்த காலம்: je venais de… quand… ; எதிர்: je vais + அடிப்படை வினை.'
  ],
  conversationTips: [
    { fr: 'Je viens de rentrer, je suis fatigué.', ta: 'இப்போதுதான் வீடு திரும்பினேன், களைப்பாக இருக்கிறது.' },
    { fr: 'Tu viens d’arriver ?', ta: 'இப்போதுதான் வந்தாயா?' },
    { fr: 'Je viens de l’apprendre !', ta: 'இப்போதுதான் தெரிந்துகொண்டேன்!' }
  ]
};

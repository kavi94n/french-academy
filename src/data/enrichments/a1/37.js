// Leçon A1-37 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "போக வேண்டும்", "போக முடியும்", "போக விரும்புகிறேன்" என்று துணை வினைகள் (verbe modal) முக்கிய வினைக்குப் பின் வருகின்றன. பிரெஞ்சில் vouloir, pouvoir, devoir முதலில் இணைக்கப்பட்டு, முக்கிய வினை அடிப்படை வடிவத்தில் (infinitif) பின்னால் வருகிறது: Je dois partir.',
    mistakes: [
      { wrong: 'Je peux viens.', right: 'Je peux venir.', why: 'இரண்டாவது வினை அடிப்படை வடிவத்தில்.' },
      { wrong: 'Je veux un café. (கடையில்)', right: 'Je voudrais un café.', why: 'கடையில் மரியாதைக்கு je voudrais.' },
      { wrong: 'Ils peutent venir.', right: 'Ils peuvent venir.', why: 'pouvoir: ils peuvent.' }
    ],
    tip: 'je voudrais, pouvez-vous ஆகிய இரண்டு வடிவங்களும் மரியாதையாகக் கேட்பதற்கு மிக முக்கியம்; இவற்றை முதலில் கற்றுக்கொள்ளுங்கள்.'
  },
  objectives: [
    'vouloir (விரும்பு), pouvoir (முடியும்), devoir (வேண்டும்) ஆகியவற்றை நிகழ்காலத்தில் இணைத்தல்.',
    'இவற்றுக்குப் பின் வினையை அடிப்படை வடிவத்தில் பயன்படுத்துதல்.',
    'je voudrais, pouvez-vous கொண்டு மரியாதையாகக் கேட்டல்.'
  ],
  details: [
    {
      title: 'மூன்று துணை வினைகள் (auxiliaire)',
      ta: 'இந்த மூன்று வினைகளும் ஒழுங்கற்றவை; விருப்பம், இயலுமை, கடமை ஆகியவற்றைக் காட்டுகின்றன. vouloir = விரும்புதல், pouvoir = முடிதல் அல்லது அனுமதி பெறுதல், devoir = கட்டாயம் செய்ய வேண்டியிருத்தல். மூன்றிலும் ஒருமை வடிவங்கள் (நான், நீ, அவன்) ஒலியில் ஒன்றுபோல இருக்கின்றன; பன்மையில் வேர் மாறுகிறது. முழு அட்டவணை விதிகள் பகுதியில் உள்ளது.'
    },
    {
      title: 'பின்னால் அடிப்படை வடிவம்',
      ta: 'துணை வினைக்குப் (verbe modal) பின் வரும் வினை எப்போதும் அடிப்படை வடிவத்தில் (infinitif) இருக்கிறது; அதை இணைக்க வேண்டியதில்லை: "Je veux dormir", "Tu peux venir", "Nous devons partir". எதிர்மறையில் (négation) ne … pas துணை வினையைச் சுற்றி வருகிறது: "Je ne peux pas venir" (என்னால் வர முடியாது). vouloir-க்குப் பின் பெயர்ச்சொல்லும் வரலாம்: "Je veux un thé".'
    },
    {
      title: 'மரியாதையாகக் கேட்டல்',
      ta: 'கடையில், உணவகத்தில், அலுவலகத்தில் "je veux" சொல்வது கடுமையாகத் தோன்றும். அதற்குப் பதிலாக "je voudrais" (எனக்கு வேண்டும், தயவுசெய்து) பயன்படுத்துங்கள்: "Je voudrais un rendez-vous". உதவி கேட்க "Pouvez-vous …?" அல்லது "Vous pouvez …?": "Pouvez-vous répéter, s’il vous plaît ?". அனுமதி கேட்க "Je peux …?": "Je peux entrer ?".'
    }
  ],
  rules: [
    { fr: 'vouloir : veux, veux, veut, voulons, voulez, veulent', ta: 'விரும்புதல்' },
    { fr: 'pouvoir : peux, peux, peut, pouvons, pouvez, peuvent', ta: 'முடிதல், அனுமதி' },
    { fr: 'devoir : dois, dois, doit, devons, devez, doivent', ta: 'கடமை' },
    { fr: 'je voudrais · pouvez-vous… ?', ta: 'மரியாதையாகக் கேட்டல்' }
  ],
  formation: [
    { pattern: 'sujet + vouloir / pouvoir / devoir + infinitif', ta: 'Elle doit travailler.' },
    { pattern: 'sujet + ne + verbe + pas + infinitif', ta: 'Je ne peux pas venir.' }
  ],
  examples: [
    { fr: 'Je veux apprendre le français.', ta: 'நான் பிரெஞ்சு கற்க விரும்புகிறேன்.' },
    { fr: 'Tu peux m’aider ?', ta: 'எனக்கு உதவ முடியுமா?' },
    { fr: 'Je dois aller à la mairie.', ta: 'நான் நகராட்சி அலுவலகத்துக்குப் போக வேண்டும்.' },
    { fr: 'Nous ne pouvons pas venir samedi.', ta: 'சனிக்கிழமை எங்களால் வர முடியாது.' },
    { fr: 'Les enfants veulent jouer dehors.', ta: 'குழந்தைகள் வெளியே விளையாட விரும்புகிறார்கள்.' },
    { fr: 'Vous devez remplir ce formulaire.', ta: 'நீங்கள் இந்தப் படிவத்தை நிரப்ப வேண்டும்.' },
    { fr: 'Je voudrais un rendez-vous, s’il vous plaît.', ta: 'எனக்கு ஒரு சந்திப்பு நேரம் வேண்டும், தயவுசெய்து.' },
    { fr: 'Pouvez-vous parler plus lentement ?', ta: 'இன்னும் மெதுவாகப் பேச முடியுமா?' }
  ],
  comparison: {
    ta: 'தமிழில் துணை வினை (auxiliaire) பின்னால்; பிரெஞ்சில் முன்னால்.',
    items: [
      { fr: 'Je dois partir.', ta: 'நான் கிளம்ப வேண்டும்' },
      { fr: 'Je peux partir ?', ta: 'நான் கிளம்பலாமா?' },
      { fr: 'Je veux partir.', ta: 'நான் கிளம்ப விரும்புகிறேன்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je ___ venir demain.', options: ['peux', 'peut', 'pouvons'], answer: 0, explanation: 'pouvoir; நான் → je peux.' },
      { type: 'choice', prompt: 'Ils ___ partir.', options: ['doivent', 'devent', 'doit'], answer: 0, explanation: 'devoir; அவர்கள் → ils doivent.' },
      { type: 'choice', prompt: 'Tu veux ___ ?', options: ['manges', 'manger', 'mange'], answer: 1, explanation: 'துணை வினைக்குப் (auxiliaire) பின் அடிப்படை வடிவம்.' },
      { type: 'choice', prompt: 'Au café, poliment : « Je ___ un thé. »', options: ['veux', 'voudrais', 'dois'], answer: 1, explanation: 'மரியாதைக்கு je voudrais.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Nous ___ travailler. (devoir)', answer: 'devons', explanation: 'devoir; நாங்கள் → nous devons.' },
      { type: 'fill', prompt: 'Elles ___ rester. (vouloir)', answer: 'veulent', explanation: 'vouloir; அவர்கள் (பெண்கள்) → elles veulent.' },
      { type: 'fill', prompt: '___-vous répéter ? (pouvoir)', answer: 'Pouvez', explanation: 'மரியாதையான கேள்வி: Pouvez-vous ?' },
      { type: 'fill', prompt: 'Il ne ___ pas sortir. (pouvoir)', answer: 'peut', explanation: 'pouvoir; அவன் → il peut.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je dois travaille.', answer: 'Je dois travailler.', explanation: 'இரண்டாவது வினை அடிப்படை வடிவத்தில்.' },
      { type: 'fix', prompt: 'Vous voulez venez ?', answer: 'Vous voulez venir ?', explanation: 'venir அடிப்படை வடிவம்.' },
      { type: 'translate', prompt: 'என்னால் வர முடியாது.', answer: 'Je ne peux pas venir.', explanation: 'ne … pas pouvoir-ஐச் சுற்றி.' },
      { type: 'translate', prompt: 'எனக்கு ஒரு காபி வேண்டும், தயவுசெய்து.', answer: 'Je voudrais un café, s’il vous plaît.', explanation: 'மரியாதைக்கு je voudrais.' }
    ]
  },
  summary: [
    'vouloir, pouvoir, devoir: ஒழுங்கற்ற துணை வினைகள் (verbe modal).',
    'அவற்றுக்குப் பின் வினை அடிப்படை வடிவத்தில்.',
    'மரியாதை: je voudrais, pouvez-vous… ?'
  ],
  conversationTips: [
    { fr: 'Est-ce que je peux payer par carte ?', ta: 'அட்டை மூலம் பணம் செலுத்தலாமா என்று கேட்க.' },
    { fr: 'Désolé, je dois y aller.', ta: 'மன்னிக்கவும், நான் கிளம்ப வேண்டும்.' },
    { fr: 'Vous voulez boire quelque chose ?', ta: 'விருந்தினருக்குக் குடிக்க ஏதாவது வழங்க.' }
  ]
};

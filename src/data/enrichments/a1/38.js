// Leçon A1-38 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "குளிக்கிறேன்", "எழுந்திருக்கிறேன்" என்பவை சாதாரண வினைகள். பிரெஞ்சில் தன்மீதே செய்யப்படும் செயல்களுக்குப் பிரதிபலிப்பு வினைகள் உள்ளன; அவற்றுடன் எழுவாய்க்கு (sujet) ஏற்ற me, te, se, nous, vous வருகின்றன: je me lave (நான் என்னைக் கழுவுகிறேன் = குளிக்கிறேன்).',
    mistakes: [
      { wrong: 'Je lave à sept heures.', right: 'Je me lave à sept heures.', why: 'பிரதிபலிப்புச் சொல் me தேவை.' },
      { wrong: 'Nous se levons tôt.', right: 'Nous nous levons tôt.', why: 'nous உடன் nous.' },
      { wrong: 'Je me ne lève pas.', right: 'Je ne me lève pas.', why: 'ne பிரதிபலிப்புச் சொல்லுக்கு முன்.' }
    ],
    tip: 'உங்கள் காலைப் பழக்கங்களை வரிசையாகப் பிரெஞ்சில் சொல்லுங்கள்: je me réveille, je me lève, je me lave, je m’habille.'
  },
  objectives: [
    'பிரதிபலிப்பு வினைகளை நிகழ்காலத்தில் இணைத்தல் (je me lave, tu te lèves…).',
    'அன்றாடப் பழக்கங்களைச் சொல்லுதல் (se réveiller, se lever, s’habiller, se coucher).',
    'எதிர்மறையில் (négation) ne, pas சரியான இடத்தில் வைத்தல்.'
  ],
  details: [
    {
      title: 'பிரதிபலிப்பு வினை என்றால் என்ன?',
      ta: 'செய்பவரும் செயலைப் பெறுபவரும் ஒருவரே என்றால் பிரெஞ்சில் பிரதிபலிப்பு வினை பயன்படுகிறது. அகராதியில் இவை se உடன் காணப்படுகின்றன: se laver (குளித்தல்), se lever (எழுதல்), s’appeler (பெயர் கொண்டிருத்தல்). "Je m’appelle Arun" என்பதை நீங்கள் ஏற்கெனவே அறிவீர்கள்; இதுவும் ஒரு பிரதிபலிப்பு வினைதான்: சொல்லுக்குச் சொல் பொருள்: "நான் என்னை அருண் என்று அழைக்கிறேன்".'
    },
    {
      title: 'பிரதிபலிப்புச் சொல் மாறுகிறது',
      ta: 'se என்ற சொல் எழுவாய்க்கு (sujet) ஏற்ப மாறுகிறது: நான் → me, நீ → te, அவன், அவள் → se, நாங்கள் → nous, நீங்கள் → vous, அவர்கள் → se. உயிரெழுத்துக்கு முன் me, te, se சுருங்குகின்றன: je m’habille, tu t’appelles. வினையின் முடிவு சாதாரண -er வினைகள் போலவே இணைகிறது. சில வினைகளில் உச்சரிப்புக் குறி மாறுகிறது: je me lève.'
    },
    {
      title: 'எதிர்மறையும் (négation) கேள்வியும்',
      ta: 'எதிர்மறையில் (négation) ne பிரதிபலிப்புச் சொல்லுக்கு முன்னும், pas வினைக்குப் பின்னும் வருகிறது; பிரதிபலிப்புச் சொல்லும் வினையும் பிரிவதில்லை: "Je ne me lève pas tôt" (நான் சீக்கிரம் எழுவதில்லை). கேள்வியில் est-ce que பயன்படுத்துவது எளிது: "Est-ce que tu te couches tard ?" (நீ தாமதமாகத் தூங்குகிறாயா?). உடல் உறுப்புடன் le, la, les வருகிறது: "Je me lave les mains".'
    }
  ],
  rules: [
    { fr: 'je me, tu te, il / elle se, nous nous, vous vous, ils / elles se', ta: 'பிரதிபலிப்புச் சொற்கள்' },
    { fr: 'me, te, se → m’, t’, s’ devant voyelle', ta: 'உயிரெழுத்துக்கு முன்' },
    { fr: 'ne + pronom + verbe + pas : Je ne me lève pas.', ta: 'எதிர்மறை (négation)' }
  ],
  formation: [
    { pattern: 'sujet + pronom réfléchi + verbe conjugué', ta: 'Il se rase. அவன் சவரம் செய்கிறான்.' },
    { pattern: 'sujet + pronom réfléchi + verbe + les + partie du corps', ta: 'Je me brosse les dents.' }
  ],
  examples: [
    { fr: 'Je me réveille à six heures.', ta: 'நான் ஆறு மணிக்கு விழிக்கிறேன்.' },
    { fr: 'Je me lève tout de suite.', ta: 'நான் உடனே எழுந்துவிடுகிறேன்.' },
    { fr: 'Tu t’habilles vite le matin.', ta: 'நீ காலையில் வேகமாக உடை அணிகிறாய்.' },
    { fr: 'Il se brosse les dents.', ta: 'அவன் பல் துலக்குகிறான்.' },
    { fr: 'Nous nous couchons à dix heures.', ta: 'நாங்கள் பத்து மணிக்குத் தூங்கச் செல்கிறோம்.' },
    { fr: 'Comment vous appelez-vous ?', ta: 'உங்கள் பெயர் என்ன?' },
    { fr: 'Les enfants se lavent les mains.', ta: 'குழந்தைகள் கைகளைக் கழுவுகிறார்கள்.' },
    { fr: 'Le dimanche, je ne me lève pas tôt.', ta: 'ஞாயிறன்று நான் சீக்கிரம் எழுவதில்லை.' }
  ],
  comparison: {
    ta: 'ஒரே வினை, இரண்டு பயன்பாடு: வேறொருவர் மீது, தன்மீது.',
    items: [
      { fr: 'Je lave la voiture.', ta: 'நான் காரைக் கழுவுகிறேன்' },
      { fr: 'Je me lave.', ta: 'நான் குளிக்கிறேன் (என்னைக் கழுவுகிறேன்)' },
      { fr: 'Je réveille mon fils. / Je me réveille.', ta: 'மகனை எழுப்புகிறேன் / நான் விழிக்கிறேன்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Tu ___ lèves à quelle heure ?', options: ['te', 'se', 'me'], answer: 0, explanation: 'tu உடன் te.' },
      { type: 'choice', prompt: 'Nous ___ couchons tard.', options: ['se', 'nous', 'vous'], answer: 1, explanation: 'nous உடன் nous.' },
      { type: 'choice', prompt: 'Je ___ habille.', options: ['me', 'm’', 'se'], answer: 1, explanation: 'உயிரெழுத்துக்கு முன் m’.' },
      { type: 'choice', prompt: 'Elles ___ lavent les mains.', options: ['se', 's’', 'les'], answer: 0, explanation: 'elles உடன் se.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Il ___ appelle Karthik.', answer: 's’', accept: ["s'"], explanation: 'உயிரெழுத்துக்கு முன் s’.' },
      { type: 'fill', prompt: 'Vous ___ réveillez tôt ?', answer: 'vous', explanation: 'vous உடன் vous.' },
      { type: 'fill', prompt: 'Je me ___ à sept heures. (se lever)', answer: 'lève', explanation: 'se lever: je me lève (உச்சரிப்புக் குறி).' },
      { type: 'fill', prompt: 'Ils se ___ à minuit. (se coucher)', answer: 'couchent', explanation: '-er முடிவு: ils couchent.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je me ne lave pas.', answer: 'Je ne me lave pas.', explanation: 'ne பிரதிபலிப்புச் சொல்லுக்கு முன்.' },
      { type: 'fix', prompt: 'Nous se levons tôt.', answer: 'Nous nous levons tôt.', explanation: 'nous உடன் nous.' },
      { type: 'translate', prompt: 'நான் ஆறு மணிக்கு எழுகிறேன்.', answer: 'Je me lève à six heures.', explanation: 'நான் எழுகிறேன் → je me lève.' },
      { type: 'translate', prompt: 'உங்கள் பெயர் என்ன?', answer: 'Comment vous appelez-vous ?', accept: ['Vous vous appelez comment ?'], explanation: 'நீங்கள் → vous vous appelez.' }
    ]
  },
  summary: [
    'பிரதிபலிப்பு வினை = தன்மீதே செய்யும் செயல்: se laver, se lever.',
    'me, te, se, nous, vous, se ; உயிரெழுத்துக்கு முன் m’, t’, s’.',
    'எதிர்மறை (négation): je ne me lève pas.'
  ],
  conversationTips: [
    { fr: 'Tu te lèves à quelle heure ?', ta: 'ஒருவரின் அன்றாட நேரத்தைக் கேட்க.' },
    { fr: 'Je m’appelle… et vous ?', ta: 'அறிமுகப்படுத்திக்கொள்ள.' },
    { fr: 'Dépêche-toi, on est en retard !', ta: 'சீக்கிரம், தாமதமாகிவிட்டது! (குடும்பத்தில்)' }
  ]
};

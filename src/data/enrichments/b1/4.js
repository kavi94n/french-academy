// Leçon B1-4 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் பெயரடை (adjectif) வாக்கியம் பெயர்ச்சொல்லுக்கு முன் வருகிறது: "பாடும் பெண்", "நான் பிறந்த நாடு". பிரெஞ்சில் அது பெயர்ச்சொல்லுக்குப் பின், ஒரு தொடர்புப் பிரதிப்பெயரால் (pronom) தொடங்குகிறது: la femme qui chante, le pays où je suis né. பிரதிப்பெயரின் தேர்வு அது துணை வாக்கியத்தில் வகிக்கும் பங்கைப் பொறுத்தது.',
    mistakes: [
      { wrong: 'Le livre qui je lis.', right: 'Le livre que je lis.', why: 'செயப்படுபொருள் (complément) → que.' },
      { wrong: 'Le film que je parle.', right: 'Le film dont je parle.', why: 'parler de → dont.' },
      { wrong: 'Le jour que je suis arrivé.', right: 'Le jour où je suis arrivé.', why: 'நேரம் → où.' }
    ],
    tip: 'துணை வாக்கியத்தை முழு வாக்கியமாக எழுதிப் பாருங்கள்: "je parle du film" → de உள்ளது → dont.'
  },
  objectives: [
    'qui (எழுவாய் — sujet), que (செயப்படுபொருள் — complément) ஆகியவற்றை உறுதியாக வேறுபடுத்துதல்.',
    'où கொண்டு இடத்தையும் நேரத்தையும் இணைத்தல் (la ville où…, le jour où…).',
    'dont கொண்டு de எடுக்கும் வினைகளையும் உடைமையையும் (possession) இணைத்தல் (le film dont je parle).'
  ],
  details: [
    {
      title: 'qui அல்லது que?',
      ta: 'A2 நிலையில் இவற்றை அறிமுகப்படுத்தினோம் (பாடம் A2-15). விதி: தொடர்புப் பிரதிப்பெயருக்குப் (pronom) பின் உடனடியாக வினை வந்தால், அது துணை வாக்கியத்தின் எழுவாய் (sujet), எனவே qui: "L’homme qui parle". அதற்குப் பின் ஒரு புதிய எழுவாய் வந்தால், அது செயப்படுபொருள் (complément), எனவே que: "Le livre que je lis". que உயிரெழுத்துக்கு முன் qu’ ஆகிறது; qui ஒருபோதும் சுருங்குவதில்லை. que-க்குப் பின் avoir உடன் participe இணக்கம் (accord) பெறுகிறது (பாடம் A2-27).'
    },
    {
      title: 'où: இடமும் நேரமும்',
      ta: 'où இடத்தை மட்டுமல்ல, நேரத்தையும் குறிக்கிறது. இடம்: "La ville où j’habite" (நான் வசிக்கும் நகரம்). நேரம்: "Le jour où je suis arrivé en France" (நான் பிரான்சுக்கு வந்த நாள்). இரண்டாவது பயன் தமிழ் பேசுபவர்களுக்குப் புதிதாகத் தோன்றும்; பலர் இங்கே que பயன்படுத்துகிறார்கள், அது தவறு. "l’année où", "le moment où", "la période où" ஆகிய தொடர்களை நினைவில் வையுங்கள்.'
    },
    {
      title: 'dont: de-வை மாற்றுதல்',
      ta: 'dont என்பது "de + பெயர்ச்சொல்" என்ற பகுதியை மாற்றுகிறது. de எடுக்கும் வினைகள், தொடர்களுடன்: பேசுதல், தேவைப்படுதல், பயப்படுதல், பெருமைப்படுதல் (முழுப் பட்டியல் விதிகள் பகுதியில்): "Le film dont je parle" (நான் பேசும் படம்), "L’outil dont j’ai besoin". உடைமையையும் (possession) குறிக்கலாம்: "Une amie dont le fils est médecin" (மகன் மருத்துவராக இருக்கும் ஒரு தோழி). சரியான தேர்வுக்கு, துணை வாக்கியத்தை முழு வாக்கியமாக மாற்றிப் பாருங்கள்.'
    }
  ],
  rules: [
    { fr: 'qui = sujet (+ verbe) : la femme qui chante', ta: 'எழுவாய் (sujet)' },
    { fr: 'que / qu’ = COD (+ sujet + verbe) : le livre que je lis', ta: 'செயப்படுபொருள் (complément)' },
    { fr: 'où = lieu ou temps : la ville où j’habite · le jour où il est né', ta: 'இடம், நேரம்' },
    { fr: 'dont = de + nom : parler de, avoir besoin de, avoir peur de, être fier de · possession', ta: 'de மாற்று' }
  ],
  formation: [
    { pattern: 'nom + dont + sujet + verbe (de)', ta: 'C’est le document dont vous avez besoin.' },
    { pattern: 'nom + où + sujet + verbe', ta: 'Je me souviens du jour où nous sommes arrivés.' }
  ],
  examples: [
    { fr: 'La femme qui chante est ma voisine.', ta: 'பாடிக்கொண்டிருக்கும் பெண் என் அண்டை வீட்டுக்காரி.' },
    { fr: 'Le livre que je lis est passionnant.', ta: 'நான் படிக்கும் புத்தகம் மிகவும் சுவாரஸ்யமானது.' },
    { fr: 'Jaffna est la ville où je suis né.', ta: 'யாழ்ப்பாணம் நான் பிறந்த நகரம்.' },
    { fr: 'Je me souviens du jour où je suis arrivé en France.', ta: 'நான் பிரான்சுக்கு வந்த நாள் எனக்கு நினைவிருக்கிறது.' },
    { fr: 'C’est l’ami dont je t’ai parlé.', ta: 'நான் உன்னிடம் சொன்ன நண்பன் இவன்தான்.' },
    { fr: 'Voici le document dont vous avez besoin.', ta: 'உங்களுக்குத் தேவையான ஆவணம் இதோ.' },
    { fr: 'J’ai une amie dont le fils est médecin.', ta: 'மகன் மருத்துவராக இருக்கும் ஒரு தோழி எனக்கு இருக்கிறாள்.' },
    { fr: 'C’est un travail dont je suis fier.', ta: 'இது நான் பெருமைப்படும் ஒரு வேலை.' }
  ],
  comparison: {
    ta: 'ஒரு பெயர்ச்சொல், நான்கு பிரதிப்பெயர்கள் (pronom).',
    items: [
      { fr: 'le film qui commence', ta: 'தொடங்கும் படம் (எழுவாய் — sujet)' },
      { fr: 'le film que je regarde', ta: 'நான் பார்க்கும் படம் (செயப்படுபொருள் — complément)' },
      { fr: 'le film dont je parle', ta: 'நான் பேசும் படம் (parler de)' },
      { fr: 'le soir où j’ai vu le film', ta: 'படம் பார்த்த மாலை (நேரம்)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'L’homme ___ parle est mon oncle.', options: ['qui', 'que', 'dont'], answer: 0, explanation: 'பின்னால் வினை → qui.' },
      { type: 'choice', prompt: 'Le gâteau ___ tu as fait est délicieux.', options: ['qui', 'que', 'où'], answer: 1, explanation: 'பின்னால் எழுவாய் (sujet) tu → que.' },
      { type: 'choice', prompt: 'La ville ___ j’habite est petite.', options: ['que', 'où', 'dont'], answer: 1, explanation: 'இடம் → où.' },
      { type: 'choice', prompt: 'Le film ___ je parle est français.', options: ['que', 'dont', 'qui'], answer: 1, explanation: 'சரியான வடிவம்: parler de → dont.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Le jour ___ je suis arrivé, il pleuvait.', answer: 'où', explanation: 'நேரம் → où.' },
      { type: 'fill', prompt: 'C’est l’outil ___ j’ai besoin.', answer: 'dont', explanation: 'சரியான வடிவம்: avoir besoin de → dont.' },
      { type: 'fill', prompt: 'La robe ___ elle a achetée est rouge.', answer: 'qu’', accept: ["qu'", 'que'], explanation: 'செயப்படுபொருள் (complément), உயிரெழுத்துக்கு முன் qu’.' },
      { type: 'fill', prompt: 'J’ai un voisin ___ la fille est infirmière.', answer: 'dont', explanation: 'உடைமை (possession) → dont.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Le jour que nous sommes partis.', answer: 'Le jour où nous sommes partis.', explanation: 'நேரம் → où.' },
      { type: 'fix', prompt: 'C’est le livre que j’ai besoin.', answer: 'C’est le livre dont j’ai besoin.', accept: ["C'est le livre dont j'ai besoin."], explanation: 'சரியான வடிவம்: avoir besoin de → dont.' },
      { type: 'translate', prompt: 'யாழ்ப்பாணம் நான் பிறந்த நகரம்.', answer: 'Jaffna est la ville où je suis né.', accept: ['Jaffna est la ville où je suis née.'], explanation: 'இடம் → où.' },
      { type: 'translate', prompt: 'நான் உன்னிடம் சொன்ன நண்பன் இவன்தான்.', answer: 'C’est l’ami dont je t’ai parlé.', accept: ["C'est l'ami dont je t'ai parlé."], explanation: 'சரியான வடிவம்: parler de → dont.' }
    ]
  },
  summary: [
    'qui + வினை (எழுவாய் — sujet); que + எழுவாய் + வினை (செயப்படுபொருள் — complément).',
    'où = இடம், நேரம் (le jour où).',
    'dont = de + பெயர்ச்சொல் (parler de, avoir besoin de), உடைமை (possession).'
  ],
  conversationTips: [
    { fr: 'C’est exactement ce dont j’avais besoin !', ta: 'எனக்குத் தேவைப்பட்டது சரியாக இதுதான்!' },
    { fr: 'Tu te souviens du jour où on s’est rencontrés ?', ta: 'நாம் சந்தித்த நாள் உனக்கு நினைவிருக்கிறதா?' },
    { fr: 'C’est quelqu’un que j’apprécie beaucoup.', ta: 'நான் மிகவும் மதிக்கும் ஒருவர்.' }
  ]
};

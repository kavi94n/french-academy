// Leçon A1-44 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "திங்கள்கிழமை அன்று" என்று சொல்வோம்; பிரெஞ்சில் நாளுக்கு முன் சொல் இல்லாமல் "lundi" என்றால் இந்தத் திங்கள், "le lundi" என்றால் ஒவ்வொரு திங்களும். நாட்களும் மாதங்களும் பிரெஞ்சில் சிறிய எழுத்தில் எழுதப்படுகின்றன.',
    mistakes: [
      { wrong: 'Je travaille le lundi prochain.', right: 'Je travaille lundi prochain.', why: 'ஒருமுறை நடப்பதற்கு article இல்லை.' },
      { wrong: 'en Janvier', right: 'en janvier', why: 'மாதம் சிறிய எழுத்தில்.' },
      { wrong: 'le 1 mai', right: 'le 1er mai (le premier mai)', why: 'மாதத்தின் முதல் நாள் → premier.' }
    ],
    tip: 'ஒவ்வொரு காலையும் "Aujourd’hui, on est lundi 23 novembre" என்று தேதியைப் பிரெஞ்சில் சொல்லிப் பழகுங்கள்.'
  },
  objectives: [
    'வாரத்தின் நாட்களையும் ஆண்டின் மாதங்களையும் சொல்லுதல்.',
    'தேதியைக் கேட்டல், சொல்லுதல் (On est le combien ? — Le 15 mars).',
    'lundi (இந்தத் திங்கள்) / le lundi (ஒவ்வொரு திங்களும்) வேறுபாட்டைப் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'நாட்களும் மாதங்களும்',
      ta: 'வாரத்தின் நாட்கள்: lundi (திங்கள்), mardi (செவ்வாய்), mercredi (புதன்), jeudi (வியாழன்), vendredi (வெள்ளி), samedi (சனி), dimanche (ஞாயிறு). பிரான்ஸில் வாரம் திங்கள் அன்று தொடங்குகிறது. மாதங்கள் பன்னிரண்டு: janvier முதல் décembre வரை (பட்டியல் விதிகள் பகுதியில்). நாட்களும் மாதங்களும் ஆண்பால், சிறிய எழுத்தில் எழுதப்படுகின்றன.'
    },
    {
      title: 'தேதி சொல்லுதல்',
      ta: 'தேதி சொல்லும்போது முதலில் le, பிறகு எண், பிறகு மாதம், கடைசியில் ஆண்டு வருகிறது: "le 15 mars 2026". தமிழில் போல வரிசை எண் இல்லை; சாதாரண எண்ணே பயன்படுகிறது. மாதத்தின் முதல் நாளுக்கு மட்டும் "முதல்" என்ற பொருளுடைய premier சொல்லப்படுகிறது. தேதி கேட்கும் கேள்விகளும் பதில்களும் விதிகள், எடுத்துக்காட்டுகள் பகுதிகளில் உள்ளன. ஒரு மாதத்தில் அல்லது ஒரு ஆண்டில் என்று சொல்ல en பயன்படுகிறது.'
    },
    {
      title: 'lundi அல்லது le lundi?',
      ta: 'நாளுக்கு முன் article இல்லாவிட்டால் அது ஒரு குறிப்பிட்ட நாள்: "Je vais chez le médecin lundi" (இந்தத் திங்கள் மருத்துவரிடம் போகிறேன்). article le சேர்த்தால் ஒவ்வொரு வாரமும் நடக்கும் பழக்கம்: "Le lundi, je vais à la piscine" (ஒவ்வொரு திங்களும் நீச்சல் குளத்துக்குப் போவேன்). நேற்று = hier, இன்று = aujourd’hui, நாளை = demain.'
    }
  ],
  rules: [
    { fr: 'lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche', ta: 'வாரத்தின் நாட்கள் — சிறிய எழுத்து' },
    { fr: 'janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre', ta: 'மாதங்கள் — சிறிய எழுத்து' },
    { fr: 'le + nombre + mois : le 15 mars ; le premier (1er) mai', ta: 'தேதி' },
    { fr: 'lundi (ce lundi) · le lundi (chaque lundi) · en mars · en 2026', ta: 'ஒருமுறை / ஒவ்வொரு முறை; மாதம், ஆண்டு' }
  ],
  formation: [
    { pattern: 'On est / Nous sommes + jour + le + date', ta: 'இன்றைய தேதி → On est mardi 3 mars.' },
    { pattern: 'Le + jour, + habitude', ta: 'பழக்கம் → Le samedi, je fais les courses.' },
    { pattern: 'Mon anniversaire, c’est le + date.', ta: 'பிறந்தநாள் → Mon anniversaire, c’est le 12 avril.' }
  ],
  examples: [
    { fr: 'Aujourd’hui, c’est lundi.', ta: 'இன்று திங்கள்கிழமை.' },
    { fr: 'On est le combien ? — Le 23 novembre.', ta: 'இன்று என்ன தேதி? — நவம்பர் 23.' },
    { fr: 'Le dimanche, nous allons au temple.', ta: 'ஒவ்வொரு ஞாயிறும் நாங்கள் கோயிலுக்குப் போவோம்.' },
    { fr: 'J’ai rendez-vous vendredi à dix heures.', ta: 'வெள்ளிக்கிழமை பத்து மணிக்கு எனக்குச் சந்திப்பு இருக்கிறது.' },
    { fr: 'Mon anniversaire, c’est le 3 mars.', ta: 'என் பிறந்தநாள் மார்ச் 3.' },
    { fr: 'Les vacances commencent en juillet.', ta: 'விடுமுறை ஜூலையில் தொடங்குகிறது.' },
    { fr: 'Je suis en France depuis 2024.', ta: 'நான் 2024 முதல் பிரான்ஸில் இருக்கிறேன்.' },
    { fr: 'Le magasin est fermé le mardi.', ta: 'கடை ஒவ்வொரு செவ்வாயும் மூடியிருக்கும்.' }
  ],
  comparison: {
    ta: 'article இல்லாத நாள் = இந்த வாரத்தின் அந்த நாள்; le + நாள் = ஒவ்வொரு வாரமும்.',
    items: [
      { fr: 'Je travaille samedi.', ta: 'இந்தச் சனிக்கிழமை வேலை செய்கிறேன்' },
      { fr: 'Je travaille le samedi.', ta: 'ஒவ்வொரு சனிக்கிழமையும் வேலை செய்வேன்' },
      { fr: 'en mai · le 8 mai', ta: 'மாதத்தில் → en ; குறிப்பிட்ட தேதி → le' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Le jour après lundi, c’est…', options: ['mardi', 'mercredi', 'dimanche'], answer: 0, explanation: 'திங்களுக்குப் பின் செவ்வாய் = mardi.' },
      { type: 'choice', prompt: 'Le 1er janvier se dit…', options: ['le un janvier', 'le premier janvier', 'le première janvier'], answer: 1, explanation: 'முதல் நாள் → le premier.' },
      { type: 'choice', prompt: 'Mon anniversaire est ___ juin.', options: ['en', 'à', 'le'], answer: 0, explanation: 'மாதத்தில் → en juin.' },
      { type: 'choice', prompt: 'Chaque dimanche = ___', options: ['dimanche', 'le dimanche', 'en dimanche'], answer: 1, explanation: 'ஒவ்வொரு வாரமும் → le dimanche.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Après samedi, c’est ___ .', answer: 'dimanche', explanation: 'சனிக்குப் பின் ஞாயிறு = dimanche.' },
      { type: 'fill', prompt: 'Le mois après juillet, c’est ___ .', answer: 'août', explanation: 'ஜூலைக்குப் பின் ஆகஸ்ட் = août.' },
      { type: 'fill', prompt: 'Aujourd’hui, c’est lundi ; demain, c’est ___ .', answer: 'mardi', explanation: 'நாளை = செவ்வாய்.' },
      { type: 'fill', prompt: 'Je suis né ___ 1990.', answer: 'en', explanation: 'ஆண்டுக்கு → en.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je travaille le Lundi.', answer: 'Je travaille le lundi.', explanation: 'நாள் சிறிய எழுத்தில்.' },
      { type: 'fix', prompt: 'Mon anniversaire est le 1 mai.', answer: 'Mon anniversaire est le premier mai.', accept: ['Mon anniversaire est le 1er mai.'], explanation: 'முதல் நாள் → premier (1er).' },
      { type: 'translate', prompt: 'இன்று என்ன தேதி?', answer: 'Quelle est la date aujourd’hui ?', accept: ['On est le combien ?', 'On est le combien aujourd’hui ?'], explanation: 'தேதி கேட்கும் இரண்டு வழிகள்.' },
      { type: 'translate', prompt: 'ஒவ்வொரு சனிக்கிழமையும் நான் பொருட்கள் வாங்குவேன்.', answer: 'Le samedi, je fais les courses.', accept: ['Je fais les courses le samedi.'], explanation: 'பழக்கம் → le samedi ; faire les courses.' }
    ]
  },
  summary: [
    'நாட்களும் மாதங்களும் சிறிய எழுத்தில்; வாரம் lundi அன்று தொடங்குகிறது.',
    'தேதி: le + எண் + மாதம்; முதல் நாள் le premier; மாதம், ஆண்டு → en.',
    'lundi = இந்தத் திங்கள்; le lundi = ஒவ்வொரு திங்களும்.'
  ],
  conversationTips: [
    { fr: 'Vous êtes disponible jeudi ?', ta: 'சந்திப்பு நேரம் கேட்க.' },
    { fr: 'C’est ouvert le dimanche ?', ta: 'கடை ஞாயிறுகளில் திறந்திருக்குமா என்று கேட்க.' },
    { fr: 'Quelle est votre date de naissance ?', ta: 'படிவங்களில் கேட்கப்படும் கேள்வி: பிறந்த தேதி.' }
  ]
};

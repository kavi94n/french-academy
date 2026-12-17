// Leçon A1-4 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் எழுபது, எண்பது, தொண்ணூறுக்குத் தனிச் சொற்கள் உண்டு. பிரான்ஸில் இவை கணக்காகச் சொல்லப்படுகின்றன: அறுபது + பத்து, நான்கு × இருபது, நான்கு × இருபது + பத்து. தொலைபேசி எண்களை இரண்டிரண்டு இலக்கங்களாகச் சொல்வதும் தமிழ் வழக்கத்திலிருந்து வேறு.',
    mistakes: [
      { wrong: 'sept-dix (70)', right: 'soixante-dix', why: 'பிரான்ஸில் 70 = அறுபது + பத்து.' },
      { wrong: 'quatre-vingt et un (81)', right: 'quatre-vingt-un', why: '81, 91-இல் "et" இல்லை.' },
      { wrong: 'le un mai', right: 'le premier mai', why: 'மாதத்தின் முதல் நாள் → le premier.' }
    ],
    tip: 'கடையில் விலையைக் கேட்கும்போது எண்ணைச் சொல்லிப் பார்த்து, காட்சித் திரையில் உள்ள எண்ணுடன் ஒப்பிட்டுப் பழகுங்கள்.'
  },
  objectives: [
    'பூஜ்யம் முதல் நூறு வரையான எண்களைச் சொல்லுதல், கேட்டுப் புரிந்துகொள்ளுதல்.',
    '70, 80, 90 போன்ற பிரெஞ்சுக்கே உரிய கணக்கு முறையைப் பயன்படுத்துதல்.',
    'விலை, வயது, தொலைபேசி எண், தேதி ஆகியவற்றைச் சொல்லுதல்.'
  ],
  details: [
    {
      title: 'அடிப்படை எண்கள்',
      ta: 'ஒன்று முதல் பதினாறு வரையான எண்களுக்குத் தனிச் சொற்கள் உண்டு; இவற்றை மனப்பாடம் செய்ய வேண்டும் (பட்டியல் விதிகள் பகுதியில் உள்ளது). பதினேழு முதல் பத்தொன்பது வரை "பத்து + எண்" என்று சேர்த்துச் சொல்லப்படுகிறது: dix-sept. இருபதுக்கு மேல் தமிழைப் போலவே பத்துகளும் ஒன்றுகளும் சேர்கின்றன: vingt-deux, trente-cinq. இருபத்தொன்று, முப்பத்தொன்று போன்றவற்றில் "et" சேர்க்கப்படுகிறது: vingt et un.'
    },
    {
      title: 'எழுபது, எண்பது, தொண்ணூறு',
      ta: 'பிரான்ஸில் எழுபது, எண்பது, தொண்ணூறுக்குத் தனிச் சொல் இல்லை; கணக்குப் போட்டுச் சொல்கிறார்கள். எழுபது = soixante-dix (அறுபது + பத்து), எண்பது = quatre-vingts (நான்கு × இருபது), தொண்ணூறு = quatre-vingt-dix (நான்கு × இருபது + பத்து). எனவே எழுபத்தைந்து = அறுபது + பதினைந்து. பெல்ஜியம், சுவிட்சர்லாந்தில் septante, nonante என்றும் சொல்வார்கள்.'
    },
    {
      title: 'அன்றாடப் பயன்பாடு',
      ta: 'விலை கேட்க "Ça coûte combien ?" என்று கேளுங்கள். வயதைச் சொல்ல avoir வினை: "J’ai trente ans". பிரான்ஸில் தொலைபேசி எண்ணை இரண்டிரண்டு இலக்கங்களாகப் பிரித்துச் சொல்வார்கள்: 06 12 34 56 78. தேதியைச் சொல்ல le + எண் + மாதம்: "le 15 août" (ஆகஸ்ட் பதினைந்து); மாதத்தின் முதல் நாளுக்கு மட்டும் "le premier".'
    }
  ],
  rules: [
    { fr: '0-10 : zéro, un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix', ta: 'அடிப்படை எண்கள்' },
    { fr: '11-19 : onze, douze, treize, quatorze, quinze, seize, dix-sept, dix-huit, dix-neuf', ta: 'பதினொன்று முதல் பத்தொன்பது' },
    { fr: '20-60 : vingt, trente, quarante, cinquante, soixante ; 21 = vingt et un', ta: 'பத்துகள்; 21, 31… இல் et' },
    { fr: '70 = soixante-dix · 80 = quatre-vingts · 90 = quatre-vingt-dix · 100 = cent', ta: 'கணக்கு முறை' }
  ],
  formation: [
    { pattern: 'soixante + dix / onze / douze… → 70, 71, 72…', ta: '70-79: அறுபது + 10 முதல் 19' },
    { pattern: 'quatre-vingt + un / deux… / dix… → 81, 82… 90…', ta: '80-99: எண்பது + 1 முதல் 19 (81-இல் et இல்லை: quatre-vingt-un)' },
    { pattern: 'le + nombre + mois (le premier pour le 1er)', ta: 'தேதி → le 14 juillet, le premier janvier' }
  ],
  examples: [
    { fr: 'J’ai vingt et un ans.', ta: 'எனக்கு இருபத்தொரு வயது.' },
    { fr: 'Ça coûte quinze euros.', ta: 'இதன் விலை பதினைந்து யூரோ.' },
    { fr: 'Mon numéro, c’est le 06 45 72 18 90.', ta: 'என் எண் 06 45 72 18 90.' },
    { fr: 'Il y a soixante-dix élèves dans l’école.', ta: 'பள்ளியில் எழுபது மாணவர்கள் இருக்கிறார்கள்.' },
    { fr: 'Ma grand-mère a quatre-vingt-deux ans.', ta: 'என் பாட்டிக்கு எண்பத்திரண்டு வயது.' },
    { fr: 'Je prends le bus quatre-vingt-dix-sept.', ta: 'நான் தொண்ணூற்றேழாம் எண் பேருந்தில் போகிறேன்.' },
    { fr: 'Aujourd’hui, c’est le premier mars.', ta: 'இன்று மார்ச் ஒன்று.' },
    { fr: 'Mon anniversaire, c’est le 15 août.', ta: 'என் பிறந்தநாள் ஆகஸ்ட் பதினைந்து.' }
  ],
  comparison: {
    ta: 'தமிழில் எழுபது, எண்பது, தொண்ணூறு தனிச் சொற்கள்; பிரெஞ்சில் கணக்கு முறை. 21 முதல் 71 வரை "et" உண்டு; 81, 91-இல் "et" இல்லை.',
    items: [
      { fr: 'vingt et un (21) · soixante et onze (71)', ta: '"et" உண்டு' },
      { fr: 'quatre-vingt-un (81) · quatre-vingt-onze (91)', ta: '"et" இல்லை' },
      { fr: 'quatre-vingts (80) · quatre-vingt-deux (82)', ta: '80-இல் மட்டும் இறுதியில் s' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '70 = ?', options: ['soixante-dix', 'septante-dix', 'sept-dix'], answer: 0, explanation: 'பிரான்ஸில் 70 = 60 + 10 = soixante-dix.' },
      { type: 'choice', prompt: '80 = ?', options: ['huitante', 'quatre-vingts', 'octante'], answer: 1, explanation: 'எண்பது = நான்கு × இருபது = quatre-vingts.' },
      { type: 'choice', prompt: '21 = ?', options: ['vingt-un', 'vingt et un', 'vingt-et-une'], answer: 1, explanation: '21-இல் "et" சேர்க்கப்படுகிறது: vingt et un.' },
      { type: 'choice', prompt: '1er mai = ?', options: ['le un mai', 'le premier mai', 'le première mai'], answer: 1, explanation: 'மாதத்தின் முதல் நாள் → le premier.' }
    ],
    medium: [
      { type: 'fill', prompt: '15 = ___', answer: 'quinze', explanation: 'பதினைந்து = quinze.' },
      { type: 'fill', prompt: '90 = quatre-vingt-___', answer: 'dix', explanation: 'தொண்ணூறு = நான்கு × இருபது + பத்து : quatre-vingt-dix.' },
      { type: 'fill', prompt: '75 = soixante-___', answer: 'quinze', explanation: 'எழுபத்தைந்து = அறுபது + பதினைந்து : soixante-quinze.' },
      { type: 'fill', prompt: 'J’ai trente-deux ___. (வயது)', answer: 'ans', explanation: 'வயது → avoir + எண் + ans.' }
    ],
    hard: [
      { type: 'fix', prompt: 'quatre-vingt et un', answer: 'quatre-vingt-un', explanation: '81-இல் "et" இல்லை: quatre-vingt-un.' },
      { type: 'fix', prompt: 'le un janvier', answer: 'le premier janvier', explanation: 'மாதத்தின் முதல் நாள் → le premier.' },
      { type: 'translate', prompt: 'எனக்கு அறுபத்தெட்டு வயது.', answer: 'J’ai soixante-huit ans.', accept: ['J’ai 68 ans.'], explanation: '68 = soixante-huit ; வயது → j’ai … ans.' },
      { type: 'translate', prompt: 'இதன் விலை தொண்ணூற்றொன்பது யூரோ.', answer: 'Ça coûte quatre-vingt-dix-neuf euros.', accept: ['Ça coûte 99 euros.'], explanation: 'தொண்ணூற்றொன்பது = எண்பது + பத்தொன்பது = quatre-vingt-dix-neuf.' }
    ]
  },
  summary: [
    '1 முதல் 16 மனப்பாடம்; 17-19 = dix + எண்; 21, 31… = et un.',
    '70 = soixante-dix, 80 = quatre-vingts, 90 = quatre-vingt-dix.',
    'தொலைபேசி எண்: இரண்டிரண்டு இலக்கங்கள்; தேதி: le + எண் + மாதம் (le premier).'
  ],
  conversationTips: [
    { fr: 'Ça coûte combien ?', ta: 'கடையில் விலை கேட்க.' },
    { fr: 'Vous pouvez répéter le numéro, s’il vous plaît ?', ta: 'தொலைபேசி எண் புரியவில்லை என்றால்.' },
    { fr: 'C’est quinze ou cinquante ?', ta: 'ஒத்த ஒலியுள்ள எண்களை உறுதிப்படுத்த (15 அல்லது 50).' }
  ]
};

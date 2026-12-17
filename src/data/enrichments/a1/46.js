// Leçon A1-46 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "அணி" என்ற ஒரே வினை. பிரெஞ்சில் இரண்டு: porter = அணிந்திருத்தல் (நிலை), mettre = அணிதல் (செயல்). கடையில் அளவு, அணிந்து பார்த்தல், விலை கேட்பதற்கு நிலையான தொடர்கள் உள்ளன.',
    mistakes: [
      { wrong: 'Je porte mon manteau parce qu’il fait froid. (இப்போது அணியும் செயல்)', right: 'Je mets mon manteau parce qu’il fait froid.', why: 'அணியும் செயலுக்கு mettre.' },
      { wrong: 'Ma taille est 40.', right: 'Je fais du 40.', why: 'அளவு சொல்ல நிலையான தொடர்: je fais du…' },
      { wrong: 'Je peux essayer le ?', right: 'Je peux l’essayer ?', why: 'பிரதிப்பெயர் (pronom) வினைக்கு முன்.' }
    ],
    tip: 'கடைக்குப் போகும் முன் மூன்று தொடர்களைத் தயார் செய்யுங்கள்: Je fais du…, Je peux l’essayer ?, C’est combien ?'
  },
  objectives: [
    'ஆடைகள், அணிகலன்களின் பெயர்களை விரிவுபடுத்துதல்.',
    'porter (அணிந்திருத்தல்), mettre (அணிதல்) வேறுபாட்டைப் பயன்படுத்துதல்.',
    'ஆடைக் கடையில் அளவு, விலை, அணிந்து பார்த்தல் பற்றிப் பேசுதல்.'
  ],
  details: [
    {
      title: 'porter அல்லது mettre?',
      ta: 'porter என்பது ஒருவர் ஏற்கெனவே அணிந்திருக்கும் நிலையைச் சொல்கிறது: "Aujourd’hui, elle porte une robe". mettre என்பது அணிந்துகொள்ளும் செயலைச் சொல்கிறது: "Je mets mes chaussures". தமிழில் இரண்டுக்கும் "அணி" என்ற ஒரே வினை என்பதால், செயலா நிலையா என்று முதலில் யோசியுங்கள். mettre ஒழுங்கற்ற வினை; அதன் இணைப்பு விதிகள் பகுதியில் உள்ளது. கழற்றுவதற்கு enlever என்ற வினை பயன்படுகிறது.'
    },
    {
      title: 'பருவத்துக்கு ஏற்ற ஆடைகள்',
      ta: 'பிரான்ஸில் பருவநிலை மாறுவதால் ஆடைகளும் மாறுகின்றன. குளிர்காலத்தில் மேலங்கி, கழுத்துத் துணி, கையுறை, தொப்பி அவசியம். கோடையில் குட்டைக் கால்சட்டை, மெல்லிய சட்டை, காலணிகள். தமிழ்ப் பாரம்பரிய ஆடைகளுக்கும் பிரெஞ்சுச் சொற்கள் உண்டு: un sari (புடவை), une tunique (குர்தா போன்ற நீண்ட சட்டை). முழுப் பட்டியல் சொற்களஞ்சியப் பகுதியில் உள்ளது.'
    },
    {
      title: 'கடையில் பேசுதல்',
      ta: 'கடையில் விற்பனையாளர் முதலில் உதவலாமா என்று கேட்பார். உங்கள் அளவைச் சொல்ல "je fais du" என்ற நிலையான தொடரைப் பயன்படுத்துங்கள்; "என் அளவு" என்று நேரடியாக மொழிபெயர்க்க வேண்டாம். அணிந்து பார்க்க அனுமதி கேட்டு, அணிந்து பார்க்கும் அறைக்குப் (la cabine) போகலாம். ஆடை பொருந்தவில்லை என்றால் மிகப் பெரியது அல்லது மிகச் சிறியது என்று சொல்ல trop பயன்படுகிறது. விலை கேட்க combien.'
    }
  ],
  rules: [
    { fr: 'porter = avoir sur soi · mettre = action de s’habiller', ta: 'அணிந்திருத்தல் / அணிதல்' },
    { fr: 'mettre : mets, mets, met, mettons, mettez, mettent', ta: 'mettre இணைப்பு' },
    { fr: 'Je fais du 38 / du M.', ta: 'அளவு சொல்லுதல்' },
    { fr: 'C’est trop grand / trop petit / trop cher.', ta: 'மிகப் பெரியது / சிறியது / விலை அதிகம்' }
  ],
  formation: [
    { pattern: 'Je voudrais + vêtement + en + taille / couleur', ta: 'Je voudrais ce pull en M, en bleu.' },
    { pattern: 'Je peux l’ / les essayer ?', ta: 'அணிந்து பார்க்கலாமா?' }
  ],
  examples: [
    { fr: 'Il fait froid, mets ton manteau !', ta: 'குளிராக இருக்கிறது, மேலங்கியை அணிந்துகொள்!' },
    { fr: 'Ma mère porte un sari pour la fête.', ta: 'விழாவுக்கு என் அம்மா புடவை அணிந்திருக்கிறார்.' },
    { fr: 'Je cherche un jean noir.', ta: 'நான் ஒரு கருப்பு ஜீன்ஸ் தேடுகிறேன்.' },
    { fr: 'Quelle est votre taille ? — Je fais du 42.', ta: 'உங்கள் அளவு என்ன? — 42.' },
    { fr: 'Je peux essayer cette veste ?', ta: 'இந்த மேல்சட்டையை அணிந்து பார்க்கலாமா?' },
    { fr: 'Les cabines sont au fond du magasin.', ta: 'அணிந்து பார்க்கும் அறைகள் கடையின் உள்ளே கடைசியில் இருக்கின்றன.' },
    { fr: 'Ce pantalon est trop petit.', ta: 'இந்தக் கால்சட்டை மிகவும் சிறியது.' },
    { fr: 'En hiver, je mets des gants et un bonnet.', ta: 'குளிர்காலத்தில் கையுறைகளும் கம்பளித் தொப்பியும் அணிவேன்.' }
  ],
  comparison: {
    ta: 'ஒரே தமிழ் வினை "அணி", இரண்டு பிரெஞ்சு வினைகள்.',
    items: [
      { fr: 'Elle porte des lunettes.', ta: 'அவள் கண்ணாடி அணிந்திருக்கிறாள் (நிலை)' },
      { fr: 'Elle met ses lunettes.', ta: 'அவள் கண்ணாடியை அணிகிறாள் (செயல்)' },
      { fr: 'Il enlève sa veste.', ta: 'அவன் மேல்சட்டையைக் கழற்றுகிறான்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Il pleut, je ___ mon imperméable.', options: ['mets', 'porte', 'enlève'], answer: 0, explanation: 'அணியும் செயல் → mettre: je mets.' },
      { type: 'choice', prompt: 'Pour dire sa taille : « Je ___ du 40. »', options: ['suis', 'fais', 'ai'], answer: 1, explanation: 'நிலையான தொடர்: je fais du 40.' },
      { type: 'choice', prompt: 'Dans le magasin, on essaie dans…', options: ['la cuisine', 'la cabine', 'la caisse'], answer: 1, explanation: 'அணிந்து பார்க்கும் அறை = la cabine.' },
      { type: 'choice', prompt: 'En hiver, on porte…', options: ['un manteau', 'un maillot de bain', 'des sandales'], answer: 0, explanation: 'குளிர்காலத்தில் மேலங்கி = un manteau.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Vous ___ une cravate ? (mettre)', answer: 'mettez', explanation: 'mettre; நீங்கள் → vous mettez.' },
      { type: 'fill', prompt: 'C’est ___ ? — Trente euros.', answer: 'combien', explanation: 'விலை கேட்க combien.' },
      { type: 'fill', prompt: 'Aujourd’hui, Ravi ___ une chemise bleue. (porter)', answer: 'porte', explanation: 'அணிந்திருக்கும் நிலை → porte.' },
      { type: 'fill', prompt: 'Je peux l’___ ? (essayer)', answer: 'essayer', explanation: 'pouvoir-க்குப் பின் அடிப்படை வடிவம்.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Ma taille est 38.', answer: 'Je fais du 38.', explanation: 'அளவுக்கு நிலையான தொடர் je fais du.' },
      { type: 'fix', prompt: 'Ils metent leurs chaussures.', answer: 'Ils mettent leurs chaussures.', explanation: 'mettre: ils mettent (இரட்டை t).' },
      { type: 'translate', prompt: 'இந்த மேலங்கி மிகவும் பெரியது.', answer: 'Ce manteau est trop grand.', explanation: 'மிகவும் (அளவுக்கு மீறி) = trop.' },
      { type: 'translate', prompt: 'இதை அணிந்து பார்க்கலாமா?', answer: 'Je peux l’essayer ?', accept: ["Je peux l'essayer ?", 'Est-ce que je peux l’essayer ?'], explanation: 'பிரதிப்பெயர் (pronom) l’ வினைக்கு முன்.' }
    ]
  },
  summary: [
    'porter = அணிந்திருத்தல் ; mettre = அணிதல் ; enlever = கழற்றுதல்.',
    'Je fais du 40 ; Je peux l’essayer ? ; C’est combien ?',
    'trop grand, trop petit, trop cher.'
  ],
  conversationTips: [
    { fr: 'Vous l’avez en plus grand ?', ta: 'பெரிய அளவில் இருக்கிறதா என்று கேட்க.' },
    { fr: 'Je regarde seulement, merci.', ta: 'சும்மா பார்க்கிறேன் என்று விற்பனையாளரிடம் சொல்ல.' },
    { fr: 'Je peux l’échanger ?', ta: 'பொருளை மாற்றிக்கொள்ளலாமா என்று கேட்க.' }
  ]
};

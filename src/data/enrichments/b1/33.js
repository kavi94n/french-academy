// Leçon B1-33 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் நிகழ்காலம், தொடர் நிகழ்காலம் (செய்கிறேன், செய்துகொண்டிருக்கிறேன்) தனி வடிவங்கள். பிரெஞ்சில் ஒரே நிகழ்கால வடிவம் இரண்டையும் தருகிறது; தொடர்ச்சியை வலியுறுத்த மட்டும் être en train de சேர்க்கப்படுகிறது. depuis உடன் நிகழ்காலம் "இன்னும் தொடர்கிறது" என்ற பொருள் தருகிறது; தமிழில் இங்கே பெரும்பாலும் கடந்த கால உணர்வு வருகிறது.',
    mistakes: [
      { wrong: 'Nous mangons.', right: 'Nous mangeons.', why: 'g + o → ge (ஒலி மாறாமல் இருக்க).' },
      { wrong: 'J’ai habité ici depuis cinq ans. (இன்னும் வசிக்கிறேன்)', right: 'J’habite ici depuis cinq ans.', why: 'தொடரும் நிலை + depuis → நிகழ்காலம்.' },
      { wrong: 'J’achete.', right: 'J’achète.', why: 'ஒலிக்கும் இறுதி அசைக்கு முன் e → è.' }
    ],
    tip: 'appeler, jeter: மெய்யெழுத்து இரட்டிப்பு (j’appelle, je jette); acheter, lever: accent grave (j’achète, je lève).'
  },
  objectives: [
    'எழுத்து மாற்றம் கொண்ட -er வினைகளைச் சரியாக எழுதுதல் (mangeons, commençons, achète, appelle, paie).',
    'நிகழ்காலத்தின் ஐந்து பயன்களை அடையாளம் காணுதல்: இப்போது, பழக்கம், பொது உண்மை, அருகிய எதிர்காலம், கதை நிகழ்காலம்.',
    'être en train de, depuis + நிகழ்காலம் ஆகியவற்றைப் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'ஒலியைக் காக்கும் எழுத்து மாற்றங்கள்',
      ta: 'சில -er வினைகள் ஒலியை மாற்றாமல் இருக்க எழுத்தில் மாறுகின்றன. g-இல் முடியும் அடிப்பகுதி o-க்கு முன் e சேர்க்கிறது; c-இல் முடிவது o-க்கு முன் ç ஆகிறது (nous வடிவம்). இறுதி அசை ஒலிக்கும் இடங்களில் (je, tu, il, ils) சில வினைகள் accent grave பெறுகின்றன, சில மெய்யெழுத்தை இரட்டிக்கின்றன; y-இல் முடிவன i ஆகலாம் (எடுத்துக்காட்டுகள் விதிகள் பகுதியில்). nous, vous வடிவங்களில் இந்த மாற்றம் இல்லை. எழுத்துத் தேர்வில் இவை அடிக்கடி சோதிக்கப்படுகின்றன.'
    },
    {
      title: 'நிகழ்காலத்தின் பல பயன்கள்',
      ta: 'பிரெஞ்சு நிகழ்காலம் ஐந்து வேலைகளைச் செய்கிறது: இப்போது நடப்பது ("Je travaille"); பழக்கம் ("Je prends le métro tous les jours"); பொது உண்மை ("L’eau bout à cent degrés"); அருகிய, உறுதியான எதிர்காலம் ("Je pars demain"); கடந்த காலக் கதையை உயிர்ப்பாகச் சொல்லுதல் ("Hier, je marche dans la rue et soudain…"). கடைசிப் பயன் பேச்சிலும் செய்திகளிலும் அதிகம். சூழல் சொற்கள் (demain, tous les jours, hier) பொருளைத் தெளிவாக்குகின்றன.'
    },
    {
      title: 'தொடர்ச்சியும் கால அளவும்',
      ta: 'ஒரு செயல் இந்தக் கணத்தில் நடந்துகொண்டிருப்பதை வலியுறுத்த "être en train de" + அடிப்படை வினை: "Je suis en train de manger" (சாப்பிட்டுக்கொண்டிருக்கிறேன்). இது தொலைபேசியில் "இப்போது பேச முடியாது" என்று சொல்ல உதவுகிறது. கடந்த காலத்தில் தொடங்கி இன்னும் தொடரும் நிலைக்கு "depuis" + நிகழ்காலம் (பாடம் A2-32): "J’habite ici depuis cinq ans". இங்கே passé composé பயன்படுத்துவது தமிழ் பேசுபவர்களின் அடிக்கடி வரும் தவறு.'
    }
  ],
  rules: [
    { fr: 'manger → nous mangeons · commencer → nous commençons', ta: 'ge, ç' },
    { fr: 'acheter → j’achète · préférer → je préfère · lever → je lève', ta: 'accent grave' },
    { fr: 'appeler → j’appelle · jeter → je jette · payer → je paie / je paye', ta: 'இரட்டிப்பு, y → i' },
    { fr: 'être en train de + infinitif · depuis + présent', ta: 'தொடர்ச்சி, கால அளவு' }
  ],
  formation: [
    { pattern: 'sujet + être (présent) + en train de + infinitif', ta: 'Ils sont en train de dîner.' },
    { pattern: 'sujet + verbe (présent) + depuis + durée / date', ta: 'Je travaille chez eux depuis 2021.' }
  ],
  examples: [
    { fr: 'Nous commençons le travail à huit heures.', ta: 'நாங்கள் எட்டு மணிக்கு வேலையைத் தொடங்குகிறோம்.' },
    { fr: 'Nous mangeons ensemble le dimanche.', ta: 'ஞாயிறன்று நாங்கள் சேர்ந்து சாப்பிடுகிறோம்.' },
    { fr: 'J’achète du pain tous les matins.', ta: 'ஒவ்வொரு காலையும் ரொட்டி வாங்குகிறேன்.' },
    { fr: 'Je t’appelle ce soir.', ta: 'இன்று மாலை உன்னை அழைக்கிறேன்.' },
    { fr: 'Je pars en vacances demain.', ta: 'நாளை விடுமுறைக்குக் கிளம்புகிறேன்.' },
    { fr: 'Je suis en train de conduire, je te rappelle.', ta: 'கார் ஓட்டிக்கொண்டிருக்கிறேன், பிறகு அழைக்கிறேன்.' },
    { fr: 'J’habite à Lyon depuis trois ans.', ta: 'மூன்று ஆண்டுகளாக லியோனில் வசிக்கிறேன்.' },
    { fr: 'Elle préfère le thé au café.', ta: 'அவளுக்குக் காபியை விடத் தேநீர் பிடிக்கும்.' }
  ],
  comparison: {
    ta: 'ஒரே நிகழ்காலம், பல பொருள்கள்.',
    items: [
      { fr: 'Je travaille. (maintenant)', ta: 'இப்போது வேலை செய்கிறேன்' },
      { fr: 'Je travaille le samedi. (habitude)', ta: 'சனிக்கிழமைகளில் வேலை செய்கிறேன்' },
      { fr: 'Je travaille demain. (futur proche)', ta: 'நாளை வேலை செய்வேன்' },
      { fr: 'Je travaille ici depuis un an. (durée)', ta: 'ஓராண்டாக இங்கே வேலை செய்கிறேன்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Nous ___ à midi. (manger)', options: ['mangons', 'mangeons', 'mangeont'], answer: 1, explanation: 'சரியான வடிவம்: g + o → geons.' },
      { type: 'choice', prompt: 'J’ ___ des fruits. (acheter)', options: ['achete', 'achète', 'achéte'], answer: 1, explanation: 'சரியான வடிவம்: acheter → j’achète (accent grave).' },
      { type: 'choice', prompt: 'Je t’ ___ demain. (appeler)', options: ['appele', 'appelle', 'appèle'], answer: 1, explanation: 'appeler → l இரட்டிப்பு.' },
      { type: 'choice', prompt: 'J’habite ici ___ cinq ans.', options: ['pendant', 'depuis', 'il y a'], answer: 1, explanation: 'இன்னும் தொடரும் → depuis + நிகழ்காலம்.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Nous ___ à neuf heures. (commencer)', answer: 'commençons', explanation: 'சரியான வடிவம்: c + o → ç.' },
      { type: 'fill', prompt: 'Je suis en ___ de cuisiner.', answer: 'train', explanation: 'சரியான வடிவம்: être en train de.' },
      { type: 'fill', prompt: 'Tu ___ par carte ? (payer)', answer: 'paies', accept: ['payes'], explanation: 'சரியான வடிவம்: payer → tu paies / payes.' },
      { type: 'fill', prompt: 'Elle ___ le thé. (préférer)', answer: 'préfère', explanation: 'é → è இறுதி அசைக்கு முன்.' }
    ],
    hard: [
      { type: 'fix', prompt: 'J’ai travaillé ici depuis deux ans. (இன்னும் வேலை செய்கிறேன்)', answer: 'Je travaille ici depuis deux ans.', explanation: 'தொடரும் நிலை → நிகழ்காலம் + depuis.' },
      { type: 'fix', prompt: 'Nous mangons ensemble.', answer: 'Nous mangeons ensemble.', explanation: 'சரியான வடிவம்: g + o → ge.' },
      { type: 'translate', prompt: 'கார் ஓட்டிக்கொண்டிருக்கிறேன், பிறகு அழைக்கிறேன்.', answer: 'Je suis en train de conduire, je te rappelle.', accept: ['Je suis en train de conduire, je vous rappelle.'], explanation: 'être en train de + அடிப்படை வினை.' },
      { type: 'translate', prompt: 'மூன்று ஆண்டுகளாக இங்கே வசிக்கிறேன்.', answer: 'J’habite ici depuis trois ans.', accept: ["J'habite ici depuis trois ans."], explanation: 'depuis + நிகழ்காலம்.' }
    ]
  },
  summary: [
    'எழுத்து மாற்றங்கள்: mangeons, commençons, j’achète, j’appelle, je paie.',
    'நிகழ்காலம் = இப்போது, பழக்கம், உண்மை, அருகிய எதிர்காலம், கதை.',
    'être en train de + அடிப்படை வினை; depuis + நிகழ்காலம் = இன்னும் தொடர்கிறது.'
  ],
  conversationTips: [
    { fr: 'Je suis en train de manger, je te rappelle.', ta: 'சாப்பிட்டுக்கொண்டிருக்கிறேன், பிறகு அழைக்கிறேன்.' },
    { fr: 'Tu habites ici depuis quand ?', ta: 'எப்போதிலிருந்து இங்கே வசிக்கிறாய்?' },
    { fr: 'Je m’appelle Arun, et vous ?', ta: 'என் பெயர் அருண், உங்களுடையது?' }
  ]
};

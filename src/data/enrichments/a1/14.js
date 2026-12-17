// Leçon A1-14 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழ் எழுத்தில் இப்படிப்பட்ட மேற்குறிகள் இல்லை. பிரெஞ்சில் எழுத்தின் மேல் வரும் சிறு குறி ஒலியை மாற்றலாம் (é, è) அல்லது பொருளை மாற்றலாம் (a / à, ou / où). குறியை விட்டு எழுதுவது எழுத்துப்பிழையாகக் கணக்கிடப்படும்.',
    mistakes: [
      { wrong: 'Ou est la gare ?', right: 'Où est la gare ?', why: 'எங்கே = où; ou = அல்லது.' },
      { wrong: 'Je vais a Paris.', right: 'Je vais à Paris.', why: 'இடத்துக்கு à; a = avoir வினை.' },
      { wrong: 'francais', right: 'français', why: 'a-க்கு முன் "ஸ" ஒலிக்கு ç.' }
    ],
    tip: 'தொலைபேசியில் é போன்ற எழுத்தைப் பெற e விசையை நீண்ட நேரம் அழுத்துங்கள்.'
  },
  objectives: [
    'பிரெஞ்சின் குறிகளை (é, è, à, ù, ê, ç, ë) அடையாளம் காணுதல்.',
    'é ("ஏ") ஒலியையும் è, ê ("எ" திறந்த ஒலி) ஒலியையும் வேறுபடுத்துதல்.',
    'பொருளை மாற்றும் குறிகளை (a / à, ou / où) சரியாக எழுதுதல்.'
  ],
  details: [
    {
      title: 'குறிகள் ஏன்?',
      ta: 'பிரெஞ்சு எழுத்துக்களின் மேல் அல்லது கீழ் சிறு குறிகள் (accents) வருகின்றன. அவை ஒலியை மாற்றலாம், அல்லது ஒரே ஒலியுள்ள இரண்டு சொற்களின் பொருளை வேறுபடுத்தலாம். குறியை விட்டு எழுதுவது எழுத்துப்பிழை; படிவங்களிலும் தேர்வுகளிலும் அது தவறாகவே கணக்கிடப்படும்.'
    },
    {
      title: 'ஒலியை மாற்றும் குறிகள்',
      ta: 'é (accent aigu) மூடிய "ஏ" ஒலி தரும்: été, café. è (accent grave), ê (accent circonflexe) வாயை அதிகம் திறந்து சொல்லும் "எ" ஒலி தரும்: mère, fête. ç (cédille) c எழுத்தை "ஸ" ஒலியாக்குகிறது: garçon, français. ë, ï (tréma) அருகிலுள்ள இரண்டு உயிரெழுத்துக்களையும் தனித்தனியாக ஒலிக்கச் சொல்கிறது: Noël ("நோ-எல்").'
    },
    {
      title: 'பொருளை மாற்றும் குறிகள்',
      ta: 'à, ù மேல் உள்ள குறி ஒலியை மாற்றாது, ஆனால் பொருளை மாற்றுகிறது: a (avoir வினை: il a = அவனிடம் இருக்கிறது), à (இல், -க்கு: à Paris); ou (அல்லது), où (எங்கே). â, î, ô, û மேல் உள்ள குறி பெரும்பாலும் ஒலியை மாற்றுவதில்லை: château, île, hôpital. பெரிய எழுத்துக்களிலும் (É, À) குறியை எழுதுவதே சரி.'
    }
  ],
  rules: [
    { fr: 'é : son fermé — été, café', ta: 'மூடிய "ஏ"' },
    { fr: 'è, ê : son ouvert — mère, fête', ta: 'திறந்த "எ"' },
    { fr: 'ç devant a, o, u : son « s » — ça, garçon, reçu', ta: 'ç = "ஸ" ஒலி' },
    { fr: 'a / à · ou / où : l’accent change le sens', ta: 'குறி பொருளை மாற்றுகிறது' }
  ],
  formation: [
    { pattern: 'lettre + accent aigu / grave / circonflexe', ta: 'எழுத்துக்கூட்டும்போது குறியையும் சொல்லுதல் → café : C-A-F-E accent aigu.' },
    { pattern: 'il a (avoir) · à (lieu, direction)', ta: 'வினை a, இடம் குறிக்கும் à — வாக்கியத்தின் பொருளைப் பார்த்துத் தேர்ந்தெடுங்கள்' }
  ],
  examples: [
    { fr: 'Il a un café à la main.', ta: 'அவன் கையில் ஒரு காபி இருக்கிறது.' },
    { fr: 'Tu préfères le thé ou le café ?', ta: 'உனக்குத் தேநீர் பிடிக்குமா, காபி பிடிக்குமா?' },
    { fr: 'Où est la gare ?', ta: 'ரயில் நிலையம் எங்கே?' },
    { fr: 'Ma mère prépare la fête.', ta: 'என் அம்மா விழாவுக்குத் தயார் செய்கிறார்.' },
    { fr: 'Le garçon parle français.', ta: 'சிறுவன் பிரெஞ்சு பேசுகிறான்.' },
    { fr: 'Cet été, nous allons à la mer.', ta: 'இந்தக் கோடையில் நாங்கள் கடலுக்குப் போகிறோம்.' },
    { fr: 'Joyeux Noël !', ta: 'இனிய கிறிஸ்துமஸ் வாழ்த்துகள்!' },
    { fr: 'L’hôpital est près de l’école.', ta: 'மருத்துவமனை பள்ளிக்கு அருகில் இருக்கிறது.' }
  ],
  comparison: {
    ta: 'é, è இரண்டும் e தான், ஆனால் ஒலி வேறு; à, où-இல் ஒலி மாறாது, பொருள் மட்டும் மாறும்.',
    items: [
      { fr: 'été — mère', ta: 'é மூடிய "ஏ" / è திறந்த "எ"' },
      { fr: 'il a — à Paris', ta: 'avoir வினை / இடம்' },
      { fr: 'ou — où', ta: 'அல்லது / எங்கே' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '___ est la pharmacie ?', options: ['Ou', 'Où', 'Oû'], answer: 1, explanation: 'எங்கே = où (குறியுடன்).' },
      { type: 'choice', prompt: 'Il ___ deux enfants.', options: ['a', 'à', 'â'], answer: 0, explanation: 'avoir வினை: il a (குறி இல்லை).' },
      { type: 'choice', prompt: 'Je vais ___ Lyon.', options: ['a', 'à', 'â'], answer: 1, explanation: 'நகரத்துக்குப் போக → à (குறியுடன்).' },
      { type: 'choice', prompt: 'Le gar___on', options: ['c', 'ç', 's'], answer: 1, explanation: 'o-க்கு முன் "ஸ" ஒலி வேண்டும் → ç : garçon.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Thé ___ café ? (அல்லது)', answer: 'ou', explanation: 'அல்லது = ou (குறி இல்லாமல்).' },
      { type: 'fill', prompt: 'Fran___ais', answer: 'ç', explanation: 'a-க்கு முன் "ஸ" ஒலி → ç : français.' },
      { type: 'fill', prompt: 'Le p___re de Kavi (திறந்த "எ")', answer: 'è', explanation: 'திறந்த "எ" ஒலி → è : père.' },
      { type: 'fill', prompt: 'L’___té est chaud. (கோடை)', answer: 'é', explanation: 'été: மூடிய "ஏ" ஒலி → é.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Ou habites-tu ?', answer: 'Où habites-tu ?', explanation: 'எங்கே = où; குறி இல்லாவிட்டால் "அல்லது" என்று பொருள்.' },
      { type: 'fix', prompt: 'Elle va a la plage.', answer: 'Elle va à la plage.', explanation: 'இடத்துக்கு à (குறியுடன்); a என்பது avoir வினை.' },
      { type: 'translate', prompt: 'நீ எங்கே இருக்கிறாய்?', answer: 'Où es-tu ?', accept: ['Tu es où ?'], explanation: 'எங்கே = où.' },
      { type: 'translate', prompt: 'அவன் பிரெஞ்சு பேசுகிறான்.', answer: 'Il parle français.', explanation: 'français-இல் ç ("ஸ" ஒலி).' }
    ]
  },
  summary: [
    'é = மூடிய "ஏ" ; è, ê = திறந்த "எ" ; ç = "ஸ" ; ë, ï = தனித்தனி ஒலி.',
    'à, où: ஒலி மாறாது, பொருள் மாறும் (à = இல் / -க்கு, où = எங்கே).',
    'குறியை விட்டு எழுதுவது எழுத்துப்பிழை.'
  ],
  conversationTips: [
    { fr: 'Café, c’est avec un accent aigu.', ta: 'எழுத்துக்கூட்டும்போது குறியையும் சொல்லுங்கள்.' },
    { fr: 'Où sont les toilettes ?', ta: 'அன்றாடம் அதிகம் பயன்படும் où.' },
    { fr: 'Sur un clavier français, é et è ont leur touche.', ta: 'கணினியில்: பிரெஞ்சு விசைப்பலகையில் é, è, à, ç நேரடியாக உண்டு.' }
  ]
};

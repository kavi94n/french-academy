// Leçon A1-1 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் எழுத்தின் பெயரும் அதன் ஒலியும் பெரும்பாலும் ஒன்றே. பிரெஞ்சில் எழுத்தின் பெயர் ஒன்று, சொல்லில் அதன் ஒலி வேறாக இருக்கலாம்; சொல்லின் கடைசி எழுத்துக்கள் பலவும் ஒலிப்பதே இல்லை. G, J பெயர்கள் தமிழ் பேசுபவர்களுக்கு இடம் மாறியது போலத் தோன்றும்.',
    mistakes: [
      { wrong: 'J = « jé »', right: 'J = « ji »', why: '"ஜே" என்பது G-இன் பெயர்; J-இன் பெயர் "ஜி".' },
      { wrong: 'petit → « பெட்டிட் »', right: 'petit → « பெத்தி »', why: 'சொல்லின் இறுதி t ஒலிக்காது.' }
    ],
    tip: 'உங்கள் பெயரையும் தெருப் பெயரையும் எழுத்துக்கூட்டிச் சொல்லப் பலமுறை பயிற்சி செய்யுங்கள்; அலுவலகங்களில் இது அடிக்கடி தேவைப்படும்.'
  },
  objectives: [
    'பிரெஞ்சு எழுத்துக்களின் பெயர்களைச் சொல்லி, தன் பெயரை எழுத்துக்கூட்டிச் சொல்லுதல் (épeler).',
    'தமிழ் பேசுபவர்களுக்குக் குழப்பம் தரும் எழுத்துப் பெயர்களை (E, G, J, R, U, W, Y) வேறுபடுத்துதல்.',
    'சொல்லின் இறுதியில் ஒலிக்காத எழுத்துக்களை அறிதல்.'
  ],
  details: [
    {
      title: 'எழுத்துக்களின் பெயர்கள் ஏன் முக்கியம்?',
      ta: 'பிரெஞ்சு அகரவரிசையில் இருபத்தாறு எழுத்துக்கள் உள்ளன. அவற்றின் பெயர்களைத் தெரிந்துகொள்வது அன்றாட வாழ்க்கையில் மிக அவசியம்: அலுவலகம், மருத்துவமனை, தொலைபேசி அழைப்பு ஆகியவற்றில் உங்கள் பெயரையும் முகவரியையும் எழுத்துக்கூட்டிச் சொல்ல வேண்டியிருக்கும். அப்போது கேட்கப்படும் கேள்வி: "Ça s’écrit comment ?" (இது எப்படி எழுதப்படுகிறது?).'
    },
    {
      title: 'கவனிக்க வேண்டிய எழுத்துக்கள்',
      ta: 'சில எழுத்துப் பெயர்கள் தமிழ் பேசுபவர்களைக் குழப்பும். E என்பது உதடுகளைச் சற்றுக் குவித்துச் சொல்லும் "எ" ஒலி (le என்பதில் உள்ளது போல); அது é அல்ல. U என்பது உதடுகளைக் குவித்து "இ" சொல்லும் ஒலி; இது தமிழில் இல்லாத ஒலி. G-இன் பெயர் "ஜே", J-இன் பெயர் "ஜி" — இரண்டும் இடம் மாறியது போலத் தோன்றும். R தொண்டையின் பின்பகுதியில் ஒலிக்கும். W = "தூப்ல் வே" (இரட்டை V), Y = "இ க்ரெக்".'
    },
    {
      title: 'ஒலிக்காத எழுத்துக்கள்',
      ta: 'சொல்லின் கடைசியில் வரும் மெய்யெழுத்துக்கள் பெரும்பாலும் ஒலிக்காது: petit ("பெத்தி"), Paris ("பாரி"), grand ("க்ரான்"). h எழுத்து எப்போதும் ஒலிக்காது: hôtel ("ஓத்தெல்"). ஆனால் c, r, f, l ஆகியவை சொல்லின் கடைசியில் பெரும்பாலும் ஒலிக்கும்: avec, bonjour, neuf, il. எனவே எழுதுவதும் படிப்பதும் எப்போதும் ஒன்றல்ல.'
    }
  ],
  rules: [
    { fr: 'A a · B bé · C cé · D dé · E e · F effe · G gé', ta: 'A முதல் G வரை' },
    { fr: 'H ache · I i · J ji · K ka · L elle · M emme · N enne', ta: 'H முதல் N வரை' },
    { fr: 'O o · P pé · Q ku · R erre · S esse · T té · U u', ta: 'O முதல் U வரை' },
    { fr: 'V vé · W double vé · X ixe · Y i grec · Z zède', ta: 'V முதல் Z வரை' },
    { fr: 'Consonne finale souvent muette : petit, Paris, grand', ta: 'இறுதி மெய்யெழுத்து பெரும்பாலும் ஒலிக்காது' }
  ],
  formation: [
    { pattern: 'Ça s’écrit comment ? — Ça s’écrit K-A-V-I.', ta: 'எழுத்துக்கூட்டக் கேட்டல், சொல்லுதல்' },
    { pattern: 'deux + lettre / tiret / accent', ta: 'இரட்டை எழுத்து, இணைப்புக்குறி → Anne-Marie : A, deux N, E, tiret, M-A-R-I-E' }
  ],
  examples: [
    { fr: 'Je m’appelle Kavi : K-A-V-I.', ta: 'என் பெயர் கவி: K-A-V-I.' },
    { fr: 'Ça s’écrit comment ?', ta: 'இது எப்படி எழுதப்படுகிறது?' },
    { fr: 'Vous pouvez épeler, s’il vous plaît ?', ta: 'தயவுசெய்து எழுத்துக்கூட்டிச் சொல்ல முடியுமா?' },
    { fr: 'Paris : P-A-R-I-S.', ta: 'பாரிஸ்: P-A-R-I-S (இறுதி s ஒலிக்காது).' },
    { fr: 'Thomas, avec un H.', ta: 'Thomas, h எழுத்துடன் (h ஒலிக்காது).' },
    { fr: 'Le petit garçon.', ta: 'சின்னப் பையன் (petit-இல் t ஒலிக்காது).' },
    { fr: 'kavi.raj@exemple.fr : kavi point raj arobase exemple point fr.', ta: 'மின்னஞ்சல் முகவரியைச் சொல்லுதல்: . = point, @ = arobase.' },
    { fr: 'C’est un G ou un J ?', ta: 'இது G-ஆ, J-ஆ?' }
  ],
  comparison: {
    ta: 'எழுத்தின் பெயரும் சொல்லில் அதன் ஒலியும் வேறுபடலாம். எழுத்துக்கூட்டும்போது எழுத்தின் பெயரைச் சொல்லுங்கள்; படிக்கும்போது சொல்லின் ஒலியைச் சொல்லுங்கள்.',
    items: [
      { fr: 'G = « gé » · J = « ji »', ta: 'தமிழ் பேசுபவர்களுக்குக் குழம்பும் இரண்டு பெயர்கள்' },
      { fr: 'E (le) ≠ É (été)', ta: 'E = குவிந்த உதட்டு "எ" ; É = "ஏ"' },
      { fr: 'U (tu) ≠ OU (tout)', ta: 'U தமிழில் இல்லாத ஒலி ; OU = "ஊ"' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'La lettre J se dit…', options: ['« ji »', '« gé »', '« i »'], answer: 0, explanation: 'J எழுத்தின் பெயர் "ஜி"; "ஜே" என்பது G.' },
      { type: 'choice', prompt: 'Ça s’écrit ___ ?', options: ['comment', 'quoi', 'où'], answer: 0, explanation: 'எழுத்துக்கூட்டக் கேட்க: Ça s’écrit comment ?' },
      { type: 'choice', prompt: 'Dans « petit », on ne prononce pas…', options: ['le p', 'le t final', 'le i'], answer: 1, explanation: 'இறுதி t ஒலிக்காது: "பெத்தி".' },
      { type: 'choice', prompt: '@ se dit…', options: ['arobase', 'point', 'tiret'], answer: 0, explanation: 'மின்னஞ்சலில் @ = arobase.' }
    ],
    medium: [
      { type: 'fill', prompt: 'W se dit « double ___ ».', answer: 'vé', explanation: 'W = இரட்டை V: double vé.' },
      { type: 'fill', prompt: 'Y se dit « i ___ ».', answer: 'grec', explanation: 'Y-இன் பெயர் i grec.' },
      { type: 'fill', prompt: 'Dans « hôtel », la lettre ___ ne se prononce pas.', answer: 'h', explanation: 'h எழுத்து எப்போதும் ஒலிக்காது.' },
      { type: 'fill', prompt: 'Anne s’écrit A, deux ___, E.', answer: 'N', explanation: 'இரட்டை எழுத்தைச் சொல்ல: deux N.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Ça s’écrit quoi ?', answer: 'Ça s’écrit comment ?', explanation: 'எழுதும் முறையைக் கேட்க comment (எப்படி).' },
      { type: 'fix', prompt: 'Vous pouvez épelez ?', answer: 'Vous pouvez épeler ?', accept: ['Vous pouvez épeler, s’il vous plaît ?'], explanation: 'pouvoir-க்குப் பின் வினை அடிப்படை வடிவத்தில் (infinitif): épeler.' },
      { type: 'translate', prompt: 'இது எப்படி எழுதப்படுகிறது?', answer: 'Ça s’écrit comment ?', accept: ['Comment ça s’écrit ?'], explanation: 'எழுதுதல் பற்றிய கேள்வி: s’écrire + comment.' },
      { type: 'translate', prompt: 'தயவுசெய்து எழுத்துக்கூட்டிச் சொல்லுங்கள்.', answer: 'Épelez, s’il vous plaît.', accept: ['Vous pouvez épeler, s’il vous plaît ?'], explanation: 'épeler = எழுத்துக்கூட்டு; மரியாதைக் கட்டளை: épelez.' }
    ]
  },
  summary: [
    'இருபத்தாறு எழுத்துக்கள்; G = "ஜே", J = "ஜி", W = double vé, Y = i grec.',
    'E (le), É (été), U (tu), OU (tout) — நான்கும் வேறு ஒலிகள்.',
    'இறுதி மெய்யெழுத்தும் h-உம் பெரும்பாலும் ஒலிக்காது.'
  ],
  conversationTips: [
    { fr: 'Pardon, vous pouvez épeler votre nom ?', ta: 'அலுவலகத்தில் பெயர் புரியவில்லை என்றால் இப்படிக் கேளுங்கள்.' },
    { fr: 'C’est S comme Sophie.', ta: 'எழுத்தை உறுதிப்படுத்த: S comme Sophie, M comme Marie.' },
    { fr: 'Mon e-mail, c’est priya arobase exemple point com.', ta: 'மின்னஞ்சலைச் சொல்ல: @ = arobase, . = point.' }
  ]
};

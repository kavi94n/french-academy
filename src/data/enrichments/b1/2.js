// Leçon B1-2 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "நான் நினைக்கிறேன்", "என் கருத்தில்" என்று கருத்து சொல்லப்படுகிறது; பணிவுக்காகக் கருத்தை மென்மையாக்குவது வழக்கம். பிரெஞ்சு விவாதங்களில் கருத்தைத் தெளிவாகச் சொல்லி, காரணத்துடன் நியாயப்படுத்துவது எதிர்பார்க்கப்படுகிறது. "Je pense que" + indicatif, ஆனால் "Je ne pense pas que" + subjonctif (பாடம் B1-18).',
    mistakes: [
      { wrong: 'Je suis d’accord à toi.', right: 'Je suis d’accord avec toi.', why: 'être d’accord avec.' },
      { wrong: 'Je ne pense pas que c’est vrai.', right: 'Je ne pense pas que ce soit vrai.', why: 'எதிர்மறை (négation) நம்பிக்கை → subjonctif.' },
      { wrong: 'Selon moi, je pense que…', right: 'Selon moi, … / Je pense que…', why: 'ஒரு கருத்துத் தொடக்கம் போதும்.' }
    ],
    tip: 'மரியாதையாக மறுக்க: "Je comprends ton point de vue, mais…" (உன் பார்வை புரிகிறது, ஆனால்…).'
  },
  objectives: [
    'கருத்தைத் தெளிவாகச் சொல்லுதல் (Je pense que, Je trouve que, À mon avis, Selon moi).',
    'உடன்படுதல், பகுதி உடன்படுதல், மறுத்தல் ஆகியவற்றை நுணுக்கமாகச் சொல்லுதல்.',
    'கருத்தை நியாயப்படுத்துதலும் நுணுக்கப்படுத்துதலும் (parce que, d’un côté… de l’autre, ça dépend), எதிர்மறைக்குப் (négation) பின் subjonctif.'
  ],
  details: [
    {
      title: 'கருத்தைச் சொல்லுதல்',
      ta: 'கருத்தைத் தொடங்கப் பல வழிகள்: "Je pense que", "Je trouve que" (எனக்குத் தோன்றுகிறது), "Je crois que", "À mon avis" (என் கருத்தில்), "Selon moi", "Pour moi". முதல் மூன்றுக்கும் பின் "que" + indicatif. "Je trouve que" தனிப்பட்ட மதிப்பீட்டுக்கு, "Je crois que" சற்று உறுதியற்ற நம்பிக்கைக்கு. ஒரே தொடக்கத்தை மீண்டும் மீண்டும் பயன்படுத்தாமல் இவற்றைக் கலப்பது வாய்மொழித் தேர்வில் சொல்வளத்தைக் காட்டுகிறது.'
    },
    {
      title: 'உடன்படுதலும் மறுத்தலும்',
      ta: 'உடன்பாட்டின் அளவைக் காட்டப் பல நிலைகள் உள்ளன: முழு உடன்பாடு, பகுதி உடன்பாடு, மறுப்பு, வலுவான மறுப்பு (பிரெஞ்சுத் தொடர்கள் விதிகள் பகுதியில்). "être d’accord" எப்போதும் "avec" உடன் வருகிறது; தமிழின் "-உடன்" உருபைப் போலவே. மரியாதையாக மறுக்க, முதலில் மற்றவரின் பார்வையை ஏற்றுக்கொள்ளுங்கள், பிறகு உங்கள் மாற்றுக் கருத்தைச் சொல்லுங்கள்: "Je comprends, mais…". இது பிரெஞ்சு விவாதப் பண்பாட்டின் முக்கியக் கூறு; நேரடியாக மறுப்பது தவறல்ல, ஆனால் மரியாதையுடன் செய்ய வேண்டும்.'
    },
    {
      title: 'நியாயப்படுத்துதலும் நுணுக்கமும்',
      ta: 'ஒரு கருத்து எப்போதும் ஒரு காரணத்துடனும், முடிந்தால் ஓர் எடுத்துக்காட்டுடனும் வர வேண்டும் (பாடம் B1-30). இரண்டு பக்கங்களையும் காட்ட: "D’un côté…, de l’autre…". உறுதியில்லாதபோது: "Ça dépend" (அது பொறுத்தது). ஒரு முக்கிய இலக்கண விதியைக் கவனியுங்கள்: நினைத்தல், நம்புதல் போன்ற வினைகள் நேர்மறையில் சாதாரண வடிவம் எடுக்கின்றன; ஆனால் எதிர்மறையில் (négation) சந்தேகம் உருவாவதால் subjonctif எடுக்கின்றன (பாடம் B1-18): "Je ne pense pas que ce soit…". இந்த விதி B1 தேர்வில் அடிக்கடி சோதிக்கப்படுகிறது.'
    }
  ],
  rules: [
    { fr: 'Je pense / trouve / crois que + indicatif · À mon avis, … · Selon moi, … · Pour moi, …', ta: 'கருத்து' },
    { fr: 'Je suis (tout à fait) d’accord avec… · En partie · Je ne suis pas d’accord · Pas du tout !', ta: 'உடன்பாடு, மறுப்பு (négation)' },
    { fr: 'D’un côté…, de l’autre… · Ça dépend · Je comprends, mais…', ta: 'நுணுக்கம்' },
    { fr: 'Je ne pense pas / ne crois pas que + subjonctif', ta: 'எதிர்மறை (négation)' }
  ],
  formation: [
    { pattern: 'À mon avis, + opinion + parce que + raison', ta: 'À mon avis, c’est une bonne idée parce que c’est moins cher.' },
    { pattern: 'Je ne pense pas que + sujet + subjonctif', ta: 'Je ne pense pas qu’il ait raison.' }
  ],
  examples: [
    { fr: 'À mon avis, il faut agir maintenant.', ta: 'என் கருத்தில், இப்போதே செயல்பட வேண்டும்.' },
    { fr: 'Je pense que c’est une bonne idée.', ta: 'இது நல்ல யோசனை என்று நினைக்கிறேன்.' },
    { fr: 'Je trouve que ce film est trop long.', ta: 'இந்தப் படம் மிக நீளமானது என்று எனக்குத் தோன்றுகிறது.' },
    { fr: 'Je suis tout à fait d’accord avec toi.', ta: 'நான் உன்னுடன் முழுமையாக உடன்படுகிறேன்.' },
    { fr: 'Je comprends ton point de vue, mais je ne suis pas d’accord.', ta: 'உன் பார்வை புரிகிறது, ஆனால் நான் உடன்படவில்லை.' },
    { fr: 'Pas du tout !', ta: 'இல்லவே இல்லை!' },
    { fr: 'D’un côté c’est pratique, de l’autre c’est cher.', ta: 'ஒரு பக்கம் வசதியானது, மறு பக்கம் விலை அதிகம்.' },
    { fr: 'Je ne pense pas que ce soit possible.', ta: 'இது சாத்தியம் என்று நான் நினைக்கவில்லை.' }
  ],
  comparison: {
    ta: 'உடன்பாட்டின் அளவுகள்.',
    items: [
      { fr: 'Tout à fait !', ta: 'முழு உடன்பாடு' },
      { fr: 'Oui, mais…', ta: 'பகுதி உடன்பாடு' },
      { fr: 'Je ne suis pas d’accord.', ta: 'மறுப்பு (négation)' },
      { fr: 'Pas du tout !', ta: 'வலுவான மறுப்பு' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je suis d’accord ___ toi.', options: ['avec', 'à', 'de'], answer: 0, explanation: 'சரியான வடிவம்: être d’accord avec.' },
      { type: 'choice', prompt: '___ mon avis, c’est trop cher.', options: ['À', 'Selon', 'Pour'], answer: 0, explanation: 'சரியான வடிவம்: À mon avis.' },
      { type: 'choice', prompt: 'Je ne pense pas que ce ___ vrai.', options: ['soit', 'est', 'sera'], answer: 0, explanation: 'எதிர்மறை (négation) → subjonctif.' },
      { type: 'choice', prompt: 'Désaccord total : « Pas du ___ ! »', options: ['tout', 'rien', 'moins'], answer: 0, explanation: 'சரியான வடிவம்: Pas du tout.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Je ___ que ce film est trop long. (trouver)', answer: 'trouve', explanation: 'சரியான வடிவம்: je trouve que.' },
      { type: 'fill', prompt: 'D’un côté c’est pratique, de l’___ c’est cher.', answer: 'autre', explanation: 'சரியான வடிவம்: D’un côté…, de l’autre….' },
      { type: 'fill', prompt: 'Je ne crois pas qu’il ___ raison. (avoir)', answer: 'ait', explanation: 'எதிர்மறை (négation) → subjonctif → ait.' },
      { type: 'fill', prompt: 'Ça ___ . (அது பொறுத்தது)', answer: 'dépend', explanation: 'சரியான வடிவம்: Ça dépend.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je suis d’accord à vous.', answer: 'Je suis d’accord avec vous.', accept: ["Je suis d'accord avec vous."], explanation: 'சரியான வடிவம்: être d’accord avec.' },
      { type: 'fix', prompt: 'Je ne pense pas que c’est une bonne idée.', answer: 'Je ne pense pas que ce soit une bonne idée.', explanation: 'எதிர்மறை (négation) → subjonctif.' },
      { type: 'translate', prompt: 'உன் பார்வை புரிகிறது, ஆனால் நான் உடன்படவில்லை.', answer: 'Je comprends ton point de vue, mais je ne suis pas d’accord.', accept: ["Je comprends ton point de vue, mais je ne suis pas d'accord."], explanation: 'மரியாதையான மறுப்பு.' },
      { type: 'translate', prompt: 'இது சாத்தியம் என்று நான் நினைக்கவில்லை.', answer: 'Je ne pense pas que ce soit possible.', accept: ['Je ne crois pas que ce soit possible.'], explanation: 'சரியான வடிவம்: ne pas penser que + subjonctif.' }
    ]
  },
  summary: [
    'Je pense / trouve / crois que + indicatif ; À mon avis, Selon moi.',
    'Tout à fait · Oui, mais… · Je ne suis pas d’accord · Pas du tout ; être d’accord avec.',
    'D’un côté… de l’autre ; Ça dépend ; Je ne pense pas que + subjonctif.'
  ],
  conversationTips: [
    { fr: 'Qu’est-ce que tu en penses ?', ta: 'இதைப் பற்றி நீ என்ன நினைக்கிறாய்?' },
    { fr: 'Tu as raison sur ce point.', ta: 'இந்த விஷயத்தில் நீ சொல்வது சரி.' },
    { fr: 'Je ne suis pas sûr, ça dépend.', ta: 'எனக்கு உறுதியில்லை, அது பொறுத்தது.' }
  ]
};

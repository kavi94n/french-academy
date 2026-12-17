// Leçon A1-17 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  objectives: [
    'ஒவ்வொரு பெயர்ச்சொல்லுக்கும் பால் உண்டு என்பதைப் புரிந்து, சொல்லைப் பாலுடன் சேர்த்துக் கற்றல்.',
    'சொல்லின் முடிவைப் பார்த்துப் பாலை ஊகித்தல் (-tion பெண்பால், -ment ஆண்பால்).',
    'மனிதர்களைக் குறிக்கும் சொற்களின் பெண்பால் வடிவத்தை உருவாக்குதல் (ami → amie, acteur → actrice).'
  ],
  details: [
    {
      title: 'உயிரற்ற பொருளுக்கும் பால் உண்டு',
      ta: 'தமிழில் ஆண்பால், பெண்பால் மனிதர்களுக்கு மட்டுமே; "மேசை", "புத்தகம்" போன்றவை அஃறிணை. பிரெஞ்சில் ஒவ்வொரு பெயர்ச்சொல்லும் ஆண்பால் அல்லது பெண்பால்: la table (மேசை) பெண்பால், le livre (புத்தகம்) ஆண்பால். இதற்குப் பெரும்பாலும் காரணம் இல்லை; எனவே ஒவ்வொரு புதிய சொல்லையும் un அல்லது une உடன் சேர்த்தே மனப்பாடம் செய்யுங்கள்.'
    },
    {
      title: 'முடிவைப் பார்த்து ஊகித்தல்',
      ta: 'சில முடிவுகள் பாலைக் காட்டுகின்றன. -tion, -sion, -té, -ette, -ence, -ure ஆகியவற்றில் முடியும் சொற்கள் பெரும்பாலும் பெண்பால்: la nation, la liberté, la chaussette. -ment, -age, -isme, -eau ஆகியவற்றில் முடியும் சொற்கள் பெரும்பாலும் ஆண்பால்: le moment, le fromage, le bateau. விதிவிலக்குகள் உண்டு: l’eau (தண்ணீர்), la page பெண்பால்.'
    },
    {
      title: 'மனிதர்களின் பெண்பால் வடிவம்',
      ta: 'மனிதர்களைக் குறிக்கும் சொற்களில் பெரும்பாலும் ஆண்பால் வடிவத்துடன் இறுதியில் e சேர்த்தால் பெண்பால் கிடைக்கிறது: un ami, une amie. சில முடிவுகள் பெண்பாலில் முழுவதும் மாறுகின்றன; பாடகர், நடிகர், இசைக்கலைஞர் போன்ற தொழில் பெயர்களில் இது அடிக்கடி நிகழ்கிறது (பட்டியல் விதிகள் பகுதியில்). சொல் ஏற்கெனவே e-இல் முடிந்தால் article மட்டுமே மாறுகிறது: un élève, une élève. எனவே பேசும்போது article-ஐக் கவனமாகக் கேளுங்கள்.'
    }
  ],
  rules: [
    { fr: 'Apprendre chaque nom avec un / une : une table, un livre', ta: 'சொல்லைப் பாலுடன் கற்றல்' },
    { fr: '-tion, -sion, -té, -ette, -ence, -ure → souvent féminin', ta: 'பெரும்பாலும் பெண்பால்' },
    { fr: '-ment, -age, -isme, -eau → souvent masculin', ta: 'பெரும்பாலும் ஆண்பால்' },
    { fr: 'personnes : + e (ami → amie) ; -eur → -euse ; -teur → -trice ; -ien → -ienne', ta: 'மனிதர்களின் பெண்பால் வடிவம்' }
  ],
  formation: [
    { pattern: 'un + nom masculin · une + nom féminin', ta: 'article பாலைக் காட்டுகிறது → un garage, une maison' },
    { pattern: 'nom de personne + e → féminin', ta: 'un voisin → une voisine' }
  ],
  examples: [
    { fr: 'La table est dans la cuisine.', ta: 'மேசை சமையலறையில் இருக்கிறது.' },
    { fr: 'Le fromage est délicieux.', ta: 'பாலாடைக்கட்டி மிகச் சுவையாக இருக்கிறது.' },
    { fr: 'J’ai une question.', ta: 'எனக்கு ஒரு கேள்வி இருக்கிறது.' },
    { fr: 'C’est un bon moment.', ta: 'இது ஒரு நல்ல தருணம்.' },
    { fr: 'Mon voisin est étudiant, ma voisine est étudiante.', ta: 'என் அண்டை வீட்டுக்காரர் மாணவர்; என் அண்டை வீட்டுக்காரப் பெண்ணும் மாணவி.' },
    { fr: 'Elle est actrice.', ta: 'அவள் ஒரு நடிகை.' },
    { fr: 'Il est musicien, elle est musicienne.', ta: 'அவன் இசைக்கலைஞன், அவள் இசைக்கலைஞர்.' },
    { fr: 'L’eau est froide.', ta: 'தண்ணீர் குளிர்ச்சியாக இருக்கிறது (eau பெண்பால்).' }
  ],
  comparison: {
    ta: 'தமிழில் பால் பொருளைப் பொறுத்தது (மனிதர், அஃறிணை); பிரெஞ்சில் பால் சொல்லைப் பொறுத்தது. அதனால் ஒரே பொருளுக்கு இரண்டு மொழிகளில் வேறு பால் இருக்கலாம்.',
    items: [
      { fr: 'la voiture', ta: 'கார் — பிரெஞ்சில் பெண்பால்' },
      { fr: 'le soleil · la lune', ta: 'சூரியன் ஆண்பால், நிலா பெண்பால்' },
      { fr: 'un élève · une élève', ta: '-e-இல் முடியும் சொல்: article மட்டும் மாறும்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '___ télévision', options: ['un', 'une', 'des'], answer: 1, explanation: '-tion முடிவு → பெண்பால் : une télévision.' },
      { type: 'choice', prompt: '___ garage', options: ['un', 'une', 'des'], answer: 0, explanation: '-age முடிவு → ஆண்பால் : un garage.' },
      { type: 'choice', prompt: 'un chanteur → une ___', options: ['chanteure', 'chanteuse', 'chantrice'], answer: 1, explanation: '-eur முடிவு பெண்பாலில் -euse ஆகிறது: chanteuse.' },
      { type: 'choice', prompt: 'un acteur → une ___', options: ['acteuse', 'actrice', 'acteure'], answer: 1, explanation: '-teur முடிவு பெண்பாலில் -trice ஆகிறது: actrice.' }
    ],
    medium: [
      { type: 'fill', prompt: 'un étudiant → une ___', answer: 'étudiante', explanation: 'மனிதர்: -e சேர்த்தால் பெண்பால்.' },
      { type: 'fill', prompt: 'un Indien → une ___', answer: 'Indienne', explanation: '-ien முடிவு பெண்பாலில் -ienne ஆகிறது: Indienne.' },
      { type: 'fill', prompt: '___ liberté (un / une)', answer: 'une', explanation: '-té முடிவு → பெண்பால் : une liberté.' },
      { type: 'fill', prompt: '___ bateau (un / une)', answer: 'un', explanation: '-eau முடிவு → ஆண்பால் : un bateau.' }
    ],
    hard: [
      { type: 'fix', prompt: 'J’ai un question.', answer: 'J’ai une question.', explanation: 'question (-tion) பெண்பால் → une.' },
      { type: 'fix', prompt: 'Elle est un actrice.', answer: 'Elle est actrice.', accept: ['Elle est une actrice.'], explanation: 'பெண்பால் actrice; வேலையுடன் article தேவையில்லை.' },
      { type: 'translate', prompt: 'அவள் ஒரு மாணவி.', answer: 'Elle est étudiante.', accept: ['C’est une étudiante.'], explanation: 'பெண் மாணவர் → étudiante.' },
      { type: 'translate', prompt: 'கார் பெரியதாக இருக்கிறது.', answer: 'La voiture est grande.', explanation: 'voiture பெண்பால் → la, grande.' }
    ]
  },
  summary: [
    'பிரெஞ்சில் ஒவ்வொரு பெயர்ச்சொல்லுக்கும் பால் உண்டு; un அல்லது une உடன் கற்றுக்கொள்ளுங்கள்.',
    '-tion, -té, -ette பெரும்பாலும் பெண்பால்; -ment, -age, -eau பெரும்பாலும் ஆண்பால்.',
    'மனிதர்: + e (amie), -euse, -trice, -ienne.'
  ],
  conversationTips: [
    { fr: 'C’est un ou une ?', ta: 'பால் தெரியவில்லை என்றால் பிரெஞ்சுக்காரரிடம் நேரடியாகக் கேளுங்கள்.' },
    { fr: 'Je suis étudiante / étudiant.', ta: 'உங்களைப் பற்றிச் சொல்லும்போது உங்கள் பாலுக்கு ஏற்ற வடிவம்.' },
    { fr: 'Une baguette, s’il vous plaît.', ta: 'கடையில் article-உடன் கேட்டுப் பழகுங்கள்.' }
  ]
};

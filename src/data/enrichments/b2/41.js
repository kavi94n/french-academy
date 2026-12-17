// Leçon B2-41 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'பிரெஞ்சில் "une nouvelle" இரண்டு பொருள் கொண்டது: ஒரு செய்தி மற்றும் ஒரு சிறுகதை. "un roman" நீண்ட புனைகதை, "un essai" சிந்தனைக் கட்டுரை நூல். தமிழ் இலக்கியத்திலும் இதே வகைகள் உள்ளன: நாவல், சிறுகதை, கவிதை, நாடகம். ஒரு படைப்பை விமர்சிக்கச் சரியான சொற்கள் B2 வாய்மொழித் தேர்வில் மிகவும் பயனுள்ளவை.',
    mistakes: [
      { wrong: 'un nouvel (சிறுகதை)', right: 'une nouvelle', why: 'சிறுகதை → பெண்பால் பெயர்ச்சொல்.' },
      { wrong: 'un chef d’œuvre', right: 'un chef-d’œuvre', why: 'இணைப்புக் கோடு; பன்மை: des chefs-d’œuvre.' },
      { wrong: 'Ce livre m’a beaucoup touché profondément.', right: 'Ce livre m’a profondément touché.', why: 'ஒரு வினையடை போதும்.' }
    ],
    tip: 'ஒரு படைப்பைப் பற்றிப் பேச மூன்று படிகள்: விவரித்தல் (வகை, ஆசிரியர், கதைக்கரு), மதிப்பிடுதல் (நடை, பாத்திரங்கள்), தனிப்பட்ட உணர்வு.'
  },
  objectives: [
    'இலக்கிய வகைகளையும் அவற்றின் கூறுகளையும் பெயரிடுதல் (un roman, une nouvelle, un essai, l’intrigue, un personnage).',
    'கலைகளையும் படைப்புகளையும் விவரித்தல் (la peinture, la sculpture, le cinéma, une œuvre d’art, un chef-d’œuvre).',
    'ஒரு படைப்பை விமர்சித்துத் தனிப்பட்ட கருத்தைச் சொல்லுதல் (L’intrigue est captivante, Le style est sobre, Cette œuvre m’a touché).'
  ],
  details: [
    {
      title: 'இலக்கியம்',
      ta: 'இலக்கிய வகைகள்: நாவல், சிறுகதை, கவிதை, நாடகம், சிந்தனைக் கட்டுரை நூல், சுயசரிதை (பிரெஞ்சுப் பெயர்கள் விதிகள் பகுதியில்). ஒரு கதையின் கூறுகள்: ஆசிரியர், கதைசொல்லி, முக்கியக் கதாபாத்திரம், கதைக்கரு, முடிவு. கவனம்: "une nouvelle" என்ற சொல் சூழலைப் பொறுத்து "ஒரு செய்தி" அல்லது "ஒரு சிறுகதை". பிரெஞ்சு இலக்கியத்தில் விக்டர் ஹியூகோ, கமு போன்றோர் உலகப் புகழ் பெற்றவர்கள்; தமிழ் இலக்கியத்தின் சில படைப்புகள் பிரெஞ்சிலும் மொழிபெயர்க்கப்பட்டுள்ளன.'
    },
    {
      title: 'கலைகள்',
      ta: 'கலைகள்: ஓவியம், சிற்பம், புகைப்படம், இசை, நடனம், சினிமா. பிரெஞ்சில் சினிமா "ஏழாவது கலை" என்று அழைக்கப்படுகிறது. ஒரு படைப்பு "une œuvre"; ஒரு கலைஞரின் சிறந்த, தலைசிறந்த படைப்பு "un chef-d’œuvre" (பன்மையில் முதல் சொல் மட்டும் மாறுகிறது). ஓவியரின் தொழில், சிற்பியின் தொழில் ஆகியவற்றுக்கும் தனிச் சொற்கள் உள்ளன. பிரான்சின் அருங்காட்சியகங்களில் உலகின் புகழ்பெற்ற பல படைப்புகள் உள்ளன.'
    },
    {
      title: 'விமர்சனம் செய்தல்',
      ta: 'ஒரு படைப்பைப் பற்றிப் பேச மூன்று படிகள். முதலில் விவரித்தல்: இது யாருடைய, எந்த வகைப் படைப்பு, கதைக்கரு என்ன. பின் மதிப்பிடுதல்: கதைக்கரு ஈர்க்கக்கூடியதா, நடை எளிமையானதா அல்லது கவித்துவமானதா, பாத்திரங்கள் நம்பும்படியானவையா. இறுதியில் தனிப்பட்ட உணர்வு: இந்தப் படைப்பு என்னை ஆழமாகத் தொட்டது, அல்லது என்னை ஏமாற்றியது. நுணுக்கமான மதிப்பீடு வலுவானது: "நடை அழகானது, ஆனால் முடிவு எதிர்பார்க்கக்கூடியது".'
    }
  ],
  rules: [
    { fr: 'un roman · une nouvelle · un poème / la poésie · une pièce de théâtre · un essai · une autobiographie', ta: 'இலக்கிய வகைகள்' },
    { fr: 'un auteur · un narrateur · un personnage (principal) · l’intrigue · le dénouement', ta: 'கதையின் கூறுகள்' },
    { fr: 'la peinture · la sculpture · la photographie · le cinéma (le septième art) · une œuvre d’art · un chef-d’œuvre', ta: 'கலைகள்' },
    { fr: 'L’intrigue est captivante / prévisible. · Le style est sobre / lyrique. · Cette œuvre m’a profondément touché(e).', ta: 'விமர்சனம்' }
  ],
  formation: [
    { pattern: 'Si + qualité, + défaut (nuance)', ta: 'Si le style est magnifique, la fin reste un peu prévisible.' },
    { pattern: 'Ce + œuvre + m’a + adverbe + participe', ta: 'Ce film m’a profondément ému.' }
  ],
  examples: [
    { fr: 'Ce roman raconte l’histoire d’une famille sur trois générations.', ta: 'இந்த நாவல் மூன்று தலைமுறைகளாக ஒரு குடும்பத்தின் கதையைச் சொல்கிறது.' },
    { fr: 'J’ai lu un recueil de nouvelles de cet auteur.', ta: 'இந்த ஆசிரியரின் சிறுகதைத் தொகுப்பைப் படித்தேன்.' },
    { fr: 'Le personnage principal est une jeune infirmière.', ta: 'முக்கியக் கதாபாத்திரம் ஓர் இளம் செவிலியர்.' },
    { fr: 'L’intrigue est captivante du début à la fin.', ta: 'கதைக்கரு தொடக்கம் முதல் இறுதி வரை ஈர்க்கக்கூடியது.' },
    { fr: 'Ce tableau est considéré comme un chef-d’œuvre.', ta: 'இந்த ஓவியம் ஒரு தலைசிறந்த படைப்பாகக் கருதப்படுகிறது.' },
    { fr: 'Le style de l’auteur est sobre mais efficace.', ta: 'ஆசிரியரின் நடை எளிமையானது, ஆனால் பயனுள்ளது.' },
    { fr: 'Si les acteurs sont excellents, la fin reste prévisible.', ta: 'நடிகர்கள் சிறப்பாக இருந்தாலும், முடிவு எதிர்பார்க்கக்கூடியதாகவே உள்ளது.' },
    { fr: 'Cette pièce de théâtre m’a profondément touché.', ta: 'இந்த நாடகம் என்னை ஆழமாகத் தொட்டது.' }
  ],
  comparison: {
    ta: '"nouvelle" இன் பொருள்கள்.',
    items: [
      { fr: 'une bonne nouvelle', ta: 'ஒரு நல்ல செய்தி' },
      { fr: 'un recueil de nouvelles', ta: 'சிறுகதைத் தொகுப்பு' },
      { fr: 'une nouvelle voiture', ta: 'ஒரு புதிய கார் (பெயரடை — adjectif)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Un récit court de fiction : une ___ .', options: ['nouvelle', 'roman', 'essai'], answer: 0, explanation: 'சிறுகதை → une nouvelle.' },
      { type: 'choice', prompt: 'L’histoire d’un livre : l’___ .', options: ['intrigue', 'auteur', 'œuvre'], answer: 0, explanation: 'கதைக்கரு → l’intrigue.' },
      { type: 'choice', prompt: 'Le septième art, c’est…', options: ['le cinéma', 'la peinture', 'la danse'], answer: 0, explanation: 'சினிமா.' },
      { type: 'choice', prompt: 'Une œuvre exceptionnelle : un ___ .', options: ['chef-d’œuvre', 'chef d’œuvre', 'chefs-œuvre'], answer: 0, explanation: 'சரியான வடிவம்: un chef-d’œuvre.' }
    ],
    medium: [
      { type: 'fill', prompt: 'le personnage ___ (முக்கிய)', answer: 'principal', explanation: 'சரியான வடிவம்: le personnage principal.' },
      { type: 'fill', prompt: 'une pièce de ___ (நாடகம்)', answer: 'théâtre', explanation: 'சரியான வடிவம்: une pièce de théâtre.' },
      { type: 'fill', prompt: 'Cette œuvre m’a ___ touché. (ஆழமாக)', answer: 'profondément', explanation: 'சரியான வடிவம்: profondément.' },
      { type: 'fill', prompt: 'La fin est ___ . (எதிர்பார்க்கக்கூடிய)', answer: 'prévisible', explanation: 'சரியான வடிவம்: prévisible.' }
    ],
    hard: [
      { type: 'fix', prompt: 'J’ai lu un nouvel de Maupassant.', answer: 'J’ai lu une nouvelle de Maupassant.', accept: ["J'ai lu une nouvelle de Maupassant."], explanation: 'சரியான வடிவம்: une nouvelle.' },
      { type: 'fix', prompt: 'Ce sont des chef-d’œuvres.', answer: 'Ce sont des chefs-d’œuvre.', accept: ["Ce sont des chefs-d'œuvre."], explanation: 'பன்மை → chefs-d’œuvre.' },
      { type: 'translate', prompt: 'இந்த நாடகம் என்னை ஆழமாகத் தொட்டது.', answer: 'Cette pièce de théâtre m’a profondément touché.', accept: ["Cette pièce de théâtre m'a profondément touché.", 'Cette pièce de théâtre m’a profondément touchée.', "Cette pièce de théâtre m'a profondément touchée.", 'Cette pièce m’a profondément touché.', "Cette pièce m'a profondément touché."], explanation: 'சரியான வடிவம்: m’a profondément touché(e).' },
      { type: 'translate', prompt: 'கதைக்கரு தொடக்கம் முதல் இறுதி வரை ஈர்க்கக்கூடியது.', answer: 'L’intrigue est captivante du début à la fin.', accept: ["L'intrigue est captivante du début à la fin."], explanation: 'சரியான வடிவம்: captivante.' }
    ]
  },
  summary: [
    'un roman, une nouvelle (சிறுகதை / செய்தி), un essai, une pièce de théâtre, l’intrigue, un personnage.',
    'la peinture, la sculpture, le cinéma (le septième art), une œuvre, un chef-d’œuvre.',
    'விமர்சனம்: விவரித்தல் → மதிப்பிடுதல் → தனிப்பட்ட உணர்வு; Si…, … (நுணுக்கம்).'
  ],
  conversationTips: [
    { fr: 'Tu lis quoi en ce moment ?', ta: 'இப்போது என்ன படிக்கிறாய்?' },
    { fr: 'Je te le conseille vivement !', ta: 'அதை உனக்கு மிகவும் பரிந்துரைக்கிறேன்!' },
    { fr: 'Sans te révéler la fin…', ta: 'முடிவைச் சொல்லாமல்…' }
  ]
};

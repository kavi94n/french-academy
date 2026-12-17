// Leçon B2-25 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "நேரம் இல்லாததால்", "அதனால்தான்", "… அளவுக்கு" என்று காரண விளைவுகளை விகுதிகளால் சொல்கிறோம். பிரெஞ்சு B2 நிலையில் நுணுக்கமான இணைப்புகள் தேவை: faute de (ஏதாவது இல்லாததால்), sous prétexte que (சாக்குச் சொல்லி), d’où + பெயர்ச்சொல் (அதனால்தான்), à tel point que (… அளவுக்கு). ஒவ்வொன்றுக்கும் தனி அமைப்பு உண்டு.',
    mistakes: [
      { wrong: 'Faute du temps, je n’ai pas fini.', right: 'Faute de temps, je n’ai pas fini.', why: 'faute de + சுட்டிடைச்சொல் இல்லாத பெயர்ச்சொல்.' },
      { wrong: 'Il y avait une grève, d’où il est en retard.', right: 'Il y avait une grève, d’où son retard.', why: 'd’où + பெயர்ச்சொல்.' },
      { wrong: 'Il a tellement travaillé qu’il est tombé malade beaucoup.', right: 'Il a tellement travaillé qu’il est tombé malade.', why: 'tellement… que ஏற்கெனவே அளவைக் காட்டுகிறது.' }
    ],
    tip: '"sous prétexte que" எப்போதும் சந்தேகத்தைக் காட்டுகிறது: சொல்லப்பட்ட காரணம் உண்மையானது அல்ல என்று பேசுபவர் நினைக்கிறார்.'
  },
  objectives: [
    'நுணுக்கமான காரண இணைப்புகளைப் பயன்படுத்துதல் (faute de, par manque de, du fait de, sous prétexte que, d’autant plus que).',
    'விளைவைக் குறிக்கும் இணைப்புகளைப் பயன்படுத்துதல் (d’où, de sorte que, si bien que, à tel point que, tellement… que).',
    'ஒவ்வொரு இணைப்புக்குப் பின் வரும் அமைப்பைச் சரியாக அமைத்தல் (+ பெயர்ச்சொல் / + வாக்கியம்).'
  ],
  details: [
    {
      title: 'நுணுக்கமான காரணம்',
      ta: 'B2 நிலையில் காரணத்தின் தன்மையைக் காட்டும் இணைப்புகள் தேவை. ஏதாவது இல்லாததால்: "faute de", "par manque de", அதன் பின் சுட்டிடைச்சொல் இல்லாத பெயர்ச்சொல் (நேரம் இல்லாததால்). முறையான நடையில் ஒரு உண்மையான காரணம்: "du fait de". சொல்லப்பட்ட காரணத்தை நம்பாதபோது: "sous prétexte que" (… என்ற சாக்கில்). ஏற்கெனவே உள்ள காரணத்துக்கு மேலும் வலுச் சேர்க்க: "d’autant plus que" (… என்பதால் இன்னும் அதிகமாக). இவை உங்கள் வாதத்துக்குத் துல்லியம் தருகின்றன.'
    },
    {
      title: 'விளைவு',
      ta: 'விளைவைச் சொல்ல: "d’où", அதன் பின் ஒரு பெயர்ச்சொல் மட்டும் (அதனால்தான் தாமதம்); முழு வாக்கியம் வராது. "de sorte que", "si bien que" ஆகியவற்றுக்குப் பின் சாதாரண வினை வடிவம். தீவிரத்தைக் காட்ட: "tellement … que", "si … que" (அவ்வளவு … ஆனதால்), "à tel point que" அல்லது "au point que" (… அளவுக்கு). தமிழில் "அழும் அளவுக்குச் சிரித்தாள்" என்பது பிரெஞ்சில் "à tel point que" கொண்டு அமைகிறது.'
    },
    {
      title: 'அமைப்பின் முக்கியத்துவம்',
      ta: 'ஒவ்வொரு இணைப்புக்கும் பின் என்ன வருகிறது என்பதைக் கவனமாக நினைவில் வையுங்கள்: சில பெயர்ச்சொல்லை மட்டும் ஏற்கின்றன, சில முழு வாக்கியத்தை ஏற்கின்றன (விதிகள் பகுதியில் வகைப்படுத்தப்பட்டுள்ளன). "faute de" க்குப் பின் அடிப்படை வினையும் வரலாம்: "பணம் கண்டுபிடிக்க முடியாததால்". B2 எழுத்துத் தேர்வில் ஒரே "parce que", "donc" ஐத் திரும்பத் திரும்பப் பயன்படுத்தாமல் இந்த இணைப்புகளைப் பயன்படுத்துவது சொல்வளத்தைக் காட்டி மதிப்பெண் பெற்றுத் தருகிறது.'
    }
  ],
  rules: [
    { fr: 'faute de · par manque de · du fait de · en raison de + nom (sans article après faute de)', ta: 'காரணம் + பெயர்ச்சொல்' },
    { fr: 'sous prétexte que · d’autant plus que · étant donné que + indicatif', ta: 'காரணம் + வாக்கியம்' },
    { fr: 'd’où + nom · de sorte que · si bien que + indicatif', ta: 'விளைவு' },
    { fr: 'tellement / si + adjectif… que · à tel point que · au point que', ta: 'தீவிரம்' }
  ],
  formation: [
    { pattern: 'Faute de + nom (sans article), + conséquence', ta: 'Faute d’argent, il a renoncé au voyage.' },
    { pattern: 'fait, d’où + nom', ta: 'Le train a eu un problème, d’où notre retard.' }
  ],
  examples: [
    { fr: 'Faute de temps, je n’ai pas pu finir.', ta: 'நேரம் இல்லாததால் முடிக்க முடியவில்லை.' },
    { fr: 'Faute d’argent, il a renoncé au voyage.', ta: 'பணம் இல்லாததால் அவன் பயணத்தைக் கைவிட்டான்.' },
    { fr: 'Il est parti sous prétexte qu’il était malade.', ta: 'உடம்பு சரியில்லை என்ற சாக்கில் அவன் கிளம்பினான்.' },
    { fr: 'Je suis d’autant plus content que je ne l’attendais pas.', ta: 'நான் எதிர்பார்க்காததால் இன்னும் அதிக மகிழ்ச்சியாக இருக்கிறேன்.' },
    { fr: 'Il y avait une grève, d’où le retard.', ta: 'வேலைநிறுத்தம் இருந்தது, அதனால்தான் தாமதம்.' },
    { fr: 'Il a plu toute la nuit, si bien que la route était inondée.', ta: 'இரவு முழுவதும் மழை பெய்ததால் சாலை வெள்ளத்தில் மூழ்கியது.' },
    { fr: 'Elle a ri à tel point qu’elle a pleuré.', ta: 'அழும் அளவுக்கு அவள் சிரித்தாள்.' },
    { fr: 'Il était si fatigué qu’il s’est endormi au travail.', ta: 'அவ்வளவு களைப்பாக இருந்ததால் அவன் வேலையிலேயே தூங்கிவிட்டான்.' }
  ],
  comparison: {
    ta: 'காரணத்தின் நுணுக்கம்.',
    items: [
      { fr: 'parce qu’il était malade', ta: 'நடுநிலையான காரணம்' },
      { fr: 'sous prétexte qu’il était malade', ta: 'சந்தேகம்: உண்மையான காரணம் இல்லை' },
      { fr: 'faute de temps / par manque de temps', ta: 'ஏதாவது இல்லாததால்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '___ temps, je n’ai pas fini.', options: ['Faute de', 'Faute du', 'D’où'], answer: 0, explanation: 'faute de + சுட்டிடைச்சொல் இல்லை.' },
      { type: 'choice', prompt: 'Il y avait des bouchons, ___ mon retard.', options: ['d’où', 'donc', 'parce que'], answer: 0, explanation: 'd’où + பெயர்ச்சொல்.' },
      { type: 'choice', prompt: 'Il ne vient pas, ___ qu’il est fatigué. (சந்தேகம்)', options: ['sous prétexte', 'faute', 'd’où'], answer: 0, explanation: 'சரியான வடிவம்: sous prétexte que.' },
      { type: 'choice', prompt: 'Elle a ri à ___ point qu’elle a pleuré.', options: ['tel', 'tant', 'si'], answer: 0, explanation: 'சரியான வடிவம்: à tel point que.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Faute ___ argent, il a renoncé. (de + உயிர்)', answer: 'd’', accept: ["d'"], explanation: 'சரியான வடிவம்: faute d’argent.' },
      { type: 'fill', prompt: 'Il a plu, si ___ que la route était inondée.', answer: 'bien', explanation: 'சரியான வடிவம்: si bien que.' },
      { type: 'fill', prompt: 'Je suis d’autant ___ content que c’est une surprise.', answer: 'plus', explanation: 'சரியான வடிவம்: d’autant plus que.' },
      { type: 'fill', prompt: 'Il était ___ fatigué qu’il s’est endormi. (அவ்வளவு)', answer: 'si', accept: ['tellement'], explanation: 'சரியான வடிவம்: si / tellement… que.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Faute du temps, nous avons annulé.', answer: 'Faute de temps, nous avons annulé.', explanation: 'faute de + சுட்டிடைச்சொல் இல்லை.' },
      { type: 'fix', prompt: 'Il y avait une grève, d’où nous sommes arrivés en retard.', answer: 'Il y avait une grève, d’où notre retard.', accept: ["Il y avait une grève, d'où notre retard.", 'Il y avait une grève, si bien que nous sommes arrivés en retard.'], explanation: 'd’où + பெயர்ச்சொல், அல்லது si bien que + வாக்கியம்.' },
      { type: 'translate', prompt: 'உடம்பு சரியில்லை என்ற சாக்கில் அவன் கிளம்பினான்.', answer: 'Il est parti sous prétexte qu’il était malade.', accept: ["Il est parti sous prétexte qu'il était malade."], explanation: 'சரியான வடிவம்: sous prétexte que.' },
      { type: 'translate', prompt: 'அழும் அளவுக்கு அவள் சிரித்தாள்.', answer: 'Elle a ri à tel point qu’elle a pleuré.', accept: ["Elle a ri à tel point qu'elle a pleuré.", 'Elle a tellement ri qu’elle a pleuré.', "Elle a tellement ri qu'elle a pleuré."], explanation: 'சரியான வடிவம்: à tel point que / tellement… que.' }
    ]
  },
  summary: [
    'faute de / par manque de / du fait de + பெயர்ச்சொல்; sous prétexte que, d’autant plus que + வாக்கியம்.',
    'd’où + பெயர்ச்சொல்; de sorte que, si bien que + வாக்கியம்.',
    'tellement / si… que, à tel point que (தீவிரம்).'
  ],
  conversationTips: [
    { fr: 'Faute de mieux, on fera comme ça.', ta: 'வேறு வழி இல்லாததால் இப்படியே செய்வோம்.' },
    { fr: 'Ah, d’où ton air fatigué !', ta: 'ஓ, அதனால்தான் நீ களைப்பாகத் தெரிகிறாய்!' },
    { fr: 'Il ne vient jamais, sous prétexte qu’il est occupé.', ta: 'வேலை இருக்கிறது என்ற சாக்கில் அவன் ஒருபோதும் வருவதில்லை.' }
  ]
};

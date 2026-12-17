// Leçon A1-18 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் பன்மை "-கள்" என்று தெளிவாகக் கேட்கும் (புத்தகங்கள்). பிரெஞ்சில் பன்மைக்கான -s பெரும்பாலும் எழுத்தில் மட்டுமே; உச்சரிப்பில் கேட்பதில்லை. எனவே article (le / les, un / des) தான் ஒருமையா பன்மையா என்பதைக் காதுக்குக் காட்டுகிறது.',
    mistakes: [
      { wrong: 'des journals', right: 'des journaux', why: '-al → -aux.' },
      { wrong: 'des gâteaus', right: 'des gâteaux', why: '-eau → -eaux.' },
      { wrong: 'les livres → « லிவ்ரெஸ் »', right: 'les livres → « லே லிவ்ர் »', why: 'பன்மை -s ஒலிக்காது; les தான் பன்மையைக் காட்டுகிறது.' }
    ],
    tip: 'பேசும்போது le / les வேறுபாட்டைத் தெளிவாக உச்சரியுங்கள்: "லு", "லே".'
  },
  objectives: [
    'பெயர்ச்சொல்லின் பன்மையை -s சேர்த்து உருவாக்குதல்.',
    '-eau, -eu, -al போன்ற சிறப்பு முடிவுகளின் பன்மையை எழுதுதல்.',
    'உச்சரிப்பில் article மூலம் ஒருமை, பன்மையை வேறுபடுத்துதல்.'
  ],
  details: [
    {
      title: 'பொது விதி: -s',
      ta: 'பெரும்பாலான பெயர்ச்சொற்களுக்குப் பன்மையில் இறுதியில் -s சேர்க்கப்படுகிறது: un livre → des livres, une table → des tables. இந்த -s ஒலிப்பதில்லை: "livre", "livres" இரண்டும் ஒரே மாதிரி ஒலிக்கின்றன. எனவே பேச்சில் article தான் முக்கியம்: le livre ("லு"), les livres ("லே"). -s, -x, -z-இல் ஏற்கெனவே முடியும் சொற்கள் மாறுவதில்லை: un bus → des bus, un prix → des prix.'
    },
    {
      title: 'சிறப்பு முடிவுகள்',
      ta: 'சில முடிவுகளுக்கு s-க்குப் பதிலாக x சேர்க்கப்படுகிறது: un gâteau, des gâteaux. al என்று முடியும் சொற்கள் பன்மையில் aux ஆகின்றன: un journal, des journaux. கண் என்ற சொல் பன்மையில் முழுவதும் மாறுகிறது: un œil, des yeux. இந்தச் சிறப்பு வடிவங்கள் குறைவானவை, ஆனால் அன்றாடம் அடிக்கடி வருகின்றன; எனவே இவற்றைத் தனியாக மனப்பாடம் செய்து, வாக்கியங்களில் பயன்படுத்திப் பழகுங்கள்.'
    },
    {
      title: 'பன்மை மட்டுமே உள்ள சொற்கள்',
      ta: 'சில சொற்கள் பிரெஞ்சில் எப்போதும் பன்மையில் வருகின்றன, தமிழில் ஒருமையாக இருந்தாலும்: les vacances (விடுமுறை), les toilettes (கழிப்பறை), les gens (மக்கள்). மாறாக, "des cheveux" (தலைமுடி) பன்மை, ஆனால் தமிழில் "முடி" ஒருமை. இவற்றை வாக்கியங்களுடன் சேர்த்துக் கற்றுக்கொள்ளுங்கள்.'
    }
  ],
  rules: [
    { fr: 'nom + s : un livre → des livres', ta: 'பொது விதி — -s ஒலிக்காது' },
    { fr: '-s, -x, -z : pas de changement (un bus → des bus)', ta: 'மாற்றம் இல்லை' },
    { fr: '-eau, -eu → + x : gâteaux, jeux', ta: '-x சேர்க்கவும்' },
    { fr: '-al → -aux : journal → journaux ; œil → yeux', ta: 'சிறப்பு மாற்றங்கள்' }
  ],
  formation: [
    { pattern: 'le / la / l’ → les · un / une → des', ta: 'article-உம் பன்மைக்கு மாறுகிறது → le jeu → les jeux' },
    { pattern: 'les / des + voyelle : liaison en « z »', ta: 'les amis, des enfants — s-ஐ z போல இணைத்துச் சொல்லுங்கள்' }
  ],
  examples: [
    { fr: 'J’achète des livres pour mes enfants.', ta: 'என் பிள்ளைகளுக்காகப் புத்தகங்கள் வாங்குகிறேன்.' },
    { fr: 'Les bus sont en retard.', ta: 'பேருந்துகள் தாமதமாக வருகின்றன.' },
    { fr: 'Elle prépare des gâteaux.', ta: 'அவள் கேக்குகள் தயாரிக்கிறாள்.' },
    { fr: 'Les enfants aiment les jeux.', ta: 'குழந்தைகளுக்கு விளையாட்டுகள் பிடிக்கும்.' },
    { fr: 'Je lis deux journaux.', ta: 'நான் இரண்டு செய்தித்தாள்கள் படிக்கிறேன்.' },
    { fr: 'Il a les yeux noirs.', ta: 'அவனுக்குக் கருப்புக் கண்கள்.' },
    { fr: 'Les vacances commencent demain.', ta: 'விடுமுறை நாளை தொடங்குகிறது.' },
    { fr: 'Les gens sont gentils ici.', ta: 'இங்கே மக்கள் அன்பானவர்கள்.' }
  ],
  comparison: {
    ta: 'எழுத்தில் -s, -x மூலம் பன்மை தெரியும்; உச்சரிப்பில் article மூலம் மட்டுமே தெரியும்.',
    items: [
      { fr: 'le livre · les livres', ta: '"லு லிவ்ர்" / "லே லிவ்ர்" — article மட்டுமே வேறு' },
      { fr: 'un journal · des journaux', ta: 'இங்கே சொல்லும் ஒலியும் மாறுகிறது' },
      { fr: 'les vacances', ta: 'பிரெஞ்சில் பன்மை, தமிழில் ஒருமை (விடுமுறை)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'un livre → des ___', options: ['livre', 'livres', 'livrex'], answer: 1, explanation: 'பொது விதி: -s சேர்க்கவும்.' },
      { type: 'choice', prompt: 'un gâteau → des ___', options: ['gâteaus', 'gâteaux', 'gâteau'], answer: 1, explanation: '-eau முடிவுக்குப் பன்மையில் x: gâteaux.' },
      { type: 'choice', prompt: 'un journal → des ___', options: ['journals', 'journaux', 'journales'], answer: 1, explanation: '-al முடிவு பன்மையில் -aux ஆகிறது.' },
      { type: 'choice', prompt: 'un bus → des ___', options: ['bus', 'buss', 'busx'], answer: 0, explanation: '-s-இல் முடியும் சொல் மாறாது.' }
    ],
    medium: [
      { type: 'fill', prompt: 'un jeu → des ___', answer: 'jeux', explanation: '-eu முடிவுக்குப் பன்மையில் x: jeux.' },
      { type: 'fill', prompt: 'un œil → des ___', answer: 'yeux', explanation: 'முழுவதும் மாறும் சொல்: des yeux.' },
      { type: 'fill', prompt: 'un cheval → des ___', answer: 'chevaux', explanation: '-al முடிவு பன்மையில் -aux ஆகிறது.' },
      { type: 'fill', prompt: 'le prix → les ___', answer: 'prix', explanation: '-x-இல் முடியும் சொல் மாறாது.' }
    ],
    hard: [
      { type: 'fix', prompt: 'J’ai deux chevals.', answer: 'J’ai deux chevaux.', explanation: '-al முடிவு பன்மையில் -aux: chevaux.' },
      { type: 'fix', prompt: 'Le vacances commencent.', answer: 'Les vacances commencent.', explanation: 'vacances எப்போதும் பன்மை → les.' },
      { type: 'translate', prompt: 'குழந்தைகள் தோட்டத்தில் இருக்கிறார்கள்.', answer: 'Les enfants sont dans le jardin.', explanation: 'பன்மை → les enfants ; être → sont.' },
      { type: 'translate', prompt: 'அவளுக்கு நீலக் கண்கள்.', answer: 'Elle a les yeux bleus.', explanation: 'கண்கள் = les yeux ; நிறமும் பன்மை: bleus.' }
    ]
  },
  summary: [
    'பன்மை = -s (ஒலிக்காது); -s, -x, -z மாறாது.',
    '-eau, -eu → -x ; -al → -aux ; œil → yeux.',
    'பேச்சில் article (le / les, un / des) தான் பன்மையைக் காட்டுகிறது.'
  ],
  conversationTips: [
    { fr: 'Deux cafés, s’il vous plaît.', ta: 'கடையில் எண்ணிக்கையுடன் கேட்க: பன்மை -s எழுத்தில் மட்டும்.' },
    { fr: 'Où sont les toilettes ?', ta: 'toilettes எப்போதும் பன்மை: sont.' },
    { fr: 'Bonnes vacances !', ta: 'விடுமுறைக்கு முன் வாழ்த்த.' }
  ]
};

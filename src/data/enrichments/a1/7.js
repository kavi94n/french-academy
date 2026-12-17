// Leçon A1-7 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  objectives: [
    'le, la, l’, les ஆகிய article-களைப் பெயர்ச்சொல்லின் பால், எண்ணுக்கு ஏற்பத் தேர்ந்தெடுத்தல்.',
    'தெரிந்த ஒரு பொருளையும் பொதுவான விருப்பத்தையும் (J’aime le thé) le, la, les கொண்டு சொல்லுதல்.',
    'உயிரெழுத்து அல்லது ஊமை h-க்கு முன் l’ பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'article என்றால் என்ன?',
      ta: 'பிரெஞ்சில் பெயர்ச்சொல்லுக்கு முன் வரும் சிறு சொல் article எனப்படும். தமிழில் இதற்கு நேரான சொல் இல்லை: "புத்தகம்" என்று மட்டும் சொல்லலாம். பிரெஞ்சில் பெயர்ச்சொல் பெரும்பாலும் தனியாக வராது: "livre" அல்ல, "le livre" (அந்தப் புத்தகம்) அல்லது "un livre" (ஒரு புத்தகம்). article பெயர்ச்சொல்லின் பாலையும் (ஆண்பால், பெண்பால்) எண்ணையும் (ஒருமை, பன்மை) காட்டுகிறது.'
    },
    {
      title: 'le, la, les எப்போது?',
      ta: 'பேசுபவருக்கும் கேட்பவருக்கும் தெரிந்த ஒன்றைக் குறிக்க: "Le livre est sur la table" (அந்தப் புத்தகம் மேசையின் மேல் இருக்கிறது). ஒன்றே ஒன்று உள்ள பொருளுக்கும்: le soleil (சூரியன்), la lune (நிலா). ஒன்றைப் பொதுவாகப் பிடிக்கும் அல்லது பிடிக்காது என்று சொல்லும்போதும் le, la, les: "J’aime le café", "Je n’aime pas les chats". தமிழில் "எனக்குக் காபி பிடிக்கும்" என்பதில் article இல்லை; பிரெஞ்சில் அது கட்டாயம்.'
    },
    {
      title: 'l’ மற்றும் les',
      ta: 'உயிரெழுத்தில் (a, e, i, o, u) அல்லது ஊமை h-இல் தொடங்கும் சொல்லுக்கு முன் le, la இரண்டும் l’ ஆகின்றன: l’arbre, l’école, l’hôtel. அப்போது சொல்லின் பால் தெரியாது; எனவே புதிய சொல்லை "un arbre", "une école" என்று பாலுடன் சேர்த்துக் கற்றுக்கொள்ளுங்கள். பன்மையில் ஆண்பால், பெண்பால் இரண்டுக்கும் les: les livres, les tables. les-க்குப் பின் உயிரெழுத்து வந்தால் s ஒலியை z போல இணைத்துச் சொல்லுங்கள்: les enfants.'
    }
  ],
  rules: [
    { fr: 'le + nom masculin singulier : le livre', ta: 'ஆண்பால் ஒருமை' },
    { fr: 'la + nom féminin singulier : la maison', ta: 'பெண்பால் ஒருமை' },
    { fr: 'l’ + voyelle ou h muet : l’école, l’hôtel', ta: 'உயிரெழுத்து அல்லது ஊமை h-க்கு முன்' },
    { fr: 'les + nom pluriel (masculin ou féminin) : les livres, les maisons', ta: 'பன்மை — இரு பாலுக்கும் ஒன்றே' }
  ],
  formation: [
    { pattern: 'le / la / l’ / les + nom', ta: 'article + பெயர்ச்சொல் → le chat, la porte, l’ami, les amis' },
    { pattern: 'aimer / adorer / détester + le / la / les + nom', ta: 'பொதுவான விருப்பம் → J’aime la musique.' }
  ],
  examples: [
    { fr: 'Le chat dort.', ta: 'பூனை தூங்குகிறது.' },
    { fr: 'La porte est ouverte.', ta: 'கதவு திறந்திருக்கிறது.' },
    { fr: 'L’école est fermée le dimanche.', ta: 'ஞாயிற்றுக்கிழமை பள்ளி மூடியிருக்கும்.' },
    { fr: 'Les enfants jouent dans le jardin.', ta: 'குழந்தைகள் தோட்டத்தில் விளையாடுகிறார்கள்.' },
    { fr: 'J’aime le riz et les légumes.', ta: 'எனக்குச் சோறும் காய்கறிகளும் பிடிக்கும்.' },
    { fr: 'Le soleil est chaud.', ta: 'சூரியன் சூடாக இருக்கிறது.' },
    { fr: 'L’hôtel est près de la gare.', ta: 'விடுதி ரயில் நிலையத்துக்கு அருகில் இருக்கிறது.' },
    { fr: 'Elle n’aime pas les chiens.', ta: 'அவளுக்கு நாய்கள் பிடிக்காது.' }
  ],
  comparison: {
    ta: 'le, la, les = தெரிந்த ஒன்று அல்லது பொதுவான விருப்பம்; un, une, des = முதல் முறையாகக் குறிப்பிடப்படும் ஒன்று (பாடம் A1-15).',
    items: [
      { fr: 'J’ai un livre. Le livre est rouge.', ta: 'முதலில் un (புதிது), பிறகு le (இப்போது தெரிந்தது)' },
      { fr: 'J’aime le café.', ta: 'பொதுவான விருப்பம் → le' },
      { fr: 'Je bois un café.', ta: 'ஒரு கோப்பை காபி → un' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '___ maison est grande.', options: ['Le', 'La', 'Les'], answer: 1, explanation: 'maison பெண்பால் ஒருமை → la.' },
      { type: 'choice', prompt: '___ enfants sont à l’école.', options: ['Le', 'La', 'Les'], answer: 2, explanation: 'enfants பன்மை → les.' },
      { type: 'choice', prompt: '___ arbre est vert.', options: ['Le', 'La', 'L’'], answer: 2, explanation: 'arbre உயிரெழுத்தில் தொடங்குகிறது → l’arbre.' },
      { type: 'choice', prompt: 'J’aime ___ musique.', options: ['la', 'une', 'de'], answer: 0, explanation: 'பொதுவான விருப்பத்துக்கு le, la, les ; musique பெண்பால் → la.' }
    ],
    medium: [
      { type: 'fill', prompt: '___ soleil est chaud.', answer: 'Le', explanation: 'soleil ஆண்பால், ஒன்றே ஒன்று → le.' },
      { type: 'fill', prompt: '___ hôtel est cher.', answer: 'L’', explanation: 'hôtel-இல் h ஒலிக்காது (ஊமை h) → l’hôtel.' },
      { type: 'fill', prompt: 'Nous aimons ___ fleurs.', answer: 'les', explanation: 'fleurs பன்மை, பொதுவான விருப்பம் → les.' },
      { type: 'fill', prompt: '___ porte est ouverte.', answer: 'La', explanation: 'porte பெண்பால் ஒருமை → la.' }
    ],
    hard: [
      { type: 'fix', prompt: 'J’aime café.', answer: 'J’aime le café.', explanation: 'பிரெஞ்சில் article கட்டாயம்: le café.' },
      { type: 'fix', prompt: 'La école est grande.', answer: 'L’école est grande.', explanation: 'உயிரெழுத்துக்கு முன் la → l’.' },
      { type: 'translate', prompt: 'குழந்தைகள் விளையாடுகிறார்கள்.', answer: 'Les enfants jouent.', explanation: 'பன்மை → les ; jouer → ils jouent.' },
      { type: 'translate', prompt: 'எனக்குத் தேநீர் பிடிக்கும்.', answer: 'J’aime le thé.', explanation: 'பொதுவான விருப்பம் → le thé.' }
    ]
  },
  summary: [
    'le (ஆண்பால்), la (பெண்பால்), les (பன்மை) ; உயிரெழுத்து அல்லது ஊமை h-க்கு முன் l’.',
    'தெரிந்த ஒன்றுக்கும் பொதுவான விருப்பத்துக்கும் (J’aime le café) le, la, les.',
    'புதிய சொல்லை எப்போதும் article-உடன் கற்றுக்கொள்ளுங்கள்: la table, le livre.'
  ],
  conversationTips: [
    { fr: 'Où est la gare, s’il vous plaît ?', ta: 'இடம் கேட்கும்போது: ஊரில் தெரிந்த ரயில் நிலையம் → la gare.' },
    { fr: 'J’aime le cinéma et la musique.', ta: 'உங்கள் விருப்பங்களைச் சொல்ல aimer + le, la, les.' },
    { fr: 'Les toilettes, s’il vous plaît ?', ta: 'toilettes எப்போதும் பன்மை: les toilettes.' }
  ]
};

// Leçon A2-17 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "இந்த" (அருகில்), "அந்த" (தொலைவில்) தெளிவாக வேறுபடுகின்றன. பிரெஞ்சில் ce, cette இரண்டுக்கும் பொதுவானவை; வேறுபாடு தேவைப்பட்டால் -ci, -là சேர்க்கப்படுகிறது. பெயர்ச்சொல் இல்லாமல் "இது", "அது" என்று சொல்ல celui, celle (பிரதிப்பெயர்கள் — pronom) பயன்படுகின்றன.',
    mistakes: [
      { wrong: 'ce été', right: 'cet été', why: 'உயிரெழுத்துக்கு முன் ஆண்பாலில் cet.' },
      { wrong: 'Je préfère cette-là.', right: 'Je préfère celle-là.', why: 'பெயர்ச்சொல் இல்லாமல் → celle-là.' },
      { wrong: 'ce jour-ci (கடந்த காலத்தில் "அந்த நாள்")', right: 'ce jour-là', why: 'கடந்த காலத்தின் ஒரு நாள் → -là.' }
    ],
    tip: 'கடையில் இரண்டு பொருட்களைக் காட்டி "celui-ci ou celui-là ?" என்று கேட்டுப் பழகுங்கள்.'
  },
  objectives: [
    '-ci, -là கொண்டு இரண்டு பொருட்களை வேறுபடுத்துதல்.',
    'நேரச் சொற்களில் சுட்டுச் சொற்களைப் பயன்படுத்துதல் (cette semaine, ce jour-là).',
    'celui, celle, ceux, celles ஆகிய சுட்டுப் பிரதிப்பெயர்களைப் (pronom) பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: '-ci, -là: இந்த, அந்த',
      ta: 'A1-இல் (பாடம் A1-23) ce, cet, cette, ces வடிவங்களைக் கற்றோம். இரண்டு பொருட்களை ஒப்பிடும்போது பெயர்ச்சொல்லுக்குப் பின் -ci (அருகில் உள்ளது) அல்லது -là (தொலைவில் உள்ளது) சேர்க்கலாம்: "Je préfère cette robe-ci à cette robe-là". அன்றாடப் பேச்சில் -là அதிகம் கேட்கும், அருகில் இருந்தாலும் கூட; -ci பெரும்பாலும் வேறுபாட்டை வலியுறுத்தும்போது மட்டும் வருகிறது.'
    },
    {
      title: 'நேரத்துடன்',
      ta: 'சுட்டுச் சொல் + நேரச் சொல் = நிகழ்காலத்தில் "இன்று" அல்லது "இந்த": இன்று காலை, இன்று பிற்பகல், இந்தக் கோடை, இந்த வாரம், இந்த ஆண்டு. கடந்த காலக் கதையில் ஒரு குறிப்பிட்ட நாளைக் குறிக்க -là சேர்க்கப்படுகிறது: "ce jour-là" (அந்த நாளில்), "à ce moment-là" (அந்த நேரத்தில்), "cette année-là" (அந்த ஆண்டு). கதை சொல்லும்போது இவை மிகவும் பயனுள்ளவை.'
    },
    {
      title: 'சுட்டுப் பிரதிப்பெயர்கள் (pronom)',
      ta: 'பெயர்ச்சொல்லை மீண்டும் சொல்லாமல் இருக்க சுட்டுப் பிரதிப்பெயர்கள் (pronom) பயன்படுகின்றன: ஆண்பால் ஒருமை celui, பெண்பால் ஒருமை celle, ஆண்பால் பன்மை ceux, பெண்பால் பன்மை celles. இவை தனியாக வருவதில்லை: -ci / -là உடன் ("celui-ci", இது), de உடன் ("celle de ma sœur", என் சகோதரியுடையது), அல்லது qui / que உடன் ("celui qui parle", பேசுபவர்). கடைகளில் இவை அடிக்கடி கேட்கும்.'
    }
  ],
  rules: [
    { fr: 'ce / cet / cette / ces + nom + -ci / -là', ta: 'இந்த / அந்த' },
    { fr: 'ce matin · cet été · cette semaine · ce jour-là · à ce moment-là', ta: 'நேரத்துடன்' },
    { fr: 'celui · celle · ceux · celles', ta: 'சுட்டுப் பிரதிப்பெயர்கள் (pronom)' },
    { fr: 'celui-ci / celui-là · celle de… · ceux qui…', ta: 'அவற்றின் பயன்பாடு' }
  ],
  formation: [
    { pattern: 'Je préfère + ce + nom + -ci à + ce + nom + -là.', ta: 'Je préfère ce pull-ci à ce pull-là.' },
    { pattern: 'pronom démonstratif + de + nom', ta: 'Ce n’est pas ma voiture, c’est celle de mon frère.' }
  ],
  examples: [
    { fr: 'Tu préfères cette veste-ci ou cette veste-là ?', ta: 'இந்த மேல்சட்டையா அந்த மேல்சட்டையா உனக்குப் பிடிக்கும்?' },
    { fr: 'Cet été, nous allons au Sri Lanka.', ta: 'இந்தக் கோடையில் நாங்கள் இலங்கைக்குப் போகிறோம்.' },
    { fr: 'Ce jour-là, il pleuvait beaucoup.', ta: 'அந்த நாளில் நிறைய மழை பெய்துகொண்டிருந்தது.' },
    { fr: 'À ce moment-là, le téléphone a sonné.', ta: 'அந்த நேரத்தில் தொலைபேசி ஒலித்தது.' },
    { fr: 'Quel gâteau tu veux ? — Celui-là, au chocolat.', ta: 'எந்தக் கேக் வேண்டும்? — அது, சாக்லேட் கேக்.' },
    { fr: 'Ce n’est pas mon sac, c’est celui de Priya.', ta: 'இது என் பை அல்ல, பிரியாவுடையது.' },
    { fr: 'Ceux qui veulent du thé, levez la main !', ta: 'தேநீர் வேண்டுபவர்கள் கையை உயர்த்துங்கள்!' },
    { fr: 'Cette année-là, je suis arrivé en France.', ta: 'அந்த ஆண்டுதான் நான் பிரான்ஸுக்கு வந்தேன்.' }
  ],
  comparison: {
    ta: 'சுட்டுச் சொல் (பெயர்ச்சொல்லுடன்) / சுட்டுப் பிரதிப்பெயர் (தனியாக).',
    items: [
      { fr: 'ce livre-ci', ta: 'இந்தப் புத்தகம்' },
      { fr: 'celui-ci', ta: 'இது (புத்தகம் என்று சொல்லாமல்)' },
      { fr: 'celle de ma mère', ta: 'என் அம்மாவுடையது (பெண்பால் பொருள்)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '___ hiver, il a beaucoup neigé.', options: ['Ce', 'Cet', 'Cette'], answer: 1, explanation: 'hiver ஆண்பால், ஒலிக்காத h → cet.' },
      { type: 'choice', prompt: 'Quelle robe ? — ___ -là.', options: ['Celui', 'Celle', 'Cette'], answer: 1, explanation: 'robe பெண்பால், பெயர்ச்சொல் இல்லாமல் → celle.' },
      { type: 'choice', prompt: 'Dans une histoire au passé : « ___ jour-là… »', options: ['Ce', 'Cet', 'Cette'], answer: 0, explanation: 'jour ஆண்பால் → ce jour-là.' },
      { type: 'choice', prompt: 'C’est le vélo de Paul ? — Non, c’est ___ de Marc.', options: ['celui', 'celle', 'ceux'], answer: 0, explanation: 'vélo ஆண்பால் ஒருமை → celui.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Je préfère ces chaussures-___ . (அந்த)', answer: 'là', explanation: 'தொலைவில் → -là.' },
      { type: 'fill', prompt: '___ qui arrivent en retard attendent dehors. (அவர்கள், ஆண்பால் பன்மை)', answer: 'Ceux', explanation: 'ஆண்பால் பன்மை → ceux.' },
      { type: 'fill', prompt: 'À ce moment-___ , j’ai compris.', answer: 'là', explanation: 'கடந்த காலம் → à ce moment-là.' },
      { type: 'fill', prompt: 'Ces fleurs sont belles, mais ___ de ma voisine sont plus belles.', answer: 'celles', explanation: 'fleurs பெண்பால் பன்மை → celles.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je voudrais cette-là, s’il vous plaît.', answer: 'Je voudrais celle-là, s’il vous plaît.', explanation: 'பெயர்ச்சொல் இல்லாமல் → celle-là.' },
      { type: 'fix', prompt: 'Ce été, je reste à Paris.', answer: 'Cet été, je reste à Paris.', explanation: 'உயிரெழுத்துக்கு முன் cet.' },
      { type: 'translate', prompt: 'அந்த நாளில் நான் மிகவும் மகிழ்ச்சியாக இருந்தேன்.', answer: 'Ce jour-là, j’étais très content.', accept: ['Ce jour-là, j’étais très contente.', 'Ce jour-là, j’étais très heureux.', 'Ce jour-là, j’étais très heureuse.'], explanation: 'கடந்த காலம் → ce jour-là.' },
      { type: 'translate', prompt: 'இது என் கார் அல்ல, என் சகோதரனுடையது.', answer: 'Ce n’est pas ma voiture, c’est celle de mon frère.', accept: ["Ce n'est pas ma voiture, c'est celle de mon frère."], explanation: 'voiture பெண்பால் → celle de.' }
    ]
  },
  summary: [
    'ce / cet / cette / ces + -ci (இந்த) / -là (அந்த).',
    'ce matin, cet été ; கதையில் ce jour-là, à ce moment-là.',
    'celui, celle, ceux, celles + -ci / -là / de / qui.'
  ],
  conversationTips: [
    { fr: 'Je prends celui-ci, merci.', ta: 'இதை எடுத்துக்கொள்கிறேன், நன்றி.' },
    { fr: 'Ça, c’est celle de qui ?', ta: 'இது யாருடையது?' },
    { fr: 'Cette fois-ci, c’est moi qui paie !', ta: 'இந்த முறை நான்தான் பணம் கொடுக்கிறேன்!' }
  ]
};

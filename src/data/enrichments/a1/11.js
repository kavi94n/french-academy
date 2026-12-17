// Leçon A1-11 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "சோறு சாப்பிடுகிறேன்", "சோறு பிடிக்கும்" இரண்டிலும் "சோறு" மாறுவதில்லை. பிரெஞ்சில் விருப்பத்தைச் சொல்ல le, la, les ("J’aime le riz"), சாப்பிடும் அளவைச் சொல்ல du, de la, des ("Je mange du riz"). எதிர்மறையில் (négation) du, de la, des எல்லாம் de ஆகின்றன.',
    mistakes: [
      { wrong: 'J’aime du poulet.', right: 'J’aime le poulet.', why: 'aimer, adorer, détester-க்குப் பின் le, la, les.' },
      { wrong: 'Je ne mange pas du poisson.', right: 'Je ne mange pas de poisson.', why: 'எதிர்மறையில் (négation) de.' },
      { wrong: 'Je suis faim.', right: 'J’ai faim.', why: 'பசி, தாகத்துக்கு avoir.' }
    ],
    tip: 'சைவ உணவு உண்பவர் என்றால் "Je suis végétarien(ne), je ne mange pas de viande" என்பதைத் தயாராக வைத்திருங்கள்.'
  },
  objectives: [
    'அன்றாட உணவுப் பொருட்களின் பெயர்களை article-உடன் சொல்லுதல்.',
    'aimer, adorer, détester-உடன் le, la, les பயன்படுத்தி விருப்பங்களைச் சொல்லுதல்.',
    'உண்பதைச் சொல்ல du, de la, des ; எதிர்மறையில் (négation) de பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'விருப்பு வெறுப்பு',
      ta: 'ஒரு உணவைப் பொதுவாக விரும்புவதையோ வெறுப்பதையோ சொல்லும்போது, அந்த உணவை முழு வகையாகக் குறிக்கிறோம்; அதனால் le, la, les வருகின்றன: "J’aime le thé" (எனக்குத் தேநீர் பிடிக்கும்), "Je déteste les oignons" (எனக்கு வெங்காயம் பிடிக்காது). விருப்பத்தின் அளவைக் காட்ட: adorer (மிகவும் பிடிக்கும்), aimer bien (பிடிக்கும்), ne pas aimer (பிடிக்காது), détester (வெறுக்கிறேன்).'
    },
    {
      title: 'ஒரு பகுதியைச் சாப்பிடுதல்',
      ta: 'ஒரு உணவின் சிறு பகுதியை, அளவு சொல்லாமல் சாப்பிடுவதையோ வாங்குவதையோ குறிக்க du (ஆண்பால்), de la (பெண்பால்), de l’ (உயிரெழுத்துக்கு முன்), des (பன்மை) பயன்படுகின்றன: "Je mange du riz", "Je bois de l’eau". இது தமிழில் இல்லாத கருத்து; அடுத்த நிலையில் (A2) விரிவாக வரும். எதிர்மறையில் (négation) இவை எல்லாம் de ஆகின்றன: "Je ne bois pas de café".'
    },
    {
      title: 'பசி, தாகம், உணவு நேரங்கள்',
      ta: 'பசியும் தாகமும் avoir வினையுடன் சொல்லப்படுகின்றன: "J’ai faim" (எனக்குப் பசிக்கிறது), "J’ai soif" (எனக்குத் தாகமாக இருக்கிறது). பிரான்ஸில் மூன்று முக்கிய உணவு நேரங்கள்: le petit-déjeuner (காலை உணவு), le déjeuner (மதிய உணவு, சுமார் 12 முதல் 14 மணி), le dîner (இரவு உணவு, சுமார் 19 முதல் 21 மணி). உணவைப் பாராட்ட: "C’est délicieux !"'
    }
  ],
  rules: [
    { fr: 'aimer / adorer / détester + le, la, les', ta: 'பொதுவான விருப்பம்' },
    { fr: 'manger / boire / acheter + du, de la, de l’, des', ta: 'ஒரு பகுதி' },
    { fr: 'ne … pas + de (d’) : pas de viande, pas d’eau', ta: 'எதிர்மறையில் (négation) de' },
    { fr: 'avoir faim · avoir soif', ta: 'பசி, தாகம்' }
  ],
  formation: [
    { pattern: 'J’aime / Je n’aime pas + le / la / les + aliment', ta: 'Je n’aime pas le fromage.' },
    { pattern: 'Je mange / Je bois + du / de la / des + aliment', ta: 'Je bois du lait.' }
  ],
  examples: [
    { fr: 'J’adore la cuisine tamoule.', ta: 'எனக்குத் தமிழ் உணவு மிகவும் பிடிக்கும்.' },
    { fr: 'Le matin, je bois du thé.', ta: 'காலையில் நான் தேநீர் குடிக்கிறேன்.' },
    { fr: 'Je mange du riz avec des légumes.', ta: 'நான் காய்கறிகளுடன் சோறு சாப்பிடுகிறேன்.' },
    { fr: 'Ma fille n’aime pas le poisson.', ta: 'என் மகளுக்கு மீன் பிடிக்காது.' },
    { fr: 'Je ne mange pas de viande.', ta: 'நான் இறைச்சி சாப்பிடுவதில்லை.' },
    { fr: 'Tu as faim ? On mange à midi.', ta: 'உனக்குப் பசிக்கிறதா? நண்பகல் சாப்பிடலாம்.' },
    { fr: 'Il achète du pain à la boulangerie.', ta: 'அவன் அடுமனையில் ரொட்டி வாங்குகிறான்.' },
    { fr: 'Ce dhal est délicieux !', ta: 'இந்தப் பருப்புக் கறி மிகவும் சுவையாக இருக்கிறது!' }
  ],
  comparison: {
    ta: 'ஒரே உணவு, மூன்று article: விருப்பம், பகுதி, எதிர்மறை (négation).',
    items: [
      { fr: 'J’aime le café.', ta: 'எனக்குக் காபி பிடிக்கும் (பொதுவாக)' },
      { fr: 'Je bois du café.', ta: 'நான் காபி குடிக்கிறேன் (ஒரு பகுதி)' },
      { fr: 'Je ne bois pas de café.', ta: 'நான் காபி குடிப்பதில்லை (எதிர்மறை — négation)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'J’aime ___ chocolat.', options: ['le', 'du', 'de'], answer: 0, explanation: 'aimer-க்குப் பின் le.' },
      { type: 'choice', prompt: 'Je bois ___ eau.', options: ['de l’', 'le', 'des'], answer: 0, explanation: 'ஒரு பகுதி, உயிரெழுத்து → de l’eau.' },
      { type: 'choice', prompt: 'Je ne mange pas ___ viande.', options: ['de la', 'de', 'la'], answer: 1, explanation: 'எதிர்மறையில் (négation) de.' },
      { type: 'choice', prompt: 'J’___ faim.', options: ['ai', 'suis', 'fais'], answer: 0, explanation: 'பசிக்கு avoir: j’ai faim.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Le matin, je mange ___ pain.', answer: 'du', explanation: 'pain ஆண்பால், ஒரு பகுதி → du.' },
      { type: 'fill', prompt: 'Tu aimes ___ pommes ?', answer: 'les', explanation: 'பொதுவான விருப்பம், பன்மை → les.' },
      { type: 'fill', prompt: 'Elle achète ___ salade.', answer: 'de la', explanation: 'salade பெண்பால், ஒரு பகுதி → de la.' },
      { type: 'fill', prompt: 'Nous ne buvons pas ___ alcool.', answer: 'd’', accept: ["d'"], explanation: 'எதிர்மறையில் (négation) de, உயிரெழுத்துக்கு முன் d’.' }
    ],
    hard: [
      { type: 'fix', prompt: 'J’adore du riz.', answer: 'J’adore le riz.', explanation: 'adorer-க்குப் பின் le.' },
      { type: 'fix', prompt: 'Je ne mange pas des œufs.', answer: 'Je ne mange pas d’œufs.', accept: ["Je ne mange pas d'œufs."], explanation: 'எதிர்மறையில் (négation) d’.' },
      { type: 'translate', prompt: 'எனக்குத் தாகமாக இருக்கிறது.', answer: 'J’ai soif.', explanation: 'தாகத்துக்கு avoir.' },
      { type: 'translate', prompt: 'எனக்கு மீன் பிடிக்காது.', answer: 'Je n’aime pas le poisson.', explanation: 'விருப்பம் → le, எதிர்மறையிலும் (négation) மாறாது.' }
    ]
  },
  summary: [
    'விருப்பு வெறுப்பு: aimer, adorer, détester + le, la, les.',
    'உண்பது, குடிப்பது: du, de la, de l’, des ; எதிர்மறையில் (négation) de.',
    'avoir faim, avoir soif ; petit-déjeuner, déjeuner, dîner.'
  ],
  conversationTips: [
    { fr: 'Qu’est-ce que tu aimes manger ?', ta: 'ஒருவரின் உணவு விருப்பத்தைக் கேட்க.' },
    { fr: 'Je suis végétarien. / Je suis végétarienne.', ta: 'சைவம் என்று சொல்ல (ஆண் / பெண்).' },
    { fr: 'C’est épicé ?', ta: 'காரமாக இருக்குமா என்று கேட்க.' }
  ]
};

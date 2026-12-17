// Leçon B1-30 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "முதலில்", "பிறகு", "மேலும்", "எடுத்துக்காட்டாக", "சுருக்கமாக" போன்ற இணைப்புச் சொற்கள் வாக்கியத் தொடக்கத்தில் வருகின்றன. பிரெஞ்சிலும் அப்படியே, பெரும்பாலும் காற்புள்ளியுடன். ஆனால் பிரெஞ்சில் பேச்சு (en plus, bref) மற்றும் முறைசார் (en outre, en conclusion) இணைப்புகள் தெளிவாகப் பிரிகின்றன; எழுத்துத் தேர்வில் முறைசார் இணைப்புகள் மதிப்பெண் தருகின்றன.',
    mistakes: [
      { wrong: 'Premièrement…, deuxièmement…, enfin finalement…', right: 'Premièrement…, deuxièmement…, enfin…', why: 'ஒரு முடிவு இணைப்பு போதும்.' },
      { wrong: 'En effet, je ne suis pas d’accord. (மறுப்பைத் தொடங்க)', right: 'Cependant, je ne suis pas d’accord.', why: 'en effet = உண்மையில் (முந்தையதை உறுதிப்படுத்த), மறுப்புக்கு (négation) அல்ல.' },
      { wrong: 'En plus de ça, en outre…', right: 'De plus, …', why: 'ஒரே பொருள் கொண்ட இரண்டு இணைப்புகள் தேவையில்லை.' }
    ],
    tip: 'ஒரு கட்டுரையின் எலும்புக்கூடு: D’abord… Ensuite… De plus… Par exemple… Cependant… En conclusion…'
  },
  objectives: [
    'வரிசையைக் காட்டும் இணைப்புகளைப் பயன்படுத்துதல் (d’abord, ensuite, puis, enfin, premièrement…).',
    'சேர்த்தல், எடுத்துக்காட்டு இணைப்புகளைப் பயன்படுத்துதல் (de plus, en outre, par exemple, notamment).',
    'விளக்கம், உறுதிப்படுத்தல், சுருக்கம் இணைப்புகளைப் பயன்படுத்துதல் (c’est-à-dire, en effet, bref, en conclusion).'
  ],
  details: [
    {
      title: 'வரிசை',
      ta: 'ஒரு கருத்தை அல்லது செயல்முறையைப் படிப்படியாக முன்வைக்க வரிசை இணைப்புகள் தேவை: முதலில், பிறகு, அதன் பின், இறுதியில்; அல்லது எண்ணிட்டு: முதலாவது, இரண்டாவது, கடைசியாக (பிரெஞ்சு வடிவங்கள் விதிகள் பகுதியில்). இவை பெரும்பாலும் வாக்கியத் தொடக்கத்தில், காற்புள்ளியுடன் வருகின்றன: "D’abord, je me présente ; ensuite, je pose ma question". வாய்மொழித் தேர்வில் உங்கள் பதிலை இப்படி அமைப்பது தேர்வாளருக்குத் தெளிவைத் தருகிறது.'
    },
    {
      title: 'சேர்த்தலும் எடுத்துக்காட்டும்',
      ta: 'ஒரு கருத்துக்கு இன்னொரு வாதத்தைச் சேர்க்க: "de plus" (மேலும்), பேச்சில் "en plus", முறைசார் எழுத்தில் "en outre". எடுத்துக்காட்டு தர: "par exemple", "notamment" (குறிப்பாக), "comme". "notamment" ஒரு பட்டியலில் மிக முக்கியமான ஒன்றைச் சுட்டுகிறது: "J’aime les fruits, notamment les mangues". ஒவ்வொரு வாதத்துக்கும் ஓர் எடுத்துக்காட்டு தருவது DELF எழுத்துத் தேர்வில் மதிப்பெண் அளவுகோல்களில் ஒன்று.'
    },
    {
      title: 'விளக்கம், உறுதிப்படுத்தல், சுருக்கம்',
      ta: 'ஒன்றை வேறு சொற்களில் விளக்க: "c’est-à-dire" (அதாவது). முன்பு சொன்னதை ஒரு காரணத்தால் உறுதிப்படுத்த: "en effet" (உண்மையில், ஏனெனில்) — இது மறுப்புக்கு (négation) அல்ல; தமிழ் பேசுபவர்கள் அடிக்கடி இதைத் தவறாகப் பயன்படுத்துகிறார்கள். முடிக்க: பேச்சில் "bref" (சுருக்கமாக), எழுத்தில் "en résumé", "en conclusion", "pour conclure". இந்த மூன்று வகை இணைப்புகளையும் கலந்து பயன்படுத்தினால் உங்கள் உரை தர்க்கரீதியாகவும் இயல்பாகவும் ஒலிக்கும்.'
    }
  ],
  rules: [
    { fr: 'd’abord · ensuite · puis · enfin · premièrement · deuxièmement · finalement', ta: 'வரிசை' },
    { fr: 'et · aussi · de plus · en plus (oral) · en outre (formel)', ta: 'சேர்த்தல்' },
    { fr: 'par exemple · notamment · comme', ta: 'எடுத்துக்காட்டு' },
    { fr: 'c’est-à-dire · en effet · bref (oral) · en résumé · en conclusion · pour conclure', ta: 'விளக்கம், சுருக்கம்' }
  ],
  formation: [
    { pattern: 'D’abord, … ; ensuite, … ; enfin, …', ta: 'D’abord, j’ai cherché sur Internet ; ensuite, j’ai appelé ; enfin, j’ai réservé.' },
    { pattern: 'idée + ; de plus / en outre, + idée', ta: 'Ce logement est bien situé ; de plus, il est lumineux.' }
  ],
  examples: [
    { fr: 'D’abord, je me présente ; ensuite, je pose ma question.', ta: 'முதலில் என்னை அறிமுகப்படுத்துகிறேன்; பிறகு கேள்வி கேட்கிறேன்.' },
    { fr: 'Premièrement, c’est trop cher ; deuxièmement, c’est loin.', ta: 'முதலாவது, இது மிக விலை அதிகம்; இரண்டாவது, தொலைவில் உள்ளது.' },
    { fr: 'De plus, c’est moins cher.', ta: 'மேலும், இது விலை குறைவு.' },
    { fr: 'J’aime les fruits, notamment les mangues.', ta: 'எனக்குப் பழங்கள் பிடிக்கும், குறிப்பாக மாம்பழம்.' },
    { fr: 'Il est polyglotte, c’est-à-dire qu’il parle plusieurs langues.', ta: 'அவன் பன்மொழியாளன், அதாவது பல மொழிகள் பேசுகிறான்.' },
    { fr: 'Je reste à la maison. En effet, il pleut beaucoup.', ta: 'வீட்டில் இருக்கிறேன். உண்மையில், மழை அதிகமாகப் பெய்கிறது.' },
    { fr: 'Bref, c’était une super soirée !', ta: 'சுருக்கமாகச் சொன்னால், அருமையான மாலை!' },
    { fr: 'En conclusion, je pense que ce projet est utile.', ta: 'முடிவாக, இந்தத் திட்டம் பயனுள்ளது என்று நினைக்கிறேன்.' }
  ],
  comparison: {
    ta: 'பேச்சு ↔ எழுத்து.',
    items: [
      { fr: 'en plus ↔ en outre', ta: 'மேலும்' },
      { fr: 'bref ↔ en conclusion', ta: 'சுருக்கமாக / முடிவாக' },
      { fr: 'genre (familier) ↔ par exemple', ta: 'எடுத்துக்காட்டாக' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '___ , je me présente ; ensuite, je parle.', options: ['D’abord', 'Enfin', 'Bref'], answer: 0, explanation: 'தொடக்கம் → d’abord.' },
      { type: 'choice', prompt: 'J’aime les fruits, ___ les mangues.', options: ['notamment', 'donc', 'enfin'], answer: 0, explanation: 'குறிப்பாக → notamment.' },
      { type: 'choice', prompt: '___ , c’était génial ! (சுருக்கம், பேச்சு)', options: ['Bref', 'En outre', 'D’abord'], answer: 0, explanation: 'பேச்சுச் சுருக்கம் → bref.' },
      { type: 'choice', prompt: 'C’est pratique ; ___ , c’est moins cher.', options: ['de plus', 'cependant', 'c’est-à-dire'], answer: 0, explanation: 'சேர்த்தல் → de plus.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Il est bilingue, c’est-à-___ qu’il parle deux langues.', answer: 'dire', explanation: 'சரியான வடிவம்: c’est-à-dire.' },
      { type: 'fill', prompt: 'En ___ , ce projet est utile. (முடிவாக)', answer: 'conclusion', explanation: 'சரியான வடிவம்: en conclusion.' },
      { type: 'fill', prompt: 'Je reste ici. En ___ , il pleut. (உண்மையில்)', answer: 'effet', explanation: 'en effet = உறுதிப்படுத்தல்.' },
      { type: 'fill', prompt: 'Ce logement est grand ; en ___ , il est calme. (முறைசார்)', answer: 'outre', explanation: 'சரியான வடிவம்: en outre.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Il a raison. En effet, je ne suis pas d’accord avec lui.', answer: 'Il a raison. Cependant, je ne suis pas d’accord avec lui.', accept: ["Il a raison. Cependant, je ne suis pas d'accord avec lui.", 'Il a raison. Pourtant, je ne suis pas d’accord avec lui.', "Il a raison. Pourtant, je ne suis pas d'accord avec lui."], explanation: 'en effet உறுதிப்படுத்துகிறது; எதிர்ப்புக்கு cependant.' },
      { type: 'fix', prompt: 'Premièrement, c’est cher ; enfin finalement, c’est loin.', answer: 'Premièrement, c’est cher ; enfin, c’est loin.', accept: ["Premièrement, c'est cher ; enfin, c'est loin.", 'Premièrement, c’est cher ; finalement, c’est loin.', "Premièrement, c'est cher ; finalement, c'est loin."], explanation: 'ஒரு முடிவு இணைப்பு போதும்.' },
      { type: 'translate', prompt: 'எனக்குப் பழங்கள் பிடிக்கும், குறிப்பாக மாம்பழம்.', answer: 'J’aime les fruits, notamment les mangues.', accept: ["J'aime les fruits, notamment les mangues.", 'J’aime les fruits, surtout les mangues.', "J'aime les fruits, surtout les mangues."], explanation: 'சரியான வடிவம்: notamment.' },
      { type: 'translate', prompt: 'முடிவாக, இந்தத் திட்டம் பயனுள்ளது என்று நினைக்கிறேன்.', answer: 'En conclusion, je pense que ce projet est utile.', accept: ['Pour conclure, je pense que ce projet est utile.'], explanation: 'சரியான வடிவம்: en conclusion.' }
    ]
  },
  summary: [
    'வரிசை: d’abord, ensuite, puis, enfin ; premièrement, deuxièmement.',
    'சேர்த்தல் / எடுத்துக்காட்டு: de plus, en outre, par exemple, notamment.',
    'விளக்கம் / சுருக்கம்: c’est-à-dire, en effet (உறுதிப்படுத்தல்), bref, en conclusion.'
  ],
  conversationTips: [
    { fr: 'Bref, tout s’est bien passé.', ta: 'சுருக்கமாக, எல்லாம் நன்றாக நடந்தது.' },
    { fr: 'C’est-à-dire ?', ta: 'அதாவது? (விளக்கம் கேட்க)' },
    { fr: 'En effet, tu as raison.', ta: 'உண்மைதான், நீ சொல்வது சரி.' }
  ]
};

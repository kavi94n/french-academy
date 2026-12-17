// Leçon B1-53 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழ்ச் சூழலில் பிரச்சினையை நேரடியாகச் சொல்வது சில நேரம் தவிர்க்கப்படுகிறது. பிரெஞ்சுப் பணியிடத்திலும் கூட்டங்களிலும் பிரச்சினையைத் தெளிவாகச் சொல்லி, உடனே ஒரு தீர்வை முன்மொழிவது நேர்மறையாகப் பார்க்கப்படுகிறது. தீர்வுகளை முன்மொழிய நிபந்தனை வடிவம் (On pourrait…) மற்றும் subjonctif (Je propose que…) பயன்படுகின்றன.',
    mistakes: [
      { wrong: 'Je propose qu’on va au restaurant.', right: 'Je propose qu’on aille au restaurant.', why: 'proposer que → subjonctif.' },
      { wrong: 'Il suffit que de demander.', right: 'Il suffit de demander.', why: 'il suffit de + அடிப்படை வினை.' },
      { wrong: 'Pourquoi ne pas en parlons ?', right: 'Pourquoi ne pas en parler ?', why: 'pourquoi ne pas + அடிப்படை வினை.' }
    ],
    tip: 'பிரச்சினை → காரணம் → தீர்வு → முடிவு: இந்த நான்கு படி அமைப்பு DELF B1 வாய்மொழித் தேர்வின் மூன்றாம் பகுதிக்கு நேரடியாகப் பொருந்துகிறது.'
  },
  objectives: [
    'ஒரு பிரச்சினையைத் தெளிவாக விவரித்தல் (Le problème, c’est que…, Il y a un souci avec…).',
    'தீர்வுகளை மென்மையாக முன்மொழிதல் (On pourrait…, Pourquoi ne pas… ?, Je propose que + subjonctif, Il suffit de…).',
    'ஒரு முடிவுக்கு வருதல் (résoudre un problème, trouver un compromis, prendre une décision).'
  ],
  details: [
    {
      title: 'பிரச்சினையை விவரித்தல்',
      ta: 'ஒரு பிரச்சினையை முன்வைக்க வலியுறுத்தும் அமைப்புகள் (பாடம் B1-17, B1-31) மிகவும் பயனுள்ளவை: "Le problème, c’est que…" (பிரச்சினை என்னவென்றால்…), "Ce qui ne va pas, c’est…". பேச்சில் "un souci" (ஒரு கவலை, சிக்கல்) மிகவும் பொதுவானது: "Il y a un souci avec ma commande". பிரச்சினையைக் குற்றம் சாட்டாமல், உண்மைகளுடன் விவரிப்பது பணியிடத்தில் நல்ல நடைமுறை. காரணத்தைச் சேர்க்க பாடம் B1-19-இன் இணைப்புகளைப் பயன்படுத்துங்கள்.'
    },
    {
      title: 'தீர்வு முன்மொழிதல்',
      ta: 'தீர்வை மென்மையாக முன்மொழிய நிபந்தனை வடிவம்: "On pourrait…" (நாம் … செய்யலாம்), "La meilleure solution serait de…". கேள்வி வடிவில்: "Pourquoi ne pas…" + அடிப்படை வினை (… செய்தால் என்ன?). முறைசார் பரிந்துரைக்கு: "Je propose que" + subjonctif (பாடம் B1-36): "Je propose qu’on en parle demain". எளிய தீர்வு போதும் என்று சொல்ல: "Il suffit de" + அடிப்படை வினை (… செய்தால் போதும்). இந்த வடிவங்கள் கட்டளையைவிட ஒத்துழைப்பைக் காட்டுகின்றன.'
    },
    {
      title: 'முடிவுக்கு வருதல்',
      ta: 'விவாதத்தை முடிக்க: ஒரு பிரச்சினையைத் தீர்த்தல், தீர்வு கண்டுபிடித்தல், முடிவு எடுத்தல், சமரசம் காணுதல் (பிரெஞ்சுச் சொற்கள் விதிகள் பகுதியில்). "un compromis" என்பது இரு தரப்பும் சற்று விட்டுக்கொடுக்கும் தீர்வு; பிரெஞ்சு வேலை, குடும்ப உரையாடல்களில் இது மிகவும் மதிக்கப்படுகிறது. முடிவைச் சொல்ல: "On est d’accord : …", "Finalement, on a décidé de…". ஒரு உரையாடலை நேர்மறையாக முடிப்பது உறவுகளைப் பாதுகாக்கிறது.'
    }
  ],
  rules: [
    { fr: 'Le problème, c’est que… · Il y a un souci avec… · Ce qui ne va pas, c’est…', ta: 'பிரச்சினை' },
    { fr: 'On pourrait + infinitif · Pourquoi ne pas + infinitif ? · La meilleure solution serait de…', ta: 'மென்மையான முன்மொழிவு' },
    { fr: 'Je propose que + subjonctif · Il suffit de + infinitif', ta: 'பரிந்துரை' },
    { fr: 'résoudre un problème · trouver une solution / un compromis · prendre une décision', ta: 'முடிவு' }
  ],
  formation: [
    { pattern: 'Le problème, c’est que + phrase. On pourrait + infinitif.', ta: 'Le problème, c’est que le bus est toujours en retard. On pourrait partir plus tôt.' },
    { pattern: 'Je propose que + sujet + subjonctif', ta: 'Je propose que chacun donne son avis.' }
  ],
  examples: [
    { fr: 'Le problème, c’est que nous n’avons pas assez de temps.', ta: 'பிரச்சினை என்னவென்றால் நமக்குப் போதுமான நேரம் இல்லை.' },
    { fr: 'Il y a un souci avec ma facture.', ta: 'என் கட்டணச் சீட்டில் ஒரு சிக்கல் இருக்கிறது.' },
    { fr: 'On pourrait essayer une autre méthode.', ta: 'நாம் வேறொரு முறையை முயற்சிக்கலாம்.' },
    { fr: 'Pourquoi ne pas en parler avec le directeur ?', ta: 'இதைப் பற்றி இயக்குநரிடம் பேசினால் என்ன?' },
    { fr: 'Je propose qu’on fasse une pause.', ta: 'ஓர் இடைவேளை எடுக்கலாம் என்று பரிந்துரைக்கிறேன்.' },
    { fr: 'Il suffit de redémarrer l’ordinateur.', ta: 'கணினியை மறுதொடக்கம் செய்தால் போதும்.' },
    { fr: 'Nous avons enfin trouvé un compromis.', ta: 'இறுதியாக ஒரு சமரசத்தைக் கண்டோம்.' },
    { fr: 'Il faut prendre une décision rapidement.', ta: 'விரைவாக ஒரு முடிவு எடுக்க வேண்டும்.' }
  ],
  comparison: {
    ta: 'நேரடி → மென்மையான முன்மொழிவு.',
    items: [
      { fr: 'Fais ça !', ta: 'கட்டளை' },
      { fr: 'On pourrait faire ça.', ta: 'மென்மையான முன்மொழிவு' },
      { fr: 'Pourquoi ne pas faire ça ?', ta: 'கேள்வி வடிவ முன்மொழிவு' },
      { fr: 'Je propose qu’on fasse ça.', ta: 'முறைசார் பரிந்துரை' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Le problème, ___ que le bus est en retard.', options: ['c’est', 'il est', 'ce'], answer: 0, explanation: 'சரியான வடிவம்: Le problème, c’est que….' },
      { type: 'choice', prompt: 'On ___ essayer autre chose.', options: ['pourrait', 'pourra', 'peut-il'], answer: 0, explanation: 'மென்மை → on pourrait.' },
      { type: 'choice', prompt: 'Pourquoi ne pas en ___ ?', options: ['parler', 'parlons', 'parlé'], answer: 0, explanation: 'pourquoi ne pas + அடிப்படை வினை.' },
      { type: 'choice', prompt: 'Une solution où chacun cède un peu : un ___ .', options: ['compromis', 'problème', 'souci'], answer: 0, explanation: 'சமரசம் → un compromis.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Je propose qu’on ___ une pause. (faire)', answer: 'fasse', explanation: 'சரியான வடிவம்: proposer que → subjonctif.' },
      { type: 'fill', prompt: 'Il ___ de redémarrer l’ordinateur. (போதும்)', answer: 'suffit', explanation: 'சரியான வடிவம்: il suffit de.' },
      { type: 'fill', prompt: 'Il y a un ___ avec ma commande. (சிக்கல்)', answer: 'souci', explanation: 'சரியான வடிவம்: un souci.' },
      { type: 'fill', prompt: 'Nous devons ___ ce problème. (தீர்க்க)', answer: 'résoudre', explanation: 'சரியான வடிவம்: résoudre un problème.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je propose qu’on va au parc.', answer: 'Je propose qu’on aille au parc.', accept: ["Je propose qu'on aille au parc."], explanation: 'சரியான வடிவம்: proposer que → subjonctif.' },
      { type: 'fix', prompt: 'Pourquoi ne pas nous en parlons ?', answer: 'Pourquoi ne pas en parler ?', explanation: 'pourquoi ne pas + அடிப்படை வினை.' },
      { type: 'translate', prompt: 'நாம் வேறொரு முறையை முயற்சிக்கலாம்.', answer: 'On pourrait essayer une autre méthode.', accept: ['Nous pourrions essayer une autre méthode.'], explanation: 'on pourrait + அடிப்படை வினை.' },
      { type: 'translate', prompt: 'இறுதியாக ஒரு சமரசத்தைக் கண்டோம்.', answer: 'Nous avons enfin trouvé un compromis.', accept: ['On a enfin trouvé un compromis.', 'Finalement, nous avons trouvé un compromis.'], explanation: 'சரியான வடிவம்: trouver un compromis.' }
    ]
  },
  summary: [
    'Le problème, c’est que… · Il y a un souci avec….',
    'On pourrait… · Pourquoi ne pas… ? · Je propose que + subjonctif · Il suffit de….',
    'résoudre un problème, trouver un compromis, prendre une décision.'
  ],
  conversationTips: [
    { fr: 'Pas de souci !', ta: 'பிரச்சினை இல்லை!' },
    { fr: 'Qu’est-ce que tu proposes ?', ta: 'நீ என்ன பரிந்துரைக்கிறாய்?' },
    { fr: 'On trouvera une solution.', ta: 'ஒரு தீர்வு கண்டுபிடிப்போம்.' }
  ]
};

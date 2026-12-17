// Leçon A1-41 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "சாப்பிடப் போகிறேன்" என்று சொல்வது போலவே பிரெஞ்சிலும் aller (போதல்) + அடிப்படை வினை: "Je vais manger". இந்த ஒற்றுமை கற்பதை எளிதாக்குகிறது. aller மட்டும் இணைக்கப்படுகிறது; இரண்டாவது வினை மாறுவதில்லை.',
    mistakes: [
      { wrong: 'Je vais mange.', right: 'Je vais manger.', why: 'இரண்டாவது வினை அடிப்படை வடிவத்தில்.' },
      { wrong: 'Je ne vais manger pas.', right: 'Je ne vais pas manger.', why: 'ne … pas, aller-ஐச் சுற்றி.' },
      { wrong: 'Nous allons à voyager.', right: 'Nous allons voyager.', why: 'aller-க்கும் அடிப்படை வினைக்கும் இடையில் à இல்லை.' }
    ],
    tip: 'வார இறுதித் திட்டங்களை இந்த வடிவத்தில் சொல்லுங்கள்: "Samedi, je vais faire les courses."'
  },
  objectives: [
    'aller + அடிப்படை வினை கொண்டு அண்மை எதிர்காலத்தைச் சொல்லுதல்.',
    'எதிர்மறையில் (négation) ne … pas-ஐ aller-ஐச் சுற்றி வைத்தல்.',
    'எதிர்கால நேரச் சொற்களைப் பயன்படுத்துதல் (demain, ce soir, bientôt).'
  ],
  details: [
    {
      title: 'aller + அடிப்படை வினை',
      ta: 'விரைவில் நடக்கப்போகும் அல்லது திட்டமிட்ட செயலைச் சொல்ல, aller வினையை நிகழ்காலத்தில் இணைத்து, அதன் பின் முக்கிய வினையை அடிப்படை வடிவத்தில் (infinitif) வைக்கிறோம். aller-இன் வடிவங்களைப் பாடம் A1-35-இல் கற்றோம். தமிழில் "செய்யப் போகிறேன்" என்பது போலவே: "Je vais travailler" (நான் வேலை செய்யப் போகிறேன்). இது பேச்சில் மிக அதிகமாகப் பயன்படும் எதிர்கால வடிவம்.'
    },
    {
      title: 'எதிர்மறையும் (négation) கேள்வியும்',
      ta: 'எதிர்மறையில் (négation) ne, pas இரண்டும் aller-இன் வடிவத்தைச் சுற்றி வருகின்றன; அடிப்படை வினை பின்னால் தனியாக நிற்கிறது: "Je ne vais pas sortir ce soir" (இன்று மாலை நான் வெளியே போகப் போவதில்லை). கேள்விக்குக் குரலை உயர்த்தலாம் அல்லது est-ce que சேர்க்கலாம்: "Tu vas venir ?", "Est-ce que vous allez rester ?".'
    },
    {
      title: 'நேரச் சொற்கள்',
      ta: 'எதிர்காலத்தைக் காட்ட நேரச் சொற்கள் உதவுகின்றன: இன்று மாலை, நாளை, விரைவில், அடுத்த வாரம், அடுத்த மாதம், அடுத்த ஆண்டு (பிரெஞ்சு வடிவங்கள் விதிகள் பகுதியில்). இவை வாக்கியத்தின் தொடக்கத்தில் அல்லது இறுதியில் வருகின்றன. வானிலை முன்னறிவிப்பிலும் இந்த வடிவம் வருகிறது: "Il va pleuvoir" (மழை பெய்யப் போகிறது).'
    }
  ],
  rules: [
    { fr: 'aller (présent) + infinitif : je vais partir', ta: 'அண்மை எதிர்காலம்' },
    { fr: 'ne + aller + pas + infinitif : je ne vais pas partir', ta: 'எதிர்மறை (négation)' },
    { fr: 'ce soir · demain · bientôt · la semaine prochaine · l’année prochaine', ta: 'எதிர்கால நேரச் சொற்கள்' }
  ],
  formation: [
    { pattern: 'sujet + aller + infinitif + complément', ta: 'Nous allons visiter Paris.' },
    { pattern: 'Qu’est-ce que tu vas faire + temps ?', ta: 'Qu’est-ce que tu vas faire demain ?' }
  ],
  examples: [
    { fr: 'Je vais manger dans dix minutes.', ta: 'நான் பத்து நிமிடத்தில் சாப்பிடப் போகிறேன்.' },
    { fr: 'Il va pleuvoir cet après-midi.', ta: 'இன்று பிற்பகல் மழை பெய்யப் போகிறது.' },
    { fr: 'Nous allons voyager en Inde cet été.', ta: 'இந்தக் கோடையில் நாங்கள் இந்தியாவுக்குப் பயணம் செய்யப் போகிறோம்.' },
    { fr: 'Tu vas m’appeler ce soir ?', ta: 'இன்று மாலை என்னை அழைக்கப் போகிறாயா?' },
    { fr: 'Je ne vais pas sortir, je suis fatigué.', ta: 'நான் வெளியே போகப் போவதில்லை, சோர்வாக இருக்கிறேன்.' },
    { fr: 'Ma sœur va avoir un bébé.', ta: 'என் சகோதரிக்குக் குழந்தை பிறக்கப் போகிறது.' },
    { fr: 'Les enfants vont commencer l’école lundi.', ta: 'குழந்தைகள் திங்கள் பள்ளி தொடங்கப் போகிறார்கள்.' },
    { fr: 'Qu’est-ce que vous allez faire ce week-end ?', ta: 'இந்த வார இறுதியில் நீங்கள் என்ன செய்யப் போகிறீர்கள்?' }
  ],
  comparison: {
    ta: 'aller தனியாக = போதல் ; aller + வினை = எதிர்காலம்.',
    items: [
      { fr: 'Je vais au marché.', ta: 'நான் சந்தைக்குப் போகிறேன் (இயக்கம்)' },
      { fr: 'Je vais acheter du riz.', ta: 'நான் அரிசி வாங்கப் போகிறேன் (எதிர்காலம்)' },
      { fr: 'Je vais aller au marché.', ta: 'நான் சந்தைக்குப் போகப் போகிறேன்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Demain, je vais ___ .', options: ['travaille', 'travailler', 'travaillé'], answer: 1, explanation: 'aller-க்குப் பின் அடிப்படை வடிவம்.' },
      { type: 'choice', prompt: 'Nous ___ partir bientôt.', options: ['allons', 'vont', 'allez'], answer: 0, explanation: 'aller; நாங்கள் → allons.' },
      { type: 'choice', prompt: 'Négatif de « Je vais sortir. »', options: ['Je ne vais pas sortir.', 'Je vais ne pas sortir pas.', 'Je ne vais sortir pas.'], answer: 0, explanation: 'ne … pas, aller-ஐச் சுற்றி.' },
      { type: 'choice', prompt: 'Le ciel est gris. Il ___ pleuvoir.', options: ['va', 'vont', 'vais'], answer: 0, explanation: 'அது (வானிலை) → il va.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Ils ___ arriver à midi. (aller)', answer: 'vont', explanation: 'aller; அவர்கள் → vont.' },
      { type: 'fill', prompt: 'Tu vas ___ le bus ? (prendre)', answer: 'prendre', explanation: 'அடிப்படை வடிவம் மாறாது.' },
      { type: 'fill', prompt: 'Vous ___ rester ici ? (aller)', answer: 'allez', explanation: 'aller; நீங்கள் → allez.' },
      { type: 'fill', prompt: 'Je ne vais ___ venir.', answer: 'pas', explanation: 'எதிர்மறையின் (négation) இரண்டாம் பகுதி.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Elle va mange au restaurant.', answer: 'Elle va manger au restaurant.', explanation: 'aller-க்குப் பின் அடிப்படை வடிவம்.' },
      { type: 'fix', prompt: 'Nous allons à visiter Lyon.', answer: 'Nous allons visiter Lyon.', explanation: 'aller + வினை: இடையில் à இல்லை.' },
      { type: 'translate', prompt: 'நாளை நான் வேலை செய்யப் போகிறேன்.', answer: 'Demain, je vais travailler.', accept: ['Je vais travailler demain.'], explanation: 'போகிறேன் = je vais + travailler.' },
      { type: 'translate', prompt: 'இன்று மாலை நாங்கள் வெளியே போகப் போவதில்லை.', answer: 'Ce soir, nous n’allons pas sortir.', accept: ["Nous n'allons pas sortir ce soir.", 'Nous n’allons pas sortir ce soir.'], explanation: 'ne … pas, aller-ஐச் சுற்றி.' }
    ]
  },
  summary: [
    'அண்மை எதிர்காலம் = aller (நிகழ்காலம்) + அடிப்படை வினை.',
    'எதிர்மறை (négation): je ne vais pas + அடிப்படை வினை.',
    'ce soir, demain, bientôt, la semaine prochaine.'
  ],
  conversationTips: [
    { fr: 'Je vais réfléchir.', ta: 'யோசித்துச் சொல்கிறேன்.' },
    { fr: 'Ça va aller !', ta: 'எல்லாம் சரியாகிவிடும்! (ஆறுதலாக)' },
    { fr: 'On va voir.', ta: 'பார்க்கலாம்.' }
  ]
};

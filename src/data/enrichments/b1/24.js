// Leçon B1-24 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "மழை பெய்தால் வீட்டில் இருப்போம்" என்று "-ஆல்" விகுதி நிபந்தனையைக் காட்டுகிறது; நிபந்தனையில் காலம் தெரிவதில்லை. பிரெஞ்சில் si-க்குப் பின் நிகழ்காலம் வருகிறது, முதன்மை வாக்கியத்தில் எதிர்காலம், நிகழ்காலம், அல்லது கட்டளை. si-க்குப் பின் எதிர்காலம் ஒருபோதும் இல்லை.',
    mistakes: [
      { wrong: 'Si tu viendras, on mangera ensemble.', right: 'Si tu viens, on mangera ensemble.', why: 'si + நிகழ்காலம்.' },
      { wrong: 'Si il fait beau, on sort.', right: 'S’il fait beau, on sort.', why: 'si + il → s’il (si + elle மாறாது).' },
      { wrong: 'Si tu es fatigué, tu te reposes ! (கட்டளையாக)', right: 'Si tu es fatigué, repose-toi !', why: 'அறிவுரை / கட்டளை → impératif.' }
    ],
    tip: 'si + elle சுருங்குவதில்லை: "Si elle vient" — சுருக்கம் il, ils உடன் மட்டுமே.'
  },
  objectives: [
    'si + நிகழ்காலம், futur simple கொண்டு நடக்கக்கூடிய நிபந்தனையைச் சொல்லுதல்.',
    'si + நிகழ்காலம், நிகழ்காலம் (பொது உண்மை, பழக்கம்) மற்றும் si + நிகழ்காலம், impératif (அறிவுரை) அமைப்புகளைப் பயன்படுத்துதல்.',
    'si-க்குப் பின் எதிர்காலம் இல்லை என்ற விதியையும் s’il / s’ils சுருக்கத்தையும் பின்பற்றுதல்.'
  ],
  details: [
    {
      title: 'நடக்கக்கூடிய நிபந்தனை',
      ta: 'ஒரு நிபந்தனை உண்மையாகும் வாய்ப்பு இருக்கும்போது, si-க்குப் பின் நிகழ்காலம், முதன்மை வாக்கியத்தில் எதிர்காலம்: "S’il fait beau demain, nous irons à la plage" (நாளை வானிலை நன்றாக இருந்தால் கடற்கரைக்குப் போவோம்). நிபந்தனை எதிர்காலத்தைப் பற்றியதாக இருந்தாலும் si-க்குப் பின் நிகழ்காலமே வருகிறது; இதுவே தமிழ் பேசுபவர்களின் மிகப் பொதுவான தவறு. வாக்கியத்தின் வரிசையை மாற்றலாம்: "Nous irons à la plage s’il fait beau".'
    },
    {
      title: 'பொது உண்மையும் அறிவுரையும்',
      ta: 'எப்போதும் நடக்கும் பொது உண்மையையோ பழக்கத்தையோ சொல்ல, இரண்டு பகுதிகளிலும் நிகழ்காலம்: "Si on chauffe l’eau à cent degrés, elle bout" (நீரை நூறு பாகைக்குச் சூடாக்கினால் கொதிக்கிறது). "Si je suis fatigué, je me couche tôt" (களைப்பாக இருந்தால் சீக்கிரம் படுக்கிறேன்). அறிவுரை அல்லது கட்டளைக்கு, முதன்மை வாக்கியத்தில் கட்டளை வடிவம்: "Si tu as faim, mange quelque chose !". மூன்று அமைப்புகளிலும் si-க்குப் பின் எப்போதும் நிகழ்காலம்.'
    },
    {
      title: 'சுருக்கமும் மூன்று நிபந்தனை வகைகளும்',
      ta: 'si-க்குப் பின் il அல்லது ils வந்தால் சுருங்குகிறது: s’il, s’ils. elle, on உடன் சுருக்கம் இல்லை: "si elle vient", "si on part". இந்தப் பாடம் பிரெஞ்சின் மூன்று நிபந்தனை வகைகளில் முதலாவது: நடக்கக்கூடியது. இரண்டாவது, கற்பனையானது (si + imparfait, அடுத்த பாடம்). மூன்றாவது, நடக்காத கடந்த காலம் (si + plus-que-parfait, பாடம் B1-35). மூன்றையும் ஒன்றாக ஒப்பிட்டுப் பயிற்சி செய்வது B1 தேர்வுக்கு மிகவும் பயனுள்ளது.'
    }
  ],
  rules: [
    { fr: 'Si + présent, futur simple (condition probable)', ta: 'நடக்கக்கூடியது' },
    { fr: 'Si + présent, présent (vérité générale, habitude)', ta: 'பொது உண்மை' },
    { fr: 'Si + présent, impératif (conseil, ordre)', ta: 'அறிவுரை' },
    { fr: 'jamais de futur après si · s’il, s’ils · si elle, si on', ta: 'விதிகள்' }
  ],
  formation: [
    { pattern: 'Si + sujet + présent, sujet + futur simple', ta: 'Si tu travailles bien, tu réussiras.' },
    { pattern: 'Si + sujet + présent, impératif', ta: 'Si tu as besoin d’aide, appelle-moi.' }
  ],
  examples: [
    { fr: 'Si j’ai le temps, je t’appellerai.', ta: 'நேரம் இருந்தால் உன்னை அழைப்பேன்.' },
    { fr: 'S’il pleut, on restera à la maison.', ta: 'மழை பெய்தால் வீட்டிலேயே இருப்போம்.' },
    { fr: 'Si tu as faim, mange quelque chose !', ta: 'பசித்தால் ஏதாவது சாப்பிடு!' },
    { fr: 'Si on mélange le bleu et le jaune, on obtient du vert.', ta: 'நீலமும் மஞ்சளும் கலந்தால் பச்சை கிடைக்கிறது.' },
    { fr: 'Si tu réussis le DELF, tu pourras t’inscrire à l’université.', ta: 'DELF-இல் தேர்ச்சி பெற்றால் பல்கலைக்கழகத்தில் சேரலாம்.' },
    { fr: 'S’ils arrivent en retard, ils manqueront le début.', ta: 'அவர்கள் தாமதமாக வந்தால் தொடக்கத்தைத் தவறவிடுவார்கள்.' },
    { fr: 'Si vous avez des questions, n’hésitez pas.', ta: 'கேள்விகள் இருந்தால் தயங்க வேண்டாம்.' },
    { fr: 'Si je suis fatigué, je me couche tôt.', ta: 'களைப்பாக இருந்தால் சீக்கிரம் படுக்கிறேன்.' }
  ],
  comparison: {
    ta: 'si-க்குப் பின் நிகழ்காலம், முதன்மை வாக்கியத்தில் மூன்று தேர்வுகள்.',
    items: [
      { fr: 'Si tu viens, je serai content.', ta: 'எதிர்காலம் — நடக்கக்கூடியது' },
      { fr: 'Si tu viens, je suis content.', ta: 'நிகழ்காலம் — எப்போதும்' },
      { fr: 'Si tu viens, apporte du pain.', ta: 'கட்டளை — அறிவுரை' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Si tu ___ , on ira au cinéma.', options: ['veux', 'voudras', 'voudrais'], answer: 0, explanation: 'si + நிகழ்காலம்.' },
      { type: 'choice', prompt: '___ fait beau, on sortira.', options: ['S’il', 'Si il', 'Si'], answer: 0, explanation: 'சரியான வடிவம்: si + il → s’il.' },
      { type: 'choice', prompt: 'Si tu as froid, ___ ton manteau !', options: ['mets', 'mettras', 'mettrais'], answer: 0, explanation: 'அறிவுரை → கட்டளை வடிவம்.' },
      { type: 'choice', prompt: 'Si j’ai le temps, je t’ ___ .', options: ['appellerai', 'appellerais', 'appelais'], answer: 0, explanation: 'நடக்கக்கூடியது → futur simple.' }
    ],
    medium: [
      { type: 'fill', prompt: 'S’il ___ demain, je resterai chez moi. (pleuvoir)', answer: 'pleut', explanation: 'si + நிகழ்காலம்.' },
      { type: 'fill', prompt: 'Si vous travaillez bien, vous ___ . (réussir, futur)', answer: 'réussirez', explanation: 'முதன்மை வாக்கியம் → futur.' },
      { type: 'fill', prompt: 'Si tu as besoin d’aide, ___ -moi ! (appeler)', answer: 'appelle', explanation: 'கட்டளை, tu → appelle.' },
      { type: 'fill', prompt: 'Si ___ vient, on mangera ensemble. (elle)', answer: 'elle', explanation: 'si + elle சுருங்குவதில்லை.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Si tu viendras demain, on ira au parc.', answer: 'Si tu viens demain, on ira au parc.', explanation: 'si-க்குப் பின் futur இல்லை.' },
      { type: 'fix', prompt: 'Si ils arrivent, appelle-moi.', answer: 'S’ils arrivent, appelle-moi.', accept: ["S'ils arrivent, appelle-moi."], explanation: 'சரியான வடிவம்: si + ils → s’ils.' },
      { type: 'translate', prompt: 'மழை பெய்தால் வீட்டிலேயே இருப்போம்.', answer: 'S’il pleut, on restera à la maison.', accept: ["S'il pleut, on restera à la maison.", 'S’il pleut, nous resterons à la maison.', "S'il pleut, nous resterons à la maison."], explanation: 'si + நிகழ்காலம், futur.' },
      { type: 'translate', prompt: 'கேள்விகள் இருந்தால் தயங்க வேண்டாம்.', answer: 'Si vous avez des questions, n’hésitez pas.', accept: ["Si vous avez des questions, n'hésitez pas.", 'Si tu as des questions, n’hésite pas.', "Si tu as des questions, n'hésite pas."], explanation: 'si + நிகழ்காலம், கட்டளை.' }
    ]
  },
  summary: [
    'Si + நிகழ்காலம், futur — நடக்கக்கூடிய நிபந்தனை.',
    'Si + நிகழ்காலம், நிகழ்காலம் (உண்மை) / கட்டளை (அறிவுரை).',
    'si-க்குப் பின் futur இல்லை; s’il, s’ils (si elle மாறாது).'
  ],
  conversationTips: [
    { fr: 'Si tu veux, on peut se voir demain.', ta: 'நீ விரும்பினால் நாளை சந்திக்கலாம்.' },
    { fr: 'Si ça ne vous dérange pas…', ta: 'உங்களுக்குத் தொந்தரவு இல்லையென்றால்…' },
    { fr: 'Si j’ai bien compris, …', ta: 'நான் சரியாகப் புரிந்துகொண்டிருந்தால், …' }
  ]
};

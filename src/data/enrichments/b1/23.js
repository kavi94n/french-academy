// Leçon B1-23 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "களைப்பாக இருந்தாலும்", "மழை பெய்தாலும்" என்று "-ஆலும்" ஒரே விகுதியால் விட்டுக்கொடுப்பு சொல்லப்படுகிறது. பிரெஞ்சில் மூன்று அமைப்புகள், ஒவ்வொன்றும் வேறு வடிவம் எடுக்கிறது: bien que + subjonctif, même si + indicatif, malgré + பெயர்ச்சொல். "même si"-க்குப் பின் subjonctif ஒருபோதும் இல்லை.',
    mistakes: [
      { wrong: 'Bien qu’il est fatigué, il continue.', right: 'Bien qu’il soit fatigué, il continue.', why: 'bien que → subjonctif.' },
      { wrong: 'Même s’il pleuve, je sors.', right: 'Même s’il pleut, je sors.', why: 'même si → indicatif.' },
      { wrong: 'Malgré il pleut, le match a eu lieu.', right: 'Malgré la pluie, le match a eu lieu.', why: 'malgré + பெயர்ச்சொல் மட்டும்.' }
    ],
    tip: 'பேச்சில் எளிய வழி: "…, mais … quand même" — "Il pleut, mais je sors quand même."'
  },
  objectives: [
    'bien que + subjonctif கொண்டு விட்டுக்கொடுப்பைச் சொல்லுதல்.',
    'même si + indicatif கொண்டு கற்பனையான அல்லது உண்மையான எதிர்நிலையைச் சொல்லுதல்.',
    'malgré + பெயர்ச்சொல், quand même ஆகியவற்றைப் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'bien que + subjonctif',
      ta: '"bien que" (… இருந்தாலும்) ஒரு உண்மையான நிலையை ஒப்புக்கொண்டு, அதற்கு எதிரான செயலைச் சொல்கிறது: "Bien qu’il soit fatigué, il continue" (களைப்பாக இருந்தாலும் அவன் தொடர்கிறான்). இதற்குப் பின் எப்போதும் subjonctif (பாடம் B1-36). இது முறைசார், எழுத்தில் அதிகம்; தேர்வில் இதைச் சரியாகப் பயன்படுத்துவது B1 நிலையைக் காட்டுகிறது. "quoique" அதே பொருள், இன்னும் முறைசார்; புரிந்துகொண்டால் போதும்.'
    },
    {
      title: 'même si + indicatif',
      ta: '"même si" (… ஆனாலும், … என்றாலும்) ஒரு நிபந்தனையையோ உண்மையையோ ஏற்று, முடிவு மாறாது என்று சொல்கிறது: "Même s’il pleut, je sors" (மழை பெய்தாலும் வெளியே போவேன்). இது "si" அடிப்படையில் அமைவதால், si-யின் விதிகளைப் பின்பற்றுகிறது: indicatif, ஒருபோதும் subjonctif அல்லது நிபந்தனை வடிவம் இல்லை. "si il" போலவே "même s’il" என்று சுருங்குகிறது. இது பேச்சிலும் எழுத்திலும் மிகவும் பொதுவானது.'
    },
    {
      title: 'malgré, quand même',
      ta: 'விட்டுக்கொடுப்பு ஒரு பெயர்ச்சொல்லாக இருந்தால் "malgré": "Malgré la pluie, le match a eu lieu" (மழை இருந்தபோதிலும் போட்டி நடந்தது). "malgré"-க்குப் பின் வினை வர முடியாது; அப்படிச் சொல்ல வேண்டுமென்றால் "bien que" பயன்படுத்துங்கள். பேச்சில் மிக எளிய வழி: முதல் வாக்கியம், பிறகு "mais", இறுதியில் "quand même" (அப்படியிருந்தும்): "Il pleut, mais je sors quand même". இந்த நான்கு வழிகளையும் அறிந்திருந்தால் உங்கள் கருத்துகள் நுணுக்கமாக இருக்கும்.'
    }
  ],
  rules: [
    { fr: 'bien que / quoique + subjonctif', ta: 'முறைசார்' },
    { fr: 'même si + indicatif (jamais subjonctif) · même s’il', ta: 'பொதுவானது' },
    { fr: 'malgré + nom', ta: 'பெயர்ச்சொல்லுடன்' },
    { fr: '…, mais … quand même (oral)', ta: 'பேச்சு' }
  ],
  formation: [
    { pattern: 'Bien que + sujet + subjonctif, + phrase principale', ta: 'Bien qu’elle soit malade, elle travaille.' },
    { pattern: 'Malgré + nom, + phrase principale', ta: 'Malgré la grève, je suis arrivé à l’heure.' }
  ],
  examples: [
    { fr: 'Bien qu’elle soit malade, elle travaille.', ta: 'உடம்பு சரியில்லாவிட்டாலும் அவள் வேலை செய்கிறாள்.' },
    { fr: 'Bien qu’il fasse froid, les enfants jouent dehors.', ta: 'குளிராக இருந்தாலும் குழந்தைகள் வெளியே விளையாடுகிறார்கள்.' },
    { fr: 'Même si c’est cher, je l’achète.', ta: 'விலை அதிகமாக இருந்தாலும் வாங்குகிறேன்.' },
    { fr: 'Même s’il pleut demain, nous irons à la plage.', ta: 'நாளை மழை பெய்தாலும் கடற்கரைக்குப் போவோம்.' },
    { fr: 'Malgré la pluie, le match a eu lieu.', ta: 'மழை இருந்தபோதிலும் போட்டி நடந்தது.' },
    { fr: 'Malgré ses efforts, il n’a pas réussi.', ta: 'அவன் முயற்சி செய்தபோதிலும் வெற்றி பெறவில்லை.' },
    { fr: 'Je suis fatigué, mais je viens quand même.', ta: 'களைப்பாக இருக்கிறது, ஆனாலும் வருகிறேன்.' },
    { fr: 'Même si tu ne me crois pas, c’est la vérité.', ta: 'நீ என்னை நம்பாவிட்டாலும், இதுதான் உண்மை.' }
  ],
  comparison: {
    ta: 'ஒரே கருத்து, நான்கு அமைப்புகள்.',
    items: [
      { fr: 'Bien qu’il pleuve, je sors.', ta: 'subjonctif, முறைசார்' },
      { fr: 'Même s’il pleut, je sors.', ta: 'indicatif' },
      { fr: 'Malgré la pluie, je sors.', ta: 'பெயர்ச்சொல்' },
      { fr: 'Il pleut, mais je sors quand même.', ta: 'பேச்சு' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Bien qu’il ___ tard, je continue.', options: ['est', 'soit', 'sera'], answer: 1, explanation: 'சரியான வடிவம்: bien que → subjonctif.' },
      { type: 'choice', prompt: 'Même s’il ___ , je sors.', options: ['pleut', 'pleuve', 'pleuvrait'], answer: 0, explanation: 'சரியான வடிவம்: même si → indicatif.' },
      { type: 'choice', prompt: '___ la fatigue, il continue.', options: ['Malgré', 'Bien que', 'Même si'], answer: 0, explanation: 'பெயர்ச்சொல் → malgré.' },
      { type: 'choice', prompt: 'Il pleut, mais je sors ___ .', options: ['quand même', 'malgré', 'bien que'], answer: 0, explanation: 'இறுதியில் → quand même.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Bien qu’elle ___ malade, elle travaille. (être)', answer: 'soit', explanation: 'சரியான வடிவம்: bien que + subjonctif → soit.' },
      { type: 'fill', prompt: 'Même ___ il fait froid, on sort. (si + il)', answer: 's’', accept: ["s'"], explanation: 'சரியான வடிவம்: même s’il.' },
      { type: 'fill', prompt: '___ ses efforts, il a échoué.', answer: 'Malgré', explanation: 'பெயர்ச்சொல் → malgré.' },
      { type: 'fill', prompt: 'Bien qu’il ___ froid, les enfants jouent. (faire)', answer: 'fasse', explanation: 'சரியான வடிவம்: faire subjonctif → fasse.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Même s’il soit fatigué, il travaille.', answer: 'Même s’il est fatigué, il travaille.', accept: ["Même s'il est fatigué, il travaille."], explanation: 'சரியான வடிவம்: même si → indicatif.' },
      { type: 'fix', prompt: 'Malgré il fait froid, je sors.', answer: 'Malgré le froid, je sors.', accept: ['Bien qu’il fasse froid, je sors.', "Bien qu'il fasse froid, je sors.", 'Même s’il fait froid, je sors.', "Même s'il fait froid, je sors."], explanation: 'malgré + பெயர்ச்சொல் மட்டும்.' },
      { type: 'translate', prompt: 'மழை இருந்தபோதிலும் போட்டி நடந்தது.', answer: 'Malgré la pluie, le match a eu lieu.', explanation: 'malgré + பெயர்ச்சொல்.' },
      { type: 'translate', prompt: 'விலை அதிகமாக இருந்தாலும் வாங்குகிறேன்.', answer: 'Même si c’est cher, je l’achète.', accept: ["Même si c'est cher, je l'achète."], explanation: 'சரியான வடிவம்: même si + indicatif.' }
    ]
  },
  summary: [
    'bien que + subjonctif (முறைசார்).',
    'même si + indicatif (ஒருபோதும் subjonctif இல்லை).',
    'malgré + பெயர்ச்சொல்; பேச்சில் …, mais … quand même.'
  ],
  conversationTips: [
    { fr: 'Merci quand même !', ta: 'எப்படியிருந்தாலும் நன்றி!' },
    { fr: 'Même si c’est difficile, je ne lâche pas.', ta: 'கடினமாக இருந்தாலும் நான் விடமாட்டேன்.' },
    { fr: 'Malgré tout, ça s’est bien passé.', ta: 'எல்லாவற்றையும் மீறி, நன்றாகவே நடந்தது.' }
  ]
};

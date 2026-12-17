// Leçon B2-9 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "-ஆலும்" என்ற ஒரே விகுதி விட்டுக்கொடுப்பைக் காட்டுகிறது: "பணக்காரனாக இருந்தாலும்". பிரெஞ்சில் இணைப்புச் சொல்லைப் பொறுத்து அமைப்பு மாறுகிறது: bien que + subjonctif, même si + indicatif, malgré + பெயர்ச்சொல், avoir beau + infinitif. இது தேர்வில் அடிக்கடி சோதிக்கப்படுகிறது.',
    mistakes: [
      { wrong: 'Bien qu’il est riche…', right: 'Bien qu’il soit riche…', why: 'bien que + subjonctif.' },
      { wrong: 'Même si tu viennes…', right: 'Même si tu viens…', why: 'même si + indicatif.' },
      { wrong: 'Malgré il pleut, nous sortons.', right: 'Malgré la pluie, nous sortons.', why: 'malgré + பெயர்ச்சொல் மட்டும்.' }
    ],
    tip: '"avoir beau" தமிழின் "எவ்வளவு … செய்தாலும்" என்பதற்கு மிக நெருக்கமானது: "J’ai beau chercher, je ne trouve pas".'
  },
  objectives: [
    'விட்டுக்கொடுப்பின் இணைப்புகளை அவற்றின் அமைப்புடன் பயன்படுத்துதல் (bien que / quoique + subjonctif, même si + indicatif).',
    'malgré / en dépit de + பெயர்ச்சொல், avoir beau + infinitif, quand même ஆகியவற்றைப் பயன்படுத்துதல்.',
    'ஒரே கருத்தை வெவ்வேறு அமைப்புகளில் மாற்றி எழுதுதல்.'
  ],
  details: [
    {
      title: 'subjonctif-உடன், indicatif-உடன்',
      ta: 'விட்டுக்கொடுப்பு என்பது ஒரு தடை இருந்தும் ஒரு செயல் நடப்பதைக் குறிக்கிறது: அவன் பணக்காரனாக இருந்தாலும் மகிழ்ச்சியாக இல்லை. இணைப்புச் சொல்லைப் பொறுத்து வினையின் வடிவம் மாறுகிறது. "bien que", "quoique" (எழுத்து நடை) ஆகியவற்றுக்குப் பின் subjonctif கட்டாயம். ஆனால் "même si" (… ஆனாலும் கூட) என்பதற்குப் பின் சாதாரண indicatif வருகிறது. இந்த வேறுபாட்டை நினைவில் வைக்க: "si" உடன் ஒருபோதும் subjonctif இல்லை.'
    },
    {
      title: 'பெயர்ச்சொல்லுடனும் வினையுடனும்',
      ta: 'ஒரு பெயர்ச்சொல்லுக்கு முன் "malgré" (… இருந்தும்) வருகிறது: மழை இருந்தும் வெளியே சென்றோம். முறையான நடையில் "en dépit de". முழு வாக்கியத்தை "malgré" க்குப் பின் வைக்க முடியாது; இது தமிழ் பேசுபவர்களின் அடிக்கடி நிகழும் தவறு. "avoir beau", அதன் பின் அடிப்படை வினை, "எவ்வளவு … செய்தாலும்" என்ற பொருள் தருகிறது: எவ்வளவு படித்தாலும் புரியவில்லை. இதில் "avoir" எழுவாய்க்கு (sujet) ஏற்ப மாறுகிறது, "beau" மாறுவதில்லை.'
    },
    {
      title: 'பேச்சு நடையும் மாற்றி எழுதுதலும்',
      ta: 'பேச்சில் விட்டுக்கொடுப்பை எளிமையாகச் சொல்ல வாக்கியத்தின் இறுதியில் "quand même" (அப்படியிருந்தும்) சேர்க்கப்படுகிறது: அவன் சோர்வாக இருந்தான், அப்படியிருந்தும் வந்தான். "pourtant", "cependant" ஆகியவையும் இதே பொருள் தருகின்றன (பாடம் B2-4). B2 நிலையில் ஒரே கருத்தை நான்கு அமைப்புகளில் மாற்றி எழுதத் தெரிந்திருக்க வேண்டும்: subjonctif-உடன், indicatif-உடன், பெயர்ச்சொல்லுடன், "avoir beau" உடன். இது எழுத்தில் சொல்வளத்தைக் காட்டுகிறது.'
    }
  ],
  rules: [
    { fr: 'bien que / quoique + subjonctif', ta: 'subjonctif-உடன்' },
    { fr: 'même si + indicatif', ta: 'indicatif-உடன்' },
    { fr: 'malgré / en dépit de + nom', ta: 'பெயர்ச்சொல்லுடன்' },
    { fr: 'avoir beau + infinitif · …, quand même · pourtant · cependant', ta: 'பிற வழிகள்' }
  ],
  formation: [
    { pattern: 'Bien que + sujet + subjonctif, + proposition principale', ta: 'Bien qu’il soit fatigué, il continue.' },
    { pattern: 'sujet + avoir (conjugué) + beau + infinitif, + résultat contraire', ta: 'Nous avons beau insister, il refuse.' }
  ],
  examples: [
    { fr: 'Bien qu’il soit fatigué, il travaille encore.', ta: 'சோர்வாக இருந்தாலும் அவன் இன்னும் வேலை செய்கிறான்.' },
    { fr: 'Quoiqu’elle ait peu d’expérience, elle a été recrutée.', ta: 'அனுபவம் குறைவாக இருந்தாலும் அவள் பணியமர்த்தப்பட்டாள்.' },
    { fr: 'Même si c’est difficile, je n’abandonnerai pas.', ta: 'கடினமாக இருந்தாலும் நான் கைவிடமாட்டேன்.' },
    { fr: 'Malgré la pluie, nous sommes sortis.', ta: 'மழை பெய்தபோதும் நாங்கள் வெளியே சென்றோம்.' },
    { fr: 'En dépit des difficultés, le projet a abouti.', ta: 'சிரமங்கள் இருந்தும் திட்டம் வெற்றிகரமாக நிறைவேறியது.' },
    { fr: 'J’ai beau chercher, je ne trouve pas mes clés.', ta: 'எவ்வளவு தேடினாலும் என் சாவிகள் கிடைக்கவில்லை.' },
    { fr: 'Il était malade, mais il est venu quand même.', ta: 'அவன் நோயுற்றிருந்தான், அப்படியிருந்தும் வந்தான்.' },
    { fr: 'Elle a beau être jeune, elle est très responsable.', ta: 'இளையவளாக இருந்தாலும் அவள் மிகவும் பொறுப்பானவள்.' }
  ],
  comparison: {
    ta: 'ஒரே கருத்து, நான்கு அமைப்புகள்.',
    items: [
      { fr: 'Bien qu’il pleuve, je sors.', ta: 'subjonctif' },
      { fr: 'Même s’il pleut, je sors.', ta: 'indicatif' },
      { fr: 'Malgré la pluie, je sors.', ta: 'பெயர்ச்சொல்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Bien qu’il ___ riche, il n’est pas heureux.', options: ['soit', 'est', 'était'], answer: 0, explanation: 'சரியான வடிவம்: bien que + subjonctif.' },
      { type: 'choice', prompt: 'Même si tu ___ , je ne changerai pas d’avis.', options: ['insistes', 'insisterais', 'aies insisté'], answer: 0, explanation: 'சரியான வடிவம்: même si + indicatif.' },
      { type: 'choice', prompt: '___ la grève, il est arrivé à l’heure.', options: ['Malgré', 'Bien que', 'Même si'], answer: 0, explanation: 'பெயர்ச்சொல் → malgré.' },
      { type: 'choice', prompt: 'J’ai ___ essayer, ça ne marche pas.', options: ['beau', 'bien', 'belle'], answer: 0, explanation: 'சரியான வடிவம்: avoir beau + infinitif.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Bien qu’elle ___ malade, elle est venue. (être)', answer: 'soit', explanation: 'சரியான வடிவம்: subjonctif → soit.' },
      { type: 'fill', prompt: 'En ___ des difficultés, le projet a réussi. (முறையான நடை)', answer: 'dépit', explanation: 'சரியான வடிவம்: en dépit de.' },
      { type: 'fill', prompt: 'Il était fatigué, mais il est venu quand ___ .', answer: 'même', explanation: 'சரியான வடிவம்: quand même.' },
      { type: 'fill', prompt: 'Nous ___ beau insister, il refuse. (avoir)', answer: 'avons', explanation: 'சரியான வடிவம்: nous avons beau.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Bien qu’il fait froid, nous nous baignons.', answer: 'Bien qu’il fasse froid, nous nous baignons.', accept: ["Bien qu'il fasse froid, nous nous baignons."], explanation: 'சரியான வடிவம்: bien que + subjonctif → fasse.' },
      { type: 'fix', prompt: 'Malgré qu’il pleuve, je sors.', answer: 'Bien qu’il pleuve, je sors.', accept: ["Bien qu'il pleuve, je sors.", 'Malgré la pluie, je sors.'], explanation: 'malgré + பெயர்ச்சொல், அல்லது bien que.' },
      { type: 'translate', prompt: 'எவ்வளவு தேடினாலும் என் சாவிகள் கிடைக்கவில்லை.', answer: 'J’ai beau chercher, je ne trouve pas mes clés.', accept: ["J'ai beau chercher, je ne trouve pas mes clés."], explanation: 'சரியான வடிவம்: avoir beau + infinitif.' },
      { type: 'translate', prompt: 'கடினமாக இருந்தாலும் நான் கைவிடமாட்டேன்.', answer: 'Même si c’est difficile, je n’abandonnerai pas.', accept: ["Même si c'est difficile, je n'abandonnerai pas.", 'Bien que ce soit difficile, je n’abandonnerai pas.', "Bien que ce soit difficile, je n'abandonnerai pas."], explanation: 'சரியான வடிவம்: même si + indicatif / bien que + subjonctif.' }
    ]
  },
  summary: [
    'bien que / quoique + subjonctif; même si + indicatif.',
    'malgré / en dépit de + பெயர்ச்சொல் மட்டும்.',
    'avoir beau + infinitif (எவ்வளவு … செய்தாலும்); பேச்சில் quand même.'
  ],
  conversationTips: [
    { fr: 'C’est cher, mais je le prends quand même.', ta: 'விலை அதிகம், அப்படியிருந்தும் வாங்குகிறேன்.' },
    { fr: 'J’ai beau lui expliquer, il ne comprend pas.', ta: 'எவ்வளவு விளக்கினாலும் அவனுக்குப் புரியவில்லை.' },
    { fr: 'Même si tu ne veux pas, il faut y aller.', ta: 'உனக்கு விருப்பமில்லாவிட்டாலும் போக வேண்டும்.' }
  ]
};

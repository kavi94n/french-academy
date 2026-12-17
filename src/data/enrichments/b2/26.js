// Leçon B2-26 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "… ஆனால் தவிர", "… என்ற நிபந்தனையில்", "… ஆனாலும் கூட" என்று விகுதிகளும் தொடர்களும் நிபந்தனையின் நுணுக்கத்தைக் காட்டுகின்றன. பிரெஞ்சில் ஒவ்வொரு இணைப்பும் ஒரு குறிப்பிட்ட வினை வடிவத்தைக் கோருகிறது: à moins que + subjonctif, au cas où + conditionnel, quand bien même + conditionnel.',
    mistakes: [
      { wrong: 'au cas où il pleut', right: 'au cas où il pleuvrait', why: 'au cas où + conditionnel.' },
      { wrong: 'à condition que tu viens', right: 'à condition que tu viennes', why: 'à condition que + subjonctif.' },
      { wrong: 'Si j’aurais su…', right: 'Si j’avais su…', why: 'si-க்குப் பின் conditionnel இல்லை (பாடம் B2-15).' }
    ],
    tip: '"à moins que" உடன் எழுத்து நடையில் ஒரு "ne" சேர்க்கலாம் (எதிர்மறைப் (négation) பொருள் இல்லை): "à moins qu’il ne pleuve".'
  },
  objectives: [
    'subjonctif எடுக்கும் நிபந்தனை இணைப்புகளைப் பயன்படுத்துதல் (à moins que, à condition que, pourvu que, pour peu que, à supposer que).',
    'conditionnel எடுக்கும் இணைப்புகளைப் பயன்படுத்துதல் (au cas où, quand bien même).',
    'sinon / autrement, avec / sans + பெயர்ச்சொல், en cas de கொண்டு நிபந்தனையைச் சுருக்கமாகச் சொல்லுதல்.'
  ],
  details: [
    {
      title: 'subjonctif-உடன்',
      ta: 'B2 நிலையில் "si" தவிர நுணுக்கமான நிபந்தனை இணைப்புகள் தேவை. அவற்றுக்குப் பின் subjonctif கட்டாயம். ஒரு விதிவிலக்கைச் சொல்ல: "… ஆனால் தவிர". ஒரு நிபந்தனையை விதிக்க: "… என்ற நிபந்தனையில்". ஒரு நிபந்தனை போதுமானது என்று சொல்ல அல்லது ஒரு விருப்பத்தைச் சொல்ல: "… ஆக இருந்தால் போதும்". சிறிய காரணமே போதும் என்று சொல்ல: "சிறிதளவு … ஆனாலே". ஒரு கற்பனை நிலையை முன்வைக்க: "… என்று வைத்துக்கொண்டால்" (பிரெஞ்சு வடிவங்கள் விதிகள் பகுதியில்). எழுவாய் (sujet) ஒன்றாக இருக்கும்போது அடிப்படை வினை கொண்ட சுருக்க வடிவம் பயன்படுகிறது.'
    },
    {
      title: 'conditionnel-உடன்',
      ta: 'இரண்டு இணைப்புகள் conditionnel எடுக்கின்றன. "au cas où" (… ஆனால், … நிகழ்ந்தால்), முன்னெச்சரிக்கையைக் காட்டுகிறது: மழை பெய்தால் என்பதற்காகக் குடை எடுத்துக்கொள். "quand bien même" (… ஆனாலும் கூட), எழுத்து நடை, ஓர் உறுதியான மறுப்பை வலியுறுத்துகிறது: அவன் மன்னிப்புக் கேட்டாலும் கூட மன்னிக்கமாட்டேன். பெயர்ச்சொல்லுடன் சுருக்கமாக: "en cas de" (… ஏற்பட்டால்): தீ ஏற்பட்டால், சிக்கல் ஏற்பட்டால்; அறிவிப்புகளில் அடிக்கடி வருகிறது.'
    },
    {
      title: 'சுருக்கமான நிபந்தனைகள்',
      ta: 'முழு "si" வாக்கியம் இல்லாமலும் நிபந்தனையைச் சொல்லலாம். "sinon" அல்லது "autrement" (இல்லையெனில்): சீக்கிரம் வா, இல்லையெனில் ரயிலைத் தவறவிடுவோம். "avec" அல்லது "sans", அதன் பின் பெயர்ச்சொல், பிறகு conditionnel: உன் உதவி இல்லாமல் நான் தோல்வியடைந்திருப்பேன். ஒரு gérondif (பாடம் B2-6) கூட நிபந்தனையைக் காட்டலாம். இந்த மாற்று வடிவங்கள் எழுத்தில் "si" ஐத் திரும்பத் திரும்பப் பயன்படுத்துவதைத் தவிர்க்கின்றன.'
    }
  ],
  rules: [
    { fr: 'à moins que · à condition que · pourvu que · pour peu que · à supposer que · en admettant que + subjonctif', ta: 'subjonctif' },
    { fr: 'au cas où · quand bien même + conditionnel', ta: 'conditionnel' },
    { fr: 'à condition de · à moins de + infinitif (même sujet) · en cas de + nom', ta: 'infinitif, பெயர்ச்சொல்' },
    { fr: 'sinon · autrement · avec / sans + nom + conditionnel', ta: 'சுருக்கமான நிபந்தனை' }
  ],
  formation: [
    { pattern: 'proposition + à moins que + subjonctif', ta: 'Je viendrai, à moins que tu n’aies besoin de moi.' },
    { pattern: 'Au cas où + conditionnel, + impératif / futur', ta: 'Au cas où tu serais en retard, préviens-moi.' }
  ],
  examples: [
    { fr: 'Je partirai demain, à moins que tu aies besoin de moi.', ta: 'உனக்கு நான் தேவைப்பட்டால் தவிர, நாளை கிளம்புவேன்.' },
    { fr: 'Je te prête ma voiture à condition que tu sois prudent.', ta: 'நீ கவனமாக இருப்பாய் என்ற நிபந்தனையில் என் காரைக் கடன் தருகிறேன்.' },
    { fr: 'Pour peu qu’on l’encourage, il réussira.', ta: 'சிறிது ஊக்கம் கொடுத்தாலே அவன் வெற்றி பெறுவான்.' },
    { fr: 'Prends un parapluie au cas où il pleuvrait.', ta: 'மழை பெய்தால் என்பதற்காகக் குடை எடுத்துக்கொள்.' },
    { fr: 'Quand bien même tu aurais raison, je ne changerai pas d’avis.', ta: 'நீ சரியாக இருந்தாலும் கூட என் கருத்தை மாற்ற மாட்டேன்.' },
    { fr: 'En cas de problème, appelez ce numéro.', ta: 'சிக்கல் ஏற்பட்டால் இந்த எண்ணை அழையுங்கள்.' },
    { fr: 'Dépêche-toi, sinon on va rater le train.', ta: 'சீக்கிரம், இல்லையெனில் ரயிலைத் தவறவிடுவோம்.' },
    { fr: 'Sans ton aide, je n’y serais pas arrivé.', ta: 'உன் உதவி இல்லாமல் நான் இதைச் செய்திருக்க முடியாது.' }
  ],
  comparison: {
    ta: 'இணைப்பைப் பொறுத்து வினை வடிவம்.',
    items: [
      { fr: 'si + indicatif (s’il pleut)', ta: 'சாதாரண நிபந்தனை' },
      { fr: 'à moins que + subjonctif (à moins qu’il pleuve)', ta: 'விதிவிலக்கு' },
      { fr: 'au cas où + conditionnel (au cas où il pleuvrait)', ta: 'முன்னெச்சரிக்கை' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je viendrai, à moins qu’il ___ .', options: ['pleuve', 'pleut', 'pleuvrait'], answer: 0, explanation: 'சரியான வடிவம்: à moins que + subjonctif.' },
      { type: 'choice', prompt: 'Au cas où tu ___ en retard, appelle-moi.', options: ['serais', 'sois', 'es'], answer: 0, explanation: 'சரியான வடிவம்: au cas où + conditionnel.' },
      { type: 'choice', prompt: 'Dépêche-toi, ___ on va rater le bus.', options: ['sinon', 'si', 'pourvu'], answer: 0, explanation: 'sinon = இல்லையெனில்.' },
      { type: 'choice', prompt: '___ cas d’incendie, sortez calmement.', options: ['En', 'Au', 'Dans'], answer: 0, explanation: 'சரியான வடிவம்: en cas de.' }
    ],
    medium: [
      { type: 'fill', prompt: 'à condition que tu ___ prudent (être)', answer: 'sois', explanation: 'சரியான வடிவம்: subjonctif → sois.' },
      { type: 'fill', prompt: 'Quand bien même il s’___ , je ne lui pardonnerais pas. (excuser, conditionnel)', answer: 'excuserait', explanation: 'சரியான வடிவம்: conditionnel → excuserait.' },
      { type: 'fill', prompt: 'Pour ___ qu’on l’aide, il réussira.', answer: 'peu', explanation: 'சரியான வடிவம்: pour peu que.' },
      { type: 'fill', prompt: '___ ton aide, j’aurais échoué. (இல்லாமல்)', answer: 'Sans', explanation: 'sans + பெயர்ச்சொல்.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Prends ton manteau au cas où il fait froid.', answer: 'Prends ton manteau au cas où il ferait froid.', explanation: 'சரியான வடிவம்: au cas où + conditionnel.' },
      { type: 'fix', prompt: 'Je viendrai à condition que tu viens me chercher.', answer: 'Je viendrai à condition que tu viennes me chercher.', explanation: 'சரியான வடிவம்: à condition que + subjonctif → viennes.' },
      { type: 'translate', prompt: 'மழை பெய்தால் என்பதற்காகக் குடை எடுத்துக்கொள்.', answer: 'Prends un parapluie au cas où il pleuvrait.', explanation: 'சரியான வடிவம்: au cas où + conditionnel.' },
      { type: 'translate', prompt: 'உன் உதவி இல்லாமல் நான் இதைச் செய்திருக்க முடியாது.', answer: 'Sans ton aide, je n’y serais pas arrivé.', accept: ["Sans ton aide, je n'y serais pas arrivé.", 'Sans ton aide, je n’y serais pas arrivée.', "Sans ton aide, je n'y serais pas arrivée."], explanation: 'சரியான வடிவம்: sans + conditionnel passé.' }
    ]
  },
  summary: [
    'à moins que, à condition que, pourvu que, pour peu que, à supposer que + subjonctif.',
    'au cas où, quand bien même + conditionnel; en cas de + பெயர்ச்சொல்.',
    'sinon / autrement; avec / sans + பெயர்ச்சொல் + conditionnel.'
  ],
  conversationTips: [
    { fr: 'Prends ton chargeur, au cas où.', ta: 'உன் சார்ஜரை எடுத்துக்கொள், தேவைப்பட்டால்.' },
    { fr: 'D’accord, à condition que tu m’aides.', ta: 'சரி, நீ எனக்கு உதவுவாய் என்றால்.' },
    { fr: 'Pourvu qu’il fasse beau demain !', ta: 'நாளை நல்ல வானிலையாக இருந்தால் போதும்!' }
  ]
};

// Leçon B2-21 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "களைப்பூட்டும் வேலை" (பெயரடை — adjectif) மற்றும் "களைப்படையச் செய்து" (வினையெச்சம்) தெளிவாக வேறுபடுகின்றன. பிரெஞ்சில் இரண்டும் "-ant" இல் முடிவதால் ஒன்றுபோல் ஒலிக்கின்றன; ஆனால் வினை மாறாது, பெயரடை இணங்குகிறது, சில சொற்களின் எழுத்துக்கூட்டலும் வேறுபடுகிறது (fatiguant / fatigant).',
    mistakes: [
      { wrong: 'un travail fatiguant', right: 'un travail fatigant', why: 'பெயரடை (adjectif) → fatigant (u இல்லை).' },
      { wrong: 'des arguments convainquants', right: 'des arguments convaincants', why: 'பெயரடை (adjectif) → convaincant(s).' },
      { wrong: 'des enfants obéissants à leurs parents', right: 'des enfants obéissant à leurs parents', why: 'பின்னால் செயப்படுபொருள் (complément) → participe (மாறாது).' }
    ],
    tip: '"très" சேர்க்க முடிந்தால் அது பெயரடை (adjectif): "un film très passionnant"; பின்னால் ஒரு செயப்படுபொருள் (complément) வந்தால் அது வினை.'
  },
  objectives: [
    'participe présent (வினை, மாறாது) மற்றும் adjectif verbal (பெயரடை, இணங்கும்) ஆகியவற்றை வேறுபடுத்துதல்.',
    'இரண்டையும் அடையாளம் காணும் சோதனைகளைப் பயன்படுத்துதல் (செயப்படுபொருள் (complément), très).',
    'எழுத்துக்கூட்டல் வேறுபடும் இணைகளைச் சரியாக எழுதுதல் (fatiguant / fatigant, convainquant / convaincant, précédant / précédent).'
  ],
  details: [
    {
      title: 'வினையா பெயரடையா (adjectif)?',
      ta: '"-ant" இல் முடியும் சொற்கள் இரண்டு வகையாக இருக்கலாம். வினை வடிவம் ஒரு செயலைக் குறிக்கிறது, அது ஒருபோதும் மாறுவதில்லை: பெற்றோருக்குக் கீழ்ப்படியும் குழந்தைகள். பெயரடை (adjectif) வடிவம் ஒரு நிலையான பண்பைக் குறிக்கிறது, அது பெயர்ச்சொல்லின் பால், எண்ணுக்கு ஏற்ப மாறுகிறது: கீழ்ப்படிதலுள்ள குழந்தைகள், சுவாரசியமான கதை. எழுத்து நடையில், குறிப்பாக நிர்வாக, செய்தி உரைகளில் வினை வடிவம் அடிக்கடி வருகிறது.'
    },
    {
      title: 'அடையாளம் காணும் சோதனைகள்',
      ta: 'எது என்று கண்டுபிடிக்க இரண்டு எளிய சோதனைகள் உள்ளன. முதலாவது: சொல்லுக்குப் பின் ஒரு செயப்படுபொருள் (complément) அல்லது வினையடை இருந்தால் அது வினை வடிவம். இரண்டாவது: சொல்லுக்கு முன் "மிகவும்" (très) சேர்க்க முடிந்தால் அது பெயரடை (adjectif). மூன்றாவது வழி: வாக்கியத்தை "qui" கொண்டு மாற்றி எழுதிப் பாருங்கள்; "… செய்பவர்கள்" என்று வந்தால் வினை. இந்தச் சோதனைகள் இணக்கத்தையும் (accord) எழுத்துக்கூட்டலையும் தீர்மானிக்க உதவுகின்றன.'
    },
    {
      title: 'எழுத்துக்கூட்டல் வேறுபாடுகள்',
      ta: 'சில சொற்களில் வினை வடிவமும் பெயரடை (adjectif) வடிவமும் வேறுபட்டு எழுதப்படுகின்றன; ஒலி ஒன்றே என்பதால் தேர்வில் இவை அடிக்கடி சோதிக்கப்படுகின்றன. "-guant" வினை வடிவம், "-gant" பெயரடை. "-quant" வினை வடிவம், "-cant" பெயரடை. "-ant" வினை வடிவம், "-ent" பெயரடை (விதிகள் பகுதியில் முழுப் பட்டியல்). உதாரணம்: களைப்பூட்டும் வேலை, நம்பவைக்கும் வாதம், முந்தைய வாரம், வேறுபட்ட கருத்து. இவற்றை இணைகளாக மனப்பாடம் செய்யுங்கள்.'
    }
  ],
  rules: [
    { fr: 'participe présent : invariable, suivi d’un complément (des enfants obéissant à leurs parents)', ta: 'வினை வடிவம்' },
    { fr: 'adjectif verbal : accord (des enfants obéissants, une histoire passionnante)', ta: 'பெயரடை (adjectif) வடிவம்' },
    { fr: 'fatiguant / fatigant · convainquant / convaincant · provoquant / provocant · naviguant / navigant', ta: 'gu / g, qu / c' },
    { fr: 'différant / différent · précédant / précédent · négligeant / négligent · excellant / excellent', ta: 'ant / ent' }
  ],
  formation: [
    { pattern: 'nom + participe présent (invariable) + complément', ta: 'des étudiants parlant plusieurs langues' },
    { pattern: 'nom + adjectif verbal (accordé)', ta: 'des discussions passionnantes' }
  ],
  examples: [
    { fr: 'C’est un travail très fatigant.', ta: 'இது மிகவும் களைப்பூட்டும் வேலை.' },
    { fr: 'En fatiguant ses élèves, il n’obtient rien.', ta: 'தன் மாணவர்களைக் களைப்படையச் செய்வதால் அவனுக்கு எதுவும் கிடைப்பதில்லை.' },
    { fr: 'Elle a présenté des arguments convaincants.', ta: 'அவள் நம்பவைக்கும் வாதங்களை முன்வைத்தாள்.' },
    { fr: 'La semaine précédente, il pleuvait.', ta: 'முந்தைய வாரம் மழை பெய்தது.' },
    { fr: 'Le jour précédant la réunion, j’ai tout préparé.', ta: 'கூட்டத்துக்கு முந்தைய நாள் எல்லாவற்றையும் தயார் செய்தேன்.' },
    { fr: 'Nous recherchons des candidats parlant tamoul.', ta: 'தமிழ் பேசும் விண்ணப்பதாரர்களைத் தேடுகிறோம்.' },
    { fr: 'C’est une histoire passionnante.', ta: 'இது ஆர்வமூட்டும் கதை.' },
    { fr: 'Nous avons des avis différents.', ta: 'எங்களுக்கு வேறுபட்ட கருத்துகள் உள்ளன.' }
  ],
  comparison: {
    ta: 'ஒலி ஒன்று, எழுத்து வேறு.',
    items: [
      { fr: 'fatiguant (verbe) / fatigant (adjectif)', ta: 'களைப்படையச் செய்து / களைப்பூட்டும்' },
      { fr: 'convainquant / convaincant', ta: 'நம்பவைத்து / நம்பவைக்கும்' },
      { fr: 'précédant / précédent', ta: 'முன்னால் வந்து / முந்தைய' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'un travail très ___', options: ['fatigant', 'fatiguant', 'fatiguants'], answer: 0, explanation: 'பெயரடை (adjectif) → fatigant.' },
      { type: 'choice', prompt: 'des arguments ___', options: ['convaincants', 'convainquants', 'convainquant'], answer: 0, explanation: 'பெயரடை (adjectif) பன்மை → convaincants.' },
      { type: 'choice', prompt: 'des étudiants ___ trois langues', options: ['parlant', 'parlants', 'parlantes'], answer: 0, explanation: 'செயப்படுபொருள் (complément) → participe (மாறாது).' },
      { type: 'choice', prompt: 'la semaine ___', options: ['précédente', 'précédante', 'précédant'], answer: 0, explanation: 'பெயரடை (adjectif) → précédente.' }
    ],
    medium: [
      { type: 'fill', prompt: 'une histoire ___ (passionner, பெயரடை (adjectif))', answer: 'passionnante', explanation: 'பெண்பால் → passionnante.' },
      { type: 'fill', prompt: 'Nous avons des avis ___ . (வேறுபட்ட)', answer: 'différents', explanation: 'பெயரடை (adjectif) → différents.' },
      { type: 'fill', prompt: 'des enfants ___ à leurs parents (obéir, வினை)', answer: 'obéissant', explanation: 'சரியான வடிவம்: participe → obéissant.' },
      { type: 'fill', prompt: 'le jour ___ la réunion (précéder, வினை)', answer: 'précédant', explanation: 'செயப்படுபொருள் (complément) → précédant.' }
    ],
    hard: [
      { type: 'fix', prompt: 'C’est un film très fatiguant.', answer: 'C’est un film très fatigant.', accept: ["C'est un film très fatigant."], explanation: 'très → பெயரடை (adjectif) → fatigant.' },
      { type: 'fix', prompt: 'Nous cherchons des employés parlants anglais.', answer: 'Nous cherchons des employés parlant anglais.', explanation: 'செயப்படுபொருள் (complément) → parlant (மாறாது).' },
      { type: 'translate', prompt: 'அவள் நம்பவைக்கும் வாதங்களை முன்வைத்தாள்.', answer: 'Elle a présenté des arguments convaincants.', explanation: 'சரியான வடிவம்: convaincants.' },
      { type: 'translate', prompt: 'இது மிகவும் களைப்பூட்டும் வேலை.', answer: 'C’est un travail très fatigant.', accept: ["C'est un travail très fatigant."], explanation: 'சரியான வடிவம்: fatigant.' }
    ]
  },
  summary: [
    'participe présent = வினை, மாறாது, பின்னால் செயப்படுபொருள் (complément).',
    'adjectif verbal = பெயரடை, இணங்கும்; très சேர்க்க முடியும்.',
    'fatiguant / fatigant, convainquant / convaincant, précédant / précédent, différant / différent.'
  ],
  conversationTips: [
    { fr: 'Quelle journée fatigante !', ta: 'எவ்வளவு களைப்பான நாள்!' },
    { fr: 'Ton idée est intéressante.', ta: 'உன் யோசனை சுவாரசியமானது.' },
    { fr: 'Ce n’est pas très convaincant.', ta: 'அது அவ்வளவு நம்பும்படியாக இல்லை.' }
  ]
};

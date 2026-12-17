// Leçon B1-8 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "அங்கே போகிறேன்", "அதில் கொஞ்சம் சாப்பிடுகிறேன்" என்று இடமும் அளவும் தனிச் சொற்களால் சொல்லப்படுகின்றன. பிரெஞ்சில் y (அங்கே, அதைப் பற்றி) மற்றும் en (அதில், அதைப் பற்றி, அவற்றில்) என்ற இரண்டு சிறிய பிரதிப்பெயர்கள் (pronom) முழுத் தொடரையும் மாற்றுகின்றன; அவை வினைக்கு முன் வருகின்றன. மனிதர்களுக்கு இவை பொதுவாகப் பயன்படுவதில்லை.',
    mistakes: [
      { wrong: 'Je vais y à Paris.', right: 'J’y vais.', why: 'y முழு இடத்தொடரையும் மாற்றுகிறது.' },
      { wrong: 'J’ai deux.', right: 'J’en ai deux.', why: 'எண்ணுடன் பெயர்ச்சொல் விடப்பட்டால் en கட்டாயம்.' },
      { wrong: 'Je pense à ma mère → J’y pense.', right: 'Je pense à elle.', why: 'மனிதர்களுக்கு à + வலியுறுத்தும் பிரதிப்பெயர் (pronom).' }
    ],
    tip: '"Il n’y en a plus" (இனி இல்லை) — y, en இரண்டும் ஒன்றாக; y எப்போதும் en-க்கு முன்.'
  },
  objectives: [
    'y கொண்டு இடத்தையும் à + பொருளையும் மாற்றுதல் (J’y vais, J’y pense).',
    'en கொண்டு de + பெயர்ச்சொல்லையும் அளவையும் மாற்றுதல் (J’en mange, J’en ai deux).',
    'passé composé, எதிர்மறை (négation), அடிப்படை வினையுடன் y, en-ஐ வைத்தலும் பொதுவான தொடர்களைப் பயன்படுத்துதலும்.'
  ],
  details: [
    {
      title: 'y: இடம், à + பொருள்',
      ta: 'y இரண்டு வகையான தொடர்களை மாற்றுகிறது. முதலாவது, à, en, chez, dans போன்ற முன்னிடைச்சொற்களுடன் வரும் இடம்: "Je vais à Paris" → "J’y vais" (அங்கே போகிறேன்). இரண்டாவது, à-வுடன் வரும் பொருள் அல்லது கருத்து (மனிதர் அல்ல): "Je pense à mon examen" → "J’y pense" (அதைப் பற்றி நினைக்கிறேன்). மனிதரைக் குறிக்கும்போது "à lui", "à elle" பயன்படுத்துங்கள்: "Je pense à elle". இந்த வேறுபாடு பேச்சில் அடிக்கடி தவறாகிறது.'
    },
    {
      title: 'en: de + பெயர்ச்சொல், அளவு',
      ta: 'en பெரும்பாலும் de-வுடன் வரும் பகுதியை மாற்றுகிறது. முதலாவது, பகுதிச் சுட்டிடைச்சொல் கொண்ட உணவும் பொருளும் (பாடம் A2-1): "J’en mange" (அதில் கொஞ்சம் சாப்பிடுகிறேன்). இரண்டாவது, de எடுக்கும் வினைகள்: "J’en parle" (அதைப் பற்றிப் பேசுகிறேன்). வாக்கியத்தில் ஓர் எண் அல்லது அளவுச் சொல் இருந்தால், அது வினைக்குப் பின் தங்குகிறது, பெயர்ச்சொல் மட்டும் en ஆகிறது: "J’en ai deux". இங்கே en-ஐ விட்டுவிடுவது தமிழ் பேசுபவர்களின் மிகப் பொதுவான தவறு; தமிழில் "இரண்டு இருக்கிறது" என்று சொன்னால் போதும்.'
    },
    {
      title: 'இடமும் அன்றாடத் தொடர்களும்',
      ta: 'y, en மற்ற பிரதிப்பெயர்களைப் (pronom) போலவே வினைக்கு முன் வருகின்றன. கூட்டு வடிவத்தில் துணை வினைக்கு (auxiliaire) முன்: "J’y suis allé". இரண்டு வினைகள் கொண்ட அமைப்பில் அடிப்படை வினைக்கு முன்: "Je vais y aller". இரண்டும் சேர்ந்து வந்தால் y முதலில் வருகிறது: "Il y en a". en-க்குப் பின் participe இணக்கம் (accord) பெறுவதில்லை. பல நிலையான அன்றாடத் தொடர்கள் இவற்றைக் கொண்டுள்ளன; அவற்றை முழுத் தொடராகவே மனப்பாடம் செய்யுங்கள் (உரையாடல் பகுதியைப் பாருங்கள்).'
    }
  ],
  rules: [
    { fr: 'y = à / en / chez / dans + lieu · à + chose : J’y vais · J’y pense', ta: 'y' },
    { fr: 'en = de + nom · du / de la / des + nom : J’en mange · J’en parle', ta: 'en' },
    { fr: 'quantité : J’en ai deux · J’en ai beaucoup · J’en veux un peu', ta: 'அளவு' },
    { fr: 'ordre : y avant en (Il y en a) · pas d’accord avec en', ta: 'வரிசை' }
  ],
  formation: [
    { pattern: 'sujet + y / en + avoir / être + participe', ta: 'Nous y sommes allés l’année dernière.' },
    { pattern: 'sujet + en + verbe + nombre / quantité', ta: 'Tu en veux combien ? — J’en veux trois.' }
  ],
  examples: [
    { fr: 'Tu vas à la poste ? — Oui, j’y vais maintenant.', ta: 'அஞ்சலகத்துக்குப் போகிறாயா? — ஆம், இப்போது அங்கே போகிறேன்.' },
    { fr: 'Tu penses à ton entretien ? — Oui, j’y pense tout le temps.', ta: 'நேர்காணலைப் பற்றி நினைக்கிறாயா? — ஆம், எப்போதும் அதைப் பற்றி நினைக்கிறேன்.' },
    { fr: 'Tu veux du thé ? — Oui, j’en veux bien.', ta: 'தேநீர் வேண்டுமா? — ஆம், கொஞ்சம் வேண்டும்.' },
    { fr: 'Combien d’enfants avez-vous ? — J’en ai trois.', ta: 'உங்களுக்கு எத்தனை குழந்தைகள்? — மூன்று.' },
    { fr: 'Il parle de son pays ? — Oui, il en parle souvent.', ta: 'அவன் தன் நாட்டைப் பற்றிப் பேசுகிறானா? — ஆம், அடிக்கடி அதைப் பற்றிப் பேசுகிறான்.' },
    { fr: 'Nous y sommes allés l’année dernière.', ta: 'கடந்த ஆண்டு நாங்கள் அங்கே போனோம்.' },
    { fr: 'Il n’y en a plus.', ta: 'இனி இல்லை / தீர்ந்துவிட்டது.' },
    { fr: 'Allez, on y va !', ta: 'சரி, போகலாம்!' }
  ],
  comparison: {
    ta: 'y ↔ en.',
    items: [
      { fr: 'Je vais au marché. → J’y vais.', ta: 'இடம் → y' },
      { fr: 'Je reviens du marché. → J’en reviens.', ta: 'de + இடம் → en' },
      { fr: 'Je pense à ça. → J’y pense. / Je parle de ça. → J’en parle.', ta: 'à → y ; de → en' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Tu vas à Lyon ? — Oui, j’___ vais.', options: ['y', 'en', 'le'], answer: 0, explanation: 'à + இடம் → y.' },
      { type: 'choice', prompt: 'Tu manges du pain ? — Oui, j’___ mange.', options: ['y', 'en', 'le'], answer: 1, explanation: 'du + பெயர்ச்சொல் → en.' },
      { type: 'choice', prompt: 'Tu as des frères ? — Oui, j’___ ai deux.', options: ['les', 'y', 'en'], answer: 2, explanation: 'எண்ணுடன் → en.' },
      { type: 'choice', prompt: 'Tu penses à ton examen ? — Oui, j’___ pense.', options: ['y', 'en', 'lui'], answer: 0, explanation: 'penser à + பொருள் → y.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Il parle de son travail ? — Oui, il ___ parle.', answer: 'en', explanation: 'சரியான வடிவம்: parler de → en.' },
      { type: 'fill', prompt: 'Il n’y ___ a plus.', answer: 'en', explanation: 'y + en; தொடர் "il n’y en a plus".' },
      { type: 'fill', prompt: 'Vous êtes allés en Inde ? — Oui, nous ___ sommes allés.', answer: 'y', explanation: 'en + நாடு (இடம்) → y.' },
      { type: 'fill', prompt: 'Je vais ___ réfléchir. (அதைப் பற்றி)', answer: 'y', explanation: 'réfléchir à → y, அடிப்படை வினைக்கு முன்.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Combien de sœurs ? — J’ai deux.', answer: 'J’en ai deux.', accept: ["J'en ai deux."], explanation: 'எண்ணுடன் en கட்டாயம்.' },
      { type: 'fix', prompt: 'Je pense à ma mère. → J’y pense.', answer: 'Je pense à elle.', explanation: 'மனிதர் → à + elle.' },
      { type: 'translate', prompt: 'இனி இல்லை.', answer: 'Il n’y en a plus.', accept: ["Il n'y en a plus."], explanation: 'சரியான வடிவம்: y + en + plus.' },
      { type: 'translate', prompt: 'கடந்த ஆண்டு நாங்கள் அங்கே போனோம்.', answer: 'Nous y sommes allés l’année dernière.', accept: ["Nous y sommes allés l'année dernière.", 'On y est allés l’année dernière.', "On y est allés l'année dernière."], explanation: 'y துணை வினைக்கு (auxiliaire) முன்.' }
    ]
  },
  summary: [
    'y = இடம், à + பொருள் (மனிதர் அல்ல).',
    'en = de + பெயர்ச்சொல், பகுதிச் சுட்டிடைச்சொல், எண் / அளவு (J’en ai deux).',
    'வினைக்கு முன்; y, en-க்கு முன் (Il y en a); On y va, Je m’en vais.'
  ],
  conversationTips: [
    { fr: 'Vas-y, je t’écoute.', ta: 'சொல், கேட்கிறேன்.' },
    { fr: 'Je m’en vais, à demain !', ta: 'நான் கிளம்புகிறேன், நாளை பார்க்கலாம்!' },
    { fr: 'Je n’en peux plus !', ta: 'இனி என்னால் முடியாது!' }
  ]
};

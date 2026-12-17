// Leçon A1-39 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழ் வினைகள் பெரும்பாலும் ஒழுங்கான முறையில் விகுதி பெறுகின்றன. பிரெஞ்சில் வினைகள் மூன்று குழுக்கள்: -er வினைகள் (ஒழுங்கானவை, மிக அதிகம்), finir போன்ற -ir வினைகள் (ஒழுங்கானவை), மற்றவை (ஒழுங்கற்றவை, ஆனால் அன்றாடம் அதிகம் பயன்படுபவை).',
    mistakes: [
      { wrong: 'Nous finons à cinq heures.', right: 'Nous finissons à cinq heures.', why: 'இரண்டாம் குழு: nous finissons.' },
      { wrong: 'Nous boivons du thé.', right: 'Nous buvons du thé.', why: 'boire ஒழுங்கற்றது: nous buvons.' },
      { wrong: 'Ils dormissent.', right: 'Ils dorment.', why: 'dormir மூன்றாம் குழு; -iss- இல்லை.' }
    ],
    tip: 'ஒரு புதிய -ir வினையைப் பார்த்தால் nous வடிவத்தைச் சரிபாருங்கள்: -issons என்றால் finir போல, இல்லையென்றால் தனியாகக் கற்க வேண்டும்.'
  },
  objectives: [
    'பிரெஞ்சு வினைகளின் மூன்று குழுக்களை அடையாளம் காணுதல்.',
    'finir போன்ற இரண்டாம் குழு வினைகளை நிகழ்காலத்தில் இணைத்தல்.',
    'அன்றாட ஒழுங்கற்ற வினைகளைப் பயன்படுத்துதல் (voir, savoir, lire, écrire, boire, dormir).'
  ],
  details: [
    {
      title: 'மூன்று குழுக்கள்',
      ta: 'முதல் குழு: -er-இல் முடியும் வினைகள்; பிரெஞ்சு வினைகளில் பெரும்பாலானவை இவையே, ஒரே முறையில் இணைகின்றன (parler, aimer). aller மட்டும் விதிவிலக்கு. இரண்டாம் குழு: -ir-இல் முடிந்து, "நாங்கள்" வடிவத்தில் -issons பெறும் வினைகள் (finir, choisir); இவையும் ஒழுங்கானவை. மூன்றாம் குழு: மீதி எல்லாம்; ஒழுங்கற்றவை, ஒவ்வொன்றையும் தனியாகக் கற்க வேண்டும்.'
    },
    {
      title: 'இரண்டாம் குழு: finir',
      ta: 'finir (முடித்தல்) போன்ற வினைகளில் வேர் fin-; ஒருமையில் -is, -is, -it, பன்மையில் -issons, -issez, -issent சேர்கின்றன. இதே முறையில் choisir (தேர்ந்தெடுத்தல்), réussir (வெற்றி பெறுதல்), grandir (வளர்தல்) இணைகின்றன. ஒருமையின் மூன்று வடிவங்களும் ஒரே மாதிரி ஒலிக்கின்றன; பன்மையில் ஒலிக்கும் "ஸ்" ஒலியைக் கவனியுங்கள்.'
    },
    {
      title: 'அன்றாட ஒழுங்கற்றவை',
      ta: 'அதிகம் பயன்படும் சில ஒழுங்கற்ற வினைகள்: பார்த்தல், தெரிதல், சொல்லுதல், படித்தல், எழுதுதல், குடித்தல், வெளியே போதல், தூங்குதல் (பிரெஞ்சு வடிவங்கள் விதிகள் பகுதியில்). இவற்றை அட்டவணையாக மனப்பாடம் செய்வதைவிட, அன்றாட வாக்கியங்களில் பயன்படுத்திக் கற்பது எளிது. savoir-க்குப் பின் அடிப்படை வினை வந்தால் "செய்யத் தெரியும்" என்று பொருள்: "Je sais nager" (எனக்கு நீச்சல் தெரியும்).'
    }
  ],
  rules: [
    { fr: '1er groupe : -er (parler) · 2e groupe : -ir / -issons (finir) · 3e groupe : les autres', ta: 'மூன்று குழுக்கள்' },
    { fr: 'finir : finis, finis, finit, finissons, finissez, finissent', ta: 'இரண்டாம் குழு' },
    { fr: 'voir : vois, vois, voit, voyons, voyez, voient', ta: 'பார்த்தல்' },
    { fr: 'savoir : sais · lire : lis · écrire : écris · boire : bois · dormir : dors', ta: 'ஒழுங்கற்றவை (நான் வடிவம்)' }
  ],
  formation: [
    { pattern: 'radical + is / is / it / issons / issez / issent', ta: 'choisir → je choisis, nous choisissons' },
    { pattern: 'savoir + infinitif', ta: 'Je sais conduire. எனக்கு வாகனம் ஓட்டத் தெரியும்.' }
  ],
  examples: [
    { fr: 'Je finis mon travail à cinq heures.', ta: 'நான் ஐந்து மணிக்கு வேலையை முடிக்கிறேன்.' },
    { fr: 'Nous choisissons un cadeau pour Amma.', ta: 'அம்மாவுக்கு ஒரு பரிசைத் தேர்ந்தெடுக்கிறோம்.' },
    { fr: 'Les enfants grandissent vite.', ta: 'குழந்தைகள் வேகமாக வளர்கிறார்கள்.' },
    { fr: 'Tu vois le bus ?', ta: 'உனக்குப் பேருந்து தெரிகிறதா?' },
    { fr: 'Je sais nager.', ta: 'எனக்கு நீச்சல் தெரியும்.' },
    { fr: 'Elle lit le journal le matin.', ta: 'அவள் காலையில் செய்தித்தாள் படிக்கிறாள்.' },
    { fr: 'Nous buvons du thé au lait.', ta: 'நாங்கள் பால் தேநீர் குடிக்கிறோம்.' },
    { fr: 'Le bébé dort dans sa chambre.', ta: 'குழந்தை தன் அறையில் தூங்குகிறது.' }
  ],
  comparison: {
    ta: 'ஒரே -ir முடிவு, இரண்டு குழுக்கள்: nous வடிவம் வேறுபாட்டைக் காட்டுகிறது.',
    items: [
      { fr: 'finir → nous finissons', ta: 'இரண்டாம் குழு (ஒழுங்கானது)' },
      { fr: 'dormir → nous dormons', ta: 'மூன்றாம் குழு (ஒழுங்கற்றது)' },
      { fr: 'sortir → nous sortons', ta: 'மூன்றாம் குழு' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Nous ___ à six heures. (finir)', options: ['finons', 'finissons', 'finissez'], answer: 1, explanation: 'இரண்டாம் குழு; நாங்கள் → finissons.' },
      { type: 'choice', prompt: 'Je ___ nager. (savoir)', options: ['sais', 'sait', 'savons'], answer: 0, explanation: 'savoir; நான் → je sais.' },
      { type: 'choice', prompt: 'Parler appartient au…', options: ['1er groupe', '2e groupe', '3e groupe'], answer: 0, explanation: '-er வினை → முதல் குழு.' },
      { type: 'choice', prompt: 'Ils ___ beaucoup. (dormir)', options: ['dorment', 'dormissent', 'dormont'], answer: 0, explanation: 'dormir மூன்றாம் குழு; அவர்கள் → dorment.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Tu ___ quel plat ? (choisir)', answer: 'choisis', explanation: 'இரண்டாம் குழு; நீ → choisis.' },
      { type: 'fill', prompt: 'Vous ___ la mer d’ici ? (voir)', answer: 'voyez', explanation: 'voir; நீங்கள் → voyez.' },
      { type: 'fill', prompt: 'Elle ___ une lettre. (écrire)', answer: 'écrit', explanation: 'écrire; அவள் → écrit.' },
      { type: 'fill', prompt: 'Nous ___ de l’eau. (boire)', answer: 'buvons', explanation: 'boire ஒழுங்கற்றது; நாங்கள் → buvons.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Ils finent le repas.', answer: 'Ils finissent le repas.', explanation: 'இரண்டாம் குழு; அவர்கள் → finissent.' },
      { type: 'fix', prompt: 'Je lise un livre.', answer: 'Je lis un livre.', explanation: 'lire; நான் → je lis.' },
      { type: 'translate', prompt: 'எனக்கு வாகனம் ஓட்டத் தெரியும்.', answer: 'Je sais conduire.', explanation: 'savoir + அடிப்படை வினை = செய்யத் தெரியும்.' },
      { type: 'translate', prompt: 'குழந்தைகள் தூங்குகிறார்கள்.', answer: 'Les enfants dorment.', explanation: 'dormir; அவர்கள் → dorment.' }
    ]
  },
  summary: [
    'மூன்று குழுக்கள்: -er (ஒழுங்கானது), -ir / -issons (ஒழுங்கானது), மற்றவை (ஒழுங்கற்றவை).',
    'finir: finis, finis, finit, finissons, finissez, finissent.',
    'voir, savoir, lire, écrire, boire, dormir — வாக்கியங்களுடன் கற்றுக்கொள்ளுங்கள்.'
  ],
  conversationTips: [
    { fr: 'Je ne sais pas.', ta: 'எனக்குத் தெரியாது.' },
    { fr: 'Tu finis à quelle heure ?', ta: 'வேலை அல்லது வகுப்பு எப்போது முடியும் என்று கேட்க.' },
    { fr: 'On se voit demain ?', ta: 'நாளை சந்திக்கலாமா?' }
  ]
};

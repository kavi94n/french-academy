// Leçon A1-36 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "செய்", "எடு" போன்ற வினைகள் பொருளுக்கு ஏற்ப வேறு வினைகளாக மாறுகின்றன: "சமை", "பேருந்தில் போ", "குளி". பிரெஞ்சில் faire, prendre ஆகிய இரண்டு வினைகளே பல அன்றாடச் செயல்களுக்குப் பயன்படுகின்றன: faire la cuisine (சமை), prendre le bus (பேருந்தில் போ), prendre une douche (குளி).',
    mistakes: [
      { wrong: 'Vous faisez la cuisine.', right: 'Vous faites la cuisine.', why: 'faire: vous faites.' },
      { wrong: 'Ils prendent le train.', right: 'Ils prennent le train.', why: 'prendre: ils prennent (இரட்டை n).' },
      { wrong: 'Je prends bus.', right: 'Je prends le bus.', why: 'prendre + article + வாகனம்.' }
    ],
    tip: 'faire, prendre ஆகியவற்றுடன் வரும் தொடர்களை முழுமையாக மனப்பாடம் செய்யுங்கள்: faire les courses, prendre un café.'
  },
  objectives: [
    'faire (செய்), prendre (எடு) ஆகிய ஒழுங்கற்ற வினைகளை நிகழ்காலத்தில் இணைத்தல்.',
    'faire, prendre கொண்ட அன்றாடத் தொடர்களைப் பயன்படுத்துதல் (faire les courses, prendre le bus).',
    'prendre போல இணையும் apprendre, comprendre வினைகளைப் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'faire: செய்',
      ta: 'faire ஒழுங்கற்ற வினை; நீங்கள் (vous) என்ற வடிவம் மிகவும் சிறப்பானது, அதில் வழக்கமான -ez முடிவு இல்லை: "vous faites". faire என்பதன் அடிப்படைப் பொருள் "செய்தல்" என்றாலும், தமிழில் தனித்தனி வினைகளால் சொல்லப்படும் பல அன்றாடச் செயல்கள் பிரெஞ்சில் faire கொண்டு சொல்லப்படுகின்றன: சமைத்தல், கடைக்குப் போய்ப் பொருட்கள் வாங்குதல், உடற்பயிற்சி, வீட்டைச் சுத்தம் செய்தல். இந்தத் தொடர்களை விதிகள் பகுதியிலும் எடுத்துக்காட்டுகளிலும் பாருங்கள்.'
    },
    {
      title: 'prendre: எடு',
      ta: 'prendre வினையின் ஒருமை வடிவங்கள் ஒலியில் ஒன்றுபோல இருக்கின்றன; பன்மையில் மாற்றம் கவனிக்க வேண்டியது: நாம், நீங்கள் வடிவங்களில் ஒரு n மட்டும், அவர்கள் வடிவத்தில் இரண்டு n. prendre என்பதன் அடிப்படைப் பொருள் "எடுத்தல்"; ஆனால் வாகனத்தில் பயணம் செய்தல், ஒரு பானம் குடித்தல், குளித்தல், சந்திப்பு நேரம் பெறுதல் போன்றவற்றுக்கும் இதே வினை பயன்படுகிறது: "prendre le bus", "prendre un café".'
    },
    {
      title: 'apprendre, comprendre',
      ta: 'prendre-இலிருந்து உருவான வினைகளும் அதே போல இணைகின்றன: apprendre (கற்றுக்கொள்), comprendre (புரிந்துகொள்). "J’apprends le français" (நான் பிரெஞ்சு கற்றுக்கொள்கிறேன்), "Je ne comprends pas" (எனக்குப் புரியவில்லை). ஒரு வினையைக் கற்றால் மூன்றும் கிடைக்கின்றன.'
    }
  ],
  rules: [
    { fr: 'faire : je fais, tu fais, il fait, nous faisons, vous faites, ils font', ta: 'செய் — ஒழுங்கற்றது' },
    { fr: 'prendre : je prends, tu prends, il prend, nous prenons, vous prenez, ils prennent', ta: 'எடு — ஒழுங்கற்றது' },
    { fr: 'apprendre, comprendre = comme prendre', ta: 'prendre போலவே' }
  ],
  formation: [
    { pattern: 'faire + du / de la / les + activité', ta: 'faire du sport, faire de la musique, faire les courses' },
    { pattern: 'prendre + le / la / un + moyen de transport ou boisson', ta: 'prendre le train, prendre un thé' }
  ],
  examples: [
    { fr: 'Je fais les courses le samedi.', ta: 'நான் சனிக்கிழமைகளில் பொருட்கள் வாங்குகிறேன்.' },
    { fr: 'Ma femme fait la cuisine, je fais la vaisselle.', ta: 'என் மனைவி சமைக்கிறாள், நான் பாத்திரம் கழுவுகிறேன்.' },
    { fr: 'Vous faites du sport ?', ta: 'நீங்கள் உடற்பயிற்சி செய்கிறீர்களா?' },
    { fr: 'Qu’est-ce que tu fais ce soir ?', ta: 'இன்று மாலை என்ன செய்கிறாய்?' },
    { fr: 'Je prends le bus à huit heures.', ta: 'நான் எட்டு மணிக்குப் பேருந்தில் போகிறேன்.' },
    { fr: 'Nous prenons un café ensemble.', ta: 'நாங்கள் சேர்ந்து காபி குடிக்கிறோம்.' },
    { fr: 'Ils prennent le train pour Lyon.', ta: 'அவர்கள் லியோனுக்கு ரயிலில் போகிறார்கள்.' },
    { fr: 'Je comprends un peu le français.', ta: 'எனக்குப் பிரெஞ்சு கொஞ்சம் புரியும்.' }
  ],
  comparison: {
    ta: 'ஒரே பிரெஞ்சு வினை, பல தமிழ் வினைகள்: செயலைச் சேர்த்துத் தொடராகக் கற்றுக்கொள்ளுங்கள்.',
    items: [
      { fr: 'faire la cuisine', ta: 'சமைத்தல்' },
      { fr: 'prendre une douche', ta: 'குளித்தல்' },
      { fr: 'prendre le métro', ta: 'மெட்ரோவில் போதல்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Vous ___ la cuisine ?', options: ['faisez', 'faites', 'font'], answer: 1, explanation: 'faire; நீங்கள் → vous faites.' },
      { type: 'choice', prompt: 'Je ___ le métro.', options: ['prends', 'prend', 'prenons'], answer: 0, explanation: 'prendre; நான் → je prends.' },
      { type: 'choice', prompt: 'Ils ___ du sport.', options: ['faisent', 'font', 'fait'], answer: 1, explanation: 'faire; அவர்கள் → ils font.' },
      { type: 'choice', prompt: 'Elles ___ le train.', options: ['prenent', 'prennent', 'prendent'], answer: 1, explanation: 'prendre: elles prennent (இரட்டை n).' }
    ],
    medium: [
      { type: 'fill', prompt: 'Nous ___ les courses. (faire)', answer: 'faisons', explanation: 'faire; நாங்கள் → nous faisons.' },
      { type: 'fill', prompt: 'Tu ___ un café ? (prendre)', answer: 'prends', explanation: 'prendre; நீ → tu prends.' },
      { type: 'fill', prompt: 'J’___ le français. (apprendre)', answer: 'apprends', explanation: 'apprendre = prendre போல: j’apprends.' },
      { type: 'fill', prompt: 'Il ne ___ pas. (comprendre)', answer: 'comprend', explanation: 'comprendre prendre போல; அவன் → il comprend.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Vous faisez du sport ?', answer: 'Vous faites du sport ?', explanation: 'vous faites ; faisez என்ற வடிவம் இல்லை.' },
      { type: 'fix', prompt: 'Ils prendent le bus.', answer: 'Ils prennent le bus.', explanation: 'அவர்கள் → ils prennent (இரட்டை n).' },
      { type: 'translate', prompt: 'நான் பேருந்தில் வேலைக்குப் போகிறேன்.', answer: 'Je prends le bus pour aller au travail.', accept: ['Je vais au travail en bus.'], explanation: 'prendre le bus, அல்லது aller en bus.' },
      { type: 'translate', prompt: 'எனக்குப் புரியவில்லை.', answer: 'Je ne comprends pas.', explanation: 'comprendre + எதிர்மறை (négation) ne … pas.' }
    ]
  },
  summary: [
    'faire: fais, fais, fait, faisons, faites, font.',
    'prendre: prends, prends, prend, prenons, prenez, prennent ; apprendre, comprendre அதே போல.',
    'faire les courses, faire la cuisine ; prendre le bus, prendre un café.'
  ],
  conversationTips: [
    { fr: 'Qu’est-ce que vous faites dans la vie ?', ta: 'ஒருவரின் வேலையைக் கேட்க.' },
    { fr: 'Je prends ça, s’il vous plaît.', ta: 'கடையில் அல்லது உணவகத்தில் தேர்ந்தெடுத்ததைச் சொல்ல.' },
    { fr: 'Pardon, je ne comprends pas.', ta: 'புரியவில்லை என்று மரியாதையாகச் சொல்ல.' }
  ]
};

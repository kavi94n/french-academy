// Leçon B1-28 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "பாடிக்கொண்டே குளிக்கிறான்", "படிப்பதால் கற்கிறோம்", "சீக்கிரம் கிளம்பினால்" என்று வினையெச்சங்கள் பல பொருள்களைத் தருகின்றன. பிரெஞ்சில் gérondif (en + -ant) ஒரே வடிவத்தில் ஒரே நேரம், வழிமுறை, நிபந்தனை ஆகியவற்றைக் குறிக்கிறது. இரண்டு செயல்களுக்கும் எழுவாய் (sujet) ஒன்றாக இருக்க வேண்டும்.',
    mistakes: [
      { wrong: 'En marchant dans la rue, un chien m’a mordu.', right: 'Pendant que je marchais dans la rue, un chien m’a mordu.', why: 'gérondif-இன் எழுவாய் (sujet) முதன்மை வாக்கியத்தின் எழுவாயே (இங்கே நாய் அல்ல).' },
      { wrong: 'en étudiant → en étudyant', right: 'en étudiant', why: 'nous étudions → étudi- + ant.' },
      { wrong: 'en savant', right: 'en sachant', why: 'savoir → sachant (ஒழுங்கற்றது).' }
    ],
    tip: '"tout en" + -ant = "… இருந்தபோதிலும்" அல்லது "… செய்துகொண்டே": "Tout en étant riche, il vit simplement."'
  },
  objectives: [
    'nous வடிவத்திலிருந்து gérondif-ஐ அமைத்தல் (nous chantons → en chantant) மற்றும் ஒழுங்கற்றவை (en étant, en ayant, en sachant).',
    'ஒரே நேரம், வழிமுறை, நிபந்தனை ஆகிய மூன்று பொருள்களிலும் gérondif-ஐப் பயன்படுத்துதல்.',
    'ஒரே எழுவாய் (sujet) என்ற விதியைப் பின்பற்றுதலும் tout en கொண்டு எதிர்நிலையைச் சொல்லுதலும்.'
  ],
  details: [
    {
      title: 'அமைப்பு',
      ta: 'இந்த வடிவம் இரண்டு பகுதிகளால் ஆனது: "en" என்ற சிறு சொல், அதன் பின் தற்போதைய வினையெச்சம். அந்த வினையெச்சத்தை அமைக்க, நிகழ்காலத்தின் "நாங்கள்" வடிவத்திலிருந்து அதன் இறுதிப் பகுதியை நீக்கி, -ant சேர்க்க வேண்டும்: "nous chantons" என்பதிலிருந்து "en chantant". இந்த விதி கிட்டத்தட்ட எல்லா வினைகளுக்கும் பொருந்துகிறது, ஒழுங்கற்ற வினைகள் உட்பட. மூன்று விதிவிலக்குகள் மட்டுமே உள்ளன: இருத்தல், வைத்திருத்தல், அறிதல் (வடிவங்கள் விதிகள் பகுதியில்). இந்த வடிவம் ஒருபோதும் மாறுவதில்லை; பால், எண் இணக்கம் (accord) இல்லை.'
    },
    {
      title: 'மூன்று பொருள்கள்',
      ta: 'gérondif சூழலைப் பொறுத்து மூன்று பொருள்களைத் தருகிறது. ஒரே நேரம்: "Je fais la cuisine en écoutant la radio" (வானொலி கேட்டுக்கொண்டே சமைக்கிறேன்). வழிமுறை, எப்படி: "C’est en pratiquant qu’on progresse" (பயிற்சியால்தான் முன்னேறுகிறோம்). நிபந்தனை: "En partant tôt, tu arriveras à l’heure" (சீக்கிரம் கிளம்பினால் நேரத்துக்குச் சேர்வாய்). "tout en" சேர்த்தால், ஒரே நேரத்தை வலியுறுத்துகிறது அல்லது எதிர்நிலையைக் காட்டுகிறது: "Tout en étant riche, il vit simplement".'
    },
    {
      title: 'ஒரே எழுவாய் (sujet) விதி',
      ta: 'இந்த வடிவத்தின் செயலைச் செய்பவர் முதன்மை வாக்கியத்தின் எழுவாயே (sujet); இது கட்டாய விதி. "Il chante en se douchant" என்பதில் அவனே பாடுகிறான், அவனே குளிக்கிறான். இரண்டு செயல்களையும் செய்பவர்கள் வேறுபட்டால், "pendant que" கொண்ட முழு வாக்கியம் தேவை: "Pendant que je dormais, le téléphone a sonné". இந்த விதியை மீறினால் சில நேரம் வேடிக்கையான பொருள் வருகிறது: தெருவில் நடந்தது நாய் என்பதுபோல் ஆகிவிடும். தமிழ் வினையெச்சங்களில் இந்தக் கட்டுப்பாடு இல்லாததால், எழுதும்போது எழுவாயை எப்போதும் சரிபாருங்கள்.'
    }
  ],
  rules: [
    { fr: 'en + radical de « nous » − ons + ant : en chantant, en finissant, en faisant, en prenant', ta: 'அமைப்பு' },
    { fr: 'être → en étant · avoir → en ayant · savoir → en sachant', ta: 'ஒழுங்கற்றவை' },
    { fr: 'simultanéité · manière / moyen · condition · tout en (opposition)', ta: 'பொருள்கள்' },
    { fr: 'même sujet obligatoire ; sinon : pendant que + verbe conjugué', ta: 'எழுவாய் (sujet) விதி' }
  ],
  formation: [
    { pattern: 'sujet + verbe + en + participe présent', ta: 'Il écoute de la musique en travaillant.' },
    { pattern: 'C’est en + participe présent + qu’on + verbe', ta: 'C’est en lisant qu’on apprend le vocabulaire.' }
  ],
  examples: [
    { fr: 'Je fais la cuisine en écoutant la radio.', ta: 'வானொலி கேட்டுக்கொண்டே சமைக்கிறேன்.' },
    { fr: 'C’est en pratiquant qu’on progresse.', ta: 'பயிற்சியால்தான் முன்னேற முடியும்.' },
    { fr: 'En prenant le métro, tu gagneras du temps.', ta: 'மெட்ரோவில் போனால் நேரம் மிச்சமாகும்.' },
    { fr: 'Il s’est blessé en jouant au football.', ta: 'கால்பந்து விளையாடும்போது அவனுக்கு அடிபட்டது.' },
    { fr: 'J’ai appris le français en regardant des films.', ta: 'படங்கள் பார்த்துப் பிரெஞ்சு கற்றேன்.' },
    { fr: 'En sachant cela, j’aurais agi autrement.', ta: 'இது தெரிந்திருந்தால் வேறு விதமாக நடந்திருப்பேன்.' },
    { fr: 'Tout en étant fatigué, il a fini son travail.', ta: 'களைப்பாக இருந்தபோதிலும் அவன் தன் வேலையை முடித்தான்.' },
    { fr: 'Ne téléphone pas en conduisant !', ta: 'கார் ஓட்டும்போது தொலைபேசாதே!' }
  ],
  comparison: {
    ta: 'gérondif ↔ pendant que.',
    items: [
      { fr: 'Je chante en cuisinant.', ta: 'ஒரே எழுவாய் (நான், நான்)' },
      { fr: 'Je chante pendant que tu cuisines.', ta: 'வேறு எழுவாய் (நான், நீ)' },
      { fr: 'En cuisinant, j’ai cassé un verre.', ta: 'சமைக்கும்போது நான் ஒரு கண்ணாடியை உடைத்தேன்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Il chante en ___ . (se doucher)', options: ['se douchant', 'se douche', 'douchant se'], answer: 0, explanation: 'சரியான வடிவம்: en + se + -ant.' },
      { type: 'choice', prompt: 'avoir → en ___', options: ['ayant', 'avant', 'avoirant'], answer: 0, explanation: 'ஒழுங்கற்றது → ayant.' },
      { type: 'choice', prompt: 'C’est en ___ qu’on apprend. (lire)', options: ['lisant', 'lirant', 'lu'], answer: 0, explanation: 'சரியான வடிவம்: nous lisons → lisant.' },
      { type: 'choice', prompt: 'Ne téléphone pas en ___ ! (conduire)', options: ['conduisant', 'conduirant', 'conduit'], answer: 0, explanation: 'சரியான வடிவம்: nous conduisons → conduisant.' }
    ],
    medium: [
      { type: 'fill', prompt: 'En ___ tôt, tu arriveras à l’heure. (partir)', answer: 'partant', explanation: 'சரியான வடிவம்: nous partons → partant.' },
      { type: 'fill', prompt: 'Il s’est blessé en ___ au foot. (jouer)', answer: 'jouant', explanation: 'சரியான வடிவம்: nous jouons → jouant.' },
      { type: 'fill', prompt: 'Tout en ___ riche, il vit simplement. (être)', answer: 'étant', explanation: 'சரியான வடிவம்: être → étant.' },
      { type: 'fill', prompt: 'J’ai appris en ___ des films. (regarder)', answer: 'regardant', explanation: 'சரியான வடிவம்: nous regardons → regardant.' }
    ],
    hard: [
      { type: 'fix', prompt: 'En savant la vérité, il est parti.', answer: 'En sachant la vérité, il est parti.', explanation: 'சரியான வடிவம்: savoir → sachant.' },
      { type: 'fix', prompt: 'En dormant, le téléphone a sonné.', answer: 'Pendant que je dormais, le téléphone a sonné.', accept: ['Pendant que je dormais le téléphone a sonné.'], explanation: 'வேறு எழுவாய் (sujet) → pendant que.' },
      { type: 'translate', prompt: 'வானொலி கேட்டுக்கொண்டே சமைக்கிறேன்.', answer: 'Je fais la cuisine en écoutant la radio.', accept: ['Je cuisine en écoutant la radio.'], explanation: 'ஒரே நேரம் → gérondif.' },
      { type: 'translate', prompt: 'பயிற்சியால்தான் முன்னேற முடியும்.', answer: 'C’est en pratiquant qu’on progresse.', accept: ["C'est en pratiquant qu'on progresse."], explanation: 'சரியான வடிவம்: C’est en … que.' }
    ]
  },
  summary: [
    'en + nous வடிவம் − ons + ant ; en étant, en ayant, en sachant.',
    'ஒரே நேரம், வழிமுறை, நிபந்தனை ; tout en = எதிர்நிலை / வலியுறுத்தல்.',
    'ஒரே எழுவாய் (sujet) கட்டாயம்; இல்லையென்றால் pendant que.'
  ],
  conversationTips: [
    { fr: 'Je t’appelle en sortant du travail.', ta: 'வேலையிலிருந்து வெளியே வரும்போது உன்னை அழைக்கிறேன்.' },
    { fr: 'On en parle en mangeant ?', ta: 'சாப்பிட்டுக்கொண்டே பேசலாமா?' },
    { fr: 'C’est en forgeant qu’on devient forgeron.', ta: 'செய்து செய்துதான் கற்க முடியும் (பழமொழி).' }
  ]
};

// Leçon A2-32 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "தெரியும்" என்ற ஒரே வினை தகவலுக்கும் நபருக்கும் பயன்படுகிறது. பிரெஞ்சில் இரண்டு: savoir (ஒரு தகவல், ஒரு திறன் தெரிதல்), connaître (ஒரு நபர், இடம், பொருள் பழக்கமாக இருத்தல்). மேலும் பல அன்றாட வினைகள் ஒழுங்கற்றவை; அவற்றின் "நாங்கள்", "அவர்கள்" வடிவங்களில் வேர் மாறுகிறது.',
    mistakes: [
      { wrong: 'Je sais Paul.', right: 'Je connais Paul.', why: 'நபருக்கு connaître.' },
      { wrong: 'Je connais nager.', right: 'Je sais nager.', why: 'திறனுக்கு savoir + அடிப்படை வினை.' },
      { wrong: 'Vous disez quoi ?', right: 'Vous dites quoi ?', why: 'dire: vous dites (faites போல).' }
    ],
    tip: 'savoir-க்குப் பின் அடிப்படை வினை, où, quand, que போன்ற சொற்கள் வருகின்றன; connaître-க்குப் பின் பெயர்ச்சொல் மட்டும்.'
  },
  objectives: [
    'savoir, connaître வேறுபாட்டைப் பயன்படுத்துதல்.',
    'அன்றாட ஒழுங்கற்ற வினைகளை (mettre, dire, écrire, boire, devoir, recevoir) நிகழ்காலத்தில் இணைத்தல்.',
    'ஒரே குழு வினைகளை (mettre → promettre, écrire → décrire) அடையாளம் காணுதல்.'
  ],
  details: [
    {
      title: 'savoir அல்லது connaître?',
      ta: 'இரண்டும் "தெரியும்" என்று மொழிபெயர்க்கப்படுகின்றன, ஆனால் பயன்பாடு வேறு. savoir = ஒரு தகவல் அல்லது செய்யும் திறன்: "Je sais où il habite" (அவன் எங்கே வசிக்கிறான் என்று தெரியும்), "Je sais conduire" (ஓட்டத் தெரியும்). connaître = ஒரு நபர், இடம், புத்தகம், உணவு போன்றவை பழக்கமாக இருத்தல்: "Je connais ton frère", "Tu connais Lyon ?". connaître-க்குப் பின் எப்போதும் பெயர்ச்சொல்.'
    },
    {
      title: 'வேர் மாறும் வினைகள்',
      ta: 'பல அன்றாட வினைகளில் ஒருமையில் ஒரு வேர், "நாங்கள்", "நீங்கள்" வடிவங்களில் வேறு வேர், "அவர்கள்" வடிவத்தில் இன்னொரு வேர் வருகின்றன. குடித்தல்: bois / buvons / boivent. கடமை: dois / devons / doivent. பெறுதல்: reçois / recevons / reçoivent. இவற்றை மூன்று வடிவங்களாக (நான், நாங்கள், அவர்கள்) மனப்பாடம் செய்தால் மற்றவை எளிதாகப் புரியும். சொல்லுதல் வினையில் "நீங்கள்" வடிவம் சிறப்பானது: vous dites.'
    },
    {
      title: 'வினைக் குடும்பங்கள்',
      ta: 'ஒரு வினையைக் கற்றால் அதன் குடும்ப வினைகளும் அதே போல இணைகின்றன. mettre (வைத்தல், அணிதல்) போலவே permettre (அனுமதித்தல்), promettre (வாக்குறுதி அளித்தல்). écrire போலவே décrire (விவரித்தல்). prendre போலவே apprendre, comprendre (பாடம் A1-36). venir போலவே devenir (ஆதல்), revenir (திரும்ப வருதல்). இது புதிய வினைகளைக் கற்பதை மிக வேகமாக்குகிறது.'
    }
  ],
  rules: [
    { fr: 'savoir + infinitif / où / quand / que : je sais nager', ta: 'தகவல், திறன்' },
    { fr: 'connaître + nom : je connais Paris', ta: 'நபர், இடம்' },
    { fr: 'boire : bois, buvons, boivent · devoir : dois, devons, doivent · recevoir : reçois, recevons, reçoivent', ta: 'வேர் மாறும் வினைகள்' },
    { fr: 'dire : vous dites · mettre : je mets, nous mettons · écrire : j’écris, nous écrivons', ta: 'கவனிக்க வேண்டியவை' }
  ],
  formation: [
    { pattern: 'Je sais + où / quand / comment / si + phrase', ta: 'Je sais quand le bus passe.' },
    { pattern: 'Tu connais + nom ?', ta: 'Tu connais ce restaurant ?' }
  ],
  examples: [
    { fr: 'Je sais où est la préfecture.', ta: 'மாநில அரசு அலுவலகம் எங்கே என்று எனக்குத் தெரியும்.' },
    { fr: 'Tu connais mon cousin Arun ?', ta: 'உனக்கு என் உறவினன் அருணைத் தெரியுமா?' },
    { fr: 'Ma fille sait lire, elle a cinq ans.', ta: 'என் மகளுக்குப் படிக்கத் தெரியும், அவளுக்கு ஐந்து வயது.' },
    { fr: 'Nous connaissons bien ce quartier.', ta: 'எங்களுக்கு இந்தப் பகுதி நன்றாகத் தெரியும்.' },
    { fr: 'Ils boivent du thé le soir.', ta: 'அவர்கள் மாலையில் தேநீர் குடிக்கிறார்கள்.' },
    { fr: 'Qu’est-ce que vous dites ? Je n’entends pas.', ta: 'நீங்கள் என்ன சொல்கிறீர்கள்? எனக்குக் கேட்கவில்லை.' },
    { fr: 'Je reçois beaucoup de messages.', ta: 'எனக்கு நிறைய செய்திகள் வருகின்றன.' },
    { fr: 'Je te promets, je vais t’appeler.', ta: 'உனக்கு வாக்குறுதி தருகிறேன், உன்னை அழைப்பேன்.' }
  ],
  comparison: {
    ta: 'ஒரே தமிழ்ச் சொல் "தெரியும்", இரண்டு பிரெஞ்சு வினைகள்.',
    items: [
      { fr: 'Je sais où il habite.', ta: 'அவன் எங்கே வசிக்கிறான் என்று தெரியும் (தகவல்)' },
      { fr: 'Je connais sa maison.', ta: 'அவனுடைய வீடு தெரியும் (பழக்கமான இடம்)' },
      { fr: 'Je sais cuisiner.', ta: 'சமைக்கத் தெரியும் (திறன்)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je ___ ta sœur.', options: ['sais', 'connais', 'connaît'], answer: 1, explanation: 'நபர் → connaître ; நான் → connais.' },
      { type: 'choice', prompt: 'Tu ___ nager ?', options: ['sais', 'connais', 'savez'], answer: 0, explanation: 'திறன் → savoir ; நீ → sais.' },
      { type: 'choice', prompt: 'Ils ___ de l’eau.', options: ['boivent', 'buvent', 'boient'], answer: 0, explanation: 'boire; அவர்கள் → boivent.' },
      { type: 'choice', prompt: 'Qu’est-ce que vous ___ ?', options: ['disez', 'dites', 'dissez'], answer: 1, explanation: 'dire; நீங்கள் → dites.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Nous ___ partir à huit heures. (devoir)', answer: 'devons', explanation: 'devoir; நாங்கள் → devons.' },
      { type: 'fill', prompt: 'Je ___ un colis demain. (recevoir)', answer: 'reçois', explanation: 'recevoir; நான் → reçois (ç).' },
      { type: 'fill', prompt: 'Vous ___ Marseille ? (connaître)', answer: 'connaissez', explanation: 'connaître; நீங்கள் → connaissez.' },
      { type: 'fill', prompt: 'Elle ___ une lettre à sa mère. (écrire)', answer: 'écrit', explanation: 'écrire; அவள் → écrit.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je connais conduire.', answer: 'Je sais conduire.', explanation: 'திறன் → savoir.' },
      { type: 'fix', prompt: 'Je sais bien Paris.', answer: 'Je connais bien Paris.', explanation: 'இடம் → connaître.' },
      { type: 'translate', prompt: 'ரயில் நிலையம் எங்கே என்று எனக்குத் தெரியும்.', answer: 'Je sais où est la gare.', explanation: 'தகவல் → savoir + où.' },
      { type: 'translate', prompt: 'உங்களுக்கு என் முதலாளியைத் தெரியுமா?', answer: 'Vous connaissez mon patron ?', accept: ['Connaissez-vous mon patron ?', 'Est-ce que vous connaissez mon patron ?'], explanation: 'நபர் → connaître.' }
    ]
  },
  summary: [
    'savoir = தகவல், திறன் ; connaître = நபர், இடம் (பெயர்ச்சொல்லுடன்).',
    'bois / buvons / boivent ; dois / devons / doivent ; reçois / recevons / reçoivent ; vous dites.',
    'வினைக் குடும்பங்கள்: mettre → promettre, écrire → décrire, venir → devenir.'
  ],
  conversationTips: [
    { fr: 'Je ne sais pas, désolé.', ta: 'எனக்குத் தெரியாது, மன்னிக்கவும்.' },
    { fr: 'Vous connaissez un bon médecin ?', ta: 'நல்ல மருத்துவர் யாராவது தெரியுமா?' },
    { fr: 'Comment ça se dit en français ?', ta: 'இதைப் பிரெஞ்சில் எப்படிச் சொல்வது?' }
  ]
};

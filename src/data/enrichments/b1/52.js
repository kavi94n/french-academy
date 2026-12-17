// Leçon B1-52 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'சட்டம், நீதி பற்றிய சொற்கள் தமிழிலும் பிரெஞ்சிலும் முறைசார் கலைச்சொற்கள். பிரெஞ்சில் அன்றாட விதிகள் சில நிலையான அமைப்புகளால் சொல்லப்படுகின்றன: Il est interdit de…, Il est obligatoire de…, On a le droit de… இவை பொது இட அறிவிப்புகளில் எப்போதும் காணப்படுகின்றன. "un droit" (உரிமை) மற்றும் "le droit" (சட்டத் துறை) வேறுபட்டவை.',
    mistakes: [
      { wrong: 'Il est interdit fumer.', right: 'Il est interdit de fumer.', why: 'il est interdit de + அடிப்படை வினை.' },
      { wrong: 'J’ai le droit pour voter.', right: 'J’ai le droit de voter.', why: 'avoir le droit de.' },
      { wrong: 'Il a payé une amende de 100 euros pour vitesse.', right: 'Il a payé une amende de 100 euros pour excès de vitesse.', why: 'அதிவேகம் → excès de vitesse.' }
    ],
    tip: 'சட்ட ஆலோசனை தேவைப்பட்டால் பல நகராட்சிகளில் இலவச ஆலோசனை நேரம் உண்டு: "une permanence juridique gratuite".'
  },
  objectives: [
    'சட்டம், உரிமை, கடமை பற்றிய சொற்களைப் பயன்படுத்துதல் (la loi, respecter / enfreindre, un droit, un devoir).',
    'நீதி அமைப்பின் அடிப்படைச் சொற்களைப் புரிந்துகொள்ளுதல் (un tribunal, un juge, un avocat, une amende).',
    'அன்றாட விதிகளைச் சொல்லுதலும் புரிந்துகொள்ளுதலும் (Il est interdit de…, Il est obligatoire de…, On a le droit de…).'
  ],
  details: [
    {
      title: 'சட்டம், உரிமைகள், கடமைகள்',
      ta: 'சமூக வாழ்க்கையின் அடிப்படைச் சொற்கள்: சட்டம், சட்டத்தை மதித்தல் அல்லது மீறுதல், உரிமை, கடமை, தடை செய்யப்பட்டது, அனுமதிக்கப்பட்டது (பிரெஞ்சுச் சொற்கள் விதிகள் பகுதியில்). "les droits et les devoirs" (உரிமைகளும் கடமைகளும்) குடிமக்கள் பயிற்சியிலும் குடியுரிமை நடைமுறையிலும் அடிக்கடி பேசப்படும் தலைப்பு. "un droit" (ஒரு உரிமை) மற்றும் "le droit" (சட்டத் துறை, சட்டப் படிப்பு) என்ற இரண்டு பொருள்களைக் கவனியுங்கள்.'
    },
    {
      title: 'நீதி அமைப்பு',
      ta: 'நீதி அமைப்பின் அடிப்படைச் சொற்கள்: நீதிமன்றம், நீதிபதி, வழக்கறிஞர், வழக்கு, அபராதம், சிறை (பிரெஞ்சுச் சொற்கள் விதிகள் பகுதியில்). அன்றாட வாழ்க்கையில் மிகவும் பொதுவானது அபராதம்: வேகம், நிறுத்துமிடம், பொதுப் போக்குவரத்தில் டிக்கெட் இல்லாமை. பிரான்சில் வருமானம் குறைந்தவர்களுக்கு அரசு உதவியுடன் இலவச அல்லது குறைந்த கட்டண வழக்கறிஞர் கிடைக்கலாம்: "l’aide juridictionnelle". இந்தச் சொற்களை அறிந்திருப்பது உங்கள் உரிமைகளைப் பாதுகாக்க உதவுகிறது.'
    },
    {
      title: 'அன்றாட விதிகள்',
      ta: 'பொது இடங்களில் விதிகள் சில நிலையான அமைப்புகளால் எழுதப்படுகின்றன. தடை: "Il est interdit de" + அடிப்படை வினை (… தடை செய்யப்பட்டுள்ளது). கட்டாயம்: "Il est obligatoire de" + அடிப்படை வினை. அனுமதி: "On a le droit de" / "Il est permis de". மறுப்பு (négation): "On n’a pas le droit de". பெயர்ச்சொல்லுடன் சுருக்கமாக: "Interdiction de stationner", "Stationnement interdit". இந்த அமைப்புகளைப் புரிந்துகொள்வது அபராதங்களைத் தவிர்க்க உதவுகிறது.'
    }
  ],
  rules: [
    { fr: 'la loi · respecter / enfreindre la loi · un droit · un devoir · interdit · autorisé', ta: 'சட்டம்' },
    { fr: 'un tribunal · un juge · un avocat · un procès · une amende · la prison · l’aide juridictionnelle', ta: 'நீதி' },
    { fr: 'Il est interdit / obligatoire / permis de + infinitif', ta: 'அன்றாட விதிகள்' },
    { fr: 'avoir le droit de + infinitif · ne pas avoir le droit de · Interdiction de + infinitif', ta: 'உரிமை, தடை' }
  ],
  formation: [
    { pattern: 'Il est + interdit / obligatoire + de + infinitif', ta: 'Il est obligatoire de porter la ceinture.' },
    { pattern: 'On (n’) a (pas) le droit de + infinitif', ta: 'On n’a pas le droit de stationner ici.' }
  ],
  examples: [
    { fr: 'Tout le monde doit respecter la loi.', ta: 'எல்லோரும் சட்டத்தை மதிக்க வேண்டும்.' },
    { fr: 'Il est interdit de fumer dans les lieux publics.', ta: 'பொது இடங்களில் புகைப்பது தடை செய்யப்பட்டுள்ளது.' },
    { fr: 'Il est obligatoire de porter la ceinture de sécurité.', ta: 'பாதுகாப்புப் பட்டை அணிவது கட்டாயம்.' },
    { fr: 'À dix-huit ans, on a le droit de voter.', ta: 'பதினெட்டு வயதில் வாக்களிக்கும் உரிமை உண்டு.' },
    { fr: 'Il a reçu une amende pour excès de vitesse.', ta: 'அதிவேகத்துக்காக அவனுக்கு அபராதம் விதிக்கப்பட்டது.' },
    { fr: 'Mon avocat m’a conseillé d’attendre.', ta: 'என் வழக்கறிஞர் காத்திருக்கும்படி அறிவுரை சொன்னார்.' },
    { fr: 'Le procès aura lieu au tribunal le mois prochain.', ta: 'வழக்கு அடுத்த மாதம் நீதிமன்றத்தில் நடக்கும்.' },
    { fr: 'Chaque citoyen a des droits et des devoirs.', ta: 'ஒவ்வொரு குடிமகனுக்கும் உரிமைகளும் கடமைகளும் உண்டு.' }
  ],
  comparison: {
    ta: 'தடை, கட்டாயம், அனுமதி.',
    items: [
      { fr: 'Il est interdit de…', ta: 'செய்யக் கூடாது' },
      { fr: 'Il est obligatoire de…', ta: 'செய்ய வேண்டும்' },
      { fr: 'On a le droit de…', ta: 'செய்யலாம்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Il est interdit ___ fumer.', options: ['de', 'à', '—'], answer: 0, explanation: 'சரியான வடிவம்: il est interdit de.' },
      { type: 'choice', prompt: 'La personne qui défend un accusé : un ___ .', options: ['avocat', 'juge', 'policier'], answer: 0, explanation: 'வழக்கறிஞர் → un avocat.' },
      { type: 'choice', prompt: 'On paie une ___ si on se gare mal.', options: ['amende', 'loi', 'droit'], answer: 0, explanation: 'அபராதம் → une amende.' },
      { type: 'choice', prompt: 'À 18 ans, on a le ___ de voter.', options: ['droit', 'devoir', 'loi'], answer: 0, explanation: 'உரிமை → le droit de.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Il est ___ de porter la ceinture. (கட்டாயம்)', answer: 'obligatoire', explanation: 'சரியான வடிவம்: il est obligatoire de.' },
      { type: 'fill', prompt: 'Le procès a lieu au ___ . (நீதிமன்றம்)', answer: 'tribunal', explanation: 'நீதிமன்றம் → le tribunal.' },
      { type: 'fill', prompt: 'On n’a pas le droit ___ stationner ici.', answer: 'de', explanation: 'சரியான வடிவம்: avoir le droit de.' },
      { type: 'fill', prompt: 'Il a enfreint la ___ . (சட்டம்)', answer: 'loi', explanation: 'சரியான வடிவம்: enfreindre la loi.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Il est interdit fumer ici.', answer: 'Il est interdit de fumer ici.', explanation: 'சரியான வடிவம்: il est interdit de.' },
      { type: 'fix', prompt: 'J’ai le droit pour travailler.', answer: 'J’ai le droit de travailler.', accept: ["J'ai le droit de travailler."], explanation: 'சரியான வடிவம்: avoir le droit de.' },
      { type: 'translate', prompt: 'பொது இடங்களில் புகைப்பது தடை செய்யப்பட்டுள்ளது.', answer: 'Il est interdit de fumer dans les lieux publics.', explanation: 'il est interdit de + அடிப்படை வினை.' },
      { type: 'translate', prompt: 'ஒவ்வொரு குடிமகனுக்கும் உரிமைகளும் கடமைகளும் உண்டு.', answer: 'Chaque citoyen a des droits et des devoirs.', explanation: 'சரியான வடிவம்: des droits et des devoirs.' }
    ]
  },
  summary: [
    'la loi, respecter / enfreindre, un droit, un devoir ; le droit (சட்டத் துறை).',
    'un tribunal, un juge, un avocat, un procès, une amende, l’aide juridictionnelle.',
    'Il est interdit / obligatoire de… ; On (n’) a (pas) le droit de….'
  ],
  conversationTips: [
    { fr: 'Est-ce qu’on a le droit de se garer ici ?', ta: 'இங்கே வண்டியை நிறுத்தலாமா?' },
    { fr: 'C’est interdit ?', ta: 'இது தடை செய்யப்பட்டதா?' },
    { fr: 'Je voudrais connaître mes droits.', ta: 'என் உரிமைகளைத் தெரிந்துகொள்ள விரும்புகிறேன்.' }
  ]
};

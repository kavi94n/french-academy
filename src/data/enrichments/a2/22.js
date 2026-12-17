// Leçon A2-22 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "எட்டு மணி நேரம் தூங்கினேன்", "இரண்டு மணி நேரமாகக் காத்திருக்கிறேன்", "ஒரு மணி நேரத்தில் செய்தேன்" என்று உருபுகள் கால அளவின் வகையைக் காட்டுகின்றன. பிரெஞ்சில் நான்கு சொற்கள்: pendant (நீடித்தது, முடிந்தது), depuis / ça fait … que (இன்னும் தொடர்கிறது), en (முடிக்க எடுத்த நேரம்), pour (திட்டமிட்ட அளவு).',
    mistakes: [
      { wrong: 'J’ai fait le gâteau pendant une heure. (ஒரு மணி நேரத்தில் முடித்தேன் என்ற பொருளில்)', right: 'J’ai fait le gâteau en une heure.', why: 'முடிக்க எடுத்த நேரம் → en.' },
      { wrong: 'Ça fait deux heures que j’ai attendu.', right: 'Ça fait deux heures que j’attends.', why: 'இன்னும் தொடர்கிறது → நிகழ்காலம்.' },
      { wrong: 'Je pars pendant une semaine. (திட்டம்)', right: 'Je pars pour une semaine.', why: 'திட்டமிட்ட கால அளவு → pour.' }
    ],
    tip: 'ça fait … que என்பது பேச்சில் depuis-க்கு மிகப் பொதுவான மாற்று: "Ça fait longtemps que je ne t’ai pas vu !"'
  },
  objectives: [
    'pendant, depuis, en, pour ஆகிய கால அளவுச் சொற்களை வேறுபடுத்துதல்.',
    'ça fait … que, il y a … que கொண்டு இன்னும் தொடரும் செயல்களைச் சொல்லுதல்.',
    'கால அளவு பற்றிக் கேட்டல் (Depuis combien de temps… ? Ça prend combien de temps ?).'
  ],
  details: [
    {
      title: 'pendant: நீடித்த நேரம்',
      ta: 'ஒரு செயல் எவ்வளவு நேரம் நீடித்தது என்று சொல்ல pendant பயன்படுகிறது; பெரும்பாலும் முடிந்துவிட்ட செயல்களுக்கு, கடந்த காலத்துடன்: "J’ai vécu à Chennai pendant dix ans" (பத்து ஆண்டுகள் சென்னையில் வாழ்ந்தேன்; இப்போது அங்கே இல்லை). பேச்சில் இந்தச் சொல் சில நேரம் விடப்படுகிறது. நிகழ்காலப் பழக்கத்துக்கும் வரலாம்: இரவு நேரத்தில் வேலை செய்கிறேன் என்பது போல. தமிழில் கால அளவை நேரடியாகச் சொல்வதற்கு இணையானது.'
    },
    {
      title: 'depuis, ça fait … que',
      ta: 'கடந்த காலத்தில் தொடங்கி இன்னும் தொடரும் செயலுக்கு depuis, நிகழ்கால வினையுடன் (பாடம் A2-20). பேச்சில் அதே பொருளுக்கு ça fait + கால அளவு + que + நிகழ்காலம்: "Ça fait deux heures que j’attends !" (இரண்டு மணி நேரமாகக் காத்திருக்கிறேன்!). il y a … que என்பதும் இதே பொருள், சற்று எழுத்து நடை. கேட்க: "Depuis combien de temps tu habites ici ?". தமிழ் "-ஆக" (இரண்டு மணி நேரமாக) இதற்கு இணையானது.'
    },
    {
      title: 'en, pour',
      ta: 'ஒரு செயலை முடிக்க எடுத்த நேரத்தைச் சொல்ல en: "J’ai lu ce livre en deux jours" (இரண்டு நாட்களில் படித்து முடித்தேன்). இது தமிழின் "-இல்" உருபுக்கு இணையானது. திட்டமிட்ட, எதிர்காலக் கால அளவுக்கு pour, பெரும்பாலும் partir, venir உடன்: "Je pars pour une semaine" (ஒரு வாரத்துக்குப் புறப்படுகிறேன்). ஒரு செயலுக்கு எவ்வளவு நேரம் ஆகும் என்று கேட்க: "Ça prend combien de temps ?".'
    }
  ],
  rules: [
    { fr: 'pendant + durée : action terminée ou limitée', ta: 'நீடித்த நேரம்' },
    { fr: 'depuis / ça fait … que / il y a … que + présent : action qui continue', ta: 'இன்னும் தொடர்கிறது' },
    { fr: 'en + durée : temps pour finir', ta: 'முடிக்க எடுத்த நேரம்' },
    { fr: 'pour + durée : durée prévue (partir pour)', ta: 'திட்டமிட்ட அளவு' }
  ],
  formation: [
    { pattern: 'Ça fait + durée + que + sujet + présent.', ta: 'Ça fait trois ans que j’habite à Bondy.' },
    { pattern: 'sujet + passé composé + en + durée.', ta: 'Il a fini le travail en deux heures.' }
  ],
  examples: [
    { fr: 'J’ai vécu à Chennai pendant dix ans.', ta: 'நான் பத்து ஆண்டுகள் சென்னையில் வாழ்ந்தேன்.' },
    { fr: 'Ça fait deux heures que j’attends !', ta: 'இரண்டு மணி நேரமாகக் காத்திருக்கிறேன்!' },
    { fr: 'Depuis combien de temps tu travailles ici ?', ta: 'எவ்வளவு காலமாக இங்கே வேலை செய்கிறாய்?' },
    { fr: 'Il a lu le livre en deux jours.', ta: 'அவன் அந்தப் புத்தகத்தை இரண்டு நாட்களில் படித்து முடித்தான்.' },
    { fr: 'Je pars au Sri Lanka pour un mois.', ta: 'ஒரு மாதத்துக்கு இலங்கைக்குப் போகிறேன்.' },
    { fr: 'Le trajet prend quarante minutes en RER.', ta: 'RER ரயிலில் பயணம் நாற்பது நிமிடம் ஆகும்.' },
    { fr: 'Ça fait longtemps que je ne t’ai pas vu !', ta: 'உன்னைப் பார்த்து ரொம்ப நாளாச்சு!' },
    { fr: 'Pendant les vacances, je me repose.', ta: 'விடுமுறையின்போது நான் ஓய்வெடுக்கிறேன்.' }
  ],
  comparison: {
    ta: 'நான்கு கால அளவுச் சொற்கள்.',
    items: [
      { fr: 'J’ai attendu pendant une heure.', ta: 'ஒரு மணி நேரம் காத்திருந்தேன் (முடிந்தது)' },
      { fr: 'J’attends depuis une heure.', ta: 'ஒரு மணி நேரமாகக் காத்திருக்கிறேன் (இன்னும்)' },
      { fr: 'J’ai tout fait en une heure.', ta: 'ஒரு மணி நேரத்தில் எல்லாம் செய்து முடித்தேன்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'J’ai dormi ___ huit heures.', options: ['pendant', 'depuis', 'pour'], answer: 0, explanation: 'நீடித்த, முடிந்த நேரம் → pendant.' },
      { type: 'choice', prompt: 'Ça fait une heure ___ j’attends.', options: ['que', 'depuis', 'pendant'], answer: 0, explanation: 'சரியான வடிவம்: ça fait … que.' },
      { type: 'choice', prompt: 'Il a fait l’exercice ___ dix minutes.', options: ['pendant', 'en', 'pour'], answer: 1, explanation: 'முடிக்க எடுத்த நேரம் → en.' },
      { type: 'choice', prompt: 'Je pars ___ deux semaines. (திட்டம்)', options: ['pour', 'depuis', 'il y a'], answer: 0, explanation: 'திட்டமிட்ட அளவு → pour.' }
    ],
    medium: [
      { type: 'fill', prompt: 'J’habite à Paris ___ 2021. (முதல், இன்னும்)', answer: 'depuis', explanation: 'இன்னும் தொடர்கிறது → depuis.' },
      { type: 'fill', prompt: '___ combien de temps tu apprends le français ?', answer: 'Depuis', explanation: 'எவ்வளவு காலமாக → depuis combien de temps.' },
      { type: 'fill', prompt: 'Ça ___ combien de temps ? (prendre)', answer: 'prend', explanation: 'எவ்வளவு நேரம் ஆகும் = ça prend.' },
      { type: 'fill', prompt: 'Elle a travaillé là-bas ___ cinq ans. (முடிந்தது)', answer: 'pendant', explanation: 'முடிந்த கால அளவு → pendant.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Ça fait deux ans que j’ai habité ici.', answer: 'Ça fait deux ans que j’habite ici.', explanation: 'இன்னும் தொடர்கிறது → நிகழ்காலம்.' },
      { type: 'fix', prompt: 'J’ai lu ce roman pendant trois jours. (மூன்று நாட்களில் முடித்தேன்)', answer: 'J’ai lu ce roman en trois jours.', explanation: 'முடிக்க எடுத்த நேரம் → en.' },
      { type: 'translate', prompt: 'இரண்டு மணி நேரமாகக் காத்திருக்கிறேன்!', answer: 'Ça fait deux heures que j’attends !', accept: ['J’attends depuis deux heures !', "Ça fait deux heures que j'attends !"], explanation: 'ça fait … que / depuis + நிகழ்காலம்.' },
      { type: 'translate', prompt: 'ஒரு வாரத்துக்கு லியோனுக்குப் போகிறேன்.', answer: 'Je pars à Lyon pour une semaine.', accept: ['Je vais à Lyon pour une semaine.'], explanation: 'திட்டமிட்ட அளவு → pour.' }
    ]
  },
  summary: [
    'pendant = நீடித்த நேரம் (முடிந்தது).',
    'depuis / ça fait … que + நிகழ்காலம் = இன்னும் தொடர்கிறது.',
    'en = முடிக்க எடுத்த நேரம் ; pour = திட்டமிட்ட அளவு.'
  ],
  conversationTips: [
    { fr: 'Ça fait combien de temps que vous attendez ?', ta: 'எவ்வளவு நேரமாகக் காத்திருக்கிறீர்கள்?' },
    { fr: 'J’en ai pour cinq minutes.', ta: 'எனக்கு ஐந்து நிமிடம் ஆகும்.' },
    { fr: 'Ça ne prendra pas longtemps.', ta: 'அதிக நேரம் ஆகாது.' }
  ]
};

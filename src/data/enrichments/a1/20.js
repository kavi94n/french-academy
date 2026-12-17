// Leçon A1-20 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் பெயரடை (adjectif) எப்போதும் பெயர்ச்சொல்லுக்கு முன்: "சிவப்புக் கார்", "பெரிய வீடு". பிரெஞ்சில் பெரும்பாலான பெயரடைகள் பெயர்ச்சொல்லுக்குப் பின்: une voiture rouge. சில சிறிய, அடிக்கடி வரும் பெயரடைகள் மட்டும் முன்னால்: une grande maison.',
    mistakes: [
      { wrong: 'une rouge voiture', right: 'une voiture rouge', why: 'நிறம் பெயர்ச்சொல்லுக்குப் பின்.' },
      { wrong: 'une maison grande', right: 'une grande maison', why: 'grand அளவு காட்டும் சிறு பெயரடை (adjectif) → முன்னால்.' }
    ],
    tip: 'முன்னால் வரும் பெயரடைகளை (adjectif) ஒரு குழுவாக மனப்பாடம் செய்யுங்கள்: beau, joli, jeune, vieux, nouveau, bon, mauvais, grand, petit.'
  },
  objectives: [
    'பெயரடை (adjectif) கொண்டு ஒருவரையோ ஒன்றையோ விவரித்தல்.',
    'பெயரடையின் (adjectif) இடத்தைச் சரியாகத் தேர்ந்தெடுத்தல்: பெரும்பாலும் பின்னால், சில முன்னால்.',
    'அடிக்கடி பயன்படும் எதிர்ச்சொல் இணைகளைக் கற்றல் (grand / petit, jeune / vieux).'
  ],
  details: [
    {
      title: 'பெயரடை (adjectif) என்ன செய்கிறது?',
      ta: 'பெயரடை (adjectif) ஒரு பெயர்ச்சொல்லை விவரிக்கிறது: நிறம், அளவு, வயது, குணம், நாட்டினம். அதை இரண்டு வழிகளில் பயன்படுத்தலாம்: பெயர்ச்சொல்லுடன் நேரடியாக ("un homme gentil", அன்பான மனிதர்), அல்லது être-க்குப் பின் ("L’homme est gentil", அந்த மனிதர் அன்பானவர்). பெயரடை பால், எண்ணுக்கு ஏற்ப மாறும் விதம் அடுத்த பாடத்தில் (A1-21).'
    },
    {
      title: 'பெரும்பாலும் பின்னால்',
      ta: 'தமிழுக்கு மாறாக, பிரெஞ்சில் பெரும்பாலான பெயரடைகள் (adjectif) பெயர்ச்சொல்லுக்குப் பின் வருகின்றன: நிறம் (une robe rouge), நாட்டினம் (un film indien), வடிவம் (une table ronde), நீண்ட பெயரடைகள் (un livre intéressant). இதுவே பொது விதி; சந்தேகம் இருந்தால் பின்னால் வையுங்கள்.'
    },
    {
      title: 'முன்னால் வரும் சிறு பெயரடைகள் (adjectif)',
      ta: 'சில சிறிய, அடிக்கடி வரும் பெயரடைகள் (adjectif) பெயர்ச்சொல்லுக்கு முன் வருகின்றன. அவை நான்கு வகை: அழகு (beau, joli), வயது (jeune, vieux, nouveau), நல்லது கெட்டது (bon, mauvais), அளவு (grand, petit). எடுத்துக்காட்டு: un petit chat, une belle maison, un bon repas. இவற்றை ஒரே பட்டியலாக மனப்பாடம் செய்யுங்கள்.'
    }
  ],
  rules: [
    { fr: 'nom + adjectif (règle générale) : une voiture rouge', ta: 'பொது விதி — பின்னால்' },
    { fr: 'beau, joli, jeune, vieux, nouveau, bon, mauvais, grand, petit + nom', ta: 'இந்த ஒன்பதும் முன்னால்' },
    { fr: 'sujet + être + adjectif : la maison est grande', ta: 'être-க்குப் பின் விவரிப்பு' }
  ],
  formation: [
    { pattern: 'article + nom + adjectif', ta: 'un livre intéressant, une table ronde' },
    { pattern: 'article + adjectif court + nom', ta: 'un petit chien, une jolie fleur' },
    { pattern: 'sujet + être + adjectif', ta: 'Le film est intéressant.' }
  ],
  examples: [
    { fr: 'J’ai une voiture rouge.', ta: 'என்னிடம் ஒரு சிவப்புக் கார் இருக்கிறது.' },
    { fr: 'C’est un film intéressant.', ta: 'இது ஒரு சுவாரஸ்யமான திரைப்படம்.' },
    { fr: 'Ils habitent dans une grande maison.', ta: 'அவர்கள் ஒரு பெரிய வீட்டில் வசிக்கிறார்கள்.' },
    { fr: 'Mon grand-père est vieux mais il est sportif.', ta: 'என் தாத்தா வயதானவர், ஆனால் உடற்பயிற்சி செய்பவர்.' },
    { fr: 'C’est un bon restaurant indien.', ta: 'இது ஒரு நல்ல இந்திய உணவகம்.' },
    { fr: 'Le professeur est gentil.', ta: 'ஆசிரியர் அன்பானவர்.' },
    { fr: 'Elle a un petit chien noir.', ta: 'அவளிடம் ஒரு சிறிய கருப்பு நாய் இருக்கிறது.' },
    { fr: 'Paris est une belle ville.', ta: 'பாரிஸ் ஒரு அழகான நகரம்.' }
  ],
  comparison: {
    ta: 'தமிழில் பெயரடை (adjectif) எப்போதும் முன்; பிரெஞ்சில் பெரும்பாலும் பின். ஒரே வாக்கியத்தில் இரண்டும் வரலாம்: un petit chien noir.',
    items: [
      { fr: 'une voiture rouge', ta: 'சிவப்புக் கார் — நிறம் பின்னால்' },
      { fr: 'une grande voiture', ta: 'பெரிய கார் — அளவு முன்னால்' },
      { fr: 'un petit chien noir', ta: 'சிறிய கருப்பு நாய் — ஒன்று முன், ஒன்று பின்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Choisissez l’ordre correct.', options: ['un rouge stylo', 'un stylo rouge', 'rouge un stylo'], answer: 1, explanation: 'நிறம் பெயர்ச்சொல்லுக்குப் பின்.' },
      { type: 'choice', prompt: 'Choisissez la bonne place de l’adjectif.', options: ['une maison petite', 'une petite maison', 'petite une maison'], answer: 1, explanation: 'petit அளவு காட்டும் சிறு பெயரடை (adjectif) → முன்னால்.' },
      { type: 'choice', prompt: 'grand ≠ ___', options: ['petit', 'vieux', 'beau'], answer: 0, explanation: 'பெரிய × சிறிய : grand × petit.' },
      { type: 'choice', prompt: 'C’est un film ___ .', options: ['indien', 'Indien', 'Inde'], answer: 0, explanation: 'நாட்டினப் பெயரடை (adjectif) பின்னால், சிறிய எழுத்தில்.' }
    ],
    medium: [
      { type: 'fill', prompt: 'jeune ≠ ___', answer: 'vieux', explanation: 'இளைய × வயதான : jeune × vieux.' },
      { type: 'fill', prompt: 'bon ≠ ___', answer: 'mauvais', explanation: 'நல்ல × கெட்ட : bon × mauvais.' },
      { type: 'fill', prompt: 'Le livre est ___ . (சுவாரஸ்யமான)', answer: 'intéressant', explanation: 'être-க்குப் பின் பெயரடை (adjectif): intéressant.' },
      { type: 'fill', prompt: 'un ___ chat (சிறிய)', answer: 'petit', explanation: 'petit முன்னால் வரும்.' }
    ],
    hard: [
      { type: 'fix', prompt: 'J’ai un noir chien.', answer: 'J’ai un chien noir.', explanation: 'நிறம் பெயர்ச்சொல்லுக்குப் பின்.' },
      { type: 'fix', prompt: 'C’est un restaurant bon.', answer: 'C’est un bon restaurant.', explanation: 'bon பெயர்ச்சொல்லுக்கு முன்.' },
      { type: 'translate', prompt: 'என்னிடம் ஒரு பெரிய சிவப்புப் பை இருக்கிறது.', answer: 'J’ai un grand sac rouge.', explanation: 'grand முன்னால், rouge பின்னால்.' },
      { type: 'translate', prompt: 'ஆசிரியர் அன்பானவர்.', answer: 'Le professeur est gentil.', accept: ['La professeure est gentille.'], explanation: 'être + பெயரடை (adjectif): est gentil.' }
    ]
  },
  summary: [
    'பெரும்பாலான பெயரடைகள் (adjectif) பெயர்ச்சொல்லுக்குப் பின்: une voiture rouge.',
    'beau, joli, jeune, vieux, nouveau, bon, mauvais, grand, petit → முன்னால்.',
    'être-க்குப் பின்னும் பெயரடை (adjectif) வரலாம்: Le film est intéressant.'
  ],
  conversationTips: [
    { fr: 'C’est une belle ville !', ta: 'ஒரு இடத்தைப் பாராட்ட.' },
    { fr: 'Je cherche un petit appartement.', ta: 'வீடு தேடும்போது தேவையை விவரிக்க.' },
    { fr: 'Le repas est très bon.', ta: 'உணவைப் பாராட்ட: très + பெயரடை (adjectif).' }
  ]
};

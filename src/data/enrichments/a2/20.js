// Leçon A2-20 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "-க்கு", "-இல்", "-ஆக", "-முன்பு" போன்ற உருபுகள் நேரத்தைக் குறிக்கின்றன. பிரெஞ்சில் ஒவ்வொரு நேர வகைக்கும் தனி முன்னிடைச்சொல் (préposition): மணிக்கு à, மாதம் / ஆண்டுக்கு en, தேதிக்கு le, "முதல் இன்னும்" depuis, "முன்பு" il y a, "-இல் (எதிர்காலம்)" dans.',
    mistakes: [
      { wrong: 'Je suis en France il y a trois ans. (இன்னும் இருக்கிறேன்)', right: 'Je suis en France depuis trois ans.', why: 'இன்னும் தொடர்வது → depuis.' },
      { wrong: 'Je pars en une heure. (ஒரு மணி நேரத்தில் புறப்படுவேன்)', right: 'Je pars dans une heure.', why: 'எதிர்காலத்தில் "-இல்" → dans.' },
      { wrong: 'en le 3 mai', right: 'le 3 mai', why: 'தேதிக்கு le மட்டும்.' }
    ],
    tip: 'அலுவலகக் கேள்வி "Vous êtes en France depuis quand ?" — பதில்: "Depuis 2022" அல்லது "Depuis trois ans".'
  },
  objectives: [
    'à (மணி), en (மாதம், ஆண்டு, பருவம்), le (தேதி) பயன்படுத்துதல்.',
    'depuis (இன்னும் தொடர்கிறது), il y a (முன்பு), dans (எதிர்காலத்தில்) வேறுபடுத்துதல்.',
    'pendant, avant, après கொண்டு நேரத்தை விவரித்தல்.'
  ],
  details: [
    {
      title: 'நேரப் புள்ளிகள்',
      ta: 'ஒரு குறிப்பிட்ட நேரத்தைச் சொல்ல வகைக்கு ஏற்ப முன்னிடைச்சொல் (préposition) மாறுகிறது. மணிக்கு à (à huit heures). மாதம், ஆண்டு, பெரும்பாலான பருவங்களுக்கு en (en mai, en 2026, en hiver); வசந்தத்துக்கு மட்டும் au. தேதிக்கு article le மட்டும், முன்னிடைச்சொல் இல்லை (le 3 juin). வாரத்தின் நாளுக்கு எதுவும் இல்லை அல்லது le (பாடம் A1-44). இவற்றை A1-இல் தனித்தனியாகக் கற்றோம்; இங்கே ஒன்றாக ஒப்பிடுகிறோம்.'
    },
    {
      title: 'depuis, il y a, dans',
      ta: 'இந்த மூன்றும் தமிழ் பேசுபவர்களுக்கு அடிக்கடி குழப்பம் தருகின்றன. depuis = கடந்த காலத்தில் தொடங்கி இன்னும் தொடர்வது, நிகழ்கால வினையுடன்: "J’habite ici depuis 2020" (2020 முதல் வசிக்கிறேன், இன்னும்). il y a = கடந்த காலத்தில் முடிந்த ஒரு நிகழ்வு எவ்வளவு முன்பு: "Je suis arrivé il y a deux ans". dans = இப்போதிலிருந்து எதிர்காலத்தில்: "Je pars dans une heure" (ஒரு மணி நேரத்தில் புறப்படுவேன்).'
    },
    {
      title: 'pendant, avant, après',
      ta: 'pendant = ஒரு செயல் நீடித்த கால அளவு: "J’ai dormi pendant huit heures". avant = முன், après = பின்: "avant le dîner", "après le travail". இவற்றுக்குப் பின் பெயர்ச்சொல் வருகிறது. "முன்பு" என்பதைத் தனியாகச் சொல்ல avant மட்டும்: "Avant, j’habitais à Chennai". கால அளவு பற்றி அடுத்த பாடம் (A2-22) இன்னும் விரிவாகப் பார்க்கிறது.'
    }
  ],
  rules: [
    { fr: 'à + heure · en + mois / année / saison (au printemps) · le + date', ta: 'நேரப் புள்ளிகள்' },
    { fr: 'depuis + durée / date (action qui continue, présent)', ta: 'முதல், இன்னும் தொடர்கிறது' },
    { fr: 'il y a + durée (passé terminé) · dans + durée (futur)', ta: 'முன்பு / -இல் (எதிர்காலம்)' },
    { fr: 'pendant + durée · avant / après + nom', ta: 'கால அளவு, முன், பின்' }
  ],
  formation: [
    { pattern: 'sujet + présent + depuis + durée', ta: 'J’apprends le français depuis six mois.' },
    { pattern: 'sujet + passé composé + il y a + durée', ta: 'Il est parti il y a dix minutes.' },
    { pattern: 'sujet + futur / présent + dans + durée', ta: 'Le bus arrive dans cinq minutes.' }
  ],
  examples: [
    { fr: 'Le film commence à vingt heures.', ta: 'படம் இரவு எட்டு மணிக்குத் தொடங்குகிறது.' },
    { fr: 'Je suis né en 1990, le 12 avril.', ta: 'நான் 1990-இல், ஏப்ரல் 12 அன்று பிறந்தேன்.' },
    { fr: 'J’apprends le français depuis six mois.', ta: 'ஆறு மாதங்களாகப் பிரெஞ்சு கற்கிறேன்.' },
    { fr: 'Je suis arrivé en France il y a quatre ans.', ta: 'நான்கு ஆண்டுகளுக்கு முன்பு பிரான்ஸுக்கு வந்தேன்.' },
    { fr: 'Le train part dans dix minutes.', ta: 'ரயில் பத்து நிமிடத்தில் புறப்படும்.' },
    { fr: 'J’ai travaillé pendant toute la nuit.', ta: 'இரவு முழுவதும் வேலை செய்தேன்.' },
    { fr: 'On mange avant ou après le film ?', ta: 'படத்துக்கு முன் சாப்பிடலாமா, பின்னா?' },
    { fr: 'Au printemps, il fait doux.', ta: 'வசந்த காலத்தில் மிதமான வெப்பம்.' }
  ],
  comparison: {
    ta: 'ஒரே கால அளவு, மூன்று பொருள்கள்.',
    items: [
      { fr: 'depuis deux ans', ta: 'இரண்டு ஆண்டுகளாக (இன்னும் தொடர்கிறது)' },
      { fr: 'il y a deux ans', ta: 'இரண்டு ஆண்டுகளுக்கு முன்பு (முடிந்தது)' },
      { fr: 'dans deux ans', ta: 'இரண்டு ஆண்டுகளில் (எதிர்காலம்)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Le cours commence ___ neuf heures.', options: ['à', 'en', 'le'], answer: 0, explanation: 'மணிக்கு → à.' },
      { type: 'choice', prompt: 'Je suis né ___ 1995.', options: ['à', 'en', 'dans'], answer: 1, explanation: 'ஆண்டுக்கு → en.' },
      { type: 'choice', prompt: 'J’habite ici ___ trois ans. (இன்னும்)', options: ['il y a', 'depuis', 'dans'], answer: 1, explanation: 'இன்னும் தொடர்கிறது → depuis.' },
      { type: 'choice', prompt: 'Le bus arrive ___ cinq minutes.', options: ['il y a', 'depuis', 'dans'], answer: 2, explanation: 'எதிர்காலம் → dans.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Il est parti ___ une heure. (முன்பு)', answer: 'il y a', explanation: 'முடிந்த நிகழ்வு → il y a.' },
      { type: 'fill', prompt: 'J’ai dormi ___ huit heures. (கால அளவு)', answer: 'pendant', explanation: 'கால அளவு → pendant.' },
      { type: 'fill', prompt: '___ printemps, les arbres fleurissent.', answer: 'Au', explanation: 'வசந்தம் → au printemps.' },
      { type: 'fill', prompt: 'Mon rendez-vous est ___ 15 mars.', answer: 'le', explanation: 'தேதிக்கு le.' }
    ],
    hard: [
      { type: 'fix', prompt: 'J’apprends le français il y a six mois.', answer: 'J’apprends le français depuis six mois.', explanation: 'இன்னும் தொடர்கிறது → depuis.' },
      { type: 'fix', prompt: 'Je pars en dix minutes.', answer: 'Je pars dans dix minutes.', explanation: 'எதிர்காலத்தில் "-இல்" → dans.' },
      { type: 'translate', prompt: 'நான் மூன்று ஆண்டுகளாகப் பிரான்ஸில் இருக்கிறேன்.', answer: 'Je suis en France depuis trois ans.', explanation: 'இன்னும் தொடர்கிறது → depuis + நிகழ்காலம்.' },
      { type: 'translate', prompt: 'அவன் பத்து நிமிடத்துக்கு முன்பு வந்தான்.', answer: 'Il est arrivé il y a dix minutes.', accept: ['Il est venu il y a dix minutes.'], explanation: 'முடிந்த நிகழ்வு → il y a.' }
    ]
  },
  summary: [
    'à + மணி ; en + மாதம் / ஆண்டு (au printemps) ; le + தேதி.',
    'depuis = இன்னும் தொடர்கிறது ; il y a = முன்பு ; dans = எதிர்காலத்தில்.',
    'pendant + கால அளவு ; avant / après + பெயர்ச்சொல்.'
  ],
  conversationTips: [
    { fr: 'Vous êtes en France depuis quand ?', ta: 'எப்போதிலிருந்து பிரான்ஸில் இருக்கிறீர்கள்? (அலுவலகக் கேள்வி)' },
    { fr: 'J’arrive dans cinq minutes !', ta: 'ஐந்து நிமிடத்தில் வருகிறேன்!' },
    { fr: 'Ça fait longtemps !', ta: 'ரொம்ப நாளாச்சு! (பழைய நண்பரைச் சந்திக்கும்போது)' }
  ]
};

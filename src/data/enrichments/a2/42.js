// Leçon A2-42 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'விடுதி அல்லது முன்பதிவு தொடர்பான உரையாடல்கள் நிலையான தொடர்களால் ஆனவை. பிரெஞ்சில் மரியாதையான je voudrais, pourriez-vous போன்ற வடிவங்கள் இங்கே மிக முக்கியம். விடுதி பில் la note (உணவகத்தில் l’addition). இரவுகளின் எண்ணிக்கையில் (nuits) முன்பதிவு சொல்லப்படுகிறது, நாட்களில் அல்ல.',
    mistakes: [
      { wrong: 'Je voudrais réserver une chambre pour deux jours.', right: 'Je voudrais réserver une chambre pour deux nuits.', why: 'விடுதிக்கு இரவுகள் (nuits).' },
      { wrong: 'La climatisation ne marche.', right: 'La climatisation ne marche pas.', why: 'எழுத்தில் ne … pas இரண்டும் தேவை.' },
      { wrong: 'L’addition de la chambre, s’il vous plaît.', right: 'La note, s’il vous plaît.', why: 'விடுதி பில் = la note.' }
    ],
    tip: 'முன்பதிவு உறுதிப்படுத்தல் மின்னஞ்சலைச் சேமித்து, வரவேற்பில் "J’ai une réservation au nom de…" என்று சொல்லுங்கள்.'
  },
  objectives: [
    'தொலைபேசி அல்லது மின்னஞ்சலில் விடுதி அறை முன்பதிவு செய்தல்.',
    'வரவேற்பில் வருகை, புறப்பாடு, சேவைகள் பற்றிக் கேட்டல்.',
    'ஒரு சிக்கலை மரியாதையாகச் சொல்லித் தீர்வு கேட்டல்.'
  ],
  details: [
    {
      title: 'முன்பதிவு',
      ta: 'அறையை முன்பதிவு செய்ய je voudrais réserver என்று தொடங்கி, அறை வகை, இரவுகளின் எண்ணிக்கை, தேதிகளைச் சொல்லுங்கள். விடுதியில் நாட்கள் அல்ல, இரவுகள் எண்ணப்படுகின்றன. அறை வகைகள்: ஒருவர் அறை, இருவர் அறை, குடும்ப அறை. கேட்க வேண்டியவை: விலை, காலை உணவு விலையில் அடங்குமா, முன்பதிவை ரத்து செய்ய முடியுமா. முன்பதிவு உறுதிப்படுத்தலை எப்போதும் சேமித்து வைத்திருங்கள்.'
    },
    {
      title: 'வரவேற்பில்',
      ta: 'விடுதியின் வரவேற்பில் உங்கள் பெயரில் முன்பதிவு இருப்பதாகச் சொல்லுங்கள்; ஊழியர் அடையாள அட்டை கேட்கலாம். கேட்க வேண்டியவை: அறைச் சாவி அல்லது அட்டை, காலை உணவு நேரம், இணைய இணைப்பின் கடவுச்சொல், அறையை எத்தனை மணிக்குக் காலி செய்ய வேண்டும். புறப்படும்போது விடுதி பில் கேட்கப்படுகிறது; அதற்குத் தனிச் சொல் உண்டு, உணவக பில்லுக்கான சொல்லிலிருந்து வேறுபட்டது.'
    },
    {
      title: 'சிக்கலைச் சொல்லுதல்',
      ta: 'அறையில் ஏதாவது வேலை செய்யவில்லை என்றால் மரியாதையாக, அமைதியாகச் சொல்லுங்கள்: குளிரூட்டி, சூடான தண்ணீர், துண்டுகள், சத்தம் போன்றவை. தீர்வு கேட்க pourriez-vous என்ற வடிவம் பயன்படுகிறது; இது pouvez-vous என்பதைவிட இன்னும் மரியாதையானது. மரியாதையான கோரிக்கை பெரும்பாலும் விரைவான, நல்ல பதிலைத் தருகிறது. இந்த வடிவத்தை வேலை, அலுவலகம் போன்ற மற்ற இடங்களிலும் பயன்படுத்தலாம்.'
    }
  ],
  rules: [
    { fr: 'réserver une chambre simple / double pour + nombre + nuits', ta: 'முன்பதிவு' },
    { fr: 'J’ai une réservation au nom de… · une pièce d’identité', ta: 'வருகை' },
    { fr: 'Le petit-déjeuner est compris ? · À quelle heure faut-il libérer la chambre ?', ta: 'கேள்விகள்' },
    { fr: '… ne marche pas · Il n’y a pas de… · Pourriez-vous… ?', ta: 'சிக்கல், தீர்வு' }
  ],
  formation: [
    { pattern: 'Je voudrais réserver + chambre + pour + nuits + du … au …', ta: 'Je voudrais réserver une chambre double pour trois nuits, du 2 au 5 juin.' },
    { pattern: 'Excusez-moi, + problème. Pourriez-vous + infinitif ?', ta: 'Excusez-moi, le wifi ne marche pas. Pourriez-vous m’aider ?' }
  ],
  examples: [
    { fr: 'Je voudrais réserver une chambre double pour deux nuits.', ta: 'இரண்டு இரவுகளுக்கு ஓர் இருவர் அறை முன்பதிவு செய்ய விரும்புகிறேன்.' },
    { fr: 'Le petit-déjeuner est compris dans le prix ?', ta: 'காலை உணவு விலையில் அடங்குமா?' },
    { fr: 'Bonjour, j’ai une réservation au nom de Kumar.', ta: 'வணக்கம், குமார் என்ற பெயரில் முன்பதிவு இருக்கிறது.' },
    { fr: 'Le petit-déjeuner est servi de sept heures à dix heures.', ta: 'காலை உணவு ஏழு முதல் பத்து மணி வரை வழங்கப்படுகிறது.' },
    { fr: 'Quel est le code du wifi, s’il vous plaît ?', ta: 'இணைய இணைப்பின் கடவுச்சொல் என்ன, தயவுசெய்து?' },
    { fr: 'Excusez-moi, il n’y a pas d’eau chaude.', ta: 'மன்னிக்கவும், சூடான தண்ணீர் இல்லை.' },
    { fr: 'Pourriez-vous garder nos bagages jusqu’à midi ?', ta: 'நண்பகல் வரை எங்கள் பயணப் பைகளை வைத்திருக்க முடியுமா?' },
    { fr: 'Je voudrais la note, s’il vous plaît.', ta: 'பில் கொடுங்கள், தயவுசெய்து.' }
  ],
  comparison: {
    ta: 'மரியாதையின் மூன்று நிலைகள்.',
    items: [
      { fr: 'Vous pouvez m’aider ?', ta: 'உதவ முடியுமா? (சாதாரணம்)' },
      { fr: 'Pouvez-vous m’aider ?', ta: 'உதவ முடியுமா? (மரியாதை)' },
      { fr: 'Pourriez-vous m’aider ?', ta: 'உதவ இயலுமா? (மிக மரியாதை)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Une chambre pour une personne :', options: ['une chambre simple', 'une chambre double', 'une suite'], answer: 0, explanation: 'ஒருவர் அறை = chambre simple.' },
      { type: 'choice', prompt: 'Au restaurant l’addition, à l’hôtel…', options: ['la note', 'la carte', 'le ticket'], answer: 0, explanation: 'விடுதி பில் = la note.' },
      { type: 'choice', prompt: 'Je voudrais réserver pour trois ___ .', options: ['jours', 'nuits', 'heures'], answer: 1, explanation: 'விடுதிக்கு இரவுகள் = nuits.' },
      { type: 'choice', prompt: 'Le plus poli :', options: ['Vous pouvez…', 'Pouvez-vous…', 'Pourriez-vous…'], answer: 2, explanation: 'மிக மரியாதை = pourriez-vous.' }
    ],
    medium: [
      { type: 'fill', prompt: 'J’ai une réservation ___ nom de Kumar.', answer: 'au', explanation: 'பெயரில் = au nom de.' },
      { type: 'fill', prompt: 'Le petit-déjeuner est ___ ? (அடங்கியது)', answer: 'compris', explanation: 'அடங்கியது = compris.' },
      { type: 'fill', prompt: 'La climatisation ne ___ pas. (marcher)', answer: 'marche', explanation: 'வேலை செய்யவில்லை = ne marche pas.' },
      { type: 'fill', prompt: 'Il n’y a pas ___ serviettes.', answer: 'de', explanation: 'எதிர்மறையில் (négation) de.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je voudrais une chambre pour deux jours.', answer: 'Je voudrais une chambre pour deux nuits.', explanation: 'விடுதிக்கு nuits.' },
      { type: 'fix', prompt: 'Il n’y a pas des serviettes.', answer: 'Il n’y a pas de serviettes.', explanation: 'எதிர்மறையில் (négation) de.' },
      { type: 'translate', prompt: 'இரண்டு இரவுகளுக்கு ஓர் அறை முன்பதிவு செய்ய விரும்புகிறேன்.', answer: 'Je voudrais réserver une chambre pour deux nuits.', explanation: 'சரியான வடிவம்: réserver + pour deux nuits.' },
      { type: 'translate', prompt: 'காலை உணவு அடங்குமா?', answer: 'Le petit-déjeuner est compris ?', accept: ['Est-ce que le petit-déjeuner est compris ?'], explanation: 'compris = அடங்கியது.' }
    ]
  },
  summary: [
    'réserver une chambre simple / double pour … nuits.',
    'J’ai une réservation au nom de… ; petit-déjeuner compris ? ; libérer la chambre.',
    '… ne marche pas ; Pourriez-vous… ? ; la note.'
  ],
  conversationTips: [
    { fr: 'Est-ce qu’il y a un parking ?', ta: 'வாகன நிறுத்தம் இருக்கிறதா?' },
    { fr: 'On peut arriver tard ?', ta: 'தாமதமாக வரலாமா?' },
    { fr: 'Merci pour votre accueil !', ta: 'உங்கள் வரவேற்புக்கு நன்றி!' }
  ]
};

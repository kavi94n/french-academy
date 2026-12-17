// Leçon A1-47 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "வீட்டில் ஒரு சோபா இருக்கிறது" என்று சொல்கிறோம். பிரெஞ்சில் "இருக்கிறது / இருக்கின்றன" என்பதற்கு il y a என்ற மாறாத தொடர் பயன்படுகிறது, ஒருமைக்கும் பன்மைக்கும். மாடிகளை எண்ணும் முறையும் வேறு: தரைத்தளம் le rez-de-chaussée, அதற்கு மேல் le premier étage.',
    mistakes: [
      { wrong: 'Il y ont deux chambres.', right: 'Il y a deux chambres.', why: 'il y a பன்மையிலும் மாறாது.' },
      { wrong: 'au premier étage (தரைத்தளம் என்ற பொருளில்)', right: 'au rez-de-chaussée', why: 'தரைத்தளம் = rez-de-chaussée ; premier étage = முதல் மாடி.' },
      { wrong: 'Il n’y a pas un balcon.', right: 'Il n’y a pas de balcon.', why: 'எதிர்மறையில் (négation) un, une, des → de.' }
    ],
    tip: 'வீடு தேடும் விளம்பரங்களில் "T2", "F3" என்று வரும்; எண் = படுக்கையறைகளும் வரவேற்பறையும் சேர்ந்த அறைகளின் எண்ணிக்கை.'
  },
  objectives: [
    'வீட்டின் வகைகள், அறைகள், தளவாடங்களின் பெயர்களைச் சொல்லுதல்.',
    'il y a, il n’y a pas de கொண்டு வீட்டை விவரித்தல்.',
    'மாடிகளையும் பொருட்களின் இடத்தையும் சொல்லுதல்.'
  ],
  details: [
    {
      title: 'வீடும் அறைகளும்',
      ta: 'பிரான்ஸில் பெரும்பாலோர் அடுக்குமாடிக் கட்டடத்தில் உள்ள வீட்டில் (un appartement) வசிக்கிறார்கள்; தனி வீடு une maison, ஒரே அறை கொண்ட சிறிய வீடு un studio. அறைகளின் பெயர்களை article-உடன் சேர்த்துக் கற்றுக்கொள்ளுங்கள்; முழுப் பட்டியல் சொற்களஞ்சியப் பகுதியில் உள்ளது. கழிப்பறை என்ற சொல் பிரெஞ்சில் எப்போதும் பன்மை: les toilettes. பல பிரெஞ்சு வீடுகளில் கழிப்பறையும் குளியலறையும் தனித்தனி அறைகள்.'
    },
    {
      title: 'il y a: இருக்கிறது',
      ta: 'ஒரு இடத்தில் என்ன இருக்கிறது என்று விவரிக்க il y a பயன்படுகிறது; இது ஒருமைக்கும் பன்மைக்கும் மாறுவதில்லை: "Dans ma chambre, il y a un lit et deux chaises". எதிர்மறையில் (négation) il n’y a pas de: "Il n’y a pas d’ascenseur" (மின்தூக்கி இல்லை). கேள்வி: "Qu’est-ce qu’il y a dans le salon ?" (வரவேற்பறையில் என்ன இருக்கிறது?). வீடு வாடகைக்குத் தேடும்போது இது மிக முக்கியம்.'
    },
    {
      title: 'மாடிகளும் இடங்களும்',
      ta: 'பிரான்ஸில் தெருவின் மட்டத்தில் உள்ள தளம் le rez-de-chaussée என்று அழைக்கப்படுகிறது; அது எண்ணப்படுவதில்லை. அதற்கு மேல் உள்ள தளம் முதல் மாடி, அதற்கு மேல் இரண்டாம் மாடி என்று எண்ணப்படுகிறது. எந்த மாடியில் வசிக்கிறீர்கள் என்று சொல்ல au + வரிசை எண் + étage. பொருட்களின் இடத்தைச் சொல்ல மேல், கீழ், உள்ளே, அருகில் என்பவற்றுக்கான சொற்கள் விதிகள் பகுதியில் உள்ளன; பாடம் A1-28-இல் விரிவாக வரும்.'
    }
  ],
  rules: [
    { fr: 'il y a + un / une / des + nom', ta: 'இருக்கிறது, இருக்கின்றன' },
    { fr: 'il n’y a pas de (d’) + nom', ta: 'இல்லை' },
    { fr: 'le rez-de-chaussée · le premier étage · au deuxième étage', ta: 'மாடிகள்' },
    { fr: 'sur, sous, dans, à côté de', ta: 'இடம்' }
  ],
  formation: [
    { pattern: 'Dans + pièce, il y a + objets.', ta: 'Dans la cuisine, il y a un frigo.' },
    { pattern: 'J’habite + au + numéro + étage.', ta: 'J’habite au cinquième étage.' }
  ],
  examples: [
    { fr: 'J’habite dans un appartement de trois pièces.', ta: 'நான் மூன்று அறை அடுக்குமாடி வீட்டில் வசிக்கிறேன்.' },
    { fr: 'Dans le salon, il y a un canapé et une télé.', ta: 'வரவேற்பறையில் ஒரு சோபாவும் ஒரு தொலைக்காட்சியும் இருக்கின்றன.' },
    { fr: 'La cuisine est petite mais pratique.', ta: 'சமையலறை சிறியது, ஆனால் வசதியானது.' },
    { fr: 'Il n’y a pas d’ascenseur dans l’immeuble.', ta: 'கட்டடத்தில் மின்தூக்கி இல்லை.' },
    { fr: 'Les enfants ont une chambre chacun.', ta: 'குழந்தைகளுக்கு ஆளுக்கு ஓர் அறை இருக்கிறது.' },
    { fr: 'Mes clés sont sur la table.', ta: 'என் சாவிகள் மேசையின் மேல் இருக்கின்றன.' },
    { fr: 'Nous habitons au rez-de-chaussée.', ta: 'நாங்கள் தரைத்தளத்தில் வசிக்கிறோம்.' },
    { fr: 'Il y a une armoire dans la chambre.', ta: 'படுக்கையறையில் ஓர் அலமாரி இருக்கிறது.' }
  ],
  comparison: {
    ta: 'மாடிகளை எண்ணும் முறை: பிரான்ஸில் தரைத்தளம் எண்ணப்படுவதில்லை.',
    items: [
      { fr: 'le rez-de-chaussée', ta: 'தரைத்தளம்' },
      { fr: 'le premier étage', ta: 'முதல் மாடி (தரைக்கு மேல் முதல் தளம்)' },
      { fr: 'il y a un lit / il y a deux lits', ta: 'il y a ஒருமைக்கும் பன்மைக்கும் ஒன்றே' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'On dort dans…', options: ['la chambre', 'la cuisine', 'le salon'], answer: 0, explanation: 'தூங்கும் அறை = la chambre.' },
      { type: 'choice', prompt: 'On prépare le repas dans…', options: ['la salle de bains', 'la cuisine', 'les toilettes'], answer: 1, explanation: 'சமையலறை = la cuisine.' },
      { type: 'choice', prompt: '___ deux chaises dans la cuisine.', options: ['Il y a', 'Il y ont', 'Ils sont'], answer: 0, explanation: 'பன்மையிலும் il y a.' },
      { type: 'choice', prompt: 'L’étage au niveau de la rue, c’est…', options: ['le premier étage', 'le rez-de-chaussée', 'le grenier'], answer: 1, explanation: 'தெருவின் மட்டத்தில் உள்ள தளம் = rez-de-chaussée.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Il n’y a pas ___ balcon.', answer: 'de', explanation: 'எதிர்மறையில் (négation) de.' },
      { type: 'fill', prompt: 'J’habite ___ deuxième étage.', answer: 'au', explanation: 'à + le இணைந்து au: au deuxième étage.' },
      { type: 'fill', prompt: 'Le livre est ___ la table. (மேல்)', answer: 'sur', explanation: 'மேல் = sur.' },
      { type: 'fill', prompt: 'Dans le salon, il ___ a une télé.', answer: 'y', explanation: 'நிலையான தொடர் il y a.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Il y a pas d’ascenseur.', answer: 'Il n’y a pas d’ascenseur.', explanation: 'எழுத்தில் எதிர்மறைக்கு (négation) ne (n’) தேவை.' },
      { type: 'fix', prompt: 'Il n’y a pas une chaise.', answer: 'Il n’y a pas de chaise.', explanation: 'எதிர்மறையில் (négation) une → de.' },
      { type: 'translate', prompt: 'படுக்கையறையில் ஒரு கட்டில் இருக்கிறது.', answer: 'Dans la chambre, il y a un lit.', accept: ['Il y a un lit dans la chambre.'], explanation: 'இருக்கிறது = il y a ; un lit.' },
      { type: 'translate', prompt: 'நான் முதல் மாடியில் வசிக்கிறேன்.', answer: 'J’habite au premier étage.', explanation: 'முதல் மாடி = premier étage ; à + le → au.' }
    ]
  },
  summary: [
    'un appartement, une maison, un studio ; cuisine, salon, chambre, salle de bains, toilettes.',
    'il y a (ஒருமை, பன்மை) ; il n’y a pas de.',
    'rez-de-chaussée = தரைத்தளம் ; premier étage = முதல் மாடி.'
  ],
  conversationTips: [
    { fr: 'L’appartement a combien de pièces ?', ta: 'வீடு தேடும்போது அறைகளின் எண்ணிக்கை கேட்க.' },
    { fr: 'Le loyer est de combien ?', ta: 'வாடகை எவ்வளவு என்று கேட்க.' },
    { fr: 'Entrez, faites comme chez vous !', ta: 'விருந்தினரை வரவேற்க: உங்கள் வீடு போல இருங்கள்!' }
  ]
};

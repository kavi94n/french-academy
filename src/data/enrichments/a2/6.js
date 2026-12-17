// Leçon A2-6 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழ்நாட்டு, இலங்கைச் சந்தைகளில் விலை பேசுவது இயல்பு. பிரான்ஸில் கடைகளில் விலை நிலையானது; பேரம் பேசுவது சந்தைகளில் கூட அரிது. ஆனால் தள்ளுபடி காலங்கள் (les soldes), திரும்பத் தருதல், மாற்றுதல் போன்ற உரிமைகள் உள்ளன. A2 நிலையில் இவற்றைப் பற்றிப் பேசுவதே இலக்கு.',
    mistakes: [
      { wrong: 'Je voudrais rendre ça, je n’ai pas le ticket.', right: 'Je voudrais échanger cet article. Voici le ticket de caisse.', why: 'திருப்பித் தர / மாற்ற ரசீது தேவை.' },
      { wrong: 'Vous avez des pommes ? — Oui, j’ai.', right: 'Oui, j’en ai.', why: 'பொருளைக் குறிக்க en (பாடம் A2-14).' },
      { wrong: 'C’est en solde de 30 %.', right: 'C’est soldé à moins 30 %. / Il y a 30 % de réduction.', why: 'தள்ளுபடியைச் சொல்லும் இயல்பான வடிவங்கள்.' }
    ],
    tip: 'பிரான்ஸில் குளிர்கால, கோடைத் தள்ளுபடிகள் (janvier, juillet) அரசால் நிர்ணயிக்கப்பட்ட தேதிகளில் நடக்கின்றன.'
  },
  objectives: [
    'கடையில் பொருட்களைக் கேட்டல், அளவு, விலை, தரம் பற்றிப் பேசுதல்.',
    'en பிரதிப்பெயரைக் (pronom) கடை உரையாடலில் பயன்படுத்துதல் (J’en voudrais deux).',
    'பொருளை மாற்றுதல், திருப்பித் தருதல், தள்ளுபடி பற்றிக் கேட்டல்.'
  ],
  details: [
    {
      title: 'பொருட்களைக் கேட்டல்',
      ta: 'A1 நிலையில் (பாடம் A1-55) கடையின் அடிப்படை உரையாடலைக் கற்றோம். A2 நிலையில் இன்னும் விவரமாகப் பேசுகிறோம்: அளவு, தரம் (புதியதா, பழுத்ததா), விலை ஒப்பீடு (பாடம் A2-10). ஏற்கெனவே பேசிய ஒரு பொருளை மீண்டும் சொல்லாமல் இருக்க en பயன்படுகிறது (பாடம் A2-14): "J’en voudrais trois". வேறு ஏதாவது வேண்டுமா என்று விற்பனையாளர் கேட்டால், அவ்வளவுதான் அல்லது இன்னும் வேண்டும் என்று பதில் சொல்லுங்கள்.'
    },
    {
      title: 'பணம் செலுத்துதல்',
      ta: 'பணம் செலுத்தும் இடத்தில் எப்படிச் செலுத்துகிறீர்கள் என்று கேட்கப்படும்: அட்டை, ரொக்கம், கைப்பேசி. அட்டையைத் தொடாமல் செலுத்தும் முறை பிரான்ஸில் மிகப் பரவலானது. ரசீதை எப்போதும் வைத்திருங்கள்; பொருளை மாற்றவும் உத்தரவாதத்துக்கும் அது தேவை. பெரிய கடைகளில் விசுவாச அட்டை இருக்கிறதா என்று கேட்கப்படலாம்; அது தள்ளுபடி தரலாம். இந்தக் கேள்விகளுக்கான பிரெஞ்சுச் சொற்கள் விதிகள் பகுதியில் உள்ளன.'
    },
    {
      title: 'மாற்றுதல், திருப்பித் தருதல், தள்ளுபடி',
      ta: 'வாங்கிய பொருள் பொருந்தவில்லை அல்லது பழுதாக இருந்தால், அதை வேறு பொருளுக்கு மாற்றலாம் அல்லது பணத்தைத் திரும்பப் பெறலாம்; இரண்டுக்கும் தனி வினைகள் உள்ளன. ரசீது அவசியம், காரணத்தையும் சொல்லுங்கள். தள்ளுபடிக் காலங்களில் விலைகள் மிகவும் குறையும்; அவை ஆண்டுக்கு இரண்டு முறை, குளிர்காலத்திலும் கோடையிலும் நடக்கின்றன. இணையத்தில் வாங்கியதைப் பொதுவாகப் பதினான்கு நாட்களுக்குள் திருப்பித் தரலாம்.'
    }
  ],
  rules: [
    { fr: 'Il me faut… · J’en voudrais + quantité · C’est tout, merci.', ta: 'பொருட்களைக் கேட்டல்' },
    { fr: 'payer par carte / en espèces / sans contact · le ticket de caisse', ta: 'பணம் செலுத்துதல்' },
    { fr: 'échanger · rembourser · la garantie', ta: 'மாற்றுதல், திருப்பித் தருதல்' },
    { fr: 'les soldes · une réduction de … % · en promotion', ta: 'தள்ளுபடி' }
  ],
  formation: [
    { pattern: 'Des + produit ? J’en voudrais + nombre / quantité.', ta: 'Des tomates ? J’en voudrais un kilo.' },
    { pattern: 'Je voudrais échanger / me faire rembourser + article, parce que…', ta: 'Je voudrais échanger ce pull, parce qu’il est trop grand.' }
  ],
  examples: [
    { fr: 'Elles sont fraîches, vos mangues ?', ta: 'உங்கள் மாம்பழங்கள் புதியவையா?' },
    { fr: 'Des oignons ? Oui, j’en voudrais deux kilos.', ta: 'வெங்காயமா? ஆம், இரண்டு கிலோ வேண்டும்.' },
    { fr: 'Il me faut aussi une barquette de fraises.', ta: 'எனக்கு ஒரு தட்டு ஸ்ட்ராபெரியும் வேண்டும்.' },
    { fr: 'Ce riz est moins cher au supermarché.', ta: 'இந்த அரிசி பல்பொருள் அங்காடியில் விலை குறைவு.' },
    { fr: 'Vous payez comment ? — Par carte, sans contact.', ta: 'எப்படிப் பணம் செலுத்துகிறீர்கள்? — அட்டை மூலம், தொடாமல்.' },
    { fr: 'Je voudrais échanger ces chaussures, elles sont trop petites.', ta: 'இந்தக் காலணிகளை மாற்ற விரும்புகிறேன், மிகவும் சிறியவை.' },
    { fr: 'Est-ce que je peux être remboursé ?', ta: 'பணத்தைத் திருப்பித் தர முடியுமா?' },
    { fr: 'Pendant les soldes, il y a 50 % de réduction.', ta: 'தள்ளுபடிக் காலத்தில் 50 % விலைக் குறைப்பு இருக்கிறது.' }
  ],
  comparison: {
    ta: 'ஒத்த செயல்கள், வேறு சொற்கள்.',
    items: [
      { fr: 'échanger', ta: 'வேறு பொருளுக்கு மாற்றுதல்' },
      { fr: 'rembourser', ta: 'பணத்தைத் திருப்பித் தருதல்' },
      { fr: 'les soldes / une promotion', ta: 'தள்ளுபடிக் காலம் / சிறப்புச் சலுகை' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Des pommes ? J’___ voudrais un kilo.', options: ['en', 'les', 'y'], answer: 0, explanation: 'பொருள் + அளவு → en.' },
      { type: 'choice', prompt: 'Le papier qui prouve l’achat :', options: ['le ticket de caisse', 'la carte', 'le panier'], answer: 0, explanation: 'ரசீது = le ticket de caisse.' },
      { type: 'choice', prompt: 'Récupérer son argent =', options: ['échanger', 'être remboursé', 'payer'], answer: 1, explanation: 'பணம் திரும்பப் பெறுதல் = être remboursé.' },
      { type: 'choice', prompt: 'En janvier et en juillet, ce sont…', options: ['les soldes', 'les courses', 'les congés'], answer: 0, explanation: 'தள்ளுபடிக் காலம் = les soldes.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Vous payez ___ carte ou en espèces ?', answer: 'par', explanation: 'அட்டை மூலம் = par carte.' },
      { type: 'fill', prompt: 'Il me ___ aussi du lait. (falloir)', answer: 'faut', explanation: 'எனக்கு வேண்டும் = il me faut.' },
      { type: 'fill', prompt: 'Je voudrais ___ ce pull, il est trop grand. (மாற்றுதல்)', answer: 'échanger', explanation: 'மாற்றுதல் = échanger.' },
      { type: 'fill', prompt: 'Il y a une ___ de 20 %. (தள்ளுபடி)', answer: 'réduction', explanation: 'தள்ளுபடி = réduction.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Vous avez des citrons ? — Oui, j’ai.', answer: 'Oui, j’en ai.', accept: ["Oui, j'en ai."], explanation: 'பொருளைக் குறிக்க en.' },
      { type: 'fix', prompt: 'Je paie en carte.', answer: 'Je paie par carte.', explanation: 'அட்டை மூலம் = par carte.' },
      { type: 'translate', prompt: 'இந்தக் காலணிகளை மாற்ற விரும்புகிறேன்.', answer: 'Je voudrais échanger ces chaussures.', explanation: 'சரியான வடிவம்: échanger + ces chaussures.' },
      { type: 'translate', prompt: 'மாம்பழங்களா? மூன்று வேண்டும். (en பயன்படுத்துங்கள்)', answer: 'Des mangues ? J’en voudrais trois.', accept: ["Des mangues ? J'en voudrais trois."], explanation: 'எண்ணுடன் en.' }
    ]
  },
  summary: [
    'J’en voudrais… ; Il me faut… ; C’est tout, merci.',
    'par carte, en espèces, sans contact ; ticket de caisse, garantie.',
    'échanger, être remboursé ; soldes, réduction, promotion.'
  ],
  conversationTips: [
    { fr: 'C’est en promotion cette semaine ?', ta: 'இந்த வாரம் சலுகையில் இருக்கிறதா?' },
    { fr: 'Vous pouvez me faire un paquet cadeau ?', ta: 'பரிசுப் பொதியாகக் கட்டித் தர முடியுமா?' },
    { fr: 'Gardez la monnaie.', ta: 'சில்லறையை வைத்துக்கொள்ளுங்கள்.' }
  ]
};

// Leçon A2-50 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'சுற்றுச்சூழல் சொற்கள் பிரெஞ்சிலும் தமிழிலும் பெரும்பாலும் புதிய கலைச்சொற்கள். பிரெஞ்சில் பல சொற்கள் -tion இல் முடிந்து பெண்பால் ஆகின்றன: la pollution, la consommation. பிரான்சில் குப்பையைப் பிரித்துப் போடுவது (le tri) அன்றாட வாழ்வின் பகுதி; நிறக் குப்பைத்தொட்டிகளைப் புரிந்துகொள்வது அவசியம்.',
    mistakes: [
      { wrong: 'le pollution', right: 'la pollution', why: '-tion → பெண்பால்.' },
      { wrong: 'Il faut recycler les déchets dans la poubelle normale.', right: 'Il faut trier les déchets.', why: 'trier = பிரித்துப் போடு; recycler = மறுசுழற்சி செய்.' },
      { wrong: 'économiser de l’eau beaucoup', right: 'économiser beaucoup d’eau', why: 'beaucoup de + பெயர்ச்சொல்.' }
    ],
    tip: 'கடமையைச் சொல்ல "Il faut + அடிப்படை வினை": "Il faut éteindre la lumière."'
  },
  objectives: [
    'la pollution, le réchauffement climatique, les déchets, l’énergie போன்ற சொற்களைப் பயன்படுத்துதல்.',
    'trier, recycler, économiser, protéger, gaspiller போன்ற வினைகளைப் பயன்படுத்துதல்.',
    'Il faut, on doit, il ne faut pas கொண்டு அன்றாடச் சூழல் பழக்கங்களைப் பற்றிப் பேசுதல்.'
  ],
  details: [
    {
      title: 'பிரச்சினைகள்',
      ta: 'சூழல் பிரச்சினைகளைச் சொல்லும் சொற்கள்: மாசு, காற்று மாசு, புவி வெப்பமயமாதல், காலநிலை மாற்றம், கழிவுகள், பிளாஸ்டிக், வறட்சி, வெள்ளம் (பிரெஞ்சு வடிவங்கள் விதிகள் பகுதியில்). இவை செய்திகள், பள்ளி, தேர்வுகளில் அடிக்கடி வருகின்றன. -tion இல் முடியும் சொற்கள் பெண்பால் என்பதை நினைவில் வையுங்கள்: "la pollution". இலங்கை, இந்தியா போன்ற நாடுகளில் ஏற்படும் வெள்ளம், வறட்சி பற்றியும் இந்தச் சொற்களைக் கொண்டு பேசலாம்.'
    },
    {
      title: 'தீர்வுகள், அன்றாடப் பழக்கங்கள்',
      ta: 'நல்ல பழக்கங்களைச் சொல்ல: கழிவுகளைப் பிரித்துப் போடுதல், மறுசுழற்சி செய்தல், நீரையும் ஆற்றலையும் சேமித்தல், விளக்கை அணைத்தல், பொதுப் போக்குவரத்தைப் பயன்படுத்துதல், இயற்கையைப் பாதுகாத்தல். பிரான்சில் பிளாஸ்டிக், காகிதத்துக்கு ஒரு தொட்டி, கண்ணாடிக்குத் தனிக் கொள்கலன், மற்றக் கழிவுகளுக்கு வேறு தொட்டி என்று பிரிக்கப்படுகிறது. நகராட்சியைப் பொறுத்து நிறங்கள் மாறலாம்; உங்கள் கட்டடத்தில் ஒட்டப்பட்ட அறிவிப்பைப் படியுங்கள்.'
    },
    {
      title: 'கடமையும் அறிவுரையும்',
      ta: 'சூழல் பற்றிப் பேசும்போது கடமை அல்லது அறிவுரை சொல்லும் அமைப்புகள் அடிக்கடி தேவைப்படுகின்றன: "Il faut", அதன் பின் அடிப்படை வினை (… செய்ய வேண்டும்); அதன் எதிர்மறை (négation) "Il ne faut pas" (… செய்யக் கூடாது); அறிவுரைக்கு "Il vaut mieux" (… செய்வது நல்லது). தேர்வின் எழுத்துப் பகுதியில் "சுற்றுச்சூழலுக்காக நீங்கள் என்ன செய்கிறீர்கள்?" போன்ற தலைப்புக்கு இந்த அமைப்புகளுடன் ஐந்தாறு வாக்கியங்கள் எழுதிப் பயிற்சி செய்யுங்கள்.'
    }
  ],
  rules: [
    { fr: 'la pollution · le réchauffement climatique · les déchets · l’énergie · la planète', ta: 'பெயர்ச்சொற்கள்' },
    { fr: 'trier · recycler · économiser · protéger · gaspiller · polluer', ta: 'வினைகள்' },
    { fr: 'Il faut + infinitif · Il ne faut pas + infinitif · On doit + infinitif', ta: 'கடமை' },
    { fr: 'Il vaut mieux + infinitif', ta: 'அறிவுரை' }
  ],
  formation: [
    { pattern: 'Il faut + verbe à l’infinitif + complément', ta: 'Il faut trier les déchets.' },
    { pattern: 'Pour + infinitif, je + verbe au présent', ta: 'Pour économiser l’énergie, j’éteins la lumière.' }
  ],
  examples: [
    { fr: 'La pollution de l’air est un grand problème dans les villes.', ta: 'நகரங்களில் காற்று மாசு ஒரு பெரிய பிரச்சினை.' },
    { fr: 'Chez nous, on trie les déchets.', ta: 'எங்கள் வீட்டில் கழிவுகளைப் பிரித்துப் போடுகிறோம்.' },
    { fr: 'Il ne faut pas gaspiller l’eau.', ta: 'தண்ணீரை வீணாக்கக் கூடாது.' },
    { fr: 'Pour économiser l’énergie, j’éteins la lumière.', ta: 'ஆற்றலைச் சேமிக்க விளக்கை அணைக்கிறேன்.' },
    { fr: 'Je prends les transports en commun pour aller au travail.', ta: 'வேலைக்குப் போகப் பொதுப் போக்குவரத்தைப் பயன்படுத்துகிறேன்.' },
    { fr: 'Le réchauffement climatique provoque des inondations.', ta: 'புவி வெப்பமயமாதல் வெள்ளங்களை ஏற்படுத்துகிறது.' },
    { fr: 'Les bouteilles en verre vont dans le conteneur à verre.', ta: 'கண்ணாடிப் போத்தல்கள் கண்ணாடிக் கொள்கலனுக்குப் போகின்றன.' },
    { fr: 'Il vaut mieux acheter des produits locaux.', ta: 'உள்ளூர்ப் பொருட்களை வாங்குவது நல்லது.' }
  ],
  comparison: {
    ta: 'நல்ல பழக்கம் ↔ கெட்ட பழக்கம்.',
    items: [
      { fr: 'économiser l’eau ↔ gaspiller l’eau', ta: 'சேமி ↔ வீணாக்கு' },
      { fr: 'protéger la nature ↔ polluer la nature', ta: 'பாதுகாப்பு ↔ மாசுபடுத்து' },
      { fr: 'trier les déchets ↔ tout jeter ensemble', ta: 'பிரி ↔ எல்லாவற்றையும் சேர்த்து எறி' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '___ pollution', options: ['le', 'la', 'les'], answer: 1, explanation: '-tion → பெண்பால் la.' },
      { type: 'choice', prompt: 'Il ne faut pas ___ l’eau. (வீணாக்கு)', options: ['économiser', 'gaspiller', 'trier'], answer: 1, explanation: 'வீணாக்கு → gaspiller.' },
      { type: 'choice', prompt: 'On ___ les déchets : plastique, verre, papier.', options: ['trie', 'pollue', 'gaspille'], answer: 0, explanation: 'பிரித்துப் போடு → trier.' },
      { type: 'choice', prompt: 'Il faut ___ la planète.', options: ['protéger', 'polluer', 'détruire'], answer: 0, explanation: 'பாதுகாப்பு → protéger.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Le réchauffement ___ est dangereux.', answer: 'climatique', explanation: 'புவி வெப்பமயமாதல் → le réchauffement climatique.' },
      { type: 'fill', prompt: 'J’éteins la lumière pour ___ l’énergie.', answer: 'économiser', explanation: 'சேமி → économiser.' },
      { type: 'fill', prompt: 'Il ___ prendre le vélo. (நல்லது)', answer: 'vaut mieux', explanation: 'அறிவுரை → il vaut mieux.' },
      { type: 'fill', prompt: 'Je prends les transports en ___ .', answer: 'commun', explanation: 'பொதுப் போக்குவரத்து → les transports en commun.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Le pollution est grave.', answer: 'La pollution est grave.', explanation: 'pollution பெண்பால்.' },
      { type: 'fix', prompt: 'Il faut économiser de l’eau beaucoup.', answer: 'Il faut économiser beaucoup d’eau.', accept: ["Il faut économiser beaucoup d'eau."], explanation: 'beaucoup de + பெயர்ச்சொல்.' },
      { type: 'translate', prompt: 'தண்ணீரை வீணாக்கக் கூடாது.', answer: 'Il ne faut pas gaspiller l’eau.', accept: ["Il ne faut pas gaspiller l'eau."], explanation: 'Il ne faut pas + அடிப்படை வினை.' },
      { type: 'translate', prompt: 'எங்கள் வீட்டில் கழிவுகளைப் பிரித்துப் போடுகிறோம்.', answer: 'Chez nous, on trie les déchets.', accept: ['Chez nous, nous trions les déchets.', 'À la maison, on trie les déchets.'], explanation: 'சரியான வடிவம்: trier les déchets.' }
    ]
  },
  summary: [
    'la pollution, le réchauffement climatique, les déchets, l’énergie.',
    'trier, recycler, économiser, protéger ↔ gaspiller, polluer.',
    'Il faut / Il ne faut pas / On doit / Il vaut mieux + infinitif.'
  ],
  conversationTips: [
    { fr: 'Où est la poubelle pour le verre ?', ta: 'கண்ணாடிக்கான குப்பைத்தொட்டி எங்கே?' },
    { fr: 'Pense à éteindre la lumière.', ta: 'விளக்கை அணைக்க மறக்காதே.' },
    { fr: 'Moi, je vais au travail à vélo.', ta: 'நான் மிதிவண்டியில் வேலைக்குப் போகிறேன்.' }
  ]
};

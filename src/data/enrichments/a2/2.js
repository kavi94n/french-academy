// Leçon A2-2 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'இலங்கை, இந்திய உணவகங்களில் பணியாளரை அழைத்து உடனே கேட்பது இயல்பு. பிரான்ஸில் உணவகத்துக்கு ஒரு நிலையான வரிசை உண்டு: வரவேற்பு, இருக்கை, மெனு, ஆர்டர், உணவு, கட்டணம். பில்லை நீங்கள் கேட்கும் வரை பணியாளர் கொண்டுவர மாட்டார்; இது மரியாதையின் அடையாளம், தாமதம் அல்ல.',
    mistakes: [
      { wrong: 'Je veux un poulet.', right: 'Je voudrais le poulet, s’il vous plaît. / Je vais prendre le poulet.', why: 'உணவகத்தில் je voudrais அல்லது je vais prendre.' },
      { wrong: 'La note, s’il vous plaît. (உணவகத்தில்)', right: 'L’addition, s’il vous plaît.', why: 'உணவகத்தில் பில் = l’addition ; la note = விடுதியில்.' },
      { wrong: 'Garçon !', right: 'S’il vous plaît ! / Excusez-moi !', why: 'பணியாளரை அழைக்க மரியாதையான வழி.' }
    ],
    tip: 'ஆர்டர் செய்யும் மூன்று வடிவங்களைக் கற்றுக்கொள்ளுங்கள்: Je voudrais…, Je vais prendre…, Pour moi, …'
  },
  objectives: [
    'உணவகத்தில் இருக்கை கேட்டல், ஆர்டர் செய்தல், பில் கேட்டல்.',
    'உணவு முறைகளைப் (entrée, plat, dessert) புரிந்துகொள்ளுதல்.',
    'உணவுக் கட்டுப்பாடுகளையும் விருப்பங்களையும் மரியாதையாகச் சொல்லுதல்.'
  ],
  details: [
    {
      title: 'உணவக வரிசை',
      ta: 'உணவகத்துக்குள் நுழைந்ததும் முதலில் வணக்கம் சொல்லி, எத்தனை பேர் என்று சொல்லுங்கள்; முன்பதிவு இருந்தால் உங்கள் பெயரைச் சொல்லுங்கள். எல்லா உணவுகளின் பட்டியல் la carte; குறிப்பிட்ட விலையில் பல உணவுகள் அடங்கிய தொகுப்பு le menu அல்லது la formule. பிரெஞ்சு உணவு பொதுவாக மூன்று பகுதிகள் கொண்டது: முதல் உணவு, முக்கிய உணவு, இனிப்பு (பிரெஞ்சுச் சொற்கள் விதிகள் பகுதியில்). மதிய உணவுக்கான தொகுப்புகள் பெரும்பாலும் விலை குறைவானவை.'
    },
    {
      title: 'ஆர்டர் செய்தல்',
      ta: 'பணியாளர் தேர்ந்தெடுத்துவிட்டீர்களா என்று கேட்பார். ஆர்டர் செய்ய மூன்று மரியாதையான வடிவங்கள் உள்ளன (விதிகள் பகுதியில்); "je veux" என்று சொல்வது கடுமையாகத் தோன்றும். இறைச்சி எப்படி வேக வேண்டும் என்று கேட்கப்படலாம்; நன்றாக வெந்தது வேண்டுமென்றால் bien cuit. குடிநீர் இலவசமாக வேண்டுமென்றால் ஒரு குடுவை தண்ணீர் கேளுங்கள். ஒரு உணவு என்ன என்று தெரியாவிட்டால் கேட்கத் தயங்காதீர்கள்.'
    },
    {
      title: 'கட்டுப்பாடுகளும் கட்டணமும்',
      ta: 'உணவுக் கட்டுப்பாடுகளை மரியாதையாக முன்கூட்டியே சொல்லுங்கள்: சைவம், பன்றி இறைச்சி இல்லை, காரம் வேண்டாம் போன்றவை. உணவு முடிந்ததும் பில்லை நீங்களே கேட்க வேண்டும்; பணியாளர் தானாகக் கொண்டுவர மாட்டார், அது மரியாதையின் அடையாளம். பிரான்ஸில் சேவைக் கட்டணம் விலையிலேயே அடங்கியுள்ளது; கூடுதல் அன்பளிப்பு கட்டாயமில்லை, சேவை பிடித்திருந்தால் மட்டும் விருப்பப்படி.'
    }
  ],
  rules: [
    { fr: 'Une table pour + nombre, s’il vous plaît. · J’ai réservé au nom de…', ta: 'இருக்கை' },
    { fr: 'Je voudrais… · Je vais prendre… · Pour moi, …', ta: 'ஆர்டர்' },
    { fr: 'l’entrée · le plat · le dessert · la carte · le menu / la formule', ta: 'உணவுப் பகுதிகள்' },
    { fr: 'L’addition, s’il vous plaît. · service compris · le pourboire', ta: 'கட்டணம்' }
  ],
  formation: [
    { pattern: 'Pour moi, + article + plat, s’il vous plaît.', ta: 'Pour moi, le poisson, s’il vous plaît.' },
    { pattern: 'Je vais prendre + article + plat + avec + accompagnement.', ta: 'Je vais prendre le poulet avec du riz.' }
  ],
  examples: [
    { fr: 'Bonsoir, une table pour quatre, s’il vous plaît.', ta: 'வணக்கம், நான்கு பேருக்கு ஒரு மேசை, தயவுசெய்து.' },
    { fr: 'Vous avez choisi ? — Oui, je vais prendre le menu du jour.', ta: 'தேர்ந்தெடுத்துவிட்டீர்களா? — ஆம், இன்றைய உணவுத் தொகுப்பு எடுக்கிறேன்.' },
    { fr: 'En entrée, une salade ; en plat, le poisson.', ta: 'முதல் உணவாக ஒரு சாலட்; முக்கிய உணவாக மீன்.' },
    { fr: 'Je suis végétarienne. Qu’est-ce que vous me conseillez ?', ta: 'நான் சைவம். எதைப் பரிந்துரைக்கிறீர்கள்?' },
    { fr: 'Une carafe d’eau, s’il vous plaît.', ta: 'ஒரு குடுவை குடிநீர், தயவுசெய்து.' },
    { fr: 'C’est délicieux, merci !', ta: 'மிகவும் சுவையாக இருக்கிறது, நன்றி!' },
    { fr: 'Excusez-moi, l’addition, s’il vous plaît.', ta: 'மன்னிக்கவும், பில் கொண்டு வாருங்கள்.' },
    { fr: 'On peut payer séparément ?', ta: 'தனித்தனியாகப் பணம் செலுத்தலாமா?' }
  ],
  comparison: {
    ta: 'ஒத்த சொற்கள், வேறு இடங்கள்.',
    items: [
      { fr: 'la carte', ta: 'மெனு (எல்லா உணவுகளின் பட்டியல்)' },
      { fr: 'le menu / la formule', ta: 'குறிப்பிட்ட விலையில் உணவுத் தொகுப்பு' },
      { fr: 'l’addition / la note', ta: 'உணவக பில் / விடுதி பில்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Pour demander la facture au restaurant :', options: ['L’addition, s’il vous plaît.', 'La carte, s’il vous plaît.', 'Le menu, s’il vous plaît.'], answer: 0, explanation: 'உணவக பில் = l’addition.' },
      { type: 'choice', prompt: 'Le plat principal s’appelle…', options: ['l’entrée', 'le plat', 'le dessert'], answer: 1, explanation: 'முக்கிய உணவு = le plat.' },
      { type: 'choice', prompt: 'Poliment : « Je ___ le poulet. »', options: ['veux', 'voudrais', 'donne'], answer: 1, explanation: 'மரியாதை → je voudrais.' },
      { type: 'choice', prompt: 'Pour avoir de l’eau gratuite :', options: ['une carafe d’eau', 'une bouteille de vin', 'un café'], answer: 0, explanation: 'இலவசக் குடிநீர் = une carafe d’eau.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Une table ___ deux, s’il vous plaît.', answer: 'pour', explanation: 'எத்தனை பேருக்கு = pour.' },
      { type: 'fill', prompt: 'J’ai réservé ___ nom de Kumar.', answer: 'au', explanation: 'பெயரில் = au nom de.' },
      { type: 'fill', prompt: 'Je vais ___ le menu du jour. (prendre)', answer: 'prendre', explanation: 'aller + அடிப்படை வினை.' },
      { type: 'fill', prompt: 'Vous avez ___ ? (choisir)', answer: 'choisi', explanation: 'சரியான வடிவம்: passé composé: choisi.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Garçon ! Je veux la note.', answer: 'S’il vous plaît ! L’addition, s’il vous plaît.', accept: ['Excusez-moi ! L’addition, s’il vous plaît.'], explanation: 'மரியாதையாக அழைத்தல்; உணவகத்தில் l’addition.' },
      { type: 'fix', prompt: 'Je ne mange pas du porc.', answer: 'Je ne mange pas de porc.', explanation: 'எதிர்மறையில் (négation) de.' },
      { type: 'translate', prompt: 'மூன்று பேருக்கு ஒரு மேசை, தயவுசெய்து.', answer: 'Une table pour trois, s’il vous plaît.', accept: ["Une table pour trois, s'il vous plaît."], explanation: 'une table pour + எண்.' },
      { type: 'translate', prompt: 'நான் சைவம் (ஆண்).', answer: 'Je suis végétarien.', explanation: 'ஆண் → végétarien.' }
    ]
  },
  summary: [
    'Une table pour… ; J’ai réservé au nom de…',
    'Je voudrais / Je vais prendre / Pour moi ; entrée, plat, dessert.',
    'L’addition, s’il vous plaît ; service compris.'
  ],
  conversationTips: [
    { fr: 'Qu’est-ce que vous nous conseillez ?', ta: 'எதைப் பரிந்துரைக்கிறீர்கள்?' },
    { fr: 'C’est possible sans viande ?', ta: 'இறைச்சி இல்லாமல் தர முடியுமா?' },
    { fr: 'On peut avoir la carte des desserts ?', ta: 'இனிப்புப் பட்டியலைத் தர முடியுமா?' }
  ]
};

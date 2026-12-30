// Scènes en images A1 : une action du quotidien en 10 phrases courtes, au présent, avec « je ».
// Chaque phrase a une image (emoji) : la page « Histoires » propose alors les modes Écouter / Lire /
// Répéter et un jeu « remettre dans l'ordre ». Textes originaux. BROUILLON : à faire relire par un
// enseignant de FLE tamoulophone. Lues par scripts/generate-audio.mjs (--level A1).
export default [
  {
    id: 'scene-matin',
    level: 'A1',
    scene: true,
    emoji: '⏰',
    title: { fr: 'Mon matin', ta: 'என் காலை நேரம்' },
    sentences: [
      { img: '⏰', fr: 'Le réveil sonne à six heures.', ta: 'அலாரம் ஆறு மணிக்கு அடிக்கிறது.' },
      { img: '🛏️', fr: 'Je me lève tout de suite.', ta: 'நான் உடனே எழுந்திருக்கிறேன்.' },
      { img: '🚿', fr: 'Je prends une douche chaude.', ta: 'நான் சூடான நீரில் குளிக்கிறேன்.' },
      { img: '🪥', fr: 'Je me brosse les dents.', ta: 'நான் பல் துலக்குகிறேன்.' },
      { img: '👕', fr: 'Je mets un pantalon et un pull.', ta: 'நான் ஒரு கால்சட்டையும் ஒரு கம்பளிச் சட்டையும் அணிகிறேன்.' },
      { img: '☕', fr: 'Je bois un café avec du lait.', ta: 'நான் பால் கலந்த காபி குடிக்கிறேன்.' },
      { img: '🍞', fr: 'Je mange du pain avec du beurre.', ta: 'நான் வெண்ணெய் தடவிய ரொட்டி சாப்பிடுகிறேன்.' },
      { img: '🎒', fr: 'Je prends mon sac et mes clés.', ta: 'நான் என் பையையும் சாவிகளையும் எடுத்துக்கொள்கிறேன்.' },
      { img: '🚪', fr: 'Je ferme la porte à clé.', ta: 'நான் கதவைச் சாவியால் பூட்டுகிறேன்.' },
      { img: '🚶', fr: 'Je pars au travail à sept heures.', ta: 'நான் ஏழு மணிக்கு வேலைக்குப் புறப்படுகிறேன்.' }
    ],
    note: 'காலைச் செயல்களுக்குப் பல வினைகள் «se» உடன் வருகின்றன: je me lève (எழுகிறேன்), je me brosse les dents (பல் துலக்குகிறேன்). «me» என்பது «என்னை» என்று பொருள்: செயல் தன்மீதே நடக்கிறது.',
    questions: [
      { fr: 'À quelle heure sonne le réveil ?', prompt: 'அலாரம் எத்தனை மணிக்கு அடிக்கிறது?', options: ['À six heures.', 'À sept heures.', 'À huit heures.', 'À cinq heures.'] },
      { fr: 'Qu’est-ce que je bois ?', prompt: 'நான் என்ன குடிக்கிறேன்?', options: ['Un café avec du lait.', 'Un thé.', 'Un jus d’orange.', 'De l’eau.'] },
      { fr: 'Qu’est-ce que je prends avant de partir ?', prompt: 'புறப்படும் முன் நான் என்ன எடுத்துக்கொள்கிறேன்?', options: ['Mon sac et mes clés.', 'Mon parapluie.', 'Mon vélo.', 'Mon téléphone et mon livre.'] }
    ]
  },
  {
    id: 'scene-the-au-lait',
    level: 'A1',
    scene: true,
    emoji: '🫖',
    title: { fr: 'Je prépare le thé', ta: 'நான் தேநீர் தயாரிக்கிறேன்' },
    sentences: [
      { img: '🚰', fr: 'Je remplis la casserole d’eau.', ta: 'நான் பாத்திரத்தில் தண்ணீர் நிரப்புகிறேன்.' },
      { img: '🔥', fr: 'Je mets la casserole sur le feu.', ta: 'நான் பாத்திரத்தை அடுப்பில் வைக்கிறேன்.' },
      { img: '🫖', fr: 'L’eau bout après cinq minutes.', ta: 'ஐந்து நிமிடங்களுக்குப் பிறகு தண்ணீர் கொதிக்கிறது.' },
      { img: '🍃', fr: 'J’ajoute deux cuillères de thé noir.', ta: 'நான் இரண்டு கரண்டி கருப்புத் தேயிலை சேர்க்கிறேன்.' },
      { img: '🫚', fr: 'J’ajoute un petit morceau de gingembre.', ta: 'நான் ஒரு சிறிய இஞ்சித் துண்டு சேர்க்கிறேன்.' },
      { img: '🥛', fr: 'Je verse le lait dans la casserole.', ta: 'நான் பாலைப் பாத்திரத்தில் ஊற்றுகிறேன்.' },
      { img: '🍬', fr: 'Je mets un peu de sucre.', ta: 'நான் கொஞ்சம் சர்க்கரை போடுகிறேன்.' },
      { img: '🥄', fr: 'Je mélange avec une cuillère.', ta: 'நான் ஒரு கரண்டியால் கலக்குகிறேன்.' },
      { img: '☕', fr: 'Je filtre le thé dans deux tasses.', ta: 'நான் தேநீரை இரண்டு கோப்பைகளில் வடிகட்டுகிறேன்.' },
      { img: '👫', fr: 'Je bois le thé avec mon mari.', ta: 'நான் என் கணவருடன் தேநீர் குடிக்கிறேன்.' }
    ],
    note: '«du, de la, de l’» (கொஞ்சம், ஓரளவு) அளவு சொல்லாத பொருட்களுக்கு: du sucre, du lait. ஆனால் அளவைச் சொன்னால் «de» மட்டும்: un peu de sucre, deux cuillères de thé.',
    questions: [
      { fr: 'Quand est-ce que l’eau bout ?', prompt: 'தண்ணீர் எப்போது கொதிக்கிறது?', options: ['Après cinq minutes.', 'Après une heure.', 'Après deux minutes.', 'Après dix minutes.'] },
      { fr: 'Qu’est-ce que j’ajoute avec le thé noir ?', prompt: 'கருப்புத் தேயிலையுடன் நான் என்ன சேர்க்கிறேன்?', options: ['Du gingembre.', 'Du citron.', 'Du miel.', 'Du sel.'] },
      { fr: 'Avec qui est-ce que je bois le thé ?', prompt: 'நான் யாருடன் தேநீர் குடிக்கிறேன்?', options: ['Avec mon mari.', 'Avec ma sœur.', 'Avec mes enfants.', 'Seule.'] }
    ]
  },
  {
    id: 'scene-lessive',
    level: 'A1',
    scene: true,
    emoji: '🧺',
    title: { fr: 'Je fais la lessive', ta: 'நான் துணி துவைக்கிறேன்' },
    sentences: [
      { img: '🧺', fr: 'Je prends le panier de linge sale.', ta: 'நான் அழுக்குத் துணிக் கூடையை எடுக்கிறேன்.' },
      { img: '🎨', fr: 'Je sépare le blanc et les couleurs.', ta: 'நான் வெள்ளைத் துணிகளையும் வண்ணத் துணிகளையும் பிரிக்கிறேன்.' },
      { img: '👖', fr: 'Je mets les vêtements dans la machine.', ta: 'நான் உடைகளை இயந்திரத்தில் போடுகிறேன்.' },
      { img: '🧴', fr: 'J’ajoute la lessive et l’adoucissant.', ta: 'நான் சலவைத் தூளையும் மென்மையாக்கியையும் சேர்க்கிறேன்.' },
      { img: '🔘', fr: 'Je choisis le programme à quarante degrés.', ta: 'நான் நாற்பது பாகைத் திட்டத்தைத் தேர்ந்தெடுக்கிறேன்.' },
      { img: '⏳', fr: 'La machine tourne pendant une heure.', ta: 'இயந்திரம் ஒரு மணி நேரம் சுற்றுகிறது.' },
      { img: '👚', fr: 'Je sors le linge mouillé.', ta: 'நான் ஈரத் துணிகளை வெளியே எடுக்கிறேன்.' },
      { img: '🪢', fr: 'J’étends le linge sur le séchoir.', ta: 'நான் துணிகளை உலர்த்தும் கம்பியில் விரிக்கிறேன்.' },
      { img: '☀️', fr: 'Le soir, le linge est sec.', ta: 'மாலையில் துணிகள் காய்ந்துவிட்டன.' },
      { img: '🗄️', fr: 'Je plie les vêtements et je les range.', ta: 'நான் உடைகளை மடித்து ஒழுங்காக வைக்கிறேன்.' }
    ],
    note: '«les» (அவற்றை) என்பது ஏற்கனவே சொன்ன பொருளுக்குப் பதிலாக வருகிறது, வினைக்கு முன்: je range les vêtements → je les range. தமிழில் «அவற்றை» வினைக்கு முன் வருவது போலவே.',
    questions: [
      { fr: 'Qu’est-ce que je sépare ?', prompt: 'நான் எதைப் பிரிக்கிறேன்?', options: ['Le blanc et les couleurs.', 'Les chaussures et les sacs.', 'Les draps et les serviettes.', 'Le linge propre et le linge sale.'] },
      { fr: 'Combien de temps tourne la machine ?', prompt: 'இயந்திரம் எவ்வளவு நேரம் சுற்றுகிறது?', options: ['Une heure.', 'Dix minutes.', 'Trois heures.', 'Toute la nuit.'] },
      { fr: 'Quand le linge est-il sec ?', prompt: 'துணிகள் எப்போது காய்கின்றன?', options: ['Le soir.', 'Le matin.', 'À midi.', 'Le lendemain.'] }
    ]
  },
  {
    id: 'scene-pharmacie',
    level: 'A1',
    scene: true,
    emoji: '💊',
    title: { fr: 'À la pharmacie', ta: 'மருந்தகத்தில்' },
    sentences: [
      { img: '🤒', fr: 'Ce matin, j’ai mal à la gorge.', ta: 'இன்று காலை எனக்குத் தொண்டை வலிக்கிறது.' },
      { img: '🚶', fr: 'Je vais à la pharmacie de ma rue.', ta: 'நான் என் தெருவில் உள்ள மருந்தகத்துக்குப் போகிறேன்.' },
      { img: '🟢', fr: 'Je vois la croix verte sur la porte.', ta: 'கதவின் மேல் பச்சைச் சிலுவையைப் பார்க்கிறேன்.' },
      { img: '🧍', fr: 'J’attends mon tour devant le comptoir.', ta: 'நான் கவுண்டர் முன் என் முறைக்காகக் காத்திருக்கிறேன்.' },
      { img: '👋', fr: 'Je dis bonjour à la pharmacienne.', ta: 'நான் மருந்தாளுநருக்கு வணக்கம் சொல்கிறேன்.' },
      { img: '🗣️', fr: 'J’explique que j’ai mal à la gorge.', ta: 'எனக்குத் தொண்டை வலிக்கிறது என்று விளக்குகிறேன்.' },
      { img: '💊', fr: 'Elle me donne des pastilles au miel.', ta: 'அவர் எனக்குத் தேன் கலந்த மாத்திரைகளைத் தருகிறார்.' },
      { img: '📋', fr: 'Je dois prendre une pastille toutes les trois heures.', ta: 'மூன்று மணி நேரத்துக்கு ஒருமுறை ஒரு மாத்திரை எடுக்க வேண்டும்.' },
      { img: '💳', fr: 'Je paie six euros par carte.', ta: 'நான் அட்டையால் ஆறு யூரோ செலுத்துகிறேன்.' },
      { img: '🙏', fr: 'Je dis merci et je rentre à la maison.', ta: 'நான் நன்றி சொல்லிவிட்டு வீட்டுக்குத் திரும்புகிறேன்.' }
    ],
    note: '«avoir mal à» = வலிக்கிறது: j’ai mal à la gorge (தொண்டை), j’ai mal au ventre (வயிறு: à + le = au), j’ai mal aux dents (பற்கள்: à + les = aux). பிரெஞ்சில் «être» அல்ல, «avoir» பயன்படுத்துகிறோம்.',
    questions: [
      { fr: 'Où est-ce que j’ai mal ?', prompt: 'எனக்கு எங்கே வலிக்கிறது?', options: ['À la gorge.', 'À la tête.', 'Au ventre.', 'Au dos.'] },
      { fr: 'Qu’est-ce que la pharmacienne me donne ?', prompt: 'மருந்தாளுநர் எனக்கு என்ன தருகிறார்?', options: ['Des pastilles au miel.', 'Un sirop.', 'Une ordonnance.', 'Des vitamines.'] },
      { fr: 'Combien est-ce que je paie ?', prompt: 'நான் எவ்வளவு செலுத்துகிறேன்?', options: ['Six euros.', 'Trois euros.', 'Dix euros.', 'Seize euros.'] }
    ]
  },
  {
    id: 'scene-supermarche',
    level: 'A1',
    scene: true,
    emoji: '🛒',
    title: { fr: 'Au supermarché', ta: 'பல்பொருள் அங்காடியில்' },
    sentences: [
      { img: '📝', fr: 'J’écris la liste des courses.', ta: 'நான் வாங்க வேண்டிய பொருட்களின் பட்டியலை எழுதுகிறேன்.' },
      { img: '🛒', fr: 'Au supermarché, je prends un chariot.', ta: 'அங்காடியில் நான் ஒரு தள்ளுவண்டியை எடுக்கிறேன்.' },
      { img: '🍚', fr: 'Je cherche un sac de riz.', ta: 'நான் ஒரு அரிசிப் பையைத் தேடுகிறேன்.' },
      { img: '🧅', fr: 'Je prends des oignons et des pommes de terre.', ta: 'நான் வெங்காயமும் உருளைக்கிழங்கும் எடுக்கிறேன்.' },
      { img: '🥚', fr: 'Je choisis une boîte de douze œufs.', ta: 'நான் பன்னிரண்டு முட்டைகள் கொண்ட ஒரு பெட்டியைத் தேர்ந்தெடுக்கிறேன்.' },
      { img: '🧈', fr: 'J’oublie le beurre, alors je retourne au rayon.', ta: 'நான் வெண்ணெயை மறந்துவிட்டேன், அதனால் அந்தப் பகுதிக்குத் திரும்பிப் போகிறேன்.' },
      { img: '🧾', fr: 'Je fais la queue à la caisse.', ta: 'நான் பணம் செலுத்தும் இடத்தில் வரிசையில் நிற்கிறேன்.' },
      { img: '🛍️', fr: 'Je mets les courses dans mes sacs.', ta: 'நான் பொருட்களை என் பைகளில் போடுகிறேன்.' },
      { img: '💶', fr: 'Je paie trente-deux euros.', ta: 'நான் முப்பத்திரண்டு யூரோ செலுத்துகிறேன்.' },
      { img: '🏠', fr: 'Je rentre à la maison en bus.', ta: 'நான் பேருந்தில் வீட்டுக்குத் திரும்புகிறேன்.' }
    ],
    note: 'அளவைச் சொல்லும் சொற்களுக்குப் பின் «de» மட்டும் வருகிறது: un sac de riz, une boîte de douze œufs, un kilo de tomates. «de» க்குப் பின் le, la, les வராது.',
    questions: [
      { fr: 'Qu’est-ce que j’écris avant de partir ?', prompt: 'புறப்படும் முன் நான் என்ன எழுதுகிறேன்?', options: ['La liste des courses.', 'Une lettre.', 'Un message à ma sœur.', 'Mon adresse.'] },
      { fr: 'Qu’est-ce que j’oublie ?', prompt: 'நான் எதை மறக்கிறேன்?', options: ['Le beurre.', 'Le riz.', 'Les œufs.', 'Les oignons.'] },
      { fr: 'Comment est-ce que je rentre à la maison ?', prompt: 'நான் எப்படி வீட்டுக்குத் திரும்புகிறேன்?', options: ['En bus.', 'À pied.', 'En voiture.', 'En taxi.'] }
    ]
  }
];

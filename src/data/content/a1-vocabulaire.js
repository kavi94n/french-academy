// A1 – Vocabulaire (programme topics not covered by the original lessons).

export default [
  {
    id: 43,
    cover: '🌍',
    title: 'நாட்டினமும் நாடுகளும்',
    french: 'Nationalités et pays',
    description: 'நாடுகள், மக்கள் மற்றும் மொழிகள்.',
    explanation: [
      'நாட்டினம் ஒரு பெயரடை (adjectif) — பாலுக்கு ஏற்ப மாறும்: indien → indienne, français → française, anglais → anglaise. மொழியின் பெயர் ஆண்பால் ஒருமை: le français, le tamoul.',
      'நாடுகளுக்குக் கட்டுரை உண்டு: la France, l’Inde, le Sri Lanka, les États-Unis. "-e" இல் முடியும் நாடுகள் பெரும்பாலும் பெண்பால் (le Mexique விதிவிலக்கு).',
      'எங்கே என்று சொல்ல: en + பெண்பால் (en France), au + ஆண்பால் (au Canada), aux + பன்மை (aux États-Unis). எங்கிருந்து: de France, d’Inde, du Canada.'
    ],
    vocabulary: [
      { emoji: '🇮🇳', fr: 'l’Inde — indien / indienne', ta: 'இந்தியா — இந்தியர்' },
      { emoji: '🇱🇰', fr: 'le Sri Lanka — sri-lankais(e)', ta: 'இலங்கை — இலங்கையர்' },
      { emoji: '🇫🇷', fr: 'la France — français(e)', ta: 'பிரான்ஸ் — பிரெஞ்சுக்காரர்' },
      { emoji: '🇬🇧', fr: 'l’Angleterre — anglais(e)', ta: 'இங்கிலாந்து — ஆங்கிலேயர்' },
      { emoji: '🇨🇦', fr: 'le Canada — canadien(ne)', ta: 'கனடா — கனடியர்' },
      { emoji: '🇸🇬', fr: 'Singapour — singapourien(ne)', ta: 'சிங்கப்பூர் — சிங்கப்பூரர்' },
      { emoji: '🗣️', fr: 'Je parle tamoul et anglais.', ta: 'நான் தமிழும் ஆங்கிலமும் பேசுகிறேன்.' }
    ],
    quiz: [
      { question: 'Priya est ___ . (இந்தியப் பெண்)', options: ['indien', 'indienne', 'Inde', 'indiens'], answer: 1 },
      { question: 'J’habite ___ Canada.', options: ['en', 'au', 'à', 'aux'], answer: 1 },
      { question: 'Il vient ___ Inde.', options: ['de', 'd’', 'du', 'en'], answer: 1 }
    ]
  },
  {
    id: 44,
    cover: '📅',
    title: 'தேதிகள், நாட்கள், மாதங்கள்',
    french: 'Dates, jours et mois',
    description: 'lundi, janvier, le 15 août...',
    explanation: [
      'பிரெஞ்சில் நாட்களும் மாதங்களும் சிறிய எழுத்தில் எழுதப்படும்: lundi, janvier.',
      'தேதி: le + எண் + மாதம்: "le 26 janvier". முதல் நாள் மட்டும் "le premier": "le 1er mai". ஆண்டு: "en 2026".',
      '"le lundi" = ஒவ்வொரு திங்களும் (பழக்கம்); "lundi" = இந்தத் திங்கள் (ஒருமுறை). கேட்க: "Quelle est la date aujourd’hui ?" / "On est quel jour ?"'
    ],
    visuals: [
      {
        type: 'cards',
        title: 'வாரத்தின் நாட்கள்',
        items: [
          { emoji: '1️⃣', fr: 'lundi', ta: 'திங்கள்' },
          { emoji: '2️⃣', fr: 'mardi', ta: 'செவ்வாய்' },
          { emoji: '3️⃣', fr: 'mercredi', ta: 'புதன்' },
          { emoji: '4️⃣', fr: 'jeudi', ta: 'வியாழன்' },
          { emoji: '5️⃣', fr: 'vendredi', ta: 'வெள்ளி' },
          { emoji: '6️⃣', fr: 'samedi', ta: 'சனி' },
          { emoji: '7️⃣', fr: 'dimanche', ta: 'ஞாயிறு' }
        ]
      }
    ],
    vocabulary: [
      { emoji: '❄️', fr: 'janvier, février, mars', ta: 'ஜனவரி, பிப்ரவரி, மார்ச்' },
      { emoji: '🌸', fr: 'avril, mai, juin', ta: 'ஏப்ரல், மே, ஜூன்' },
      { emoji: '☀️', fr: 'juillet, août, septembre', ta: 'ஜூலை, ஆகஸ்ட், செப்டம்பர்' },
      { emoji: '🍂', fr: 'octobre, novembre, décembre', ta: 'அக்டோபர், நவம்பர், டிசம்பர்' },
      { emoji: '🎂', fr: 'Mon anniversaire, c’est le 3 mars.', ta: 'என் பிறந்தநாள் மார்ச் 3.' },
      { emoji: '📆', fr: 'aujourd’hui / demain / hier', ta: 'இன்று / நாளை / நேற்று' }
    ],
    quiz: [
      { fr: '« jeudi », c’est quel jour ?', question: '"jeudi" எந்த நாள்?', options: ['செவ்வாய்', 'வியாழன்', 'வெள்ளி', 'சனி'], answer: 1 },
      { fr: 'Le 1er janvier en français —', question: 'ஜனவரி 1 —', options: ['le un janvier', 'le premier janvier', 'premier le janvier'], answer: 1 },
      { question: '"Le samedi, je joue au tennis" —', options: ['இந்தச் சனிக்கிழமை மட்டும்', 'ஒவ்வொரு சனிக்கிழமையும்', 'கடந்த சனிக்கிழமை'], answer: 1 }
    ]
  },
  {
    id: 45,
    cover: '🧍',
    title: 'மனித உடல்',
    french: 'Corps humain',
    description: 'உடல் உறுப்புகளின் பெயர்கள்.',
    explanation: [
      'உடல் உறுப்புகள் கட்டுரையுடன்: la tête, le bras, les jambes. "Je me lave les mains" — பிரெஞ்சில் உடலுக்கு "mes" அல்ல, "les" பயன்படும்.',
      'வலி: "J’ai mal à la tête / au dos / aux pieds".',
      'ஒழுங்கற்ற பன்மை: un œil → des yeux (கண்கள்). விவரிக்க: "Elle a les yeux noirs et les cheveux longs."'
    ],
    vocabulary: [
      { emoji: '🙂', fr: 'la tête / le visage', ta: 'தலை / முகம்' },
      { emoji: '👀', fr: 'un œil / les yeux', ta: 'கண் / கண்கள்' },
      { emoji: '👃', fr: 'le nez', ta: 'மூக்கு' },
      { emoji: '👄', fr: 'la bouche', ta: 'வாய்' },
      { emoji: '👂', fr: 'l’oreille', ta: 'காது' },
      { emoji: '💪', fr: 'le bras', ta: 'கை (புஜம்)' },
      { emoji: '✋', fr: 'la main', ta: 'கை (உள்ளங்கை)' },
      { emoji: '🦵', fr: 'la jambe', ta: 'கால்' },
      { emoji: '🦶', fr: 'le pied', ta: 'பாதம்' },
      { emoji: '💇', fr: 'les cheveux', ta: 'முடி' }
    ],
    quiz: [
      { question: '"le nez" —', options: ['வாய்', 'மூக்கு', 'காது', 'கண்'], answer: 1 },
      { fr: 'Le pluriel de « un œil » —', question: '"un œil" இன் பன்மை —', options: ['des œils', 'des yeux', 'des œuils'], answer: 1 },
      { question: 'Je me lave ___ mains.', options: ['mes', 'les', 'des', 'ma'], answer: 1 }
    ]
  },
  {
    id: 46,
    cover: '👕',
    title: 'உடைகள்',
    french: 'Vêtements',
    description: 'உடைகள், காலணிகள் மற்றும் அணிகலன்கள்.',
    explanation: [
      'அணிவதைச் சொல்ல: "porter" — "Je porte une chemise blanche." உடை அணிதல்: "mettre" — "Je mets mon manteau."',
      'நிறம் பெயர்ச்சொல்லுக்குப் பின்னால், பாலுக்கு ஏற்ப: un pull vert, une jupe verte.',
      'கடையில்: "Quelle taille ?" (என்ன அளவு?), "Je fais du 40" (என் அளவு 40), "Je peux l’essayer ?"'
    ],
    vocabulary: [
      { emoji: '👕', fr: 'un tee-shirt', ta: 'டீ-ஷர்ட்' },
      { emoji: '🧥', fr: 'un manteau / une veste', ta: 'மேலங்கி / ஜாக்கெட்' },
      { emoji: '👖', fr: 'un jean', ta: 'ஜீன்ஸ்' },
      { emoji: '👗', fr: 'une robe', ta: 'பெண்கள் உடை' },
      { emoji: '🥻', fr: 'un sari', ta: 'புடவை' },
      { emoji: '🧣', fr: 'une écharpe', ta: 'கழுத்துத் துணி' },
      { emoji: '🧢', fr: 'une casquette', ta: 'தொப்பி' },
      { emoji: '👟', fr: 'des baskets', ta: 'ஸ்னீக்கர்ஸ்' },
      { emoji: '🧦', fr: 'des chaussettes', ta: 'காலுறைகள்' }
    ],
    quiz: [
      { question: '"une écharpe" —', options: ['தொப்பி', 'கழுத்துத் துணி', 'கையுறை', 'பெல்ட்'], answer: 1 },
      { question: 'Il ___ une veste noire. (அணிந்திருக்கிறான்)', options: ['porte', 'prend', 'fait', 'va'], answer: 0 },
      { question: 'une jupe ___ (vert)', options: ['vert', 'verte', 'verts'], answer: 1 }
    ]
  },
  {
    id: 47,
    cover: '🛋️',
    title: 'வீடும் தளவாடங்களும்',
    french: 'Maison et meubles',
    description: 'அறைகள் மற்றும் வீட்டுப் பொருட்கள்.',
    explanation: [
      'வீட்டின் வகைகள்: une maison (தனி வீடு), un appartement (அடுக்குமாடி வீடு), un studio (ஒரு அறை வீடு).',
      'அறைகள்: la cuisine, le salon, la chambre, la salle de bains, les toilettes. "au premier étage" (முதல் மாடியில்), "au rez-de-chaussée" (தரைத்தளத்தில்).',
      'விவரிக்க "il y a": "Dans le salon, il y a un canapé et une télé."'
    ],
    vocabulary: [
      { emoji: '🛏️', fr: 'un lit', ta: 'கட்டில்' },
      { emoji: '🛋️', fr: 'un canapé', ta: 'சோபா' },
      { emoji: '🪑', fr: 'une chaise', ta: 'நாற்காலி' },
      { emoji: '🍽️', fr: 'une table', ta: 'மேசை' },
      { emoji: '🗄️', fr: 'une armoire', ta: 'அலமாரி' },
      { emoji: '🧊', fr: 'un frigo', ta: 'குளிர்சாதனப் பெட்டி' },
      { emoji: '💡', fr: 'une lampe', ta: 'விளக்கு' },
      { emoji: '🪟', fr: 'une fenêtre', ta: 'ஜன்னல்' },
      { emoji: '🏢', fr: 'un appartement', ta: 'அடுக்குமாடி வீடு' }
    ],
    quiz: [
      { question: '"un canapé" —', options: ['கட்டில்', 'சோபா', 'அலமாரி', 'மேசை'], answer: 1 },
      { fr: 'Le niveau de la rue dans un immeuble —', question: 'தரைத்தளம் —', options: ['le premier étage', 'le rez-de-chaussée', 'le toit'], answer: 1 },
      { question: 'Dans ma chambre, ___ un lit.', options: ['il y a', 'c’est', 'il est'], answer: 0 }
    ]
  },
  {
    id: 48,
    cover: '🎒',
    title: 'பள்ளியும் படிப்பும்',
    french: 'École et études',
    description: 'வகுப்பறைப் பொருட்கள், பாடங்கள், கல்வி.',
    explanation: [
      'கல்வி நிலைகள்: l’école (தொடக்கப் பள்ளி), le collège (நடுநிலை), le lycée (உயர்நிலை), l’université / la fac (பல்கலைக்கழகம்).',
      'பாடங்கள்: les maths, le français, l’histoire, les sciences, l’anglais. "J’étudie l’informatique" (நான் கணினியியல் படிக்கிறேன்).',
      'வகுப்பறைச் சொற்றொடர்கள்: "Je ne comprends pas." "Vous pouvez répéter ?" "Comment on dit ... en français ?"'
    ],
    vocabulary: [
      { emoji: '📓', fr: 'un cahier', ta: 'நோட்டுப் புத்தகம்' },
      { emoji: '🖊️', fr: 'un stylo', ta: 'பேனா' },
      { emoji: '📏', fr: 'une règle', ta: 'அளவுகோல்' },
      { emoji: '🧑‍🏫', fr: 'le professeur', ta: 'ஆசிரியர்' },
      { emoji: '🧑‍🎓', fr: 'l’étudiant(e)', ta: 'மாணவர்' },
      { emoji: '📝', fr: 'un examen', ta: 'தேர்வு' },
      { emoji: '🏛️', fr: 'l’université', ta: 'பல்கலைக்கழகம்' },
      { emoji: '❓', fr: 'Comment on dit « பேனா » en français ?', ta: '"பேனா" என்பதைப் பிரெஞ்சில் எப்படிச் சொல்வது?' }
    ],
    quiz: [
      { question: '"un cahier" —', options: ['பேனா', 'நோட்டுப் புத்தகம்', 'பை', 'மேசை'], answer: 1 },
      { fr: 'L’école secondaire (15–18 ans) en France —', question: 'பிரான்ஸில் உயர்நிலைப் பள்ளி —', options: ['le collège', 'le lycée', 'l’école'], answer: 1 },
      { question: '"Vous pouvez répéter ?" —', options: ['மீண்டும் சொல்ல முடியுமா?', 'நீங்கள் எழுத முடியுமா?', 'நீங்கள் வருவீர்களா?'], answer: 0 }
    ]
  },
  {
    id: 49,
    cover: '👩‍⚕️',
    title: 'தொழில்கள்',
    french: 'Professions',
    description: 'வேலைகள் மற்றும் தொழில்களின் பெயர்கள்.',
    explanation: [
      'தொழிலைச் சொல்ல கட்டுரை இல்லாமல்: "Je suis ingénieur." "Elle est infirmière." ஆனால் "C’est un ingénieur."',
      'பெண்பால் வடிவங்கள்: infirmier → infirmière, vendeur → vendeuse, acteur → actrice. சில மாறாது: médecin, professeur(e).',
      'கேட்க: "Qu’est-ce que vous faites dans la vie ?" / "Quel est votre métier ?" (நீங்கள் என்ன வேலை செய்கிறீர்கள்?)'
    ],
    vocabulary: [
      { emoji: '👨‍⚕️', fr: 'médecin', ta: 'மருத்துவர்' },
      { emoji: '👩‍⚕️', fr: 'infirmier / infirmière', ta: 'செவிலியர்' },
      { emoji: '👷', fr: 'ingénieur(e)', ta: 'பொறியாளர்' },
      { emoji: '🧑‍🏫', fr: 'professeur(e)', ta: 'ஆசிரியர்' },
      { emoji: '🧑‍🍳', fr: 'cuisinier / cuisinière', ta: 'சமையல்காரர்' },
      { emoji: '👮', fr: 'policier / policière', ta: 'காவலர்' },
      { emoji: '🧑‍💻', fr: 'informaticien(ne)', ta: 'கணினி நிபுணர்' },
      { emoji: '🧑‍🌾', fr: 'agriculteur / agricultrice', ta: 'விவசாயி' }
    ],
    quiz: [
      { fr: 'La forme correcte —', question: 'சரியானது —', options: ['Je suis un médecin.', 'Je suis médecin.', 'Je médecin.'], answer: 1 },
      { fr: 'Le féminin de « vendeur » —', question: '"vendeur" இன் பெண்பால் —', options: ['vendeure', 'vendeuse', 'vendrice'], answer: 1 },
      { question: '"Quel est votre métier ?" —', options: ['உங்கள் பெயர் என்ன?', 'நீங்கள் என்ன வேலை செய்கிறீர்கள்?', 'நீங்கள் எங்கே வசிக்கிறீர்கள்?'], answer: 1 }
    ]
  },
  {
    id: 50,
    cover: '🚌',
    title: 'போக்குவரத்து',
    french: 'Transports',
    description: 'வாகனங்கள் மற்றும் பயணச் சொற்கள்.',
    explanation: [
      '"en" + உள்ளே அமரும் வாகனம்: en bus, en train, en voiture, en métro, en avion, en taxi.',
      '"à" + மேலே அமரும் அல்லது நடந்து: à vélo, à moto, à pied, à cheval.',
      'பயனுள்ள வினைகள்: prendre le bus (பேருந்தில் ஏறுதல்), monter / descendre (ஏறுதல் / இறங்குதல்), attendre (காத்திருத்தல்).'
    ],
    vocabulary: [
      { emoji: '🚌', fr: 'le bus', ta: 'பேருந்து' },
      { emoji: '🚇', fr: 'le métro', ta: 'மெட்ரோ' },
      { emoji: '🚆', fr: 'le train', ta: 'ரயில்' },
      { emoji: '🚕', fr: 'le taxi', ta: 'டாக்ஸி' },
      { emoji: '✈️', fr: 'l’avion', ta: 'விமானம்' },
      { emoji: '🚲', fr: 'le vélo', ta: 'சைக்கிள்' },
      { emoji: '🛵', fr: 'le scooter', ta: 'ஸ்கூட்டர்' },
      { emoji: '🎫', fr: 'un ticket / un billet', ta: 'டிக்கெட்' }
    ],
    quiz: [
      { question: 'Je vais au bureau ___ métro.', options: ['en', 'à', 'au', 'par'], answer: 0 },
      { question: 'Il va à l’école ___ vélo.', options: ['en', 'à', 'au'], answer: 1 },
      { question: '"descendre du bus" —', options: ['பேருந்தில் ஏறுதல்', 'பேருந்திலிருந்து இறங்குதல்', 'பேருந்துக்காகக் காத்திருத்தல்'], answer: 1 }
    ]
  },
  {
    id: 51,
    cover: '🏙️',
    title: 'நகரமும் பொது இடங்களும்',
    french: 'Ville et lieux publics',
    description: 'நகரத்தில் உள்ள கட்டடங்கள் மற்றும் இடங்கள்.',
    explanation: [
      'நகரத்தில் உள்ளவை: la mairie (நகராட்சி அலுவலகம்), la poste, la banque, l’hôpital, la gare, le musée, la bibliothèque.',
      'எங்கே போகிறீர்கள் என்று சொல்ல: "Je vais à la banque", "au musée", "à l’hôpital".',
      'கேட்க: "Excusez-moi, il y a une pharmacie près d’ici ?" (மன்னிக்கவும், இங்கே அருகில் மருந்தகம் இருக்கிறதா?)'
    ],
    vocabulary: [
      { emoji: '🏛️', fr: 'la mairie', ta: 'நகராட்சி அலுவலகம்' },
      { emoji: '📮', fr: 'la poste', ta: 'அஞ்சலகம்' },
      { emoji: '🏦', fr: 'la banque', ta: 'வங்கி' },
      { emoji: '🏥', fr: 'l’hôpital', ta: 'மருத்துவமனை' },
      { emoji: '💊', fr: 'la pharmacie', ta: 'மருந்தகம்' },
      { emoji: '📚', fr: 'la bibliothèque', ta: 'நூலகம்' },
      { emoji: '🖼️', fr: 'le musée', ta: 'அருங்காட்சியகம்' },
      { emoji: '🌳', fr: 'le parc', ta: 'பூங்கா' },
      { emoji: '⛪', fr: 'l’église / le temple', ta: 'தேவாலயம் / கோயில்' }
    ],
    quiz: [
      { question: '"la bibliothèque" —', options: ['புத்தகக் கடை', 'நூலகம்', 'பள்ளி'], answer: 1 },
      { question: 'Je vais ___ musée.', options: ['à la', 'au', 'à l’'], answer: 1 },
      { fr: 'Où allez-vous pour acheter des médicaments ?', question: 'மருந்து வாங்க எங்கே போவீர்கள்?', options: ['à la poste', 'à la pharmacie', 'à la mairie'], answer: 1 }
    ]
  },
  {
    id: 52,
    cover: '🎨',
    title: 'பொழுதுபோக்குகள்',
    french: 'Loisirs',
    description: 'விருப்பமான செயல்கள் மற்றும் விளையாட்டுகள்.',
    explanation: [
      'விளையாட்டு/விளையாட்டுப் போட்டி: jouer au + விளையாட்டு (jouer au foot, au cricket, aux cartes).',
      'இசைக்கருவி: jouer du / de la + கருவி (jouer de la guitare, du piano). மற்றவை: faire du / de la (faire du yoga, de la natation).',
      'விருப்பம்: "J’aime lire", "J’adore danser", "Je préfère le cinéma". "Qu’est-ce que tu fais le week-end ?"'
    ],
    vocabulary: [
      { emoji: '🏏', fr: 'jouer au cricket', ta: 'கிரிக்கெட் விளையாடுதல்' },
      { emoji: '♟️', fr: 'jouer aux échecs', ta: 'சதுரங்கம் விளையாடுதல்' },
      { emoji: '🎸', fr: 'jouer de la guitare', ta: 'கிட்டார் வாசித்தல்' },
      { emoji: '🧘', fr: 'faire du yoga', ta: 'யோகா செய்தல்' },
      { emoji: '📖', fr: 'lire', ta: 'படித்தல்' },
      { emoji: '💃', fr: 'danser', ta: 'நடனமாடுதல்' },
      { emoji: '🎬', fr: 'aller au cinéma', ta: 'சினிமாவுக்குப் போதல்' },
      { emoji: '📸', fr: 'la photographie', ta: 'புகைப்படக் கலை' }
    ],
    quiz: [
      { question: 'Je joue ___ piano.', options: ['au', 'du', 'de la'], answer: 1 },
      { question: 'Ils jouent ___ foot.', options: ['au', 'du', 'de'], answer: 0 },
      { question: 'Elle fait ___ natation.', options: ['du', 'de la', 'au'], answer: 1 }
    ]
  },
  {
    id: 53,
    cover: '🌦️',
    title: 'வானிலை',
    french: 'Météo',
    description: 'Quel temps fait-il ? — வானிலையைப் பற்றிப் பேசுதல்.',
    explanation: [
      'கேட்க: "Quel temps fait-il ?" (வானிலை எப்படி இருக்கிறது?). பதில் பெரும்பாலும் "Il fait ...": "Il fait beau / chaud / froid".',
      'சில வினைகள் "il" உடன் மட்டும்: "Il pleut" (மழை பெய்கிறது), "Il neige" (பனி பெய்கிறது). மற்றவை "il y a": "Il y a du vent / des nuages / du soleil".',
      'பருவங்கள்: le printemps (au printemps), l’été, l’automne, l’hiver (en été, en automne, en hiver).'
    ],
    vocabulary: [
      { emoji: '☀️', fr: 'Il fait beau.', ta: 'வானிலை நன்றாக இருக்கிறது.' },
      { emoji: '🥵', fr: 'Il fait chaud.', ta: 'வெப்பமாக இருக்கிறது.' },
      { emoji: '🥶', fr: 'Il fait froid.', ta: 'குளிராக இருக்கிறது.' },
      { emoji: '🌧️', fr: 'Il pleut.', ta: 'மழை பெய்கிறது.' },
      { emoji: '❄️', fr: 'Il neige.', ta: 'பனி பெய்கிறது.' },
      { emoji: '💨', fr: 'Il y a du vent.', ta: 'காற்று வீசுகிறது.' },
      { emoji: '☁️', fr: 'Il y a des nuages.', ta: 'மேகமூட்டமாக இருக்கிறது.' },
      { emoji: '⛈️', fr: 'un orage', ta: 'இடியுடன் கூடிய மழை' }
    ],
    quiz: [
      { fr: '« Quel temps fait-il ? » — pour dire qu’il fait chaud —', question: '"Quel temps fait-il ?" — "வெப்பமாக இருக்கிறது" —', options: ['Il est chaud.', 'Il fait chaud.', 'J’ai chaud.'], answer: 1 },
      { fr: '« Il pleut » — la bonne phrase —', question: '"மழை பெய்கிறது" —', options: ['Il fait pluie.', 'Il pleut.', 'Il y a pleut.'], answer: 1 },
      { question: '___ hiver, il fait froid.', options: ['Au', 'En', 'À'], answer: 1 }
    ]
  },
  {
    id: 54,
    cover: '🐘',
    title: 'விலங்குகள்',
    french: 'Animaux',
    description: 'வீட்டு விலங்குகள், பண்ணை மற்றும் காட்டு விலங்குகள்.',
    explanation: [
      'வீட்டு விலங்குகள் = les animaux domestiques. "Tu as un animal ?" "J’ai un chat et deux chiens."',
      'ஒழுங்கற்ற பன்மை: un animal → des animaux, un cheval → des chevaux, un oiseau → des oiseaux.',
      'சில விலங்குகளுக்குப் பெண்பால் வேறு: un chat → une chatte, un lion → une lionne, un coq → une poule.'
    ],
    vocabulary: [
      { emoji: '🐶', fr: 'un chien', ta: 'நாய்' },
      { emoji: '🐱', fr: 'un chat', ta: 'பூனை' },
      { emoji: '🐦', fr: 'un oiseau', ta: 'பறவை' },
      { emoji: '🐄', fr: 'une vache', ta: 'பசு' },
      { emoji: '🐐', fr: 'une chèvre', ta: 'ஆடு' },
      { emoji: '🐴', fr: 'un cheval', ta: 'குதிரை' },
      { emoji: '🐘', fr: 'un éléphant', ta: 'யானை' },
      { emoji: '🐅', fr: 'un tigre', ta: 'புலி' },
      { emoji: '🐒', fr: 'un singe', ta: 'குரங்கு' },
      { emoji: '🐍', fr: 'un serpent', ta: 'பாம்பு' }
    ],
    quiz: [
      { question: '"un singe" —', options: ['பாம்பு', 'குரங்கு', 'புலி', 'யானை'], answer: 1 },
      { question: 'un cheval → des ___', options: ['chevals', 'chevaux', 'chevales'], answer: 1 },
      { fr: 'Le mot français pour l’éléphant —', question: '"யானை" —', options: ['un tigre', 'un éléphant', 'une vache'], answer: 1 }
    ]
  },
  {
    id: 55,
    cover: '🛍️',
    title: 'கடைகளும் பொருட்கள் வாங்குதலும்',
    french: 'Courses et magasins',
    description: 'கடைகளின் பெயர்கள் மற்றும் வாங்கும்போது பேசும் சொற்றொடர்கள்.',
    explanation: [
      'கடைகள்: la boulangerie (ரொட்டிக் கடை), la boucherie (இறைச்சிக் கடை), l’épicerie (மளிகைக் கடை), le supermarché, la librairie (புத்தகக் கடை — நூலகம் அல்ல!).',
      'கடையில்: "Je voudrais une baguette, s’il vous plaît." "C’est combien ?" "Ça fait 5 euros." "Voilà !"',
      '"faire les courses" = அன்றாடப் பொருட்கள் வாங்குதல்; "faire du shopping" = உடை போன்றவை வாங்குதல்.'
    ],
    vocabulary: [
      { emoji: '🥖', fr: 'la boulangerie', ta: 'ரொட்டிக் கடை' },
      { emoji: '🥩', fr: 'la boucherie', ta: 'இறைச்சிக் கடை' },
      { emoji: '🧺', fr: 'l’épicerie', ta: 'மளிகைக் கடை' },
      { emoji: '🛒', fr: 'le supermarché', ta: 'சூப்பர்மார்க்கெட்' },
      { emoji: '📚', fr: 'la librairie', ta: 'புத்தகக் கடை' },
      { emoji: '🥕', fr: 'le marché', ta: 'சந்தை' },
      { emoji: '💶', fr: 'Ça fait combien ?', ta: 'மொத்தம் எவ்வளவு?' },
      { emoji: '🧾', fr: 'le ticket de caisse', ta: 'ரசீது' }
    ],
    quiz: [
      { fr: 'Où achète-t-on du pain ?', question: 'ரொட்டி வாங்க எங்கே?', options: ['à la boucherie', 'à la boulangerie', 'à la librairie'], answer: 1 },
      { question: '"la librairie" —', options: ['நூலகம்', 'புத்தகக் கடை', 'மருந்தகம்'], answer: 1 },
      { question: '"Ça fait 10 euros" —', options: ['மொத்தம் 10 யூரோ', '10 யூரோ வேண்டும்', '10 யூரோ இல்லை'], answer: 0 }
    ]
  },
  {
    id: 56,
    cover: '🗓️',
    title: 'அன்றாடச் செயல்கள்',
    french: 'Activités quotidiennes',
    description: 'ஒரு சாதாரண நாளில் நாம் செய்வது.',
    explanation: [
      'நாளின் வரிசை: d’abord (முதலில்), ensuite / puis (பிறகு), après (அதன் பின்), enfin (இறுதியாக).',
      'நேரத்துடன்: "Le matin, je prends le petit-déjeuner à 7 heures." "Le soir, je regarde la télé."',
      'உணவு நேரங்கள்: le petit-déjeuner (காலை உணவு), le déjeuner (மதிய உணவு), le goûter (மாலைச் சிற்றுண்டி), le dîner (இரவு உணவு).'
    ],
    vocabulary: [
      { emoji: '⏰', fr: 'se réveiller', ta: 'விழித்தல்' },
      { emoji: '🥐', fr: 'prendre le petit-déjeuner', ta: 'காலை உணவு சாப்பிடுதல்' },
      { emoji: '💼', fr: 'aller au travail', ta: 'வேலைக்குப் போதல்' },
      { emoji: '🍛', fr: 'déjeuner', ta: 'மதிய உணவு சாப்பிடுதல்' },
      { emoji: '🏠', fr: 'rentrer à la maison', ta: 'வீடு திரும்புதல்' },
      { emoji: '🍲', fr: 'préparer le dîner', ta: 'இரவு உணவு தயாரித்தல்' },
      { emoji: '🧹', fr: 'faire le ménage', ta: 'வீடு சுத்தம் செய்தல்' },
      { emoji: '🛌', fr: 'se coucher', ta: 'தூங்கச் செல்லுதல்' }
    ],
    quiz: [
      { question: '"le petit-déjeuner" —', options: ['மதிய உணவு', 'காலை உணவு', 'இரவு உணவு'], answer: 1 },
      { question: '"faire le ménage" —', options: ['சமைத்தல்', 'வீடு சுத்தம் செய்தல்', 'பொருட்கள் வாங்குதல்'], answer: 1 },
      { question: 'D’abord je me lève, ___ je me douche.', options: ['enfin', 'ensuite', 'hier'], answer: 1 }
    ]
  }
];

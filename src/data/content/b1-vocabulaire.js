// B1 – Vocabulaire (programme topics not covered by the original lessons).

export default [
  {
    id: 39,
    cover: '💼',
    title: 'தொழில்முறை உலகம்',
    french: 'Monde professionnel',
    description: 'நிறுவன அமைப்பு, திட்டங்கள், தொழில் வளர்ச்சி.',
    explanation: [
      'நிறுவன அமைப்பு: la direction (நிர்வாகம்), un service / un département (பிரிவு), les ressources humaines (RH — மனிதவளம்), un(e) responsable (பொறுப்பாளர்).',
      'பணி: gérer un projet (திட்டம் நிர்வகித்தல்), respecter les délais (காலக்கெடுவைக் கடைப்பிடித்தல்), travailler en équipe, prendre des responsabilités.',
      'தொழில் வளர்ச்சி: une promotion (பதவி உயர்வு), une augmentation (சம்பள உயர்வு), une formation (பயிற்சி), démissionner (ராஜினாமா), être licencié (வேலை நீக்கம்).'
    ],
    vocabulary: [
      { emoji: '📋', fr: 'gérer un projet', ta: 'திட்டம் நிர்வகித்தல்' },
      { emoji: '⏰', fr: 'respecter les délais', ta: 'காலக்கெடுவைக் கடைப்பிடித்தல்' },
      { emoji: '👥', fr: 'les ressources humaines', ta: 'மனிதவளத் துறை' },
      { emoji: '📈', fr: 'une promotion', ta: 'பதவி உயர்வு' },
      { emoji: '💶', fr: 'une augmentation de salaire', ta: 'சம்பள உயர்வு' },
      { emoji: '🚪', fr: 'démissionner', ta: 'ராஜினாமா செய்தல்' },
      { emoji: '🤝', fr: 'un client / un fournisseur', ta: 'வாடிக்கையாளர் / விநியோகஸ்தர்' },
      { emoji: '📊', fr: 'le chiffre d’affaires', ta: 'வணிக வருவாய்' }
    ],
    quiz: [
      { question: '"démissionner" —', options: ['பதவி உயர்வு பெறுதல்', 'ராஜினாமா செய்தல்', 'வேலைக்குச் சேருதல்'], answer: 1 },
      { question: '"respecter les délais" —', options: ['காலக்கெடுவைக் கடைப்பிடித்தல்', 'சக ஊழியர்களை மதித்தல்', 'விடுமுறை எடுத்தல்'], answer: 0 },
      { fr: 'Une hausse de salaire —', question: 'சம்பள உயர்வு —', options: ['une promotion', 'une augmentation', 'une formation'], answer: 1 }
    ]
  },
  {
    id: 40,
    cover: '🎓',
    title: 'பயிற்சியும் கல்வியும்',
    french: 'Formation et éducation',
    description: 'பட்டங்கள், தேர்வுகள், கல்வி முறை.',
    explanation: [
      'பிரெஞ்சுக் கல்வி: le baccalauréat (le bac — பள்ளி இறுதித் தேர்வு), la licence (3 ஆண்டு இளநிலைப் பட்டம்), le master (முதுநிலை), le doctorat.',
      'படிப்பு: s’inscrire (பதிவு செய்தல்), suivre un cours (வகுப்பில் சேருதல்), passer un examen (தேர்வு எழுதுதல்) ≠ réussir un examen (தேர்வில் தேர்ச்சி), échouer / rater (தோல்வி).',
      'வாழ்நாள் கல்வி: la formation continue (தொடர் பயிற்சி), un stage (பயிற்சிப் பணி), une bourse (உதவித்தொகை), un diplôme (பட்டம்/சான்றிதழ்).'
    ],
    vocabulary: [
      { emoji: '📜', fr: 'un diplôme', ta: 'பட்டம் / சான்றிதழ்' },
      { emoji: '📝', fr: 'passer un examen', ta: 'தேர்வு எழுதுதல்' },
      { emoji: '✅', fr: 'réussir un examen', ta: 'தேர்வில் தேர்ச்சி பெறுதல்' },
      { emoji: '❌', fr: 'échouer', ta: 'தோல்வியடைதல்' },
      { emoji: '🏢', fr: 'faire un stage', ta: 'பயிற்சிப் பணி செய்தல்' },
      { emoji: '💰', fr: 'une bourse d’études', ta: 'கல்வி உதவித்தொகை' },
      { emoji: '🖊️', fr: 's’inscrire à l’université', ta: 'பல்கலைக்கழகத்தில் பதிவு செய்தல்' },
      { emoji: '📚', fr: 'la formation continue', ta: 'தொடர் பயிற்சி' }
    ],
    quiz: [
      { question: '"passer un examen" —', options: ['தேர்வில் தேர்ச்சி', 'தேர்வு எழுதுதல்', 'தேர்வைத் தவிர்த்தல்'], answer: 1 },
      { question: '"un stage" —', options: ['பயிற்சிப் பணி', 'மேடை', 'விடுமுறை'], answer: 0 },
      { fr: 'Une aide financière pour les études —', question: 'கல்வி உதவித்தொகை —', options: ['une bourse', 'un salaire', 'une note'], answer: 0 }
    ]
  },
  {
    id: 41,
    cover: '🏘️',
    title: 'சமூகமும் கூட்டு வாழ்க்கையும்',
    french: 'Société et vie collective',
    description: 'குடிமக்கள், சங்கங்கள், சமூகப் பிரச்சினைகள்.',
    explanation: [
      'சமூகம்: les citoyens (குடிமக்கள்), la solidarité (ஒற்றுமை), le bénévolat (தன்னார்வப் பணி), une association (சங்கம்).',
      'சமூகப் பிரச்சினைகள்: le chômage (வேலையின்மை), la pauvreté (வறுமை), les inégalités (சமத்துவமின்மை), le logement social, l’exclusion.',
      'பங்கேற்பு: voter (வாக்களித்தல்), manifester (ஆர்ப்பாட்டம் செய்தல்), s’engager (ஈடுபடுதல்), faire du bénévolat.'
    ],
    vocabulary: [
      { emoji: '🤲', fr: 'la solidarité', ta: 'ஒற்றுமை' },
      { emoji: '🙋', fr: 'faire du bénévolat', ta: 'தன்னார்வப் பணி செய்தல்' },
      { emoji: '🏛️', fr: 'une association', ta: 'சங்கம் / அமைப்பு' },
      { emoji: '📉', fr: 'le chômage', ta: 'வேலையின்மை' },
      { emoji: '⚖️', fr: 'les inégalités', ta: 'சமத்துவமின்மை' },
      { emoji: '🗳️', fr: 'voter', ta: 'வாக்களித்தல்' },
      { emoji: '📢', fr: 'manifester', ta: 'ஆர்ப்பாட்டம் செய்தல்' },
      { emoji: '🧓', fr: 'les personnes âgées', ta: 'முதியோர்' }
    ],
    quiz: [
      { question: '"le chômage" —', options: ['வேலையின்மை', 'விடுமுறை', 'சம்பளம்'], answer: 0 },
      { question: '"le bénévolat" —', options: ['சம்பளப் பணி', 'தன்னார்வப் பணி', 'பகுதிநேரப் பணி'], answer: 1 },
      { question: '"manifester" —', options: ['வாக்களித்தல்', 'ஆர்ப்பாட்டம் செய்தல்', 'கொண்டாடுதல்'], answer: 1 }
    ]
  },
  {
    id: 42,
    cover: '🌍',
    title: 'சுற்றுச்சூழலும் சூழலியலும்',
    french: 'Environnement et écologie',
    description: 'காலநிலை, ஆற்றல், நிலைத்தன்மை.',
    explanation: [
      'பிரச்சினைகள்: le changement climatique, les émissions de CO₂, la déforestation (காடழிப்பு), la sécheresse (வறட்சி), les inondations (வெள்ளம்).',
      'தீர்வுகள்: les énergies renouvelables (புதுப்பிக்கத்தக்க ஆற்றல்), le développement durable (நிலையான வளர்ச்சி), réduire sa consommation, le covoiturage (வாகனப் பகிர்வு).',
      'கருத்து சொல்ல: "Il faudrait que chacun fasse un effort." "Selon moi, les gouvernements doivent agir."'
    ],
    vocabulary: [
      { emoji: '🌡️', fr: 'le changement climatique', ta: 'காலநிலை மாற்றம்' },
      { emoji: '🪓', fr: 'la déforestation', ta: 'காடழிப்பு' },
      { emoji: '🏜️', fr: 'la sécheresse', ta: 'வறட்சி' },
      { emoji: '🌊', fr: 'les inondations', ta: 'வெள்ளம்' },
      { emoji: '🌬️', fr: 'les énergies renouvelables', ta: 'புதுப்பிக்கத்தக்க ஆற்றல்' },
      { emoji: '♻️', fr: 'le développement durable', ta: 'நிலையான வளர்ச்சி' },
      { emoji: '🚗', fr: 'le covoiturage', ta: 'வாகனப் பகிர்வு' },
      { emoji: '👣', fr: 'l’empreinte carbone', ta: 'கார்பன் தடம்' }
    ],
    quiz: [
      { question: '"la sécheresse" —', options: ['வெள்ளம்', 'வறட்சி', 'புயல்'], answer: 1 },
      { question: '"le covoiturage" —', options: ['வாகனப் பகிர்வு', 'கார் வாங்குதல்', 'பொதுப் போக்குவரத்து'], answer: 0 },
      { fr: 'Une énergie qui se renouvelle —', question: 'புதுப்பிக்கத்தக்க ஆற்றல் —', options: ['les énergies fossiles', 'les énergies renouvelables', 'le nucléaire'], answer: 1 }
    ]
  },
  {
    id: 43,
    cover: '📱',
    title: 'சமூக ஊடகங்கள்',
    french: 'Réseaux sociaux',
    description: 'பதிவிடுதல், பகிர்தல், நன்மைகளும் ஆபத்துகளும்.',
    explanation: [
      'செயல்கள்: publier / poster (பதிவிடுதல்), partager (பகிர்தல்), liker / aimer, commenter, suivre (பின்தொடர்தல்), s’abonner (சந்தா செய்தல்).',
      'சொற்கள்: un abonné (பின்தொடர்பவர்), une publication, une story, un influenceur, un compte (கணக்கு), le fil d’actualité (செய்தி ஓட்டம்).',
      'விவாதம்: la vie privée (தனியுரிமை), le cyberharcèlement (இணையத் துன்புறுத்தல்), l’addiction aux écrans, les fausses informations.'
    ],
    vocabulary: [
      { emoji: '📤', fr: 'publier une photo', ta: 'புகைப்படம் பதிவிடுதல்' },
      { emoji: '🔁', fr: 'partager', ta: 'பகிர்தல்' },
      { emoji: '👍', fr: 'liker', ta: 'லைக் செய்தல்' },
      { emoji: '👣', fr: 'un abonné', ta: 'பின்தொடர்பவர்' },
      { emoji: '🌟', fr: 'un influenceur', ta: 'செல்வாக்கு செலுத்துபவர்' },
      { emoji: '🔒', fr: 'la vie privée', ta: 'தனியுரிமை' },
      { emoji: '😠', fr: 'le cyberharcèlement', ta: 'இணையத் துன்புறுத்தல்' },
      { emoji: '📵', fr: 'l’addiction aux écrans', ta: 'திரை அடிமைத்தனம்' }
    ],
    quiz: [
      { question: '"un abonné" —', options: ['பின்தொடர்பவர்', 'எழுத்தாளர்', 'விளம்பரம்'], answer: 0 },
      { question: '"la vie privée" —', options: ['பொது வாழ்க்கை', 'தனியுரிமை', 'குடும்ப வாழ்க்கை'], answer: 1 },
      { fr: 'Le fait de partager —', question: 'பகிர்தல் —', options: ['partager', 'supprimer', 'bloquer'], answer: 0 }
    ]
  },
  {
    id: 44,
    cover: '🤖',
    title: 'தொழில்நுட்பமும் செயற்கை நுண்ணறிவும்',
    french: 'Technologie et intelligence artificielle',
    description: 'AI, ரோபோக்கள், தரவு, டிஜிட்டல் உலகம்.',
    explanation: [
      'சொற்கள்: l’intelligence artificielle (l’IA), un algorithme, les données (தரவு), un robot, l’automatisation, un logiciel (மென்பொருள்).',
      'நன்மைகள்: faciliter la vie, gagner du temps, progrès médicaux. ஆபத்துகள்: la perte d’emplois, la protection des données, la dépendance.',
      'கருத்துக்கு: "L’IA peut nous aider à..." "Je crains que l’IA remplace certains métiers." (crains que + subjonctif)'
    ],
    vocabulary: [
      { emoji: '🧠', fr: 'l’intelligence artificielle (IA)', ta: 'செயற்கை நுண்ணறிவு' },
      { emoji: '🔢', fr: 'un algorithme', ta: 'படிமுறைத் தீர்வு (வழிமுறை)' },
      { emoji: '🗄️', fr: 'les données personnelles', ta: 'தனிப்பட்ட தரவு' },
      { emoji: '🤖', fr: 'un robot', ta: 'ரோபோ' },
      { emoji: '⚙️', fr: 'l’automatisation', ta: 'தானியக்கம்' },
      { emoji: '💿', fr: 'un logiciel', ta: 'மென்பொருள்' },
      { emoji: '💬', fr: 'un assistant virtuel', ta: 'மெய்நிகர் உதவியாளர்' },
      { emoji: '🛡️', fr: 'la cybersécurité', ta: 'இணையப் பாதுகாப்பு' }
    ],
    quiz: [
      { question: '"les données" —', options: ['தரவு', 'கணினிகள்', 'விளையாட்டுகள்'], answer: 0 },
      { question: '"un logiciel" —', options: ['வன்பொருள்', 'மென்பொருள்', 'திரை'], answer: 1 },
      { question: '"l’automatisation" —', options: ['தானியக்கம்', 'கார் தயாரிப்பு', 'தானியங்கிப் பணப்பரிமாற்றம்'], answer: 0 }
    ]
  },
  {
    id: 45,
    cover: '🪔',
    title: 'பண்பாடும் மரபுகளும்',
    french: 'Culture et traditions',
    description: 'திருவிழாக்கள், பழக்க வழக்கங்கள், பிரெஞ்சு மற்றும் தமிழ் மரபுகள்.',
    explanation: [
      'பிரெஞ்சுத் திருவிழாக்கள்: le 14 juillet (தேசிய தினம்), Noël, Pâques (ஈஸ்டர்), la Chandeleur (crêpes நாள்), la Fête de la musique (ஜூன் 21).',
      'நம் மரபுகளை விவரிக்க: "Pour Pongal, nous préparons du riz sucré et nous remercions le soleil." "Pendant Diwali, on allume des lampes."',
      'சொற்கள்: une coutume (வழக்கம்), une tradition, célébrer / fêter, un rituel, le patrimoine (பாரம்பரியம்), transmettre (அடுத்த தலைமுறைக்குக் கடத்துதல்).'
    ],
    vocabulary: [
      { emoji: '🇫🇷', fr: 'la fête nationale (le 14 juillet)', ta: 'பிரெஞ்சு தேசிய தினம்' },
      { emoji: '🥞', fr: 'la Chandeleur', ta: 'க்ரேப் திருவிழா (பிப். 2)' },
      { emoji: '🎶', fr: 'la Fête de la musique', ta: 'இசைத் திருவிழா (ஜூன் 21)' },
      { emoji: '🍚', fr: 'célébrer Pongal', ta: 'பொங்கல் கொண்டாடுதல்' },
      { emoji: '🪔', fr: 'allumer des lampes', ta: 'விளக்கு ஏற்றுதல்' },
      { emoji: '📿', fr: 'une coutume', ta: 'வழக்கம்' },
      { emoji: '👵', fr: 'transmettre une tradition', ta: 'மரபைக் கடத்துதல்' },
      { emoji: '💃', fr: 'la danse traditionnelle', ta: 'பாரம்பரிய நடனம்' }
    ],
    quiz: [
      { fr: 'La fête nationale française —', question: 'பிரெஞ்சு தேசிய தினம் —', options: ['le 1er mai', 'le 14 juillet', 'le 25 décembre'], answer: 1 },
      { question: '"une coutume" —', options: ['உடை', 'வழக்கம்', 'உணவு'], answer: 1 },
      { question: '"transmettre" —', options: ['அடுத்த தலைமுறைக்குக் கடத்துதல்', 'மறத்தல்', 'அனுப்புதல் (தபால்)'], answer: 0 }
    ]
  },
  {
    id: 46,
    cover: '🛒',
    title: 'பொருளாதாரமும் நுகர்வும்',
    french: 'Économie et consommation',
    description: 'விலைகள், வாங்கும் திறன், நுகர்வோர் உரிமைகள்.',
    explanation: [
      'பொருளாதாரம்: l’inflation (பணவீக்கம்), le pouvoir d’achat (வாங்கும் திறன்), la crise, la croissance (வளர்ச்சி), les impôts (வரிகள்).',
      'நுகர்வு: consommer, les soldes (தள்ளுபடி விற்பனை), une promotion, faire des économies (சேமித்தல்), dépenser (செலவழித்தல்), acheter en ligne.',
      'நுகர்வோர் உரிமைகள்: la garantie (உத்தரவாதம்), rembourser (பணம் திருப்பித் தருதல்), échanger un produit, se plaindre / faire une réclamation (புகார்).'
    ],
    vocabulary: [
      { emoji: '📈', fr: 'l’inflation', ta: 'பணவீக்கம்' },
      { emoji: '💳', fr: 'le pouvoir d’achat', ta: 'வாங்கும் திறன்' },
      { emoji: '🏷️', fr: 'les soldes', ta: 'தள்ளுபடி விற்பனை' },
      { emoji: '🐷', fr: 'faire des économies', ta: 'பணம் சேமித்தல்' },
      { emoji: '💸', fr: 'dépenser', ta: 'செலவழித்தல்' },
      { emoji: '🧾', fr: 'la garantie', ta: 'உத்தரவாதம்' },
      { emoji: '↩️', fr: 'se faire rembourser', ta: 'பணத்தைத் திரும்பப் பெறுதல்' },
      { emoji: '🏛️', fr: 'les impôts', ta: 'வரிகள்' }
    ],
    quiz: [
      { question: '"faire des économies" —', options: ['செலவழித்தல்', 'சேமித்தல்', 'பொருளாதாரம் படித்தல்'], answer: 1 },
      { question: '"les soldes" —', options: ['வரிகள்', 'தள்ளுபடி விற்பனை', 'சம்பளம்'], answer: 1 },
      { question: '"le pouvoir d’achat" —', options: ['வாங்கும் திறன்', 'அரசியல் அதிகாரம்', 'கடை'], answer: 0 }
    ]
  },
  {
    id: 47,
    cover: '🧳',
    title: 'குடியேற்றமும் ஒருங்கிணைவும்',
    french: 'Immigration et intégration',
    description: 'புதிய நாட்டில் வாழ்க்கை, ஆவணங்கள், ஒருங்கிணைவு.',
    explanation: [
      'சொற்கள்: un immigré / une immigrée, émigrer (வெளிநாடு செல்லுதல்) ≠ immigrer (ஒரு நாட்டுக்குள் வருதல்), s’installer (குடியேறுதல்), la nationalité, la naturalisation (குடியுரிமை பெறுதல்).',
      'ஒருங்கிணைவு: apprendre la langue, trouver un emploi, s’adapter (பழகிக்கொள்ளுதல்), la diversité culturelle, le mal du pays (வீட்டு ஏக்கம்).',
      'அனுபவம் சொல்ல: "Quand je suis arrivé en France, j’avais du mal à comprendre." (... புரிந்துகொள்ளச் சிரமப்பட்டேன்)'
    ],
    vocabulary: [
      { emoji: '✈️', fr: 's’installer à l’étranger', ta: 'வெளிநாட்டில் குடியேறுதல்' },
      { emoji: '🪪', fr: 'demander la nationalité', ta: 'குடியுரிமைக்கு விண்ணப்பித்தல்' },
      { emoji: '🧭', fr: 's’adapter', ta: 'பழகிக்கொள்ளுதல்' },
      { emoji: '🏠', fr: 'avoir le mal du pays', ta: 'தாய்நாட்டு ஏக்கம்' },
      { emoji: '🌈', fr: 'la diversité culturelle', ta: 'பண்பாட்டுப் பன்முகத்தன்மை' },
      { emoji: '🗣️', fr: 'avoir du mal à comprendre', ta: 'புரிந்துகொள்ளச் சிரமப்படுதல்' },
      { emoji: '🤝', fr: 'l’intégration', ta: 'ஒருங்கிணைவு' },
      { emoji: '🛂', fr: 'un visa de travail', ta: 'வேலை விசா' }
    ],
    quiz: [
      { question: '"avoir le mal du pays" —', options: ['நாட்டை வெறுத்தல்', 'தாய்நாட்டு ஏக்கம்', 'நோய்வாய்ப்படுதல்'], answer: 1 },
      { question: '"s’adapter" —', options: ['பழகிக்கொள்ளுதல்', 'திரும்பிச் செல்லுதல்', 'மறுத்தல்'], answer: 0 },
      { question: 'J’ai du mal ___ comprendre.', options: ['de', 'à', 'pour'], answer: 1 }
    ]
  },
  {
    id: 48,
    cover: '💞',
    title: 'மனித உறவுகள்',
    french: 'Relations humaines',
    description: 'நட்பு, காதல், குடும்ப உறவுகள், முரண்பாடுகள்.',
    explanation: [
      'உறவுகள்: l’amitié (நட்பு), l’amour, le couple, être en couple, se marier, se séparer, divorcer.',
      'உணர்வுகளும் செயல்களும்: faire confiance à (நம்புதல்), soutenir (ஆதரித்தல்), se réconcilier (சமாதானமாதல்), pardonner (மன்னித்தல்), trahir (துரோகம்).',
      'பேச்சுவழக்கு: "On s’entend très bien." "On s’est perdus de vue." (தொடர்பு விட்டுப்போனது) "Il m’a posé un lapin."'
    ],
    vocabulary: [
      { emoji: '🫂', fr: 'l’amitié', ta: 'நட்பு' },
      { emoji: '💑', fr: 'être en couple', ta: 'காதல் உறவில் இருத்தல்' },
      { emoji: '🤞', fr: 'faire confiance à quelqu’un', ta: 'ஒருவரை நம்புதல்' },
      { emoji: '🙌', fr: 'soutenir', ta: 'ஆதரித்தல்' },
      { emoji: '🕊️', fr: 'se réconcilier', ta: 'சமாதானமாதல்' },
      { emoji: '🙏', fr: 'pardonner', ta: 'மன்னித்தல்' },
      { emoji: '💔', fr: 'se séparer', ta: 'பிரிதல்' },
      { emoji: '👋', fr: 'se perdre de vue', ta: 'தொடர்பு விட்டுப்போதல்' }
    ],
    quiz: [
      { question: '"se réconcilier" —', options: ['சண்டையிடுதல்', 'சமாதானமாதல்', 'பிரிதல்'], answer: 1 },
      { question: '"faire confiance" —', options: ['நம்புதல்', 'சந்தேகப்படுதல்', 'பொய் சொல்லுதல்'], answer: 0 },
      { question: '"On s’est perdus de vue" —', options: ['நாங்கள் வழி தவறினோம்', 'நாங்கள் தொடர்பை இழந்தோம்', 'நாங்கள் பார்வையை இழந்தோம்'], answer: 1 }
    ]
  },
  {
    id: 49,
    cover: '🩺',
    title: 'உடல்நலமும் தடுப்பும்',
    french: 'Santé et prévention',
    description: 'ஆரோக்கியமான வாழ்க்கை, தடுப்பூசி, மருத்துவப் பரிசோதனை.',
    explanation: [
      'தடுப்பு: se faire vacciner (தடுப்பூசி போட்டுக்கொள்ளுதல்), faire un bilan de santé (உடல் பரிசோதனை), le dépistage (முன்கூட்டிய கண்டறிதல்).',
      'ஆரோக்கிய வாழ்க்கை: manger équilibré (சமச்சீர் உணவு), faire de l’exercice, dormir suffisamment, éviter le tabac et l’alcool, gérer son stress.',
      'பிரான்ஸில்: la carte Vitale (சுகாதார அட்டை), le médecin traitant (குடும்ப மருத்துவர்), la mutuelle (கூடுதல் காப்பீடு).'
    ],
    vocabulary: [
      { emoji: '💉', fr: 'se faire vacciner', ta: 'தடுப்பூசி போட்டுக்கொள்ளுதல்' },
      { emoji: '🥗', fr: 'manger équilibré', ta: 'சமச்சீர் உணவு உண்ணுதல்' },
      { emoji: '🚭', fr: 'arrêter de fumer', ta: 'புகைப்பதை நிறுத்துதல்' },
      { emoji: '😴', fr: 'dormir suffisamment', ta: 'போதுமான அளவு தூங்குதல்' },
      { emoji: '🧘', fr: 'gérer son stress', ta: 'மன அழுத்தத்தைக் கையாளுதல்' },
      { emoji: '🩻', fr: 'faire un bilan de santé', ta: 'உடல் பரிசோதனை செய்தல்' },
      { emoji: '💳', fr: 'la carte Vitale', ta: 'பிரெஞ்சு சுகாதார அட்டை' },
      { emoji: '👨‍⚕️', fr: 'le médecin traitant', ta: 'குடும்ப மருத்துவர்' }
    ],
    quiz: [
      { question: '"manger équilibré" —', options: ['அதிகமாக உண்ணுதல்', 'சமச்சீர் உணவு உண்ணுதல்', 'விரதம் இருத்தல்'], answer: 1 },
      { question: '"se faire vacciner" —', options: ['தடுப்பூசி போட்டுக்கொள்ளுதல்', 'விடுமுறை எடுத்தல்', 'மருந்து வாங்குதல்'], answer: 0 },
      { question: '"le médecin traitant" —', options: ['அறுவை மருத்துவர்', 'குடும்ப மருத்துவர்', 'பல் மருத்துவர்'], answer: 1 }
    ]
  },
  {
    id: 50,
    cover: '🎢',
    title: 'நிகழ்வுகளும் அனுபவங்களும்',
    french: 'Événements et expériences',
    description: 'வாழ்க்கை நிகழ்வுகள், மறக்க முடியாத அனுபவங்களை விவரித்தல்.',
    explanation: [
      'வாழ்க்கை நிகழ்வுகள்: une naissance, un mariage, un déménagement (வீடு மாற்றம்), un premier emploi, un voyage inoubliable.',
      'அனுபவத்தைச் சொல்ல: passé composé (நிகழ்வுகள்) + imparfait (விவரணை): "C’était en 2019. Il faisait chaud. J’ai rencontré..."',
      'உணர்வுகளுடன்: "C’était inoubliable / incroyable / émouvant." "Ça m’a marqué." (அது என் மனதில் பதிந்தது) "Je ne l’oublierai jamais."'
    ],
    vocabulary: [
      { emoji: '👶', fr: 'une naissance', ta: 'பிறப்பு' },
      { emoji: '📦', fr: 'un déménagement', ta: 'வீடு மாற்றம்' },
      { emoji: '🌟', fr: 'un moment inoubliable', ta: 'மறக்க முடியாத தருணம்' },
      { emoji: '🥹', fr: 'émouvant', ta: 'மனதைத் தொடும்' },
      { emoji: '🧠', fr: 'Ça m’a marqué.', ta: 'அது என் மனதில் பதிந்தது.' },
      { emoji: '📸', fr: 'un souvenir', ta: 'நினைவு' },
      { emoji: '🎤', fr: 'raconter une anecdote', ta: 'ஒரு சம்பவம் சொல்லுதல்' },
      { emoji: '🙌', fr: 'vivre une expérience', ta: 'ஒரு அனுபவம் பெறுதல்' }
    ],
    quiz: [
      { question: '"un déménagement" —', options: ['வீடு மாற்றம்', 'திருமணம்', 'பயணம்'], answer: 0 },
      { question: '"un souvenir" —', options: ['பரிசு அல்லது நினைவு', 'கனவு', 'பயம்'], answer: 0 },
      { fr: 'Dans un récit, la description du décor —', question: 'கதையில் பின்னணி விவரணை —', options: ['passé composé', 'imparfait', 'futur'], answer: 1 }
    ]
  },
  {
    id: 51,
    cover: '🗺️',
    title: 'பயணங்களும் கண்டுபிடிப்புகளும்',
    french: 'Voyages et découvertes',
    description: 'சுற்றுலா, சாகசம், புதிய பண்பாடுகளைக் கண்டறிதல்.',
    explanation: [
      'பயண வகைகள்: un voyage organisé (ஏற்பாடு செய்யப்பட்ட சுற்றுலா), partir à l’aventure, faire du sac à dos (முதுகுப்பையுடன் பயணம்), un séjour (தங்குதல்), une excursion.',
      'கண்டுபிடிப்பு: découvrir une culture, goûter la cuisine locale, visiter des monuments, se perdre dans une ville, rencontrer les habitants.',
      'பயணத்தைப் பற்றிப் பேச: "Ce qui m’a le plus plu, c’est..." "Je te recommande vivement..." (நிச்சயம் பரிந்துரைக்கிறேன்)'
    ],
    vocabulary: [
      { emoji: '🎒', fr: 'faire du sac à dos', ta: 'முதுகுப்பையுடன் பயணம்' },
      { emoji: '🏕️', fr: 'partir à l’aventure', ta: 'சாகசப் பயணம் செல்லுதல்' },
      { emoji: '🏛️', fr: 'visiter des monuments', ta: 'நினைவுச் சின்னங்களைப் பார்வையிடுதல்' },
      { emoji: '🍜', fr: 'goûter la cuisine locale', ta: 'உள்ளூர் உணவைச் சுவைத்தல்' },
      { emoji: '🧭', fr: 'découvrir', ta: 'கண்டறிதல்' },
      { emoji: '📅', fr: 'un séjour', ta: 'தங்கல் / பயணக் காலம்' },
      { emoji: '🚌', fr: 'une excursion', ta: 'சிறு சுற்றுலா' },
      { emoji: '👍', fr: 'Je te le recommande vivement.', ta: 'உனக்கு இதை நிச்சயம் பரிந்துரைக்கிறேன்.' }
    ],
    quiz: [
      { question: '"un séjour" —', options: ['தங்கல் / பயணக் காலம்', 'விமானம்', 'கடவுச்சீட்டு'], answer: 0 },
      { question: '"goûter" —', options: ['சுவைத்தல்', 'சமைத்தல்', 'வாங்குதல்'], answer: 0 },
      { question: 'Ce qui m’a le plus ___ , c’est la mer.', options: ['plu', 'plaire', 'plais'], answer: 0 }
    ]
  },
  {
    id: 52,
    cover: '⚖️',
    title: 'நீதியும் சமூக விதிகளும்',
    french: 'Justice et règles sociales',
    description: 'சட்டம், உரிமைகள், கடமைகள், குற்றம்.',
    explanation: [
      'சட்டம்: la loi (சட்டம்), respecter / enfreindre la loi (மீறுதல்), un droit (உரிமை), un devoir (கடமை), interdit / autorisé.',
      'நீதி: un tribunal (நீதிமன்றம்), un juge, un avocat (வழக்கறிஞர்), un procès (வழக்கு), une amende (அபராதம்), la prison.',
      'அன்றாட விதிகள்: "Il est interdit de fumer." "Il est obligatoire de porter la ceinture." "On n’a pas le droit de..."'
    ],
    vocabulary: [
      { emoji: '📜', fr: 'la loi', ta: 'சட்டம்' },
      { emoji: '🧑‍⚖️', fr: 'un juge / un avocat', ta: 'நீதிபதி / வழக்கறிஞர்' },
      { emoji: '🏛️', fr: 'le tribunal', ta: 'நீதிமன்றம்' },
      { emoji: '💶', fr: 'une amende', ta: 'அபராதம்' },
      { emoji: '🚫', fr: 'Il est interdit de...', ta: '... தடை செய்யப்பட்டுள்ளது' },
      { emoji: '✅', fr: 'avoir le droit de...', ta: '... உரிமை உண்டு' },
      { emoji: '🤝', fr: 'les droits et les devoirs', ta: 'உரிமைகளும் கடமைகளும்' },
      { emoji: '🔗', fr: 'la prison', ta: 'சிறை' }
    ],
    quiz: [
      { question: '"une amende" —', options: ['அபராதம்', 'நண்பர்', 'வழக்கு'], answer: 0 },
      { fr: '« un avocat » (au tribunal) —', question: '"un avocat" (நீதிமன்றத்தில்) —', options: ['அவகேடோ பழம் மட்டும்', 'வழக்கறிஞர்', 'காவலர்'], answer: 1 },
      { question: 'On n’a pas le ___ de fumer ici.', options: ['droit', 'devoir', 'loi'], answer: 0 }
    ]
  },
  {
    id: 53,
    cover: '🛠️',
    title: 'பிரச்சினைகளும் தீர்வுகளும்',
    french: 'Problèmes et solutions',
    description: 'பிரச்சினையை விவரித்தல், தீர்வு முன்மொழிதல்.',
    explanation: [
      'பிரச்சினையை விவரிக்க: "Le problème, c’est que..." "Il y a un souci avec..." "Ce qui ne va pas, c’est..."',
      'தீர்வு முன்மொழிய: "On pourrait...", "Pourquoi ne pas...?", "Je propose que + subjonctif", "La meilleure solution serait de...", "Il suffit de..." (... போதும்).',
      'முடிவெடுக்க: résoudre un problème (தீர்த்தல்), trouver une solution, prendre une décision, un compromis (சமரசம்).'
    ],
    vocabulary: [
      { emoji: '❗', fr: 'Le problème, c’est que...', ta: 'பிரச்சினை என்னவென்றால்...' },
      { emoji: '💡', fr: 'On pourrait essayer...', ta: 'நாம் ... முயற்சிக்கலாம்' },
      { emoji: '🤔', fr: 'Pourquoi ne pas en parler ?', ta: 'இதைப் பற்றிப் பேசினால் என்ன?' },
      { emoji: '✅', fr: 'résoudre un problème', ta: 'பிரச்சினையைத் தீர்த்தல்' },
      { emoji: '🤝', fr: 'trouver un compromis', ta: 'சமரசம் காணுதல்' },
      { emoji: '👌', fr: 'Il suffit de redémarrer.', ta: 'மறுதொடக்கம் செய்தால் போதும்.' },
      { emoji: '📋', fr: 'Je propose qu’on fasse une réunion.', ta: 'ஒரு கூட்டம் நடத்தலாம் என்று முன்மொழிகிறேன்.' }
    ],
    quiz: [
      { question: '"Il suffit de..." —', options: ['... போதும்', '... கூடாது', '... கடினம்'], answer: 0 },
      { question: '"un compromis" —', options: ['சமரசம்', 'வாக்குறுதி', 'பிரச்சினை'], answer: 0 },
      { question: 'Je propose qu’on ___ demain. (partir)', options: ['part', 'parte', 'partira'], answer: 1 }
    ]
  },
  {
    id: 54,
    cover: '🐸',
    title: 'பொதுவான மரபுத்தொடர்கள்',
    french: 'Expressions idiomatiques courantes',
    description: 'அன்றாடப் பேச்சில் வரும் வேடிக்கையான தொடர்கள்.',
    explanation: [
      'மரபுத்தொடர்களை நேரடியாக மொழிபெயர்க்க முடியாது; சூழலில் கற்றுக்கொள்ளுங்கள்.',
      'இந்தத் தொடர்கள் B1 நிலையில் அடிக்கடி கேட்கப்படும்: திரைப்படங்கள், நண்பர்கள், தொலைக்காட்சி.',
      'பல உடல் உறுப்புகள் அல்லது விலங்குகளுடன் தொடர்புடையவை — படத்தை நினைவில் வைத்தால் எளிதில் நினைவுக்கு வரும்!'
    ],
    vocabulary: [
      { emoji: '🐸', fr: 'avoir un chat dans la gorge', ta: 'குரல் கரகரப்பாக இருத்தல்' },
      { emoji: '😴', fr: 'dormir comme un loir', ta: 'நன்றாக ஆழ்ந்து தூங்குதல்' },
      { emoji: '🍰', fr: 'c’est du gâteau', ta: 'இது மிக எளிது' },
      { emoji: '🦵', fr: 'casser les pieds à quelqu’un', ta: 'ஒருவருக்குத் தொல்லை கொடுத்தல்' },
      { emoji: '🧈', fr: 'vouloir le beurre et l’argent du beurre', ta: 'இரண்டும் வேண்டும் என்று ஆசைப்படுதல்' },
      { emoji: '🌙', fr: 'être dans la lune', ta: 'கவனமின்றி கனவில் இருத்தல்' },
      { emoji: '👅', fr: 'avoir la langue bien pendue', ta: 'நிறைய பேசுதல் (வாயாடி)' },
      { emoji: '🍐', fr: 'couper la poire en deux', ta: 'சமரசம் செய்துகொள்ளுதல்' }
    ],
    quiz: [
      { question: '"C’est du gâteau !" —', options: ['இது கேக்', 'இது மிக எளிது', 'இது சுவையானது'], answer: 1 },
      { question: '"Il est dans la lune" —', options: ['அவன் விண்வெளி வீரன்', 'அவன் கவனமின்றி இருக்கிறான்', 'அவன் இரவில் வேலை செய்கிறான்'], answer: 1 },
      { question: '"Tu me casses les pieds !" —', options: ['நீ என் காலை உடைத்தாய்', 'நீ எனக்குத் தொல்லை கொடுக்கிறாய்', 'நீ என்னுடன் நடக்கிறாய்'], answer: 1 }
    ]
  }
];

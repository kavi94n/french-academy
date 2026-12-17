// A2 – Vocabulaire (programme topics not covered by the original lessons).

export default [
  {
    id: 41,
    cover: '🏢',
    title: 'வேலையும் நிறுவனமும்',
    french: 'Travail et entreprise',
    description: 'அலுவலகம், சக ஊழியர்கள், பணி நேரம்.',
    explanation: [
      'வேலை பற்றி: "Je travaille dans une entreprise d’informatique." "Je suis en CDI" (நிரந்தர வேலை) / "en CDD" (தற்காலிக ஒப்பந்தம்).',
      'அலுவலக வாழ்க்கை: une réunion (கூட்டம்), un collègue (சக ஊழியர்), le patron / la patronne (முதலாளி), les horaires (பணி நேரம்).',
      'பிரான்ஸில் வாரத்துக்கு 35 மணி நேரம் சட்டப்பூர்வ வேலை நேரம்; "les congés payés" = சம்பளத்துடன் விடுமுறை (ஆண்டுக்கு 5 வாரம்).'
    ],
    vocabulary: [
      { emoji: '🧑‍💼', fr: 'un(e) collègue', ta: 'சக ஊழியர்' },
      { emoji: '👔', fr: 'le patron / le chef', ta: 'முதலாளி / மேலாளர்' },
      { emoji: '📊', fr: 'une réunion', ta: 'கூட்டம்' },
      { emoji: '🖥️', fr: 'le bureau', ta: 'அலுவலகம் / மேசை' },
      { emoji: '🕘', fr: 'les horaires de travail', ta: 'பணி நேரம்' },
      { emoji: '💶', fr: 'le salaire', ta: 'சம்பளம்' },
      { emoji: '🏖️', fr: 'les congés', ta: 'விடுமுறை' },
      { emoji: '🏠', fr: 'le télétravail', ta: 'வீட்டிலிருந்து வேலை' }
    ],
    quiz: [
      { question: '"une réunion" —', options: ['சம்பளம்', 'கூட்டம்', 'விடுமுறை'], answer: 1 },
      { question: '"le télétravail" —', options: ['தொலைபேசி வேலை', 'வீட்டிலிருந்து வேலை', 'இரவு வேலை'], answer: 1 },
      { question: '"un collègue" —', options: ['சக ஊழியர்', 'வாடிக்கையாளர்', 'முதலாளி'], answer: 0 }
    ]
  },
  {
    id: 42,
    cover: '🏨',
    title: 'ஹோட்டலும் முன்பதிவும்',
    french: 'Hôtel et réservation',
    description: 'அறை முன்பதிவு, வரவேற்பில் பேசுதல்.',
    explanation: [
      'முன்பதிவு: "Je voudrais réserver une chambre pour deux nuits." "une chambre simple / double", "avec salle de bains".',
      'வரவேற்பில்: "J’ai une réservation au nom de Kumar." "Le petit-déjeuner est compris ?" (காலை உணவு அடங்குமா?) "À quelle heure faut-il libérer la chambre ?"',
      'பிரச்சினை: "La climatisation ne marche pas." "Il n’y a pas de serviettes."'
    ],
    vocabulary: [
      { emoji: '🛎️', fr: 'la réception', ta: 'வரவேற்பு' },
      { emoji: '🛏️', fr: 'une chambre double', ta: 'இருவர் அறை' },
      { emoji: '🔑', fr: 'la clé de la chambre', ta: 'அறைச் சாவி' },
      { emoji: '📅', fr: 'réserver pour deux nuits', ta: 'இரண்டு இரவுகளுக்கு முன்பதிவு' },
      { emoji: '🥐', fr: 'le petit-déjeuner compris', ta: 'காலை உணவு அடங்கியது' },
      { emoji: '🧳', fr: 'les bagages', ta: 'பயணப் பைகள்' },
      { emoji: '❄️', fr: 'la climatisation', ta: 'குளிரூட்டி (AC)' },
      { emoji: '🧾', fr: 'la note', ta: 'ஹோட்டல் பில்' }
    ],
    quiz: [
      { question: '"Le petit-déjeuner est compris ?" —', options: ['காலை உணவு எங்கே?', 'காலை உணவு அடங்குமா?', 'காலை உணவு எப்போது?'], answer: 1 },
      { fr: 'Une chambre pour deux personnes —', question: 'இருவர் அறை —', options: ['une chambre simple', 'une chambre double', 'une suite'], answer: 1 },
      { question: '"la réception" —', options: ['வரவேற்பு', 'உணவகம்', 'லிஃப்ட்'], answer: 0 }
    ]
  },
  {
    id: 43,
    cover: '🏦',
    title: 'வங்கியும் பணமும்',
    french: 'Banque et argent',
    description: 'கணக்கு, அட்டை, பணம் எடுத்தல், அனுப்புதல்.',
    explanation: [
      'வங்கியில்: "Je voudrais ouvrir un compte." (கணக்குத் திறக்க). பிரான்ஸில் "un RIB" = வங்கிக் கணக்கு விவரம் (வாடகை, சம்பளத்துக்குத் தேவை).',
      'பணம்: retirer de l’argent (பணம் எடுத்தல்), déposer (செலுத்துதல்), faire un virement (பணப் பரிமாற்றம்), payer en espèces / par carte.',
      'பணச் சொற்கள்: les espèces / le liquide (ரொக்கம்), la monnaie (சில்லறை), un billet (நோட்டு), une pièce (நாணயம்).'
    ],
    vocabulary: [
      { emoji: '🏧', fr: 'le distributeur (DAB)', ta: 'பணம் எடுக்கும் இயந்திரம் (ATM)' },
      { emoji: '💳', fr: 'la carte bancaire', ta: 'வங்கி அட்டை' },
      { emoji: '📒', fr: 'un compte bancaire', ta: 'வங்கிக் கணக்கு' },
      { emoji: '💸', fr: 'faire un virement', ta: 'பணம் அனுப்புதல்' },
      { emoji: '💵', fr: 'les espèces', ta: 'ரொக்கப் பணம்' },
      { emoji: '🪙', fr: 'la monnaie', ta: 'சில்லறை' },
      { emoji: '🔢', fr: 'le code secret', ta: 'PIN எண்' },
      { emoji: '📈', fr: 'le taux de change', ta: 'நாணய மாற்று விகிதம்' }
    ],
    quiz: [
      { question: '"retirer de l’argent" —', options: ['பணம் செலுத்துதல்', 'பணம் எடுத்தல்', 'பணம் கடன் வாங்குதல்'], answer: 1 },
      { question: '"Vous avez de la monnaie ?" —', options: ['உங்களிடம் சில்லறை இருக்கிறதா?', 'உங்களிடம் அட்டை இருக்கிறதா?', 'உங்களுக்குப் பணம் வேண்டுமா?'], answer: 0 },
      { question: 'ATM —', options: ['le guichet', 'le distributeur', 'le compte'], answer: 1 }
    ]
  },
  {
    id: 44,
    cover: '🗃️',
    title: 'பிரெஞ்சு நிர்வாகம்',
    french: 'Administration française',
    description: 'ஆவணங்கள், படிவங்கள், அலுவலகங்கள்.',
    explanation: [
      'பிரான்ஸில் பல ஆவணங்கள் தேவை: un titre de séjour (தங்கும் அனுமதி), une pièce d’identité (அடையாள அட்டை), un justificatif de domicile (முகவரிச் சான்று).',
      'அலுவலகங்கள்: la préfecture (தங்கும் அனுமதி, விசா), la mairie (பிறப்பு/திருமணச் சான்று), la CAF (குடும்ப உதவித்தொகை), l’Assurance maladie (சுகாதாரக் காப்பீடு).',
      'படிவம் நிரப்ப: "remplir un formulaire", "prendre rendez-vous en ligne", "signer ici", "Il manque un document."'
    ],
    vocabulary: [
      { emoji: '🛂', fr: 'le titre de séjour', ta: 'தங்கும் அனுமதி' },
      { emoji: '🪪', fr: 'la pièce d’identité', ta: 'அடையாள ஆவணம்' },
      { emoji: '🏠', fr: 'le justificatif de domicile', ta: 'முகவரிச் சான்று' },
      { emoji: '📝', fr: 'remplir un formulaire', ta: 'படிவம் நிரப்புதல்' },
      { emoji: '✍️', fr: 'la signature', ta: 'கையொப்பம்' },
      { emoji: '🏛️', fr: 'la préfecture', ta: 'மாவட்ட நிர்வாக அலுவலகம்' },
      { emoji: '📎', fr: 'une photocopie', ta: 'நகல்' },
      { emoji: '⏳', fr: 'le délai', ta: 'கால அவகாசம்' }
    ],
    quiz: [
      { question: '"remplir un formulaire" —', options: ['படிவம் நிரப்புதல்', 'படிவம் அனுப்புதல்', 'படிவம் கிழித்தல்'], answer: 0 },
      { fr: 'Où demander un titre de séjour ?', question: 'தங்கும் அனுமதிக்கு எங்கே?', options: ['à la poste', 'à la préfecture', 'à la banque'], answer: 1 },
      { question: '"Il manque un document" —', options: ['ஒரு ஆவணம் அதிகம்', 'ஒரு ஆவணம் குறைகிறது', 'ஆவணம் சரி'], answer: 1 }
    ]
  },
  {
    id: 45,
    cover: '📞',
    title: 'தொலைபேசியும் தொடர்பும்',
    french: 'Téléphone et communication',
    description: 'அழைத்தல், செய்தி அனுப்புதல், தொலைபேசி உரையாடல்.',
    explanation: [
      'தொலைபேசியில் தொடங்க: "Allô ? Bonjour, c’est Arun." அலுவலகத்தில்: "Je voudrais parler à Madame Martin, s’il vous plaît."',
      'பதில்கள்: "Ne quittez pas" (லைனில் இருங்கள்), "Je vous la passe" (இணைக்கிறேன்), "Elle est en ligne" (வேறு அழைப்பில் உள்ளார்), "Vous pouvez laisser un message ?"',
      'வினைகள்: appeler / téléphoner à (அழைத்தல்), rappeler (திரும்ப அழைத்தல்), raccrocher (துண்டித்தல்), envoyer un SMS / un mail.'
    ],
    vocabulary: [
      { emoji: '📱', fr: 'le portable', ta: 'கைப்பேசி' },
      { emoji: '☎️', fr: 'Allô ?', ta: 'ஹலோ? (தொலைபேசியில்)' },
      { emoji: '⏸️', fr: 'Ne quittez pas.', ta: 'லைனில் இருங்கள்.' },
      { emoji: '🔁', fr: 'Je vous rappelle.', ta: 'நான் உங்களைத் திரும்ப அழைக்கிறேன்.' },
      { emoji: '💬', fr: 'envoyer un SMS', ta: 'குறுஞ்செய்தி அனுப்புதல்' },
      { emoji: '📧', fr: 'un mail / un courriel', ta: 'மின்னஞ்சல்' },
      { emoji: '📴', fr: 'raccrocher', ta: 'அழைப்பைத் துண்டித்தல்' },
      { emoji: '🔋', fr: 'Je n’ai plus de batterie.', ta: 'என் பேட்டரி தீர்ந்துவிட்டது.' }
    ],
    quiz: [
      { question: '"Ne quittez pas" —', options: ['போகாதீர்கள்', 'லைனில் இருங்கள்', 'துண்டியுங்கள்'], answer: 1 },
      { question: '"rappeler" —', options: ['நினைவுபடுத்துதல் / திரும்ப அழைத்தல்', 'துண்டித்தல்', 'செய்தி அனுப்புதல்'], answer: 0 },
      { fr: 'Le premier mot au téléphone —', question: 'தொலைபேசியில் முதல் சொல் —', options: ['Salut !', 'Allô ?', 'Voilà !'], answer: 1 }
    ]
  },
  {
    id: 46,
    cover: '💻',
    title: 'தொழில்நுட்பமும் இணையமும்',
    french: 'Technologie et Internet',
    description: 'கணினி, இணையம், செயலிகள்.',
    explanation: [
      'சாதனங்கள்: un ordinateur (portable), une tablette, un smartphone, une imprimante. இணையம்: Internet (கட்டுரை இல்லாமல்), le wifi, un site web, une application (une appli).',
      'செயல்கள்: se connecter (உள்நுழைதல்), télécharger (பதிவிறக்குதல்), cliquer, envoyer, enregistrer (சேமித்தல்), chercher sur Internet.',
      'பாதுகாப்பு: le mot de passe (கடவுச்சொல்), l’identifiant (பயனர் பெயர்), "Mon ordinateur ne marche plus !"'
    ],
    vocabulary: [
      { emoji: '💻', fr: 'un ordinateur portable', ta: 'மடிக்கணினி' },
      { emoji: '📲', fr: 'une application', ta: 'செயலி' },
      { emoji: '📶', fr: 'le wifi', ta: 'வைஃபை' },
      { emoji: '⬇️', fr: 'télécharger', ta: 'பதிவிறக்குதல்' },
      { emoji: '🔐', fr: 'le mot de passe', ta: 'கடவுச்சொல்' },
      { emoji: '🖱️', fr: 'cliquer sur le lien', ta: 'இணைப்பைக் கிளிக் செய்தல்' },
      { emoji: '💾', fr: 'enregistrer un fichier', ta: 'கோப்பைச் சேமித்தல்' },
      { emoji: '🖨️', fr: 'une imprimante', ta: 'அச்சுப்பொறி' }
    ],
    quiz: [
      { question: '"le mot de passe" —', options: ['பயனர் பெயர்', 'கடவுச்சொல்', 'மின்னஞ்சல்'], answer: 1 },
      { question: '"télécharger" —', options: ['பதிவிறக்குதல்', 'அச்சிடுதல்', 'நீக்குதல்'], answer: 0 },
      { question: 'Je cherche l’information ___ Internet.', options: ['sur', 'dans', 'à'], answer: 0 }
    ]
  },
  {
    id: 47,
    cover: '⚽',
    title: 'விளையாட்டுகளும் உடற்பயிற்சியும்',
    french: 'Sports et activités physiques',
    description: 'விளையாட்டுகள், போட்டிகள், உடல்நலம்.',
    explanation: [
      'jouer à + அணி விளையாட்டு (jouer au foot, au basket, au badminton); faire de + தனி விளையாட்டு (faire du vélo, de la natation, de la course).',
      'போட்டி: un match, une équipe (அணி), un joueur (வீரர்), gagner (வெல்லுதல்), perdre (தோற்றல்), un but (கோல்), le score.',
      'உடல்நலம்: "Je fais du sport trois fois par semaine pour rester en forme." "Je vais à la salle de sport." (ஜிம்)'
    ],
    vocabulary: [
      { emoji: '⚽', fr: 'jouer au football', ta: 'கால்பந்து விளையாடுதல்' },
      { emoji: '🏸', fr: 'jouer au badminton', ta: 'பேட்மிண்டன் விளையாடுதல்' },
      { emoji: '🏊', fr: 'faire de la natation', ta: 'நீச்சல்' },
      { emoji: '🏃', fr: 'faire de la course à pied', ta: 'ஓட்டப் பயிற்சி' },
      { emoji: '🏋️', fr: 'la salle de sport', ta: 'உடற்பயிற்சிக் கூடம்' },
      { emoji: '👥', fr: 'une équipe', ta: 'அணி' },
      { emoji: '🏆', fr: 'gagner le match', ta: 'போட்டியில் வெல்லுதல்' },
      { emoji: '🥅', fr: 'marquer un but', ta: 'கோல் அடித்தல்' }
    ],
    quiz: [
      { question: 'Je fais ___ vélo.', options: ['du', 'au', 'de la'], answer: 0 },
      { question: 'Ils jouent ___ basket.', options: ['du', 'au', 'de'], answer: 1 },
      { question: '"perdre" —', options: ['வெல்லுதல்', 'தோற்றல்', 'விளையாடுதல்'], answer: 1 }
    ]
  },
  {
    id: 48,
    cover: '🥰',
    title: 'உணர்ச்சிகள்',
    french: 'Émotions et sentiments',
    description: 'மகிழ்ச்சி, சோகம், கோபம், பயம், ஆச்சரியம்.',
    explanation: [
      'être + உணர்வுப் பெயரடை (adjectif): "Je suis content(e) / triste / fâché(e) / surpris(e)." பெயரடை பாலுக்கு ஏற்ப மாறும்.',
      'avoir + பெயர்ச்சொல்: avoir peur (பயம்), avoir honte (வெட்கம்), avoir de la chance (அதிர்ஷ்டம்).',
      'காரணம் சொல்ல: "Je suis heureux parce que j’ai réussi mon examen." "Ça me rend triste." (இது என்னைச் சோகமாக்குகிறது).'
    ],
    vocabulary: [
      { emoji: '😀', fr: 'content(e) / heureux(-se)', ta: 'மகிழ்ச்சி' },
      { emoji: '😢', fr: 'triste', ta: 'சோகம்' },
      { emoji: '😡', fr: 'fâché(e) / en colère', ta: 'கோபம்' },
      { emoji: '😲', fr: 'surpris(e)', ta: 'ஆச்சரியம்' },
      { emoji: '😱', fr: 'avoir peur', ta: 'பயப்படுதல்' },
      { emoji: '😳', fr: 'avoir honte', ta: 'வெட்கப்படுதல்' },
      { emoji: '😰', fr: 'stressé(e)', ta: 'மன அழுத்தம்' },
      { emoji: '😌', fr: 'calme / détendu(e)', ta: 'அமைதியான' }
    ],
    quiz: [
      { question: '"Elle est fâchée" —', options: ['அவள் மகிழ்ச்சியாக இருக்கிறாள்', 'அவள் கோபமாக இருக்கிறாள்', 'அவள் சோர்வாக இருக்கிறாள்'], answer: 1 },
      { fr: '« J’ai peur » — la bonne phrase —', question: '"பயப்படுகிறேன்" —', options: ['Je suis peur.', 'J’ai peur.', 'Je fais peur.'], answer: 1 },
      { question: 'Marie est très ___ . (surpris)', options: ['surpris', 'surprise', 'surprises'], answer: 1 }
    ]
  },
  {
    id: 49,
    cover: '🤝',
    title: 'சமூக உறவுகள்',
    french: 'Relations sociales',
    description: 'நண்பர்கள், அண்டை வீட்டார், சந்திப்புகள்.',
    explanation: [
      'உறவுகள்: un(e) ami(e), un copain / une copine (நண்பர் — அல்லது காதலர்!), un voisin (அண்டை வீட்டார்), une connaissance (தெரிந்தவர்).',
      'வினைகள்: rencontrer (சந்தித்தல்), se faire des amis (நண்பர்களை உருவாக்குதல்), s’entendre bien avec (நன்றாகப் பழகுதல்), se disputer (சண்டையிடுதல்).',
      'பிரான்ஸில் "la bise" (கன்னத்தில் முத்தமிட்டு வாழ்த்துதல்) நண்பர்களிடையே பொதுவானது; அலுவலகத்தில் கைகுலுக்குதல் (serrer la main).'
    ],
    vocabulary: [
      { emoji: '🧑‍🤝‍🧑', fr: 'un copain / une copine', ta: 'நண்பன் / நண்பி' },
      { emoji: '🏘️', fr: 'les voisins', ta: 'அண்டை வீட்டார்' },
      { emoji: '👋', fr: 'rencontrer quelqu’un', ta: 'ஒருவரைச் சந்தித்தல்' },
      { emoji: '😊', fr: 'Je m’entends bien avec lui.', ta: 'நான் அவனுடன் நன்றாகப் பழகுகிறேன்.' },
      { emoji: '😤', fr: 'se disputer', ta: 'சண்டையிடுதல்' },
      { emoji: '😘', fr: 'faire la bise', ta: 'கன்ன முத்த வாழ்த்து' },
      { emoji: '🤝', fr: 'serrer la main', ta: 'கைகுலுக்குதல்' },
      { emoji: '💌', fr: 'garder le contact', ta: 'தொடர்பில் இருத்தல்' }
    ],
    quiz: [
      { question: '"les voisins" —', options: ['உறவினர்கள்', 'அண்டை வீட்டார்', 'சக ஊழியர்கள்'], answer: 1 },
      { question: '"se disputer" —', options: ['சண்டையிடுதல்', 'விவாதித்தல் (நட்பாக)', 'சந்தித்தல்'], answer: 0 },
      { fr: 'La salutation habituelle au bureau —', question: 'அலுவலகத்தில் பொதுவான வாழ்த்து —', options: ['faire la bise', 'serrer la main', 'faire un câlin'], answer: 1 }
    ]
  },
  {
    id: 50,
    cover: '🌱',
    title: 'சுற்றுச்சூழல்',
    french: 'Environnement',
    description: 'இயற்கை, மாசு, மறுசுழற்சி.',
    explanation: [
      'இயற்கை: la nature, la forêt, la mer, la rivière, la montagne, les animaux, les plantes.',
      'பிரச்சினைகள்: la pollution (மாசு), le réchauffement climatique (புவி வெப்பமயமாதல்), les déchets (கழிவுகள்), le plastique.',
      'நல்ல பழக்கங்கள்: trier les déchets (கழிவுகளைப் பிரித்தல்), recycler, économiser l’eau / l’énergie, prendre les transports en commun.'
    ],
    vocabulary: [
      { emoji: '🌳', fr: 'la forêt', ta: 'காடு' },
      { emoji: '🏭', fr: 'la pollution', ta: 'மாசு' },
      { emoji: '🌡️', fr: 'le réchauffement climatique', ta: 'புவி வெப்பமயமாதல்' },
      { emoji: '♻️', fr: 'recycler', ta: 'மறுசுழற்சி செய்தல்' },
      { emoji: '🗑️', fr: 'trier les déchets', ta: 'கழிவுகளைப் பிரித்தல்' },
      { emoji: '💧', fr: 'économiser l’eau', ta: 'தண்ணீரைச் சேமித்தல்' },
      { emoji: '☀️', fr: 'l’énergie solaire', ta: 'சூரிய ஆற்றல்' },
      { emoji: '🛍️', fr: 'le sac en plastique', ta: 'பிளாஸ்டிக் பை' }
    ],
    quiz: [
      { question: '"les déchets" —', options: ['கழிவுகள்', 'மரங்கள்', 'ஆறுகள்'], answer: 0 },
      { question: '"le réchauffement climatique" —', options: ['குளிர்காலம்', 'புவி வெப்பமயமாதல்', 'மழைக்காலம்'], answer: 1 },
      { fr: 'Économiser l’eau en français —', question: 'தண்ணீரைச் சேமித்தல் —', options: ['gaspiller l’eau', 'économiser l’eau', 'boire l’eau'], answer: 1 }
    ]
  },
  {
    id: 51,
    cover: '🏛️',
    title: 'பொதுச் சேவைகள்',
    french: 'Services publics',
    description: 'அஞ்சல், காவல், மருத்துவமனை, போக்குவரத்து.',
    explanation: [
      'பொதுச் சேவைகள்: la poste, la police / la gendarmerie, les pompiers (தீயணைப்பு), l’hôpital, l’école publique, les transports en commun.',
      'அவசர எண்கள் (பிரான்ஸ்): 15 (SAMU — மருத்துவ அவசரம்), 17 (காவல்), 18 (தீயணைப்பு), 112 (ஐரோப்பிய அவசர எண்).',
      'அஞ்சலகத்தில்: "Je voudrais envoyer ce colis en Inde." "un timbre" (அஞ்சல் தலை), "une lettre recommandée" (பதிவுத் தபால்).'
    ],
    vocabulary: [
      { emoji: '👮', fr: 'le commissariat de police', ta: 'காவல் நிலையம்' },
      { emoji: '🚒', fr: 'les pompiers', ta: 'தீயணைப்புப் படையினர்' },
      { emoji: '🚑', fr: 'le SAMU (15)', ta: 'அவசர மருத்துவ சேவை' },
      { emoji: '📦', fr: 'envoyer un colis', ta: 'பார்சல் அனுப்புதல்' },
      { emoji: '✉️', fr: 'un timbre', ta: 'அஞ்சல் தலை' },
      { emoji: '🚍', fr: 'les transports en commun', ta: 'பொதுப் போக்குவரத்து' },
      { emoji: '🎫', fr: 'le guichet', ta: 'கவுண்டர்' },
      { emoji: '🚨', fr: 'Au secours !', ta: 'காப்பாற்றுங்கள்!' }
    ],
    quiz: [
      { fr: 'Le numéro des pompiers en France —', question: 'பிரான்ஸில் தீயணைப்பு எண் —', options: ['15', '17', '18'], answer: 2 },
      { question: '"un timbre" —', options: ['அஞ்சல் தலை', 'கடிதம்', 'முகவரி'], answer: 0 },
      { question: '"Au secours !" —', options: ['வணக்கம்!', 'காப்பாற்றுங்கள்!', 'நன்றி!'], answer: 1 }
    ]
  },
  {
    id: 52,
    cover: '⚠️',
    title: 'சம்பவங்களும் பிரச்சினைகளும்',
    french: 'Incidents et problèmes',
    description: 'தொலைத்தல், திருட்டு, விபத்து, பழுது.',
    explanation: [
      'பிரச்சினையைச் சொல்ல (passé composé): "J’ai perdu mon portefeuille." "On m’a volé mon téléphone." "J’ai raté mon train."',
      'பழுது: "Ça ne marche pas." "La machine est en panne." "Il y a une fuite d’eau." (தண்ணீர் கசிவு)',
      'உதவி கேட்க: "Pouvez-vous m’aider ?" "Je voudrais porter plainte." (புகார் அளிக்க) "Où sont les objets trouvés ?" (தொலைந்த பொருட்கள் அலுவலகம்)'
    ],
    vocabulary: [
      { emoji: '👛', fr: 'J’ai perdu mon portefeuille.', ta: 'என் பணப்பையைத் தொலைத்துவிட்டேன்.' },
      { emoji: '🦹', fr: 'On m’a volé mon sac.', ta: 'என் பையைத் திருடிவிட்டார்கள்.' },
      { emoji: '🚗💥', fr: 'un accident', ta: 'விபத்து' },
      { emoji: '🔧', fr: 'en panne', ta: 'பழுதான' },
      { emoji: '🚰', fr: 'une fuite d’eau', ta: 'தண்ணீர் கசிவு' },
      { emoji: '🚉', fr: 'J’ai raté le train.', ta: 'ரயிலைத் தவறவிட்டேன்.' },
      { emoji: '📝', fr: 'porter plainte', ta: 'புகார் அளித்தல்' },
      { emoji: '🧳', fr: 'les objets trouvés', ta: 'கண்டெடுத்த பொருட்கள் அலுவலகம்' }
    ],
    quiz: [
      { question: '"La voiture est en panne" —', options: ['கார் புதியது', 'கார் பழுதாகியுள்ளது', 'கார் வேகமானது'], answer: 1 },
      { question: '"J’ai raté le bus" —', options: ['பேருந்தைப் பிடித்தேன்', 'பேருந்தைத் தவறவிட்டேன்', 'பேருந்தில் ஏறினேன்'], answer: 1 },
      { fr: 'Au commissariat, pour signaler un problème —', question: 'காவல் நிலையத்தில் புகார் அளிக்க —', options: ['porter plainte', 'porter un sac', 'faire la queue'], answer: 0 }
    ]
  },
  {
    id: 53,
    cover: '🎉',
    title: 'அழைப்புகளும் நிகழ்வுகளும்',
    french: 'Invitations et événements',
    description: 'அழைத்தல், ஏற்றல், மறுத்தல், கொண்டாட்டங்கள்.',
    explanation: [
      'அழைக்க: "Tu veux venir à ma fête samedi ?" "Ça te dit d’aller au cinéma ?" (சினிமாவுக்குப் போகலாமா?) "Je t’invite !" (நான் செலவு செய்கிறேன்!)',
      'ஏற்க: "Avec plaisir !" "Volontiers !" "Bonne idée !" மறுக்க: "Désolé(e), je ne peux pas, je suis occupé(e)." "C’est dommage !"',
      'நிகழ்வுகள்: un anniversaire, un mariage, une soirée, une fête, un pot de départ (பிரியாவிடை விருந்து). வாழ்த்து: "Joyeux anniversaire !", "Félicitations !"'
    ],
    vocabulary: [
      { emoji: '💌', fr: 'une invitation', ta: 'அழைப்பிதழ்' },
      { emoji: '🎂', fr: 'Joyeux anniversaire !', ta: 'பிறந்தநாள் வாழ்த்துகள்!' },
      { emoji: '💍', fr: 'un mariage', ta: 'திருமணம்' },
      { emoji: '🥳', fr: 'une soirée', ta: 'மாலை விருந்து' },
      { emoji: '👍', fr: 'Avec plaisir !', ta: 'மகிழ்ச்சியுடன்!' },
      { emoji: '🙏', fr: 'Désolé, je ne peux pas.', ta: 'மன்னிக்கவும், என்னால் முடியாது.' },
      { emoji: '🎊', fr: 'Félicitations !', ta: 'வாழ்த்துகள்!' },
      { emoji: '🪔', fr: 'fêter Diwali', ta: 'தீபாவளி கொண்டாடுதல்' }
    ],
    quiz: [
      { fr: 'Pour accepter une invitation —', question: 'அழைப்பை ஏற்க —', options: ['C’est dommage.', 'Avec plaisir !', 'Je suis occupé.'], answer: 1 },
      { question: '"Ça te dit de venir ?" —', options: ['வர விருப்பமா?', 'நீ வந்தாயா?', 'நீ எப்போது வருவாய்?'], answer: 0 },
      { fr: 'Ce qu’on dit à un mariage —', question: 'திருமணத்தில் சொல்வது —', options: ['Joyeux anniversaire !', 'Félicitations !', 'Bon voyage !'], answer: 1 }
    ]
  }
];

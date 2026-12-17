// Unités de compréhension des écrits A1. BROUILLON : à faire relire par un enseignant de FLE tamoulophone.
// Documents originaux rédigés pour l'application (pas de sujets officiels). Format : voir ../../skill-catalog.js.
export default [
  {
    id: 1,
    title: { fr: 'Un message d’une amie', ta: 'தோழியின் குறுஞ்செய்தி' },
    intro: 'ஒரு குறுஞ்செய்தியைப் படித்து, யார், எப்போது, எங்கே, ஏன் என்பதைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'அனிதா தன் தோழி மரீக்கு ஒரு குறுஞ்செய்தி அனுப்புகிறாள். அதைப் படித்துக் கேள்விகளுக்குப் பதிலளியுங்கள்.',
    document: {
      kind: 'SMS',
      title: '',
      paragraphs: [
        'Coucou Marie ! Ce soir, je fais un repas tamoul chez moi pour mon anniversaire. 🎂',
        'Tu es libre ? Rendez-vous à 19 h 30, 12 rue des Lilas, 3e étage.',
        'Pas besoin d’apporter de cadeau, viens seulement avec ton sourire ! Réponds-moi avant 17 h. Bisous, Anita'
      ]
    },
    glossary: [
      { fr: 'coucou', ta: 'ஹாய் (நண்பர்களுக்கிடையே)' },
      { fr: 'un repas', ta: 'ஒரு உணவு, விருந்து' },
      { fr: 'un anniversaire', ta: 'பிறந்தநாள்' },
      { fr: 'libre', ta: 'ஓய்வாக, வேலை இல்லாமல்' },
      { fr: 'le 3e étage', ta: 'மூன்றாம் மாடி' },
      { fr: 'un cadeau', ta: 'பரிசு' }
    ],
    questions: [
      { fr: 'Pourquoi Anita fait-elle un repas ?', ta: 'அனிதா ஏன் விருந்து வைக்கிறாள்?', options: ['Pour son anniversaire', 'Pour un mariage', 'Pour Noël'], answer: 0, explanation: '"pour mon anniversaire" = என் பிறந்தநாளுக்காக.' },
      { fr: 'À quelle heure est le rendez-vous ?', ta: 'சந்திப்பு எத்தனை மணிக்கு?', options: ['17 h', '19 h 30', '12 h'], answer: 1, explanation: '"Rendez-vous à 19 h 30" = இரவு 7.30 மணி.' },
      { fr: 'À quel étage habite Anita ?', ta: 'அனிதா எந்த மாடியில் வசிக்கிறாள்?', options: ['Au 1er étage', 'Au 3e étage', 'Au 12e étage'], answer: 1, explanation: '"3e étage" = மூன்றாம் மாடி; 12 என்பது வீட்டு எண்.' },
      { fr: 'Qu’est-ce que Marie doit apporter ?', ta: 'மரீ என்ன கொண்டு வர வேண்டும்?', options: ['Un cadeau', 'Un gâteau', 'Rien'], answer: 2, explanation: '"Pas besoin d’apporter de cadeau" = பரிசு தேவையில்லை: ஒன்றும் கொண்டு வர வேண்டாம்.' },
      { fr: 'Avant quelle heure Marie doit-elle répondre ?', ta: 'மரீ எத்தனை மணிக்கு முன் பதிலளிக்க வேண்டும்?', options: ['Avant 17 h', 'Avant 19 h 30', 'Avant midi'], answer: 0, explanation: '"Réponds-moi avant 17 h" = மாலை 5 மணிக்கு முன்.' }
    ]
  },
  {
    id: 2,
    title: { fr: 'Les horaires de la piscine', ta: 'நீச்சல் குளத்தின் நேர அட்டவணை' },
    intro: 'ஒரு பொது அறிவிப்பைப் படித்து, திறந்திருக்கும் நாட்கள், நேரங்கள், கட்டணங்கள் ஆகியவற்றைக் கண்டுபிடியுங்கள்.',
    situation: 'நகராட்சி நீச்சல் குளத்தின் வாசலில் இந்த அறிவிப்பு ஒட்டப்பட்டுள்ளது. அதைப் படித்துக் கேள்விகளுக்குப் பதிலளியுங்கள்.',
    document: {
      kind: 'Affiche',
      title: 'Piscine municipale – Horaires',
      paragraphs: [
        'Du lundi au vendredi : de 12 h à 14 h et de 17 h à 20 h.',
        'Samedi : de 9 h à 18 h. Dimanche : de 9 h à 13 h.',
        'Fermée le 1er mai et le 25 décembre.',
        'Tarifs : adulte 4 €, enfant (moins de 12 ans) 2 €. Le bonnet de bain est obligatoire.'
      ]
    },
    glossary: [
      { fr: 'les horaires', ta: 'நேர அட்டவணை' },
      { fr: 'fermé(e)', ta: 'மூடப்பட்டது' },
      { fr: 'les tarifs', ta: 'கட்டணங்கள்' },
      { fr: 'moins de 12 ans', ta: '12 வயதுக்குக் குறைவான' },
      { fr: 'le bonnet de bain', ta: 'நீச்சல் தொப்பி' },
      { fr: 'obligatoire', ta: 'கட்டாயம்' }
    ],
    questions: [
      { fr: 'Le mardi, la piscine ouvre à quelle heure le matin ?', ta: 'செவ்வாய்க்கிழமை காலையில் நீச்சல் குளம் எத்தனை மணிக்குத் திறக்கிறது?', options: ['À 9 h', 'Elle n’ouvre pas le matin', 'À 8 h'], answer: 1, explanation: 'வார நாட்களில் 12 மணி (மதியம்) முதல் மட்டும்: காலையில் திறப்பதில்லை.' },
      { fr: 'Le dimanche, la piscine ferme à quelle heure ?', ta: 'ஞாயிற்றுக்கிழமை எத்தனை மணிக்கு மூடுகிறது?', options: ['13 h', '18 h', '20 h'], answer: 0, explanation: '"Dimanche : de 9 h à 13 h" = மதியம் 1 மணிக்கு மூடுகிறது.' },
      { fr: 'Combien paie un enfant de 8 ans ?', ta: '8 வயதுக் குழந்தை எவ்வளவு செலுத்த வேண்டும்?', options: ['4 €', '2 €', 'C’est gratuit'], answer: 1, explanation: '12 வயதுக்குக் குறைவு → "enfant 2 €".' },
      { fr: 'Qu’est-ce qui est obligatoire ?', ta: 'எது கட்டாயம்?', options: ['Le bonnet de bain', 'Une carte d’identité', 'Une serviette'], answer: 0, explanation: '"Le bonnet de bain est obligatoire" = நீச்சல் தொப்பி கட்டாயம்.' },
      { fr: 'La piscine est-elle ouverte le 25 décembre ?', ta: 'டிசம்பர் 25 அன்று நீச்சல் குளம் திறந்திருக்குமா?', options: ['Oui, le matin', 'Non, elle est fermée', 'Oui, toute la journée'], answer: 1, explanation: '"Fermée le 1er mai et le 25 décembre" = மூடப்பட்டிருக்கும்.' }
    ]
  },
  {
    id: 3,
    title: { fr: 'Le menu du restaurant', ta: 'உணவகத்தின் உணவுப் பட்டியல்' },
    intro: 'ஓர் உணவகத்தின் இன்றைய உணவுப் பட்டியலைப் படித்து, உணவுகள், விலைகள், நிபந்தனைகள் ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'ஓர் உணவகத்தின் வாசலில் கரும்பலகையில் இன்றைய மதிய உணவுப் பட்டியல் எழுதப்பட்டுள்ளது. அதைப் படித்துக் கேள்விகளுக்குப் பதிலளியுங்கள்.',
    document: {
      kind: 'Menu',
      title: 'Menu du jour – 14,50 €',
      paragraphs: [
        'Entrée : salade de tomates ou soupe de légumes.',
        'Plat : poulet rôti avec des frites ou poisson avec du riz. Plat végétarien : curry de légumes.',
        'Dessert : tarte aux pommes ou fruit de saison.',
        'Le menu est servi uniquement le midi, du lundi au vendredi. Café offert !'
      ]
    },
    glossary: [
      { fr: 'le menu du jour', ta: 'இன்றைய உணவுப் பட்டியல் (நிலையான விலை)' },
      { fr: 'une entrée', ta: 'முதல் உணவு' },
      { fr: 'un plat', ta: 'முதன்மை உணவு' },
      { fr: 'végétarien', ta: 'சைவ' },
      { fr: 'uniquement le midi', ta: 'மதியம் மட்டும்' },
      { fr: 'offert', ta: 'இலவசமாகக் கொடுக்கப்படும்' }
    ],
    questions: [
      { fr: 'Combien coûte le menu du jour ?', ta: 'இன்றைய உணவுப் பட்டியல் என்ன விலை?', options: ['14,50 €', '15,40 €', '4,50 €'], answer: 0, explanation: 'தலைப்பில் உள்ளது: 14,50 €.' },
      { fr: 'Quel plat est végétarien ?', ta: 'எந்த உணவு சைவம்?', options: ['Le poulet rôti', 'Le curry de légumes', 'Le poisson avec du riz'], answer: 1, explanation: '"Plat végétarien : curry de légumes" = காய்கறிக் கறி.' },
      { fr: 'Le samedi midi, on peut prendre ce menu ?', ta: 'சனிக்கிழமை மதியம் இந்த உணவுப் பட்டியலைப் பெறலாமா?', options: ['Oui', 'Non', 'Seulement le soir'], answer: 1, explanation: '"du lundi au vendredi" = திங்கள் முதல் வெள்ளி வரை மட்டும்: சனிக்கிழமை இல்லை.' },
      { fr: 'Qu’est-ce qui est gratuit ?', ta: 'எது இலவசம்?', options: ['Le dessert', 'Le café', 'L’entrée'], answer: 1, explanation: '"Café offert" = காபி இலவசம்.' }
    ]
  },
  {
    id: 4,
    title: { fr: 'Une annonce de chambre à louer', ta: 'வாடகைக்கு அறை: விளம்பரம்' },
    intro: 'வாடகைக்கு ஓர் அறை பற்றிய சிறிய விளம்பரத்தைப் படித்து, விலை, இடம், வசதிகள், தொடர்பு ஆகியவற்றைக் கண்டுபிடியுங்கள்.',
    situation: 'ஒரு கடையின் அறிவிப்புப் பலகையில் இந்த விளம்பரம் உள்ளது. அதைப் படித்துக் கேள்விகளுக்குப் பதிலளியுங்கள்.',
    document: {
      kind: 'Petite annonce',
      title: 'Chambre à louer',
      paragraphs: [
        'Chambre meublée de 12 m² dans un appartement calme, près de la gare.',
        'Cuisine et salle de bains à partager avec une autre personne. Internet compris.',
        'Loyer : 450 € par mois, charges comprises. Libre le 1er mars.',
        'Pas d’animaux. Contact : Sophie, par SMS au 06 45 67 89 10, après 18 h.'
      ]
    },
    glossary: [
      { fr: 'meublé(e)', ta: 'தளபாடங்களுடன்' },
      { fr: 'à partager', ta: 'பகிர்ந்துகொள்ள வேண்டிய' },
      { fr: 'le loyer', ta: 'வாடகை' },
      { fr: 'charges comprises', ta: 'கூடுதல் செலவுகள் (மின்சாரம், நீர்…) உட்பட' },
      { fr: 'libre', ta: 'காலியாக, கிடைக்கும்' },
      { fr: 'les animaux', ta: 'செல்லப் பிராணிகள்' }
    ],
    questions: [
      { fr: 'Où se trouve l’appartement ?', ta: 'வீடு எங்கே உள்ளது?', options: ['Près de la gare', 'Près de l’école', 'En centre-ville'], answer: 0, explanation: '"près de la gare" = ரயில் நிலையத்துக்கு அருகில்.' },
      { fr: 'Combien faut-il payer par mois ?', ta: 'மாதம் எவ்வளவு செலுத்த வேண்டும்?', options: ['450 € plus les charges', '450 € avec les charges', '12 €'], answer: 1, explanation: '"charges comprises" = கூடுதல் செலவுகள் உட்பட: மொத்தம் 450 €.' },
      { fr: 'Avec combien de personnes partage-t-on la cuisine ?', ta: 'சமையலறையை எத்தனை பேருடன் பகிர வேண்டும்?', options: ['Une personne', 'Deux personnes', 'Personne'], answer: 0, explanation: '"avec une autre personne" = இன்னொருவருடன்.' },
      { fr: 'Comment contacter Sophie ?', ta: 'சோஃபியை எப்படித் தொடர்புகொள்வது?', options: ['Par courriel', 'Par SMS après 18 h', 'Par téléphone le matin'], answer: 1, explanation: '"par SMS … après 18 h" = மாலை 6 மணிக்குப் பின் குறுஞ்செய்தி மூலம்.' }
    ]
  },
  {
    id: 5,
    title: { fr: 'L’emploi du temps de la semaine', ta: 'வார நேர அட்டவணை' },
    intro: 'ஒருவரின் வார நிகழ்ச்சி நிரலைப் படித்து, எந்த நாள் என்ன செய்கிறார் என்று கண்டுபிடியுங்கள்.',
    situation: 'கவிதா தன் வாராந்திர நிகழ்ச்சி நிரலைத் தொலைபேசியில் எழுதி வைத்திருக்கிறாள். அதைப் படித்துக் கேள்விகளுக்குப் பதிலளியுங்கள்.',
    document: {
      kind: 'Agenda',
      title: 'Ma semaine',
      paragraphs: [
        'Lundi : travail de 8 h à 16 h. Le soir, cours de français à 18 h 30.',
        'Mardi : travail. Rendez-vous chez le médecin à 17 h.',
        'Mercredi : jour de repos. Piscine avec les enfants à 14 h.',
        'Jeudi : travail, puis cours de français à 18 h 30.',
        'Vendredi : travail. Dîner chez Anita à 20 h.'
      ]
    },
    glossary: [
      { fr: 'un emploi du temps', ta: 'நேர அட்டவணை' },
      { fr: 'un cours', ta: 'வகுப்பு' },
      { fr: 'un rendez-vous', ta: 'சந்திப்பு (முன்பதிவு)' },
      { fr: 'un jour de repos', ta: 'ஓய்வு நாள்' },
      { fr: 'puis', ta: 'பிறகு' },
      { fr: 'un dîner', ta: 'இரவு உணவு' }
    ],
    questions: [
      { fr: 'Combien de fois par semaine Kavitha a-t-elle cours de français ?', ta: 'கவிதாவுக்கு வாரத்தில் எத்தனை முறை பிரெஞ்சு வகுப்பு?', options: ['Une fois', 'Deux fois', 'Trois fois'], answer: 1, explanation: 'திங்கள், வியாழன்: இரண்டு முறை.' },
      { fr: 'Quel jour Kavitha ne travaille pas ?', ta: 'கவிதா எந்த நாள் வேலை செய்வதில்லை?', options: ['Le lundi', 'Le mercredi', 'Le vendredi'], answer: 1, explanation: '"Mercredi : jour de repos" = புதன் ஓய்வு நாள்.' },
      { fr: 'Quand va-t-elle chez le médecin ?', ta: 'அவள் எப்போது மருத்துவரிடம் போகிறாள்?', options: ['Mardi à 17 h', 'Jeudi à 18 h 30', 'Mercredi à 14 h'], answer: 0, explanation: '"Mardi … médecin à 17 h" = செவ்வாய் மாலை 5 மணி.' },
      { fr: 'Que fait-elle vendredi soir ?', ta: 'வெள்ளிக்கிழமை மாலை அவள் என்ன செய்கிறாள்?', options: ['Elle va à la piscine', 'Elle dîne chez Anita', 'Elle a cours de français'], answer: 1, explanation: '"Dîner chez Anita à 20 h" = அனிதா வீட்டில் இரவு உணவு.' }
    ]
  },
  {
    id: 6,
    title: { fr: 'Un dialogue au café', ta: 'காபிக் கடையில் ஓர் உரையாடல்' },
    intro: 'ஓர் உரையாடலைப் படித்து, யார் என்ன கேட்கிறார்கள், எவ்வளவு செலுத்துகிறார்கள் என்பதைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'ரவியும் அவனுடைய சக ஊழியர் சோஃபியும் வேலைக்குப் பிறகு ஒரு காபிக் கடைக்குச் செல்கிறார்கள். உரையாடலைப் படியுங்கள்.',
    document: {
      kind: 'Dialogue',
      title: '',
      paragraphs: [
        'Le serveur : Bonjour ! Vous désirez ?',
        'Sophie : Un thé à la menthe, s’il vous plaît.',
        'Ravi : Pour moi, un café et un croissant.',
        'Le serveur : Désolé, nous n’avons plus de croissants. Il reste des pains au chocolat.',
        'Ravi : D’accord, un pain au chocolat, alors.',
        'Le serveur : Voilà. Ça fait six euros cinquante.',
        'Sophie : C’est moi qui paie aujourd’hui ! Je peux payer par carte ?',
        'Le serveur : Bien sûr, madame.'
      ],
      ta: [
        'பணியாளர்: வணக்கம்! உங்களுக்கு என்ன வேண்டும்?',
        'சோஃபி: ஒரு புதினா தேநீர், தயவுசெய்து.',
        'ரவி: எனக்கு ஒரு காபியும் ஒரு குரோசானும்.',
        'பணியாளர்: மன்னிக்கவும், குரோசான் தீர்ந்துவிட்டது. சாக்லேட் ரொட்டிகள் இருக்கின்றன.',
        'ரவி: சரி, அப்படியானால் ஒரு சாக்லேட் ரொட்டி.',
        'பணியாளர்: இதோ. மொத்தம் ஆறு யூரோ ஐம்பது சென்ட்.',
        'சோஃபி: இன்று நான்தான் பணம் செலுத்துகிறேன்! அட்டையால் செலுத்தலாமா?',
        'பணியாளர்: நிச்சயமாக, அம்மா.'
      ]
    },
    glossary: [
      { fr: 'Vous désirez ?', ta: 'உங்களுக்கு என்ன வேண்டும்? (கடையில், உணவகத்தில்)' },
      { fr: 'le thé à la menthe', ta: 'புதினா தேநீர்' },
      { fr: 'il reste…', ta: '… மீதம் இருக்கிறது' },
      { fr: 'un pain au chocolat', ta: 'உள்ளே சாக்லேட் உள்ள ரொட்டி' },
      { fr: 'payer par carte', ta: 'அட்டையால் பணம் செலுத்துதல்' }
    ],
    expressions: [
      { fr: 'Ça fait six euros cinquante.', ta: 'மொத்தம் 6.50 யூரோ (விலை சொல்லும் வழக்கமான முறை).' },
      { fr: 'C’est moi qui paie.', ta: 'நான்தான் பணம் செலுத்துகிறேன் (நண்பர்களுக்கு இடையே).' },
      { fr: 'Bien sûr.', ta: 'நிச்சயமாக.' }
    ],
    grammar: [
      { fr: 'ne… plus de', ta: '« nous n’avons plus de croissants » = இனி குரோசான் இல்லை (முன்பு இருந்தது, இப்போது இல்லை). எதிர்மறைக்குப் பின் des → de.' }
    ],
    questions: [
      { kind: 'info', fr: 'Qu’est-ce que Sophie commande ?', ta: 'சோஃபி என்ன கேட்கிறாள்?', options: ['Un café', 'Un thé à la menthe', 'Un croissant'], answer: 1, explanation: '« Un thé à la menthe, s’il vous plaît » என்று சோஃபி சொல்கிறாள்.' },
      { kind: 'vf', fr: 'Ravi mange un croissant.', ta: 'ரவி ஒரு குரோசான் சாப்பிடுகிறான். சரியா தவறா?', options: ['Vrai', 'Faux', 'Le texte ne le dit pas'], answer: 1, explanation: 'தவறு: குரோசான் தீர்ந்துவிட்டது; ரவி ஒரு « pain au chocolat » எடுக்கிறான்.' },
      { kind: 'nombre', fr: 'Combien coûte la commande ?', ta: 'மொத்த விலை எவ்வளவு?', options: ['5,60 €', '6,50 €', '16,50 €'], answer: 1, explanation: '« six euros cinquante » = ஆறு யூரோ ஐம்பது சென்ட் (6,50 €).' },
      { kind: 'mot', fr: 'Dans « Il reste des pains au chocolat », « il reste » veut dire…', ta: '« il reste » என்பதன் பொருள்…', options: ['il y a encore', 'il n’y a pas', 'il part'], answer: 0, explanation: '« il reste » = இன்னும் இருக்கிறது (மீதம் உள்ளது).' },
      { kind: 'info', fr: 'Qui paie ?', ta: 'யார் பணம் செலுத்துகிறார்கள்?', options: ['Ravi', 'Sophie', 'Le serveur'], answer: 1, explanation: '« C’est moi qui paie aujourd’hui ! » என்று சோஃபி சொல்கிறாள்.' },
      { kind: 'idee', fr: 'Ce dialogue raconte…', ta: 'இந்த உரையாடல் எதைப் பற்றியது?', options: ['une commande dans un café', 'un problème au travail', 'un rendez-vous chez le médecin'], answer: 0, explanation: 'இருவர் ஒரு காபிக் கடையில் பானமும் உணவும் கேட்டு, பணம் செலுத்துகிறார்கள்.' }
    ]
  },
  {
    id: 7,
    title: { fr: 'Une petite annonce : chambre à louer', ta: 'சிறு விளம்பரம்: வாடகைக்கு அறை' },
    intro: 'ஒரு வாடகை விளம்பரத்தைப் படித்து, விலை, இடம், நிபந்தனைகள் ஆகியவற்றைக் கண்டுபிடியுங்கள்.',
    situation: 'தர்ஷன் பாரிஸ் அருகே ஓர் அறை தேடுகிறான். ஓர் இணையதளத்தில் இந்த விளம்பரத்தைப் பார்க்கிறான்.',
    document: {
      kind: 'Annonce',
      title: 'Chambre meublée à louer – Montreuil',
      paragraphs: [
        'Chambre de 12 m² dans un appartement de trois pièces, au 2e étage avec ascenseur.',
        'Cuisine et salle de bain à partager avec une étudiante.',
        'Loyer : 450 € par mois, charges comprises (eau, électricité, internet).',
        'À cinq minutes à pied du métro Croix-de-Chavaux. Libre le 1er février.',
        'Non-fumeur. Pas d’animaux. Appelez Mme Garnier le soir au 06 12 34 56 78.'
      ],
      ta: [
        'மூன்று அறை வீட்டில் 12 சதுர மீட்டர் அறை, இரண்டாம் மாடியில், லிஃப்ட் உண்டு.',
        'சமையலறையும் குளியலறையும் ஒரு மாணவியுடன் பகிர்ந்துகொள்ள வேண்டும்.',
        'வாடகை: மாதம் 450 யூரோ, கூடுதல் கட்டணங்கள் உட்பட (தண்ணீர், மின்சாரம், இணையம்).',
        'Croix-de-Chavaux மெட்ரோவிலிருந்து நடந்து ஐந்து நிமிடம். பிப்ரவரி 1 முதல் கிடைக்கும்.',
        'புகைப்பவர்களுக்கு இல்லை. விலங்குகள் கூடாது. மாலையில் திருமதி கார்னியரை 06 12 34 56 78 இல் அழையுங்கள்.'
      ]
    },
    glossary: [
      { fr: 'meublé(e)', ta: 'தளபாடங்களுடன் (கட்டில், மேசை…)' },
      { fr: 'à louer', ta: 'வாடகைக்கு' },
      { fr: 'à partager', ta: 'பகிர்ந்துகொள்ள' },
      { fr: 'les charges', ta: 'கூடுதல் கட்டணங்கள் (தண்ணீர், மின்சாரம்…)' },
      { fr: 'libre', ta: 'காலியாக, கிடைக்கக்கூடியதாக' }
    ],
    expressions: [
      { fr: 'charges comprises', ta: 'கூடுதல் கட்டணங்கள் உட்பட (வாடகையில் சேர்ந்தே)' },
      { fr: 'à cinq minutes à pied', ta: 'நடந்து ஐந்து நிமிட தூரத்தில்' }
    ],
    grammar: [
      { fr: 'pas de / non-', ta: '« Pas d’animaux » = விலங்குகள் வேண்டாம்; « non-fumeur » = புகைக்காதவர். விளம்பரங்களில் வினைச்சொல் இல்லாத சுருக்க வாக்கியங்கள் அதிகம்.' }
    ],
    questions: [
      { kind: 'nombre', fr: 'Quel est le prix de la chambre ?', ta: 'அறையின் விலை என்ன?', options: ['450 € par mois', '12 € par jour', '450 € par semaine'], answer: 0, explanation: 'உரையில்: « Loyer : 450 € par mois » = மாத வாடகை 450 யூரோ.' },
      { kind: 'vf', fr: 'Il faut payer l’électricité en plus du loyer.', ta: 'வாடகையைத் தவிர மின்சாரத்துக்குத் தனியாகப் பணம் செலுத்த வேண்டும். சரியா தவறா?', options: ['Vrai', 'Faux', 'Le texte ne le dit pas'], answer: 1, explanation: 'தவறு: « charges comprises (eau, électricité, internet) » — வாடகையில் சேர்ந்தே உள்ளது.' },
      { kind: 'info', fr: 'Avec qui faut-il partager la cuisine ?', ta: 'சமையலறையை யாருடன் பகிர வேண்டும்?', options: ['Avec Mme Garnier', 'Avec une étudiante', 'Avec un couple'], answer: 1, explanation: 'உரையில்: « à partager avec une étudiante » = ஒரு மாணவியுடன் பகிர வேண்டும்.' },
      { kind: 'info', fr: 'Quand la chambre est-elle libre ?', ta: 'அறை எப்போது கிடைக்கும்?', options: ['Le 1er février', 'Le 2 février', 'Tout de suite'], answer: 0, explanation: 'உரையில்: « Libre le 1er février » = பிப்ரவரி 1 முதல் காலி.' },
      { kind: 'vf', fr: 'Darshan a un chat. Il peut louer cette chambre.', ta: 'தர்ஷனிடம் ஒரு பூனை இருக்கிறது. அவன் இந்த அறையை வாடகைக்கு எடுக்கலாமா?', options: ['Vrai', 'Faux', 'Le texte ne le dit pas'], answer: 1, explanation: 'முடியாது: « Pas d’animaux » = விலங்குகள் கூடாது.' },
      { kind: 'intention', fr: 'Pourquoi Mme Garnier écrit cette annonce ?', ta: 'திருமதி கார்னியர் ஏன் இந்த விளம்பரத்தை எழுதுகிறார்?', options: ['Pour trouver une personne qui loue la chambre', 'Pour vendre son appartement', 'Pour chercher une colocataire étudiante pour elle'], answer: 0, explanation: '« Chambre à louer » — அறையை வாடகைக்கு எடுக்கும் ஒருவரைத் தேடுகிறார்.' }
    ]
  },
  {
    id: 8,
    title: { fr: 'Une présentation sur un site d’échange', ta: 'மொழிப் பரிமாற்ற இணையதளத்தில் ஓர் அறிமுகம்' },
    intro: 'ஒருவர் தன்னை அறிமுகப்படுத்தும் குறுகிய உரையைப் படித்து, அவரைப் பற்றிய தகவல்களைக் கண்டுபிடியுங்கள்.',
    situation: 'பிரெஞ்சுப் பேச்சுப் பயிற்சிக்காக மீனா ஒரு மொழிப் பரிமாற்ற இணையதளத்தில் இந்த அறிமுகத்தைப் படிக்கிறாள்.',
    document: {
      kind: 'Profil',
      title: 'Bonjour, je suis Julien !',
      paragraphs: [
        'J’ai 28 ans et j’habite à Nantes, dans l’ouest de la France. Je suis infirmier dans un hôpital pour enfants.',
        'J’adore la cuisine indienne et je voudrais visiter le Sri Lanka l’année prochaine.',
        'Je parle français et anglais, et j’apprends le tamoul depuis six mois. C’est difficile, mais j’aime beaucoup cette langue !',
        'Je cherche une personne qui parle tamoul pour discuter une heure par semaine, en ligne : trente minutes en français, trente minutes en tamoul.'
      ],
      ta: [
        'எனக்கு 28 வயது, பிரான்சின் மேற்கில் உள்ள நாந்த் நகரில் வசிக்கிறேன். குழந்தைகள் மருத்துவமனையில் செவிலியராக இருக்கிறேன்.',
        'எனக்கு இந்திய உணவு மிகவும் பிடிக்கும்; அடுத்த ஆண்டு இலங்கைக்குச் செல்ல விரும்புகிறேன்.',
        'நான் பிரெஞ்சும் ஆங்கிலமும் பேசுவேன்; ஆறு மாதங்களாகத் தமிழ் கற்கிறேன். கடினம்தான், ஆனால் இந்த மொழி எனக்கு மிகவும் பிடிக்கும்!',
        'வாரத்துக்கு ஒரு மணிநேரம் இணையம் வழியாகப் பேச தமிழ் பேசும் ஒருவரைத் தேடுகிறேன்: முப்பது நிமிடம் பிரெஞ்சில், முப்பது நிமிடம் தமிழில்.'
      ]
    },
    glossary: [
      { fr: 'l’ouest', ta: 'மேற்கு' },
      { fr: 'un infirmier', ta: 'செவிலியர் (ஆண்)' },
      { fr: 'depuis six mois', ta: 'ஆறு மாதங்களாக (இப்போதும் தொடர்கிறது)' },
      { fr: 'discuter', ta: 'உரையாடுதல்' },
      { fr: 'en ligne', ta: 'இணையம் வழியாக' }
    ],
    expressions: [
      { fr: 'l’année prochaine', ta: 'அடுத்த ஆண்டு' },
      { fr: 'une heure par semaine', ta: 'வாரத்துக்கு ஒரு மணிநேரம்' }
    ],
    grammar: [
      { fr: 'depuis + durée', ta: '« J’apprends le tamoul depuis six mois » = ஆறு மாதங்களாகக் கற்கிறேன் (இன்னும் கற்கிறார்). பிரெஞ்சில் இங்கே நிகழ்காலம் (présent) பயன்படுகிறது.' }
    ],
    questions: [
      { kind: 'info', fr: 'Quel est le métier de Julien ?', ta: 'ஜூலியனின் தொழில் என்ன?', options: ['Médecin', 'Infirmier', 'Professeur'], answer: 1, explanation: 'உரையில்: « Je suis infirmier dans un hôpital pour enfants » = குழந்தைகள் மருத்துவமனையில் செவிலியர்.' },
      { kind: 'vf', fr: 'Julien est déjà allé au Sri Lanka.', ta: 'ஜூலியன் ஏற்கனவே இலங்கைக்குச் சென்றிருக்கிறார். சரியா தவறா?', options: ['Vrai', 'Faux', 'Le texte ne le dit pas'], answer: 1, explanation: 'தவறு: « je voudrais visiter le Sri Lanka l’année prochaine » — அடுத்த ஆண்டு செல்ல விரும்புகிறார்.' },
      { kind: 'nombre', fr: 'Depuis combien de temps apprend-il le tamoul ?', ta: 'அவர் எவ்வளவு காலமாகத் தமிழ் கற்கிறார்?', options: ['Six mois', 'Six ans', 'Une semaine'], answer: 0, explanation: 'உரையில்: « depuis six mois » = ஆறு மாதங்களாக.' },
      { kind: 'mot', fr: 'Dans le texte, « en ligne » veut dire…', ta: 'உரையில் « en ligne » என்பதன் பொருள்…', options: ['sur internet', 'dans une file d’attente', 'au téléphone fixe'], answer: 0, explanation: '« en ligne » = இணையம் வழியாக (வீடியோ அழைப்பு போன்றவை).' },
      { kind: 'intention', fr: 'Que cherche Julien ?', ta: 'ஜூலியன் எதைத் தேடுகிறார்?', options: ['Un professeur payé', 'Un partenaire pour parler français et tamoul', 'Un travail au Sri Lanka'], answer: 1, explanation: 'அரை நேரம் பிரெஞ்சு, அரை நேரம் தமிழ் பேச ஒருவரைத் தேடுகிறார்: மொழிப் பரிமாற்றம்.' },
      { kind: 'resume', fr: 'Quel résumé est correct ?', ta: 'எந்தச் சுருக்கம் சரியானது?', options: ['Julien, infirmier à Nantes, apprend le tamoul et cherche quelqu’un pour pratiquer.', 'Julien est un étudiant tamoul qui cherche un appartement à Nantes.', 'Julien travaille au Sri Lanka et enseigne le français.'], answer: 0, explanation: 'முதல் சுருக்கம்: வேலை, நகரம், தமிழ் கற்றல், பரிமாற்றத் தேடல் — எல்லாம் உரையில் உள்ளவை.' }
    ]
  },
  {
    id: 9,
    title: { fr: 'Mon quartier', ta: 'என் பகுதி' },
    intro: 'ஓர் இடத்தின் விவரிப்பைப் படித்து, எங்கே என்ன இருக்கிறது என்பதைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'பள்ளியில், ஒன்பது வயது சிறுமி லீனா தன் பகுதியை விவரிக்கும் ஒரு சிறு கட்டுரை எழுதியிருக்கிறாள்.',
    document: {
      kind: 'Rédaction',
      title: 'Mon quartier, par Lina',
      paragraphs: [
        'J’habite à La Chapelle, un quartier de Paris. Ici, il y a beaucoup de magasins indiens et sri-lankais.',
        'En bas de mon immeuble, il y a une épicerie. À côté, il y a une boulangerie et un petit restaurant.',
        'Mon école est en face du parc. Le mercredi après-midi, je joue au parc avec mon frère.',
        'Le quartier est souvent bruyant, mais j’aime bien mon quartier parce que mes amis habitent ici.'
      ],
      ta: [
        'நான் பாரிஸின் லா ஷப்பெல் பகுதியில் வசிக்கிறேன். இங்கே இந்திய, இலங்கைக் கடைகள் நிறைய இருக்கின்றன.',
        'என் கட்டடத்தின் கீழே ஒரு மளிகைக் கடை இருக்கிறது. அதன் அருகே ஒரு பேக்கரியும் ஒரு சிறிய உணவகமும் இருக்கின்றன.',
        'என் பள்ளி பூங்காவுக்கு எதிரே இருக்கிறது. புதன்கிழமை மதியம் நான் என் தம்பியுடன் பூங்காவில் விளையாடுகிறேன்.',
        'இந்தப் பகுதி பெரும்பாலும் சத்தமாக இருக்கும், ஆனால் என் நண்பர்கள் இங்கே வசிப்பதால் எனக்கு என் பகுதி பிடிக்கும்.'
      ]
    },
    glossary: [
      { fr: 'une épicerie', ta: 'மளிகைக் கடை' },
      { fr: 'en bas de', ta: '…இன் கீழே' },
      { fr: 'à côté', ta: 'அருகில், பக்கத்தில்' },
      { fr: 'en face de', ta: '…க்கு எதிரே' },
      { fr: 'bruyant', ta: 'சத்தமான' }
    ],
    expressions: [
      { fr: 'j’aime bien', ta: 'எனக்குப் பிடிக்கும் (« j’adore » அளவுக்கு அல்ல)' }
    ],
    grammar: [
      { fr: 'il y a', ta: '« il y a » = இருக்கிறது / இருக்கின்றன (ஒருமை, பன்மை இரண்டுக்கும் ஒரே வடிவம்).' },
      { fr: 'en face du parc', ta: '…க்கு எதிரே: en face de + le parc = en face du parc (de + le = du).' }
    ],
    questions: [
      { kind: 'lieu', fr: 'Où est l’épicerie ?', ta: 'மளிகைக் கடை எங்கே இருக்கிறது?', options: ['En bas de l’immeuble de Lina', 'En face du parc', 'À côté de l’école'], answer: 0, explanation: 'உரையில்: « En bas de mon immeuble, il y a une épicerie » = கட்டடத்தின் கீழே மளிகைக் கடை.' },
      { kind: 'lieu', fr: 'Où est l’école de Lina ?', ta: 'லீனாவின் பள்ளி எங்கே?', options: ['À côté du restaurant', 'En face du parc', 'Loin du quartier'], answer: 1, explanation: 'உரையில்: « Mon école est en face du parc » = பள்ளி பூங்காவுக்கு எதிரே.' },
      { kind: 'vf', fr: 'Le quartier est très calme.', ta: 'இந்தப் பகுதி மிக அமைதியானது. சரியா தவறா?', options: ['Vrai', 'Faux', 'Le texte ne le dit pas'], answer: 1, explanation: 'தவறு: « Le quartier est souvent bruyant » — பெரும்பாலும் சத்தமாக இருக்கும்.' },
      { kind: 'info', fr: 'Quand Lina joue-t-elle au parc ?', ta: 'லீனா எப்போது பூங்காவில் விளையாடுகிறாள்?', options: ['Le mercredi après-midi', 'Le dimanche matin', 'Tous les soirs'], answer: 0, explanation: 'உரையில்: « Le mercredi après-midi, je joue au parc » = புதன் மதியம் பூங்காவில் விளையாடுகிறாள்.' },
      { kind: 'idee', fr: 'Pourquoi Lina aime son quartier ?', ta: 'லீனாவுக்கு ஏன் தன் பகுதி பிடிக்கும்?', options: ['Parce qu’il est calme', 'Parce que ses amis habitent là', 'Parce qu’il y a une piscine'], answer: 1, explanation: '« parce que mes amis habitent ici » — காரணம் « parce que »க்குப் பின் வருகிறது.' }
    ]
  },
  {
    id: 10,
    title: { fr: 'Un mot de l’école', ta: 'பள்ளியிலிருந்து ஒரு குறிப்பு' },
    intro: 'பள்ளியிலிருந்து பெற்றோருக்கு வரும் குறிப்பைப் படித்து, என்ன செய்ய வேண்டும் என்பதைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'உங்கள் மகனின் பையில் ஆசிரியரின் இந்தக் குறிப்பு இருக்கிறது.',
    document: {
      kind: 'Mot aux parents',
      title: 'Sortie au musée – classe de CE2',
      paragraphs: [
        'Chers parents,',
        'Le jeudi 14 mars, la classe va visiter le musée des Sciences. Nous partons de l’école à 9 h et nous revenons à 16 h.',
        'La sortie est gratuite. Votre enfant doit apporter un pique-nique et une bouteille d’eau.',
        'Merci de signer l’autorisation ci-dessous et de la rendre avant le lundi 11 mars.',
        'Mme Leroy, maîtresse de CE2'
      ],
      ta: [
        'அன்புள்ள பெற்றோரே,',
        'மார்ச் 14 வியாழன் அன்று வகுப்பு அறிவியல் அருங்காட்சியகத்தைப் பார்வையிடச் செல்கிறது. காலை 9 மணிக்குப் பள்ளியிலிருந்து புறப்பட்டு மாலை 4 மணிக்குத் திரும்புவோம்.',
        'இந்தச் சுற்றுலா இலவசம். உங்கள் பிள்ளை மதிய உணவும் ஒரு தண்ணீர் பாட்டிலும் கொண்டு வர வேண்டும்.',
        'கீழே உள்ள அனுமதிப் படிவத்தில் கையொப்பமிட்டு மார்ச் 11 திங்களுக்கு முன் திருப்பித் தாருங்கள்.',
        'திருமதி லெரோய், CE2 வகுப்பு ஆசிரியை'
      ]
    },
    glossary: [
      { fr: 'une sortie', ta: 'பள்ளிச் சுற்றுலா (வெளியே செல்லுதல்)' },
      { fr: 'gratuit(e)', ta: 'இலவசம்' },
      { fr: 'un pique-nique', ta: 'கொண்டு செல்லும் மதிய உணவு' },
      { fr: 'une autorisation', ta: 'அனுமதி (கையொப்பமிட்ட படிவம்)' },
      { fr: 'rendre', ta: 'திருப்பித் தருதல்' }
    ],
    expressions: [
      { fr: 'Chers parents,', ta: 'அன்புள்ள பெற்றோரே (கடிதத் தொடக்கம்)' },
      { fr: 'Merci de signer…', ta: 'தயவுசெய்து கையொப்பமிடுங்கள் (மரியாதையான வேண்டுகோள்)' }
    ],
    grammar: [
      { fr: 'devoir + infinitif', ta: '« Votre enfant doit apporter… » = கொண்டு வர வேண்டும் (கடமை). devoir → il doit + வினையின் அடிப்படை வடிவம் (infinitif).' }
    ],
    questions: [
      { kind: 'intention', fr: 'Pourquoi la maîtresse écrit ce mot ?', ta: 'ஆசிரியை ஏன் இந்தக் குறிப்பை எழுதுகிறார்?', options: ['Pour informer les parents d’une sortie', 'Pour annoncer des vacances', 'Pour inviter les parents à une fête'], answer: 0, explanation: 'அருங்காட்சியகச் சுற்றுலா பற்றிப் பெற்றோருக்குத் தெரிவிக்கவும் அனுமதி கேட்கவும்.' },
      { kind: 'nombre', fr: 'À quelle heure les enfants reviennent-ils ?', ta: 'குழந்தைகள் எத்தனை மணிக்குத் திரும்புகிறார்கள்?', options: ['À 9 h', 'À 14 h', 'À 16 h'], answer: 2, explanation: '« nous revenons à 16 h » = மாலை 4 மணி.' },
      { kind: 'vf', fr: 'Les parents doivent payer la sortie.', ta: 'பெற்றோர் சுற்றுலாவுக்குப் பணம் செலுத்த வேண்டும். சரியா தவறா?', options: ['Vrai', 'Faux', 'Le texte ne le dit pas'], answer: 1, explanation: 'தவறு: « La sortie est gratuite » — இலவசம்.' },
      { kind: 'info', fr: 'Qu’est-ce que l’enfant doit apporter ?', ta: 'பிள்ளை என்ன கொண்டு வர வேண்டும்?', options: ['De l’argent', 'Un pique-nique et de l’eau', 'Un livre de sciences'], answer: 1, explanation: 'உரையில்: « un pique-nique et une bouteille d’eau » = மதிய உணவும் தண்ணீர் பாட்டிலும்.' },
      { kind: 'info', fr: 'Avant quelle date faut-il rendre l’autorisation ?', ta: 'எந்தத் தேதிக்கு முன் அனுமதியைத் திருப்பித் தர வேண்டும்?', options: ['Avant le lundi 11 mars', 'Avant le jeudi 14 mars', 'Avant le lundi 14 mars'], answer: 0, explanation: 'உரையில்: « avant le lundi 11 mars » = மார்ச் 11 திங்களுக்கு முன்.' },
      { kind: 'mot', fr: 'Dans le texte, « gratuite » veut dire…', ta: '« gratuite » என்பதன் பொருள்…', options: ['qu’on ne paie pas', 'qu’elle est longue', 'qu’elle est obligatoire'], answer: 0, explanation: '« gratuit(e) » = பணம் இல்லாமல், இலவசம்.' }
    ]
  }
];

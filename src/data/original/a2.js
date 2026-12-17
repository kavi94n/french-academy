// Leçons d'origine du niveau A2 (les 44 premières leçons du site, avant le programme officiel).
// Chaque leçon : explanation (tamoul), vocabulary (français → tamoul), quiz (answer = index de la bonne option).
// Leurs illustrations sont dans ../visuals.js, sous la clé "A2-<id>".

const A2 = [
  {
    id: 1,
    title: 'கடந்த காலம் (Passé composé)',
    french: 'Le passé composé',
    description: 'முடிந்த செயல்களைப் பற்றிப் பேசுதல்.',
    explanation: [
      'Passé composé = avoir/être (நிகழ்காலம்) + participe passé. உதாரணம்: "J’ai mangé" (நான் சாப்பிட்டேன்).',
      '-er வினைச்சொற்களின் participe passé "-é" இல் முடியும்: parler → parlé, manger → mangé.',
      'இயக்க வினைச்சொற்கள் (aller, venir, partir, arriver...) "être" உடன் வரும்: "Je suis allé(e)". அப்போது participe passé பால்/எண்ணுக்கு ஏற்ப மாறும்.'
    ],
    vocabulary: [
      { fr: 'J’ai mangé.', ta: 'நான் சாப்பிட்டேன்.' },
      { fr: 'Tu as fini ?', ta: 'நீ முடித்துவிட்டாயா?' },
      { fr: 'Elle est partie.', ta: 'அவள் கிளம்பிவிட்டாள்.' },
      { fr: 'Nous sommes arrivés hier.', ta: 'நாங்கள் நேற்று வந்தோம்.' },
      { fr: 'Ils ont vu un film.', ta: 'அவர்கள் ஒரு படம் பார்த்தார்கள்.' },
      { fr: 'hier / la semaine dernière', ta: 'நேற்று / கடந்த வாரம்' }
    ],
    quiz: [
      {
        question: 'Je ___ allé au marché.',
        options: ['ai', 'suis', 'as', 'est'],
        answer: 1
      },
      {
        question: 'Nous ___ regardé la télé.',
        options: ['sommes', 'avons', 'ont', 'êtes'],
        answer: 1
      },
      {
        question: 'Elle est ___ à 8 heures. (arriver)',
        options: ['arrivé', 'arrivée', 'arriver', 'arrive'],
        answer: 1
      }
    ]
  },
  {
    id: 2,
    title: 'உணவகத்தில்',
    french: 'Au restaurant',
    description: 'உணவு ஆர்டர் செய்தல், பில் கேட்டல்.',
    explanation: [
      'மரியாதையாகக் கேட்க "Je voudrais ..." (எனக்கு ... வேண்டும்) பயன்படுத்துங்கள் — "Je veux" கொஞ்சம் கடுமையாக ஒலிக்கும்.',
      'பகுதிக் கட்டுரைகள்: du (ஆண்பால்), de la (பெண்பால்), de l’ (உயிரெழுத்துக்கு முன்) — "கொஞ்சம்" என்ற பொருளில். உதாரணம்: "du pain", "de l’eau".',
      'பில் கேட்க: "L’addition, s’il vous plaît."'
    ],
    vocabulary: [
      { fr: 'Je voudrais un café, s’il vous plaît.', ta: 'எனக்கு ஒரு காபி வேண்டும், தயவுசெய்து.' },
      { fr: 'La carte, s’il vous plaît.', ta: 'மெனு கொடுங்கள், தயவுசெய்து.' },
      { fr: 'Je suis végétarien(ne).', ta: 'நான் சைவம்.' },
      { fr: 'de l’eau', ta: 'கொஞ்சம் தண்ணீர்' },
      { fr: 'C’est délicieux !', ta: 'இது மிகவும் சுவையாக இருக்கிறது!' },
      { fr: 'L’addition, s’il vous plaît.', ta: 'பில் கொடுங்கள், தயவுசெய்து.' }
    ],
    quiz: [
      {
        fr: 'Quelle est la meilleure façon de commander poliment ?', question: 'மரியாதையாக ஆர்டர் செய்ய சிறந்த வழி?',
        options: ['Je veux un thé.', 'Je voudrais un thé.', 'Donne un thé.', 'Un thé, vite.'],
        answer: 1
      },
      {
        question: 'Je voudrais ___ eau.',
        options: ['du', 'de la', 'de l’', 'des'],
        answer: 2
      },
      {
        fr: 'Qu’est-ce que « l’addition » ?', question: '"L’addition" என்றால் என்ன?',
        options: ['மெனு', 'பில்', 'தண்ணீர்', 'மேசை'],
        answer: 1
      }
    ]
  },
  {
    id: 3,
    title: 'திசைகள் கேட்டல்',
    french: 'Demander son chemin',
    description: 'நகரத்தில் வழி கேட்பதும் சொல்வதும்.',
    explanation: [
      'வழி கேட்க: "Excusez-moi, où est la gare ?" (மன்னிக்கவும், ரயில் நிலையம் எங்கே?).',
      'திசைகள்: à droite (வலது), à gauche (இடது), tout droit (நேராக).',
      'கட்டளை வடிவம் (impératif): "Tournez à gauche" (இடது பக்கம் திரும்புங்கள்), "Prenez la deuxième rue" (இரண்டாவது தெருவில் செல்லுங்கள்).'
    ],
    vocabulary: [
      { fr: 'Où est la gare ?', ta: 'ரயில் நிலையம் எங்கே?' },
      { fr: 'à droite', ta: 'வலது பக்கம்' },
      { fr: 'à gauche', ta: 'இடது பக்கம்' },
      { fr: 'tout droit', ta: 'நேராக' },
      { fr: 'Tournez à droite.', ta: 'வலது பக்கம் திரும்புங்கள்.' },
      { fr: 'C’est loin ? — Non, c’est près d’ici.', ta: 'தூரமா? — இல்லை, இங்கே அருகில்தான்.' }
    ],
    quiz: [
      {
        fr: 'Que veut dire « tout droit » ?', question: '"tout droit" என்றால்?',
        options: ['வலது', 'இடது', 'நேராக', 'பின்னால்'],
        answer: 2
      },
      {
        fr: '« Tournez à gauche » — la bonne phrase —', question: '"இடது பக்கம் திரும்புங்கள்" —',
        options: ['Tournez à droite.', 'Tournez à gauche.', 'Allez tout droit.', 'Prenez à droite.'],
        answer: 1
      },
      {
        fr: 'Que veut dire « C’est près d’ici » ?', question: '"C’est près d’ici" என்பதன் பொருள்?',
        options: ['இது தூரம்', 'இது இங்கே அருகில்', 'இது மூடியுள்ளது', 'இது இலவசம்'],
        answer: 1
      }
    ]
  },
  {
    id: 4,
    title: 'அன்றாட வழக்கம்',
    french: 'La routine quotidienne',
    description: 'Se réveiller, se lever... பிரதிபலிப்பு வினைச்சொற்கள்.',
    explanation: [
      'பிரதிபலிப்பு வினைச்சொற்கள் (verbes pronominaux) "se" உடன் வரும்: se lever (எழுதல்), se laver (குளித்தல்).',
      'சுட்டுப்பெயர்கள் (pronom): je me, tu te, il/elle se, nous nous, vous vous, ils/elles se.',
      'உதாரணம்: "Je me lève à 6 heures" (நான் 6 மணிக்கு எழுகிறேன்).'
    ],
    vocabulary: [
      { fr: 'Je me réveille à six heures.', ta: 'நான் ஆறு மணிக்கு விழிக்கிறேன்.' },
      { fr: 'Tu te douches le matin ?', ta: 'நீ காலையில் குளிக்கிறாயா?' },
      { fr: 'Il s’habille.', ta: 'அவன் உடை அணிகிறான்.' },
      { fr: 'Nous nous couchons tard.', ta: 'நாங்கள் தாமதமாகத் தூங்குகிறோம்.' },
      { fr: 'le matin / le soir', ta: 'காலை / மாலை' }
    ],
    quiz: [
      {
        question: 'Je ___ lève à 7 heures.',
        options: ['se', 'me', 'te', 'nous'],
        answer: 1
      },
      {
        question: 'Vous ___ couchez tard ?',
        options: ['vous', 'se', 'nous', 'te'],
        answer: 0
      },
      {
        fr: 'Que veut dire « Il s’habille » ?', question: '"Il s’habille" என்பதன் பொருள்?',
        options: ['அவன் குளிக்கிறான்', 'அவன் உடை அணிகிறான்', 'அவன் தூங்குகிறான்', 'அவன் சாப்பிடுகிறான்'],
        answer: 1
      }
    ]
  },
  {
    id: 5,
    title: 'எதிர்காலத் திட்டங்கள்',
    french: 'Le futur proche',
    description: 'Aller + வினைச்சொல் — விரைவில் நடக்கப்போவது.',
    explanation: [
      'Futur proche = aller (நிகழ்காலம்) + வினைச்சொல்லின் அடிப்படை வடிவம் (infinitif).',
      'Aller: je vais, tu vas, il/elle va, nous allons, vous allez, ils/elles vont.',
      'உதாரணம்: "Je vais voyager en France" (நான் பிரான்ஸுக்குப் பயணம் செய்யப் போகிறேன்).'
    ],
    vocabulary: [
      { fr: 'Je vais étudier ce soir.', ta: 'நான் இன்று மாலை படிக்கப் போகிறேன்.' },
      { fr: 'Tu vas venir ?', ta: 'நீ வரப் போகிறாயா?' },
      { fr: 'Il va pleuvoir.', ta: 'மழை பெய்யப் போகிறது.' },
      { fr: 'Nous allons partir demain.', ta: 'நாங்கள் நாளை கிளம்பப் போகிறோம்.' },
      { fr: 'demain / la semaine prochaine', ta: 'நாளை / அடுத்த வாரம்' }
    ],
    quiz: [
      {
        question: 'Nous ___ manger au restaurant.',
        options: ['allons', 'allez', 'vont', 'vais'],
        answer: 0
      },
      {
        fr: '« Il va pleuvoir » — la bonne phrase —', question: '"மழை பெய்யப் போகிறது" —',
        options: ['Il pleut.', 'Il va pleuvoir.', 'Il a plu.', 'Il pleuvait.'],
        answer: 1
      },
      {
        question: 'Ils ___ visiter Paris.',
        options: ['va', 'vas', 'vont', 'allons'],
        answer: 2
      }
    ]
  },
  {
    id: 6,
    title: 'ஷாப்பிங்',
    french: 'Faire les courses',
    description: 'விலை கேட்டல், அளவுகள், வாங்குதல்.',
    explanation: [
      'விலை கேட்க: "Combien ça coûte ?" அல்லது "C’est combien ?".',
      'அளவுக்குப் பிறகு "de" மட்டும் வரும்: un kilo de tomates, une bouteille d’eau, beaucoup de pain.',
      'உடைகளுக்கு அளவு கேட்க: "Vous avez la taille M ?" — முயற்சிக்க: "Je peux l’essayer ?"'
    ],
    vocabulary: [
      { fr: 'Combien ça coûte ?', ta: 'இதன் விலை எவ்வளவு?' },
      { fr: 'un kilo de pommes', ta: 'ஒரு கிலோ ஆப்பிள்' },
      { fr: 'une bouteille de lait', ta: 'ஒரு பாட்டில் பால்' },
      { fr: 'C’est trop cher.', ta: 'இது மிகவும் விலை அதிகம்.' },
      { fr: 'Je peux payer par carte ?', ta: 'கார்டில் பணம் செலுத்தலாமா?' },
      { fr: 'Je peux l’essayer ?', ta: 'இதைப் போட்டுப் பார்க்கலாமா?' }
    ],
    quiz: [
      {
        question: 'un kilo ___ tomates',
        options: ['des', 'de', 'du', 'les'],
        answer: 1
      },
      {
        fr: '« C’est trop cher » — la bonne phrase —', question: '"இது மிகவும் விலை அதிகம்" —',
        options: ['C’est pas cher.', 'C’est trop cher.', 'C’est gratuit.', 'C’est combien ?'],
        answer: 1
      },
      {
        fr: 'Que veut dire « Combien ça coûte ? » ?', question: '"Combien ça coûte ?" என்பதன் பொருள்?',
        options: ['இது என்ன?', 'இது எங்கே?', 'இதன் விலை எவ்வளவு?', 'இது யாருடையது?'],
        answer: 2
      }
    ]
  },
  {
    id: 7,
    title: 'மருத்துவரிடம்',
    french: 'Chez le médecin',
    description: 'உடல் உறுப்புகள், உடல்நலம் மற்றும் "avoir mal à".',
    explanation: [
      'வலியைச் சொல்ல: "avoir mal à" + உடல் உறுப்பு: "J’ai mal à la tête" (எனக்குத் தலைவலி).',
      '"à" + "le" = "au", "à" + "les" = "aux": "J’ai mal au ventre" (வயிற்றுவலி), "J’ai mal aux dents" (பல்வலி).',
      'மருத்துவர் அறிவுரை சொல்ல "Il faut" + infinitif: "Il faut boire beaucoup d’eau" (நிறைய தண்ணீர் குடிக்க வேண்டும்).'
    ],
    vocabulary: [
      { fr: 'la tête / le ventre / le dos', ta: 'தலை / வயிறு / முதுகு' },
      { fr: 'la gorge / les dents', ta: 'தொண்டை / பற்கள்' },
      { fr: 'Je suis malade.', ta: 'எனக்கு உடம்பு சரியில்லை.' },
      { fr: 'J’ai de la fièvre.', ta: 'எனக்குக் காய்ச்சல்.' },
      { fr: 'Je tousse.', ta: 'எனக்கு இருமல்.' },
      { fr: 'un médicament / une ordonnance', ta: 'மருந்து / மருந்துச் சீட்டு' },
      { fr: 'la pharmacie', ta: 'மருந்தகம்' }
    ],
    quiz: [
      {
        question: 'J’ai mal ___ ventre.',
        options: ['à la', 'au', 'aux', 'à le'],
        answer: 1
      },
      {
        question: 'J’ai mal ___ dents.',
        options: ['au', 'à la', 'aux', 'des'],
        answer: 2
      },
      {
        fr: 'Que veut dire « J’ai de la fièvre » ?', question: '"J’ai de la fièvre" என்பதன் பொருள்?',
        options: ['எனக்குப் பசிக்கிறது', 'எனக்குக் காய்ச்சல்', 'எனக்குக் குளிர்கிறது', 'நான் சோர்வாக இருக்கிறேன்'],
        answer: 1
      }
    ]
  },
  {
    id: 8,
    title: 'வீடும் இடச்சொற்களும்',
    french: 'Le logement et les prépositions de lieu',
    description: 'வீட்டின் அறைகள், "il y a" மற்றும் sur, sous, dans...',
    explanation: [
      '"Il y a" = "... உள்ளது / இருக்கிறது" (ஒருமை, பன்மை இரண்டுக்கும்): "Il y a deux chambres dans mon appartement."',
      'இடச்சொற்கள்: sur (மேலே), sous (கீழே), dans (உள்ளே), devant (முன்னால்), derrière (பின்னால்), à côté de (அருகில்), entre (இடையில்), en face de (எதிரில்).',
      '"de" + "le" = "du": "à côté du lit" (கட்டிலுக்கு அருகில்), "en face de la gare" (ரயில் நிலையத்துக்கு எதிரில்).'
    ],
    vocabulary: [
      { fr: 'la cuisine', ta: 'சமையலறை' },
      { fr: 'la chambre', ta: 'படுக்கையறை' },
      { fr: 'le salon', ta: 'வரவேற்பறை' },
      { fr: 'la salle de bains', ta: 'குளியலறை' },
      { fr: 'Il y a un lit dans la chambre.', ta: 'படுக்கையறையில் ஒரு கட்டில் உள்ளது.' },
      { fr: 'Le chat est sous la table.', ta: 'பூனை மேசைக்குக் கீழே இருக்கிறது.' },
      { fr: 'à côté de / en face de', ta: 'அருகில் / எதிரில்' }
    ],
    quiz: [
      {
        question: 'Le livre est ___ la table. (மேசையின் மேல்)',
        options: ['sous', 'sur', 'dans', 'derrière'],
        answer: 1
      },
      {
        question: 'La pharmacie est à côté ___ supermarché.',
        options: ['de', 'du', 'de la', 'des'],
        answer: 1
      },
      {
        fr: 'Que veut dire « la cuisine » ?', question: '"la cuisine" என்றால்?',
        options: ['படுக்கையறை', 'குளியலறை', 'சமையலறை', 'தோட்டம்'],
        answer: 2
      }
    ]
  },
  {
    id: 9,
    title: 'பொருள் சுட்டுப்பெயர்கள் (pronom)',
    french: 'Les pronoms COD et COI',
    description: 'le, la, les, lui, leur — பெயர்ச்சொல்லை மீண்டும் சொல்லாமல் இருக்க.',
    explanation: [
      'நேரடிப் பொருள் (COD) — le, la, l’, les: "Je regarde la télé" → "Je la regarde".',
      'மறைமுகப் பொருள் (COI) — "à + நபர்" க்குப் பதிலாக lui (ஒருமை), leur (பன்மை): "Je parle à Marie" → "Je lui parle".',
      'பிரெஞ்சில் இந்தச் சுட்டுப்பெயர் (pronom) வினைச்சொல்லுக்கு முன்னால் வரும் — தமிழைப் போலவே! எதிர்மறையில் (négation): "Je ne la regarde pas".'
    ],
    vocabulary: [
      { fr: 'Je le connais.', ta: 'எனக்கு அவனைத் தெரியும்.' },
      { fr: 'Tu la vois ?', ta: 'நீ அவளைப் பார்க்கிறாயா?' },
      { fr: 'Je les aime.', ta: 'நான் அவர்களை நேசிக்கிறேன்.' },
      { fr: 'Je lui téléphone ce soir.', ta: 'நான் இன்று மாலை அவருக்குப் போன் செய்வேன்.' },
      { fr: 'Nous leur écrivons.', ta: 'நாங்கள் அவர்களுக்கு எழுதுகிறோம்.' }
    ],
    quiz: [
      {
        question: 'Je mange la pomme. → Je ___ mange.',
        options: ['le', 'la', 'lui', 'les'],
        answer: 1
      },
      {
        question: 'Je parle à mes parents. → Je ___ parle.',
        options: ['les', 'lui', 'leur', 'leurs'],
        answer: 2
      },
      {
        question: 'Tu vois les enfants ? — Oui, je ___ vois.',
        options: ['les', 'leur', 'la', 'lui'],
        answer: 0
      }
    ]
  },
  {
    id: 10,
    title: 'ஒப்பீடுகள்',
    french: 'Le comparatif et le superlatif',
    description: 'plus ... que, moins ... que, aussi ... que, le meilleur.',
    explanation: [
      'ஒப்பீடு: plus ... que (அதிகம்), moins ... que (குறைவு), aussi ... que (சமம்). "Chennai est plus grande que Madurai."',
      'ஒழுங்கற்றவை: bon → meilleur (சிறந்த — பெயரடை (adjectif)), bien → mieux (சிறப்பாக — வினையடை). "plus bon" என்று சொல்லக் கூடாது!',
      'மிக உயர்ந்தது (superlatif): le / la / les + plus / moins + பெயரடை (adjectif): "C’est la plus belle ville", "C’est le meilleur restaurant".'
    ],
    vocabulary: [
      { fr: 'Le train est plus rapide que le bus.', ta: 'ரயில் பேருந்தை விட வேகமானது.' },
      { fr: 'Le thé est moins cher que le café.', ta: 'தேநீர் காபியை விட விலை குறைவு.' },
      { fr: 'Il est aussi grand que son frère.', ta: 'அவன் தன் சகோதரனைப் போலவே உயரம்.' },
      { fr: 'C’est le meilleur film de l’année.', ta: 'இது இந்த ஆண்டின் சிறந்த படம்.' },
      { fr: 'Elle chante mieux que moi.', ta: 'அவள் என்னை விட நன்றாகப் பாடுகிறாள்.' }
    ],
    quiz: [
      {
        question: 'Ce gâteau est ___ que l’autre. (சிறந்தது)',
        options: ['plus bon', 'meilleur', 'mieux', 'bonne'],
        answer: 1
      },
      {
        question: 'Il parle français ___ que moi. (சிறப்பாக)',
        options: ['meilleur', 'plus bien', 'mieux', 'bon'],
        answer: 2
      },
      {
        fr: 'Qu’exprime « aussi … que » ?', question: '"aussi ... que" எதைக் குறிக்கிறது?',
        options: ['அதிகம்', 'குறைவு', 'சமம்', 'மிக அதிகம்'],
        answer: 2
      }
    ]
  },
  {
    id: 11,
    title: 'பயணமும் போக்குவரத்தும்',
    french: 'Les transports et les voyages',
    description: 'en train, à pied, en France, au Canada...',
    explanation: [
      'உள்ளே அமர்ந்து செல்லும் வாகனங்களுக்கு "en": en train, en voiture, en avion, en bus. மேலே அமர்ந்து அல்லது நடந்து: à vélo, à moto, à pied.',
      'நாடுகளுக்கு: பெண்பால் நாடு → en (en France, en Inde), ஆண்பால் நாடு → au (au Canada, au Sri Lanka), பன்மை → aux (aux États-Unis). நகரங்களுக்கு → à (à Paris).',
      'டிக்கெட்: un aller simple (ஒருவழி), un aller-retour (போய் வர).'
    ],
    vocabulary: [
      { fr: 'la gare / l’aéroport', ta: 'ரயில் நிலையம் / விமான நிலையம்' },
      { fr: 'un billet aller-retour', ta: 'போய் வர டிக்கெட்' },
      { fr: 'Le train part à quelle heure ?', ta: 'ரயில் எத்தனை மணிக்குப் புறப்படும்?' },
      { fr: 'Je voyage en avion.', ta: 'நான் விமானத்தில் பயணம் செய்கிறேன்.' },
      { fr: 'Je vais au travail à pied.', ta: 'நான் நடந்தே வேலைக்குச் செல்கிறேன்.' },
      { fr: 'réserver une chambre d’hôtel', ta: 'ஹோட்டல் அறை முன்பதிவு செய்தல்' }
    ],
    quiz: [
      {
        question: 'Je vais ___ Canada.',
        options: ['en', 'au', 'à', 'aux'],
        answer: 1
      },
      {
        question: 'Elle va à l’école ___ pied.',
        options: ['en', 'à', 'par', 'avec'],
        answer: 1
      },
      {
        question: 'Nous habitons ___ Inde.',
        options: ['au', 'à', 'en', 'aux'],
        answer: 2
      }
    ]
  }
];

export default A2;

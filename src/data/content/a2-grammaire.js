// A2 – Grammaire (programme topics not covered by the original lessons).

export default [
  {
    id: 12,
    cover: '🥖',
    title: 'பகுதிக் கட்டுரைகள்',
    french: 'Les articles partitifs : du, de la, de l’, des',
    description: 'எண்ண முடியாத அளவுகள் — "கொஞ்சம்".',
    explanation: [
      'எண்ண முடியாத பொருளின் ஒரு பகுதியைக் குறிக்க: du (ஆண்பால்), de la (பெண்பால்), de l’ (உயிரெழுத்து), des (பன்மை): "Je bois du thé", "Je mange de la soupe", "de l’eau".',
      'பொதுவான விருப்பம் → le/la/les ("J’aime le thé"); சாப்பிடும், குடிக்கும் அளவு → du/de la ("Je bois du thé").',
      'எதிர்மறையிலும் (négation) அளவுச் சொற்களுக்குப் பின்னும் → de: "Je ne bois pas de thé", "beaucoup de thé".'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'பொது விருப்பம் / ஒரு பகுதி',
        columns: [
          { title: 'le / la / les (பொது)', tone: 'blue', items: [{ emoji: '❤️', fr: 'J’aime le fromage.' }, { emoji: '❤️', fr: 'J’adore la musique.' }] },
          { title: 'du / de la (பகுதி)', tone: 'green', items: [{ emoji: '🧀', fr: 'Je mange du fromage.' }, { emoji: '🎶', fr: 'J’écoute de la musique.' }] },
          { title: 'pas de (எதிர்மறை — négation)', tone: 'pink', items: [{ emoji: '🚫', fr: 'Je ne mange pas de fromage.' }] }
        ]
      }
    ],
    vocabulary: [
      { emoji: '🍵', fr: 'du thé', ta: 'கொஞ்சம் தேநீர்' },
      { emoji: '🍲', fr: 'de la soupe', ta: 'கொஞ்சம் சூப்' },
      { emoji: '💧', fr: 'de l’eau', ta: 'கொஞ்சம் தண்ணீர்' },
      { emoji: '🥜', fr: 'des cacahuètes', ta: 'சில நிலக்கடலைகள்' },
      { emoji: '🍯', fr: 'du miel', ta: 'கொஞ்சம் தேன்' },
      { emoji: '🚫', fr: 'Il n’y a plus de sucre.', ta: 'சர்க்கரை இனி இல்லை.' }
    ],
    quiz: [
      { question: 'Le matin, je bois ___ café.', options: ['le', 'du', 'de la', 'de'], answer: 1 },
      { question: 'J’aime ___ café.', options: ['le', 'du', 'de', 'un'], answer: 0 },
      { question: 'Tu veux ___ eau ?', options: ['du', 'de la', 'de l’', 'des'], answer: 2 }
    ]
  },
  {
    id: 13,
    cover: '📏',
    title: 'அளவைக் குறிக்கும் சொற்கள்',
    french: 'La quantité : beaucoup de, peu de, assez de',
    description: 'நிறைய, கொஞ்சம், போதுமான, அதிகம்.',
    explanation: [
      'அளவுச் சொல் + de + பெயர்ச்சொல் (கட்டுரை இல்லாமல்): beaucoup de (நிறைய), peu de (குறைவான), un peu de (கொஞ்சம்), assez de (போதுமான), trop de (அளவுக்கு அதிகம்), plus de (இன்னும் அதிகம்).',
      '"peu de" (போதாத — எதிர்மறைத் தொனி), ஆனால் "un peu de" (கொஞ்சம் — நேர்மறை): "J’ai peu de temps" (நேரம் இல்லை), "J’ai un peu de temps" (கொஞ்சம் நேரம் இருக்கிறது).',
      'வினையுடன் கூட: "Il travaille beaucoup." "Tu manges trop !" "Je dors assez."'
    ],
    visuals: [
      {
        type: 'cards',
        title: 'அளவு அளவுகோல்',
        items: [
          { emoji: '🫙', fr: 'pas de', ta: 'எதுவுமில்லை' },
          { emoji: '🥄', fr: 'peu de', ta: 'மிகக் குறைவு' },
          { emoji: '🥣', fr: 'un peu de', ta: 'கொஞ்சம்' },
          { emoji: '🍚', fr: 'assez de', ta: 'போதுமான' },
          { emoji: '🍛', fr: 'beaucoup de', ta: 'நிறைய' },
          { emoji: '🏔️', fr: 'trop de', ta: 'அளவுக்கு அதிகம்' }
        ]
      }
    ],
    vocabulary: [
      { fr: 'J’ai beaucoup de travail.', ta: 'எனக்கு நிறைய வேலை இருக்கிறது.' },
      { fr: 'Il y a peu de gens.', ta: 'மிகக் குறைவான மக்களே உள்ளனர்.' },
      { fr: 'Tu as assez d’argent ?', ta: 'உன்னிடம் போதுமான பணம் இருக்கிறதா?' },
      { fr: 'Il y a trop de bruit.', ta: 'சத்தம் அளவுக்கு அதிகம்.' },
      { fr: 'un peu de patience', ta: 'கொஞ்சம் பொறுமை' }
    ],
    quiz: [
      { question: 'Il y a beaucoup ___ voitures.', options: ['des', 'de', 'les', 'du'], answer: 1 },
      { question: '"J’ai peu de temps" —', options: ['எனக்கு நிறைய நேரம் உள்ளது', 'எனக்கு நேரம் குறைவு', 'எனக்கு நேரமே இல்லை'], answer: 1 },
      { question: 'Nous avons assez ___ œufs.', options: ['de', 'd’', 'des'], answer: 1 }
    ]
  },
  {
    id: 14,
    cover: '📍',
    title: 'Y மற்றும் En — அறிமுகம்',
    french: 'Les pronoms y et en : introduction',
    description: 'இடத்துக்கு y, அளவுக்கு en.',
    explanation: [
      '"y" = அங்கே (à / dans / en + இடம்): "Tu vas à la plage ? — Oui, j’y vais." "J’habite à Paris. J’y habite depuis deux ans."',
      '"en" = அதில் கொஞ்சம் / அதிலிருந்து (du, de la, des + பெயர்ச்சொல், அல்லது எண்ணுடன்): "Tu veux du café ? — Oui, j’en veux." "Tu as des frères ? — J’en ai deux."',
      'இரண்டும் வினைச்சொல்லுக்கு முன்னால்: "Je n’y vais pas." "Je n’en veux pas."'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'y = இடம் · en = அளவு',
        columns: [
          { title: 'y', tone: 'blue', items: [{ emoji: '🏖️', fr: 'Je vais à la plage → J’y vais.' }, { emoji: '🏫', fr: 'Il est à l’école → Il y est.' }] },
          { title: 'en', tone: 'green', items: [{ emoji: '☕', fr: 'Je bois du café → J’en bois.' }, { emoji: '🍎', fr: 'J’ai trois pommes → J’en ai trois.' }] }
        ]
      }
    ],
    vocabulary: [
      { fr: 'On y va !', ta: 'போகலாம்!' },
      { fr: 'J’y suis allé hier.', ta: 'நான் நேற்று அங்கே சென்றேன்.' },
      { fr: 'Tu en veux encore ?', ta: 'உனக்கு இன்னும் வேண்டுமா?' },
      { fr: 'J’en ai besoin.', ta: 'எனக்கு அது தேவை.' },
      { fr: 'Combien en voulez-vous ?', ta: 'உங்களுக்கு எத்தனை வேண்டும்?' }
    ],
    quiz: [
      { question: 'Vous allez au cinéma ? — Oui, nous ___ allons.', options: ['en', 'y', 'le'], answer: 1 },
      { question: 'Tu manges de la viande ? — Non, je n’___ mange pas.', options: ['y', 'en', 'la'], answer: 1 },
      { question: 'Elle a deux chats ? — Oui, elle ___ a deux.', options: ['les', 'y', 'en'], answer: 2 }
    ]
  },
  {
    id: 15,
    cover: '🔗',
    title: 'எளிய தொடர்புச் சுட்டுப்பெயர்கள் (pronom)',
    french: 'Les pronoms relatifs simples : qui, que, où',
    description: 'இரண்டு வாக்கியங்களை ஒன்றாக இணைத்தல்.',
    explanation: [
      '"qui" — பின்னால் வினைச்சொல் வரும் (எழுவாய்க்குப் (sujet) பதில்): "J’ai un ami. Il parle russe." → "J’ai un ami qui parle russe."',
      '"que / qu’" — பின்னால் எழுவாய் (sujet) + வினை வரும் (செயப்படுபொருளுக்குப் (complément) பதில்): "Le gâteau que tu as fait est délicieux."',
      '"où" — இடம் அல்லது நேரம்: "La ville où je suis né." "Le jour où on s’est rencontrés."'
    ],
    visuals: [
      {
        type: 'formula',
        title: 'இரண்டு வாக்கியங்கள் → ஒன்று',
        parts: [
          { text: 'J’ai une sœur.', ta: 'எனக்கு ஒரு சகோதரி' },
          { text: '+', op: true },
          { text: 'Elle habite à Lyon.', ta: 'அவள் லியோனில் வசிக்கிறாள்' },
          { text: '=', op: true },
          { text: 'J’ai une sœur qui habite à Lyon.', ta: 'லியோனில் வசிக்கும் ஒரு சகோதரி' }
        ]
      }
    ],
    vocabulary: [
      { fr: 'le garçon qui chante', ta: 'பாடும் சிறுவன்' },
      { fr: 'la robe que j’ai achetée', ta: 'நான் வாங்கிய உடை' },
      { fr: 'le restaurant où nous mangeons', ta: 'நாங்கள் சாப்பிடும் உணவகம்' },
      { fr: 'le film qu’on regarde', ta: 'நாம் பார்க்கும் படம்' },
      { fr: 'l’année où je suis arrivé', ta: 'நான் வந்த ஆண்டு' }
    ],
    quiz: [
      { question: 'C’est la fille ___ parle tamoul.', options: ['que', 'qui', 'où'], answer: 1 },
      { question: 'Le livre ___ je lis est long.', options: ['qui', 'que', 'où'], answer: 1 },
      { question: 'Le parc ___ je cours est grand.', options: ['qui', 'que', 'où'], answer: 2 }
    ]
  },
  {
    id: 16,
    cover: '🗝️',
    title: 'உடைமைச் (possession) சொற்கள் — ஆழமாக',
    french: 'Les adjectifs possessifs approfondis',
    description: 'son/sa/ses, leur/leurs மற்றும் பொதுவான குழப்பங்கள்.',
    explanation: [
      'பிரெஞ்சில் உடைமையாளரின் (possession) பால் தெரியாது: "son vélo" = அவனுடைய அல்லது அவளுடைய சைக்கிள். தெளிவுக்கு: "son vélo à lui / à elle".',
      '"leur" (ஒரு பொருள், பல உடைமையாளர்), ஆனால் "leurs" (பல பொருள்கள்): "leur maison" (அவர்களுடைய வீடு — ஒன்று), "leurs enfants".',
      'உடல் உறுப்புகளுக்கு பிரதிபலிப்பு வினையுடன் கட்டுரை: "Je me brosse les dents" ("mes dents" அல்ல). "chacun son tour" (ஒவ்வொருவருக்கும் அவர் முறை).'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'leur அல்லது leurs?',
        columns: [
          { title: 'leur (ஒரு பொருள்)', tone: 'blue', items: [{ emoji: '🏠', fr: 'leur maison' }, { emoji: '🚗', fr: 'leur voiture' }] },
          { title: 'leurs (பல பொருள்கள்)', tone: 'green', items: [{ emoji: '👧👦', fr: 'leurs enfants' }, { emoji: '🧳', fr: 'leurs valises' }] }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Paul et sa femme', ta: 'பாலும் அவர் மனைவியும்' },
      { fr: 'Marie et son mari', ta: 'மேரியும் அவள் கணவரும்' },
      { fr: 'Les voisins ont vendu leur maison.', ta: 'அண்டை வீட்டார் தங்கள் வீட்டை விற்றனர்.' },
      { fr: 'Ils promènent leurs chiens.', ta: 'அவர்கள் தங்கள் நாய்களை நடைக்குக் கூட்டிச் செல்கின்றனர்.' },
      { fr: 'C’est son livre à elle.', ta: 'இது அவளுடைய புத்தகம்.' }
    ],
    quiz: [
      { question: 'Pierre aime ___ mère.', options: ['son', 'sa', 'ses'], answer: 1 },
      { question: 'Les étudiants ont ___ examens demain.', options: ['leur', 'leurs', 'ses'], answer: 1 },
      { question: 'Anne cherche ___ portable. (portable ஆண்பால்)', options: ['sa', 'son', 'ses'], answer: 1 }
    ]
  },
  {
    id: 17,
    cover: '👆',
    title: 'சுட்டுச் சொற்கள் — ஆழமாக',
    french: 'Les adjectifs démonstratifs approfondis',
    description: 'ce...-ci, ce...-là — அருகிலும் தொலைவிலும்.',
    explanation: [
      'இரண்டு பொருட்களை ஒப்பிட -ci (இங்கே, அருகில்) / -là (அங்கே, தொலைவில்): "Je préfère cette robe-ci à cette robe-là."',
      'நேரத்துடன்: ce matin (இன்று காலை), cet après-midi, ce soir, cette semaine, cette année. "ce jour-là" = அந்த நாளில் (கடந்த காலம்).',
      'நினைவில் கொள்ளுங்கள்: cet + உயிரெழுத்து / ஒலிக்காத h உள்ள ஆண்பால் சொல்: cet été, cet hiver, cet ordinateur.'
    ],
    vocabulary: [
      { emoji: '👗', fr: 'cette robe-ci ou cette robe-là ?', ta: 'இந்த உடையா அந்த உடையா?' },
      { emoji: '🌅', fr: 'ce matin', ta: 'இன்று காலை' },
      { emoji: '☀️', fr: 'cet été', ta: 'இந்தக் கோடையில்' },
      { emoji: '📅', fr: 'cette année', ta: 'இந்த ஆண்டு' },
      { emoji: '💻', fr: 'cet ordinateur', ta: 'இந்தக் கணினி' },
      { emoji: '🕰️', fr: 'ce jour-là', ta: 'அந்த நாளில்' }
    ],
    quiz: [
      { question: '___ après-midi, je vais au parc.', options: ['Ce', 'Cet', 'Cette'], answer: 1 },
      { question: 'Je prends ce pull-___ (இங்கே உள்ளது).', options: ['ci', 'là', 'ça'], answer: 0 },
      { question: '"ce jour-là" —', options: ['இன்று', 'அந்த நாளில்', 'நாளை'], answer: 1 }
    ]
  },
  {
    id: 18,
    cover: '🔁',
    title: 'அடிக்கடி — அதிர்வெண் வினையடைகள்',
    french: 'Les adverbes de fréquence',
    description: 'toujours, souvent, parfois, rarement, jamais.',
    explanation: [
      'அதிர்வெண் வரிசை: toujours (எப்போதும்) > souvent (அடிக்கடி) > parfois / quelquefois (சில சமயம்) > rarement (அரிதாக) > ne ... jamais (ஒருபோதும் இல்லை).',
      'இடம்: வினைச்சொல்லுக்குப் பின்னால்: "Je mange souvent au restaurant." Passé composé இல் avoir/être க்குப் பின்: "J’ai souvent mangé ici."',
      'மற்ற சொற்றொடர்கள்: tous les jours (தினமும்), une fois par semaine (வாரம் ஒருமுறை), de temps en temps (அவ்வப்போது).'
    ],
    visuals: [
      {
        type: 'cards',
        title: '100% → 0%',
        items: [
          { emoji: '🟩', fr: 'toujours', ta: 'எப்போதும்' },
          { emoji: '🟨', fr: 'souvent', ta: 'அடிக்கடி' },
          { emoji: '🟧', fr: 'parfois', ta: 'சில சமயம்' },
          { emoji: '🟥', fr: 'rarement', ta: 'அரிதாக' },
          { emoji: '⬛', fr: 'ne ... jamais', ta: 'ஒருபோதும் இல்லை' }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Je bois toujours du thé le matin.', ta: 'நான் காலையில் எப்போதும் தேநீர் குடிப்பேன்.' },
      { fr: 'Nous allons souvent au cinéma.', ta: 'நாங்கள் அடிக்கடி சினிமாவுக்குப் போவோம்.' },
      { fr: 'Il pleut rarement ici.', ta: 'இங்கே மழை அரிதாகவே பெய்யும்.' },
      { fr: 'Je ne fume jamais.', ta: 'நான் ஒருபோதும் புகைப்பதில்லை.' },
      { fr: 'une fois par mois', ta: 'மாதம் ஒருமுறை' }
    ],
    quiz: [
      { question: '"souvent" —', options: ['எப்போதும்', 'அடிக்கடி', 'அரிதாக'], answer: 1 },
      { fr: 'Le bon ordre —', question: 'சரியான வரிசை —', options: ['Je souvent lis.', 'Je lis souvent.', 'Souvent je lis jamais.'], answer: 1 },
      { question: '"de temps en temps" —', options: ['அவ்வப்போது', 'தினமும்', 'ஒருபோதும் இல்லை'], answer: 0 }
    ]
  },
  {
    id: 19,
    cover: '🐢',
    title: '-ment வினையடைகள்',
    french: 'Les adverbes de manière en -ment',
    description: 'lent → lentement — "எப்படி" என்பதைக் காட்டுதல்.',
    explanation: [
      'உருவாக்கம்: பெண்பால் பெயரடை (adjectif) + -ment: lent → lente → lentement (மெதுவாக), heureux → heureuse → heureusement.',
      'உயிரெழுத்தில் முடியும் பெயரடை (adjectif): ஆண்பால் + -ment: vrai → vraiment, poli → poliment.',
      '-ant / -ent முடிவுகள்: -amment / -emment: courant → couramment (சரளமாக), évident → évidemment. ஒழுங்கற்றவை: bon → bien, mauvais → mal.'
    ],
    visuals: [
      {
        type: 'table',
        title: 'பெயரடை (adjectif) → வினையடை',
        headers: ['பெயரடை (adjectif)', 'பெண்பால்', 'வினையடை'],
        rows: [
          ['lent', 'lente', 'lente|ment|'],
          ['doux', 'douce', 'douce|ment|'],
          ['vrai', '—', 'vrai|ment|'],
          ['courant', '—', 'cour|amment|'],
          ['bon', '—', '|bien|']
        ]
      }
    ],
    vocabulary: [
      { emoji: '🐢', fr: 'Parlez lentement, s’il vous plaît.', ta: 'தயவுசெய்து மெதுவாகப் பேசுங்கள்.' },
      { emoji: '🗣️', fr: 'Elle parle couramment français.', ta: 'அவள் சரளமாகப் பிரெஞ்சு பேசுகிறாள்.' },
      { emoji: '🍀', fr: 'Heureusement, il est arrivé.', ta: 'நல்லவேளை, அவன் வந்துவிட்டான்.' },
      { emoji: '🏃', fr: 'Il court rapidement.', ta: 'அவன் வேகமாக ஓடுகிறான்.' },
      { emoji: '💯', fr: 'C’est vraiment bon !', ta: 'உண்மையிலேயே நன்றாக இருக்கிறது!' }
    ],
    quiz: [
      { question: 'facile → ___', options: ['facilment', 'facilement', 'facilemment'], answer: 1 },
      { question: 'évident → ___', options: ['évidentement', 'évidemment', 'évidamment'], answer: 1 },
      { question: 'Il chante ___ . (bon)', options: ['bonnement', 'bien', 'bon'], answer: 1 }
    ]
  },
  {
    id: 20,
    cover: '⏱️',
    title: 'நேர முன்னிடைச் சொற்கள்',
    french: 'Les prépositions de temps',
    description: 'à, en, pendant, depuis, il y a, dans, avant, après.',
    explanation: [
      'à + மணி (à 8 heures), en + மாதம் / ஆண்டு / பருவம் (en mai, en 2025, en été — ஆனால் au printemps), le + தேதி (le 3 juin).',
      'depuis = ... முதல் / ... ஆக (இன்னும் தொடர்கிறது): "J’habite ici depuis 2020." il y a = ... முன்பு: "Je suis arrivé il y a deux ans." dans = ... இல் (எதிர்காலம்): "Je pars dans une heure."',
      'pendant = ... போது / ... நேரம் (கால அளவு): "J’ai dormi pendant 8 heures." avant / après: avant le dîner, après le cours.'
    ],
    visuals: [
      {
        type: 'timeline',
        title: 'il y a · depuis · dans',
        points: [
          { at: 15, fr: 'il y a 2 ans', ta: '2 ஆண்டுகளுக்கு முன்' },
          { at: 55, span: [15, 55], fr: 'maintenant', ta: 'depuis 2 ans (தொடர்கிறது)', now: true },
          { at: 85, fr: 'dans 1 heure', ta: '1 மணி நேரத்தில்' }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Le film commence à 20 heures.', ta: 'படம் இரவு 8 மணிக்குத் தொடங்கும்.' },
      { fr: 'Je suis né en 1998.', ta: 'நான் 1998 இல் பிறந்தேன்.' },
      { fr: 'J’apprends le français depuis six mois.', ta: 'நான் ஆறு மாதங்களாகப் பிரெஞ்சு கற்கிறேன்.' },
      { fr: 'Le train part dans dix minutes.', ta: 'ரயில் பத்து நிமிடங்களில் புறப்படும்.' },
      { fr: 'J’ai travaillé pendant trois heures.', ta: 'நான் மூன்று மணி நேரம் வேலை செய்தேன்.' }
    ],
    quiz: [
      { question: 'J’habite à Paris ___ trois ans. (இன்னும் வசிக்கிறேன்)', options: ['il y a', 'depuis', 'dans'], answer: 1 },
      { question: 'Je reviens ___ cinq minutes.', options: ['depuis', 'il y a', 'dans'], answer: 2 },
      { question: '___ juillet, il fait chaud.', options: ['En', 'Au', 'À'], answer: 0 }
    ]
  },
  {
    id: 21,
    cover: '🧳',
    title: 'இடமும் இயக்கமும்',
    french: 'Les prépositions de lieu et de déplacement',
    description: 'aller à / en / chez, venir de, partir pour...',
    explanation: [
      'எங்கே செல்கிறோம்: à + நகரம் / இடம் (à Lyon, à la gare), en / au / aux + நாடு, chez + நபர் (chez le médecin, chez moi).',
      'எங்கிருந்து: de + நகரம் / பெண்பால் நாடு (de Paris, de France), du / des + ஆண்பால் / பன்மை நாடு (du Japon, des États-Unis).',
      'இயக்க வினைகள்: partir pour / à (புறப்படுதல்), passer par (வழியாகச் செல்லுதல்), traverser (கடத்தல்), jusqu’à (வரை): "Je vais jusqu’à la gare."'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'நோக்கி / இருந்து',
        columns: [
          { title: '→ நோக்கி', tone: 'blue', items: [{ fr: 'à Lyon' }, { fr: 'en Italie' }, { fr: 'au Japon' }, { fr: 'chez Paul' }] },
          { title: '← இருந்து', tone: 'green', items: [{ fr: 'de Lyon' }, { fr: 'd’Italie' }, { fr: 'du Japon' }, { fr: 'de chez Paul' }] }
        ]
      }
    ],
    vocabulary: [
      { emoji: '🩺', fr: 'Je vais chez le médecin.', ta: 'நான் மருத்துவரிடம் போகிறேன்.' },
      { emoji: '🇯🇵', fr: 'Elle revient du Japon.', ta: 'அவள் ஜப்பானிலிருந்து திரும்புகிறாள்.' },
      { emoji: '✈️', fr: 'Nous partons pour Rome.', ta: 'நாங்கள் ரோம் புறப்படுகிறோம்.' },
      { emoji: '🛣️', fr: 'On passe par Lyon.', ta: 'நாம் லியோன் வழியாகச் செல்கிறோம்.' },
      { emoji: '🌉', fr: 'Traversez le pont.', ta: 'பாலத்தைக் கடந்து செல்லுங்கள்.' }
    ],
    quiz: [
      { question: 'Je vais ___ mes grands-parents.', options: ['à', 'chez', 'en'], answer: 1 },
      { question: 'Il arrive ___ États-Unis.', options: ['de', 'du', 'des'], answer: 2 },
      { question: 'Marche ___ la gare. (வரை)', options: ['jusqu’à', 'depuis', 'pendant'], answer: 0 }
    ]
  },
  {
    id: 22,
    cover: '⌛',
    title: 'கால அளவு',
    french: 'Les expressions de durée',
    description: 'pendant, depuis, en, pour, ça fait... que.',
    explanation: [
      'pendant = ஒரு செயல் நீடித்த நேரம் (முடிந்தது): "J’ai vécu à Chennai pendant dix ans."',
      'depuis / ça fait ... que / il y a ... que = இன்னும் தொடர்வது: "Ça fait deux heures que j’attends !" (இரண்டு மணி நேரமாகக் காத்திருக்கிறேன்!).',
      'en = ஒரு செயலை முடிக்க எடுத்த நேரம்: "J’ai fait le gâteau en une heure." pour = திட்டமிட்ட கால அளவு: "Je pars pour une semaine."'
    ],
    visuals: [
      {
        type: 'cards',
        title: 'எந்தச் சொல்?',
        items: [
          { emoji: '🛌', fr: 'pendant 8 heures', ta: 'நீடித்தது — முடிந்தது' },
          { emoji: '⏳', fr: 'depuis 2 heures', ta: 'இன்னும் தொடர்கிறது' },
          { emoji: '🏁', fr: 'en 1 heure', ta: 'முடிக்க ஆன நேரம்' },
          { emoji: '🧳', fr: 'pour une semaine', ta: 'திட்டமிட்ட காலம்' }
        ]
      }
    ],
    vocabulary: [
      { fr: 'J’ai dormi pendant huit heures.', ta: 'நான் எட்டு மணி நேரம் தூங்கினேன்.' },
      { fr: 'Ça fait longtemps !', ta: 'ரொம்ப நாளாச்சு!' },
      { fr: 'Il a lu le livre en deux jours.', ta: 'அவன் அந்தப் புத்தகத்தை இரண்டு நாளில் படித்து முடித்தான்.' },
      { fr: 'Je pars en France pour un mois.', ta: 'நான் ஒரு மாதத்துக்குப் பிரான்ஸ் செல்கிறேன்.' },
      { fr: 'Ça fait une heure que je t’attends.', ta: 'ஒரு மணி நேரமாக உனக்காகக் காத்திருக்கிறேன்.' }
    ],
    quiz: [
      { question: 'J’ai fini l’exercice ___ dix minutes.', options: ['pendant', 'en', 'depuis'], answer: 1 },
      { question: 'Il travaille ici ___ 2019.', options: ['pendant', 'depuis', 'pour'], answer: 1 },
      { question: 'Nous avons marché ___ deux heures.', options: ['pendant', 'depuis', 'dans'], answer: 0 }
    ]
  },
  {
    id: 23,
    cover: '👻',
    title: 'பொதுச் சுட்டுப்பெயர்கள் (pronom)',
    french: 'Les pronoms indéfinis : quelqu’un, personne, rien',
    description: 'யாரோ, யாருமில்லை, ஏதோ, எதுவுமில்லை.',
    explanation: [
      'நேர்மறை: quelqu’un (யாரோ), quelque chose (ஏதோ), tout le monde (எல்லோரும்), tout (எல்லாம்).',
      'எதிர்மறை (ne உடன்): ne ... personne (யாருமில்லை), ne ... rien (எதுவுமில்லை): "Je ne vois personne." "Il ne mange rien."',
      'எழுவாயாக (sujet) வந்தால் முன்னால்: "Personne n’est venu." "Rien n’est impossible." பெயரடையுடன் (adjectif) "de": "quelque chose de bon", "rien de spécial".'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'நேர்மறை ↔ எதிர்மறை (négation)',
        columns: [
          { title: 'நேர்மறை', tone: 'green', items: [{ emoji: '🙋', fr: 'quelqu’un' }, { emoji: '🎁', fr: 'quelque chose' }] },
          { title: 'எதிர்மறை (négation)', tone: 'pink', items: [{ emoji: '🚷', fr: 'ne ... personne' }, { emoji: '🫙', fr: 'ne ... rien' }] }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Quelqu’un a appelé.', ta: 'யாரோ அழைத்தார்கள்.' },
      { fr: 'Tu veux quelque chose ?', ta: 'உனக்கு ஏதாவது வேண்டுமா?' },
      { fr: 'Je ne connais personne ici.', ta: 'எனக்கு இங்கே யாரையும் தெரியாது.' },
      { fr: 'Il n’y a rien dans le frigo.', ta: 'குளிர்சாதனப் பெட்டியில் எதுவுமில்லை.' },
      { fr: 'Tout le monde est là.', ta: 'எல்லோரும் இங்கே இருக்கிறார்கள்.' },
      { fr: 'Rien de grave.', ta: 'ஒன்றும் பெரிய விஷயமில்லை.' }
    ],
    quiz: [
      { question: '"Il y a quelqu’un ?" — "Non, il n’y a ___."', options: ['rien', 'personne', 'quelqu’un'], answer: 1 },
      { question: 'Je n’ai ___ mangé.', options: ['personne', 'rien', 'jamais rien'], answer: 1 },
      { question: 'quelque chose ___ intéressant', options: ['de', 'que', 'à'], answer: 0 }
    ]
  },
  {
    id: 24,
    cover: '🚫',
    title: 'எதிர்மறையின் (négation) பிற வடிவங்கள்',
    french: 'La négation : ne… jamais, plus, rien, personne',
    description: 'ஒருபோதும் இல்லை, இனி இல்லை, எதுவுமில்லை, யாருமில்லை.',
    explanation: [
      'ne ... jamais (ஒருபோதும் இல்லை), ne ... plus (இனி இல்லை), ne ... rien (எதுவுமில்லை), ne ... personne (யாருமில்லை), ne ... pas encore (இன்னும் இல்லை).',
      'இடம்: ne + வினை + jamais/plus/rien: "Je ne fume plus." Passé composé இல்: "Je n’ai jamais vu la neige." ஆனால் personne கடைசியில்: "Je n’ai vu personne."',
      'அன்றாடப் பேச்சில் "ne" அடிக்கடி விடப்படும்: "J’sais pas", "Je fume plus." — ஆனால் எழுதும்போது எப்போதும் "ne" வேண்டும்.'
    ],
    visuals: [
      {
        type: 'table',
        title: 'நேர்மறை → எதிர்மறை (négation)',
        headers: ['நேர்மறை', 'எதிர்மறை (négation)'],
        rows: [
          ['toujours / souvent', 'ne ... |jamais|'],
          ['encore (இன்னும்)', 'ne ... |plus|'],
          ['quelque chose', 'ne ... |rien|'],
          ['quelqu’un', 'ne ... |personne|'],
          ['déjà (ஏற்கனவே)', 'ne ... |pas encore|']
        ]
      }
    ],
    vocabulary: [
      { fr: 'Je ne mange jamais de viande.', ta: 'நான் ஒருபோதும் இறைச்சி சாப்பிடுவதில்லை.' },
      { fr: 'Il n’habite plus ici.', ta: 'அவன் இனி இங்கே வசிப்பதில்லை.' },
      { fr: 'Je n’ai rien compris.', ta: 'எனக்கு எதுவுமே புரியவில்லை.' },
      { fr: 'Nous n’avons vu personne.', ta: 'நாங்கள் யாரையும் பார்க்கவில்லை.' },
      { fr: 'Elle n’est pas encore arrivée.', ta: 'அவள் இன்னும் வரவில்லை.' }
    ],
    quiz: [
      { question: 'Tu fumes encore ? — Non, je ne fume ___ .', options: ['jamais', 'plus', 'rien'], answer: 1 },
      { question: 'Je n’ai ___ vu Paris. (ஒருபோதும்)', options: ['jamais', 'personne', 'plus'], answer: 0 },
      { fr: 'Le bon ordre —', question: 'சரியான வரிசை —', options: ['Je n’ai personne vu.', 'Je n’ai vu personne.', 'Je personne n’ai vu.'], answer: 1 }
    ]
  },
  {
    id: 25,
    cover: '🎩',
    title: 'இடமாற்றக் கேள்விகள்',
    french: 'L’interrogation avec inversion',
    description: 'Parlez-vous français ? — முறைசார் கேள்வி.',
    explanation: [
      'வினைச்சொல் + "-" + எழுவாய்ச் (sujet) சுட்டுப்பெயர் (pronom): "Vous parlez" → "Parlez-vous ?" "Tu viens" → "Viens-tu ?" இது முறைசார் / எழுத்து மொழி.',
      'வினை உயிரெழுத்தில் முடிந்து il/elle/on வந்தால் "-t-" சேர்க்கவும்: "Parle-t-il ?", "A-t-elle ?", "Va-t-on ?"',
      'எழுவாய் (sujet) பெயர்ச்சொல்லாக இருந்தால்: பெயர் + வினை + சுட்டுப்பெயர் (pronom): "Marie vient-elle ?" கேள்விச் சொல்லுடன்: "Où habitez-vous ?" "Quand pars-tu ?"'
    ],
    visuals: [
      {
        type: 'formula',
        title: 'இடமாற்றம்',
        parts: [
          { text: 'Vous parlez français.', ta: 'சாதாரணம்' },
          { text: '→', op: true },
          { text: 'Parlez-vous français ?', ta: 'இடமாற்றக் கேள்வி' }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Parlez-vous anglais ?', ta: 'நீங்கள் ஆங்கிலம் பேசுவீர்களா?' },
      { fr: 'Où habitez-vous ?', ta: 'நீங்கள் எங்கே வசிக்கிறீர்கள்?' },
      { fr: 'Comment vas-tu ?', ta: 'நீ எப்படி இருக்கிறாய்?' },
      { fr: 'A-t-il des enfants ?', ta: 'அவருக்குக் குழந்தைகள் உண்டா?' },
      { fr: 'Votre fils travaille-t-il ici ?', ta: 'உங்கள் மகன் இங்கே வேலை செய்கிறாரா?' }
    ],
    quiz: [
      { fr: '« Tu aimes le cricket ? » → avec inversion', question: '"Tu aimes le cricket ?" → இடமாற்றம்', options: ['Aimes-tu le cricket ?', 'Tu-aimes le cricket ?', 'Aime-t-tu le cricket ?'], answer: 0 },
      { question: 'Parle-___-elle tamoul ?', options: ['t', 's', 'il'], answer: 0 },
      { fr: '« Paul vient ? » → forme soutenue', question: '"Paul vient ?" → முறைசார்', options: ['Vient Paul ?', 'Paul vient-il ?', 'Vient-il Paul ?'], answer: 1 }
    ]
  },
  {
    id: 26,
    cover: '👫',
    title: 'être உடன் participe இணக்கம் (accord)',
    french: 'L’accord du participe passé avec être',
    description: 'allé, allée, allés, allées — எழுவாய்க்கு (sujet) ஏற்ப.',
    explanation: [
      'Passé composé இல் "être" உடன் வரும்போது participe passé எழுவாயின் (sujet) பால், எண்ணுக்கு ஏற்ப மாறும்: பெண்பால் +e, பன்மை +s.',
      '"être" உடன் வரும் வினைகள் (இயக்கம், நிலை மாற்றம் — ஜோடிகளாக நினைவில் வைக்கலாம்): devenir, revenir, monter, rester, sortir, venir, aller, naître, descendre, entrer, rentrer, tomber, retourner, arriver, mourir, partir + எல்லாப் பிரதிபலிப்பு வினைகளும்.',
      'உதாரணம்: il est parti, elle est partie, ils sont partis, elles sont parties. "Nous sommes arrivé(e)s."'
    ],
    visuals: [
      {
        type: 'table',
        title: 'partir — passé composé',
        headers: ['', 'ஆண்பால்', 'பெண்பால்'],
        rows: [
          ['je suis', 'parti', 'parti|e|'],
          ['tu es', 'parti', 'parti|e|'],
          ['il / elle est', 'parti', 'parti|e|'],
          ['nous sommes', 'parti|s|', 'parti|es|'],
          ['vous êtes', 'parti(|s|)', 'parti|e(s)|'],
          ['ils / elles sont', 'parti|s|', 'parti|es|']
        ]
      }
    ],
    vocabulary: [
      { emoji: '👩', fr: 'Elle est née en 2000.', ta: 'அவள் 2000 இல் பிறந்தாள்.' },
      { emoji: '🏠', fr: 'Ils sont restés à la maison.', ta: 'அவர்கள் வீட்டிலேயே இருந்தனர்.' },
      { emoji: '🍂', fr: 'Elle est tombée.', ta: 'அவள் விழுந்தாள்.' },
      { emoji: '👭', fr: 'Mes sœurs sont venues.', ta: 'என் சகோதரிகள் வந்தனர்.' },
      { emoji: '🌙', fr: 'Nous sommes rentrés tard.', ta: 'நாங்கள் தாமதமாக வீடு திரும்பினோம்.' }
    ],
    quiz: [
      { question: 'Marie est ___ à Paris. (aller)', options: ['allé', 'allée', 'allés'], answer: 1 },
      { question: 'Les garçons sont ___ . (sortir)', options: ['sorti', 'sorties', 'sortis'], answer: 2 },
      { fr: 'Quel verbe se conjugue avec « être » ?', question: 'எந்த வினை "être" உடன் வரும்?', options: ['manger', 'arriver', 'regarder'], answer: 1 }
    ]
  },
  {
    id: 27,
    cover: '🧩',
    title: 'avoir உடன் participe இணக்கம் (accord)',
    french: 'L’accord du participe passé : introduction avec avoir',
    description: 'பொதுவாக மாறாது — ஆனால் COD முன்னால் வந்தால்...',
    explanation: [
      '"avoir" உடன் participe passé பொதுவாக மாறாது: "Elle a mangé", "Ils ont mangé" — எழுவாய்க்கு (sujet) ஏற்ப மாறாது!',
      'விதிவிலக்கு: நேரடிச் செயப்படுபொருள் (COD) வினைக்கு முன்னால் வந்தால், participe passé அதற்கு ஏற்ப மாறும்: "J’ai acheté la robe" → "Je l’ai achetée."',
      'que உடனும்: "La robe que j’ai achetée." "Les fleurs que tu as offertes." (பொருள் முன்னால் உள்ளது).'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'COD எங்கே?',
        columns: [
          { title: 'COD பின்னால் → மாற்றமில்லை', tone: 'blue', items: [{ fr: 'J’ai vu la tour Eiffel.' }, { fr: 'Elle a pris les clés.' }] },
          { title: 'COD முன்னால் → இணக்கம் (accord)', tone: 'pink', items: [{ fr: 'Je l’ai vue.' }, { fr: 'Elle les a prises.' }] }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Elles ont fini.', ta: 'அவர்கள் முடித்துவிட்டனர் (மாற்றமில்லை).' },
      { fr: 'Ta lettre ? Je l’ai lue.', ta: 'உன் கடிதமா? அதைப் படித்துவிட்டேன்.' },
      { fr: 'Les photos que j’ai prises', ta: 'நான் எடுத்த புகைப்படங்கள்' },
      { fr: 'Tes clés ? Je les ai trouvées.', ta: 'உன் சாவிகளா? அவற்றைக் கண்டுபிடித்தேன்.' },
      { fr: 'Ma mère ? Je lui ai téléphoné.', ta: 'என் அம்மாவா? அவருக்குத் தொலைபேசினேன் (lui → மாற்றமில்லை).' }
    ],
    quiz: [
      { question: 'Mes sœurs ont ___ un film. (regarder)', options: ['regardé', 'regardées', 'regardés'], answer: 0 },
      { question: 'La pomme ? Je l’ai ___ . (manger)', options: ['mangé', 'mangée', 'mangés'], answer: 1 },
      { question: 'Les livres que j’ai ___ (lire)', options: ['lu', 'lus', 'lues'], answer: 1 }
    ]
  },
  {
    id: 28,
    cover: '➡️',
    title: 'வினை + infinitif',
    french: 'Les verbes suivis de l’infinitif',
    description: 'aimer danser, vouloir partir, savoir nager...',
    explanation: [
      'சில வினைகளுக்குப் பின் நேரடியாக infinitif வரும் (முன்னிடைச் சொல் இல்லாமல்): aimer, adorer, détester, préférer, vouloir, pouvoir, devoir, savoir, aller, espérer.',
      '"J’aime lire." "Je sais conduire." (எனக்கு ஓட்டத் தெரியும்). "J’espère venir."',
      'எதிர்மறை (négation): ne ... pas முதல் வினையைச் சுற்றி: "Je ne veux pas partir." சுட்டுப்பெயர் (pronom) infinitif க்கு முன்: "Je veux le voir."'
    ],
    visuals: [
      {
        type: 'formula',
        title: 'அமைப்பு',
        parts: [
          { text: 'aimer / vouloir / savoir...', ta: 'மாறும் வினை' },
          { text: '+', op: true },
          { text: 'infinitif', ta: 'நேரடியாக' }
        ],
        example: { fr: 'Je sais nager.', ta: 'எனக்கு நீச்சல் தெரியும்.' }
      }
    ],
    vocabulary: [
      { emoji: '💃', fr: 'J’adore danser.', ta: 'எனக்கு நடனம் மிகவும் பிடிக்கும்.' },
      { emoji: '🏊', fr: 'Tu sais nager ?', ta: 'உனக்கு நீச்சல் தெரியுமா?' },
      { emoji: '🚗', fr: 'Il préfère conduire.', ta: 'அவன் ஓட்டுவதையே விரும்புகிறான்.' },
      { emoji: '🙏', fr: 'J’espère réussir.', ta: 'வெற்றி பெறுவேன் என்று நம்புகிறேன்.' },
      { emoji: '👀', fr: 'Je veux le voir.', ta: 'எனக்கு அவனைப் பார்க்க வேண்டும்.' }
    ],
    quiz: [
      { question: 'Elle sait ___ . (cuisiner)', options: ['cuisine', 'cuisiner', 'cuisiné'], answer: 1 },
      { fr: 'La forme correcte —', question: 'சரியானது —', options: ['J’aime de lire.', 'J’aime lire.', 'J’aime à lire.'], answer: 1 },
      { fr: 'Forme négative : « Je veux partir » →', question: 'எதிர்மறை (négation): "Je veux partir" →', options: ['Je veux ne pas partir.', 'Je ne veux pas partir.', 'Je ne veux partir pas.'], answer: 1 }
    ]
  },
  {
    id: 29,
    cover: '🔀',
    title: 'à அல்லது de உடன் வரும் வினைகள்',
    french: 'Les verbes suivis de à et de',
    description: 'commencer à, apprendre à, décider de, essayer de...',
    explanation: [
      '"à" + infinitif: commencer à, apprendre à, aider à, réussir à, continuer à, penser à: "J’apprends à conduire."',
      '"de" + infinitif: décider de, essayer de, oublier de, finir de, arrêter de, refuser de, avoir besoin de: "J’essaie de comprendre."',
      'நபருடன்: parler à quelqu’un / parler de quelque chose, demander à quelqu’un de faire: "Je demande à Paul de venir."'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'à அல்லது de?',
        columns: [
          { title: '+ à', tone: 'blue', items: [{ fr: 'commencer à' }, { fr: 'apprendre à' }, { fr: 'réussir à' }, { fr: 'aider à' }] },
          { title: '+ de', tone: 'green', items: [{ fr: 'décider de' }, { fr: 'essayer de' }, { fr: 'oublier de' }, { fr: 'arrêter de' }] }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Il commence à pleuvoir.', ta: 'மழை பெய்யத் தொடங்குகிறது.' },
      { fr: 'J’apprends à jouer du piano.', ta: 'நான் பியானோ வாசிக்கக் கற்கிறேன்.' },
      { fr: 'J’ai oublié de fermer la porte.', ta: 'கதவை மூட மறந்துவிட்டேன்.' },
      { fr: 'Elle a arrêté de fumer.', ta: 'அவள் புகைப்பதை நிறுத்தினாள்.' },
      { fr: 'Nous avons décidé de partir.', ta: 'நாங்கள் கிளம்ப முடிவு செய்தோம்.' }
    ],
    quiz: [
      { question: 'J’essaie ___ dormir.', options: ['à', 'de', '—'], answer: 1 },
      { question: 'Il a réussi ___ trouver un travail.', options: ['à', 'de', '—'], answer: 0 },
      { question: 'N’oublie pas ___ m’appeler !', options: ['à', 'de', '—'], answer: 1 }
    ]
  },
  {
    id: 30,
    cover: '❓',
    title: 'காரணம் சொல்லுதல்',
    french: 'Les expressions de cause simples',
    description: 'parce que, car, à cause de, grâce à.',
    explanation: [
      '"parce que" + வாக்கியம் — "Pourquoi ?" க்குப் பதில்: "Je reste à la maison parce que je suis malade."',
      '"car" — parce que போலவே, எழுத்தில் அதிகம்; வாக்கியத்தின் தொடக்கத்தில் வராது.',
      '"à cause de" + பெயர்ச்சொல் (எதிர்மறைக் (négation) காரணம்): "à cause de la pluie". "grâce à" + பெயர்ச்சொல் (நேர்மறைக் காரணம்): "grâce à toi".'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'வாக்கியமா பெயர்ச்சொல்லா?',
        columns: [
          { title: '+ வாக்கியம்', tone: 'blue', items: [{ fr: 'parce qu’il pleut' }, { fr: 'car il est tard' }] },
          { title: '+ பெயர் (😞)', tone: 'pink', items: [{ emoji: '🌧️', fr: 'à cause de la pluie' }] },
          { title: '+ பெயர் (😊)', tone: 'green', items: [{ emoji: '🤝', fr: 'grâce à ton aide' }] }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Pourquoi tu es en retard ? — Parce que j’ai raté le bus.', ta: 'ஏன் தாமதம்? — பேருந்தைத் தவறவிட்டேன்.' },
      { fr: 'Je prends un parapluie car il va pleuvoir.', ta: 'மழை வரும் என்பதால் குடை எடுக்கிறேன்.' },
      { fr: 'Le match est annulé à cause de la neige.', ta: 'பனியால் போட்டி ரத்து செய்யப்பட்டது.' },
      { fr: 'J’ai réussi grâce à mon professeur.', ta: 'என் ஆசிரியரால் நான் வெற்றி பெற்றேன்.' },
      { fr: 'Comme il pleut, je reste à la maison.', ta: 'மழை பெய்வதால் வீட்டில் இருக்கிறேன்.' }
    ],
    quiz: [
      { question: 'Je suis fatigué ___ j’ai mal dormi.', options: ['parce que', 'à cause de', 'grâce à'], answer: 0 },
      { question: 'Le vol est en retard ___ l’orage.', options: ['grâce à', 'à cause de', 'parce que'], answer: 1 },
      { question: 'J’ai trouvé un appartement ___ toi. Merci !', options: ['à cause de', 'grâce à', 'car'], answer: 1 }
    ]
  },
  {
    id: 31,
    cover: '🎯',
    title: 'நோக்கம் சொல்லுதல்',
    french: 'Les expressions de but simples',
    description: 'pour, afin de — "... க்காக".',
    explanation: [
      '"pour" + infinitif (அதே எழுவாய் (sujet)): "J’apprends le français pour travailler en France."',
      '"pour" + பெயர்ச்சொல்: "C’est pour toi." "Je vais à la pharmacie pour des médicaments."',
      '"afin de" + infinitif — pour போலவே, முறைசார் மொழியில்: "Je vous écris afin de réserver une chambre."'
    ],
    visuals: [
      {
        type: 'formula',
        title: 'செயல் → நோக்கம்',
        parts: [
          { text: 'J’économise', ta: 'நான் சேமிக்கிறேன்' },
          { text: '→', op: true },
          { text: 'pour', ta: '... க்காக' },
          { text: '+', op: true },
          { text: 'acheter une voiture', ta: 'கார் வாங்க' }
        ]
      }
    ],
    vocabulary: [
      { emoji: '🇫🇷', fr: 'J’apprends le français pour étudier à Paris.', ta: 'பாரிஸில் படிக்கப் பிரெஞ்சு கற்கிறேன்.' },
      { emoji: '🏃', fr: 'Je cours pour rester en forme.', ta: 'உடல் நலத்துடன் இருக்க ஓடுகிறேன்.' },
      { emoji: '💰', fr: 'Il travaille pour gagner de l’argent.', ta: 'பணம் சம்பாதிக்க அவன் வேலை செய்கிறான்.' },
      { emoji: '✉️', fr: 'Je vous contacte afin de prendre rendez-vous.', ta: 'சந்திப்பு நேரம் பெற உங்களைத் தொடர்பு கொள்கிறேன்.' },
      { fr: 'Je pars tôt pour ne pas être en retard.', ta: 'தாமதம் ஆகாமல் இருக்கச் சீக்கிரம் கிளம்புகிறேன்.' }
    ],
    quiz: [
      { question: 'Je mange des légumes ___ être en bonne santé.', options: ['parce que', 'pour', 'à cause de'], answer: 1 },
      { question: '"afin de" —', options: ['... ஏனென்றால்', '... க்காக (நோக்கம்)', '... இருந்தாலும்'], answer: 1 },
      { question: 'Je vais à la poste ___ envoyer un colis.', options: ['pour', 'car', 'grâce à'], answer: 0 }
    ]
  }
];

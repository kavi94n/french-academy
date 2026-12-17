// A1 – Conjugaison (programme topics not covered by the original lessons).

export default [
  {
    id: 35,
    cover: '🚶',
    title: 'Aller மற்றும் Venir',
    french: 'Aller et venir',
    description: 'போதல் மற்றும் வருதல் — இரண்டு முக்கிய ஒழுங்கற்ற வினைகள்.',
    explanation: [
      'Aller (போதல்): je vais, tu vas, il/elle va, nous allons, vous allez, ils/elles vont. "à" உடன்: "Je vais à l’école", "au marché".',
      'Venir (வருதல்): je viens, tu viens, il/elle vient, nous venons, vous venez, ils/elles viennent. "de" உடன்: "Je viens de Chennai", "du bureau".',
      '"Ça va ?" (எப்படி இருக்கிறாய்?) — aller வினையிலிருந்தே வருகிறது. "Tu viens ?" = நீ வருகிறாயா?'
    ],
    visuals: [
      {
        type: 'table',
        title: 'நிகழ்காலம்',
        headers: ['', 'aller (போதல்)', 'venir (வருதல்)'],
        rows: [
          ['je', 'vais', 'viens'],
          ['tu', 'vas', 'viens'],
          ['il / elle', 'va', 'vient'],
          ['nous', 'allons', 'venons'],
          ['vous', 'allez', 'venez'],
          ['ils / elles', 'vont', 'viennent']
        ]
      }
    ],
    vocabulary: [
      { emoji: '🏫', fr: 'Je vais à l’école.', ta: 'நான் பள்ளிக்குப் போகிறேன்.' },
      { emoji: '🛒', fr: 'Nous allons au supermarché.', ta: 'நாங்கள் சூப்பர்மார்க்கெட்டுக்குப் போகிறோம்.' },
      { emoji: '🛬', fr: 'Elle vient de Paris.', ta: 'அவள் பாரிஸிலிருந்து வருகிறாள்.' },
      { emoji: '🎉', fr: 'Tu viens à la fête ?', ta: 'நீ விருந்துக்கு வருகிறாயா?' },
      { emoji: '👍', fr: 'Ça va ? — Ça va bien.', ta: 'எப்படி இருக்கிறாய்? — நன்றாக இருக்கிறேன்.' }
    ],
    quiz: [
      { question: 'Ils ___ au cinéma. (aller)', options: ['vont', 'allent', 'vais', 'allez'], answer: 0 },
      { question: 'Vous ___ d’où ? (venir)', options: ['venons', 'venez', 'viennent', 'viens'], answer: 1 },
      { question: 'Nous ___ à la plage. (aller)', options: ['allons', 'vont', 'allez', 'va'], answer: 0 }
    ]
  },
  {
    id: 36,
    cover: '🛠️',
    title: 'Faire மற்றும் Prendre',
    french: 'Faire et prendre',
    description: 'செய்தல் மற்றும் எடுத்தல் — பல சொற்றொடர்களில் பயன்படும்.',
    explanation: [
      'Faire (செய்தல்): je fais, tu fais, il fait, nous faisons, vous faites, ils font. "vous faites" — "faisez" அல்ல!',
      'Prendre (எடுத்தல்): je prends, tu prends, il prend, nous prenons, vous prenez, ils prennent. அதே மாதிரி: apprendre (கற்றல்), comprendre (புரிதல்).',
      'பொதுவான சொற்றொடர்கள்: faire du sport, faire la cuisine (சமைத்தல்), faire les courses (கடைக்குப் போதல்); prendre le bus, prendre un café, prendre une douche.'
    ],
    visuals: [
      {
        type: 'table',
        title: 'நிகழ்காலம்',
        headers: ['', 'faire', 'prendre'],
        rows: [
          ['je', 'fais', 'prends'],
          ['tu', 'fais', 'prends'],
          ['il / elle', 'fait', 'prend'],
          ['nous', 'faisons', 'prenons'],
          ['vous', '|faites|', 'prenez'],
          ['ils / elles', '|font|', '|prennent|']
        ]
      }
    ],
    vocabulary: [
      { emoji: '🏃', fr: 'Je fais du sport.', ta: 'நான் உடற்பயிற்சி செய்கிறேன்.' },
      { emoji: '🍳', fr: 'Ma mère fait la cuisine.', ta: 'என் அம்மா சமைக்கிறார்.' },
      { emoji: '🛍️', fr: 'Nous faisons les courses.', ta: 'நாங்கள் பொருட்கள் வாங்குகிறோம்.' },
      { emoji: '🚌', fr: 'Je prends le bus.', ta: 'நான் பேருந்தில் செல்கிறேன்.' },
      { emoji: '☕', fr: 'Tu prends un café ?', ta: 'நீ காபி குடிக்கிறாயா?' },
      { emoji: '📘', fr: 'J’apprends le français.', ta: 'நான் பிரெஞ்சு கற்கிறேன்.' }
    ],
    quiz: [
      { question: 'Qu’est-ce que vous ___ ? (faire)', options: ['faisez', 'faites', 'font', 'fais'], answer: 1 },
      { question: 'Ils ___ le train. (prendre)', options: ['prendent', 'prennent', 'prenent', 'prend'], answer: 1 },
      { question: 'Je ne ___ pas. (comprendre)', options: ['comprends', 'comprend', 'comprenons', 'comprennent'], answer: 0 }
    ]
  },
  {
    id: 37,
    cover: '💪',
    title: 'விருப்பம், இயலுமை, கடமை: Vouloir, Pouvoir, Devoir',
    french: 'Vouloir, pouvoir et devoir',
    description: 'விரும்புதல், முடிதல், வேண்டியிருத்தல் + infinitif.',
    explanation: [
      'இந்த மூன்று வினைகளுக்குப் பின் இன்னொரு வினை அடிப்படை வடிவில் (infinitif) வரும்: "Je veux dormir", "Je peux venir", "Je dois partir".',
      'Vouloir: je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent. Pouvoir: je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent.',
      'Devoir: je dois, tu dois, il doit, nous devons, vous devez, ils doivent. மரியாதையாகக் கேட்க: "Je voudrais" (வேண்டும்), "Pouvez-vous...?" (முடியுமா?).'
    ],
    visuals: [
      {
        type: 'table',
        title: 'நிகழ்காலம்',
        headers: ['', 'vouloir (விரும்பு)', 'pouvoir (முடி)', 'devoir (வேண்டும்)'],
        rows: [
          ['je', 'veux', 'peux', 'dois'],
          ['tu', 'veux', 'peux', 'dois'],
          ['il / elle', 'veut', 'peut', 'doit'],
          ['nous', 'voulons', 'pouvons', 'devons'],
          ['vous', 'voulez', 'pouvez', 'devez'],
          ['ils / elles', 'veulent', 'peuvent', 'doivent']
        ]
      },
      {
        type: 'formula',
        title: 'அமைப்பு',
        parts: [
          { text: 'vouloir / pouvoir / devoir', ta: 'மாறும்' },
          { text: '+', op: true },
          { text: 'infinitif', ta: 'மாறாது' }
        ],
        example: { fr: 'Je peux parler français.', ta: 'என்னால் பிரெஞ்சு பேச முடியும்.' }
      }
    ],
    vocabulary: [
      { emoji: '😴', fr: 'Je veux dormir.', ta: 'நான் தூங்க வேண்டும் (விருப்பம்).' },
      { emoji: '🙋', fr: 'Je peux entrer ?', ta: 'நான் உள்ளே வரலாமா?' },
      { emoji: '📝', fr: 'Tu dois faire tes devoirs.', ta: 'நீ வீட்டுப்பாடம் செய்ய வேண்டும்.' },
      { emoji: '🤝', fr: 'Pouvez-vous m’aider ?', ta: 'எனக்கு உதவ முடியுமா?' },
      { emoji: '🚪', fr: 'Nous devons partir.', ta: 'நாங்கள் கிளம்ப வேண்டும்.' }
    ],
    quiz: [
      { question: 'Ils ___ venir demain. (pouvoir)', options: ['peuvent', 'pouvent', 'peut', 'pouvons'], answer: 0 },
      { question: 'Tu ___ un thé ? (vouloir)', options: ['veut', 'veux', 'voulez', 'veulent'], answer: 1 },
      { question: 'Je dois ___ . (travailler)', options: ['travaille', 'travaillé', 'travailler', 'travailles'], answer: 2 }
    ]
  },
  {
    id: 38,
    cover: '🪞',
    title: 'பிரதிபலிப்பு வினைகள் — நிகழ்காலம்',
    french: 'Les verbes pronominaux au présent',
    description: 'se laver, s’appeler, se coucher — தன்னைத்தானே செய்யும் செயல்கள்.',
    explanation: [
      'பிரதிபலிப்பு வினைகள் "se" உடன் வரும்: se laver (தன்னைக் கழுவுதல் / குளித்தல்), s’appeler (பெயர் கொண்டிருத்தல்).',
      'சுட்டுப்பெயர் (pronom) எழுவாய்க்கு (sujet) ஏற்ப மாறும்: je me, tu te, il/elle se, nous nous, vous vous, ils/elles se. உயிரெழுத்துக்கு முன்: m’, t’, s’.',
      'எதிர்மறை (négation): "ne" சுட்டுப்பெயருக்கு (pronom) முன்: "Je ne me lève pas tôt." (நான் சீக்கிரம் எழுவதில்லை).'
    ],
    visuals: [
      {
        type: 'table',
        title: 's’appeler மற்றும் se laver',
        headers: ['', 's’appeler', 'se laver'],
        rows: [
          ['je', '|m’|appelle', '|me| lave'],
          ['tu', '|t’|appelles', '|te| laves'],
          ['il / elle', '|s’|appelle', '|se| lave'],
          ['nous', '|nous| appelons', '|nous| lavons'],
          ['vous', '|vous| appelez', '|vous| lavez'],
          ['ils / elles', '|s’|appellent', '|se| lavent']
        ]
      }
    ],
    vocabulary: [
      { emoji: '📛', fr: 'Je m’appelle Arun.', ta: 'என் பெயர் அருண்.' },
      { emoji: '⏰', fr: 'Je me réveille à 6 heures.', ta: 'நான் 6 மணிக்கு விழிக்கிறேன்.' },
      { emoji: '🧼', fr: 'Tu te laves les mains.', ta: 'நீ கைகளைக் கழுவுகிறாய்.' },
      { emoji: '🪥', fr: 'Il se brosse les dents.', ta: 'அவன் பல் துலக்குகிறான்.' },
      { emoji: '🛏️', fr: 'Nous nous couchons à 22 heures.', ta: 'நாங்கள் 10 மணிக்குத் தூங்குகிறோம்.' }
    ],
    quiz: [
      { question: 'Elle ___ appelle Sita.', options: ['se', 's’', 'me', 'te'], answer: 1 },
      { question: 'Nous ___ levons tôt.', options: ['se', 'vous', 'nous', 'me'], answer: 2 },
      { fr: 'Forme négative : « Je me couche tard » →', question: 'எதிர்மறை (négation): "Je me couche tard" →', options: ['Je me ne couche pas tard.', 'Je ne me couche pas tard.', 'Je ne couche me pas tard.'], answer: 1 }
    ]
  },
  {
    id: 39,
    cover: '🗂️',
    title: 'ஒழுங்கான மற்றும் ஒழுங்கற்ற வினைகள்',
    french: 'Les verbes réguliers et irréguliers courants',
    description: '-ER, -IR வினைகள் மற்றும் அடிக்கடி வரும் ஒழுங்கற்றவை.',
    explanation: [
      'மூன்று குழுக்கள்: 1) -er (parler) — மிக அதிகம், ஒழுங்கானவை. 2) -ir, nous வடிவில் "-issons" (finir, choisir) — ஒழுங்கானவை. 3) மற்றவை — ஒழுங்கற்றவை (être, avoir, aller, faire, voir, savoir...).',
      'Finir: je finis, tu finis, il finit, nous finissons, vous finissez, ils finissent.',
      'அடிக்கடி வரும் ஒழுங்கற்றவை: voir (je vois), savoir (je sais), dire (je dis), lire (je lis), écrire (j’écris), boire (je bois), sortir (je sors), dormir (je dors).'
    ],
    visuals: [
      {
        type: 'table',
        title: '2வது குழு: finir, choisir',
        headers: ['', 'finir (முடித்தல்)', 'choisir (தேர்ந்தெடுத்தல்)'],
        rows: [
          ['je', 'fin|is|', 'chois|is|'],
          ['tu', 'fin|is|', 'chois|is|'],
          ['il / elle', 'fin|it|', 'chois|it|'],
          ['nous', 'fin|issons|', 'chois|issons|'],
          ['vous', 'fin|issez|', 'chois|issez|'],
          ['ils / elles', 'fin|issent|', 'chois|issent|']
        ]
      }
    ],
    vocabulary: [
      { emoji: '🏁', fr: 'Je finis mon travail à 17 heures.', ta: 'நான் 5 மணிக்கு வேலையை முடிக்கிறேன்.' },
      { emoji: '👀', fr: 'Je vois la mer.', ta: 'நான் கடலைப் பார்க்கிறேன்.' },
      { emoji: '🧠', fr: 'Je sais nager.', ta: 'எனக்கு நீச்சல் தெரியும்.' },
      { emoji: '📖', fr: 'Elle lit un roman.', ta: 'அவள் ஒரு நாவல் படிக்கிறாள்.' },
      { emoji: '🥤', fr: 'Nous buvons du jus.', ta: 'நாங்கள் பழச்சாறு குடிக்கிறோம்.' },
      { emoji: '😴', fr: 'Ils dorment.', ta: 'அவர்கள் தூங்குகிறார்கள்.' }
    ],
    quiz: [
      { question: 'Nous ___ à 18 heures. (finir)', options: ['finons', 'finissons', 'finirons', 'finissez'], answer: 1 },
      { fr: '« parler » appartient à quel groupe ?', question: '"parler" எந்தக் குழு?', options: ['1வது (-er)', '2வது (-ir)', '3வது (ஒழுங்கற்றது)'], answer: 0 },
      { question: 'Tu ___ la réponse ? (savoir)', options: ['sais', 'savez', 'sait', 'savons'], answer: 0 }
    ]
  },
  {
    id: 40,
    cover: '📣',
    title: 'கட்டளை வடிவம்',
    french: 'L’impératif simple',
    description: 'Viens ! Écoutez ! Allons-y ! — கட்டளை மற்றும் அறிவுரை.',
    explanation: [
      'கட்டளை வடிவத்துக்கு மூன்று நபர்கள் மட்டும்: tu, nous, vous — எழுவாய் (sujet) இல்லாமல்: "Écoute !" "Écoutons !" "Écoutez !"',
      '-er வினைகளுக்கு "tu" வடிவில் "s" இல்லை: tu parles → Parle ! tu manges → Mange ! (aller → Va !)',
      'ஒழுங்கற்றவை: être → Sois / Soyons / Soyez ; avoir → Aie / Ayons / Ayez. எதிர்மறை (négation): "Ne parle pas !" (பேசாதே!).'
    ],
    visuals: [
      {
        type: 'table',
        title: 'Impératif',
        headers: ['', 'écouter', 'finir', 'aller', 'être'],
        rows: [
          ['(tu)', 'écout|e|', 'fin|is|', 'va', 'sois'],
          ['(nous)', 'écout|ons|', 'fin|issons|', 'allons', 'soyons'],
          ['(vous)', 'écout|ez|', 'fin|issez|', 'allez', 'soyez']
        ]
      }
    ],
    vocabulary: [
      { emoji: '👂', fr: 'Écoutez bien !', ta: 'நன்றாகக் கேளுங்கள்!' },
      { emoji: '🚪', fr: 'Entre !', ta: 'உள்ளே வா!' },
      { emoji: '💃', fr: 'Allons-y !', ta: 'போகலாம்!' },
      { emoji: '🤫', fr: 'Ne parle pas !', ta: 'பேசாதே!' },
      { emoji: '😇', fr: 'Sois sage !', ta: 'நல்ல பிள்ளையாக இரு!' },
      { emoji: '🪑', fr: 'Asseyez-vous, s’il vous plaît.', ta: 'தயவுசெய்து உட்காருங்கள்.' }
    ],
    quiz: [
      { question: '(tu) ___ ta soupe ! (manger)', options: ['Manges', 'Mange', 'Mangez', 'Mangeons'], answer: 1 },
      { question: '(vous) ___ patients ! (être)', options: ['Êtes', 'Soyez', 'Soyons', 'Sois'], answer: 1 },
      { fr: '« Ne parle pas ! » en français —', question: '"பேசாதே!" —', options: ['Ne parles pas !', 'Ne parle pas !', 'Parle ne pas !'], answer: 1 }
    ]
  },
  {
    id: 41,
    cover: '🔜',
    title: 'விரைவு எதிர்காலம்',
    french: 'Le futur proche',
    description: 'aller + infinitif — "செய்யப் போகிறேன்".',
    explanation: [
      'விரைவில் நடக்கப்போவதைச் சொல்ல: aller (நிகழ்காலம்) + infinitif: "Je vais manger" (நான் சாப்பிடப் போகிறேன்).',
      'aller: je vais, tu vas, il va, nous allons, vous allez, ils vont — பின்னால் இரண்டாவது வினை மாறாது.',
      'எதிர்மறை (négation): "ne ... pas" aller ஐச் சுற்றி: "Je ne vais pas sortir." நேரச் சொற்கள்: ce soir, demain, bientôt, la semaine prochaine.'
    ],
    visuals: [
      {
        type: 'formula',
        title: 'Futur proche',
        parts: [
          { text: 'je vais / tu vas...', ta: 'aller' },
          { text: '+', op: true },
          { text: 'manger / partir...', ta: 'infinitif' }
        ],
        example: { fr: 'Ce soir, nous allons regarder un film.', ta: 'இன்று மாலை நாங்கள் ஒரு படம் பார்க்கப் போகிறோம்.' }
      },
      {
        type: 'timeline',
        title: 'இப்போது → விரைவில்',
        points: [
          { at: 25, fr: 'maintenant', ta: 'இப்போது', now: true },
          { at: 65, fr: 'je vais manger', ta: 'சிறிது நேரத்தில்' }
        ]
      }
    ],
    vocabulary: [
      { emoji: '🍽️', fr: 'Je vais manger.', ta: 'நான் சாப்பிடப் போகிறேன்.' },
      { emoji: '🌧️', fr: 'Il va pleuvoir.', ta: 'மழை பெய்யப் போகிறது.' },
      { emoji: '✈️', fr: 'Nous allons voyager en été.', ta: 'நாங்கள் கோடையில் பயணம் செய்யப் போகிறோம்.' },
      { emoji: '📞', fr: 'Tu vas m’appeler ?', ta: 'நீ என்னை அழைக்கப் போகிறாயா?' },
      { emoji: '🏠', fr: 'Je ne vais pas sortir ce soir.', ta: 'நான் இன்று மாலை வெளியே போகப் போவதில்லை.' }
    ],
    quiz: [
      { question: 'Elles ___ danser. (aller)', options: ['va', 'vont', 'allez', 'allons'], answer: 1 },
      { question: 'Je vais ___ demain. (partir)', options: ['pars', 'partir', 'parti', 'partirai'], answer: 1 },
      { fr: 'Forme négative : « Il va venir » →', question: 'எதிர்மறை (négation): "Il va venir" →', options: ['Il ne va pas venir.', 'Il va ne pas venir.', 'Il ne va venir pas.'], answer: 0 }
    ]
  },
  {
    id: 42,
    cover: '⏪',
    title: 'கடந்த காலம் — அறிமுகம்',
    french: 'Le passé composé : introduction avec avoir et être',
    description: 'J’ai mangé, je suis allé — முடிந்த செயல்கள்.',
    explanation: [
      'Passé composé = avoir அல்லது être (நிகழ்காலம்) + participe passé. பெரும்பாலான வினைகள் avoir உடன்: "J’ai mangé", "Tu as fini", "Il a vu".',
      'Participe passé: -er → -é (parler → parlé), -ir → -i (finir → fini). ஒழுங்கற்றவை: être → été, avoir → eu, faire → fait, voir → vu, prendre → pris.',
      'இயக்க வினைகள் (aller, venir, partir, arriver, entrer, sortir, naître, mourir...) être உடன்; participe passé பால்/எண்ணுக்கு ஏற்ப மாறும்: "Elle est allée", "Ils sont partis".'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'avoir அல்லது être?',
        columns: [
          { title: 'avoir (பெரும்பாலானவை)', tone: 'blue', items: [{ emoji: '🍕', fr: 'j’ai mangé' }, { emoji: '📺', fr: 'tu as regardé' }, { emoji: '✅', fr: 'il a fini' }] },
          { title: 'être (இயக்கம்)', tone: 'green', items: [{ emoji: '🚶', fr: 'je suis allé(e)' }, { emoji: '🛬', fr: 'elle est arrivée' }, { emoji: '🚪', fr: 'ils sont partis' }] }
        ]
      }
    ],
    vocabulary: [
      { emoji: '🍕', fr: 'Hier, j’ai mangé une pizza.', ta: 'நேற்று நான் பீட்சா சாப்பிட்டேன்.' },
      { emoji: '📞', fr: 'Tu as appelé ta mère ?', ta: 'நீ உன் அம்மாவை அழைத்தாயா?' },
      { emoji: '🎬', fr: 'Nous avons vu un film.', ta: 'நாங்கள் ஒரு படம் பார்த்தோம்.' },
      { emoji: '🏖️', fr: 'Je suis allé à la plage.', ta: 'நான் கடற்கரைக்குச் சென்றேன்.' },
      { emoji: '🛬', fr: 'Elle est arrivée ce matin.', ta: 'அவள் இன்று காலை வந்தாள்.' }
    ],
    quiz: [
      { question: 'Nous ___ fini nos devoirs.', options: ['sommes', 'avons', 'ont', 'êtes'], answer: 1 },
      { question: 'Elle est ___ au marché. (aller)', options: ['allé', 'allée', 'aller', 'allés'], answer: 1 },
      { question: '"faire" இன் participe passé —', options: ['faisé', 'fait', 'fais', 'faire'], answer: 1 }
    ]
  }
];

// B1 – Conjugaison (programme topics not covered by the original lessons).

export default [
  {
    id: 33,
    cover: '🔬',
    title: 'நிகழ்காலம் — ஆழமாக',
    french: 'Présent approfondi',
    description: 'எழுத்து மாற்றங்கள், -yer, -eler வினைகள், நிகழ்காலத்தின் பயன்கள்.',
    explanation: [
      'எழுத்து மாற்றங்கள்: manger → nous mangeons (g + e), commencer → nous commençons (ç); acheter → j’achète, appeler → j’appelle, payer → je paie / je paye, préférer → je préfère.',
      'நிகழ்காலத்தின் பயன்கள்: இப்போது நடப்பது, பழக்கம், பொது உண்மை, அருகிலுள்ள எதிர்காலம் ("Je pars demain"), கதை சொல்லும் நிகழ்காலம்.',
      '"être en train de" + infinitif = இப்போது தொடர்ந்து நடப்பதை வலியுறுத்த: "Je suis en train de manger." "depuis" + présent = இன்னும் தொடர்வது: "J’habite ici depuis 5 ans."'
    ],
    visuals: [
      {
        type: 'table',
        title: 'எழுத்து மாறும் வினைகள்',
        headers: ['', 'acheter', 'appeler', 'préférer', 'payer'],
        rows: [
          ['je', 'ach|è|te', 'appe|ll|e', 'préf|è|re', 'pa|i|e'],
          ['tu', 'ach|è|tes', 'appe|ll|es', 'préf|è|res', 'pa|i|es'],
          ['il / elle', 'ach|è|te', 'appe|ll|e', 'préf|è|re', 'pa|i|e'],
          ['nous', 'achetons', 'appelons', 'préférons', 'payons'],
          ['vous', 'achetez', 'appelez', 'préférez', 'payez'],
          ['ils / elles', 'ach|è|tent', 'appe|ll|ent', 'préf|è|rent', 'pa|i|ent']
        ]
      }
    ],
    vocabulary: [
      { fr: 'Je suis en train de travailler.', ta: 'நான் இப்போது வேலை செய்துகொண்டிருக்கிறேன்.' },
      { fr: 'Nous commençons à 9 heures.', ta: 'நாங்கள் 9 மணிக்குத் தொடங்குகிறோம்.' },
      { fr: 'J’achète du pain tous les jours.', ta: 'தினமும் ரொட்டி வாங்குகிறேன்.' },
      { fr: 'Je pars demain matin.', ta: 'நாளை காலை கிளம்புகிறேன்.' },
      { fr: 'Ils s’appellent Ravi et Meena.', ta: 'அவர்கள் பெயர் ரவியும் மீனாவும்.' }
    ],
    quiz: [
      { question: 'Nous ___ du riz. (manger)', options: ['mangons', 'mangeons', 'mangeont'], answer: 1 },
      { question: 'J’___ mon frère. (appeler)', options: ['appele', 'appelle', 'appèle'], answer: 1 },
      { question: '"Je suis en train de lire" —', options: ['நான் படிக்கப் போகிறேன்', 'நான் இப்போது படித்துக்கொண்டிருக்கிறேன்', 'நான் படித்துவிட்டேன்'], answer: 1 }
    ]
  },
  {
    id: 34,
    cover: '🏁',
    title: 'முன் எதிர்காலம் — அறிமுகம்',
    french: 'Futur antérieur : introduction',
    description: 'J’aurai fini — எதிர்காலத்தில் முடிந்திருக்கும் செயல்.',
    explanation: [
      'Futur antérieur = avoir / être (futur simple) + participe passé: j’aurai fini, je serai parti(e).',
      'எதிர்காலத்தில் இன்னொரு செயலுக்கு முன் முடிந்திருப்பதைக் காட்ட: "Quand tu arriveras, j’aurai fini." (நீ வரும்போது நான் முடித்திருப்பேன்).',
      'quand, dès que (... உடனே), lorsque, après que உடன் அடிக்கடி வரும்: "Dès que j’aurai reçu ton message, je t’appellerai."'
    ],
    visuals: [
      {
        type: 'timeline',
        title: 'எதிர்காலத்தில் முதலில் முடிவது',
        points: [
          { at: 15, fr: 'maintenant', ta: 'இப்போது', now: true },
          { at: 50, fr: 'j’aurai fini', ta: '① futur antérieur' },
          { at: 80, fr: 'tu arriveras', ta: '② futur simple' }
        ]
      }
    ],
    vocabulary: [
      { fr: 'J’aurai terminé avant midi.', ta: 'மதியத்துக்கு முன் முடித்திருப்பேன்.' },
      { fr: 'Elle sera partie quand tu viendras.', ta: 'நீ வரும்போது அவள் கிளம்பியிருப்பாள்.' },
      { fr: 'Dès que j’aurai mangé, je sortirai.', ta: 'சாப்பிட்டவுடன் வெளியே போவேன்.' },
      { fr: 'Dans un an, nous aurons déménagé.', ta: 'ஒரு வருடத்தில் நாங்கள் வீடு மாறியிருப்போம்.' },
      { fr: 'Quand tu arriveras, j’aurai fini.', ta: 'நீ வரும்போது நான் முடித்திருப்பேன்.' }
    ],
    quiz: [
      { question: 'Quand tu rentreras, j’___ le dîner. (préparer)', options: ['ai préparé', 'aurai préparé', 'avais préparé'], answer: 1 },
      { question: 'Ils ___ partis avant 8 heures.', options: ['auront', 'seront', 'sont'], answer: 1 },
      { question: 'Futur antérieur அமைப்பு —', options: ['avoir/être (futur) + participe', 'avoir/être (imparfait) + participe', 'aller + infinitif'], answer: 0 }
    ]
  },
  {
    id: 35,
    cover: '😔',
    title: 'கடந்த நிபந்தனை — அறிமுகம்',
    french: 'Conditionnel passé : introduction',
    description: 'J’aurais aimé... — வருத்தம், நடக்காத கடந்த காலம்.',
    explanation: [
      'Conditionnel passé = avoir / être (conditionnel) + participe passé: j’aurais aimé, je serais venu(e).',
      'வருத்தம்: "J’aurais dû étudier." (நான் படித்திருக்க வேண்டும்). "Tu aurais pu me prévenir !" (நீ என்னிடம் சொல்லியிருக்கலாம்!)',
      'நடக்காத நிபந்தனை: si + plus-que-parfait → conditionnel passé: "Si j’avais su, je serais venu." (தெரிந்திருந்தால் வந்திருப்பேன்).'
    ],
    visuals: [
      {
        type: 'cards',
        title: 'வருத்தம் சொல்லும் மூன்று வடிவங்கள்',
        items: [
          { emoji: '😞', fr: 'J’aurais dû...', ta: 'நான் ... செய்திருக்க வேண்டும்' },
          { emoji: '🤷', fr: 'J’aurais pu...', ta: 'நான் ... செய்திருக்கலாம்' },
          { emoji: '💭', fr: 'J’aurais aimé...', ta: 'நான் ... விரும்பியிருப்பேன்' }
        ]
      }
    ],
    vocabulary: [
      { fr: 'J’aurais dû partir plus tôt.', ta: 'நான் சீக்கிரம் கிளம்பியிருக்க வேண்டும்.' },
      { fr: 'Tu aurais pu m’appeler !', ta: 'நீ என்னை அழைத்திருக்கலாம்!' },
      { fr: 'J’aurais aimé te voir.', ta: 'உன்னைப் பார்க்க விரும்பியிருப்பேன்.' },
      { fr: 'Si j’avais su, je ne serais pas venu.', ta: 'தெரிந்திருந்தால் வந்திருக்க மாட்டேன்.' },
      { fr: 'Elle serait venue, mais elle était malade.', ta: 'அவள் வந்திருப்பாள், ஆனால் உடம்பு சரியில்லை.' }
    ],
    quiz: [
      { question: 'J’___ dû t’écouter.', options: ['aurai', 'aurais', 'avais'], answer: 1 },
      { question: 'Si j’avais eu de l’argent, j’___ cette maison. (acheter)', options: ['achèterais', 'aurais acheté', 'avais acheté'], answer: 1 },
      { fr: 'Qu’exprime « Tu aurais pu… » ?', question: '"Tu aurais pu..." எதைக் காட்டுகிறது?', options: ['எதிர்காலத் திட்டம்', 'கடந்தகால வருத்தம் / குற்றச்சாட்டு', 'கட்டளை'], answer: 1 }
    ]
  },
  {
    id: 36,
    cover: '🌈',
    title: 'Subjonctif நிகழ்காலம்',
    french: 'Subjonctif présent',
    description: 'உருவாக்கம் மற்றும் அடிப்படைப் பயன்கள்.',
    explanation: [
      'உருவாக்கம்: ils வடிவம் (நிகழ்காலம்) - "ent" + -e, -es, -e, -ions, -iez, -ent: ils parlent → que je parle; ils finissent → que je finisse; ils prennent → que je prenne (nous/vous: que nous prenions).',
      'ஒழுங்கற்றவை: être (que je sois), avoir (que j’aie), aller (que j’aille), faire (que je fasse), pouvoir (que je puisse), savoir (que je sache), vouloir (que je veuille).',
      'பயன்: "que" உடன் விருப்பம் (je veux que), கட்டாயம் (il faut que), உணர்வு (je suis content que), சந்தேகம் (je doute que), சில இணைப்புச் சொற்கள் (bien que, pour que, avant que).'
    ],
    visuals: [
      {
        type: 'table',
        title: 'Subjonctif — ஒழுங்கானவையும் ஒழுங்கற்றவையும்',
        headers: ['', 'parler', 'finir', 'aller', 'pouvoir'],
        rows: [
          ['que je / j’', 'parl|e|', 'finiss|e|', 'aille', 'puisse'],
          ['que tu', 'parl|es|', 'finiss|es|', 'ailles', 'puisses'],
          ['qu’il / elle', 'parl|e|', 'finiss|e|', 'aille', 'puisse'],
          ['que nous', 'parl|ions|', 'finiss|ions|', 'allions', 'puissions'],
          ['que vous', 'parl|iez|', 'finiss|iez|', 'alliez', 'puissiez'],
          ['qu’ils / elles', 'parl|ent|', 'finiss|ent|', 'aillent', 'puissent']
        ]
      }
    ],
    vocabulary: [
      { fr: 'Il faut que je parte.', ta: 'நான் கிளம்ப வேண்டும்.' },
      { fr: 'Je veux que tu viennes.', ta: 'நீ வர வேண்டும் என்று விரும்புகிறேன்.' },
      { fr: 'Je suis content que tu sois là.', ta: 'நீ இங்கே இருப்பதில் மகிழ்ச்சி.' },
      { fr: 'avant que tu partes', ta: 'நீ கிளம்பும் முன்' },
      { fr: 'Il est important que vous sachiez ça.', ta: 'நீங்கள் இதை அறிவது முக்கியம்.' }
    ],
    quiz: [
      { question: 'Il faut que tu ___ tes devoirs. (finir)', options: ['finis', 'finisses', 'finiras'], answer: 1 },
      { question: 'Je veux que nous ___ ensemble. (aller)', options: ['allons', 'allions', 'aillons'], answer: 1 },
      { question: 'Il faut qu’il ___ venir. (pouvoir)', options: ['peut', 'puisse', 'pourra'], answer: 1 }
    ]
  },
  {
    id: 37,
    cover: '📣',
    title: 'கட்டளை வடிவம் — ஆழமாக',
    french: 'Impératif approfondi',
    description: 'சுட்டுப்பெயர்களுடன் (pronom), y / en உடன், மரியாதை மாற்றுகள்.',
    explanation: [
      'y / en உடன் நேர்மறைக் கட்டளையில் "-er" வினைகளின் tu வடிவம் "s" பெறும்: "Vas-y !" "Manges-en !" "Penses-y !"',
      'இரண்டு சுட்டுப்பெயர்கள் (நேர்மறை): வினை-COD-COI: "Donne-le-moi." "Envoie-les-leur." எதிர்மறை (négation): "Ne me le donne pas."',
      'மென்மையான கட்டளை: "Tu pourrais fermer la porte ?" "Veuillez patienter." (தயவுசெய்து காத்திருங்கள் — முறைசார்) "Merci de ne pas fumer." (புகைக்க வேண்டாம்).'
    ],
    vocabulary: [
      { emoji: '💪', fr: 'Vas-y !', ta: 'போ! / முயற்சி செய்!' },
      { emoji: '🍪', fr: 'Prends-en deux.', ta: 'இரண்டு எடுத்துக்கொள்.' },
      { emoji: '🎁', fr: 'Donne-le-moi.', ta: 'அதை என்னிடம் கொடு.' },
      { emoji: '⏳', fr: 'Veuillez patienter.', ta: 'தயவுசெய்து காத்திருங்கள்.' },
      { emoji: '🚭', fr: 'Merci de ne pas fumer.', ta: 'தயவுசெய்து புகைக்க வேண்டாம்.' },
      { emoji: '🤔', fr: 'Penses-y !', ta: 'அதைப் பற்றி யோசி!' }
    ],
    quiz: [
      { question: '(tu) Va + y →', options: ['Va-y !', 'Vas-y !', 'Y va !'], answer: 1 },
      { fr: '« Donne-moi le livre » → avec des pronoms', question: '"Donne-moi le livre" → சுட்டுப்பெயர்களுடன் (pronom)', options: ['Donne-moi-le !', 'Donne-le-moi !', 'Le-moi donne !'], answer: 1 },
      { fr: 'Une annonce formelle —', question: 'முறைசார் அறிவிப்பு —', options: ['Attends !', 'Veuillez attendre.', 'Attendons !'], answer: 1 }
    ]
  },
  {
    id: 38,
    cover: '⏮️',
    title: 'அண்மைக் கடந்த காலம்',
    french: 'Passé récent',
    description: 'venir de + infinitif — "இப்போதுதான் ... செய்தேன்".',
    explanation: [
      'Passé récent = venir (நிகழ்காலம்) + de + infinitif: "Je viens de manger." (இப்போதுதான் சாப்பிட்டேன்).',
      'venir: je viens, tu viens, il vient, nous venons, vous venez, ils viennent. உயிரெழுத்துக்கு முன் d’: "Il vient d’arriver."',
      'கடந்த காலத்தில்: venir (imparfait) + de: "Je venais de sortir quand il a appelé." (அவன் அழைத்தபோது நான் அப்போதுதான் வெளியே வந்திருந்தேன்).'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'கடந்த காலம் — அண்மை — எதிர்காலம்',
        columns: [
          { title: 'Passé récent', tone: 'blue', items: [{ fr: 'Je viens de manger.', ta: 'இப்போதுதான் சாப்பிட்டேன்' }] },
          { title: 'Présent', tone: 'green', items: [{ fr: 'Je mange.', ta: 'சாப்பிடுகிறேன்' }] },
          { title: 'Futur proche', tone: 'orange', items: [{ fr: 'Je vais manger.', ta: 'சாப்பிடப் போகிறேன்' }] }
        ]
      }
    ],
    vocabulary: [
      { emoji: '🛬', fr: 'Il vient d’arriver.', ta: 'அவன் இப்போதுதான் வந்தான்.' },
      { emoji: '📞', fr: 'Je viens de l’appeler.', ta: 'நான் இப்போதுதான் அவனை அழைத்தேன்.' },
      { emoji: '🎓', fr: 'Elle vient de finir ses études.', ta: 'அவள் இப்போதுதான் படிப்பை முடித்தாள்.' },
      { emoji: '🚌', fr: 'Le bus vient de partir.', ta: 'பேருந்து இப்போதுதான் கிளம்பியது.' },
      { fr: 'Nous venons de déménager.', ta: 'நாங்கள் இப்போதுதான் வீடு மாறினோம்.' }
    ],
    quiz: [
      { question: 'Nous ___ de rentrer. (venir)', options: ['venons', 'venez', 'viennent'], answer: 0 },
      { question: 'Ils viennent ___ acheter une maison.', options: ['de', 'd’', 'à'], answer: 1 },
      { question: '"Je viens de manger" —', options: ['நான் சாப்பிட வருகிறேன்', 'நான் இப்போதுதான் சாப்பிட்டேன்', 'நான் சாப்பிடப் போகிறேன்'], answer: 1 }
    ]
  }
];

// B1 – Grammaire, part 2 (topics 14–24 not covered by the original lessons).

export default [
  {
    id: 22,
    cover: '⚔️',
    title: 'எதிர்மறைக் கருத்து',
    french: 'L’opposition : mais, pourtant, cependant',
    description: 'இரண்டு எதிர்க் கருத்துகளை இணைத்தல்.',
    explanation: [
      '"mais" (ஆனால்) — மிக எளியது. "pourtant" (இருந்தபோதிலும்) — எதிர்பார்ப்புக்கு மாறானது: "Il est riche, pourtant il n’est pas heureux."',
      '"cependant / toutefois / néanmoins" — முறைசார் "இருப்பினும்". "par contre / en revanche" — இரண்டு பொருட்களை ஒப்பிட்டு மாறுபாடு: "Paris est cher ; en revanche, Lyon est moins cher."',
      '"alors que / tandis que" + indicatif — இரண்டு உண்மைகளுக்கு இடையே மாறுபாடு: "Je travaille alors que tu dors !"'
    ],
    visuals: [
      {
        type: 'cards',
        title: 'எதிர்மறைச் (négation) சொற்கள் — எளியதிலிருந்து முறைசார் வரை',
        items: [
          { emoji: '🗣️', fr: 'mais', ta: 'ஆனால்' },
          { emoji: '😮', fr: 'pourtant', ta: 'இருந்தபோதிலும்' },
          { emoji: '⚖️', fr: 'par contre', ta: 'மாறாக (பேச்சு)' },
          { emoji: '📄', fr: 'en revanche', ta: 'மாறாக (எழுத்து)' },
          { emoji: '🎩', fr: 'cependant', ta: 'இருப்பினும் (முறைசார்)' },
          { emoji: '↔️', fr: 'alors que', ta: '... ஆக இருக்கும்போது' }
        ]
      }
    ],
    vocabulary: [
      { fr: 'J’aime le thé, mais je préfère le café.', ta: 'எனக்குத் தேநீர் பிடிக்கும், ஆனால் காபி அதிகம் பிடிக்கும்.' },
      { fr: 'Il a étudié ; pourtant, il a échoué.', ta: 'அவன் படித்தான்; இருந்தபோதிலும் தோல்வியடைந்தான்.' },
      { fr: 'Le projet est intéressant ; cependant, il coûte cher.', ta: 'திட்டம் சுவாரஸ்யமானது; இருப்பினும் விலை அதிகம்.' },
      { fr: 'Elle aime la mer, alors que lui préfère la montagne.', ta: 'அவளுக்குக் கடல் பிடிக்கும், அவனுக்கோ மலை.' },
      { fr: 'Je travaille alors que tu dors !', ta: 'நீ தூங்கும்போது நான் வேலை செய்கிறேன்!' }
    ],
    quiz: [
      { question: 'Il est malade ; ___ , il va au travail. (எதிர்பார்ப்புக்கு மாறாக)', options: ['donc', 'pourtant', 'parce que'], answer: 1 },
      { fr: '« Mais » dans une lettre formelle —', question: 'முறைசார் கடிதத்தில் "ஆனால்" —', options: ['mais bon', 'cependant', 'par contre'], answer: 1 },
      { question: 'Je cuisine ___ tu regardes la télé !', options: ['alors que', 'donc', 'puisque'], answer: 0 }
    ]
  },
  {
    id: 23,
    cover: '🌂',
    title: 'விட்டுக்கொடுப்பு',
    french: 'La concession : bien que, même si, malgré',
    description: '"... இருந்தாலும்" — மூன்று அமைப்புகள்.',
    explanation: [
      '"bien que" + subjonctif: "Bien qu’il soit fatigué, il continue."',
      '"même si" + indicatif (ஒருபோதும் subjonctif அல்ல!): "Même s’il pleut, je sors."',
      '"malgré" + பெயர்ச்சொல்: "Malgré la fatigue, il continue." "quand même" (அப்படியிருந்தும்) வாக்கியத்தின் இறுதியில்: "Il pleut, mais je sors quand même."'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'ஒரே கருத்து — மூன்று வழிகள்',
        columns: [
          { title: 'bien que + subj.', tone: 'pink', items: [{ fr: 'Bien qu’il pleuve, je sors.' }] },
          { title: 'même si + ind.', tone: 'green', items: [{ fr: 'Même s’il pleut, je sors.' }] },
          { title: 'malgré + nom', tone: 'blue', items: [{ fr: 'Malgré la pluie, je sors.' }] }
        ]
      }
    ],
    vocabulary: [
      { emoji: '🌧️', fr: 'Malgré la pluie, le match a eu lieu.', ta: 'மழை பெய்தபோதிலும் போட்டி நடந்தது.' },
      { emoji: '💸', fr: 'Même si c’est cher, je l’achète.', ta: 'விலை அதிகமாக இருந்தாலும் வாங்குகிறேன்.' },
      { emoji: '😓', fr: 'Bien qu’elle soit malade, elle travaille.', ta: 'உடம்பு சரியில்லாவிட்டாலும் அவள் வேலை செய்கிறாள்.' },
      { emoji: '🤷', fr: 'Je viens quand même.', ta: 'அப்படியிருந்தும் நான் வருகிறேன்.' },
      { fr: 'Même s’il pleut, je sors.', ta: 'மழை பெய்தாலும் வெளியே போவேன்.' }
    ],
    quiz: [
      { question: 'Même s’il ___ froid, on sortira. (faire)', options: ['fait', 'fasse'], answer: 0 },
      { question: 'Bien qu’il ___ riche, il est simple. (être)', options: ['est', 'soit'], answer: 1 },
      { question: '___ ses efforts, il a perdu.', options: ['Bien que', 'Même si', 'Malgré'], answer: 2 }
    ]
  },
  {
    id: 24,
    cover: '🔮',
    title: 'நிபந்தனை — உண்மையானது',
    french: 'La condition : si + présent, futur',
    description: 'Si tu viens, on ira au cinéma.',
    explanation: [
      'நடக்கக்கூடிய நிபந்தனை: si + présent → futur simple: "S’il fait beau demain, nous irons à la plage."',
      'பொதுவான உண்மை / பழக்கம்: si + présent → présent: "Si on chauffe l’eau à 100°, elle bout." கட்டளை: si + présent → impératif: "Si tu es fatigué, repose-toi !"',
      'கவனம்: "si" க்குப் பிறகு ஒருபோதும் futur அல்ல: "Si tu viendras" ❌ → "Si tu viens" ✅. si + il/ils → s’il, s’ils.'
    ],
    visuals: [
      {
        type: 'formula',
        title: 'உண்மையான நிபந்தனை',
        parts: [
          { text: 'Si + présent', ta: 'நிபந்தனை' },
          { text: '→', op: true },
          { text: 'futur / présent / impératif', ta: 'விளைவு' }
        ],
        example: { fr: 'Si tu travailles, tu réussiras.', ta: 'நீ உழைத்தால் வெற்றி பெறுவாய்.' }
      }
    ],
    vocabulary: [
      { fr: 'Si j’ai le temps, je t’appellerai.', ta: 'நேரம் இருந்தால் உன்னை அழைப்பேன்.' },
      { fr: 'S’il pleut, on restera à la maison.', ta: 'மழை பெய்தால் வீட்டிலேயே இருப்போம்.' },
      { fr: 'Si tu as faim, mange quelque chose !', ta: 'பசித்தால் ஏதாவது சாப்பிடு!' },
      { fr: 'Si on mélange bleu et jaune, on obtient du vert.', ta: 'நீலமும் மஞ்சளும் கலந்தால் பச்சை கிடைக்கும்.' },
      { fr: 'Si vous avez des questions, n’hésitez pas.', ta: 'கேள்விகள் இருந்தால் தயங்க வேண்டாம்.' }
    ],
    quiz: [
      { question: 'Si tu ___ , on partira. (vouloir)', options: ['veux', 'voudras', 'voudrais'], answer: 0 },
      { question: 'Si elle vient, je ___ content. (être)', options: ['serais', 'serai', 'étais'], answer: 1 },
      { question: '"si + il" =', options: ['si il', 's’il', 'sil'], answer: 1 }
    ]
  },
  {
    id: 25,
    cover: '💭',
    title: 'நிபந்தனை — கற்பனையானது',
    french: 'La condition : si + imparfait, conditionnel',
    description: 'Si j’étais riche, je voyagerais.',
    explanation: [
      'நிகழ்காலத்தில் கற்பனை / சாத்தியம் குறைவு: si + imparfait → conditionnel présent: "Si j’avais une voiture, je viendrais te voir."',
      'அறிவுரை கொடுக்க: "Si j’étais toi, je partirais." (நான் உன் இடத்தில் இருந்தால் கிளம்புவேன்). "À ta place, je..."',
      'கனவு: "Si je gagnais au loto, j’achèterais une maison au bord de la mer." "si" க்குப் பிறகு conditionnel ஒருபோதும் வராது!'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'உண்மை / கற்பனை',
        columns: [
          { title: 'உண்மை (சாத்தியம்)', tone: 'green', items: [{ fr: 'Si j’ai de l’argent, j’achèterai...' }] },
          { title: 'கற்பனை (சாத்தியம் குறைவு)', tone: 'blue', items: [{ fr: 'Si j’avais de l’argent, j’achèterais...' }] }
        ]
      }
    ],
    vocabulary: [
      { emoji: '💰', fr: 'Si j’étais riche, je voyagerais partout.', ta: 'நான் பணக்காரனாக இருந்தால் எங்கும் பயணம் செய்வேன்.' },
      { emoji: '🧑‍🏫', fr: 'Si j’étais toi, j’accepterais.', ta: 'நான் உன் இடத்தில் இருந்தால் ஏற்றுக்கொள்வேன்.' },
      { emoji: '🐦', fr: 'Si je pouvais voler, j’irais en Inde.', ta: 'என்னால் பறக்க முடிந்தால் இந்தியா செல்வேன்.' },
      { emoji: '🏖️', fr: 'Si nous avions des vacances, nous irions à la mer.', ta: 'விடுமுறை இருந்தால் கடலுக்குச் செல்வோம்.' },
      { fr: 'Qu’est-ce que tu ferais si tu gagnais au loto ?', ta: 'லாட்டரியில் வென்றால் நீ என்ன செய்வாய்?' }
    ],
    quiz: [
      { question: 'Si j’___ le temps, je lirais plus. (avoir)', options: ['ai', 'avais', 'aurais'], answer: 1 },
      { question: 'S’il faisait beau, nous ___ . (sortir)', options: ['sortirons', 'sortirions', 'sortons'], answer: 1 },
      { fr: 'Un conseil : « Si j’étais toi… » —', question: 'அறிவுரை: "Si j’étais toi..." —', options: ['நான் நீயாக இருந்தேன்', 'நான் உன் இடத்தில் இருந்தால்', 'நான் உன்னுடன் இருந்தால்'], answer: 1 }
    ]
  },
  {
    id: 26,
    cover: '🗨️',
    title: 'அறிவிப்புப் பேச்சு மற்றும் கால இணக்கம் (concordance des temps)',
    french: 'Le discours indirect',
    description: 'Il dit que... / Il a dit que... — காலங்கள் எப்படி மாறும்.',
    explanation: [
      'நிகழ்கால அறிவிப்பு வினை (il dit) → காலம் மாறாது: « Je suis fatigué. » → Il dit qu’il est fatigué.',
      'கடந்தகால அறிவிப்பு வினை (il a dit) → கால இணக்கம் (concordance des temps): présent → imparfait, passé composé → plus-que-parfait, futur → conditionnel.',
      'மற்ற மாற்றங்கள்: je → il, mon → son; aujourd’hui → ce jour-là, demain → le lendemain, hier → la veille. கேள்விகள்: si / ce que / où...; கட்டளை: de + infinitif ("Il m’a dit de partir").'
    ],
    visuals: [
      {
        type: 'table',
        title: 'கால இணக்கம் (il a dit que...)',
        headers: ['நேர் பேச்சு', 'அறிவிப்புப் பேச்சு'],
        rows: [
          ['« Je |travaille|. »', 'qu’il |travaillait|'],
          ['« J’|ai fini|. »', 'qu’il |avait fini|'],
          ['« Je |partirai|. »', 'qu’il |partirait|'],
          ['« |Viens| ! »', 'de |venir|'],
          ['« Tu viens ? »', '|si| je venais']
        ]
      }
    ],
    vocabulary: [
      { fr: 'Elle dit qu’elle aime Paris.', ta: 'தனக்குப் பாரிஸ் பிடிக்கும் என்று அவள் சொல்கிறாள்.' },
      { fr: 'Il a dit qu’il viendrait le lendemain.', ta: 'மறுநாள் வருவதாக அவன் சொன்னான்.' },
      { fr: 'Elle m’a demandé ce que je faisais.', ta: 'நான் என்ன செய்கிறேன் என்று அவள் கேட்டாள்.' },
      { fr: 'Le médecin m’a dit de me reposer.', ta: 'ஓய்வெடுக்கும்படி மருத்துவர் சொன்னார்.' },
      { fr: 'Ils ont expliqué qu’ils étaient perdus.', ta: 'தாங்கள் வழி தவறியதாக அவர்கள் விளக்கினர்.' }
    ],
    quiz: [
      { question: '« Je suis prêt. » → Il a dit qu’il ___ prêt.', options: ['est', 'était', 'sera'], answer: 1 },
      { question: '« Ferme la porte ! » → Il m’a dit ___ fermer la porte.', options: ['que', 'de', 'si'], answer: 1 },
      { fr: '« demain » → au discours rapporté passé', question: '"demain" → கடந்தகால அறிவிப்பில்', options: ['hier', 'le lendemain', 'la veille'], answer: 1 }
    ]
  },
  {
    id: 27,
    cover: '🔁',
    title: 'செயப்பாட்டு வினை — அறிமுகம்',
    french: 'La voix passive : introduction',
    description: 'Le gâteau est préparé par ma mère.',
    explanation: [
      'செயப்பாட்டு வினை = être + participe passé (+ par + செய்பவர்): "Ma mère prépare le gâteau." → "Le gâteau est préparé par ma mère."',
      'être இன் காலம் வாக்கியத்தின் காலத்தைக் காட்டும்: est préparé (நிகழ்), a été préparé (கடந்த), sera préparé (எதிர்).',
      'participe passé எழுவாய்க்கு (sujet) ஏற்ப மாறும்: "La lettre est écrite." "Les maisons ont été construites." செய்பவர் தெரியாவிட்டால் "on" பயன்படுத்தலாம்: "On a volé ma voiture."'
    ],
    visuals: [
      {
        type: 'formula',
        title: 'செய்வினை → செயப்பாட்டு வினை',
        parts: [
          { text: 'Le chat mange la souris.', ta: 'பூனை எலியைச் சாப்பிடுகிறது' },
          { text: '→', op: true },
          { text: 'La souris est mangée par le chat.', ta: 'எலி பூனையால் சாப்பிடப்படுகிறது' }
        ]
      }
    ],
    vocabulary: [
      { emoji: '🏰', fr: 'Ce château a été construit en 1500.', ta: 'இந்தக் கோட்டை 1500 இல் கட்டப்பட்டது.' },
      { emoji: '📖', fr: 'Ce livre est lu par des millions de personnes.', ta: 'இந்தப் புத்தகம் கோடிக்கணக்கானோரால் படிக்கப்படுகிறது.' },
      { emoji: '🏆', fr: 'Le prix sera remis demain.', ta: 'பரிசு நாளை வழங்கப்படும்.' },
      { emoji: '🚗', fr: 'Ma voiture a été volée.', ta: 'என் கார் திருடப்பட்டது.' },
      { emoji: '🍽️', fr: 'Le dîner est servi !', ta: 'இரவு உணவு பரிமாறப்பட்டது!' }
    ],
    quiz: [
      { question: 'La lettre ___ écrite par Paul.', options: ['a', 'est', 'avait'], answer: 1 },
      { question: 'Les résultats ont été ___ . (publier)', options: ['publié', 'publiés', 'publiées'], answer: 1 },
      { fr: 'À la voix passive, celui qui fait l’action —', question: 'செயப்பாட்டு வினையில் செய்பவர் —', options: ['pour', 'par', 'avec'], answer: 1 }
    ]
  },
  {
    id: 28,
    cover: '🎧',
    title: 'ஒரே நேரச் செயல்: Gérondif',
    french: 'Le gérondif',
    description: 'en + -ant — ஒரே நேரத்தில், வழிமுறை, நிபந்தனை.',
    explanation: [
      'உருவாக்கம்: nous வடிவம் - "ons" + "ant", முன்னால் "en": nous chantons → en chantant. ஒழுங்கற்றவை: en étant, en ayant, en sachant.',
      'இரண்டு செயல்களுக்கும் ஒரே எழுவாய் (sujet) இருக்க வேண்டும்: "Il chante en se douchant." (அவனே குளிக்கிறான், அவனே பாடுகிறான்).',
      'பொருள்கள்: ஒரே நேரம் (en marchant), வழிமுறை (C’est en lisant qu’on apprend), நிபந்தனை (En partant tôt, tu arriveras à l’heure), "tout en" = எதிர்மறை (Tout en étant riche, il est simple).'
    ],
    visuals: [
      {
        type: 'cards',
        title: 'Gérondif-இன் மூன்று பொருள்கள்',
        items: [
          { emoji: '🎶', fr: 'en chantant', ta: 'ஒரே நேரத்தில் — பாடிக்கொண்டே' },
          { emoji: '📖', fr: 'en lisant', ta: 'வழிமுறை — படிப்பதன் மூலம்' },
          { emoji: '⏰', fr: 'en partant tôt', ta: 'நிபந்தனை — சீக்கிரம் கிளம்பினால்' }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Je fais la cuisine en écoutant la radio.', ta: 'வானொலி கேட்டுக்கொண்டே சமைக்கிறேன்.' },
      { fr: 'C’est en pratiquant qu’on progresse.', ta: 'பயிற்சியால்தான் முன்னேற முடியும்.' },
      { fr: 'En prenant le métro, tu gagneras du temps.', ta: 'மெட்ரோவில் சென்றால் நேரம் மிச்சமாகும்.' },
      { fr: 'Il est tombé en courant.', ta: 'ஓடும்போது அவன் விழுந்தான்.' },
      { fr: 'Ne téléphone pas en conduisant !', ta: 'கார் ஓட்டும்போது தொலைபேசாதே!' }
    ],
    quiz: [
      { question: 'boire → en ___', options: ['boivant', 'buvant', 'boirant'], answer: 1 },
      { question: 'avoir → en ___', options: ['avant', 'ayant', 'aiant'], answer: 1 },
      { question: '"En travaillant, tu réussiras" — gérondif இங்கே எதைக் காட்டுகிறது?', options: ['நிபந்தனை / வழிமுறை', 'கடந்த காலம்', 'எதிர்மறை (négation)'], answer: 0 }
    ]
  },
  {
    id: 29,
    cover: '🏃',
    title: 'நிகழ்கால வினையெச்சம்',
    french: 'Les participes présents',
    description: '"en" இல்லாத -ant — விவரித்தல் மற்றும் காரணம்.',
    explanation: [
      'participe présent (-ant, "en" இல்லாமல்) எழுத்து மொழியில் "qui + வினை" க்குப் பதில்: "les étudiants parlant français" = "les étudiants qui parlent français".',
      'காரணத்தைக் காட்ட: "Étant malade, il n’est pas venu." (உடம்பு சரியில்லாததால் வரவில்லை). "Ayant faim, j’ai mangé."',
      'இது மாறாது (பால்/எண் இணக்கம் (accord) இல்லை): "une femme parlant trois langues". Gérondif உடன் வேறுபாடு: gérondif = வினையுடன் தொடர்பு; participe = பெயர்ச்சொல்லுடன் தொடர்பு.'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'Gérondif அல்லது Participe présent?',
        columns: [
          { title: 'Gérondif (en + -ant)', tone: 'blue', items: [{ fr: 'J’ai vu Marie en sortant.', ta: 'நான் வெளியே வரும்போது' }] },
          { title: 'Participe présent', tone: 'green', items: [{ fr: 'J’ai vu Marie sortant du cinéma.', ta: 'மேரி வெளியே வரும்போது' }] }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Les personnes ayant un billet peuvent entrer.', ta: 'டிக்கெட் உள்ளவர்கள் உள்ளே வரலாம்.' },
      { fr: 'Étant fatigué, je me suis couché tôt.', ta: 'சோர்வாக இருந்ததால் சீக்கிரம் படுத்தேன்.' },
      { fr: 'Ne sachant pas quoi dire, il est parti.', ta: 'என்ன சொல்வதென்று தெரியாமல் அவன் கிளம்பினான்.' },
      { fr: 'une maison donnant sur la mer', ta: 'கடலைப் பார்த்த வீடு' },
      { fr: 'Nous cherchons un vendeur parlant tamoul.', ta: 'தமிழ் பேசும் ஒரு விற்பனையாளரைத் தேடுகிறோம்.' }
    ],
    quiz: [
      { question: '"les étudiants parlant tamoul" =', options: ['les étudiants qui parlent tamoul', 'les étudiants en parlant tamoul'], answer: 0 },
      { fr: 'Qu’exprime « Étant malade, … » ?', question: '"Étant malade, ..." எதைக் காட்டுகிறது?', options: ['காரணம்', 'நோக்கம்', 'எதிர்காலம்'], answer: 0 },
      { question: 'une fille ___ trois langues', options: ['parlante', 'parlant', 'parlantes'], answer: 1 }
    ]
  },
  {
    id: 30,
    cover: '🧩',
    title: 'தர்க்க இணைப்புச் சொற்கள்',
    french: 'Les connecteurs logiques',
    description: 'கருத்துகளை வரிசைப்படுத்துதல், சேர்த்தல், உதாரணம் தருதல்.',
    explanation: [
      'வரிசை: d’abord, ensuite, puis, enfin / premièrement, deuxièmement, finalement.',
      'சேர்த்தல்: et, aussi, de plus, en plus (பேச்சு), en outre (முறைசார்). உதாரணம்: par exemple, notamment (குறிப்பாக), comme.',
      'விளக்கம் / சுருக்கம்: c’est-à-dire (அதாவது), en effet (உண்மையில்), bref (சுருக்கமாக), en résumé, en conclusion.'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'நோக்கத்தின்படி இணைப்புச் சொற்கள்',
        columns: [
          { title: 'வரிசை', tone: 'blue', items: [{ fr: 'd’abord' }, { fr: 'ensuite' }, { fr: 'enfin' }] },
          { title: 'சேர்த்தல்', tone: 'green', items: [{ fr: 'de plus' }, { fr: 'en outre' }, { fr: 'également' }] },
          { title: 'உதாரணம்', tone: 'orange', items: [{ fr: 'par exemple' }, { fr: 'notamment' }] },
          { title: 'முடிவு', tone: 'pink', items: [{ fr: 'bref' }, { fr: 'en conclusion' }] }
        ]
      }
    ],
    vocabulary: [
      { fr: 'D’abord, je me présente ; ensuite, je pose ma question.', ta: 'முதலில் என்னை அறிமுகப்படுத்துகிறேன்; பிறகு கேள்வி கேட்கிறேன்.' },
      { fr: 'De plus, c’est moins cher.', ta: 'மேலும், இது விலை குறைவு.' },
      { fr: 'J’aime les fruits, notamment les mangues.', ta: 'எனக்குப் பழங்கள் பிடிக்கும், குறிப்பாக மாம்பழம்.' },
      { fr: 'Il est absent, c’est-à-dire qu’il est malade.', ta: 'அவன் வரவில்லை, அதாவது அவனுக்கு உடம்பு சரியில்லை.' },
      { fr: 'Bref, c’était super !', ta: 'சுருக்கமாக, அருமையாக இருந்தது!' }
    ],
    quiz: [
      { question: '"notamment" —', options: ['குறிப்பாக', 'இருப்பினும்', 'இறுதியாக'], answer: 0 },
      { question: '"c’est-à-dire" —', options: ['அதாவது', 'ஏனென்றால்', 'மாறாக'], answer: 0 },
      { fr: 'Pour terminer une histoire —', question: 'ஒரு கதையை முடிக்க —', options: ['D’abord', 'Enfin', 'Ensuite'], answer: 1 }
    ]
  },
  {
    id: 31,
    cover: '🔦',
    title: 'வலியுறுத்தல்',
    french: 'La mise en relief : c’est… qui / que',
    description: 'ஒரு பகுதியை முன்னிலைப்படுத்துதல்.',
    explanation: [
      'எழுவாயை (sujet) வலியுறுத்த: c’est ... qui: "Paul a cassé le vase." → "C’est Paul qui a cassé le vase." (பால்தான் உடைத்தான்).',
      'மற்ற பகுதிகளை வலியுறுத்த: c’est ... que: "C’est le vase que Paul a cassé." "C’est hier que je l’ai vu."',
      'சுட்டுப்பெயர்கள் (pronom) tonique வடிவில்: "C’est moi qui ai raison." (வினை moi க்கு ஏற்ப — "ai"). பன்மை: "Ce sont eux qui..."'
    ],
    visuals: [
      {
        type: 'formula',
        title: 'எதை வலியுறுத்துகிறோம்?',
        parts: [
          { text: 'C’est', ta: '' },
          { text: '[Priya]', ta: 'வலியுறுத்தும் பகுதி' },
          { text: 'qui', ta: 'எழுவாய் (sujet) என்றால்' },
          { text: 'a gagné.', ta: '' }
        ],
        example: { fr: 'C’est Priya qui a gagné.', ta: 'பிரியாதான் வென்றாள்.' }
      }
    ],
    vocabulary: [
      { fr: 'C’est moi qui paie.', ta: 'நான்தான் பணம் செலுத்துகிறேன்.' },
      { fr: 'C’est à Paris que je l’ai rencontrée.', ta: 'பாரிஸில்தான் அவளைச் சந்தித்தேன்.' },
      { fr: 'C’est pour toi que je fais ça.', ta: 'உனக்காகத்தான் இதைச் செய்கிறேன்.' },
      { fr: 'Ce sont mes parents qui m’ont aidé.', ta: 'என் பெற்றோர்தான் எனக்கு உதவினார்கள்.' },
      { fr: 'C’est grâce à toi que j’ai réussi.', ta: 'உன்னால்தான் வெற்றி பெற்றேன்.' }
    ],
    quiz: [
      { question: 'C’est Marie ___ a appelé.', options: ['que', 'qui', 'dont'], answer: 1 },
      { question: 'C’est ce film ___ je préfère.', options: ['qui', 'que', 'où'], answer: 1 },
      { question: 'C’est nous qui ___ raison. (avoir)', options: ['ont', 'avons', 'a'], answer: 1 }
    ]
  },
  {
    id: 32,
    cover: '🎲',
    title: 'கருதுகோளை வெளிப்படுத்துதல்',
    french: 'L’expression de l’hypothèse',
    description: 'au cas où, à condition que, en cas de, supposons que.',
    explanation: [
      '"si" தவிர பிற வழிகள்: au cas où + conditionnel (ஒருவேளை ... என்றால்): "Prends un parapluie au cas où il pleuvrait."',
      'à condition que / pourvu que + subjonctif (... என்ற நிபந்தனையில்): "Je viens à condition que tu viennes aussi." à condition de + infinitif (அதே எழுவாய் (sujet)).',
      'en cas de + பெயர்ச்சொல்: "En cas d’urgence, appelez le 15." supposons que / imaginons que + subjonctif: "Supposons que tu gagnes..."'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'எதைத் தொடர்ந்து என்ன?',
        columns: [
          { title: '+ conditionnel', tone: 'blue', items: [{ fr: 'au cas où' }] },
          { title: '+ subjonctif', tone: 'pink', items: [{ fr: 'à condition que' }, { fr: 'pourvu que' }, { fr: 'supposons que' }] },
          { title: '+ nom', tone: 'green', items: [{ fr: 'en cas de' }] },
          { title: '+ infinitif', tone: 'orange', items: [{ fr: 'à condition de' }] }
        ]
      }
    ],
    vocabulary: [
      { emoji: '☂️', fr: 'au cas où il pleuvrait', ta: 'ஒருவேளை மழை பெய்தால்' },
      { emoji: '🚨', fr: 'En cas d’incendie, sortez calmement.', ta: 'தீ விபத்து ஏற்பட்டால் அமைதியாக வெளியேறுங்கள்.' },
      { emoji: '🤝', fr: 'Je t’aide à condition que tu m’écoutes.', ta: 'நீ நான் சொல்வதைக் கேட்டால் உதவுகிறேன்.' },
      { emoji: '🍀', fr: 'Pourvu qu’il fasse beau !', ta: 'வானிலை நன்றாக இருக்கட்டும்!' },
      { emoji: '💭', fr: 'Imaginons que tu sois président...', ta: 'நீ ஜனாதிபதி என்று கற்பனை செய்வோம்...' }
    ],
    quiz: [
      { question: 'Garde ce numéro au cas où tu ___ un problème. (avoir)', options: ['as', 'aurais', 'aies'], answer: 1 },
      { question: '___ panne, appelez ce numéro.', options: ['Au cas où', 'En cas de', 'Pourvu que'], answer: 1 },
      { question: 'Je pars à condition que tu ___ d’accord. (être)', options: ['es', 'sois', 'serais'], answer: 1 }
    ]
  }
];

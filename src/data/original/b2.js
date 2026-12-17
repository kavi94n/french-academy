// Leçons d'origine du niveau B2 (les 44 premières leçons du site, avant le programme officiel).
// Chaque leçon : explanation (tamoul), vocabulary (français → tamoul), quiz (answer = index de la bonne option).
// Leurs illustrations sont dans ../visuals.js, sous la clé "B2-<id>".

const B2 = [
  {
    id: 1,
    title: 'விருப்ப/தேவை வினை வடிவம்: Subjonctif',
    french: 'Le subjonctif présent',
    description: 'விருப்பம், தேவை, உணர்வு ஆகியவற்றை வெளிப்படுத்துதல்.',
    explanation: [
      '"que" க்குப் பிறகு விருப்பம், கட்டாயம், உணர்வு, சந்தேகம் வந்தால் subjonctif பயன்படும்: "Il faut que tu viennes."',
      'உருவாக்கம்: ils வடிவம் (ils parlent) → "-ent" நீக்கி -e, -es, -e, -ions, -iez, -ent சேர்க்கவும்.',
      'ஒழுங்கற்றவை: être → que je sois, avoir → que j’aie, faire → que je fasse, aller → que j’aille.'
    ],
    vocabulary: [
      { fr: 'Il faut que je parte.', ta: 'நான் கிளம்ப வேண்டும்.' },
      { fr: 'Je veux que tu sois heureux.', ta: 'நீ மகிழ்ச்சியாக இருக்க வேண்டும் என விரும்புகிறேன்.' },
      { fr: 'Je suis content que vous soyez là.', ta: 'நீங்கள் இங்கே இருப்பதில் மகிழ்ச்சி.' },
      { fr: 'bien que + subjonctif', ta: '... இருந்தபோதிலும்' },
      { fr: 'pour que + subjonctif', ta: '... என்பதற்காக' }
    ],
    quiz: [
      {
        question: 'Il faut que tu ___ tes devoirs. (faire)',
        options: ['fais', 'fasses', 'feras', 'faisais'],
        answer: 1
      },
      {
        question: 'Je veux qu’il ___ là. (être)',
        options: ['est', 'soit', 'sera', 'était'],
        answer: 1
      },
      {
        question: 'Bien qu’elle ___ fatiguée, elle travaille.',
        options: ['est', 'soit', 'était', 'sera'],
        answer: 1
      }
    ]
  },
  {
    id: 2,
    title: 'நிபந்தனை வாக்கியங்கள்',
    french: 'Les phrases hypothétiques avec « si »',
    description: 'Si + imparfait, conditionnel — கற்பனைச் சூழ்நிலைகள்.',
    explanation: [
      'உண்மையான நிபந்தனை: si + présent → futur. "Si tu étudies, tu réussiras."',
      'கற்பனை (நிகழ்காலம்): si + imparfait → conditionnel présent. "Si j’avais de l’argent, je voyagerais."',
      'கடந்த காலக் கற்பனை: si + plus-que-parfait → conditionnel passé. "Si j’avais su, je serais venu." "si" க்குப் பிறகு conditionnel ஒருபோதும் வராது!'
    ],
    vocabulary: [
      { fr: 'Si j’étais riche, j’achèterais une maison.', ta: 'நான் பணக்காரனாக இருந்தால், ஒரு வீடு வாங்குவேன்.' },
      { fr: 'Si tu viens, on ira au cinéma.', ta: 'நீ வந்தால், நாம் சினிமாவுக்குப் போவோம்.' },
      { fr: 'Si j’avais su...', ta: 'எனக்குத் தெரிந்திருந்தால்...' },
      { fr: 'À ta place, je...', ta: 'உன் இடத்தில் நான் இருந்தால்...' },
      { fr: 'au cas où', ta: 'ஒருவேளை ... என்றால்' }
    ],
    quiz: [
      {
        question: 'Si j’___ le temps, je lirais plus.',
        options: ['ai', 'aurais', 'avais', 'aurai'],
        answer: 2
      },
      {
        question: 'Si tu travailles bien, tu ___.',
        options: ['réussiras', 'réussirais', 'réussissais', 'aies réussi'],
        answer: 0
      },
      {
        question: 'Si nous avions su, nous ___ plus tôt.',
        options: ['partirions', 'serions partis', 'partons', 'partirons'],
        answer: 1
      }
    ]
  },
  {
    id: 3,
    title: 'செயப்பாட்டு வினை',
    french: 'La voix passive',
    description: 'Être + participe passé — செயலை முன்னிலைப்படுத்துதல்.',
    explanation: [
      'செயப்பாட்டு வினை = être (தேவையான காலத்தில்) + participe passé. செய்பவர் "par" மூலம் சொல்லப்படுவார்.',
      'செய்வினை: "Le chef prépare le repas." → செயப்பாட்டு வினை: "Le repas est préparé par le chef."',
      'Participe passé எழுவாயின் (sujet) பால்/எண்ணுக்கு ஏற்ப மாறும்: "La lettre a été écrite."'
    ],
    vocabulary: [
      { fr: 'Le pont a été construit en 1900.', ta: 'அந்தப் பாலம் 1900 இல் கட்டப்பட்டது.' },
      { fr: 'La décision sera prise demain.', ta: 'முடிவு நாளை எடுக்கப்படும்.' },
      { fr: 'Ce livre est lu par des millions de gens.', ta: 'இந்தப் புத்தகம் கோடிக்கணக்கானோரால் படிக்கப்படுகிறது.' },
      { fr: 'être apprécié(e) de tous', ta: 'எல்லோராலும் விரும்பப்படுதல்' },
      { fr: 'Les travaux seront terminés avant l’été.', ta: 'பணிகள் கோடைக்கு முன் முடிக்கப்படும்.' }
    ],
    quiz: [
      {
        question: 'La maison ___ par mon grand-père. (construire, passé composé)',
        options: ['a construit', 'a été construite', 'est construit', 'était construire'],
        answer: 1
      },
      {
        fr: 'Quel mot introduit celui qui fait l’action à la voix passive ?', question: 'செயப்பாட்டு வினையில் செய்பவரை அறிமுகப்படுத்தும் சொல்?',
        options: ['pour', 'par', 'avec', 'sur'],
        answer: 1
      },
      {
        question: 'Les résultats ___ demain. (annoncer, futur)',
        options: ['seront annoncés', 'sont annoncé', 'annonceront', 'ont annoncés'],
        answer: 0
      }
    ]
  },
  {
    id: 4,
    title: 'இணைப்புச் சொற்கள்',
    french: 'Les connecteurs logiques',
    description: 'கட்டுரை மற்றும் விவாதங்களில் கருத்துக்களை இணைத்தல்.',
    explanation: [
      'காரணம்: parce que, car, puisque, grâce à (நல்ல காரணம்), à cause de (கெட்ட காரணம்).',
      'விளைவு: donc, alors, c’est pourquoi, par conséquent.',
      'எதிர்மறை (négation): mais, pourtant, cependant, en revanche, alors que.'
    ],
    vocabulary: [
      { fr: 'cependant', ta: 'இருப்பினும்' },
      { fr: 'par conséquent', ta: 'அதன் விளைவாக' },
      { fr: 'grâce à', ta: '... காரணமாக (நன்மையாக)' },
      { fr: 'à cause de', ta: '... காரணமாக (தீமையாக)' },
      { fr: 'en revanche', ta: 'மாறாக' },
      { fr: 'd’ailleurs', ta: 'மேலும் / அதோடு' }
    ],
    quiz: [
      {
        question: 'J’ai réussi ___ ton aide. (நேர்மறைக் காரணம்)',
        options: ['à cause de', 'grâce à', 'pourtant', 'donc'],
        answer: 1
      },
      {
        question: 'Il pleuvait, ___ nous sommes restés à la maison.',
        options: ['cependant', 'donc', 'bien que', 'alors que'],
        answer: 1
      },
      {
        fr: '« Cependant » — le mot correspondant —', question: '"இருப்பினும்" —',
        options: ['cependant', 'car', 'ensuite', 'puisque'],
        answer: 0
      }
    ]
  },
  {
    id: 5,
    title: 'அறிவிப்புப் பேச்சு',
    french: 'Le discours indirect',
    description: 'மற்றவர்கள் சொன்னதை அறிவித்தல்.',
    explanation: [
      'நேர் பேச்சு: Il dit : « Je suis fatigué. » → அறிவிப்புப் பேச்சு: Il dit qu’il est fatigué.',
      'கடந்த காலத்தில் அறிவிக்கும்போது காலம் மாறும்: présent → imparfait, passé composé → plus-que-parfait, futur → conditionnel.',
      'கேள்விகள்: « Tu viens ? » → Il demande si je viens. « Où vas-tu ? » → Il demande où je vais.'
    ],
    vocabulary: [
      { fr: 'Elle a dit qu’elle viendrait.', ta: 'அவள் வருவேன் என்று சொன்னாள்.' },
      { fr: 'Il m’a demandé si j’étais libre.', ta: 'நான் சும்மா இருக்கிறேனா என்று அவன் கேட்டான்.' },
      { fr: 'Ils ont expliqué qu’ils avaient raté le train.', ta: 'ரயிலைத் தவறவிட்டதாக அவர்கள் விளக்கினர்.' },
      { fr: 'affirmer / répondre / ajouter', ta: 'உறுதிப்படுத்துதல் / பதிலளித்தல் / சேர்த்தல்' },
      { fr: 'Il m’a demandé où se trouvait la gare.', ta: 'ரயில் நிலையம் எங்கே இருக்கிறது என்று அவன் என்னிடம் கேட்டான்.' }
    ],
    quiz: [
      {
        question: 'Il a dit : « Je suis malade. » → Il a dit qu’il ___ malade.',
        options: ['est', 'était', 'sera', 'soit'],
        answer: 1
      },
      {
        question: 'Elle m’a demandé : « Tu viens ? » → Elle m’a demandé ___ je venais.',
        options: ['que', 'si', 'qu’', 'quoi'],
        answer: 1
      },
      {
        question: 'Il a dit : « Je partirai. » → Il a dit qu’il ___.',
        options: ['partira', 'partirait', 'part', 'est parti'],
        answer: 1
      }
    ]
  },
  {
    id: 6,
    title: 'ஒரே நேரச் செயல்: Gérondif',
    french: 'Le gérondif',
    description: 'en + participe présent — ஒரே நேரத்தில் நடக்கும் செயல்கள்.',
    explanation: [
      'உருவாக்கம்: nous வடிவத்திலிருந்து "-ons" நீக்கி "-ant" சேர்த்து முன்னால் "en": nous parlons → en parlant, nous faisons → en faisant.',
      'மூன்று ஒழுங்கற்றவை: être → en étant, avoir → en ayant, savoir → en sachant.',
      'பயன்கள்: ஒரே நேரம் (Il travaille en écoutant de la musique), வழிமுறை (C’est en forgeant qu’on devient forgeron — பழகப் பழகத்தான் கைவரும்), நிபந்தனை (En travaillant dur, tu réussiras).'
    ],
    vocabulary: [
      { fr: 'en marchant', ta: 'நடந்துகொண்டே' },
      { fr: 'en attendant', ta: 'காத்திருக்கும்போது / அதுவரை' },
      { fr: 'Il lit en mangeant.', ta: 'அவன் சாப்பிட்டுக்கொண்டே படிக்கிறான்.' },
      { fr: 'Il s’est blessé en tombant.', ta: 'விழுந்ததில் அவன் காயமடைந்தான்.' },
      { fr: 'En travaillant dur, tu réussiras.', ta: 'கடினமாக உழைத்தால், நீ வெற்றி பெறுவாய்.' }
    ],
    quiz: [
      {
        question: '"faire" இன் gérondif —',
        options: ['en fairant', 'en faisant', 'en fait', 'en faisons'],
        answer: 1
      },
      {
        question: '"savoir" இன் gérondif —',
        options: ['en savant', 'en sachant', 'en sait', 'en savoir'],
        answer: 1
      },
      {
        fr: 'Que veut dire « Elle chante en cuisinant » ?', question: '"Elle chante en cuisinant" என்பதன் பொருள்?',
        options: ['அவள் சமைத்த பிறகு பாடுகிறாள்', 'அவள் சமைத்துக்கொண்டே பாடுகிறாள்', 'அவள் பாடிய பின் சமைக்கிறாள்', 'அவள் சமைக்க விரும்புகிறாள்'],
        answer: 1
      }
    ]
  },
  {
    id: 7,
    title: 'வாதக் கட்டுரை அமைத்தல்',
    french: 'Organiser une argumentation',
    description: 'DELF B2 கட்டுரைக்கான அமைப்பு மற்றும் சொற்கள்.',
    explanation: [
      'வாதக் கட்டுரையின் அமைப்பு: அறிமுகம் (introduction) → வாதங்கள் (arguments) → எதிர்வாதங்கள் (contre-arguments) → முடிவுரை (conclusion).',
      'தொடங்க: "Tout d’abord", "Premièrement". சேர்க்க: "De plus", "En outre". எதிர்க்க: "Néanmoins", "Toutefois".',
      'முடிக்க: "En conclusion", "Pour conclure", "En définitive". எதிர் கருத்தை ஏற்றுக்கொண்டு மறுக்க: "Il est vrai que..., mais..."'
    ],
    vocabulary: [
      { fr: 'Tout d’abord, ...', ta: 'முதலாவதாக, ...' },
      { fr: 'De plus / En outre', ta: 'மேலும் / அதோடு' },
      { fr: 'Néanmoins / Toutefois', ta: 'இருப்பினும் / ஆயினும்' },
      { fr: 'Il est vrai que..., mais...', ta: '... என்பது உண்மைதான், ஆனால்...' },
      { fr: 'Il convient de noter que...', ta: '... என்பதைக் கவனிக்க வேண்டும்' },
      { fr: 'En conclusion, ...', ta: 'முடிவாக, ...' }
    ],
    quiz: [
      {
        fr: 'Pour conclure un texte argumentatif —', question: 'கட்டுரையை முடிக்கப் பொருத்தமானது —',
        options: ['Tout d’abord', 'En conclusion', 'De plus', 'Premièrement'],
        answer: 1
      },
      {
        fr: 'Pour ajouter un autre argument —', question: 'இன்னொரு வாதத்தைச் சேர்க்க —',
        options: ['Néanmoins', 'En outre', 'Pour conclure', 'Bien que'],
        answer: 1
      },
      {
        fr: 'Que veut dire « Néanmoins » ?', question: '"Néanmoins" என்பதன் பொருள்?',
        options: ['ஆகவே', 'இருப்பினும்', 'முதலில்', 'உதாரணமாக'],
        answer: 1
      }
    ]
  },
  {
    id: 8,
    title: 'மரபுத்தொடர்கள்',
    french: 'Les expressions idiomatiques',
    description: 'நேரடிப் பொருள் (COD) இல்லாத பிரபலமான பிரெஞ்சு மரபுத்தொடர்கள்.',
    explanation: [
      'மரபுத்தொடர்களை (expressions idiomatiques) சொல்லுக்குச் சொல் மொழிபெயர்க்க முடியாது — தமிழில் "கை கொடுத்தல்" போல.',
      'பிரெஞ்சுக்காரர்கள் அன்றாடப் பேச்சில் இவற்றை அடிக்கடி பயன்படுத்துவர். இவற்றைப் புரிந்துகொள்வது B2 நிலைக்கு முக்கியம்.',
      'கவனம்: சில மரபுத்தொடர்கள் பேச்சு நடைக்கு மட்டும் — நேர்காணல், கடிதங்களில் தவிர்க்கவும்.'
    ],
    vocabulary: [
      { fr: 'poser un lapin à quelqu’un', ta: 'சந்திப்புக்கு வராமல் ஏமாற்றுதல் (நேரடி: முயல் வைத்தல்)' },
      { fr: 'coûter les yeux de la tête', ta: 'மிக அதிக விலை (நேரடி: தலையின் கண்கள் அளவு விலை)' },
      { fr: 'Il pleut des cordes.', ta: 'கனமழை பெய்கிறது (நேரடி: கயிறுகள் பெய்கின்றன)' },
      { fr: 'avoir le cafard', ta: 'மனச்சோர்வாக இருத்தல்' },
      { fr: 'avoir un poil dans la main', ta: 'மிகவும் சோம்பேறியாக இருத்தல்' },
      { fr: 'Ce n’est pas la mer à boire.', ta: 'அது அவ்வளவு கடினமல்ல.' }
    ],
    quiz: [
      {
        fr: '« Il m’a posé un lapin » — que s’est-il passé ?', question: '"Il m’a posé un lapin" — என்ன நடந்தது?',
        options: ['அவன் எனக்கு முயல் கொடுத்தான்', 'அவன் சந்திப்புக்கு வரவில்லை', 'அவன் என்னை அழைத்தான்', 'அவன் தாமதமாக வந்தான்'],
        answer: 1
      },
      {
        question: '"Ce téléphone coûte les yeux de la tête" —',
        options: ['இது மலிவானது', 'இது மிக விலை அதிகம்', 'இது உடைந்துவிட்டது', 'இது புதியது'],
        answer: 1
      },
      {
        question: '"Ce n’est pas la mer à boire" —',
        options: ['அது மிகக் கடினம்', 'அது அவ்வளவு கடினமல்ல', 'எனக்குத் தாகம்', 'கடல் தொலைவில் உள்ளது'],
        answer: 1
      }
    ]
  },
  {
    id: 9,
    title: 'விட்டுக்கொடுப்பு வாக்கியங்கள்',
    french: 'Exprimer la concession',
    description: 'bien que, malgré, même si, avoir beau.',
    explanation: [
      'bien que / quoique + subjonctif: "Bien qu’il soit riche, il n’est pas heureux" (அவன் பணக்காரனாக இருந்தாலும், மகிழ்ச்சியாக இல்லை).',
      'malgré + பெயர்ச்சொல்: "Malgré la pluie, nous sommes sortis". même si + indicatif: "Même si tu insistes, je ne viendrai pas".',
      'avoir beau + infinitif (எவ்வளவு ... செய்தாலும்): "J’ai beau étudier, je ne comprends pas" (எவ்வளவு படித்தாலும் புரியவில்லை).'
    ],
    vocabulary: [
      { fr: 'Bien qu’il soit fatigué, il travaille.', ta: 'சோர்வாக இருந்தாலும், அவன் வேலை செய்கிறான்.' },
      { fr: 'Malgré la pluie, ...', ta: 'மழை பெய்தாலும், ...' },
      { fr: 'Même si c’est difficile, ...', ta: 'கடினமாக இருந்தாலும், ...' },
      { fr: 'J’ai beau essayer, ...', ta: 'எவ்வளவு முயன்றாலும், ...' },
      { fr: 'quand même', ta: 'அப்படியிருந்தும்' }
    ],
    quiz: [
      {
        question: '___ la pluie, le match a continué.',
        options: ['Bien que', 'Malgré', 'Même si', 'Avoir beau'],
        answer: 1
      },
      {
        question: 'Même si tu ___ raison, je ne changerai pas d’avis. (avoir)',
        options: ['aies', 'as', 'aurais', 'ayant'],
        answer: 1
      },
      {
        question: 'Bien qu’il ___ tard, nous continuons. (être)',
        options: ['est', 'soit', 'sera', 'était'],
        answer: 1
      }
    ]
  },
  {
    id: 10,
    title: 'முறைசார் கடிதம்',
    french: 'La lettre formelle',
    description: 'அலுவல் கடிதம் மற்றும் மின்னஞ்சல் எழுதும் முறை.',
    explanation: [
      'தொடக்கம்: பெயர் தெரியாவிட்டால் "Madame, Monsieur," — தெரிந்தால் "Madame Dupont,". எப்போதும் "vous" பயன்படுத்துங்கள்.',
      'நோக்கத்தைச் சொல்ல: "Je vous écris afin de..." (... க்காக எழுதுகிறேன்), "Suite à notre conversation téléphonique, ..." (நமது தொலைபேசி உரையாடலைத் தொடர்ந்து).',
      'முடிவு: "Dans l’attente de votre réponse," + மரியாதைச் சொற்றொடர்: "Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées."'
    ],
    vocabulary: [
      { fr: 'Madame, Monsieur,', ta: 'மதிப்பிற்குரிய ஐயா / அம்மையீர்,' },
      { fr: 'Je vous écris afin de...', ta: '... க்காக உங்களுக்கு எழுதுகிறேன்' },
      { fr: 'Suite à notre entretien, ...', ta: 'நமது சந்திப்பைத் தொடர்ந்து, ...' },
      { fr: 'Je vous serais reconnaissant(e) de...', ta: '... செய்தால் நன்றியுடையவனாக இருப்பேன்' },
      { fr: 'Dans l’attente de votre réponse, ...', ta: 'உங்கள் பதிலை எதிர்பார்த்து, ...' },
      { fr: 'Veuillez agréer mes salutations distinguées.', ta: 'என் மரியாதையான வணக்கங்களை ஏற்றுக்கொள்ளுங்கள்.' }
    ],
    quiz: [
      {
        fr: 'Pour commencer une lettre à une personne inconnue —', question: 'பெயர் தெரியாத நபருக்குக் கடிதம் தொடங்க —',
        options: ['Salut,', 'Cher ami,', 'Madame, Monsieur,', 'Coucou,'],
        answer: 2
      },
      {
        fr: 'Que veut dire « afin de » ?', question: '"afin de" என்பதன் பொருள்?',
        options: ['இருந்தாலும்', '... க்காக (நோக்கம்)', 'பின்னர்', 'ஏனென்றால்'],
        answer: 1
      },
      {
        fr: 'La formule finale adaptée à une lettre formelle —', question: 'முறைசார் கடிதத்தின் பொருத்தமான முடிவு —',
        options: ['Bisous !', 'À plus !', 'Veuillez agréer mes salutations distinguées.', 'Salut !'],
        answer: 2
      }
    ]
  }
];

export default B2;

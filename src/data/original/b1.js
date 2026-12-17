// Leçons d'origine du niveau B1 (les 44 premières leçons du site, avant le programme officiel).
// Chaque leçon : explanation (tamoul), vocabulary (français → tamoul), quiz (answer = index de la bonne option).
// Leurs illustrations sont dans ../visuals.js, sous la clé "B1-<id>".

const B1 = [
  {
    id: 1,
    title: 'இரண்டு கடந்த காலங்கள்: Imparfait / Passé composé',
    french: 'L’imparfait et le passé composé',
    description: 'கடந்த காலத்தின் இரண்டு வடிவங்களை வேறுபடுத்துதல்.',
    explanation: [
      'Imparfait: பின்னணி, விவரணை, பழக்கம் — "Quand j’étais petit, je jouais au cricket" (சிறுவயதில் கிரிக்கெட் விளையாடுவேன்).',
      'Passé composé: ஒரு குறிப்பிட்ட, முடிந்த நிகழ்வு — "Hier, j’ai joué au cricket".',
      'Imparfait முடிவுகள்: -ais, -ais, -ait, -ions, -iez, -aient (nous வடிவத்திலிருந்து: nous parlons → je parlais).'
    ],
    vocabulary: [
      { fr: 'Quand j’étais enfant...', ta: 'நான் குழந்தையாக இருந்தபோது...' },
      { fr: 'Il faisait beau.', ta: 'வானிலை நன்றாக இருந்தது.' },
      { fr: 'Je lisais quand le téléphone a sonné.', ta: 'தொலைபேசி ஒலித்தபோது நான் படித்துக்கொண்டிருந்தேன்.' },
      { fr: 'Tous les dimanches, nous allions au temple.', ta: 'ஒவ்வொரு ஞாயிறும் நாங்கள் கோயிலுக்குச் செல்வோம்.' },
      { fr: 'soudain', ta: 'திடீரென்று' }
    ],
    quiz: [
      {
        question: 'Quand j’___ petit, j’habitais à Madurai.',
        options: ['ai été', 'étais', 'suis', 'serai'],
        answer: 1
      },
      {
        question: 'Je dormais quand tu ___.',
        options: ['appelais', 'as appelé', 'appelles', 'appelleras'],
        answer: 1
      },
      {
        fr: 'Quel temps exprime une habitude dans le passé ?', question: 'பழக்கத்தைக் குறிக்க எந்த வடிவம்?',
        options: ['Passé composé', 'Imparfait', 'Futur proche', 'Impératif'],
        answer: 1
      }
    ]
  },
  {
    id: 2,
    title: 'கருத்துத் தெரிவித்தல்',
    french: 'Exprimer son opinion',
    description: 'உடன்படுதல், மறுத்தல், கருத்துச் சொல்லுதல்.',
    explanation: [
      'கருத்துச் சொல்ல: "Je pense que...", "Je trouve que...", "À mon avis, ..." (என் கருத்தில்).',
      'உடன்பட: "Je suis d’accord" — மறுக்க: "Je ne suis pas d’accord".',
      'கவனம்: "Je ne pense pas que..." க்குப் பிறகு subjonctif வரும் (பின்னர் கற்போம்).'
    ],
    vocabulary: [
      { fr: 'À mon avis, ...', ta: 'என் கருத்தில், ...' },
      { fr: 'Je pense que c’est une bonne idée.', ta: 'இது நல்ல யோசனை என்று நினைக்கிறேன்.' },
      { fr: 'Je suis d’accord avec toi.', ta: 'நான் உன்னுடன் உடன்படுகிறேன்.' },
      { fr: 'Pas du tout !', ta: 'இல்லவே இல்லை!' },
      { fr: 'D’un côté... de l’autre...', ta: 'ஒரு பக்கம்... மறு பக்கம்...' },
      { fr: 'Ça dépend.', ta: 'அது சூழ்நிலையைப் பொறுத்தது.' }
    ],
    quiz: [
      {
        fr: '« À mon avis » — la bonne expression —', question: '"என் கருத்தில்" —',
        options: ['À mon avis', 'À ma place', 'Mon idée', 'Par moi'],
        answer: 0
      },
      {
        fr: '« Je ne suis pas d’accord » — la bonne phrase —', question: '"நான் உடன்படவில்லை" —',
        options: ['Je suis d’accord.', 'Je ne suis pas d’accord.', 'Ça dépend.', 'Bien sûr.'],
        answer: 1
      },
      {
        fr: 'Que veut dire « Ça dépend » ?', question: '"Ça dépend" என்பதன் பொருள்?',
        options: ['அது தவறு', 'அது பொறுத்தது', 'அது சரி', 'அது முடிந்தது'],
        answer: 1
      }
    ]
  },
  {
    id: 3,
    title: 'எதிர்காலம் (Futur simple)',
    french: 'Le futur simple',
    description: 'தொலைவான எதிர்காலத் திட்டங்கள் மற்றும் கணிப்புகள்.',
    explanation: [
      'Futur simple = infinitif + முடிவுகள்: -ai, -as, -a, -ons, -ez, -ont. உதாரணம்: parler → je parlerai.',
      'சில முக்கிய ஒழுங்கற்ற வடிவங்கள்: être → je serai, avoir → j’aurai, aller → j’irai, faire → je ferai.',
      '"Quand" க்குப் பிறகு பிரெஞ்சில் எதிர்காலம் வரும்: "Quand je serai en France, je visiterai Paris."'
    ],
    vocabulary: [
      { fr: 'Je parlerai couramment.', ta: 'நான் சரளமாகப் பேசுவேன்.' },
      { fr: 'Nous serons prêts.', ta: 'நாங்கள் தயாராக இருப்போம்.' },
      { fr: 'Tu auras le temps ?', ta: 'உனக்கு நேரம் இருக்குமா?' },
      { fr: 'Ils iront en France.', ta: 'அவர்கள் பிரான்ஸுக்குச் செல்வார்கள்.' },
      { fr: 'dans cinq ans', ta: 'ஐந்து ஆண்டுகளில்' }
    ],
    quiz: [
      {
        question: 'Demain, je ___ au bureau. (aller)',
        options: ['vais', 'irai', 'allerai', 'allais'],
        answer: 1
      },
      {
        question: 'Nous ___ contents. (être)',
        options: ['serons', 'sommes', 'étions', 'serez'],
        answer: 0
      },
      {
        question: 'Quand tu ___ à Paris, appelle-moi.',
        options: ['arrives', 'arriveras', 'arrivais', 'es arrivé'],
        answer: 1
      }
    ]
  },
  {
    id: 4,
    title: 'தொடர்புச் சுட்டுப்பெயர்கள் (pronom)',
    french: 'Les pronoms relatifs : qui, que, où, dont',
    description: 'வாக்கியங்களை இணைத்தல்.',
    explanation: [
      '"qui" எழுவாயை (sujet) மாற்றும்: "L’homme qui parle est mon père."',
      '"que" செயப்படுபொருளை (COD) மாற்றும்: "Le livre que je lis est intéressant."',
      '"où" இடம் அல்லது நேரம்: "La ville où j’habite". "dont" = "de + ..." : "Le film dont je parle".'
    ],
    vocabulary: [
      { fr: 'la femme qui chante', ta: 'பாடும் பெண்' },
      { fr: 'le film que j’aime', ta: 'நான் விரும்பும் படம்' },
      { fr: 'le pays où je suis né', ta: 'நான் பிறந்த நாடு' },
      { fr: 'l’ami dont je t’ai parlé', ta: 'நான் உன்னிடம் சொன்ன நண்பன்' },
      { fr: 'le jour où...', ta: '... அந்த நாள்' }
    ],
    quiz: [
      {
        question: 'C’est le professeur ___ enseigne le français.',
        options: ['que', 'qui', 'où', 'dont'],
        answer: 1
      },
      {
        question: 'La maison ___ j’habite est grande.',
        options: ['qui', 'que', 'où', 'dont'],
        answer: 2
      },
      {
        question: 'Le livre ___ tu lis est à moi.',
        options: ['qui', 'que', 'où', 'dont'],
        answer: 1
      },
      {
        question: 'Voici le film ___ je t’ai parlé.',
        options: ['que', 'qui', 'où', 'dont'],
        answer: 3
      }
    ]
  },
  {
    id: 5,
    title: 'வேலை மற்றும் நேர்காணல்',
    french: 'Le travail et l’entretien d’embauche',
    description: 'பணி, நேர்காணல் மற்றும் தொழில்முறை உரையாடல்.',
    explanation: [
      'நேர்காணலில் எப்போதும் "vous" பயன்படுத்துங்கள்.',
      'அனுபவத்தைச் சொல்ல: "J’ai trois ans d’expérience dans..." / "J’ai travaillé chez ..." (... நிறுவனத்தில் வேலை செய்தேன்).',
      'Conditionnel மரியாதையாக ஒலிக்கும்: "Je voudrais savoir...", "Pourriez-vous...?"'
    ],
    vocabulary: [
      { fr: 'un entretien d’embauche', ta: 'வேலை நேர்காணல்' },
      { fr: 'un CV', ta: 'சுயவிவரக் குறிப்பு (CV)' },
      { fr: 'J’ai trois ans d’expérience.', ta: 'எனக்கு மூன்று ஆண்டு அனுபவம் உள்ளது.' },
      { fr: 'Quelles sont vos qualités ?', ta: 'உங்கள் பலங்கள் என்ன?' },
      { fr: 'le salaire', ta: 'சம்பளம்' },
      { fr: 'Pourriez-vous répéter ?', ta: 'மீண்டும் சொல்ல முடியுமா?' }
    ],
    quiz: [
      {
        fr: '« Entretien d’embauche » — le bon mot —', question: '"வேலை நேர்காணல்" —',
        options: ['un entretien d’embauche', 'un rendez-vous médical', 'une réunion', 'un congé'],
        answer: 0
      },
      {
        fr: 'Quelle est la question la plus polie ?', question: 'மிகவும் மரியாதையான கேள்வி எது?',
        options: ['Répète !', 'Tu peux répéter ?', 'Pourriez-vous répéter ?', 'Quoi ?'],
        answer: 2
      },
      {
        question: 'J’ai travaillé ___ Infosys.',
        options: ['à', 'chez', 'en', 'dans'],
        answer: 1
      }
    ]
  },
  {
    id: 6,
    title: 'நிபந்தனை வினை (Conditionnel)',
    french: 'Le conditionnel présent',
    description: 'மரியாதை, விருப்பம், அறிவுரை — je voudrais, tu devrais...',
    explanation: [
      'உருவாக்கம்: futur simple இன் அடிப்படை + imparfait முடிவுகள் (-ais, -ais, -ait, -ions, -iez, -aient): parler → je parlerais.',
      'ஒழுங்கற்றவை futur போலவே: être → je serais, avoir → j’aurais, vouloir → je voudrais, pouvoir → je pourrais, devoir → je devrais.',
      'பயன்கள்: மரியாதையான வேண்டுகோள் (Pourriez-vous m’aider ?), விருப்பம் (J’aimerais voyager), அறிவுரை (Tu devrais te reposer).'
    ],
    vocabulary: [
      { fr: 'Je voudrais un renseignement.', ta: 'எனக்கு ஒரு தகவல் வேண்டும்.' },
      { fr: 'Pourriez-vous m’aider ?', ta: 'எனக்கு உதவ முடியுமா?' },
      { fr: 'Tu devrais te reposer.', ta: 'நீ ஓய்வெடுக்க வேண்டும் (அறிவுரை).' },
      { fr: 'J’aimerais visiter Paris.', ta: 'நான் பாரிஸ் செல்ல விரும்புகிறேன்.' },
      { fr: 'Ce serait génial !', ta: 'அது அருமையாக இருக்கும்!' }
    ],
    quiz: [
      {
        question: 'Tu ___ dormir plus. (devoir — அறிவுரை)',
        options: ['dois', 'devrais', 'devras', 'devais'],
        answer: 1
      },
      {
        question: 'Nous ___ venir avec vous. (aimer)',
        options: ['aimerions', 'aimons', 'aimerons', 'aimions'],
        answer: 0
      },
      {
        fr: 'À quoi sert « Pourriez-vous… » ?', question: '"Pourriez-vous..." எதற்குப் பயன்படுகிறது?',
        options: ['கட்டளை', 'மரியாதையான வேண்டுகோள்', 'கடந்த காலம்', 'எதிர்மறை (négation)'],
        answer: 1
      }
    ]
  },
  {
    id: 7,
    title: 'முற்றிய கடந்த காலம்',
    french: 'Le plus-que-parfait',
    description: 'கடந்த காலத்தில் இன்னொரு செயலுக்கு முன் நடந்தது.',
    explanation: [
      'Plus-que-parfait = avoir / être (imparfait) + participe passé : j’avais mangé, j’étais parti(e).',
      'இரண்டு கடந்தகாலச் செயல்களில் முதலில் நடந்ததைக் காட்ட: "Quand je suis arrivé, le film avait déjà commencé" (நான் வந்தபோது படம் ஏற்கனவே தொடங்கியிருந்தது).',
      'passé composé போலவே "être" உடன் வரும் வினைச்சொற்களில் participe passé மாறும்: "Elle était déjà partie."'
    ],
    vocabulary: [
      { fr: 'J’avais oublié mes clés.', ta: 'நான் என் சாவிகளை மறந்திருந்தேன்.' },
      { fr: 'Elle était déjà partie.', ta: 'அவள் ஏற்கனவே கிளம்பியிருந்தாள்.' },
      { fr: 'Nous n’avions jamais vu la mer.', ta: 'நாங்கள் அதுவரை கடலைப் பார்த்ததே இல்லை.' },
      { fr: 'Il m’a dit qu’il avait fini.', ta: 'தான் முடித்துவிட்டதாக அவன் என்னிடம் சொன்னான்.' },
      { fr: 'déjà / avant / jamais', ta: 'ஏற்கனவே / முன்பு / ஒருபோதும்' }
    ],
    quiz: [
      {
        question: 'Quand il est arrivé, nous ___ le repas. (finir)',
        options: ['avons fini', 'avions fini', 'finissons', 'finirons'],
        answer: 1
      },
      {
        question: 'Elle ___ partie avant moi.',
        options: ['avait', 'était', 'a', 'est'],
        answer: 1
      },
      {
        question: 'Plus-que-parfait எதைக் காட்டுகிறது?',
        options: ['எதிர்காலம்', 'நிகழ்காலம்', 'இன்னொரு கடந்த செயலுக்கு முன் நடந்தது', 'கட்டளை'],
        answer: 2
      }
    ]
  },
  {
    id: 8,
    title: 'Y மற்றும் En',
    french: 'Les pronoms y et en',
    description: 'இடம் மற்றும் அளவைக் குறிக்கும் சிறு சுட்டுப்பெயர்கள் (pronom).',
    explanation: [
      '"y" இடத்தை அல்லது "à + பொருள்" ஐக் குறிக்கும்: "Je vais à Paris" → "J’y vais". "Je pense à mon examen" → "J’y pense".',
      '"en" "de + பெயர்ச்சொல்" அல்லது அளவைக் குறிக்கும்: "Je mange du riz" → "J’en mange". "J’ai deux frères" → "J’en ai deux".',
      'இரண்டும் வினைச்சொல்லுக்கு முன் வரும். பிரபலமான சொற்றொடர்கள்: "On y va !" (போகலாம்!), "Il n’y en a plus" (இனி இல்லை).'
    ],
    vocabulary: [
      { fr: 'J’y vais demain.', ta: 'நான் நாளை அங்கே போகிறேன்.' },
      { fr: 'On y va !', ta: 'போகலாம்!' },
      { fr: 'Tu en veux ?', ta: 'உனக்குக் கொஞ்சம் வேண்டுமா?' },
      { fr: 'J’en ai trois.', ta: 'என்னிடம் மூன்று உள்ளன.' },
      { fr: 'Il n’y en a plus.', ta: 'இனி ஒன்றும் இல்லை.' }
    ],
    quiz: [
      {
        question: 'Tu vas au marché ? — Oui, j’___ vais.',
        options: ['en', 'y', 'le', 'lui'],
        answer: 1
      },
      {
        question: 'Tu as des enfants ? — Oui, j’___ ai deux.',
        options: ['y', 'les', 'en', 'leur'],
        answer: 2
      },
      {
        question: 'Je pense à mon voyage. → J’___ pense.',
        options: ['y', 'en', 'le', 'lui'],
        answer: 0
      }
    ]
  },
  {
    id: 9,
    title: 'உணர்வுகளை வெளிப்படுத்துதல்',
    french: 'Exprimer ses sentiments',
    description: 'மகிழ்ச்சி, பயம், ஏமாற்றம் — உணர்வுகளைச் சொல்லுதல்.',
    explanation: [
      'être + உணர்வுப் பெயரடை (adjectif) + de + infinitif: "Je suis content(e) de te voir" (உன்னைப் பார்த்ததில் மகிழ்ச்சி).',
      '"avoir" உடன் வரும் உணர்வுகள்: avoir peur de (பயம்), avoir envie de (விருப்பம்), avoir honte de (வெட்கம்).',
      'அன்றாடப் பேச்சு நடை: "J’en ai marre !" (எனக்குச் சலித்துவிட்டது!), "Ça m’énerve !" (இது எரிச்சலூட்டுகிறது!) — நண்பர்களிடம் மட்டும்.'
    ],
    vocabulary: [
      { fr: 'Je suis ravi(e) de vous rencontrer.', ta: 'உங்களைச் சந்தித்ததில் மிக்க மகிழ்ச்சி.' },
      { fr: 'J’ai peur des chiens.', ta: 'எனக்கு நாய்களைக் கண்டால் பயம்.' },
      { fr: 'J’ai envie de dormir.', ta: 'எனக்குத் தூங்க வேண்டும் போல் இருக்கிறது.' },
      { fr: 'Je suis déçu(e).', ta: 'நான் ஏமாற்றமடைந்தேன்.' },
      { fr: 'Je suis inquiet / inquiète.', ta: 'நான் கவலையாக இருக்கிறேன்.' },
      { fr: 'J’en ai marre !', ta: 'எனக்குச் சலித்துவிட்டது! (பேச்சு நடை)' }
    ],
    quiz: [
      {
        question: 'J’ai ___ de sortir ce soir. (விருப்பம்)',
        options: ['peur', 'envie', 'honte', 'mal'],
        answer: 1
      },
      {
        fr: 'Que veut dire « Je suis déçu » ?', question: '"Je suis déçu" என்பதன் பொருள்?',
        options: ['நான் மகிழ்ச்சியாக இருக்கிறேன்', 'நான் ஏமாற்றமடைந்தேன்', 'நான் பயப்படுகிறேன்', 'நான் சோர்வாக இருக்கிறேன்'],
        answer: 1
      },
      {
        question: 'Je suis content ___ te voir.',
        options: ['à', 'que', 'de', 'pour'],
        answer: 2
      }
    ]
  },
  {
    id: 10,
    title: 'ஊடகங்களும் செய்திகளும்',
    french: 'Les médias et l’actualité',
    description: 'செய்திகளைப் புரிந்துகொள்ளுதல் மற்றும் விவாதித்தல்.',
    explanation: [
      'தகவலின் ஆதாரத்தைச் சொல்ல: "selon" / "d’après" (... படி): "Selon les experts, ..." (நிபுணர்களின் கூற்றுப்படி).',
      'பத்திரிகை நிபந்தனை வினை: உறுதிப்படுத்தப்படாத செய்திக்கு conditionnel பயன்படும்: "Il y aurait dix blessés" (பத்துப் பேர் காயமடைந்திருக்கலாம்).',
      'பொய்ச் செய்திகளைப் பற்றிப் பேச: "une fausse information" / "une infox", "vérifier ses sources" (ஆதாரங்களைச் சரிபார்த்தல்).'
    ],
    vocabulary: [
      { fr: 'les informations / les infos', ta: 'செய்திகள்' },
      { fr: 'un article de journal', ta: 'செய்தித்தாள் கட்டுரை' },
      { fr: 'les réseaux sociaux', ta: 'சமூக ஊடகங்கள்' },
      { fr: 'selon / d’après', ta: '... படி / ... கூற்றுப்படி' },
      { fr: 'une fausse information', ta: 'பொய்ச் செய்தி' },
      { fr: 'vérifier ses sources', ta: 'ஆதாரங்களைச் சரிபார்த்தல்' }
    ],
    quiz: [
      {
        fr: 'Que veut dire « Selon le journal… » ?', question: '"Selon le journal..." என்பதன் பொருள்?',
        options: ['செய்தித்தாளுக்கு எதிராக', 'செய்தித்தாளின்படி', 'செய்தித்தாள் இல்லாமல்', 'செய்தித்தாளுக்காக'],
        answer: 1
      },
      {
        fr: '« Il y aurait dix blessés » — cette information est :', question: '"Il y aurait dix blessés" — இந்தச் செய்தி:',
        options: ['உறுதியானது', 'உறுதிப்படுத்தப்படவில்லை', 'கடந்த காலம்', 'பொய்'],
        answer: 1
      },
      {
        question: '"les réseaux sociaux" —',
        options: ['செய்தித்தாள்கள்', 'தொலைக்காட்சி', 'சமூக ஊடகங்கள்', 'வானொலி'],
        answer: 2
      }
    ]
  }
];

export default B1;

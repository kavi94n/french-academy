// Unités de compréhension des écrits B2. BROUILLON : à faire relire par un enseignant de FLE tamoulophone.
// Documents originaux rédigés pour l'application (pas de sujets officiels). Format : voir ../../skill-catalog.js.
export default [
  {
    id: 1,
    title: { fr: 'Réparer plutôt que jeter', ta: 'தூக்கி எறிவதை விடப் பழுதுபார்த்தல்' },
    intro: 'ஒரு பொருளாதாரக் கட்டுரையைப் படித்து, ஒரு புதிய போக்கின் காரணங்களையும் தடைகளையும் ஆசிரியரின் நுணுக்கமான முடிவையும் புரிந்துகொள்ளுங்கள்.',
    situation: 'ஒரு தேசிய நாளிதழின் பொருளாதாரப் பகுதியில் வெளியான இந்தக் கட்டுரை, பொருட்களைப் பழுதுபார்க்கும் போக்கைப் பற்றியது. உண்மைகள், காரணங்கள், தடைகள், ஆசிரியர் சொல்லும் நிபந்தனைகள் ஆகியவற்றைக் கவனமாகப் படியுங்கள்.',
    document: {
      kind: 'Article',
      title: 'La réparation, nouvel art de consommer ?',
      paragraphs: [
        'Longtemps, réparer un grille-pain ou un téléphone semblait réservé aux bricoleurs passionnés. Ce n’est plus le cas. En quelques années, les « cafés réparation », où des bénévoles aident les habitants à remettre en état leurs objets, se sont multipliés, et les ateliers professionnels de réparation de smartphones affichent une croissance spectaculaire.',
        'Plusieurs facteurs expliquent ce retournement. La hausse des prix pousse d’abord les ménages à faire durer leurs équipements. Les préoccupations environnementales jouent également : chaque appareil réparé évite l’extraction de métaux rares et la production de déchets difficiles à recycler. Enfin, une aide publique, le « bonus réparation », réduit désormais la facture de plusieurs dizaines d’euros pour certains produits.',
        'Pourtant, les obstacles demeurent nombreux. De nombreux fabricants continuent de concevoir des produits difficiles à ouvrir, collés plutôt que vissés, et les pièces détachées restent parfois introuvables ou hors de prix. Résultat : pour un appareil bon marché, acheter neuf reste souvent la solution la plus économique.',
        'La réparation ne deviendra donc un réflexe que si les industriels jouent le jeu. Sans une réglementation plus exigeante sur la durée de vie des produits, elle risque de rester une pratique militante plutôt qu’un véritable changement de modèle.'
      ]
    },
    glossary: [
      { fr: 'remettre en état', ta: 'மீண்டும் வேலை செய்யும் நிலைக்குக் கொண்டுவருதல்' },
      { fr: 'un retournement', ta: 'தலைகீழ் மாற்றம்' },
      { fr: 'faire durer', ta: 'நீண்ட காலம் பயன்படுத்துதல்' },
      { fr: 'les pièces détachées', ta: 'உதிரிப் பாகங்கள்' },
      { fr: 'jouer le jeu', ta: 'விதிகளுக்கு ஒத்துழைத்தல்' },
      { fr: 'militant(e)', ta: 'கொள்கைக்காகப் போராடும்' }
    ],
    questions: [
      { fr: 'Qu’est-ce qu’un « café réparation » ?', ta: '"பழுதுபார்ப்புக் காபிக் கடை" என்றால் என்ன?', options: ['Un magasin qui vend des appareils d’occasion', 'Un lieu où des bénévoles aident à réparer des objets', 'Une entreprise de recyclage'], answer: 1, explanation: '"où des bénévoles aident les habitants à remettre en état leurs objets" = தன்னார்வலர்கள் பழுதுபார்க்க உதவும் இடம்.' },
      { fr: 'Lequel de ces facteurs n’est pas cité pour expliquer la tendance ?', ta: 'இந்தப் போக்கை விளக்க இவற்றில் எந்தக் காரணம் குறிப்பிடப்படவில்லை?', options: ['La hausse des prix', 'Les préoccupations environnementales', 'La mode des objets anciens'], answer: 2, explanation: 'விலை உயர்வு, சுற்றுச்சூழல், அரசு உதவி ஆகியவை சொல்லப்பட்டுள்ளன; பழைய பொருட்களின் நாகரிகம் சொல்லப்படவில்லை.' },
      { fr: 'Pourquoi réparer est-il parfois difficile ?', ta: 'பழுதுபார்ப்பது ஏன் சில நேரங்களில் கடினம்?', options: ['Les réparateurs sont trop peu nombreux', 'Les produits sont difficiles à ouvrir et les pièces rares ou chères', 'La loi l’interdit'], answer: 1, explanation: 'ஒட்டப்பட்ட பொருட்கள், கிடைக்காத அல்லது விலை உயர்ந்த உதிரிப் பாகங்கள்.' },
      { fr: 'Dans quel cas acheter neuf reste-t-il plus économique ?', ta: 'எந்தச் சூழலில் புதியது வாங்குவது இன்னும் சிக்கனமானது?', options: ['Pour un appareil bon marché', 'Pour un téléphone récent', 'Pour un appareil de luxe'], answer: 0, explanation: '"pour un appareil bon marché, acheter neuf reste souvent la solution la plus économique" = மலிவான பொருளுக்கு.' },
      { fr: 'Quelle est la conclusion de l’auteur ?', ta: 'ஆசிரியரின் முடிவு என்ன?', options: ['La réparation a déjà changé notre façon de consommer', 'La réparation ne se généralisera qu’avec l’engagement des fabricants et une meilleure réglementation', 'La réparation est une mode passagère'], answer: 1, explanation: 'நிபந்தனையான முடிவு: "ne deviendra un réflexe que si…" = உற்பத்தியாளர்களும் சட்டமும் இல்லாமல் அது பரவாது.' }
    ]
  },
  {
    id: 2,
    title: { fr: 'Éditorial : l’intelligence artificielle à l’école', ta: 'தலையங்கம்: பள்ளியில் செயற்கை நுண்ணறிவு' },
    intro: 'ஒரு தலையங்கத்தைப் படித்து, ஆசிரியரின் நிலைப்பாடு, அவர் ஒப்புக்கொள்ளும் கருத்துகள், அவர் முன்வைக்கும் தீர்வு ஆகியவற்றை அடையாளம் காணுங்கள்.',
    situation: 'ஒரு கல்வி இதழின் தலையங்கம், மாணவர்கள் செயற்கை நுண்ணறிவுக் கருவிகளைப் பயன்படுத்துவது பற்றிய விவாதத்தில் நிலைப்பாடு எடுக்கிறது. ஆசிரியர் தடை செய்வதை ஆதரிக்கிறாரா, அவர் ஒப்புக்கொள்ளும் அபாயங்கள் என்ன, அவர் என்ன முன்மொழிகிறார் என்று படியுங்கள்.',
    document: {
      kind: 'Éditorial',
      title: 'Interdire ou apprendre ?',
      paragraphs: [
        'Faut-il interdire aux élèves d’utiliser l’intelligence artificielle pour leurs devoirs ? Face à des rédactions soudain parfaites, certains enseignants réclament des sanctions. On les comprend : comment évaluer un travail lorsqu’on ignore qui l’a réellement écrit ?',
        'Interdire serait pourtant une illusion. Ces outils sont accessibles sur n’importe quel téléphone, et nos élèves les utiliseront de toute façon, dans leurs études comme dans leur futur métier. Fermer les yeux à l’école, c’est les laisser découvrir seuls des technologies qui commettent des erreurs, inventent parfois des sources et reproduisent des préjugés.',
        'Le véritable enjeu est donc d’apprendre à s’en servir avec esprit critique. Cela suppose de repenser les évaluations : davantage d’oral, de travaux réalisés en classe, et des exercices où l’élève doit justifier sa démarche. Cela suppose aussi de former les enseignants, qui sont aujourd’hui largement laissés à eux-mêmes.',
        'L’école n’a jamais été un lieu où l’on cache le monde aux élèves, mais celui où on leur apprend à le comprendre. L’intelligence artificielle ne fait pas exception.'
      ]
    },
    glossary: [
      { fr: 'réclamer', ta: 'கோருதல்' },
      { fr: 'une illusion', ta: 'மாயை, நடக்காத எண்ணம்' },
      { fr: 'fermer les yeux', ta: 'கண்டும் காணாமல் இருத்தல்' },
      { fr: 'un préjugé', ta: 'முன்முடிவு, தப்பெண்ணம்' },
      { fr: 'repenser', ta: 'மறுபரிசீலனை செய்தல்' },
      { fr: 'laissé à soi-même', ta: 'உதவியின்றித் தனியே விடப்பட்ட' }
    ],
    questions: [
      { fr: 'Pourquoi certains enseignants veulent-ils des sanctions ?', ta: 'சில ஆசிரியர்கள் ஏன் தண்டனைகளைக் கோருகிறார்கள்?', options: ['Parce qu’on ne sait plus qui a écrit les devoirs', 'Parce que les élèves n’ont plus de téléphone', 'Parce que les outils sont chers'], answer: 0, explanation: '"comment évaluer un travail lorsqu’on ignore qui l’a réellement écrit ?" = யார் எழுதினார் என்று தெரியவில்லை.' },
      { fr: 'Quelle est la position de l’auteur sur l’interdiction ?', ta: 'தடை குறித்து ஆசிரியரின் நிலைப்பாடு என்ன?', options: ['Il la soutient', 'Il la juge illusoire', 'Il n’en parle pas'], answer: 1, explanation: '"Interdire serait pourtant une illusion" = தடை ஒரு மாயை என்கிறார்.' },
      { fr: 'Quels défauts des outils d’IA l’auteur reconnaît-il ?', ta: 'செயற்கை நுண்ணறிவுக் கருவிகளின் எந்தக் குறைகளை ஆசிரியர் ஒப்புக்கொள்கிறார்?', options: ['Ils sont trop lents', 'Ils font des erreurs, inventent des sources et reproduisent des préjugés', 'Ils ne parlent pas français'], answer: 1, explanation: 'பிழைகள், கற்பனை மூலங்கள், தப்பெண்ணங்கள்: மூன்று அபாயங்கள்.' },
      { fr: 'Que propose l’auteur pour les évaluations ?', ta: 'மதிப்பீடுகளுக்கு ஆசிரியர் என்ன முன்மொழிகிறார்?', options: ['Supprimer les devoirs', 'Plus d’oral, de travaux en classe et de justification de la démarche', 'Utiliser l’IA pour corriger'], answer: 1, explanation: 'வாய்மொழி, வகுப்பில் செய்யும் வேலை, அணுகுமுறையை நியாயப்படுத்துதல்.' },
      { fr: 'Que signifie la dernière phrase du texte ?', ta: 'உரையின் இறுதி வாக்கியம் என்ன பொருள் தருகிறது?', options: ['L’IA doit être interdite comme d’autres technologies', 'L’école doit aider à comprendre l’IA, comme le reste du monde', 'L’IA remplacera l’école'], answer: 1, explanation: 'உலகை மறைப்பது அல்ல, புரிந்துகொள்ளக் கற்பிப்பதே பள்ளியின் பணி: செயற்கை நுண்ணறிவும் விதிவிலக்கல்ல.' }
    ]
  },
  {
    id: 3,
    title: { fr: 'Tribune : le droit à la déconnexion', ta: 'கருத்துரை: இணைப்பைத் துண்டிக்கும் உரிமை' },
    intro: 'ஒரு கருத்துரையைப் படித்து, சட்டத்தின் இன்றைய நிலை, அதன் வரம்புகள், ஆசிரியர் கோரும் மாற்றங்கள் ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'ஒரு தொழிற்சங்கப் பிரதிநிதி ஒரு நாளிதழில் இந்தக் கருத்துரையை எழுதியுள்ளார். ஏற்கெனவே உள்ள சட்டம் என்ன, அது ஏன் போதவில்லை என்று அவர் நினைக்கிறார், அவர் என்ன முன்மொழிகிறார் என்று படியுங்கள். இது ஒரு தரப்பின் கருத்து என்பதை நினைவில் கொள்ளுங்கள்.',
    document: {
      kind: 'Tribune',
      title: 'Déconnecter n’est pas un luxe',
      paragraphs: [
        'Depuis 2017, la loi française reconnaît aux salariés un « droit à la déconnexion » : en dehors de leurs heures de travail, ils ne sont pas tenus de répondre aux courriels ou aux appels professionnels. Sur le papier, la France fait figure de pionnière.',
        'Dans les faits, la situation est bien différente. La loi oblige les entreprises à négocier des règles, mais elle ne fixe ni horaires précis ni sanctions. Résultat : dans de nombreuses entreprises, une simple charte affichée dans un couloir tient lieu de politique, et l’envoi de messages à 23 heures reste banal.',
        'Les conséquences sont connues : fatigue chronique, troubles du sommeil, difficulté à concilier vie professionnelle et vie familiale. Les plus touchés sont souvent les cadres et les salariés en télétravail, pour qui la frontière entre bureau et domicile a disparu.',
        'Nous demandons donc que la loi aille plus loin : des plages horaires où l’envoi de messages serait techniquement bloqué, sauf urgence réelle, et des sanctions pour les employeurs qui ne respectent pas leurs obligations. Se reposer n’est pas un privilège : c’est la condition d’un travail de qualité.'
      ]
    },
    glossary: [
      { fr: 'être tenu de', ta: '… செய்யக் கடமைப்பட்டிருத்தல்' },
      { fr: 'faire figure de pionnier', ta: 'முன்னோடியாகத் தோன்றுதல்' },
      { fr: 'tenir lieu de', ta: '… இன் இடத்தை எடுத்துக்கொள்ளுதல்' },
      { fr: 'banal(e)', ta: 'சாதாரணமான, வழக்கமான' },
      { fr: 'concilier', ta: 'இணக்கப்படுத்துதல் (accord), சமநிலைப்படுத்துதல்' },
      { fr: 'une plage horaire', ta: 'ஒரு நேர இடைவெளி' }
    ],
    questions: [
      { fr: 'Que garantit la loi de 2017 ?', ta: '2017 சட்டம் எதை உறுதிப்படுத்துகிறது?', options: ['Une semaine de quatre jours', 'Le droit de ne pas répondre aux messages hors des heures de travail', 'Le télétravail pour tous'], answer: 1, explanation: 'வேலை நேரத்துக்கு வெளியே மின்னஞ்சல்களுக்கும் அழைப்புகளுக்கும் பதில் சொல்லக் கடமை இல்லை.' },
      { fr: 'Selon l’auteur, quelle est la faiblesse de la loi ?', ta: 'ஆசிரியரின் கருத்தில், சட்டத்தின் பலவீனம் என்ன?', options: ['Elle est trop récente', 'Elle ne fixe ni horaires précis ni sanctions', 'Elle concerne seulement les cadres'], answer: 1, explanation: '"elle ne fixe ni horaires précis ni sanctions" = குறிப்பிட்ட நேரமும் தண்டனையும் இல்லை.' },
      { fr: 'Que veut dire l’expression « sur le papier » dans le premier paragraphe ?', ta: 'முதல் பத்தியில் "sur le papier" என்ற தொடர் என்ன பொருள் தருகிறது?', options: ['En théorie, mais pas forcément en réalité', 'Dans les journaux', 'Par écrit, avec une signature'], answer: 0, explanation: 'கோட்பாட்டளவில் மட்டும்; அடுத்த பத்தி "Dans les faits" (நடைமுறையில்) என்று அதற்கு மாறான உண்மையைக் காட்டுகிறது.' },
      { fr: 'Qui est le plus touché par le problème ?', ta: 'இந்தப் பிரச்சினையால் அதிகம் பாதிக்கப்படுபவர்கள் யார்?', options: ['Les étudiants', 'Les cadres et les télétravailleurs', 'Les retraités'], answer: 1, explanation: '"les cadres et les salariés en télétravail" = மேலாளர்களும் வீட்டிலிருந்து வேலை செய்பவர்களும்.' },
      { fr: 'Que demande l’auteur ?', ta: 'ஆசிரியர் என்ன கோருகிறார்?', options: ['Supprimer la loi', 'Bloquer techniquement les messages à certaines heures et sanctionner les employeurs', 'Interdire le télétravail'], answer: 1, explanation: 'குறிப்பிட்ட நேரங்களில் செய்திகளைத் தொழில்நுட்ப ரீதியாகத் தடுத்தல், விதி மீறும் முதலாளிகளுக்குத் தண்டனை.' }
    ]
  },
  {
    id: 4,
    title: { fr: 'Le déclin des abeilles', ta: 'தேனீக்களின் வீழ்ச்சி' },
    intro: 'பொது மக்களுக்கான ஓர் அறிவியல் கட்டுரையைப் படித்து, ஒரு நிகழ்வின் பல காரணங்களையும் விளைவுகளையும் தீர்வுகளையும் புரிந்துகொள்ளுங்கள்.',
    situation: 'ஓர் அறிவியல் இதழின் இந்தக் கட்டுரை தேனீக்களின் எண்ணிக்கைக் குறைவைப் பற்றியது. ஏன் இது நடக்கிறது, ஏன் இது முக்கியம், என்ன செய்யலாம் என்று படியுங்கள். ஆசிரியர் உறுதியாகச் சொல்வதையும் எச்சரிக்கையுடன் சொல்வதையும் வேறுபடுத்துங்கள்.',
    document: {
      kind: 'Article scientifique',
      title: 'Pourquoi les abeilles disparaissent-elles ?',
      paragraphs: [
        'Depuis une trentaine d’années, les apiculteurs européens observent des pertes inquiétantes dans leurs ruches : certains hivers, près d’un tiers des colonies disparaissent. Les abeilles sauvages, moins étudiées, semblent elles aussi en net recul.',
        'Les chercheurs s’accordent aujourd’hui sur un point : il n’existe pas une cause unique, mais une combinaison de facteurs. Certains pesticides affaiblissent le système nerveux des insectes ; un parasite venu d’Asie, le varroa, décime les colonies ; et la disparition des haies et des prairies fleuries prive les abeilles d’une alimentation variée. Le changement climatique, en décalant les périodes de floraison, aggraverait encore la situation, même si son rôle exact reste discuté.',
        'L’enjeu dépasse largement la production de miel. Environ trois quarts des cultures alimentaires dépendent, au moins en partie, des insectes pollinisateurs. Sans eux, les rendements de nombreux fruits et légumes chuteraient fortement.',
        'Des solutions existent : limiter l’usage des pesticides les plus nocifs, replanter des haies, laisser fleurir les bords de routes. Chacun peut aussi agir à son échelle, par exemple en semant des fleurs locales sur un balcon.'
      ]
    },
    glossary: [
      { fr: 'un apiculteur', ta: 'தேனீ வளர்ப்பவர்' },
      { fr: 'une ruche / une colonie', ta: 'தேன்கூடு / தேனீக் கூட்டம்' },
      { fr: 'décimer', ta: 'பெருமளவில் அழித்தல்' },
      { fr: 'une haie', ta: 'வேலிச் செடிகள்' },
      { fr: 'un pollinisateur', ta: 'மகரந்தச் சேர்க்கை செய்யும் உயிரினம்' },
      { fr: 'le rendement', ta: 'விளைச்சல்' }
    ],
    questions: [
      { fr: 'Quelle proportion de colonies peut disparaître certains hivers ?', ta: 'சில குளிர்காலங்களில் எத்தனை சதவீதத் தேனீக் கூட்டங்கள் அழியலாம்?', options: ['Environ 10 %', 'Près d’un tiers', 'Les trois quarts'], answer: 1, explanation: '"près d’un tiers des colonies disparaissent" = கிட்டத்தட்ட மூன்றில் ஒரு பங்கு; முக்கால் பங்கு என்பது பயிர்கள் பற்றியது.' },
      { fr: 'Sur quoi les chercheurs sont-ils d’accord ?', ta: 'ஆராய்ச்சியாளர்கள் எதில் உடன்படுகிறார்கள்?', options: ['Les pesticides sont la seule cause', 'Il y a plusieurs causes combinées', 'Le climat n’a aucun rôle'], answer: 1, explanation: '"il n’existe pas une cause unique, mais une combinaison de facteurs" = பல காரணங்களின் கலவை.' },
      { fr: 'Quel facteur l’auteur présente-t-il avec prudence ?', ta: 'எந்தக் காரணத்தை ஆசிரியர் எச்சரிக்கையுடன் முன்வைக்கிறார்?', options: ['Le varroa', 'Les pesticides', 'Le changement climatique'], answer: 2, explanation: 'நிபந்தனை வினை "aggraverait" மற்றும் "son rôle exact reste discuté" = காலநிலை மாற்றத்தின் பங்கு இன்னும் விவாதத்தில் உள்ளது.' },
      { fr: 'Pourquoi le déclin des abeilles est-il grave ?', ta: 'தேனீக்களின் வீழ்ச்சி ஏன் கடுமையானது?', options: ['Parce que le miel deviendra plus cher', 'Parce qu’une grande partie des cultures alimentaires dépend des pollinisateurs', 'Parce que les abeilles mangent les parasites'], answer: 1, explanation: 'சுமார் முக்கால் பங்கு உணவுப் பயிர்கள் மகரந்தச் சேர்க்கை செய்யும் பூச்சிகளைச் சார்ந்துள்ளன.' },
      { fr: 'Que peut faire un particulier ?', ta: 'தனிநபர் என்ன செய்யலாம்?', options: ['Acheter plus de miel', 'Semer des fleurs locales', 'Installer une ruche obligatoirement'], answer: 1, explanation: '"en semant des fleurs locales sur un balcon" = பால்கனியில் உள்ளூர்ப் பூக்களை விதைத்தல்.' }
    ]
  },
  {
    id: 5,
    title: { fr: 'Lettre ouverte : sauvons notre bureau de poste', ta: 'திறந்த கடிதம்: எங்கள் அஞ்சல் அலுவலகத்தைக் காப்போம்' },
    intro: 'குடியிருப்பாளர்கள் எழுதிய ஒரு திறந்த கடிதத்தைப் படித்து, அவர்களுடைய கோரிக்கை, வாதங்கள், முன்மொழிவுகள், தொனி ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'ஒரு பகுதியின் அஞ்சல் அலுவலகத்தை மூடும் முடிவுக்கு எதிராக, குடியிருப்பாளர் குழு ஒன்று உள்ளூர் நாளிதழில் இந்தத் திறந்த கடிதத்தை வெளியிட்டுள்ளது. அவர்கள் யாருக்கு எழுதுகிறார்கள், ஏன் எதிர்க்கிறார்கள், என்ன முன்மொழிகிறார்கள் என்று படியுங்கள்.',
    document: {
      kind: 'Lettre ouverte',
      title: 'Lettre ouverte à la direction régionale de La Poste',
      paragraphs: [
        'Madame la Directrice régionale,',
        'Nous avons appris avec stupeur la fermeture prochaine du bureau de poste de la rue des Acacias, annoncée sans aucune consultation des habitants. Nous tenons à vous faire part de notre profonde inquiétude.',
        'Ce bureau n’est pas un simple guichet. Pour les personnes âgées, qui ne maîtrisent pas toujours internet, il est le seul endroit où retirer de l’argent ou envoyer un recommandé. Pour les nombreuses familles étrangères du quartier, c’est aussi un lieu où l’on trouve une aide humaine pour des démarches parfois complexes. Le bureau le plus proche se trouve à quarante minutes à pied, sans bus direct.',
        'Nous comprenons les contraintes économiques qui pèsent sur votre entreprise. C’est pourquoi nous ne demandons pas le statu quo, mais un dialogue. Des solutions intermédiaires existent : réduire les horaires d’ouverture, partager le local avec d’autres services publics, ou installer un relais dans un commerce du quartier.',
        'Nous vous demandons donc de suspendre cette décision et d’organiser une réunion publique avant la fin du mois. Les 1 200 signataires de notre pétition attendent votre réponse.',
        'Le collectif des habitants des Acacias'
      ]
    },
    glossary: [
      { fr: 'avec stupeur', ta: 'அதிர்ச்சியுடன்' },
      { fr: 'faire part de', ta: 'தெரிவித்தல்' },
      { fr: 'un recommandé', ta: 'பதிவுத் தபால்' },
      { fr: 'les contraintes', ta: 'கட்டுப்பாடுகள், நெருக்கடிகள்' },
      { fr: 'le statu quo', ta: 'இப்போதைய நிலை மாறாமல் இருத்தல்' },
      { fr: 'suspendre', ta: 'தற்காலிகமாக நிறுத்திவைத்தல்' }
    ],
    questions: [
      { fr: 'Qu’est-ce qui choque particulièrement les habitants ?', ta: 'குடியிருப்பாளர்களை எது குறிப்பாக அதிர்ச்சியடையச் செய்கிறது?', options: ['La fermeture décidée sans consultation', 'L’augmentation des tarifs', 'Le changement d’horaires'], answer: 0, explanation: '"annoncée sans aucune consultation des habitants" = கலந்தாலோசிக்காமல் அறிவிக்கப்பட்டது.' },
      { fr: 'Pour qui le bureau est-il particulièrement important ?', ta: 'அஞ்சல் அலுவலகம் குறிப்பாக யாருக்கு முக்கியம்?', options: ['Pour les commerçants', 'Pour les personnes âgées et les familles étrangères', 'Pour les étudiants'], answer: 1, explanation: 'இணையம் தெரியாத முதியோருக்கும், நடைமுறைகளில் உதவி தேவைப்படும் வெளிநாட்டுக் குடும்பங்களுக்கும்.' },
      { fr: 'Quel argument pratique les habitants avancent-ils ?', ta: 'குடியிருப்பாளர்கள் முன்வைக்கும் நடைமுறை வாதம் என்ன?', options: ['Le prochain bureau est loin et mal desservi', 'Le bâtiment est neuf', 'Le personnel est nombreux'], answer: 0, explanation: 'அடுத்த அலுவலகம் நாற்பது நிமிட நடை தூரம், நேரடிப் பேருந்து இல்லை.' },
      { fr: 'Les habitants demandent-ils que rien ne change ?', ta: 'எதுவும் மாறக்கூடாது என்று குடியிருப்பாளர்கள் கோருகிறார்களா?', options: ['Oui, ils refusent tout changement', 'Non, ils proposent des solutions intermédiaires', 'Ils ne disent rien à ce sujet'], answer: 1, explanation: '"nous ne demandons pas le statu quo, mais un dialogue" = நடுவழித் தீர்வுகளை முன்மொழிகிறார்கள்.' },
      { fr: 'Comment qualifier le ton de cette lettre ?', ta: 'இந்தக் கடிதத்தின் தொனியை எப்படி விவரிக்கலாம்?', options: ['Agressif et insultant', 'Ferme mais respectueux et constructif', 'Humoristique'], answer: 1, explanation: 'உறுதியான கோரிக்கை, ஆனால் மரியாதையான விளிப்பு, எதிர்த்தரப்பின் கட்டுப்பாடுகளை ஒப்புக்கொள்ளுதல், தீர்வுகள்: ஆக்கபூர்வமான தொனி.' }
    ]
  },
  {
    id: 6,
    title: { fr: 'Les déserts médicaux', ta: 'மருத்துவர் இல்லாத பகுதிகள்' },
    intro: 'ஒரு சமூகக் கட்டுரையைப் படித்து, ஒரு பிரச்சினையின் அளவு, அதன் காரணங்கள், முன்மொழியப்பட்ட தீர்வுகள், ஆசிரியரின் நிலைப்பாடு ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'ஒரு வாராந்திர இதழில் வெளியான இந்தக் கட்டுரை, மருத்துவர்கள் குறைவாக உள்ள பகுதிகளைப் பற்றிப் பேசுகிறது. பிரச்சினையின் அளவு, காரணங்கள், அரசு முயற்சித்த தீர்வுகள், ஆசிரியர் எதைப் பரிந்துரைக்கிறார் என்று கவனியுங்கள்.',
    document: {
      kind: 'Article',
      title: 'Déserts médicaux : la fin d’une fatalité ?',
      paragraphs: [
        'Obtenir un rendez-vous chez un médecin généraliste relève désormais du parcours du combattant dans de nombreuses régions. Selon les estimations, près de six millions de Français n’ont pas de médecin traitant, et il faut parfois patienter plusieurs mois pour consulter un ophtalmologue ou un dermatologue.',
        'Ce phénomène ne touche plus seulement les campagnes isolées. Certaines banlieues de grandes villes sont tout aussi concernées. En cause : le départ à la retraite de nombreux médecins, que les jeunes diplômés ne remplacent qu’en partie, mais aussi l’évolution des attentes de ces derniers, qui refusent de travailler soixante heures par semaine et préfèrent exercer en groupe.',
        'Les pouvoirs publics ont multiplié les mesures incitatives : aides financières à l’installation, maisons de santé pluridisciplinaires, développement de la téléconsultation. Les résultats restent toutefois inégaux, car une prime ne suffit pas à convaincre un médecin de s’installer là où son conjoint ne trouvera pas d’emploi et où les écoles ferment.',
        'Faut-il alors contraindre les jeunes médecins à exercer quelques années dans les zones sous-dotées, comme le réclament certains élus ? La mesure serait sans doute efficace à court terme, mais elle risquerait de détourner encore davantage d’étudiants de la médecine générale. La solution passera plutôt par une revitalisation globale des territoires.'
      ]
    },
    glossary: [
      { fr: 'le parcours du combattant', ta: 'மிகக் கடினமான, தடைகள் நிறைந்த செயல்முறை' },
      { fr: 'le médecin traitant', ta: 'குடும்ப மருத்துவர் (பதிவு செய்யப்பட்ட பொது மருத்துவர்)' },
      { fr: 'une mesure incitative', ta: 'ஊக்குவிக்கும் நடவடிக்கை' },
      { fr: 'sous-doté(e)', ta: 'தேவையான வசதிகள் குறைவாக உள்ள' },
      { fr: 'contraindre', ta: 'கட்டாயப்படுத்துதல்' },
      { fr: 'la revitalisation', ta: 'மீண்டும் உயிரூட்டுதல், புத்துயிர் அளித்தல்' }
    ],
    questions: [
      { fr: 'Combien de Français n’ont pas de médecin traitant, selon l’article ?', ta: 'கட்டுரையின்படி, எத்தனை பிரெஞ்சுக்காரர்களுக்குக் குடும்ப மருத்துவர் இல்லை?', options: ['Près de six cent mille', 'Près de six millions', 'Près de soixante millions'], answer: 1, explanation: '« près de six millions de Français » = சுமார் அறுபது லட்சம் பேர்.' },
      { fr: 'Quelles zones sont touchées par le phénomène ?', ta: 'இந்த நிகழ்வால் எந்தப் பகுதிகள் பாதிக்கப்படுகின்றன?', options: ['Uniquement les campagnes isolées', 'Les campagnes et certaines banlieues', 'Uniquement les centres-villes'], answer: 1, explanation: '« ne touche plus seulement les campagnes … Certaines banlieues … aussi » = கிராமங்கள் மட்டுமல்ல, சில புறநகர்களும்.' },
      { fr: 'Lequel de ces facteurs n’est pas cité comme cause ?', ta: 'இவற்றில் எந்தக் காரணம் குறிப்பிடப்படவில்லை?', options: ['Les départs à la retraite', 'Les nouvelles attentes des jeunes médecins', 'Les salaires trop bas des médecins'], answer: 2, explanation: 'ஓய்வு, இளம் மருத்துவர்களின் புதிய எதிர்பார்ப்புகள் குறிப்பிடப்படுகின்றன; குறைந்த சம்பளம் பற்றி எதுவும் இல்லை.' },
      { fr: 'Pourquoi les aides financières ne suffisent-elles pas toujours ?', ta: 'நிதி உதவிகள் ஏன் எப்போதும் போதுமானதாக இல்லை?', options: ['Parce qu’elles sont trop faibles', 'Parce que le territoire doit aussi offrir un emploi au conjoint et des écoles', 'Parce que les médecins ne les connaissent pas'], answer: 1, explanation: 'துணைவருக்கு வேலை இல்லாத, பள்ளிகள் மூடப்படும் இடத்தில் ஒரு பரிசுத்தொகை மட்டும் மருத்துவரை ஈர்க்காது.' },
      { fr: 'Quelle est la position de l’auteur sur l’obligation d’installation ?', ta: 'கட்டாயக் குடியேற்றம் பற்றி ஆசிரியரின் நிலைப்பாடு என்ன?', options: ['Il la soutient sans réserve', 'Il la juge efficace à court terme mais risquée', 'Il n’en parle pas'], answer: 1, explanation: '« efficace à court terme, mais elle risquerait de détourner… » = குறுகிய காலத்தில் பயனுள்ளது, ஆனால் ஆபத்தானது; ஊர்களுக்கு முழுமையாகப் புத்துயிர் அளிப்பதையே அவர் விரும்புகிறார்.' }
    ]
  },
  {
    id: 7,
    title: { fr: 'Tribune : transmettre sa langue maternelle', ta: 'கருத்துரை: தாய்மொழியைக் கடத்துதல்' },
    intro: 'ஒரு கருத்துரையைப் படித்து, ஆசிரியர் எந்தத் தவறான நம்பிக்கையை மறுக்கிறார், எந்த ஆதாரங்களைத் தருகிறார், என்ன கோருகிறார் என்று புரிந்துகொள்ளுங்கள்.',
    situation: 'ஒரு மொழியியல் ஆசிரியை ஒரு நாளிதழில் இந்தக் கருத்துரையை எழுதியுள்ளார். புலம்பெயர்ந்த பெற்றோர் தங்கள் தாய்மொழியைப் பிள்ளைகளுக்குக் கற்றுக்கொடுக்க வேண்டுமா என்ற கேள்வி பற்றியது. அவர் எதை மறுக்கிறார், ஏன், என்ன கோருகிறார் என்று கவனியுங்கள்.',
    document: {
      kind: 'Tribune',
      title: 'Parlez votre langue à vos enfants !',
      paragraphs: [
        'Combien de parents immigrés ont entendu ce conseil, prodigué parfois par des enseignants bien intentionnés : « Parlez-lui uniquement français à la maison, sinon il aura du retard » ? Ce conseil, aussi répandu soit-il, repose sur une idée reçue que la recherche a largement démentie.',
        'Les études menées depuis une trentaine d’années montrent en effet que le bilinguisme ne freine pas l’apprentissage d’une seconde langue. Un enfant qui maîtrise bien sa langue maternelle transfère au contraire ses compétences, qu’il s’agisse de la lecture, du vocabulaire abstrait ou de la capacité à raisonner sur la langue elle-même.',
        'Renoncer à sa langue a, en revanche, un coût réel. L’enfant risque de ne plus pouvoir dialoguer avec ses grands-parents, de perdre le lien avec une partie de son histoire, voire d’avoir honte de ses origines. Quant aux parents, ils sont contraints de s’exprimer dans un français qu’ils maîtrisent parfois imparfaitement, ce qui appauvrit les échanges familiaux.',
        'Il est temps que l’école cesse de considérer les langues de l’immigration comme un obstacle. Le tamoul, l’arabe ou le portugais sont des richesses. Proposer leur enseignement en option, au même titre que l’allemand ou l’espagnol, enverrait un signal fort aux familles.'
      ]
    },
    glossary: [
      { fr: 'prodiguer un conseil', ta: 'அறிவுரை வழங்குதல் (தாராளமாக)' },
      { fr: 'une idée reçue', ta: 'பரவலான ஆனால் தவறான நம்பிக்கை' },
      { fr: 'démentir', ta: 'பொய்யென நிரூபித்தல், மறுத்தல்' },
      { fr: 'freiner', ta: 'தடுத்தல், மெதுவாக்குதல்' },
      { fr: 'appauvrir', ta: 'வறுமையாக்குதல், தரம் குறைத்தல்' },
      { fr: 'au même titre que', ta: '…க்கு இணையாக, அதே நிலையில்' }
    ],
    questions: [
      { fr: 'Quelle idée l’auteure conteste-t-elle ?', ta: 'ஆசிரியை எந்தக் கருத்தை மறுக்கிறார்?', options: ['Parler sa langue maternelle retarde l’apprentissage du français', 'Les enfants apprennent vite les langues', 'Les enseignants sont bien intentionnés'], answer: 0, explanation: '« sinon il aura du retard » என்ற அறிவுரை ஒரு தவறான நம்பிக்கை (idée reçue) என்று அவர் சொல்கிறார்.' },
      { fr: 'Sur quoi s’appuie-t-elle pour la contester ?', ta: 'அதை மறுக்க அவர் எதை ஆதாரமாகக் கொள்கிறார்?', options: ['Sur son expérience personnelle', 'Sur des études menées depuis trente ans', 'Sur l’avis des grands-parents'], answer: 1, explanation: '« Les études menées depuis une trentaine d’années » = முப்பது ஆண்டு ஆய்வுகள்.' },
      { fr: 'Selon le texte, que fait un enfant qui maîtrise sa langue maternelle ?', ta: 'உரையின்படி, தாய்மொழியை நன்கு அறிந்த குழந்தை என்ன செய்கிறது?', options: ['Il oublie plus vite le français', 'Il transfère ses compétences vers la seconde langue', 'Il refuse d’apprendre le français'], answer: 1, explanation: '« transfère au contraire ses compétences » = தன் திறன்களை இரண்டாம் மொழிக்குக் கடத்துகிறது.' },
      { fr: 'Quel risque est cité si l’on renonce à la langue maternelle ?', ta: 'தாய்மொழியைக் கைவிட்டால் என்ன ஆபத்து குறிப்பிடப்படுகிறது?', options: ['Ne plus pouvoir parler avec ses grands-parents', 'Échouer à l’école', 'Perdre son emploi'], answer: 0, explanation: '« ne plus pouvoir dialoguer avec ses grands-parents » = தாத்தா பாட்டியுடன் பேச முடியாமல் போதல்.' },
      { fr: 'Que demande l’auteure à l’école ?', ta: 'ஆசிரியை பள்ளியிடம் என்ன கோருகிறார்?', options: ['Interdire les autres langues en classe', 'Proposer les langues de l’immigration en option', 'Supprimer l’allemand et l’espagnol'], answer: 1, explanation: 'தமிழ், அரபு, போர்த்துகீசியம் போன்ற மொழிகளை விருப்பப் பாடமாக வழங்க வேண்டும்.' }
    ]
  },
  {
    id: 8,
    title: { fr: 'Le coût caché de la mode éphémère', ta: 'விரைவு நாகரிக ஆடைகளின் மறைந்த விலை' },
    intro: 'ஒரு அறிவியல் விளக்கக் கட்டுரையைப் படித்து, எண்ணிக்கைத் தரவுகள், சுற்றுச்சூழல் மற்றும் சமூக விளைவுகள், முன்மொழியப்பட்ட மாற்றுகள் ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'ஓர் அறிவியல் இதழின் இந்தக் கட்டுரை, மிகக் குறைந்த விலையில் விற்கப்பட்டு விரைவில் தூக்கி எறியப்படும் ஆடைகளைப் பற்றியது. எண்களையும், சுற்றுச்சூழல் விளைவுகளையும், தொழிலாளர்களின் நிலையையும், வாசகருக்கான அறிவுரையையும் கவனியுங்கள்.',
    document: {
      kind: 'Article scientifique',
      title: 'Fast fashion : ce que coûte vraiment un tee-shirt à cinq euros',
      paragraphs: [
        'En vingt ans, la production mondiale de vêtements a pratiquement doublé, tandis que la durée pendant laquelle nous les portons a chuté d’environ un tiers. Certaines enseignes renouvellent désormais leurs collections chaque semaine, encourageant des achats impulsifs de pièces conçues pour ne durer qu’une saison.',
        'L’impact environnemental de ce modèle est considérable. La fabrication d’un seul jean nécessite plusieurs milliers de litres d’eau, essentiellement pour la culture du coton. Les fibres synthétiques, issues du pétrole, libèrent quant à elles des microplastiques à chaque lavage, qui finissent dans les océans. Au total, le textile serait responsable d’environ huit pour cent des émissions mondiales de gaz à effet de serre.',
        'Le coût humain n’est pas moindre. Les prix extrêmement bas reposent largement sur des salaires de misère versés dans des ateliers d’Asie du Sud, où les règles de sécurité sont souvent négligées. L’effondrement d’un immeuble abritant des ateliers au Bangladesh, en 2013, a tragiquement rappelé cette réalité.',
        'Des alternatives existent pourtant : la seconde main, la location de vêtements ou l’achat de pièces de meilleure qualité, conçues pour durer. Sans changement des comportements, mais aussi sans obligation pour les marques d’afficher l’impact de leurs produits, ces initiatives resteront toutefois marginales.'
      ]
    },
    glossary: [
      { fr: 'éphémère', ta: 'குறுகிய காலம் மட்டுமே நீடிக்கும்' },
      { fr: 'une enseigne', ta: 'ஒரு கடைச் சங்கிலி / வணிகப் பெயர்' },
      { fr: 'un achat impulsif', ta: 'யோசிக்காமல் உடனே செய்யும் வாங்குதல்' },
      { fr: 'les gaz à effet de serre', ta: 'பசுமை இல்ல வாயுக்கள்' },
      { fr: 'un salaire de misère', ta: 'மிகக் குறைந்த, வாழ முடியாத சம்பளம்' },
      { fr: 'la seconde main', ta: 'பயன்படுத்திய பொருட்கள் (இரண்டாம் கை)' }
    ],
    questions: [
      { fr: 'Comment la production de vêtements a-t-elle évolué en vingt ans ?', ta: 'இருபது ஆண்டுகளில் ஆடை உற்பத்தி எப்படி மாறியுள்ளது?', options: ['Elle a presque doublé', 'Elle a baissé d’un tiers', 'Elle est restée stable'], answer: 0, explanation: '« a pratiquement doublé » = கிட்டத்தட்ட இரண்டு மடங்கானது; குறைந்தது அணியும் காலம்தான்.' },
      { fr: 'Pourquoi les fibres synthétiques posent-elles problème ?', ta: 'செயற்கை இழைகள் ஏன் பிரச்சினையாக உள்ளன?', options: ['Elles consomment beaucoup d’eau', 'Elles libèrent des microplastiques au lavage', 'Elles sont trop chères'], answer: 1, explanation: '« libèrent des microplastiques à chaque lavage » = ஒவ்வொரு துவைப்பிலும் நுண் நெகிழித் துகள்களை வெளியிடுகின்றன.' },
      { fr: 'Quelle part des émissions mondiales le textile représenterait-il ?', ta: 'உலக உமிழ்வுகளில் ஜவுளித் துறையின் பங்கு எவ்வளவு?', options: ['Environ deux pour cent', 'Environ huit pour cent', 'Environ trente pour cent'], answer: 1, explanation: '« environ huit pour cent » = சுமார் எட்டு சதவீதம்; « serait » என்ற conditionnel, இது ஒரு மதிப்பீடு என்று காட்டுகிறது.' },
      { fr: 'À quoi l’auteur fait-il référence en évoquant l’année 2013 ?', ta: '2013 ஆம் ஆண்டைக் குறிப்பிடும்போது ஆசிரியர் எதைச் சுட்டுகிறார்?', options: ['À une loi sur le textile', 'À l’effondrement d’un immeuble d’ateliers au Bangladesh', 'À la création d’une marque'], answer: 1, explanation: 'வங்காளதேசத்தில் ஆடைப் பட்டறைகள் இருந்த கட்டடம் இடிந்து விழுந்தது; தொழிலாளர்களின் ஆபத்தான நிலைக்கு எடுத்துக்காட்டு.' },
      { fr: 'Selon l’auteur, à quelle condition les alternatives se développeront-elles ?', ta: 'ஆசிரியரின் கருத்தில், எந்த நிபந்தனையில் மாற்றுகள் வளரும்?', options: ['Si les prix baissent encore', 'Si les comportements changent et si les marques doivent afficher leur impact', 'Si les ateliers déménagent en Europe'], answer: 1, explanation: 'நடத்தை மாற்றமும், தயாரிப்புகளின் தாக்கத்தைக் காட்ட நிறுவனங்களுக்குக் கட்டாயமும் தேவை; இல்லையெனில் அவை ஓரமாகவே இருக்கும்.' }
    ]
  },
  {
    id: 9,
    title: { fr: 'Éditorial : quand le tourisme étouffe les villes', ta: 'தலையங்கம்: சுற்றுலா நகரங்களை மூச்சுத்திணற வைக்கும்போது' },
    intro: 'ஒரு தலையங்கத்தைப் படித்து, ஆசிரியர் விவரிக்கும் பிரச்சினை, அவர் விமர்சிக்கும் தீர்வுகள், அவர் முன்மொழியும் சமநிலை ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'ஒரு பிராந்திய நாளிதழின் தலையங்கம் இது. அதிகப்படியான சுற்றுலாவால் சில நகரங்கள் சந்திக்கும் பிரச்சினைகள் பற்றியது. ஆசிரியர் சுற்றுலாவுக்கு எதிரானவரா, அவர் எதை விமர்சிக்கிறார், என்ன முன்மொழிகிறார் என்று கவனியுங்கள்.',
    document: {
      kind: 'Éditorial',
      title: 'Accueillir sans disparaître',
      paragraphs: [
        'Chaque été, la même scène se répète : des ruelles saturées, des files d’attente interminables devant les monuments, des habitants exaspérés. À Venise, Barcelone ou dans certains villages de Provence, le tourisme de masse est devenu un sujet de colère.',
        'Le problème ne tient pas seulement à la foule. La multiplication des locations de courte durée a fait flamber les loyers, au point que de nombreuses familles ont été contraintes de quitter les centres historiques. Les boulangeries cèdent la place aux boutiques de souvenirs, et les quartiers se transforment peu à peu en décors sans vie.',
        'Faut-il pour autant fermer les portes ? Ce serait oublier que le tourisme fait vivre des milliers d’emplois, souvent occupés par des personnes peu qualifiées. Les mesures spectaculaires, comme les droits d’entrée imposés aux visiteurs d’un jour, rapportent de l’argent mais ne réduisent guère l’affluence.',
        'La voie la plus raisonnable consiste à limiter strictement les locations de courte durée, à mieux répartir les visiteurs dans le temps et l’espace, et à associer les habitants aux décisions. Une ville qui n’appartient plus à ceux qui y vivent finit par perdre ce qui attirait les touristes.'
      ]
    },
    glossary: [
      { fr: 'saturé(e)', ta: 'நெரிசல் நிரம்பிய, இனி இடமில்லாத' },
      { fr: 'exaspéré(e)', ta: 'மிகுந்த எரிச்சலடைந்த' },
      { fr: 'faire flamber les prix', ta: 'விலைகளை வேகமாக உயர்த்துதல்' },
      { fr: 'céder la place à', ta: '…க்கு இடம் விட்டுக்கொடுத்தல்' },
      { fr: 'l’affluence', ta: 'மக்கள் கூட்டம், வருகையாளர் எண்ணிக்கை' },
      { fr: 'associer quelqu’un à', ta: 'ஒருவரை …இல் பங்கேற்கச் செய்தல்' }
    ],
    questions: [
      { fr: 'Quel effet des locations de courte durée l’éditorial dénonce-t-il ?', ta: 'குறுகிய கால வாடகைகளின் எந்த விளைவைத் தலையங்கம் கண்டிக்கிறது?', options: ['La hausse des loyers et le départ des familles', 'La baisse du nombre de touristes', 'La fermeture des monuments'], answer: 0, explanation: '« a fait flamber les loyers … familles … contraintes de quitter » = வாடகை உயர்வு, குடும்பங்கள் வெளியேற்றம்.' },
      { fr: 'Que signifie l’expression « des décors sans vie » ?', ta: '« des décors sans vie » என்ற தொடரின் பொருள் என்ன?', options: ['Des quartiers très animés', 'Des quartiers qui ressemblent à des décors de théâtre vides d’habitants', 'Des quartiers détruits'], answer: 1, explanation: 'குடியிருப்பாளர்கள் இல்லாமல், நாடக மேடை அலங்காரம் போல அழகாக ஆனால் உயிரற்றதாகத் தோன்றும் பகுதிகள்.' },
      { fr: 'Pourquoi l’auteur refuse-t-il de « fermer les portes » ?', ta: 'ஆசிரியர் ஏன் « கதவுகளை மூடுவதை » மறுக்கிறார்?', options: ['Parce que le tourisme fait vivre beaucoup d’emplois', 'Parce que les touristes dépensent peu', 'Parce que la loi l’interdit'], answer: 0, explanation: 'சுற்றுலா ஆயிரக்கணக்கான வேலைகளைத் தருகிறது, பெரும்பாலும் குறைந்த தகுதியுடையவர்களுக்கு.' },
      { fr: 'Que pense l’auteur des droits d’entrée pour les visiteurs d’un jour ?', ta: 'ஒரு நாள் வருகையாளர்களுக்கான நுழைவுக் கட்டணம் பற்றி ஆசிரியர் என்ன நினைக்கிறார்?', options: ['C’est la meilleure solution', 'Cela rapporte de l’argent mais réduit peu l’affluence', 'Cela fait fuir tous les touristes'], answer: 1, explanation: '« rapportent de l’argent mais ne réduisent guère l’affluence » = பணம் வருகிறது, ஆனால் கூட்டம் அரிதாகவே குறைகிறது.' },
      { fr: 'Quelle idée résume la dernière phrase ?', ta: 'கடைசி வாக்கியம் எந்தக் கருத்தைச் சுருக்குகிறது?', options: ['Les touristes doivent rester chez eux', 'Une ville vidée de ses habitants perd aussi son attrait touristique', 'Les habitants doivent quitter le centre'], answer: 1, explanation: 'குடியிருப்பாளர்களை இழந்த நகரம், சுற்றுலாப் பயணிகளை ஈர்த்த தன் தனித்தன்மையையும் இழக்கிறது.' }
    ]
  },
  {
    id: 10,
    title: { fr: 'Les robots arrivent dans les entrepôts', ta: 'கிடங்குகளுக்கு வரும் இயந்திர மனிதர்கள்' },
    intro: 'ஒரு பொருளாதார ஆய்வுக் கட்டுரையைப் படித்து, ஒரு தொழில்நுட்ப மாற்றம், அதன் நன்மைகள், தொழிலாளர்கள் மீதான விளைவுகள், ஆசிரியரின் முடிவு ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'ஒரு பொருளாதார இதழின் இந்தக் கட்டுரை, சரக்குக் கிடங்குகளில் தானியங்கி இயந்திரங்களின் வருகை பற்றியது. நிறுவனங்கள் ஏன் அவற்றில் முதலீடு செய்கின்றன, எந்த வேலைகள் மாறுகின்றன, ஆசிரியர் எதை வலியுறுத்துகிறார் என்று கவனியுங்கள்.',
    document: {
      kind: 'Article',
      title: 'Logistique : l’automatisation, menace ou chance pour les salariés ?',
      paragraphs: [
        'Dans les grands entrepôts de la région parisienne, le paysage change à vive allure. Des robots mobiles transportent désormais les étagères jusqu’aux préparateurs de commandes, et des bras articulés trient les colis jour et nuit. L’essor du commerce en ligne, qui exige des livraisons toujours plus rapides, explique largement ces investissements.',
        'Pour les entreprises, les avantages sont évidents : moins d’erreurs, une cadence plus élevée et des économies sur la masse salariale. Les directions mettent également en avant la réduction de la pénibilité. Il est vrai que les préparateurs parcouraient jusqu’à vingt kilomètres par jour et portaient des charges lourdes, ce qui provoquait de nombreux troubles musculaires.',
        'Les syndicats se montrent néanmoins méfiants. Certes, les licenciements massifs annoncés il y a dix ans n’ont pas eu lieu, mais le travail s’est profondément transformé. Les salariés restants doivent suivre le rythme imposé par les machines, et leurs gestes sont contrôlés en permanence par des logiciels, ce qui accroît le stress.',
        'L’automatisation n’est donc ni une catastrophe ni une libération en soi. Tout dépendra de la manière dont elle sera mise en œuvre et, surtout, de l’effort de formation consenti pour permettre aux caristes et aux préparateurs d’évoluer vers les métiers de la maintenance ou du pilotage des systèmes.'
      ]
    },
    glossary: [
      { fr: 'à vive allure', ta: 'மிக வேகமாக' },
      { fr: 'l’essor', ta: 'விரைவான வளர்ச்சி' },
      { fr: 'la cadence', ta: 'வேலையின் வேகம், தாளம்' },
      { fr: 'la masse salariale', ta: 'மொத்தச் சம்பளச் செலவு' },
      { fr: 'la pénibilité', ta: 'உடல் சோர்வு தரும் கடினமான வேலை நிலை' },
      { fr: 'consentir un effort', ta: 'ஒரு முயற்சியை ஏற்றுச் செய்தல்' }
    ],
    questions: [
      { fr: 'Quelle est la principale raison de ces investissements ?', ta: 'இந்த முதலீடுகளுக்கு முக்கியக் காரணம் என்ன?', options: ['Le manque de caristes', 'L’essor du commerce en ligne et des livraisons rapides', 'Une obligation légale'], answer: 1, explanation: '« L’essor du commerce en ligne … explique largement » = இணைய வணிக வளர்ச்சியும் விரைவு விநியோகமும்.' },
      { fr: 'Quel avantage pour la santé les directions mettent-elles en avant ?', ta: 'நிர்வாகங்கள் எந்த உடல்நல நன்மையை முன்வைக்கின்றன?', options: ['Moins de pénibilité physique', 'Des horaires plus courts', 'Des pauses plus longues'], answer: 0, explanation: 'குறைந்த நடை, குறைந்த சுமை = குறைந்த உடல் கடினம்; தசைக் கோளாறுகள் குறைகின்றன.' },
      { fr: 'Combien de kilomètres les préparateurs pouvaient-ils parcourir par jour ?', ta: 'தயாரிப்பாளர்கள் ஒரு நாளில் எத்தனை கிலோமீட்டர் வரை நடந்தனர்?', options: ['Jusqu’à deux kilomètres', 'Jusqu’à vingt kilomètres', 'Jusqu’à deux cents kilomètres'], answer: 1, explanation: '« jusqu’à vingt kilomètres par jour » = நாளொன்றுக்கு இருபது கிலோமீட்டர் வரை.' },
      { fr: 'Que reprochent les syndicats à l’automatisation ?', ta: 'தொழிற்சங்கங்கள் தானியக்கத்தின் மீது என்ன குறை சொல்கின்றன?', options: ['Elle a provoqué des licenciements massifs', 'Elle impose un rythme et un contrôle permanent qui augmentent le stress', 'Elle coûte trop cher aux salariés'], answer: 1, explanation: 'பெரும் பணிநீக்கங்கள் நடக்கவில்லை; ஆனால் இயந்திரங்களின் வேகமும் தொடர் கண்காணிப்பும் மன அழுத்தத்தை அதிகரிக்கின்றன.' },
      { fr: 'Selon l’auteur, de quoi dépend l’avenir des salariés ?', ta: 'ஆசிரியரின் கருத்தில், ஊழியர்களின் எதிர்காலம் எதைச் சார்ந்துள்ளது?', options: ['Du nombre de robots achetés', 'De la mise en œuvre et de l’effort de formation', 'De la baisse des salaires'], answer: 1, explanation: 'பராமரிப்பு, அமைப்புகளை இயக்குதல் போன்ற பணிகளுக்கு மாற பயிற்சி அவசியம்.' }
    ]
  }
];

// Construire des phrases — A1 : 10 séries de 10 questions (présent, articles, prépositions, négation,
// questions, adjectifs, connecteurs simples). Forme : voir data/phrase-catalog.js. BROUILLON (à relire
// par un enseignant de FLE tamoulophone).

export default [
  {
    id: 1,
    title: { fr: 'Se présenter', ta: 'தன்னை அறிமுகப்படுத்துதல்' },
    questions: [
      {
        type: 'order', focus: 'ordre',
        ta: 'என் பெயர் கவி, நான் தமிழன்.',
        words: ['je', "m'appelle", 'Kavi', 'et', 'je', 'suis', 'tamoul'],
        answers: ["Je m'appelle Kavi et je suis tamoul."],
        rule: 'பிரெஞ்சு வாக்கிய வரிசை: எழுவாய் (sujet) + வினைச்சொல் (verbe) + மற்றவை. « Je m’appelle… » = என் பெயர்… (s’appeler).'
      },
      {
        type: 'choice', focus: 'conjugaison',
        text: 'Je ___ étudiant à Paris.', options: ['suis', 'es', 'est'], answer: 'suis', full: 'Je suis étudiant à Paris.',
        why: { es: '« es » என்பது tu உடன் மட்டும்: tu es.', est: '« est » என்பது il / elle உடன்: il est.' },
        rule: 'être (இருத்தல்) வினை எழுவாய்க்கு ஏற்ப மாறும் (conjugaison): je suis, tu es, il / elle est.'
      },
      {
        type: 'order', focus: 'preposition',
        ta: 'நான் இலங்கையிலிருந்து வருகிறேன்.',
        words: ['je', 'viens', 'du', 'Sri Lanka'],
        answers: ['Je viens du Sri Lanka.'],
        rule: '« venir de » = ஓர் இடத்திலிருந்து வருதல். Sri Lanka ஆண்பால் (masculin) நாடு: de + le = « du ».'
      },
      {
        type: 'choice', focus: 'conjugaison',
        text: "J'___ trente ans.", options: ['ai', 'as', 'a'], answer: 'ai', full: "J'ai trente ans.",
        why: { as: '« as » என்பது tu உடன்: tu as.', a: '« a » என்பது il / elle உடன்: il a.' },
        rule: 'வயதைச் சொல்ல avoir (உடைமை) வினை: « J’ai trente ans » (எனக்கு 30 வயது). être அல்ல! je + ai = j’ai.'
      },
      {
        type: 'build', focus: 'conjugaison',
        ta: 'நான் பாரிஸில் வசிக்கிறேன்.',
        given: ['je', 'habiter', 'Paris'],
        words: ["j'", 'habite', 'habiter', 'à', 'en', 'Paris'],
        answers: ["J'habite à Paris."],
        rule: 'habiter → j’habite (நிகழ்காலம், présent). h-இல் தொடங்குவதால் je → j’. நகரத்துக்கு முன் « à »: à Paris.'
      },
      {
        type: 'fix', focus: 'conjugaison',
        wrong: 'Je être infirmière.',
        answers: ['Je suis infirmière.'],
        rule: 'வினையை அடிப்படை வடிவில் (infinitif: être) விடக் கூடாது; எழுவாய்க்கு ஏற்ப மாற்ற வேண்டும்: je suis. தொழிலுக்கு முன் சுட்டுச்சொல் இல்லை: Je suis infirmière.'
      },
      {
        type: 'order', focus: 'pronom',
        ta: 'அவள் பெயர் மீனா, அவள் தமிழ் பேசுகிறாள்.',
        words: ['elle', "s'appelle", 'Meena', 'et', 'elle', 'parle', 'tamoul'],
        answers: ["Elle s'appelle Meena et elle parle tamoul."],
        rule: 'elle (அவள்) உடன் வினை: elle s’appelle, elle parle (-e முடிவு). மொழியின் பெயர் சிறிய எழுத்தில்: tamoul, français.'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: "J'ai un frère ___ une sœur.", options: ['et', 'mais', 'ou'], answer: 'et', full: "J'ai un frère et une sœur.",
        why: { mais: '« mais » (ஆனால்) மாறுபட்ட கருத்துக்கு; இங்கே இரண்டு தகவல்களைச் சேர்க்கிறோம்.', ou: '« ou » (அல்லது) தேர்வுக்கு; இரண்டு பேரும் இருக்கிறார்கள்.' },
        rule: '« et » (மற்றும்) இரண்டு தகவல்களைச் சேர்க்கும் இணைப்புச்சொல் (connecteur).'
      },
      {
        type: 'combine', focus: 'connecteur',
        parts: ['Je suis tamoul', "J'habite en France"],
        words: ['je', 'suis', 'tamoul', 'mais', 'donc', "j'", 'habite', 'en', 'France'],
        answers: ["Je suis tamoul mais j'habite en France."],
        rule: '« mais » (ஆனால்) இரண்டு மாறுபட்ட கருத்துகளை இணைக்கும். பெண்பால் நாட்டுக்கு « en »: en France.'
      },
      {
        type: 'build', focus: 'preposition',
        ta: 'நான் ஒரு மருத்துவமனையில் வேலை செய்கிறேன்.',
        given: ['je', 'travailler', 'hôpital'],
        words: ['je', 'travaille', 'travailler', 'dans', 'un', 'une', 'hôpital'],
        answers: ['Je travaille dans un hôpital.'],
        rule: 'travailler → je travaille. hôpital ஆண்பால் (masculin): un hôpital. ஓர் இடத்தின் உள்ளே: « dans ».'
      }
    ]
  },
  {
    id: 2,
    title: { fr: 'La famille', ta: 'குடும்பம்' },
    questions: [
      {
        type: 'choice', focus: 'accord',
        text: 'Voici ___ mère.', options: ['ma', 'mon', 'mes'], answer: 'ma', full: 'Voici ma mère.',
        why: { mon: '« mon » ஆண்பால் ஒருமைக்கு: mon père.', mes: '« mes » பன்மைக்கு: mes parents.' },
        rule: 'உடைமைச் சொல் (adjectif possessif) பொருளின் பாலைப் (genre) பொறுத்தது: mon (ஆண்பால்), ma (பெண்பால்), mes (பன்மை). mère பெண்பால்.'
      },
      {
        type: 'order', focus: 'ordre',
        ta: 'என் சகோதரனுக்கு இரண்டு குழந்தைகள் உள்ளனர்.',
        words: ['mon', 'frère', 'a', 'deux', 'enfants'],
        answers: ['Mon frère a deux enfants.'],
        rule: 'avoir: il a. எண் (deux) பெயர்ச்சொல்லுக்கு முன் வரும்; பன்மையில் -s: deux enfants.'
      },
      {
        type: 'choice', focus: 'conjugaison',
        text: 'Mes parents ___ au Canada.', options: ['habitent', 'habite', 'habitons'], answer: 'habitent', full: 'Mes parents habitent au Canada.',
        why: { habite: '« habite » ஒருமைக்கு (il / elle). இங்கே எழுவாய் பன்மை.', habitons: '« habitons » nous உடன் மட்டும்.' },
        rule: 'mes parents = ils (அவர்கள், பன்மை). ils வினை முடிவு -ent (உச்சரிக்கப்படாது): ils habitent. Canada ஆண்பால் நாடு → au Canada.'
      },
      {
        type: 'build', focus: 'article',
        ta: 'என் தங்கையிடம் ஒரு பூனை இருக்கிறது.',
        given: ['ma sœur', 'avoir', 'chat'],
        words: ['ma', 'sœur', 'a', 'avoir', 'un', 'une', 'chat'],
        answers: ['Ma sœur a un chat.'],
        rule: 'chat ஆண்பால் (masculin) → un chat. ma sœur = elle → elle a (avoir).'
      },
      {
        type: 'fix', focus: 'accord',
        wrong: 'Mon femme est enseignante.',
        answers: ['Ma femme est enseignante.'],
        rule: 'femme பெண்பால் (féminin), எனவே « ma ». (உயிரெழுத்தில் தொடங்கும் பெண்பால் சொல்லுக்கு மட்டும் mon: mon amie.)'
      },
      {
        type: 'order', focus: 'preposition',
        ta: 'ஞாயிற்றுக்கிழமைகளில் நாங்கள் என் பாட்டி வீட்டில் சாப்பிடுகிறோம்.',
        words: ['le', 'dimanche', 'nous', 'mangeons', 'chez', 'ma', 'grand-mère'],
        answers: ['Le dimanche, nous mangeons chez ma grand-mère.', 'Nous mangeons chez ma grand-mère le dimanche.'],
        rule: '« chez » + ஒருவர் = அவர் வீட்டில் (préposition). « le dimanche » = ஒவ்வொரு ஞாயிறும்; தொடக்கத்திலோ இறுதியிலோ வரலாம்.'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: 'Mon fils est petit ___ il parle déjà bien français.', options: ['mais', 'donc', 'ou'], answer: 'mais', full: 'Mon fils est petit mais il parle déjà bien français.',
        why: { donc: '« donc » (எனவே) விளைவைக் காட்டும்; சிறியவன் என்பதால் நன்றாகப் பேசுகிறான் என்பதல்ல.', ou: '« ou » (அல்லது) தேர்வுக்கு.' },
        rule: '« mais » (ஆனால்) எதிர்பாராத, மாறுபட்ட தகவலை இணைக்கும் (connecteur).'
      },
      {
        type: 'build', focus: 'accord',
        ta: 'என் மகள்கள் புத்திசாலிகள்.',
        given: ['mes filles', 'être', 'intelligent'],
        words: ['mes', 'filles', 'sont', 'est', 'intelligentes', 'intelligent'],
        answers: ['Mes filles sont intelligentes.'],
        rule: 'பெயரடை (adjectif) எழுவாயுடன் இசையும் (accord): பெண்பால் + பன்மை → -es: intelligentes. பன்மை எழுவாய் → sont.'
      },
      {
        type: 'combine', focus: 'connecteur',
        parts: ['Mon mari travaille beaucoup', 'Il est fatigué'],
        words: ['mon', 'mari', 'travaille', 'beaucoup', 'donc', 'ou', 'il', 'est', 'fatigué'],
        answers: ['Mon mari travaille beaucoup donc il est fatigué.'],
        rule: '« donc » (எனவே) விளைவைக் (conséquence) காட்டும்: நிறைய வேலை → களைப்பு.'
      },
      {
        type: 'order', focus: 'question',
        ta: 'உங்களுக்குக் குழந்தைகள் இருக்கிறார்களா?',
        words: ['est-ce que', 'vous', 'avez', 'des', 'enfants', '?'],
        answers: ['Est-ce que vous avez des enfants ?'],
        rule: 'ஆம் / இல்லைக் கேள்விக்கு வாக்கியத் தொடக்கத்தில் « est-ce que »; பின் வழக்கமான வரிசை (sujet + verbe).'
      }
    ]
  },
  {
    id: 3,
    title: { fr: 'Le, la, les, un, une, des', ta: 'சுட்டுச்சொற்கள்' },
    questions: [
      {
        type: 'choice', focus: 'article',
        text: '___ école est grande.', options: ["L'", 'La', 'Le'], answer: "L'", full: "L'école est grande.",
        why: { La: 'உயிரெழுத்துக்கு (voyelle) முன் la → l’.', Le: 'école பெண்பால்; மேலும் உயிரெழுத்துக்கு முன் l’.' },
        rule: 'le / la உயிரெழுத்துக்கு அல்லது ஒலிக்காத h-க்கு முன் l’ ஆகும் (élision): l’école, l’hôpital.'
      },
      {
        type: 'choice', focus: 'article',
        text: "J'ai ___ voiture rouge.", options: ['une', 'un', 'des'], answer: 'une', full: "J'ai une voiture rouge.",
        why: { un: 'voiture பெண்பால் (féminin).', des: '« des » பன்மைக்கு; இங்கே ஒரு கார் மட்டும்.' },
        rule: 'un / une = ஒரு (பொதுவான, முதல்முறை சொல்லப்படும் பொருள், article indéfini). voiture பெண்பால் → une voiture.'
      },
      {
        type: 'order', focus: 'article',
        ta: 'புத்தகங்கள் மேசையின் மேல் உள்ளன.',
        words: ['les', 'livres', 'sont', 'sur', 'la', 'table'],
        answers: ['Les livres sont sur la table.'],
        rule: 'les = பன்மைச் சுட்டுச்சொல் (article défini pluriel); பெயர்ச்சொல்லும் -s பெறும். « sur » = மேல்.'
      },
      {
        type: 'fix', focus: 'article',
        wrong: 'Je cherche le appartement.',
        answers: ["Je cherche l'appartement.", 'Je cherche un appartement.'],
        rule: 'appartement உயிரெழுத்தில் தொடங்குகிறது: le → l’ (l’appartement). « le appartement » என்று எழுதக் கூடாது.'
      },
      {
        type: 'choice', focus: 'article',
        text: 'Le soir, je regarde ___ télévision.', options: ['la', 'le', 'les'], answer: 'la', full: 'Le soir, je regarde la télévision.',
        why: { le: 'télévision ஆண்பால் அல்ல.', les: 'ஒரு தொலைக்காட்சி மட்டும்; பன்மை அல்ல.' },
        rule: 'télévision பெண்பால் → la télévision. -ion இல் முடியும் பெரும்பாலான சொற்கள் பெண்பால் (féminin).'
      },
      {
        type: 'build', focus: 'article',
        ta: 'என் பையில் ஓர் அலைபேசியும் சில சாவிகளும் உள்ளன.',
        given: ['dans mon sac', 'il y a', 'téléphone', 'clés'],
        words: ['dans', 'mon', 'sac', 'il y a', 'un', 'une', 'téléphone', 'et', 'des', 'les', 'clés'],
        answers: ['Dans mon sac, il y a un téléphone et des clés.', 'Il y a un téléphone et des clés dans mon sac.'],
        rule: '« il y a » = இருக்கிறது / இருக்கின்றன. téléphone ஆண்பால் → un; clés பன்மை, முதல்முறை சொல்லப்படுவது → des.'
      },
      {
        type: 'order', focus: 'article',
        ta: 'குழந்தைகள் பள்ளியில் இருக்கிறார்கள்.',
        words: ['les', 'enfants', 'sont', 'à', "l'école"],
        answers: ["Les enfants sont à l'école."],
        rule: 'à + l’ மாறாது: à l’école. les + உயிரெழுத்து இணைந்து உச்சரிக்கப்படும் (liaison): « lé-z-enfants ».'
      },
      {
        type: 'choice', focus: 'article',
        text: "J'aime ___ fruits.", options: ['les', 'des', 'un'], answer: 'les', full: "J'aime les fruits.",
        why: { des: 'விருப்பம் சொல்லும் வினைகளுக்குப் (aimer, adorer, détester) பின் des அல்ல, les.', un: '« un » ஒருமை; fruits பன்மை.' },
        rule: 'aimer, adorer, préférer, détester வினைகளுக்குப் பின் பொதுவான பொருளுக்கு le, la, les (article défini): J’aime les fruits.'
      },
      {
        type: 'fix', focus: 'accord',
        wrong: 'Les fenêtre sont ouvertes.',
        answers: ['Les fenêtres sont ouvertes.'],
        rule: 'les பன்மை → பெயர்ச்சொல்லுக்கும் -s: les fenêtres (பன்மை, pluriel). -s உச்சரிக்கப்படாது, ஆனால் எழுத வேண்டும்.'
      },
      {
        type: 'combine', focus: 'article',
        parts: ["C'est une maison", 'Elle a un jardin'],
        words: ["c'est", 'une', 'un', 'maison', 'et', 'elle', 'a', 'un', 'jardin'],
        answers: ["C'est une maison et elle a un jardin."],
        rule: 'maison பெண்பால் → une maison; jardin ஆண்பால் → un jardin (article indéfini). « et » இரண்டு தகவல்களையும் இணைக்கும்.'
      }
    ]
  },
  {
    id: 4,
    title: { fr: 'Au marché', ta: 'சந்தையில்: du, de la, de' },
    questions: [
      {
        type: 'choice', focus: 'article',
        text: "Je voudrais ___ pain, s'il vous plaît.", options: ['du', 'de la', 'des'], answer: 'du', full: "Je voudrais du pain, s'il vous plaît.",
        why: { 'de la': '« de la » பெண்பால் சொல்லுக்கு; pain ஆண்பால்.', des: '« des » எண்ணக்கூடிய பன்மைக்கு (des pommes).' },
        rule: 'அளவு குறிப்பிடாத பொருளுக்குப் பங்குச் சுட்டுச்சொல் (article partitif): du (ஆண்பால்), de la (பெண்பால்), de l’ (உயிரெழுத்து).'
      },
      {
        type: 'choice', focus: 'article',
        text: 'Il boit ___ eau.', options: ["de l'", 'du', 'de la'], answer: "de l'", full: "Il boit de l'eau.",
        why: { du: 'உயிரெழுத்துக்கு முன் du / de la → de l’.', 'de la': 'உயிரெழுத்துக்கு முன் de la → de l’.' },
        rule: 'eau உயிரெழுத்தில் தொடங்குகிறது → de l’eau (article partitif).'
      },
      {
        type: 'order', focus: 'article',
        ta: 'நான் ஒரு கிலோ தக்காளி வாங்குகிறேன்.',
        words: ["j'achète", 'un', 'kilo', 'de', 'tomates'],
        answers: ["J'achète un kilo de tomates."],
        rule: 'அளவுக்குப் பின் (un kilo, une bouteille, beaucoup) « de » மட்டும்: un kilo de tomates (des அல்ல).'
      },
      {
        type: 'build', focus: 'article',
        ta: 'அவள் அரிசியும் கோழிக்கறியும் வாங்குகிறாள்.',
        given: ['elle', 'acheter', 'riz', 'poulet'],
        words: ['elle', 'achète', 'acheter', 'du', 'du', 'de la', 'riz', 'et', 'poulet'],
        answers: ['Elle achète du riz et du poulet.'],
        rule: 'riz, poulet இரண்டும் ஆண்பால் → du riz, du poulet (article partitif). acheter → elle achète (è).'
      },
      {
        type: 'fix', focus: 'article',
        wrong: 'Je voudrais une bouteille du lait.',
        answers: ['Je voudrais une bouteille de lait.'],
        rule: 'அளவுச் சொல்லுக்குப் பின் « de » மட்டும்: une bouteille de lait (du அல்ல).'
      },
      {
        type: 'choice', focus: 'conjugaison',
        text: 'Combien ___ les pommes ?', options: ['coûtent', 'coûte', 'coûtez'], answer: 'coûtent', full: 'Combien coûtent les pommes ?',
        why: { coûte: '« coûte » ஒருமைக்கு: la pomme coûte.', coûtez: '« coûtez » vous உடன் மட்டும்.' },
        rule: 'les pommes = பன்மை எழுவாய் → coûtent (-ent). விலை கேட்க: Combien coûte… ? (ஒருமை) / Combien coûtent… ? (பன்மை).'
      },
      {
        type: 'order', focus: 'question',
        ta: 'ஒரு கிலோ தக்காளி எவ்வளவு?',
        words: ['combien', 'coûte', 'le', 'kilo', 'de', 'tomates', '?'],
        answers: ['Combien coûte le kilo de tomates ?'],
        rule: 'கேள்விச் சொல் (combien = எவ்வளவு) முதலில், பின் வினை, பின் எழுவாய்: Combien coûte le kilo… ?'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: "Il fait chaud, ___ j'achète de l'eau.", options: ['donc', 'mais', 'ou'], answer: 'donc', full: "Il fait chaud, donc j'achète de l'eau.",
        why: { mais: '« mais » மாறுபாட்டுக்கு; வெப்பம் → தண்ணீர் என்பது விளைவு.', ou: '« ou » (அல்லது) தேர்வுக்கு.' },
        rule: '« donc » (எனவே) விளைவைக் காட்டும் (conséquence): வெப்பம் → தண்ணீர் வாங்குதல்.'
      },
      {
        type: 'combine', focus: 'article',
        parts: ['Je voudrais des oranges', 'Je ne veux pas de bananes'],
        words: ['je', 'voudrais', 'des', 'oranges', 'mais', 'donc', 'je', 'ne', 'veux', 'pas', 'de', 'des', 'bananes'],
        answers: ['Je voudrais des oranges mais je ne veux pas de bananes.'],
        rule: 'எதிர்மறையில் (négation) un, une, des, du, de la → « de »: je ne veux pas de bananes. « mais » மாறுபாட்டைக் காட்டும்.'
      },
      {
        type: 'build', focus: 'article',
        ta: 'எனக்குக் கொஞ்சம் சர்க்கரை வேண்டும்.',
        given: ['je', 'vouloir', 'un peu', 'sucre'],
        words: ['je', 'veux', 'voulez', 'un peu', 'de', 'du', 'sucre'],
        answers: ['Je veux un peu de sucre.'],
        rule: '« un peu » (கொஞ்சம்) ஓர் அளவுச் சொல் → « de »: un peu de sucre. vouloir → je veux.'
      }
    ]
  },
  {
    id: 5,
    title: { fr: 'En ville', ta: 'நகரத்தில்: முன்னிடைச்சொற்கள்' },
    questions: [
      {
        type: 'choice', focus: 'preposition',
        text: 'Je vais ___ cinéma ce soir.', options: ['au', 'à la', 'à le'], answer: 'au', full: 'Je vais au cinéma ce soir.',
        why: { 'à la': 'cinéma ஆண்பால் (masculin).', 'à le': 'à + le எப்போதும் « au » ஆகும்; « à le » என்று எழுதக் கூடாது.' },
        rule: 'à + le = au, à + les = aux (contraction). à la, à l’ மாறாது.'
      },
      {
        type: 'choice', focus: 'preposition',
        text: 'Elle travaille ___ pharmacie.', options: ['à la', 'au', 'aux'], answer: 'à la', full: 'Elle travaille à la pharmacie.',
        why: { au: 'pharmacie பெண்பால்; au ஆண்பாலுக்கு.', aux: 'aux பன்மைக்கு.' },
        rule: 'pharmacie பெண்பால் → à la pharmacie. ஆண்பால் → au, பன்மை → aux.'
      },
      {
        type: 'choice', focus: 'preposition',
        text: 'Ma cousine habite ___ Inde.', options: ['en', 'au', 'à'], answer: 'en', full: 'Ma cousine habite en Inde.',
        why: { au: 'Inde பெண்பால் (l’Inde); au ஆண்பால் நாட்டுக்கு.', à: '« à » நகரங்களுக்கு: à Chennai.' },
        rule: 'பெண்பால் நாடு அல்லது உயிரெழுத்தில் தொடங்கும் நாடு → en (en Inde, en France). ஆண்பால் நாடு → au (au Canada). நகரம் → à (à Jaffna).'
      },
      {
        type: 'order', focus: 'preposition',
        ta: 'பேருந்து நிறுத்தம் வங்கிக்கு அருகில் உள்ளது.',
        words: ["l'arrêt", 'de', 'bus', 'est', 'près', 'de', 'la', 'banque'],
        answers: ["L'arrêt de bus est près de la banque."],
        rule: '« près de » = அருகில். de + la மாறாது: près de la banque (de + le = du: près du marché).'
      },
      {
        type: 'fix', focus: 'preposition',
        wrong: 'Je vais à le supermarché.',
        answers: ['Je vais au supermarché.'],
        rule: 'à + le → au (contraction). « à le » எப்போதும் தவறு.'
      },
      {
        type: 'build', focus: 'preposition',
        ta: 'நான் மெட்ரோவில் வேலைக்குச் செல்கிறேன்.',
        given: ['je', 'aller', 'travail', 'métro'],
        words: ['je', 'vais', 'va', 'au', 'à la', 'travail', 'en', 'à', 'métro'],
        answers: ['Je vais au travail en métro.', 'Je vais en métro au travail.'],
        rule: 'உள்ளே அமரும் வாகனத்துக்கு « en »: en métro, en bus, en voiture (ஆனால் à pied, à vélo). travail ஆண்பால் → au travail.'
      },
      {
        type: 'order', focus: 'question',
        ta: 'மருந்தகம் எங்கே இருக்கிறது?',
        words: ['où', 'est', 'la', 'pharmacie', '?'],
        answers: ['Où est la pharmacie ?'],
        rule: 'இடம் கேட்க « où » (எங்கே) + être: Où est… ? (ஒருமை), Où sont… ? (பன்மை).'
      },
      {
        type: 'choice', focus: 'preposition',
        ta: 'பூனை மேசையின் கீழ் இருக்கிறது.',
        text: 'Le chat est ___ la table.', options: ['sous', 'sur', 'chez'], answer: 'sous', full: 'Le chat est sous la table.',
        why: { sur: '« sur » = மேல்.', chez: '« chez » மனிதர்களுக்கு மட்டும்: chez Paul.' },
        rule: 'sous = கீழ், sur = மேல், dans = உள்ளே, devant = முன், derrière = பின் (prépositions de lieu).'
      },
      {
        type: 'combine', focus: 'connecteur',
        parts: ['Je vais chez le médecin', "J'ai mal à la tête"],
        words: ['je', 'vais', 'chez', 'le', 'médecin', 'parce que', 'donc', "j'ai", 'mal', 'à la', 'au', 'tête'],
        answers: ["Je vais chez le médecin parce que j'ai mal à la tête."],
        rule: '« parce que » (ஏனென்றால்) காரணத்தைக் காட்டும். மனிதரிடம் செல்ல « chez »: chez le médecin. தலைவலி: avoir mal à la tête.'
      },
      {
        type: 'build', focus: 'preposition',
        ta: 'நாளை நான் என் நண்பன் வீட்டுக்குச் செல்கிறேன்.',
        given: ['demain', 'je', 'aller', 'mon ami'],
        words: ['demain', 'je', 'vais', 'chez', 'à', 'mon', 'ami'],
        answers: ['Demain, je vais chez mon ami.', 'Je vais chez mon ami demain.'],
        rule: 'ஒருவரின் வீட்டுக்கு: « chez » + நபர் (chez mon ami). « à mon ami » இங்கே தவறு.'
      }
    ]
  },
  {
    id: 6,
    title: { fr: 'Ma journée', ta: 'என் அன்றாட நாள்' },
    questions: [
      {
        type: 'order', focus: 'pronom',
        ta: 'நான் காலை ஏழு மணிக்கு எழுகிறேன்.',
        words: ['je', 'me', 'lève', 'à', 'sept', 'heures'],
        answers: ['Je me lève à sept heures.'],
        rule: 'se lever (எழுதல்) தன்வினை (verbe pronominal): je me lève. நேரத்துக்கு « à »: à sept heures.'
      },
      {
        type: 'choice', focus: 'conjugaison',
        text: 'Nous ___ le petit-déjeuner ensemble.', options: ['prenons', 'prends', 'prennent'], answer: 'prenons', full: 'Nous prenons le petit-déjeuner ensemble.',
        why: { prends: '« prends » je / tu உடன்.', prennent: '« prennent » ils / elles உடன்.' },
        rule: 'prendre (எடுத்தல், சாப்பிடுதல்) வினையின் வடிவங்கள் (conjugaison): je prends, tu prends, il prend, nous prenons, vous prenez, ils prennent.'
      },
      {
        type: 'choice', focus: 'conjugaison',
        text: 'Tu ___ le travail à quelle heure ?', options: ['finis', 'finit', 'finissez'], answer: 'finis', full: 'Tu finis le travail à quelle heure ?',
        why: { finit: '« finit » il / elle உடன்.', finissez: '« finissez » vous உடன்.' },
        rule: 'finir (-ir வினை): je finis, tu finis, il finit, nous finissons, vous finissez, ils finissent.'
      },
      {
        type: 'order', focus: 'adverbe',
        ta: 'அவன் எப்போதும் பேருந்தில் வேலைக்குச் செல்கிறான்.',
        words: ['il', 'va', 'toujours', 'au', 'travail', 'en', 'bus'],
        answers: ['Il va toujours au travail en bus.', 'Il va toujours en bus au travail.'],
        rule: 'வினையடை (adverbe) toujours, souvent, jamais பொதுவாக வினைச்சொல்லுக்கு உடனே பின் வரும்: il va toujours…'
      },
      {
        type: 'fix', focus: 'conjugaison',
        wrong: 'Ils mange à midi.',
        answers: ['Ils mangent à midi.'],
        rule: 'ils / elles உடன் வினை முடிவு -ent: ils mangent. உச்சரிப்பு மாறாது, ஆனால் எழுத வேண்டும்.'
      },
      {
        type: 'build', focus: 'preposition',
        ta: 'மாலையில் நான் என் பிள்ளைகளுடன் விளையாடுகிறேன்.',
        given: ['le soir', 'je', 'jouer', 'mes enfants'],
        words: ['le soir', 'je', 'joue', 'jouer', 'avec', 'pour', 'mes', 'enfants'],
        answers: ['Le soir, je joue avec mes enfants.', 'Je joue avec mes enfants le soir.'],
        rule: '« avec » = உடன் (préposition). jouer → je joue. « le soir » = ஒவ்வொரு மாலையும்.'
      },
      {
        type: 'choice', focus: 'preposition',
        text: 'Je travaille du lundi ___ vendredi.', options: ['au', 'à', 'en'], answer: 'au', full: 'Je travaille du lundi au vendredi.',
        why: { à: 'இங்கே « le vendredi »: à + le = au.', en: 'நாட்களுக்கு « en » வராது.' },
        rule: 'du … au … = …இலிருந்து …வரை: du lundi au vendredi (de + le = du, à + le = au).'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: 'Je prends une douche, ___ je mange.', options: ['puis', 'mais', 'ou'], answer: 'puis', full: 'Je prends une douche, puis je mange.',
        why: { mais: '« mais » மாறுபாட்டுக்கு; இங்கே செயல்களின் வரிசை.', ou: '« ou » (அல்லது) தேர்வுக்கு; இரண்டையும் செய்கிறேன்.' },
        rule: '« puis » (பின்னர்) செயல்களின் வரிசையைக் காட்டும் (connecteur chronologique).'
      },
      {
        type: 'combine', focus: 'connecteur',
        parts: ['Je suis fatigué', 'Je me couche tôt'],
        words: ['je', 'suis', 'fatigué', 'donc', 'ou', 'je', 'me', 'couche', 'tôt'],
        answers: ['Je suis fatigué donc je me couche tôt.'],
        rule: '« donc » (எனவே) விளைவு. se coucher (படுக்கச் செல்லுதல்) → je me couche (தன்வினை).'
      },
      {
        type: 'order', focus: 'question',
        ta: 'நீங்கள் எத்தனை மணிக்கு வேலை தொடங்குகிறீர்கள்?',
        words: ['à', 'quelle', 'heure', 'est-ce que', 'vous', 'commencez', '?'],
        answers: ['À quelle heure est-ce que vous commencez ?'],
        rule: 'நேரம் கேட்க: À quelle heure + est-ce que + எழுவாய் + வினை ? (question).'
      }
    ]
  },
  {
    id: 7,
    title: { fr: 'Dire non', ta: 'எதிர்மறை வாக்கியங்கள்' },
    questions: [
      {
        type: 'order', focus: 'negation',
        ta: 'நான் இன்று வேலை செய்யவில்லை.',
        words: ['je', 'ne', 'travaille', 'pas', "aujourd'hui"],
        answers: ["Je ne travaille pas aujourd'hui.", "Aujourd'hui, je ne travaille pas."],
        rule: 'எதிர்மறை (négation): ne + வினை + pas. « ne » வினைக்கு முன், « pas » வினைக்குப் பின்.'
      },
      {
        type: 'choice', focus: 'negation',
        text: 'Il ___ aime pas le café.', options: ["n'", 'ne', 'pas'], answer: "n'", full: "Il n'aime pas le café.",
        why: { ne: 'aime உயிரெழுத்தில் தொடங்குகிறது → n’.', pas: '« pas » ஏற்கனவே வினைக்குப் பின் இருக்கிறது; வினைக்கு முன் ne / n’ தேவை.' },
        rule: 'உயிரெழுத்துக்கு முன் ne → n’ (élision): il n’aime pas.'
      },
      {
        type: 'fix', focus: 'negation',
        wrong: 'Je ne suis malade pas.',
        answers: ['Je ne suis pas malade.'],
        rule: '« pas » நேரடியாக வினைச்சொல்லுக்குப் பின் வரும்: je ne suis pas malade.'
      },
      {
        type: 'choice', focus: 'article',
        text: "Je n'ai pas ___ voiture.", options: ['de', 'une', 'la'], answer: 'de', full: "Je n'ai pas de voiture.",
        why: { une: 'எதிர்மறையில் une → de.', la: 'கார் இல்லை என்பது பொதுவான பொருள்; la அல்ல.' },
        rule: 'எதிர்மறையில் un, une, des → de (d’): je n’ai pas de voiture.'
      },
      {
        type: 'build', focus: 'negation',
        ta: 'அவள் இறைச்சி சாப்பிடுவதில்லை.',
        given: ['elle', 'manger', 'viande'],
        words: ['elle', 'ne', 'mange', 'mangent', 'pas', 'de', 'du', 'viande'],
        answers: ['Elle ne mange pas de viande.'],
        rule: 'எதிர்மறையில் du / de la / des → de: elle ne mange pas de viande. elle → mange (-e).'
      },
      {
        type: 'order', focus: 'negation',
        ta: 'நான் ஒருபோதும் புகைப்பதில்லை.',
        words: ['je', 'ne', 'fume', 'jamais'],
        answers: ['Je ne fume jamais.'],
        rule: '« ne … jamais » = ஒருபோதும் இல்லை. pas-க்குப் பதிலாக jamais.'
      },
      {
        type: 'choice', focus: 'negation',
        text: 'Il ne travaille ___ ici : il est à la retraite.', options: ['plus', 'pas', 'jamais'], answer: 'plus', full: 'Il ne travaille plus ici : il est à la retraite.',
        why: { pas: '« pas » = இல்லை; இங்கே « இனி இல்லை » (முன்பு வேலை செய்தார்).', jamais: '« jamais » = ஒருபோதும் இல்லை; ஆனால் முன்பு வேலை செய்தார்.' },
        rule: '« ne … plus » = இனிமேல் இல்லை (முன்பு இருந்தது, இப்போது இல்லை).'
      },
      {
        type: 'combine', focus: 'connecteur',
        parts: ["J'ai de la fièvre", 'Je ne vais pas au travail'],
        words: ["j'ai", 'de la', 'du', 'fièvre', 'donc', 'mais', 'je', 'ne', 'vais', 'pas', 'au', 'travail'],
        answers: ["J'ai de la fièvre donc je ne vais pas au travail."],
        rule: 'காய்ச்சல் = காரணம்; வேலைக்குப் போகவில்லை = விளைவு → « donc ». fièvre பெண்பால் → de la fièvre.'
      },
      {
        type: 'fix', focus: 'article',
        wrong: "Je n'ai pas des enfants.",
        answers: ["Je n'ai pas d'enfants."],
        rule: 'எதிர்மறையில் des → de; உயிரெழுத்துக்கு முன் d’: je n’ai pas d’enfants.'
      },
      {
        type: 'order', focus: 'negation',
        ta: 'அவர்கள் ஞாயிற்றுக்கிழமை வேலை செய்வதில்லை.',
        words: ['ils', 'ne', 'travaillent', 'pas', 'le', 'dimanche'],
        answers: ['Ils ne travaillent pas le dimanche.', 'Le dimanche, ils ne travaillent pas.'],
        rule: 'ne … pas வினையைச் சுற்றி வரும் (négation); ils → travaillent (-ent).'
      }
    ]
  },
  {
    id: 8,
    title: { fr: 'Poser des questions', ta: 'கேள்வி கேட்டல்' },
    questions: [
      {
        type: 'order', focus: 'question',
        ta: 'நீங்கள் எங்கே வசிக்கிறீர்கள்?',
        words: ['où', 'est-ce que', 'vous', 'habitez', '?'],
        answers: ['Où est-ce que vous habitez ?'],
        rule: 'கேள்விச் சொல் + est-ce que + எழுவாய் + வினை: Où est-ce que vous habitez ?'
      },
      {
        type: 'choice', focus: 'question',
        text: '___ vous appelez-vous ?', options: ['Comment', 'Où', 'Quand'], answer: 'Comment', full: 'Comment vous appelez-vous ?',
        why: { Où: '« où » = எங்கே.', Quand: '« quand » = எப்போது.' },
        rule: '« comment » = எப்படி; பெயர் கேட்க: Comment vous appelez-vous ? (உங்கள் பெயர் என்ன?).'
      },
      {
        type: 'choice', focus: 'question',
        text: '___ coûte le billet de train ?', options: ['Combien', 'Pourquoi', 'Qui'], answer: 'Combien', full: 'Combien coûte le billet de train ?',
        why: { Pourquoi: '« pourquoi » = ஏன்.', Qui: '« qui » = யார்.' },
        rule: '« combien » = எவ்வளவு (விலை, எண்ணிக்கை).'
      },
      {
        type: 'build', focus: 'question',
        ta: 'உங்களிடம் வதிவிட அனுமதி அட்டை (titre de séjour) இருக்கிறதா?',
        given: ['est-ce que', 'vous', 'avoir', 'titre de séjour'],
        words: ['est-ce que', 'vous', 'avez', 'avoir', 'un', 'une', 'titre de séjour', '?'],
        answers: ['Est-ce que vous avez un titre de séjour ?'],
        rule: 'ஆம் / இல்லைக் கேள்வி: Est-ce que + வாக்கியம் ? avoir → vous avez. titre ஆண்பால் → un titre de séjour.'
      },
      {
        type: 'fix', focus: 'conjugaison',
        wrong: 'Où est les toilettes ?',
        answers: ['Où sont les toilettes ?'],
        rule: 'les toilettes பன்மை → sont: Où sont les toilettes ? (ஒருமை: Où est la gare ?).'
      },
      {
        type: 'order', focus: 'question',
        ta: 'ரயில் எப்போது புறப்படுகிறது?',
        words: ['quand', 'est-ce que', 'le', 'train', 'part', '?'],
        answers: ['Quand est-ce que le train part ?'],
        rule: '« quand » = எப்போது. partir → il part. Quand + est-ce que + எழுவாய் + வினை ?'
      },
      {
        type: 'choice', focus: 'question',
        text: '___ tu as des frères ?', options: ['Est-ce que', "Qu'est-ce que", 'Où'], answer: 'Est-ce que', full: 'Est-ce que tu as des frères ?',
        why: { "Qu'est-ce que": '« qu’est-ce que » = என்ன (ஒரு பொருளைக் கேட்க): Qu’est-ce que tu manges ?', Où: '« où » = எங்கே.' },
        rule: 'ஆம் / இல்லை என்று பதில் வரும் கேள்விக்கு « est-ce que ».'
      },
      {
        type: 'choice', focus: 'question',
        text: '___ est ton professeur ?', options: ['Qui', 'Que', 'Quoi'], answer: 'Qui', full: 'Qui est ton professeur ?',
        why: { Que: '« que » ஒரு பொருளைக் கேட்க, வினைக்கு முன்: Que fais-tu ?', Quoi: '« quoi » வாக்கியத் தொடக்கத்தில் இப்படி வராது (Tu fais quoi ?).' },
        rule: 'ஒரு நபரைப் பற்றிக் கேட்க « qui » (யார்).'
      },
      {
        type: 'combine', focus: 'connecteur',
        parts: ['Tu viens ce soir ?', 'Tu viens demain ?'],
        words: ['est-ce que', 'tu', 'viens', 'ce soir', 'ou', 'et', 'demain', '?'],
        answers: ['Est-ce que tu viens ce soir ou demain ?'],
        rule: '« ou » (அல்லது) இரண்டு தேர்வுகளை இணைக்கும் (connecteur).'
      },
      {
        type: 'order', focus: 'question',
        ta: 'நீ என்ன குடிக்கிறாய்?',
        words: ["qu'est-ce que", 'tu', 'bois', '?'],
        answers: ["Qu'est-ce que tu bois ?"],
        rule: '« qu’est-ce que » = என்ன. boire → tu bois.'
      }
    ]
  },
  {
    id: 9,
    title: { fr: 'Décrire', ta: 'விவரித்தல்: பெயரடைகள்' },
    questions: [
      {
        type: 'choice', focus: 'accord',
        text: 'Ma maison est ___.', options: ['petite', 'petit', 'petits'], answer: 'petite', full: 'Ma maison est petite.',
        why: { petit: 'maison பெண்பால் → -e தேவை.', petits: 'ஒரு வீடு மட்டும்; பன்மை அல்ல.' },
        rule: 'பெயரடை (adjectif) பெயர்ச்சொல்லின் பால், எண்ணுடன் இசையும் (accord): maison பெண்பால் → petite (+e).'
      },
      {
        type: 'order', focus: 'ordre',
        ta: 'அவனிடம் ஒரு பெரிய வீடு இருக்கிறது.',
        words: ['il', 'a', 'une', 'grande', 'maison'],
        answers: ['Il a une grande maison.'],
        rule: 'பெரும்பாலான பெயரடைகள் பெயர்ச்சொல்லுக்குப் பின் வரும். ஆனால் grand, petit, beau, bon, jeune, vieux, nouveau முன் வரும்: une grande maison.'
      },
      {
        type: 'order', focus: 'ordre',
        ta: 'நான் ஒரு சிவப்பு உடை வாங்குகிறேன்.',
        words: ["j'achète", 'une', 'robe', 'rouge'],
        answers: ["J'achète une robe rouge."],
        rule: 'நிறங்கள் பெயர்ச்சொல்லுக்குப் பின் வரும் (ordre): une robe rouge.'
      },
      {
        type: 'fix', focus: 'accord',
        wrong: 'Mes sœurs sont grand.',
        answers: ['Mes sœurs sont grandes.'],
        rule: 'பெண்பால் பன்மை → -es (accord): mes sœurs sont grandes.'
      },
      {
        type: 'choice', focus: 'accord',
        text: 'Ce sont des livres ___.', options: ['intéressants', 'intéressant', 'intéressantes'], answer: 'intéressants', full: 'Ce sont des livres intéressants.',
        why: { intéressant: 'livres பன்மை → -s.', intéressantes: '-es பெண்பால் பன்மைக்கு; livre ஆண்பால்.' },
        rule: 'livres ஆண்பால் பன்மை → பெயரடையும் -s: intéressants.'
      },
      {
        type: 'build', focus: 'accord',
        ta: 'என் மகன் உயரமானவன், அன்பானவன்.',
        given: ['mon fils', 'être', 'grand', 'gentil'],
        words: ['mon', 'fils', 'est', 'sont', 'grand', 'grande', 'et', 'gentil', 'gentille'],
        answers: ['Mon fils est grand et gentil.'],
        rule: 'fils ஆண்பால் ஒருமை → grand, gentil (மாற்றம் இல்லை). பெண்பாலில்: grande, gentille.'
      },
      {
        type: 'choice', focus: 'accord',
        text: "C'est un ___ ami.", options: ['bon', 'bonne', 'bien'], answer: 'bon', full: "C'est un bon ami.",
        why: { bonne: 'ami ஆண்பால் → bon.', bien: '« bien » வினையடை (adverbe); பெயர்ச்சொல்லுக்கு முன் வராது.' },
        rule: 'bon (நல்ல): ஆண்பால் bon, பெண்பால் bonne; பெயர்ச்சொல்லுக்கு முன் வரும்: un bon ami.'
      },
      {
        type: 'build', focus: 'accord',
        ta: 'அவள் ஒரு புதிய வேலை தேடுகிறாள்.',
        given: ['elle', 'chercher', 'nouveau', 'travail'],
        words: ['elle', 'cherche', 'un', 'une', 'nouveau', 'nouvelle', 'travail'],
        answers: ['Elle cherche un nouveau travail.'],
        rule: 'travail ஆண்பால் → un nouveau travail (nouveau பெயருக்கு முன்). பெண்பால்: une nouvelle maison.'
      },
      {
        type: 'combine', focus: 'connecteur',
        parts: ["L'appartement est petit", 'Il est très lumineux'],
        words: ["l'appartement", 'est', 'petit', 'petite', 'mais', 'ou', 'il', 'est', 'très', 'lumineux'],
        answers: ["L'appartement est petit mais il est très lumineux."],
        rule: 'எதிர்மாறான இரண்டு தகவல்கள்: « mais ». appartement ஆண்பால் → petit, il.'
      },
      {
        type: 'fix', focus: 'accord',
        wrong: 'Elle a les yeux noir.',
        answers: ['Elle a les yeux noirs.'],
        rule: 'yeux பன்மை → noirs (+s, accord). உடல் உறுப்புக்கு « les »: elle a les yeux noirs.'
      }
    ]
  },
  {
    id: 10,
    title: { fr: 'Relier des idées', ta: 'கருத்துகளை இணைத்தல்' },
    questions: [
      {
        type: 'connector', focus: 'connecteur',
        text: "J'apprends le français ___ je travaille en France.", options: ['parce que', 'mais', 'ou'], answer: 'parce que', full: "J'apprends le français parce que je travaille en France.",
        why: { mais: '« mais » மாறுபாட்டுக்கு; இங்கே காரணம் சொல்கிறோம்.', ou: '« ou » (அல்லது) தேர்வுக்கு.' },
        rule: '« parce que » = ஏனென்றால் (காரணம், cause).'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: 'Il pleut, ___ je prends mon parapluie.', options: ['donc', 'parce que', 'ou'], answer: 'donc', full: 'Il pleut, donc je prends mon parapluie.',
        why: { 'parce que': '« parce que » காரணத்துக்கு முன் வரும்; இங்கே குடை எடுப்பது விளைவு.', ou: '« ou » (அல்லது) தேர்வுக்கு.' },
        rule: '« donc » = எனவே (விளைவு, conséquence): மழை → குடை.'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: 'Tu veux du thé ___ du café ?', options: ['ou', 'mais', 'donc'], answer: 'ou', full: 'Tu veux du thé ou du café ?',
        why: { mais: '« mais » மாறுபாட்டுக்கு; இங்கே தேர்வு கேட்கிறோம்.', donc: '« donc » விளைவுக்கு.' },
        rule: '« ou » = அல்லது (தேர்வு, choix).'
      },
      {
        type: 'combine', focus: 'connecteur',
        parts: ['Elle est malade', 'Elle reste à la maison'],
        words: ['elle', 'est', 'malade', 'donc', 'parce que', 'elle', 'reste', 'à la', 'au', 'maison'],
        answers: ['Elle est malade donc elle reste à la maison.'],
        rule: 'காரணம் → விளைவு: « donc ». (மறுவரிசையில்: Elle reste à la maison parce qu’elle est malade.)'
      },
      {
        type: 'combine', focus: 'connecteur',
        parts: ['Je vais au marché', "J'achète des légumes"],
        words: ['je', 'vais', 'au', 'marché', 'et', 'puis', "j'achète", 'des', 'du', 'légumes'],
        answers: ["Je vais au marché et j'achète des légumes.", "Je vais au marché puis j'achète des légumes."],
        rule: '« et » இரண்டு செயல்களைச் சேர்க்கும்; « puis » (பின்னர்) வரிசையைக் காட்டும். légumes பன்மை → des.'
      },
      {
        type: 'order', focus: 'connecteur',
        ta: 'நான் களைப்பாக இருக்கிறேன், ஆனால் வேலை செய்கிறேன்.',
        words: ['je', 'suis', 'fatigué', 'mais', 'je', 'travaille'],
        answers: ['Je suis fatigué mais je travaille.', 'Je travaille mais je suis fatigué.'],
        rule: '« mais » இரண்டு முழு வாக்கியங்களை இணைக்கும்: ஒவ்வொன்றிலும் எழுவாய் + வினை.'
      },
      {
        type: 'fix', focus: 'connecteur',
        wrong: 'Je reste ici parce que il pleut.',
        answers: ["Je reste ici parce qu'il pleut."],
        rule: 'parce que-க்குப் பின் il / elle / on வந்தால் « parce qu’ » ஆகும் (élision): parce qu’il pleut.'
      },
      {
        type: 'build', focus: 'conjugaison',
        ta: 'எனக்குப் பசிக்கிறது, எனவே நான் ஒரு சாண்ட்விச் சாப்பிடுகிறேன்.',
        given: ["j'ai faim", 'donc', 'manger', 'sandwich'],
        words: ["j'ai", 'faim', 'donc', 'je', 'mange', 'manges', 'un', 'une', 'sandwich'],
        answers: ["J'ai faim donc je mange un sandwich.", "J'ai faim, donc je mange un sandwich."],
        rule: 'பசி: avoir faim (j’ai faim; « je suis faim » தவறு). manger → je mange. sandwich ஆண்பால் → un.'
      },
      {
        type: 'connector', focus: 'connecteur',
        text: "Je n'aime pas le sport, ___ je marche tous les jours.", options: ['mais', 'donc', 'parce que'], answer: 'mais', full: "Je n'aime pas le sport, mais je marche tous les jours.",
        why: { donc: '« donc » விளைவுக்கு; விளையாட்டு பிடிக்காததால் நடக்கிறேன் என்பதல்ல.', 'parce que': '« parce que » காரணத்துக்கு.' },
        rule: '« mais » எதிர்பாராத, மாறுபட்ட தகவல்: விளையாட்டு பிடிக்காது, ஆனாலும் நடக்கிறேன்.'
      },
      {
        type: 'combine', focus: 'connecteur',
        parts: ['Je téléphone à ma mère', 'Elle est seule'],
        words: ['je', 'téléphone', 'à', 'ma', 'mère', "parce qu'", 'parce que', 'elle', 'est', 'seule', 'seul'],
        answers: ["Je téléphone à ma mère parce qu'elle est seule."],
        rule: 'காரணம்: parce qu’elle (élision). mère பெண்பால் → seule (accord).'
      }
    ]
  },
  {
    id: 11,
    final: true,
    title: { fr: 'Test final A1 : écrire ses phrases', ta: 'A1 இறுதித் தேர்வு: உங்கள் சொந்த வாக்கியங்கள்' },
    questions: [
      {
        type: 'free', focus: 'ordre',
        ta: 'ஒரே வாக்கியத்தில் உங்களை அறிமுகப்படுத்துங்கள்: பெயர், நாடு, வசிக்கும் நகரம்.',
        task: 'Présentez-vous en une phrase : votre nom, votre pays d’origine et votre ville.',
        answers: ["Je m'appelle Kavi, je viens du Sri Lanka et j'habite à Paris.", "Je suis Kavi, je viens d'Inde et j'habite à Lyon."],
        rule: 'பெயர்: « Je m’appelle… ». நாடு: venir de + நாடு (du Sri Lanka, d’Inde, de France). நகரம்: habiter à + நகரம் (à Paris). மூன்று பகுதிகளையும் காற்புள்ளி, « et » கொண்டு இணையுங்கள்.',
        example: "Je m'appelle Nila, je viens du Canada et j'habite à Lille."
      },
      {
        type: 'develop', focus: 'preposition',
        ta: 'இந்த வாக்கியத்தை விரிவாக்குங்கள்: எப்போது (காலையில்), எங்கே (சமையலறையில்) என்பதைச் சேருங்கள்.',
        task: 'Développez la phrase en ajoutant quand (le matin) et où (dans la cuisine).',
        base: 'Je mange une pomme.',
        answers: ['Le matin, je mange une pomme dans la cuisine.', 'Je mange une pomme dans la cuisine le matin.', 'Je mange une pomme le matin dans la cuisine.'],
        rule: 'நேரக் குறிப்பு (le matin) வாக்கியத் தொடக்கத்திலோ இறுதியிலோ வரலாம். இடம்: dans + la cuisine (உள்ளே). எழுவாய் + வினை + செயப்படுபொருள் வரிசை மாறாது.'
      },
      {
        type: 'fix', focus: 'accord',
        task: 'Corrigez la phrase.',
        wrong: 'Elle a vingt ans et elle est étudiant.',
        answers: ['Elle a vingt ans et elle est étudiante.'],
        rule: 'elle (பெண்பால்) → தொழில், நிலையும் பெண்பால் (accord): étudiant → étudiante (+e).'
      },
      {
        type: 'transform', focus: 'connecteur',
        ta: 'இந்த இரண்டு வாக்கியங்களையும் ஒரே வாக்கியமாக எழுதுங்கள் (காரணம் அல்லது விளைவு).',
        task: 'Reliez les deux phrases en une seule phrase (cause ou conséquence).',
        parts: ['Il pleut.', 'Je reste à la maison.'],
        answers: ["Je reste à la maison parce qu'il pleut.", 'Il pleut, donc je reste à la maison.', 'Il pleut donc je reste à la maison.'],
        rule: 'காரணம்: « parce que » (ஏனென்றால்) — parce qu’il (élision). விளைவு: « donc » (எனவே). இரண்டும் சரி.'
      },
      {
        type: 'reformulate', focus: 'question',
        ta: 'இந்த வாக்கியத்தைக் கேள்வியாக மாற்றுங்கள்.',
        task: 'Transformez la phrase en question.',
        base: 'Tu as une voiture.',
        // « Tu as une voiture ? » (intonation) est aussi juste : sans le « ? », elle ne se distingue pas de la phrase
        // de départ, elle est donc laissée à l'analyse du professeur IA.
        answers: ['Est-ce que tu as une voiture ?', 'As-tu une voiture ?'],
        rule: 'கேள்வி கேட்க மூன்று வழிகள் (question): « Est-ce que » + வாக்கியம், குரலை உயர்த்தி « Tu as… ? », அல்லது வினை–எழுவாய் இடமாற்றம் « As-tu… ? ».'
      },
      {
        type: 'free', focus: 'preposition',
        ta: 'இந்தச் சொற்களைப் பயன்படுத்தி ஒரு வாக்கியம் எழுதுங்கள்.',
        task: 'Écrivez une phrase avec ces mots.',
        given: ['samedi', 'marché', 'acheter', 'fruits'],
        answers: ["Samedi, j'achète des fruits au marché.", "Le samedi, j'achète des fruits au marché.", 'Samedi, je vais au marché pour acheter des fruits.'],
        rule: 'acheter → j’achète (நிகழ்காலம்). fruits பன்மை → des fruits. marché ஆண்பால் → au marché (à + le).'
      },
      {
        type: 'reformulate', focus: 'negation',
        ta: 'இந்த வாக்கியத்தை எதிர்மறையாக மாற்றுங்கள்.',
        task: 'Mettez la phrase à la forme négative.',
        base: 'Mon frère travaille le dimanche.',
        answers: ['Mon frère ne travaille pas le dimanche.'],
        rule: 'எதிர்மறை (négation): ne + வினை + pas — வினைச்சொல்லைச் சுற்றி வரும்.'
      },
      {
        type: 'develop', focus: 'accord',
        ta: 'விரிவாக்குங்கள்: வீடு பெரியது (grand) என்றும், அது யாழ்ப்பாணத்தில் இருக்கிறது என்றும் சேருங்கள்.',
        task: 'Développez : ajoutez l’adjectif grand et le lieu (Jaffna).',
        base: "J'ai une maison.",
        answers: ["J'ai une grande maison à Jaffna.", "À Jaffna, j'ai une grande maison."],
        rule: 'grand பெயர்ச்சொல்லுக்கு முன் வரும்; maison பெண்பால் → grande (accord). நகரம்: à Jaffna.'
      },
      {
        type: 'fix', focus: 'preposition',
        task: 'Corrigez la phrase.',
        wrong: 'Nous habitons en Canada.',
        answers: ['Nous habitons au Canada.'],
        rule: 'Canada ஆண்பால் நாடு → « au » (à + le). பெண்பால் நாட்டுக்கு மட்டும் « en » (en France, en Inde).'
      },
      {
        type: 'free', focus: 'article',
        ta: 'பேக்கரியில் மரியாதையாக இரண்டு பகெட் ரொட்டிகள் கேளுங்கள்.',
        task: 'À la boulangerie, demandez poliment deux baguettes.',
        answers: ["Je voudrais deux baguettes, s'il vous plaît.", "Bonjour, deux baguettes, s'il vous plaît.", "Bonjour, je voudrais deux baguettes, s'il vous plaît."],
        rule: 'மரியாதையாகக் கேட்க: « Je voudrais… » + « s’il vous plaît ». deux + பன்மை: deux baguettes (-s).'
      },
      {
        type: 'transform', focus: 'connecteur',
        ta: 'இரண்டு வாக்கியங்களையும் ஒன்றாக்குங்கள்.',
        task: 'Reliez les deux phrases en une seule.',
        parts: ["J'ai un frère.", "Il s'appelle Ravi."],
        answers: ["J'ai un frère qui s'appelle Ravi.", "J'ai un frère et il s'appelle Ravi.", "J'ai un frère, il s'appelle Ravi."],
        rule: '« et » இரண்டு தகவல்களை இணைக்கும். « qui » (தொடர்புப் பதிலிடுபெயர், pronom relatif) frère என்பதைக் குறிக்கும்: un frère qui s’appelle Ravi.'
      },
      {
        type: 'free', focus: 'question',
        ta: 'தெருவில் ஒருவரிடம் பேருந்து நிறுத்தம் எங்கே என்று மரியாதையாகக் கேளுங்கள்.',
        task: 'Dans la rue, demandez poliment où est l’arrêt de bus.',
        answers: ["Excusez-moi, où est l'arrêt de bus, s'il vous plaît ?", "Où est l'arrêt de bus, s'il vous plaît ?", "Pardon, où est l'arrêt de bus ?"],
        rule: 'இடம் கேட்க: « Où est… ? ». மரியாதை: « Excusez-moi » (தொடக்கத்தில்), « s’il vous plaît ». arrêt ஆண்பால், உயிரெழுத்து → l’arrêt.'
      },
      {
        type: 'fix', focus: 'conjugaison',
        task: 'Corrigez la phrase.',
        wrong: 'Ma sœur et moi, nous parlez français.',
        answers: ['Ma sœur et moi, nous parlons français.'],
        rule: 'nous உடன் வினை முடிவு -ons (conjugaison): nous parlons. -ez என்பது vous உடன் மட்டும்.'
      },
      {
        type: 'develop', focus: 'preposition',
        ta: 'விரிவாக்குங்கள்: எங்கே (ஒரு உணவகத்தில்), எப்போது (திங்கள் முதல் வெள்ளி வரை).',
        task: 'Développez : où (dans un restaurant) et quand (du lundi au vendredi).',
        base: 'Il travaille.',
        answers: ['Il travaille dans un restaurant du lundi au vendredi.', 'Du lundi au vendredi, il travaille dans un restaurant.'],
        rule: 'இடம்: dans un restaurant. காலம்: du … au … (…இலிருந்து …வரை; de + le = du, à + le = au).'
      },
      {
        type: 'free', focus: 'article',
        ta: 'உங்கள் குடும்பத்தைப் பற்றி ஒரு வாக்கியம்: எத்தனை சகோதரர்கள், சகோதரிகள்?',
        task: 'Écrivez une phrase sur vos frères et sœurs.',
        answers: ["J'ai deux frères et une sœur.", "J'ai un frère et deux sœurs.", "Je n'ai pas de frère, mais j'ai une sœur."],
        rule: 'avoir: j’ai. ஒருமை: un frère (ஆண்பால்), une sœur (பெண்பால்); பன்மை: deux frères (-s). எதிர்மறையில்: pas de frère.'
      }
    ]
  }
];

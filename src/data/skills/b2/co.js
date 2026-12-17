// Unités de compréhension de l'oral B2. BROUILLON : à faire relire par un enseignant de FLE tamoulophone.
// Documents originaux rédigés pour l'application (pas de sujets officiels). Format : voir ../../skill-catalog.js.
export default [
  {
    id: 1,
    title: { fr: 'Reportage : la semaine de quatre jours', ta: 'செய்தி அறிக்கை: நான்கு நாள் வேலை வாரம்' },
    intro: 'ஒரு வானொலிச் செய்தி அறிக்கையைக் கேட்டு, ஒரு சோதனை முயற்சியின் முடிவுகளையும் வல்லுநரின் நுணுக்கமான கருத்தையும் புரிந்துகொள்ளுங்கள்.',
    situation: 'ஒரு நிறுவனம் ஓராண்டாக நான்கு நாள் வேலை வாரத்தைச் சோதித்துப் பார்த்தது. வானொலி அறிக்கையில் ஓர் ஊழியரும் ஒரு பொருளாதார வல்லுநரும் பேசுகிறார்கள். முடிவுகள் என்ன, நன்மைகள், வரம்புகள், வல்லுநரின் முடிவு என்ன என்று கவனியுங்கள்.',
    lines: [
      { who: 'La journaliste', fr: 'Il y a un an, cette entreprise de logiciels de Nantes est passée à la semaine de quatre jours, sans baisse de salaire.', ta: 'ஓராண்டுக்கு முன், நாந்த் நகரின் இந்த மென்பொருள் நிறுவனம், சம்பளக் குறைப்பின்றி நான்கு நாள் வேலை வாரத்துக்கு மாறியது.' },
      { who: 'La journaliste', fr: 'Résultat : les arrêts maladie ont diminué de près d’un tiers, et la production n’a pas baissé.', ta: 'முடிவு: மருத்துவ விடுப்புகள் கிட்டத்தட்ட மூன்றில் ஒரு பங்கு குறைந்தன, உற்பத்தி குறையவில்லை.' },
      { who: 'Inès, développeuse', fr: 'Le vendredi, je m’occupe de mes enfants. Du coup, je suis beaucoup plus motivée le reste de la semaine.', ta: 'வெள்ளிக்கிழமை என் பிள்ளைகளைக் கவனித்துக்கொள்கிறேன். அதனால், வாரத்தின் மற்ற நாட்களில் மிகவும் உற்சாகமாக இருக்கிறேன்.' },
      { who: 'La journaliste', fr: 'Mais tout n’est pas rose. Les journées sont plus longues, et certains salariés disent ressentir davantage de pression.', ta: 'ஆனால் எல்லாம் இனிமையானதல்ல. வேலை நாட்கள் நீளமாக உள்ளன, சில ஊழியர்கள் அதிக அழுத்தத்தை உணர்வதாகச் சொல்கிறார்கள்.' },
      { who: 'Marc Delorme, économiste', fr: 'Ce modèle fonctionne bien dans les bureaux, mais il est beaucoup plus difficile à appliquer dans les hôpitaux ou les commerces, qui doivent rester ouverts.', ta: 'இந்த முறை அலுவலகங்களில் நன்றாக வேலை செய்கிறது, ஆனால் திறந்தே இருக்க வேண்டிய மருத்துவமனைகளிலும் கடைகளிலும் நடைமுறைப்படுத்துவது மிகக் கடினம்.' },
      { who: 'Marc Delorme, économiste', fr: 'Il ne faut donc pas y voir une solution miracle, plutôt une piste à adapter secteur par secteur.', ta: 'எனவே இதை ஓர் அதிசயத் தீர்வாகப் பார்க்கக்கூடாது; துறைக்குத் துறை தகவமைக்க வேண்டிய ஒரு வழியாகவே பார்க்க வேண்டும்.' }
    ],
    questions: [
      { fr: 'Qu’est-ce qui a changé pour les salariés de l’entreprise ?', ta: 'நிறுவன ஊழியர்களுக்கு என்ன மாறியது?', options: ['Ils travaillent quatre jours avec le même salaire', 'Ils travaillent quatre jours avec un salaire réduit', 'Ils travaillent à domicile'], answer: 0, explanation: '"sans baisse de salaire" = சம்பளம் குறையாமல் நான்கு நாள் வேலை.' },
      { fr: 'Quel effet positif mesurable est cité ?', ta: 'அளவிடக்கூடிய எந்த நேர்மறை விளைவு குறிப்பிடப்படுகிறது?', options: ['Les ventes ont doublé', 'Les arrêts maladie ont diminué d’environ un tiers', 'Les salaires ont augmenté'], answer: 1, explanation: '"les arrêts maladie ont diminué de près d’un tiers" = மருத்துவ விடுப்புகள் சுமார் மூன்றில் ஒரு பங்கு குறைந்தன.' },
      { fr: 'Quel inconvénient la journaliste mentionne-t-elle ?', ta: 'செய்தியாளர் குறிப்பிடும் தீமை என்ன?', options: ['Des journées plus longues et plus de pression', 'Une baisse de la production', 'Des départs de salariés'], answer: 0, explanation: '"Les journées sont plus longues … davantage de pression" = நீண்ட நாட்கள், அதிக அழுத்தம்.' },
      { fr: 'Selon l’économiste, où ce modèle est-il difficile à appliquer ?', ta: 'பொருளாதார வல்லுநரின் கருத்தில், இந்த முறையை எங்கே நடைமுறைப்படுத்துவது கடினம்?', options: ['Dans les bureaux', 'Dans les hôpitaux et les commerces', 'Dans les petites entreprises'], answer: 1, explanation: 'திறந்தே இருக்க வேண்டிய மருத்துவமனைகளிலும் கடைகளிலும்.' },
      { fr: 'Quelle est la conclusion de l’économiste ?', ta: 'பொருளாதார வல்லுநரின் முடிவு என்ன?', options: ['C’est une solution miracle', 'Il faut l’interdire', 'C’est une piste à adapter selon les secteurs'], answer: 2, explanation: '"plutôt une piste à adapter secteur par secteur" = துறைக்கு ஏற்பத் தகவமைக்க வேண்டிய வழி; நுணுக்கமான நிலைப்பாடு.' }
    ]
  },
  {
    id: 2,
    title: { fr: 'Conférence : le sommeil des adolescents', ta: 'உரை: பதின்ம வயதினரின் தூக்கம்' },
    intro: 'ஓர் அறிவியல் உரையின் பகுதியைக் கேட்டு, முக்கியக் கருத்து, அறிவியல் விளக்கம், பரிந்துரைகள் ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'ஒரு தூக்க ஆராய்ச்சியாளர் பெற்றோருக்கான ஒரு பொது உரையில் பதின்ம வயதினரின் தூக்கம் பற்றிப் பேசுகிறார். அவர் என்ன பிரச்சினையை விவரிக்கிறார், அதற்கு என்ன அறிவியல் காரணம், என்ன பரிந்துரைகள் தருகிறார் என்று கவனியுங்கள். இது பொதுத் தகவல், மருத்துவ ஆலோசனை அல்ல.',
    lines: [
      { who: 'La chercheuse', fr: 'Beaucoup de parents pensent que leurs adolescents se couchent tard par simple paresse. En réalité, c’est en grande partie biologique.', ta: 'பல பெற்றோர் தங்கள் பதின்ம வயதுப் பிள்ளைகள் சோம்பலால் தாமதமாகத் தூங்குவதாக நினைக்கிறார்கள். உண்மையில், அது பெரும்பாலும் உயிரியல் காரணம்.' },
      { who: 'La chercheuse', fr: 'À la puberté, l’horloge interne se décale : l’hormone du sommeil est produite environ deux heures plus tard que chez l’enfant.', ta: 'பருவமடையும் வயதில் உடலின் உள் கடிகாரம் தள்ளிப்போகிறது: தூக்க ஹார்மோன் குழந்தையை விட சுமார் இரண்டு மணி நேரம் தாமதமாகச் சுரக்கிறது.' },
      { who: 'La chercheuse', fr: 'Or, les cours commencent tôt. Résultat : la plupart des lycéens dorment sept heures au lieu des neuf heures recommandées.', ta: 'ஆனால் வகுப்புகள் சீக்கிரம் தொடங்குகின்றன. விளைவு: பெரும்பாலான உயர்நிலை மாணவர்கள் பரிந்துரைக்கப்படும் ஒன்பது மணி நேரத்துக்குப் பதில் ஏழு மணி நேரம் தூங்குகிறார்கள்.' },
      { who: 'La chercheuse', fr: 'Les écrans aggravent le phénomène, car leur lumière retarde encore l’endormissement.', ta: 'திரைகள் இந்த நிகழ்வை மோசமாக்குகின்றன, ஏனெனில் அவற்றின் ஒளி தூக்கத்தை இன்னும் தாமதப்படுத்துகிறது.' },
      { who: 'La chercheuse', fr: 'Mes conseils : éteindre les écrans une heure avant de dormir, garder des horaires réguliers, même le week-end, et éviter les grasses matinées de plus de deux heures.', ta: 'என் அறிவுரைகள்: தூங்குவதற்கு ஒரு மணி நேரம் முன் திரைகளை அணையுங்கள், வார இறுதியிலும் ஒழுங்கான நேரத்தைப் பின்பற்றுங்கள், இரண்டு மணி நேரத்துக்கு மேல் தாமதமாக எழுவதைத் தவிருங்கள்.' },
      { who: 'La chercheuse', fr: 'Certains pays ont d’ailleurs choisi de retarder le début des cours, avec des effets positifs sur les résultats scolaires.', ta: 'மேலும், சில நாடுகள் வகுப்புகளின் தொடக்க நேரத்தைத் தள்ளிவைக்கத் தேர்ந்தெடுத்துள்ளன, கல்வி முடிவுகளில் நேர்மறை விளைவுகளுடன்.' }
    ],
    questions: [
      { fr: 'Selon la chercheuse, pourquoi les adolescents se couchent-ils tard ?', ta: 'ஆராய்ச்சியாளரின் கருத்தில், பதின்ம வயதினர் ஏன் தாமதமாகத் தூங்குகிறார்கள்?', options: ['Par paresse', 'Surtout pour des raisons biologiques', 'À cause des devoirs'], answer: 1, explanation: '"c’est en grande partie biologique" = பெரும்பாலும் உயிரியல் காரணம்; பெற்றோரின் நம்பிக்கை (சோம்பல்) மறுக்கப்படுகிறது.' },
      { fr: 'Que se passe-t-il à la puberté ?', ta: 'பருவமடையும் வயதில் என்ன நடக்கிறது?', options: ['L’hormone du sommeil est produite plus tard', 'On a besoin de moins de sommeil', 'On dort plus profondément'], answer: 0, explanation: '"l’hormone du sommeil est produite environ deux heures plus tard" = தூக்க ஹார்மோன் தாமதமாகச் சுரக்கிறது.' },
      { fr: 'Combien d’heures dorment la plupart des lycéens ?', ta: 'பெரும்பாலான உயர்நிலை மாணவர்கள் எத்தனை மணி நேரம் தூங்குகிறார்கள்?', options: ['Cinq heures', 'Sept heures', 'Neuf heures'], answer: 1, explanation: '"dorment sept heures au lieu des neuf heures recommandées" = ஏழு மணி நேரம்; ஒன்பது பரிந்துரைக்கப்படுவது.' },
      { fr: 'Pourquoi les écrans posent-ils problème ?', ta: 'திரைகள் ஏன் பிரச்சினையாக உள்ளன?', options: ['Leur lumière retarde l’endormissement', 'Ils fatiguent les yeux', 'Ils coûtent cher'], answer: 0, explanation: '"leur lumière retarde encore l’endormissement" = அவற்றின் ஒளி தூக்கத்தைத் தாமதப்படுத்துகிறது.' },
      { fr: 'Quelle solution certains pays ont-ils adoptée ?', ta: 'சில நாடுகள் எந்தத் தீர்வை ஏற்றுள்ளன?', options: ['Interdire les écrans', 'Retarder le début des cours', 'Raccourcir les vacances'], answer: 1, explanation: '"retarder le début des cours" = வகுப்புகளின் தொடக்கத்தைத் தள்ளிவைத்தல்.' }
    ]
  },
  {
    id: 3,
    title: { fr: 'Débat : faut-il interdire les voitures en centre-ville ?', ta: 'விவாதம்: நகர மையத்தில் கார்களைத் தடை செய்ய வேண்டுமா?' },
    intro: 'ஒரு வானொலி விவாதத்தில் இரண்டு பேச்சாளர்களின் நிலைப்பாடுகளையும் வாதங்களையும் ஒப்புதல்களையும் அடையாளம் காணுங்கள்.',
    situation: 'ஒரு வானொலி விவாதத்தில், நகர மன்ற உறுப்பினர் கிளேர் மார்த்தானும் வணிகர் சங்கத் தலைவர் ஜுலியன் ரோஷும் நகர மையத்தில் கார்களைத் தடை செய்யும் திட்டம் பற்றி விவாதிக்கிறார்கள். யார் ஆதரிக்கிறார், யார் எதிர்க்கிறார், அவர்கள் எதில் உடன்படுகிறார்கள் என்று கவனியுங்கள்.',
    lines: [
      { who: 'Claire Martin', fr: 'Notre projet est simple : à partir de l’an prochain, seuls les bus, les taxis et les livraisons pourront circuler dans l’hypercentre.', ta: 'எங்கள் திட்டம் எளிமையானது: அடுத்த ஆண்டு முதல், பேருந்துகள், வாடகை வண்டிகள், விநியோக வாகனங்கள் மட்டுமே நகரின் மையப்பகுதியில் செல்ல முடியும்.' },
      { who: 'Claire Martin', fr: 'La pollution de l’air provoque chaque année des milliers d’hospitalisations. Nous ne pouvons plus attendre.', ta: 'காற்று மாசு ஒவ்வோர் ஆண்டும் ஆயிரக்கணக்கான மருத்துவமனைச் சேர்க்கைகளுக்குக் காரணமாகிறது. இனியும் காத்திருக்க முடியாது.' },
      { who: 'Julien Roche', fr: 'Personne ne conteste l’objectif. Mais ce projet a été décidé sans concertation avec les commerçants.', ta: 'நோக்கத்தை யாரும் மறுக்கவில்லை. ஆனால் இந்தத் திட்டம் வணிகர்களுடன் கலந்தாலோசிக்காமல் முடிவு செய்யப்பட்டது.' },
      { who: 'Julien Roche', fr: 'Nos clients qui viennent de la campagne n’ont pas de transports en commun. Si on leur ferme le centre, ils iront au centre commercial.', ta: 'கிராமப்புறங்களிலிருந்து வரும் எங்கள் வாடிக்கையாளர்களுக்குப் பொதுப் போக்குவரத்து இல்லை. மையத்தை அவர்களுக்கு மூடினால், அவர்கள் பெரிய வணிக வளாகத்துக்குப் போவார்கள்.' },
      { who: 'Claire Martin', fr: 'C’est justement pour cela que nous allons créer trois parkings relais gratuits à l’entrée de la ville, reliés au centre par des navettes.', ta: 'அதற்காகத்தான் நகரின் நுழைவாயிலில் மூன்று இலவச இணைப்பு வாகன நிறுத்துமிடங்களை உருவாக்கப் போகிறோம், அவை சிற்றுந்துகளால் மையத்துடன் இணைக்கப்படும்.' },
      { who: 'Julien Roche', fr: 'Si ces parkings sont prêts avant l’interdiction, alors nous pourrions soutenir le projet. Mais nous voulons des garanties écrites.', ta: 'தடைக்கு முன் இந்த நிறுத்துமிடங்கள் தயாராக இருந்தால், நாங்கள் திட்டத்தை ஆதரிக்கலாம். ஆனால் எழுத்து மூலமான உத்தரவாதங்கள் வேண்டும்.' }
    ],
    questions: [
      { fr: 'Quels véhicules pourront encore circuler dans l’hypercentre ?', ta: 'மையப்பகுதியில் எந்த வாகனங்கள் இன்னும் செல்ல முடியும்?', options: ['Toutes les voitures électriques', 'Les bus, les taxis et les livraisons', 'Aucun véhicule'], answer: 1, explanation: '"seuls les bus, les taxis et les livraisons" = பேருந்துகள், வாடகை வண்டிகள், விநியோகம் மட்டும்.' },
      { fr: 'Quel argument principal Claire Martin avance-t-elle ?', ta: 'கிளேர் மார்த்தானின் முக்கிய வாதம் என்ன?', options: ['La santé publique et la pollution', 'Le coût des routes', 'Le bruit la nuit'], answer: 0, explanation: 'காற்று மாசு ஆயிரக்கணக்கான மருத்துவமனைச் சேர்க்கைகளுக்குக் காரணம்: பொதுச் சுகாதாரம்.' },
      { fr: 'Que reproche Julien Roche au projet ?', ta: 'ஜுலியன் ரோஷ் திட்டத்தின் மீது என்ன குறை சொல்கிறார்?', options: ['Son objectif', 'L’absence de concertation avec les commerçants', 'Son prix'], answer: 1, explanation: '"décidé sans concertation avec les commerçants" = வணிகர்களுடன் கலந்தாலோசிக்கவில்லை; நோக்கத்தை அவர் மறுக்கவில்லை.' },
      { fr: 'Quelle solution Claire Martin propose-t-elle pour les clients de la campagne ?', ta: 'கிராமப்புற வாடிக்கையாளர்களுக்குக் கிளேர் மார்த்தான் என்ன தீர்வு முன்மொழிகிறார்?', options: ['Des réductions dans les magasins', 'Des parkings relais gratuits avec des navettes', 'Des taxis gratuits'], answer: 1, explanation: 'நுழைவாயிலில் இலவச நிறுத்துமிடங்கள், சிற்றுந்துகளுடன்.' },
      { fr: 'Quelle est la position finale de Julien Roche ?', ta: 'ஜுலியன் ரோஷின் இறுதி நிலைப்பாடு என்ன?', options: ['Il refuse totalement le projet', 'Il pourrait le soutenir, sous conditions', 'Il soutient le projet sans réserve'], answer: 1, explanation: '"nous pourrions soutenir le projet. Mais nous voulons des garanties écrites" = நிபந்தனையுடன் ஆதரிக்கலாம்.' }
    ]
  },
  {
    id: 4,
    title: { fr: 'Portrait d’une entrepreneuse', ta: 'ஒரு தொழில்முனைவோரின் வாழ்க்கைச் சித்திரம்' },
    intro: 'ஒரு தொழில்முனைவோருடனான நேர்காணலைக் கேட்டு, அவருடைய பயணம், சிரமங்கள், வெற்றியின் காரணங்கள், அறிவுரைகள் ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'ஒரு பொருளாதார வானொலி நிகழ்ச்சி, தமிழ் உணவு விநியோக நிறுவனத்தைத் தொடங்கிய லக்ஷ்மியை நேர்காணல் செய்கிறது. அவள் எப்படித் தொடங்கினாள், என்ன சிரமங்களைச் சந்தித்தாள், இப்போதைய நிலை என்ன, என்ன அறிவுரை தருகிறாள் என்று கவனியுங்கள்.',
    lines: [
      { who: 'Le journaliste', fr: 'Lakshmi, il y a cinq ans, vous cuisiniez dans votre petite cuisine de Bobigny. Aujourd’hui, vous employez douze personnes. Comment tout a commencé ?', ta: 'லக்ஷ்மி, ஐந்து ஆண்டுகளுக்கு முன் பொபினியில் உங்கள் சிறிய சமையலறையில் சமைத்துக்கொண்டிருந்தீர்கள். இன்று பன்னிரண்டு பேரைப் பணியமர்த்தியுள்ளீர்கள். எல்லாம் எப்படித் தொடங்கியது?' },
      { who: 'Lakshmi', fr: 'Par hasard ! Des collègues goûtaient mes plats à la pause déjeuner et me demandaient d’en préparer pour eux. J’ai fini par vendre une vingtaine de repas par semaine.', ta: 'தற்செயலாக! மதிய இடைவேளையில் சக ஊழியர்கள் என் உணவுகளைச் சுவைத்து, தங்களுக்கும் செய்து தரும்படி கேட்டார்கள். இறுதியில் வாரத்துக்கு இருபது உணவுகள் விற்கத் தொடங்கினேன்.' },
      { who: 'Le journaliste', fr: 'Et le passage à une vraie entreprise ?', ta: 'உண்மையான நிறுவனமாக மாறியது எப்படி?' },
      { who: 'Lakshmi', fr: 'Ça a été le plus dur. Les banques refusaient de me prêter de l’argent, parce que je n’avais ni diplôme en gestion ni garanties.', ta: 'அதுதான் மிகக் கடினமானது. நிர்வாகப் பட்டமோ உத்தரவாதமோ இல்லாததால் வங்கிகள் கடன் கொடுக்க மறுத்தன.' },
      { who: 'Lakshmi', fr: 'C’est finalement une association d’aide aux créateurs d’entreprise qui m’a accordé un prêt sans intérêt et m’a formée à la comptabilité.', ta: 'இறுதியில், நிறுவனம் தொடங்குபவர்களுக்கு உதவும் ஒரு சங்கம் வட்டியில்லாக் கடன் கொடுத்து, கணக்கியலிலும் பயிற்சி அளித்தது.' },
      { who: 'Lakshmi', fr: 'Mon conseil ? Commencez petit, testez votre idée auprès de vrais clients avant d’investir, et n’ayez pas honte de demander de l’aide.', ta: 'என் அறிவுரை? சிறிதாகத் தொடங்குங்கள், முதலீடு செய்வதற்கு முன் உண்மையான வாடிக்கையாளர்களிடம் உங்கள் யோசனையைச் சோதியுங்கள், உதவி கேட்க வெட்கப்படாதீர்கள்.' }
    ],
    questions: [
      { fr: 'Comment l’activité de Lakshmi a-t-elle commencé ?', ta: 'லக்ஷ்மியின் தொழில் எப்படித் தொடங்கியது?', options: ['Grâce à une étude de marché', 'Par hasard, grâce à ses collègues', 'Avec un prêt bancaire'], answer: 1, explanation: '"Par hasard !" சக ஊழியர்கள் அவளுடைய உணவுகளைக் கேட்டார்கள்.' },
      { fr: 'Combien de personnes emploie-t-elle aujourd’hui ?', ta: 'இன்று அவள் எத்தனை பேரைப் பணியமர்த்தியுள்ளாள்?', options: ['Cinq', 'Douze', 'Vingt'], answer: 1, explanation: '"vous employez douze personnes" = பன்னிரண்டு பேர்; இருபது என்பது ஆரம்பத்தில் விற்ற உணவுகளின் எண்ணிக்கை.' },
      { fr: 'Pourquoi les banques refusaient-elles de l’aider ?', ta: 'வங்கிகள் ஏன் உதவ மறுத்தன?', options: ['Elle n’avait ni diplôme en gestion ni garanties', 'Son projet était trop grand', 'Elle habitait à l’étranger'], answer: 0, explanation: '"je n’avais ni diplôme en gestion ni garanties" = நிர்வாகப் பட்டமும் உத்தரவாதமும் இல்லை.' },
      { fr: 'Qu’a apporté l’association à Lakshmi ?', ta: 'சங்கம் லக்ஷ்மிக்கு என்ன தந்தது?', options: ['Des locaux gratuits', 'Un prêt sans intérêt et une formation', 'Des clients'], answer: 1, explanation: '"un prêt sans intérêt et m’a formée à la comptabilité" = வட்டியில்லாக் கடனும் கணக்கியல் பயிற்சியும்.' },
      { fr: 'Lequel de ces conseils Lakshmi ne donne-t-elle pas ?', ta: 'இவற்றில் எந்த அறிவுரையை லக்ஷ்மி தரவில்லை?', options: ['Commencer petit', 'Tester son idée auprès de vrais clients', 'Investir beaucoup dès le début'], answer: 2, explanation: 'அவள் "முதலீட்டுக்கு முன் சோதியுங்கள்" என்கிறாள்: தொடக்கத்திலேயே அதிக முதலீடு என்பது அவளுடைய அறிவுரைக்கு எதிரானது.' }
    ]
  },
  {
    id: 5,
    title: { fr: 'Chronique : comment repérer une fausse information', ta: 'வானொலிப் பகுதி: தவறான தகவலை எப்படிக் கண்டறிவது' },
    intro: 'ஒரு வானொலிப் பகுதியைக் கேட்டு, தவறான தகவல் பரவும் காரணங்களையும் அதைக் கண்டறியும் வழிமுறைகளையும் புரிந்துகொள்ளுங்கள்.',
    situation: 'காலை வானொலியில் ஒரு செய்தியாளர் தன் வாராந்திரப் பகுதியில், சமூக ஊடகங்களில் பரவிய ஒரு போலிச் செய்தியை எடுத்துக்காட்டாகக் கொண்டு, தவறான தகவலைக் கண்டறியும் வழிகளை விளக்குகிறார்.',
    lines: [
      { who: 'Le chroniqueur', fr: 'Cette semaine, une photo a été partagée plus de cent mille fois : on y voit un fleuve qui aurait débordé en plein Paris.', ta: 'இந்த வாரம், ஒரு புகைப்படம் ஒரு லட்சத்துக்கும் மேற்பட்ட முறை பகிரப்பட்டது: பாரிஸின் நடுவில் ஒரு நதி கரைபுரண்டதாக அதில் காட்டப்படுகிறது.' },
      { who: 'Le chroniqueur', fr: 'Problème : cette photo date de 2018, et elle a été prise dans une autre ville.', ta: 'பிரச்சினை: இந்தப் புகைப்படம் 2018 ஆம் ஆண்டுடையது, வேறொரு நகரத்தில் எடுக்கப்பட்டது.' },
      { who: 'Le chroniqueur', fr: 'Pourquoi ces fausses informations circulent-elles si vite ? Parce qu’elles provoquent une émotion forte : la peur ou la colère nous poussent à partager sans réfléchir.', ta: 'இந்தத் தவறான தகவல்கள் ஏன் இவ்வளவு வேகமாகப் பரவுகின்றன? ஏனெனில் அவை வலுவான உணர்ச்சியைத் தூண்டுகின்றன: பயமோ கோபமோ சிந்திக்காமல் பகிரத் தூண்டுகிறது.' },
      { who: 'Le chroniqueur', fr: 'Trois réflexes simples : d’abord, vérifiez la date et la source. Ensuite, faites une recherche inversée de l’image pour savoir où elle a été publiée la première fois.', ta: 'மூன்று எளிய பழக்கங்கள்: முதலில், தேதியையும் மூலத்தையும் சரிபாருங்கள். பிறகு, படம் முதலில் எங்கே வெளியிடப்பட்டது என்று அறியப் படத்தைக் கொண்டு பின்னோக்கித் தேடுங்கள்.' },
      { who: 'Le chroniqueur', fr: 'Enfin, regardez si des médias reconnus en parlent. Si personne d’autre ne reprend l’information, méfiez-vous.', ta: 'இறுதியாக, நம்பகமான ஊடகங்கள் இதைப் பற்றிப் பேசுகின்றனவா என்று பாருங்கள். வேறு யாரும் இந்தத் தகவலை வெளியிடவில்லையென்றால், எச்சரிக்கையாக இருங்கள்.' },
      { who: 'Le chroniqueur', fr: 'Et rappelez-vous : partager une fausse information, même de bonne foi, c’est contribuer à la désinformation.', ta: 'நினைவில் கொள்ளுங்கள்: நல்ல நோக்கத்துடன் கூட ஒரு தவறான தகவலைப் பகிர்வது, தவறான தகவல் பரவலுக்குப் பங்களிப்பதாகும்.' }
    ],
    questions: [
      { fr: 'Pourquoi la photo partagée est-elle trompeuse ?', ta: 'பகிரப்பட்ட புகைப்படம் ஏன் தவறாக வழிநடத்துகிறது?', options: ['Elle a été modifiée par ordinateur', 'Elle est ancienne et vient d’une autre ville', 'Elle montre un autre pays'], answer: 1, explanation: '"cette photo date de 2018 … dans une autre ville" = பழைய படம், வேறு நகரம்.' },
      { fr: 'Selon le chroniqueur, pourquoi les fausses informations circulent-elles vite ?', ta: 'செய்தியாளரின் கருத்தில், தவறான தகவல்கள் ஏன் வேகமாகப் பரவுகின்றன?', options: ['Parce qu’elles sont bien écrites', 'Parce qu’elles provoquent des émotions fortes', 'Parce qu’elles sont payées'], answer: 1, explanation: 'பயமும் கோபமும் சிந்திக்காமல் பகிரத் தூண்டுகின்றன: வலுவான உணர்ச்சிகள்.' },
      { fr: 'À quoi sert la recherche inversée d’image ?', ta: 'படத்தைக் கொண்டு பின்னோக்கித் தேடுவது எதற்கு உதவுகிறது?', options: ['À améliorer la qualité de la photo', 'À savoir où l’image a été publiée la première fois', 'À trouver le photographe'], answer: 1, explanation: '"pour savoir où elle a été publiée la première fois" = முதலில் எங்கே வெளியானது என்று அறிய.' },
      { fr: 'Quel signe doit rendre méfiant ?', ta: 'எந்த அறிகுறி எச்சரிக்கையாக இருக்கச் செய்ய வேண்டும்?', options: ['Aucun autre média ne reprend l’information', 'L’information est courte', 'La photo est en couleur'], answer: 0, explanation: '"Si personne d’autre ne reprend l’information, méfiez-vous" = வேறு எந்த ஊடகமும் சொல்லவில்லையென்றால் எச்சரிக்கை.' },
      { fr: 'Que veut dire le chroniqueur dans sa dernière phrase ?', ta: 'தன் இறுதி வாக்கியத்தில் செய்தியாளர் என்ன சொல்ல வருகிறார்?', options: ['Partager de bonne foi n’est jamais grave', 'Même sans mauvaise intention, partager une infox est nuisible', 'Il faut arrêter les réseaux sociaux'], answer: 1, explanation: '"même de bonne foi" = நல்ல நோக்கத்துடன் கூட: பகிர்வதே தீங்கு செய்கிறது; இது உய்த்துணர வேண்டிய கருத்து.' }
    ]
  },
  {
    id: 6,
    title: { fr: 'Débat : les transports en commun gratuits', ta: 'விவாதம்: இலவசப் பொதுப் போக்குவரத்து' },
    intro: 'ஒரு வானொலி விவாதத்தில் இரண்டு பேச்சாளர்களின் வாதங்கள், அவர்கள் தரும் எண்கள், அவர்கள் உடன்படும் புள்ளி ஆகியவற்றை அடையாளம் காணுங்கள்.',
    situation: 'ஒரு நகரம் பேருந்துகளையும் டிராம்களையும் இலவசமாக்க யோசிக்கிறது. வானொலியில் ஒரு நகர மன்ற உறுப்பினரும் ஒரு போக்குவரத்துப் பொருளாதார வல்லுநரும் விவாதிக்கிறார்கள். யார் ஆதரிக்கிறார், யார் சந்தேகப்படுகிறார், என்ன ஆதாரங்கள் தருகிறார்கள் என்று கவனியுங்கள்.',
    lines: [
      { who: 'Nadia Ferrand, élue', fr: 'Depuis que nous avons rendu le réseau gratuit à titre expérimental, la fréquentation a augmenté de quarante pour cent en un an.', ta: 'சோதனை முறையில் வலையமைப்பை இலவசமாக்கியதிலிருந்து, ஓராண்டில் பயணிகள் எண்ணிக்கை நாற்பது சதவீதம் அதிகரித்துள்ளது.' },
      { who: 'Nadia Ferrand, élue', fr: 'C’est aussi une mesure de justice sociale : pour une famille modeste, l’abonnement représentait une dépense importante.', ta: 'இது ஒரு சமூக நீதி நடவடிக்கையும் கூட: எளிய குடும்பத்துக்கு, மாதச் சந்தா ஒரு பெரிய செலவாக இருந்தது.' },
      { who: 'Paul Vidal, économiste', fr: 'Attention à ce chiffre. Les études montrent que les nouveaux usagers sont surtout d’anciens piétons ou cyclistes, et non des automobilistes.', ta: 'இந்த எண்ணைக் கவனமாகப் பாருங்கள். புதிய பயணிகள் பெரும்பாலும் முன்பு நடந்தவர்கள் அல்லது மிதிவண்டி ஓட்டியவர்கள், கார் ஓட்டுநர்கள் அல்ல என்று ஆய்வுகள் காட்டுகின்றன.' },
      { who: 'Paul Vidal, économiste', fr: 'Autrement dit, la gratuité ne réduit presque pas la circulation automobile. Et la billetterie finançait près d’un cinquième du réseau.', ta: 'வேறு வார்த்தைகளில், இலவசம் கார் போக்குவரத்தை அரிதாகவே குறைக்கிறது. மேலும், பயணச்சீட்டு வருமானம் வலையமைப்பின் கிட்டத்தட்ட ஐந்தில் ஒரு பங்கு செலவை ஈடுகட்டியது.' },
      { who: 'Nadia Ferrand, élue', fr: 'Ce manque à gagner est compensé par une taxe payée par les entreprises de plus de onze salariés.', ta: 'இந்த வருவாய் இழப்பு, பதினொரு ஊழியர்களுக்கு மேல் உள்ள நிறுவனங்கள் செலுத்தும் ஒரு வரியால் ஈடுசெய்யப்படுகிறது.' },
      { who: 'Paul Vidal, économiste', fr: 'Sur un point, nous sommes d’accord : sans bus plus fréquents et plus ponctuels, la gratuité seule ne convaincra pas les automobilistes.', ta: 'ஒரு விஷயத்தில் நாங்கள் உடன்படுகிறோம்: அடிக்கடி வரும், நேரம் தவறாத பேருந்துகள் இல்லாமல், இலவசம் மட்டும் கார் ஓட்டுநர்களை ஈர்க்காது.' }
    ],
    questions: [
      { fr: 'De combien la fréquentation a-t-elle augmenté ?', ta: 'பயணிகள் எண்ணிக்கை எவ்வளவு அதிகரித்தது?', options: ['De quatorze pour cent', 'De quarante pour cent', 'De quatre-vingts pour cent'], answer: 1, explanation: '« a augmenté de quarante pour cent en un an » = ஓராண்டில் நாற்பது சதவீதம்.' },
      { fr: 'Quel second argument l’élue avance-t-elle ?', ta: 'உறுப்பினர் முன்வைக்கும் இரண்டாவது வாதம் என்ன?', options: ['La justice sociale pour les familles modestes', 'La baisse de la pollution', 'La création d’emplois'], answer: 0, explanation: '« une mesure de justice sociale » = எளிய குடும்பங்களுக்கான சமூக நீதி.' },
      { fr: 'Selon l’économiste, qui sont surtout les nouveaux usagers ?', ta: 'பொருளாதார வல்லுநரின் கருத்தில், புதிய பயணிகள் பெரும்பாலும் யார்?', options: ['D’anciens automobilistes', 'D’anciens piétons et cyclistes', 'Des touristes'], answer: 1, explanation: 'முன்பு நடந்தவர்களும் மிதிவண்டி ஓட்டியவர்களும்; எனவே கார் போக்குவரத்து அரிதாகவே குறைகிறது.' },
      { fr: 'Comment la ville compense-t-elle la perte de recettes ?', ta: 'நகரம் வருவாய் இழப்பை எப்படி ஈடுசெய்கிறது?', options: ['En augmentant les impôts des habitants', 'Par une taxe sur les entreprises de plus de onze salariés', 'En réduisant le nombre de bus'], answer: 1, explanation: 'பதினொரு ஊழியர்களுக்கு மேல் உள்ள நிறுவனங்கள் செலுத்தும் வரி.' },
      { fr: 'Sur quel point les deux intervenants sont-ils d’accord ?', ta: 'இரண்டு பேச்சாளர்களும் எந்த விஷயத்தில் உடன்படுகிறார்கள்?', options: ['La gratuité suffit à elle seule', 'Il faut aussi des bus plus fréquents et ponctuels', 'Il faut supprimer la gratuité'], answer: 1, explanation: '« Sur un point, nous sommes d’accord » = சேவையின் தரம் மேம்பட வேண்டும்; இலவசம் மட்டும் போதாது.' }
    ]
  },
  {
    id: 7,
    title: { fr: 'Conférence : le gaspillage alimentaire', ta: 'உரை: உணவு வீணாக்கம்' },
    intro: 'ஒரு பொது உரையைக் கேட்டு, எண்ணிக்கைத் தரவுகள், வீணாக்கம் எங்கே நடக்கிறது, பேச்சாளர் தரும் நடைமுறை அறிவுரைகள் ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'ஒரு நகர நூலகத்தில், ஒரு சுற்றுச்சூழல் பொறியாளர் உணவு வீணாக்கம் பற்றி உரையாற்றுகிறார். அவர் தரும் எண்கள், வீடுகளில் வீணாக்கத்துக்கான காரணங்கள், பொதுமக்களுக்கான அறிவுரைகளைக் கவனியுங்கள்.',
    lines: [
      { who: 'L’ingénieure', fr: 'En France, on jette chaque année environ trente kilos de nourriture par habitant, dont sept kilos d’aliments encore emballés.', ta: 'பிரான்சில், ஒவ்வோர் ஆண்டும் ஒருவருக்குச் சுமார் முப்பது கிலோ உணவு தூக்கி எறியப்படுகிறது, அதில் ஏழு கிலோ இன்னும் உறை பிரிக்கப்படாத உணவுகள்.' },
      { who: 'L’ingénieure', fr: 'Contrairement à une idée répandue, ce ne sont pas les supermarchés qui gaspillent le plus, mais les ménages, qui représentent près de la moitié du gaspillage.', ta: 'பரவலான நம்பிக்கைக்கு மாறாக, அதிகம் வீணாக்குவது பல்பொருள் அங்காடிகள் அல்ல, வீடுகள்தான்; அவை வீணாக்கத்தில் கிட்டத்தட்ட பாதிக்குக் காரணம்.' },
      { who: 'L’ingénieure', fr: 'L’une des principales causes est la confusion entre deux mentions : « à consommer jusqu’au » et « à consommer de préférence avant ».', ta: 'முக்கியக் காரணங்களில் ஒன்று, இரண்டு குறிப்புகளுக்கு இடையிலான குழப்பம்: « … வரை உண்ணவும் » மற்றும் « … க்கு முன் உண்பது நல்லது ».' },
      { who: 'L’ingénieure', fr: 'La première est une date limite, à respecter pour la viande ou le poisson. La seconde est indicative : un paquet de pâtes reste parfaitement consommable des mois après.', ta: 'முதலாவது கட்டாயக் காலக்கெடு, இறைச்சி, மீனுக்குப் பின்பற்ற வேண்டியது. இரண்டாவது வழிகாட்டல் மட்டுமே: ஒரு பாஸ்தா பொட்டலம் பல மாதங்களுக்குப் பிறகும் உண்ணத் தகுந்ததாக இருக்கும்.' },
      { who: 'L’ingénieure', fr: 'Mes conseils sont simples : faire une liste avant les courses, ranger les produits les plus anciens devant dans le réfrigérateur et cuisiner les restes.', ta: 'என் அறிவுரைகள் எளிமையானவை: கடைக்குப் போகும் முன் பட்டியல் எழுதுங்கள், குளிர்சாதனப் பெட்டியில் பழைய பொருட்களை முன்னால் வையுங்கள், மீதமுள்ள உணவைச் சமையுங்கள்.' },
      { who: 'L’ingénieure', fr: 'Moins gaspiller, c’est aussi économiser : une famille de quatre personnes peut épargner plusieurs centaines d’euros par an.', ta: 'குறைவாக வீணாக்குவது சேமிப்பும் கூட: நான்கு பேர் கொண்ட குடும்பம் ஆண்டுக்குப் பல நூறு யூரோக்களைச் சேமிக்கலாம்.' }
    ],
    questions: [
      { fr: 'Combien de nourriture jette-t-on par habitant et par an ?', ta: 'ஒருவர் ஆண்டுக்கு எவ்வளவு உணவைத் தூக்கி எறிகிறார்?', options: ['Environ sept kilos', 'Environ trente kilos', 'Environ trois cents kilos'], answer: 1, explanation: 'சுமார் முப்பது கிலோ; ஏழு கிலோ என்பது உறை பிரிக்கப்படாத உணவுகள் மட்டும்.' },
      { fr: 'Qui gaspille le plus, selon l’ingénieure ?', ta: 'பொறியாளரின் கருத்தில், அதிகம் வீணாக்குவது யார்?', options: ['Les supermarchés', 'Les restaurants', 'Les ménages'], answer: 2, explanation: '« ce ne sont pas les supermarchés … mais les ménages » = வீடுகள்; பரவலான நம்பிக்கை மறுக்கப்படுகிறது.' },
      { fr: 'Quelle mention correspond à une date limite à respecter ?', ta: 'எந்தக் குறிப்பு கட்டாயம் பின்பற்ற வேண்டிய காலக்கெடு?', options: ['« À consommer jusqu’au »', '« À consommer de préférence avant »', 'Aucune des deux'], answer: 0, explanation: '« à consommer jusqu’au » = கட்டாயக் காலக்கெடு; மற்றது வழிகாட்டல் மட்டுமே.' },
      { fr: 'Lequel de ces conseils n’est pas donné ?', ta: 'இவற்றில் எந்த அறிவுரை கொடுக்கப்படவில்லை?', options: ['Faire une liste de courses', 'Cuisiner les restes', 'Acheter uniquement des produits surgelés'], answer: 2, explanation: 'பட்டியல், பழையவற்றை முன்னால் வைத்தல், மீதியைச் சமைத்தல் மட்டுமே; உறைந்த உணவு பற்றி எதுவும் இல்லை.' },
      { fr: 'Quel avantage financier est mentionné ?', ta: 'எந்த நிதி நன்மை குறிப்பிடப்படுகிறது?', options: ['Une famille peut économiser plusieurs centaines d’euros par an', 'Les supermarchés baissent leurs prix', 'L’État verse une prime'], answer: 0, explanation: 'நான்கு பேர் கொண்ட குடும்பம் ஆண்டுக்குப் பல நூறு யூரோக்களைச் சேமிக்கலாம்.' }
    ]
  },
  {
    id: 8,
    title: { fr: 'Reportage : les seniors face au numérique', ta: 'செய்தி அறிக்கை: மூத்தோரும் எண்ணிம உலகமும்' },
    intro: 'ஒரு செய்தி அறிக்கையைக் கேட்டு, ஒரு சமூகப் பிரச்சினை, ஒரு சாட்சியம், ஒரு உள்ளூர்த் தீர்வு, அதன் வரம்புகள் ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'பல நிர்வாக நடைமுறைகள் இப்போது இணையத்தில் மட்டுமே நடக்கின்றன. ஒரு வானொலி அறிக்கை, கணினி பயன்படுத்தத் தெரியாத முதியோருக்கு உதவும் ஒரு சமூக மையத்துக்குச் செல்கிறது. சாட்சியம், உதவியாளரின் கருத்து, இறுதி எச்சரிக்கை ஆகியவற்றைக் கவனியுங்கள்.',
    lines: [
      { who: 'Le journaliste', fr: 'Déclarer ses revenus, prendre rendez-vous à la préfecture, consulter ses remboursements : presque tout se fait désormais en ligne.', ta: 'வருமானத்தை அறிவித்தல், மாவட்ட நிர்வாக அலுவலகத்தில் சந்திப்பு பதிவு செய்தல், திருப்பிச் செலுத்துதல்களைப் பார்த்தல்: கிட்டத்தட்ட எல்லாமே இப்போது இணையத்தில்.' },
      { who: 'Le journaliste', fr: 'Pourtant, environ un Français sur six ne sait pas utiliser internet pour ces démarches. Parmi eux, beaucoup de personnes âgées.', ta: 'ஆனால், ஆறில் ஒரு பிரெஞ்சுக்காரருக்கு இந்த நடைமுறைகளுக்கு இணையத்தைப் பயன்படுத்தத் தெரியாது. அவர்களில் பலர் முதியோர்.' },
      { who: 'Germaine, 78 ans', fr: 'Avant, j’allais au guichet et quelqu’un m’expliquait. Maintenant, on me dit d’aller sur le site. Je me sens exclue, comme si je n’existais plus.', ta: 'முன்பு நான் அலுவலகச் சாளரத்துக்குப் போவேன், யாராவது விளக்குவார்கள். இப்போது இணையதளத்துக்குப் போகச் சொல்கிறார்கள். நான் ஒதுக்கப்பட்டதாக உணர்கிறேன், நான் இல்லாதது போல.' },
      { who: 'Yanis, conseiller numérique', fr: 'Ici, nous ne faisons pas les démarches à leur place. Nous les accompagnons pour qu’ils deviennent autonomes, à leur rythme.', ta: 'இங்கே நாங்கள் அவர்களுக்குப் பதிலாக நடைமுறைகளைச் செய்வதில்லை. அவர்கள் தங்கள் வேகத்தில் தன்னிறைவு பெற உடன் இருக்கிறோம்.' },
      { who: 'Yanis, conseiller numérique', fr: 'Après six séances, la plupart savent envoyer un courriel et consulter leurs comptes. Pour certains, c’est une vraie fierté.', ta: 'ஆறு அமர்வுகளுக்குப் பிறகு, பெரும்பாலோர் மின்னஞ்சல் அனுப்பவும் தங்கள் கணக்குகளைப் பார்க்கவும் தெரிந்துகொள்கிறார்கள். சிலருக்கு அது உண்மையான பெருமை.' },
      { who: 'Le journaliste', fr: 'Mais ces structures restent rares. Les associations demandent donc que chaque administration conserve au moins un accueil physique.', ta: 'ஆனால் இத்தகைய மையங்கள் அரிதாகவே உள்ளன. எனவே ஒவ்வொரு நிர்வாகமும் குறைந்தது ஒரு நேரடி வரவேற்பு மையத்தையாவது வைத்திருக்க வேண்டும் என்று சங்கங்கள் கோருகின்றன.' }
    ],
    questions: [
      { fr: 'Quelle proportion de Français ne sait pas faire ses démarches en ligne ?', ta: 'எத்தனை பிரெஞ்சுக்காரர்களுக்கு இணையத்தில் நடைமுறைகளைச் செய்யத் தெரியாது?', options: ['Un sur deux', 'Un sur six', 'Un sur vingt'], answer: 1, explanation: '« environ un Français sur six » = ஆறில் ஒருவர்.' },
      { fr: 'Comment Germaine se sent-elle ?', ta: 'ஜெர்மைன் எப்படி உணர்கிறார்?', options: ['Exclue', 'Indifférente', 'Enthousiaste'], answer: 0, explanation: '« Je me sens exclue » = ஒதுக்கப்பட்டதாக உணர்கிறார்.' },
      { fr: 'Quel est le principe du centre où travaille Yanis ?', ta: 'யானிஸ் வேலை செய்யும் மையத்தின் அடிப்படைக் கொள்கை என்ன?', options: ['Faire les démarches à la place des seniors', 'Accompagner les seniors vers l’autonomie', 'Vendre des ordinateurs'], answer: 1, explanation: '« nous ne faisons pas les démarches à leur place … qu’ils deviennent autonomes » = தன்னிறைவை நோக்கி உடன் இருத்தல்.' },
      { fr: 'Que savent faire la plupart des participants après six séances ?', ta: 'ஆறு அமர்வுகளுக்குப் பின் பெரும்பாலோர் என்ன செய்யத் தெரிந்துகொள்கிறார்கள்?', options: ['Créer un site internet', 'Envoyer un courriel et consulter leurs comptes', 'Réparer un ordinateur'], answer: 1, explanation: 'மின்னஞ்சல் அனுப்புதல், கணக்குகளைப் பார்த்தல்.' },
      { fr: 'Que demandent les associations ?', ta: 'சங்கங்கள் என்ன கோருகின்றன?', options: ['Plus de sites internet', 'Le maintien d’au moins un accueil physique dans chaque administration', 'Des ordinateurs gratuits'], answer: 1, explanation: 'ஒவ்வொரு நிர்வாகத்திலும் குறைந்தது ஒரு நேரடி வரவேற்பு மையம் தொடர வேண்டும்.' }
    ]
  },
  {
    id: 9,
    title: { fr: 'Chronique : le stress au travail', ta: 'வானொலிப் பகுதி: பணியிட மன அழுத்தம்' },
    intro: 'ஒரு வானொலிப் பகுதியைக் கேட்டு, ஒரு கருத்தின் வேறுபாடுகள், பேச்சாளர் விமர்சிக்கும் அணுகுமுறை, அவர் முன்மொழியும் மாற்று ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'ஒரு உளவியலாளர் தன் வாராந்திர வானொலிப் பகுதியில் பணியிட மன அழுத்தம் பற்றிப் பேசுகிறார். நல்ல அழுத்தம், தீய அழுத்தம் என்ற வேறுபாடு, அவர் விமர்சிக்கும் தீர்வுகள், நிறுவனங்களுக்கான அவருடைய அறிவுரை ஆகியவற்றைக் கவனியுங்கள். இது பொதுத் தகவல், மருத்துவ ஆலோசனை அல்ல.',
    lines: [
      { who: 'La psychologue', fr: 'Il faut d’abord distinguer deux choses. Un stress ponctuel, avant un entretien par exemple, peut nous rendre plus vigilants et plus efficaces.', ta: 'முதலில் இரண்டு விஷயங்களை வேறுபடுத்த வேண்டும். ஒரு நேர்காணலுக்கு முன் போன்ற தற்காலிக அழுத்தம், நம்மை அதிக விழிப்புடனும் திறமையுடனும் ஆக்கலாம்.' },
      { who: 'La psychologue', fr: 'Le problème, c’est le stress chronique : quand la pression dure des mois, elle finit par provoquer troubles du sommeil, irritabilité et épuisement.', ta: 'பிரச்சினை நீடித்த அழுத்தம்தான்: அழுத்தம் பல மாதங்கள் நீடிக்கும்போது, அது தூக்கக் கோளாறு, எரிச்சல், சோர்வு ஆகியவற்றை ஏற்படுத்துகிறது.' },
      { who: 'La psychologue', fr: 'Beaucoup d’entreprises proposent des séances de relaxation ou installent une table de ping-pong. Ce n’est pas inutile, mais c’est soigner le symptôme plutôt que la cause.', ta: 'பல நிறுவனங்கள் தளர்வுப் பயிற்சி அமர்வுகளை வழங்குகின்றன அல்லது ஒரு மேசைப்பந்து மேசையை வைக்கின்றன. அது பயனற்றதல்ல, ஆனால் காரணத்தை விட அறிகுறிக்கு மருந்திடுவதாகும்.' },
      { who: 'La psychologue', fr: 'Les vraies causes sont connues : des objectifs irréalistes, un manque de reconnaissance et l’impression de ne rien maîtriser.', ta: 'உண்மையான காரணங்கள் தெரிந்தவை: நடைமுறைக்கு ஒவ்வாத இலக்குகள், அங்கீகாரமின்மை, எதையும் கட்டுப்படுத்த முடியாத உணர்வு.' },
      { who: 'La psychologue', fr: 'Une entreprise qui veut agir doit donc revoir l’organisation du travail, en associant les salariés aux décisions qui les concernent.', ta: 'எனவே செயல்பட விரும்பும் நிறுவனம், ஊழியர்களைப் பாதிக்கும் முடிவுகளில் அவர்களையும் பங்கேற்கச் செய்து, வேலை அமைப்பை மறுபரிசீலனை செய்ய வேண்டும்.' },
      { who: 'La psychologue', fr: 'Et si vous vous sentez épuisé depuis plusieurs semaines, n’attendez pas : parlez-en à votre médecin.', ta: 'நீங்கள் பல வாரங்களாகச் சோர்வாக உணர்ந்தால், காத்திருக்காதீர்கள்: உங்கள் மருத்துவரிடம் பேசுங்கள்.' }
    ],
    questions: [
      { fr: 'Selon la psychologue, un stress ponctuel peut-il être utile ?', ta: 'உளவியலாளரின் கருத்தில், தற்காலிக அழுத்தம் பயனுள்ளதாக இருக்க முடியுமா?', options: ['Oui, il peut rendre plus vigilant et efficace', 'Non, il est toujours dangereux', 'Elle n’en parle pas'], answer: 0, explanation: '« peut nous rendre plus vigilants et plus efficaces » = விழிப்பும் திறமையும் தரலாம்.' },
      { fr: 'Quel effet du stress chronique n’est pas cité ?', ta: 'நீடித்த அழுத்தத்தின் எந்த விளைவு குறிப்பிடப்படவில்லை?', options: ['Les troubles du sommeil', 'L’épuisement', 'La perte de poids'], answer: 2, explanation: 'தூக்கக் கோளாறு, எரிச்சல், சோர்வு மட்டுமே குறிப்பிடப்படுகின்றன.' },
      { fr: 'Que pense-t-elle des séances de relaxation en entreprise ?', ta: 'நிறுவனங்களின் தளர்வு அமர்வுகள் பற்றி அவர் என்ன நினைக்கிறார்?', options: ['Elles règlent le problème', 'Elles soignent le symptôme plutôt que la cause', 'Elles aggravent le stress'], answer: 1, explanation: '« soigner le symptôme plutôt que la cause » = காரணத்துக்குப் பதில் அறிகுறிக்கு மருந்து.' },
      { fr: 'Laquelle de ces causes est mentionnée ?', ta: 'இவற்றில் எந்தக் காரணம் குறிப்பிடப்படுகிறது?', options: ['Le manque de reconnaissance', 'Les trajets trop longs', 'Le bruit des bureaux'], answer: 0, explanation: 'நடைமுறைக்கு ஒவ்வாத இலக்குகள், அங்கீகாரமின்மை, கட்டுப்பாடின்மை உணர்வு.' },
      { fr: 'Que doit faire une entreprise qui veut agir ?', ta: 'செயல்பட விரும்பும் நிறுவனம் என்ன செய்ய வேண்டும்?', options: ['Offrir des primes', 'Revoir l’organisation du travail avec les salariés', 'Réduire les congés'], answer: 1, explanation: 'ஊழியர்களைப் பங்கேற்கச் செய்து வேலை அமைப்பை மறுபரிசீலனை செய்தல்.' }
    ]
  },
  {
    id: 10,
    title: { fr: 'Témoignage : reprendre ses études à quarante ans', ta: 'சாட்சியம்: நாற்பது வயதில் மீண்டும் படிப்பு' },
    intro: 'ஒரு நீண்ட சாட்சியத்தைக் கேட்டு, ஒருவரின் தொழில் மாற்றப் பயணம், அதன் காரணங்கள், சிரமங்கள், அவர் பெற்ற உதவி ஆகியவற்றைப் புரிந்துகொள்ளுங்கள். தேர்வைப் போல இரண்டு முறை மட்டுமே கேட்கலாம்.',
    situation: 'ஒரு வானொலி நிகழ்ச்சியில், கிடங்கில் வேலை செய்த செந்தில் நாற்பது வயதில் கணினி நிரலாக்கப் பயிற்சியைத் தொடங்கிய அனுபவத்தைச் சொல்கிறார். அவர் ஏன் முடிவு செய்தார், எப்படி நிதி பெற்றார், என்ன சிரமப்பட்டார், இப்போது என்ன செய்கிறார் என்று கவனியுங்கள்.',
    lines: [
      { who: 'La journaliste', fr: 'Senthil, pendant quinze ans, vous avez été cariste. Qu’est-ce qui vous a poussé à tout changer ?', ta: 'செந்தில், பதினைந்து ஆண்டுகள் நீங்கள் சரக்குத் தூக்கி ஓட்டுநராக இருந்தீர்கள். எல்லாவற்றையும் மாற்ற உங்களைத் தூண்டியது எது?' },
      { who: 'Senthil', fr: 'Un mal de dos, d’abord. Mon médecin m’a fait comprendre que je ne pourrais pas tenir jusqu’à la retraite. Et puis, j’avais toujours été attiré par l’informatique.', ta: 'முதலில், முதுகு வலி. ஓய்வு வரை என்னால் தாங்க முடியாது என்று என் மருத்துவர் புரியவைத்தார். மேலும், எனக்கு எப்போதும் கணினித் துறையில் ஆர்வம் இருந்தது.' },
      { who: 'Senthil', fr: 'J’ai financé ma formation grâce à mon compte personnel de formation et à un dispositif de reconversion. Sans cela, je n’aurais jamais pu arrêter de travailler.', ta: 'என் தனிப்பட்ட பயிற்சிக் கணக்கு மற்றும் தொழில் மாற்றத் திட்டம் மூலம் பயிற்சிக்கு நிதி பெற்றேன். அது இல்லாவிட்டால், வேலையை நிறுத்தியிருக்கவே முடியாது.' },
      { who: 'La journaliste', fr: 'Et le retour sur les bancs de l’école, ça n’a pas été trop dur ?', ta: 'மீண்டும் பள்ளி இருக்கைகளுக்குத் திரும்புவது மிகக் கடினமாக இருக்கவில்லையா?' },
      { who: 'Senthil', fr: 'Les premiers mois, si. Les autres stagiaires avaient vingt ans de moins que moi, et je devais réviser le soir après avoir couché mes enfants. J’ai failli abandonner deux fois.', ta: 'முதல் சில மாதங்கள், ஆமாம். மற்ற பயிற்சியாளர்கள் என்னை விட இருபது வயது இளையவர்கள், பிள்ளைகளைத் தூங்க வைத்த பின் இரவில் படிக்க வேண்டியிருந்தது. இரண்டு முறை கிட்டத்தட்ட கைவிட்டிருப்பேன்.' },
      { who: 'Senthil', fr: 'Ce qui m’a sauvé, c’est mon expérience : je comprenais les problèmes de logistique mieux que les autres. Aujourd’hui, je développe justement des logiciels pour les entrepôts.', ta: 'என்னைக் காப்பாற்றியது என் அனுபவம்: மற்றவர்களை விட நான் தளவாடப் பிரச்சினைகளை நன்கு புரிந்துகொண்டேன். இன்று, சரியாகக் கிடங்குகளுக்கான மென்பொருள்களை உருவாக்குகிறேன்.' }
    ],
    maxPlays: 2,
    questions: [
      { fr: 'Quel métier Senthil exerçait-il auparavant ?', ta: 'செந்தில் முன்பு என்ன வேலை செய்தார்?', options: ['Cariste', 'Chauffeur de bus', 'Informaticien'], answer: 0, explanation: '« pendant quinze ans, vous avez été cariste » = பதினைந்து ஆண்டுகள் சரக்குத் தூக்கி ஓட்டுநர்.' },
      { fr: 'Quelles sont les deux raisons de sa reconversion ?', ta: 'அவருடைய தொழில் மாற்றத்துக்கான இரண்டு காரணங்கள் என்ன?', options: ['Un salaire trop bas et un licenciement', 'Un mal de dos et un intérêt pour l’informatique', 'Un déménagement et un conflit avec son chef'], answer: 1, explanation: 'முதுகு வலியும், கணினித் துறையில் எப்போதும் இருந்த ஆர்வமும்.' },
      { fr: 'Comment a-t-il financé sa formation ?', ta: 'அவர் தன் பயிற்சிக்கு எப்படி நிதி பெற்றார்?', options: ['Grâce à un prêt bancaire', 'Grâce à son compte personnel de formation et à un dispositif de reconversion', 'Grâce à ses économies'], answer: 1, explanation: 'தனிப்பட்ட பயிற்சிக் கணக்கும் தொழில் மாற்றத் திட்டமும்.' },
      { fr: 'Quelle difficulté a-t-il rencontrée ?', ta: 'அவர் என்ன சிரமத்தைச் சந்தித்தார்?', options: ['Il devait réviser le soir après s’être occupé de ses enfants', 'Il ne comprenait pas le français', 'Il habitait trop loin'], answer: 0, explanation: 'பிள்ளைகளைத் தூங்க வைத்த பின் இரவில் படித்தார்; இரண்டு முறை கைவிட நினைத்தார்.' },
      { fr: 'Qu’est-ce qui l’a aidé à réussir ?', ta: 'அவர் வெற்றி பெற எது உதவியது?', options: ['Son âge', 'Son expérience de la logistique', 'Un professeur particulier'], answer: 1, explanation: '« Ce qui m’a sauvé, c’est mon expérience » = தளவாட அனுபவம்; இன்று கிடங்குகளுக்கான மென்பொருள் உருவாக்குகிறார்.' }
    ]
  }
];

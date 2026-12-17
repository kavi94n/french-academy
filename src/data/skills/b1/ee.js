// Unités de production écrite B1 (auto-évaluées, non notées). BROUILLON : à faire relire par un
// enseignant de FLE tamoulophone. Format : voir ../../skill-catalog.js.
export default [
  {
    id: 1,
    title: { fr: 'Écrire une réclamation', ta: 'புகார்க் கடிதம் எழுதுதல்' },
    intro: 'ஒரு சேவையில் ஏற்பட்ட பிரச்சினைக்கு, உண்மைகளை விவரித்து, தீர்வைக் கோரும் முறையான புகார் மின்னஞ்சல் எழுதுங்கள்.',
    task: {
      ta: 'நீங்கள் இணையத்தில் முன்பதிவு செய்த தங்கும் விடுதி அறை, விளம்பரத்தில் சொன்னதுபோல் இல்லை: குளிரூட்டி வேலை செய்யவில்லை, அறை சுத்தமாக இல்லை, வரவேற்பில் உதவவில்லை. விடுதி இயக்குநருக்கு ஒரு முறையான புகார் மின்னஞ்சல் எழுதுங்கள்: உண்மைகளை விவரியுங்கள், உங்கள் அதிருப்தியைத் தெரிவியுங்கள், ஒரு நியாயமான தீர்வைக் கோருங்கள்.',
      fr: 'Votre chambre d’hôtel ne correspondait pas à l’annonce (climatisation en panne, chambre sale, accueil peu aimable). Écrivez au directeur pour exposer les faits et demander une compensation (120 à 160 mots).'
    },
    minWords: 120,
    maxWords: 160,
    phrases: [
      { fr: 'Je me permets de vous écrire au sujet de…', ta: '… பற்றி உங்களுக்கு எழுதுகிறேன் (மரியாதையான தொடக்கம்).' },
      { fr: 'J’ai séjourné dans votre hôtel du… au…', ta: '… முதல் … வரை உங்கள் விடுதியில் தங்கினேன்.' },
      { fr: 'Or, à mon arrivée, j’ai constaté que…', ta: 'ஆனால், நான் வந்தபோது … என்பதைக் கண்டேன்.' },
      { fr: 'Je suis particulièrement déçu(e) par…', ta: '… குறித்து நான் மிகவும் ஏமாற்றமடைந்தேன்.' },
      { fr: 'Je vous serais reconnaissant(e) de bien vouloir…', ta: '… செய்தால் நன்றியுடையவனாக இருப்பேன்.' },
      { fr: 'Dans l’attente de votre réponse, veuillez agréer…', ta: 'உங்கள் பதிலை எதிர்பார்த்து, … ஏற்றுக்கொள்ளுங்கள்.' }
    ],
    model: {
      paragraphs: [
        'Monsieur le Directeur,',
        'Je me permets de vous écrire au sujet de mon séjour dans votre hôtel du 12 au 15 août, réservé sur votre site internet. Votre annonce présentait une chambre climatisée, propre et calme. Or, à mon arrivée, j’ai constaté que la climatisation ne fonctionnait pas, alors qu’il faisait plus de trente degrés. De plus, la salle de bains n’avait pas été nettoyée. Quand j’ai signalé ces problèmes à la réception, on m’a simplement répondu qu’aucune autre chambre n’était libre.',
        'Je suis particulièrement déçu par ce manque de considération, car j’avais choisi votre établissement pour sa bonne réputation. Je vous serais donc reconnaissant de bien vouloir me rembourser au moins une nuit.',
        'Dans l’attente de votre réponse, veuillez agréer, Monsieur le Directeur, mes salutations distinguées. Karthik Raman'
      ],
      ta: 'மாதிரியில்: சூழல் (தேதிகள், முன்பதிவு), எதிர்பார்ப்பு மற்றும் உண்மை ஒப்பீடு (Or…), மூன்று உண்மைகள், உணர்வு + காரணம், அளவான கோரிக்கை, முறையான முடிவு. கடந்த காலங்கள் சரியாக: passé composé, imparfait, plus-que-parfait (avais choisi).'
    },
    checklist: [
      'முறையான விளிப்பும் முடிவும் பயன்படுத்தினேன்.',
      'சூழலை (தேதி, இடம்) முதல் பத்தியில் சொன்னேன்.',
      'பிரச்சினைகளை உண்மையாக, தெளிவாக விவரித்தேன்.',
      'என் அதிருப்தியை மரியாதையாகத் தெரிவித்தேன்.',
      'ஒரு உறுதியான, நியாயமான தீர்வைக் கோரினேன்.',
      'கடந்த காலங்களைச் சரியாகப் பயன்படுத்தினேன்.'
    ]
  },
  {
    id: 2,
    title: { fr: 'Donner son avis : le télétravail', ta: 'கருத்துக் கட்டுரை: வீட்டிலிருந்து வேலை' },
    intro: 'ஒரு சமூகத் தலைப்பில் வாதங்களுடனும் எடுத்துக்காட்டுகளுடனும் உங்கள் கருத்தை முன்வைக்கும் சிறு கட்டுரை எழுதுங்கள்.',
    task: {
      ta: 'ஓர் இணைய இதழ் வாசகர்களிடம் கேட்கிறது: "வீட்டிலிருந்து வேலை செய்வது எதிர்காலமா?". உங்கள் கருத்தை எழுதுங்கள்: அறிமுகம், குறைந்தது இரண்டு வாதங்கள் (ஒவ்வொன்றுக்கும் ஓர் எடுத்துக்காட்டு), ஒரு எதிர்வாதம், முடிவு. இது DELF B1 எழுத்துத் தேர்வின் பணியைப் போன்றது.',
      fr: 'Un magazine en ligne demande : « Le télétravail est-il l’avenir ? » Donnez votre opinion avec des arguments, des exemples et une conclusion (120 à 160 mots).'
    },
    minWords: 120,
    maxWords: 160,
    phrases: [
      { fr: 'Aujourd’hui, de plus en plus de salariés…', ta: 'இன்று, மேலும் மேலும் ஊழியர்கள்…' },
      { fr: 'Personnellement, je pense que…', ta: 'தனிப்பட்ட முறையில், நான் … என்று நினைக்கிறேன்.' },
      { fr: 'Tout d’abord, … En outre, …', ta: 'முதலாவதாக, … மேலும், …' },
      { fr: 'Prenons l’exemple de…', ta: '… ஐ எடுத்துக்காட்டாகக் கொள்வோம்.' },
      { fr: 'Cependant, il faut reconnaître que…', ta: 'இருப்பினும், … என்பதை ஒப்புக்கொள்ள வேண்டும்.' },
      { fr: 'En conclusion, …', ta: 'முடிவாக, …' }
    ],
    model: {
      paragraphs: [
        'Le télétravail est-il l’avenir ?',
        'Depuis quelques années, de plus en plus de salariés travaillent depuis chez eux. Personnellement, je pense que c’est une évolution positive, à condition de bien l’organiser.',
        'Tout d’abord, le télétravail fait gagner beaucoup de temps. Prenons l’exemple de ma sœur : elle passait trois heures par jour dans les transports ; aujourd’hui, elle utilise ce temps pour sa famille. En outre, travailler à la maison permet souvent d’être plus concentré, loin du bruit des bureaux ouverts.',
        'Cependant, il faut reconnaître que le télétravail peut isoler et qu’il ne convient pas à tous les métiers. Un infirmier ou un cuisinier ne peut pas travailler à distance.',
        'En conclusion, je crois que l’avenir est plutôt au travail hybride : quelques jours à la maison, quelques jours au bureau.'
      ],
      ta: 'மாதிரியில்: தலைப்பு, சூழல் + நிலைப்பாடு, இரண்டு வாதங்கள் (எடுத்துக்காட்டுடன்), எதிர்வாதம் (Cependant), நுணுக்கமான முடிவு. இணைப்புச் சொற்கள் ஒவ்வொரு பத்தியின் தொடக்கத்திலும்.'
    },
    checklist: [
      'அறிமுகத்தில் தலைப்பையும் என் நிலைப்பாட்டையும் சொன்னேன்.',
      'குறைந்தது இரண்டு வாதங்களை எழுதினேன்.',
      'ஒவ்வொரு வாதத்துக்கும் ஓர் எடுத்துக்காட்டு கொடுத்தேன்.',
      'ஒரு எதிர்வாதத்தைக் குறிப்பிட்டேன் (Cependant, Il est vrai que…).',
      'இணைப்புச் சொற்களுடன் பத்திகளாகப் பிரித்து எழுதினேன்.',
      'நுணுக்கமான முடிவுடன் முடித்தேன்.'
    ]
  },
  {
    id: 3,
    title: { fr: 'Proposer sa candidature comme bénévole', ta: 'தன்னார்வலராக விண்ணப்பித்தல்' },
    intro: 'ஒரு சங்கத்துக்குத் தன்னார்வலராக விண்ணப்பிக்கும் உந்துதல் கடிதம் எழுதுங்கள்: நீங்கள் யார், ஏன், என்ன தர முடியும், எப்போது.',
    task: {
      ta: 'ஒரு சங்கம், புதிதாக வந்த குடும்பங்களுக்கு நிர்வாக நடைமுறைகளில் உதவத் தமிழ், பிரெஞ்சு பேசும் தன்னார்வலர்களைத் தேடுகிறது. சங்கத் தலைவருக்கு ஒரு மின்னஞ்சல் எழுதுங்கள்: உங்களை அறிமுகப்படுத்துங்கள், உங்கள் உந்துதலை விளக்குங்கள், உங்கள் திறன்களையும் கிடைக்கும் நேரத்தையும் சொல்லுங்கள், ஒரு சந்திப்பைக் கேளுங்கள்.',
      fr: 'Une association cherche des bénévoles parlant tamoul et français pour aider des familles dans leurs démarches. Écrivez à la présidente pour proposer votre aide (120 à 160 mots).'
    },
    minWords: 120,
    maxWords: 160,
    phrases: [
      { fr: 'J’ai lu avec intérêt votre annonce…', ta: 'உங்கள் விளம்பரத்தை ஆர்வத்துடன் படித்தேன்…' },
      { fr: 'Je souhaiterais proposer mon aide comme bénévole.', ta: 'தன்னார்வலராக என் உதவியை முன்வைக்க விரும்புகிறேன்.' },
      { fr: 'Je parle couramment…', ta: 'நான் … சரளமாகப் பேசுகிறேன்.' },
      { fr: 'Je connais bien les difficultés de…, car…', ta: '… இன் சிரமங்களை நன்றாக அறிவேன், ஏனெனில்…' },
      { fr: 'Je suis disponible le… et le…', ta: '… அன்றும் … அன்றும் எனக்கு நேரம் உண்டு.' },
      { fr: 'Je serais ravi(e) de vous rencontrer pour en parler.', ta: 'இதைப் பற்றிப் பேச உங்களைச் சந்திக்க மகிழ்வேன்.' }
    ],
    model: {
      paragraphs: [
        'Madame la Présidente,',
        'J’ai lu avec intérêt votre annonce sur le site de la mairie, et je souhaiterais proposer mon aide comme bénévole.',
        'Je m’appelle Kavitha Murugan et j’habite dans le quartier depuis six ans. Je parle couramment tamoul et français, et je connais bien les difficultés des familles qui arrivent en France, car je les ai vécues moi-même. À l’époque, une voisine m’avait accompagnée dans toutes mes démarches, et je voudrais à mon tour aider les autres.',
        'Je suis à l’aise avec l’ordinateur et je sais remplir des formulaires administratifs en ligne. Je suis disponible le mercredi après-midi et le samedi matin.',
        'Je serais ravie de vous rencontrer pour en parler. Je vous prie d’agréer, Madame la Présidente, mes salutations distinguées.',
        'Kavitha Murugan'
      ],
      ta: 'மாதிரியில்: விளம்பரத்தைக் குறிப்பிடுதல், அறிமுகம், உந்துதல் (தனிப்பட்ட அனுபவம்: plus-que-parfait "m’avait accompagnée"), திறன்கள், கிடைக்கும் நேரம், சந்திப்புக் கோரிக்கை, முறையான முடிவு. நிபந்தனை வினை மரியாதைக்கு (je souhaiterais, je serais ravie).'
    },
    checklist: [
      'எந்த விளம்பரத்துக்குப் பதில் எழுதுகிறேன் என்று சொன்னேன்.',
      'என்னைச் சுருக்கமாக அறிமுகப்படுத்தினேன்.',
      'என் உந்துதலை ஒரு காரணம் அல்லது அனுபவத்துடன் விளக்கினேன்.',
      'என் திறன்களையும் கிடைக்கும் நேரத்தையும் சொன்னேன்.',
      'மரியாதைக்கு நிபந்தனை வினையைப் பயன்படுத்தினேன் (je souhaiterais, je serais ravi(e)).',
      'முறையான விளிப்பும் முடிவும் பயன்படுத்தினேன்.'
    ]
  },
  {
    id: 4,
    title: { fr: 'Raconter une première fois', ta: 'ஒரு "முதல் முறை" அனுபவத்தை விவரித்தல்' },
    intro: 'உங்கள் வாழ்க்கையில் நடந்த ஒரு "முதல் முறை" அனுபவத்தை, கடந்த காலங்களைச் சரியாகப் பயன்படுத்தி, ஒரு வலைப்பதிவுக் கதையாக எழுதுங்கள்.',
    task: {
      ta: 'ஒரு வலைப்பதிவு "என் முதல் முறை" என்ற தலைப்பில் அனுபவக் கதைகளைச் சேகரிக்கிறது. ஒரு "முதல் முறை" பற்றி எழுதுங்கள் (முதல் விமானப் பயணம், முதல் வேலை நாள், முதல் முறை பனியைப் பார்த்தது…): சூழல், நடந்தவை, உணர்வுகள், அதிலிருந்து நினைவில் நிற்பது. உண்மையான அல்லது கற்பனை அனுபவம்.',
      fr: 'Un blog recueille des récits « Ma première fois ». Racontez une première fois (premier vol, premier jour de travail, première neige…) : contexte, événements, sentiments (120 à 160 mots).'
    },
    minWords: 120,
    maxWords: 160,
    phrases: [
      { fr: 'Je n’oublierai jamais le jour où…', ta: '… நடந்த நாளை நான் ஒருபோதும் மறக்கமாட்டேன்.' },
      { fr: 'C’était en…, j’avais … ans.', ta: 'அது … இல் நடந்தது, எனக்கு … வயது.' },
      { fr: 'Je n’avais jamais… auparavant.', ta: 'அதற்கு முன் நான் ஒருபோதும் … இல்லை.' },
      { fr: 'Au début, …, mais très vite…', ta: 'தொடக்கத்தில் …, ஆனால் விரைவிலேயே…' },
      { fr: 'J’étais à la fois… et…', ta: 'நான் ஒரே நேரத்தில் … ஆகவும் … ஆகவும் இருந்தேன்.' },
      { fr: 'Aujourd’hui encore, quand je…, je…', ta: 'இன்றும் கூட, நான் … போது, …' }
    ],
    model: {
      paragraphs: [
        'Ma première neige',
        'Je n’oublierai jamais le matin où j’ai vu la neige pour la première fois. C’était en janvier, deux mois après mon arrivée à Strasbourg. J’avais vingt-cinq ans, et je n’avais jamais vu de neige auparavant, sauf à la télévision.',
        'Ce jour-là, je me suis réveillé tôt pour aller au travail. Quand j’ai ouvert les rideaux, tout était blanc : les toits, les voitures, les arbres. J’étais à la fois émerveillé et inquiet, car je ne savais pas comment marcher sur ce sol glissant. Au début, je suis tombé deux fois dans la rue, mais très vite, j’ai appris à faire de petits pas.',
        'Aujourd’hui encore, quand il neige, je pense à ce premier matin et je souris.'
      ],
      ta: 'மாதிரியில்: தலைப்பு, சூழல் (imparfait, plus-que-parfait: je n’avais jamais vu), நிகழ்வுகள் (passé composé), கலந்த உணர்வுகள் (à la fois… et…), எதிர்காலம் "je n’oublierai jamais", இன்றுடன் இணைப்பு.'
    },
    checklist: [
      'சூழலைச் சொன்னேன்: எப்போது, எங்கே, என் வயது.',
      'பின்னணிக்கு imparfait, நிகழ்வுகளுக்கு passé composé பயன்படுத்தினேன்.',
      'முந்தைய நிலையைச் சொல்ல plus-que-parfait பயன்படுத்தினேன் (je n’avais jamais…).',
      'என் உணர்வுகளை விவரித்தேன்.',
      'கதையை நேர வரிசையில் இணைப்புச் சொற்களுடன் எழுதினேன்.',
      'இன்றுடன் இணைத்து முடித்தேன்.'
    ]
  },
  {
    id: 5,
    title: { fr: 'Proposer une amélioration pour le quartier', ta: 'பகுதியை மேம்படுத்த ஒரு முன்மொழிவு' },
    intro: 'உங்கள் பகுதியை மேம்படுத்த ஒரு திட்டத்தை முன்மொழிந்து, அதன் நன்மைகளை வாதங்களுடன் விளக்கும் கட்டுரை எழுதுங்கள்.',
    task: {
      ta: 'நகராட்சி இதழ் குடியிருப்பாளர்களிடம் பகுதியை மேம்படுத்தும் யோசனைகளைக் கேட்கிறது. ஒரு திட்டத்தை முன்மொழியுங்கள் (சிறுவர் விளையாட்டுத் திடல், மொழி வகுப்புகள், பசுமையான பகுதி…): இப்போதைய பிரச்சினை, உங்கள் யோசனை, அதன் நன்மைகள், நடைமுறைப்படுத்தும் வழி.',
      fr: 'Le journal municipal demande aux habitants leurs idées pour améliorer le quartier. Présentez votre projet : le problème actuel, votre idée, ses avantages et sa mise en œuvre (120 à 160 mots).'
    },
    minWords: 120,
    maxWords: 160,
    phrases: [
      { fr: 'Dans notre quartier, il manque…', ta: 'நம் பகுதியில் … இல்லை.' },
      { fr: 'C’est pourquoi je propose de…', ta: 'அதனால்தான் … செய்ய முன்மொழிகிறேன்.' },
      { fr: 'Ce projet permettrait de…', ta: 'இந்தத் திட்டம் … செய்ய உதவும்.' },
      { fr: 'D’une part…, d’autre part…', ta: 'ஒரு பக்கம்…, மறு பக்கம்…' },
      { fr: 'Pour le réaliser, on pourrait…', ta: 'அதை நிறைவேற்ற, நாம் … செய்யலாம்.' },
      { fr: 'J’espère que cette idée retiendra votre attention.', ta: 'இந்த யோசனை உங்கள் கவனத்தை ஈர்க்கும் என்று நம்புகிறேன்.' }
    ],
    model: {
      paragraphs: [
        'Un jardin pour tous',
        'Dans notre quartier, il y a beaucoup d’immeubles, mais il manque des espaces verts. Les enfants jouent sur le parking et les personnes âgées n’ont nulle part où s’asseoir à l’ombre.',
        'C’est pourquoi je propose de transformer le terrain vide derrière la médiathèque en jardin public. Ce projet permettrait, d’une part, d’offrir aux familles un lieu calme et sûr pour se détendre. D’autre part, il favoriserait les rencontres entre voisins de toutes les cultures.',
        'Pour le réaliser, on pourrait organiser des journées de plantation avec les habitants et les écoles, ce qui coûterait moins cher à la mairie. Une association de jardiniers pourrait ensuite entretenir le lieu.',
        'J’espère que cette idée retiendra votre attention. Senthil, habitant de la rue des Lilas'
      ],
      ta: 'மாதிரியில்: தலைப்பு, பிரச்சினை (il manque), முன்மொழிவு (je propose de), இரண்டு நன்மைகள் (d’une part, d’autre part), நடைமுறை வழி, நம்பிக்கையுடன் முடிவு. கருதுகோளுக்கு நிபந்தனை வினை (permettrait, pourrait, coûterait).'
    },
    checklist: [
      'இப்போதைய பிரச்சினையைத் தெளிவாக விவரித்தேன்.',
      'என் யோசனையை உறுதியாக முன்மொழிந்தேன் (je propose de…).',
      'குறைந்தது இரண்டு நன்மைகளை விளக்கினேன்.',
      'நடைமுறைப்படுத்தும் வழியைச் சொன்னேன்.',
      'கருதுகோளுக்கு நிபந்தனை வினையைப் பயன்படுத்தினேன் (permettrait, pourrait).',
      'தலைப்புடன், பத்திகளாக எழுதினேன்.'
    ]
  },
  {
    id: 6,
    title: { fr: 'Signaler un problème à la mairie', ta: 'நகராட்சிக்கு ஒரு பிரச்சினையைத் தெரிவித்தல்' },
    intro: 'உங்கள் தெருவில் உள்ள ஒரு பிரச்சினையை நகராட்சிக்கு அலுவல் முறையில் தெரிவித்து, தீர்வு கேட்கும் கடிதம் எழுதுங்கள்.',
    task: {
      ta: 'உங்கள் தெருவின் விளக்குகள் பல வாரங்களாக எரியவில்லை, நடைபாதையும் சேதமடைந்துள்ளது. நகரத் தலைவருக்கு ஒரு கடிதம் எழுதுங்கள்: நிலைமையை விவரியுங்கள், அதன் விளைவுகளைச் சொல்லுங்கள், ஏற்கனவே என்ன செய்தீர்கள் என்று சொல்லுங்கள், ஒரு தீர்வைக் கேளுங்கள்.',
      fr: 'Dans votre rue, l’éclairage ne fonctionne plus depuis plusieurs semaines et le trottoir est abîmé. Écrivez au maire : décrivez la situation, ses conséquences, ce que vous avez déjà fait, et demandez une intervention (120 à 160 mots).'
    },
    minWords: 120,
    maxWords: 160,
    phrases: [
      { fr: 'Monsieur le Maire,', ta: 'மாண்புமிகு நகரத் தலைவர் அவர்களே, (அலுவல் தொடக்கம்)' },
      { fr: 'Je me permets d’attirer votre attention sur…', ta: '… பற்றி உங்கள் கவனத்தை ஈர்க்க விரும்புகிறேன்.' },
      { fr: 'Depuis le…, …', ta: '… முதல், …' },
      { fr: 'Cette situation est dangereuse, en particulier pour…', ta: 'இந்த நிலைமை ஆபத்தானது, குறிப்பாக …க்கு.' },
      { fr: 'J’ai déjà signalé ce problème le…, sans réponse.', ta: '… அன்று இந்தப் பிரச்சினையை ஏற்கனவே தெரிவித்தேன், பதில் இல்லை.' },
      { fr: 'Je vous serais reconnaissant(e) de bien vouloir…', ta: '… செய்தால் உங்களுக்கு நன்றியுள்ளவனாக இருப்பேன்.' }
    ],
    model: {
      paragraphs: [
        'Monsieur le Maire,',
        'Je me permets d’attirer votre attention sur la situation de la rue des Lilas, où j’habite depuis cinq ans. Depuis le 10 octobre, les lampadaires ne fonctionnent plus et la rue est complètement noire dès dix-huit heures. De plus, le trottoir est très abîmé devant l’école.',
        'Cette situation est dangereuse, en particulier pour les enfants et les personnes âgées. La semaine dernière, une voisine est tombée en rentrant du travail. Beaucoup d’habitants n’osent plus sortir le soir.',
        'J’ai déjà signalé ce problème le 20 octobre sur le site de la mairie, mais je n’ai reçu aucune réponse. Je vous serais donc reconnaissant de bien vouloir faire réparer l’éclairage et le trottoir le plus rapidement possible.',
        'Je vous prie d’agréer, Monsieur le Maire, l’expression de mes salutations respectueuses. Pradeep Raj, 14 rue des Lilas'
      ],
      ta: 'மாதிரியில்: அலுவல் தொடக்கம், நிலைமை (depuis + தேதி), விளைவுகள் (une voisine est tombée), ஏற்கனவே செய்த முயற்சி, conditionnel-இல் மரியாதையான கோரிக்கை, அலுவல் முடிவு, முகவரி.'
    },
    checklist: [
      'அலுவல் முறையில் தொடங்கி முடித்தேன் (Monsieur le Maire, Je vous prie d’agréer…).',
      'பிரச்சினையை இடம், தேதியுடன் தெளிவாக விவரித்தேன்.',
      'விளைவுகளை ஓர் உதாரணத்துடன் சொன்னேன்.',
      'ஏற்கனவே என்ன செய்தேன் என்று குறிப்பிட்டேன் (passé composé).',
      'conditionnel-இல் மரியாதையாகக் கோரிக்கை வைத்தேன் (je vous serais reconnaissant).',
      'பத்திகளாகப் பிரித்து, இணைப்புச்சொற்களைப் பயன்படுத்தினேன் (de plus, donc).'
    ]
  },
  {
    id: 7,
    title: { fr: 'Raconter un malentendu culturel', ta: 'ஒரு கலாசாரத் தவறான புரிதலை விவரித்தல்' },
    intro: 'பிரான்சில் உங்களுக்கு நடந்த ஒரு கலாசாரத் தவறான புரிதலை ஒரு வலைப்பதிவுக் கதையாக எழுதி, அதிலிருந்து கற்றதைச் சொல்லுங்கள்.',
    task: {
      ta: 'புலம்பெயர்ந்தோர் பற்றிய ஒரு வலைப்பதிவு, வாசகர்களின் « கலாசாரத் தவறான புரிதல் » அனுபவங்களைக் கேட்கிறது. உங்கள் கதையைச் சொல்லுங்கள்: என்ன நடந்தது, நீங்கள் என்ன உணர்ந்தீர்கள், பின்னர் என்ன புரிந்துகொண்டீர்கள், இப்போது என்ன செய்கிறீர்கள்.',
      fr: 'Un blog sur l’expatriation recueille des témoignages de « malentendus culturels ». Racontez une situation vécue en France : ce qui s’est passé, ce que vous avez ressenti, ce que vous avez compris ensuite (120 à 160 mots).'
    },
    minWords: 120,
    maxWords: 160,
    phrases: [
      { fr: 'Quand je suis arrivé(e) en France, …', ta: 'நான் பிரான்சுக்கு வந்தபோது, …' },
      { fr: 'Je ne savais pas que…', ta: '… என்று எனக்குத் தெரியாது.' },
      { fr: 'Sur le moment, je me suis senti(e)…', ta: 'அந்த நேரத்தில் நான் … உணர்ந்தேன்.' },
      { fr: 'Plus tard, j’ai compris que…', ta: 'பின்னர் … என்று புரிந்துகொண்டேன்.' },
      { fr: 'Depuis, …', ta: 'அன்றிலிருந்து, …' },
      { fr: 'Ce que j’ai appris, c’est que…', ta: 'நான் கற்றுக்கொண்டது என்னவென்றால் …' }
    ],
    model: {
      paragraphs: [
        'Quand je suis arrivé en France, un collègue m’a invité à dîner chez lui un samedi soir. Au Sri Lanka, on arrive souvent en avance pour aider, alors je suis venu à dix-neuf heures, une demi-heure avant l’heure prévue.',
        'Mon collègue a ouvert la porte en peignoir ! Il était très surpris et un peu gêné. Sur le moment, je me suis senti ridicule et je ne savais pas quoi dire.',
        'Plus tard, il m’a expliqué qu’en France, il est poli d’arriver avec dix ou quinze minutes de retard pour un dîner, jamais en avance. Nous avons beaucoup ri ensemble.',
        'Depuis, je fais attention aux petites habitudes françaises, et je pose des questions quand je ne suis pas sûr. Ce que j’ai appris, c’est qu’un malentendu peut aussi rapprocher les gens.'
      ],
      ta: 'மாதிரியில்: கதை passé composé-இல் (je suis venu, il a ouvert), விவரணம் imparfait-இல் (il était surpris), உணர்வுகள், இரண்டு கலாசாரங்களின் ஒப்பீடு, கற்றது (ce que j’ai appris, c’est que).'
    },
    checklist: [
      'சூழலைத் தொடக்கத்தில் விளக்கினேன் (எப்போது, எங்கே, யாருடன்).',
      'நிகழ்வுகளுக்கு passé composé, விவரணங்களுக்கு imparfait பயன்படுத்தினேன்.',
      'என் உணர்வுகளைச் சொன்னேன்.',
      'இரண்டு கலாசாரங்களையும் ஒப்பிட்டேன்.',
      'கற்றதைச் சொல்லி முடித்தேன்.',
      'காலத்தைக் குறிக்கும் சொற்களைப் பயன்படுத்தினேன் (quand, sur le moment, plus tard, depuis).'
    ]
  },
  {
    id: 8,
    title: { fr: 'Postuler à une formation', ta: 'ஒரு பயிற்சிக்கு விண்ணப்பித்தல்' },
    intro: 'ஒரு தொழிற்பயிற்சியில் சேர உங்கள் விருப்பத்தையும் தகுதிகளையும் விளக்கும் விருப்பக் கடிதம் எழுதுங்கள்.',
    task: {
      ta: 'ஒரு பயிற்சி மையம் « தளவாடக் குழுத் தலைவர் » பயிற்சிக்கு விண்ணப்பங்களை ஏற்கிறது. ஒரு விருப்பக் கடிதம் எழுதுங்கள்: நீங்கள் யார், உங்கள் அனுபவம், ஏன் இந்தப் பயிற்சி, உங்கள் பலங்கள், உங்கள் இலக்கு.',
      fr: 'Un centre de formation propose une formation de « chef d’équipe en logistique ». Écrivez une lettre de motivation : votre parcours, pourquoi cette formation, vos qualités et votre projet (120 à 160 mots).'
    },
    minWords: 120,
    maxWords: 160,
    phrases: [
      { fr: 'Je souhaite vous présenter ma candidature pour…', ta: '… க்கான என் விண்ணப்பத்தைச் சமர்ப்பிக்க விரும்புகிறேன்.' },
      { fr: 'Depuis…, je travaille comme…', ta: '… முதல் நான் … ஆக வேலை செய்கிறேன்.' },
      { fr: 'Cette formation me permettrait de…', ta: 'இந்தப் பயிற்சி … செய்ய எனக்கு வாய்ப்பளிக்கும்.' },
      { fr: 'Je suis rigoureux / rigoureuse et…', ta: 'நான் துல்லியமாகவும் … வேலை செய்பவன் / செய்பவள்.' },
      { fr: 'Mon objectif est de…', ta: 'என் இலக்கு … ஆகும்.' },
      { fr: 'Je me tiens à votre disposition pour un entretien.', ta: 'ஒரு நேர்காணலுக்கு உங்களுக்காகத் தயாராக இருக்கிறேன்.' }
    ],
    model: {
      paragraphs: [
        'Madame, Monsieur,',
        'Je souhaite vous présenter ma candidature pour la formation de chef d’équipe en logistique qui commence en septembre.',
        'Depuis six ans, je travaille comme cariste dans un grand entrepôt de Seine-Saint-Denis. Je connais bien la préparation des commandes, la gestion des stocks et les règles de sécurité. Depuis un an, mon responsable me demande aussi de former les nouveaux collègues, et j’ai découvert que j’aimais transmettre mes connaissances.',
        'Cette formation me permettrait d’apprendre à organiser le travail d’une équipe et à gérer les conflits. Je suis rigoureux, ponctuel et calme, même quand il y a beaucoup de pression. Mon objectif est de devenir chef d’équipe dans mon entreprise d’ici deux ans.',
        'Je me tiens à votre disposition pour un entretien. Veuillez agréer, Madame, Monsieur, mes salutations distinguées. Kavin Selvarajah'
      ],
      ta: 'மாதிரியில்: விண்ணப்பம், அனுபவம் (depuis + காலம்), கண்டறிந்த ஆர்வம், பயிற்சியின் பயன் (conditionnel: me permettrait), பலங்கள், தெளிவான இலக்கு, அலுவல் முடிவு.'
    },
    checklist: [
      'எந்தப் பயிற்சிக்கு விண்ணப்பிக்கிறேன் என்று தொடக்கத்திலேயே சொன்னேன்.',
      'என் அனுபவத்தை உறுதியான உதாரணங்களுடன் விவரித்தேன்.',
      'இந்தப் பயிற்சி ஏன் எனக்குத் தேவை என்று விளக்கினேன்.',
      'என் பலங்களை (பெயரடைகள்) சொன்னேன்.',
      'என் இலக்கைத் தெளிவாகச் சொன்னேன்.',
      'அலுவல் முறையில் தொடங்கி முடித்தேன் (vous, formule de politesse).'
    ]
  },
  {
    id: 9,
    title: { fr: 'Donner son avis sur un forum', ta: 'ஓர் இணைய விவாதத்தில் கருத்துச் சொல்லுதல்' },
    intro: 'ஓர் இணைய விவாதக் கேள்விக்கு உங்கள் கருத்தை வாதங்களுடனும் உதாரணங்களுடனும் ஒழுங்காக எழுதுங்கள்.',
    task: {
      ta: 'ஓர் இணைய விவாதத்தில் கேள்வி: « புதிய நாட்டுக்கு வருபவர்கள் அந்த நாட்டு மொழியைக் கற்பது அவசியமா? » உங்கள் கருத்தைச் சொல்லுங்கள், இரண்டு வாதங்களை உதாரணங்களுடன் தாருங்கள், எதிர்க் கருத்தையும் குறிப்பிட்டு, ஒரு முடிவுடன் முடியுங்கள்.',
      fr: 'Sur un forum, on demande : « Est-il indispensable d’apprendre la langue de son pays d’accueil ? » Donnez votre avis avec deux arguments, des exemples, une objection et une conclusion (120 à 160 mots).'
    },
    minWords: 120,
    maxWords: 160,
    phrases: [
      { fr: 'À mon avis, …', ta: 'என் கருத்தில், …' },
      { fr: 'Tout d’abord, … / De plus, …', ta: 'முதலாவதாக, … / மேலும், …' },
      { fr: 'Par exemple, …', ta: 'உதாரணமாக, …' },
      { fr: 'Certes, …, mais…', ta: 'உண்மைதான் …, ஆனால் … (எதிர்க் கருத்தை ஏற்று மறுத்தல்)' },
      { fr: 'En conclusion, …', ta: 'முடிவாக, …' }
    ],
    model: {
      paragraphs: [
        'À mon avis, apprendre la langue de son pays d’accueil est indispensable, même si cela demande beaucoup d’efforts.',
        'Tout d’abord, la langue permet d’être autonome. Par exemple, quand je suis arrivé en France, je ne pouvais pas parler seul avec le médecin ou remplir un formulaire de la CAF. Aujourd’hui, je fais tout moi-même.',
        'De plus, parler français aide à trouver un meilleur travail. Dans mon entrepôt, les collègues qui parlent bien français sont souvent choisis pour devenir chefs d’équipe.',
        'Certes, on peut vivre dans une communauté tamoule sans parler français, et garder sa langue maternelle est important. Mais on reste alors dépendant des autres.',
        'En conclusion, je pense qu’il faut apprendre le français tout en transmettant le tamoul à nos enfants : les deux langues sont une richesse.'
      ],
      ta: 'மாதிரியில்: தொடக்கத்தில் தெளிவான கருத்து, இரண்டு வாதங்கள் (tout d’abord, de plus) தனிப்பட்ட உதாரணங்களுடன், எதிர்க் கருத்தை ஏற்று மறுத்தல் (certes… mais), நுணுக்கமான முடிவு.'
    },
    checklist: [
      'என் கருத்தைத் தொடக்கத்திலேயே தெளிவாகச் சொன்னேன்.',
      'குறைந்தது இரண்டு வாதங்களைத் தந்தேன்.',
      'ஒவ்வொரு வாதத்துக்கும் ஓர் உதாரணம் கொடுத்தேன்.',
      'எதிர்க் கருத்தைக் குறிப்பிட்டேன் (certes… mais).',
      'முடிவுடன் முடித்தேன் (en conclusion).',
      'ஒவ்வொரு வாதத்துக்கும் ஒரு பத்தி பயன்படுத்தினேன்.'
    ]
  },
  {
    id: 10,
    title: { fr: 'Remercier après un stage', ta: 'பயிற்சிப் பணிக்குப் பின் நன்றி தெரிவித்தல்' },
    intro: 'பயிற்சிப் பணி முடிந்ததும் உங்கள் பொறுப்பாளருக்கு நன்றி சொல்லி, கற்றதைச் சுருக்கி, தொடர்பில் இருக்க விரும்புவதைச் சொல்லும் மின்னஞ்சல் எழுதுங்கள்.',
    task: {
      ta: 'ஒரு நிறுவனத்தில் ஆறு வாரப் பயிற்சிப் பணியை முடித்துவிட்டீர்கள். உங்கள் பொறுப்பாளருக்கு மின்னஞ்சல் எழுதுங்கள்: நன்றி சொல்லுங்கள், நீங்கள் செய்த பணிகளையும் கற்றதையும் சொல்லுங்கள், ஒரு நினைவையோ சிரமத்தையோ குறிப்பிடுங்கள், உங்கள் எதிர்காலத் திட்டத்தைச் சொல்லுங்கள்.',
      fr: 'Vous terminez un stage de six semaines. Écrivez un courriel à votre tuteur : remerciez-le, résumez ce que vous avez fait et appris, et parlez de votre projet (120 à 160 mots).'
    },
    minWords: 120,
    maxWords: 160,
    phrases: [
      { fr: 'Je tenais à vous remercier pour…', ta: '… க்காக உங்களுக்கு நன்றி சொல்ல விரும்பினேன்.' },
      { fr: 'Grâce à vous, j’ai pu…', ta: 'உங்கள் உதவியால் என்னால் … முடிந்தது.' },
      { fr: 'J’ai particulièrement apprécié…', ta: '… எனக்குக் குறிப்பாகப் பிடித்தது.' },
      { fr: 'Au début, j’avais du mal à…, mais…', ta: 'தொடக்கத்தில் … செய்வது கடினமாக இருந்தது, ஆனால் …' },
      { fr: 'Je serais ravi(e) de…', ta: '… செய்வதில் மகிழ்ச்சி அடைவேன்.' },
      { fr: 'Bien cordialement,', ta: 'அன்புடன் (அலுவல் மின்னஞ்சல் முடிவு),' }
    ],
    model: {
      paragraphs: [
        'Bonjour Madame Lambert,',
        'Mon stage se termine aujourd’hui et je tenais à vous remercier pour votre accueil et votre patience pendant ces six semaines.',
        'Grâce à vous, j’ai pu découvrir toutes les étapes du travail en entrepôt : la réception des marchandises, la préparation des commandes et l’expédition. J’ai particulièrement apprécié les réunions du matin, où chacun pouvait donner son avis.',
        'Au début, j’avais du mal à utiliser le logiciel de gestion des stocks, mais avec vos explications, je suis devenu plus rapide et plus autonome. J’ai aussi beaucoup progressé en français grâce à l’équipe.',
        'Je vais maintenant passer mon CACES pour devenir cariste. Si un poste se libère dans votre entreprise, je serais ravi de rejoindre à nouveau l’équipe.',
        'Bien cordialement, Dinesh Kumar'
      ],
      ta: 'மாதிரியில்: நன்றி (je tenais à vous remercier), செய்த பணிகள் (grâce à vous, j’ai pu…), பிடித்தது, சிரமமும் முன்னேற்றமும் (au début… mais), எதிர்காலத் திட்டம், conditionnel-இல் விருப்பம் (je serais ravi), அலுவல் முடிவு.'
    },
    checklist: [
      'தொடக்கத்திலேயே நன்றி சொன்னேன்.',
      'செய்த பணிகளையும் கற்றதையும் உறுதியாக விவரித்தேன்.',
      'ஒரு சிரமத்தையும் என் முன்னேற்றத்தையும் குறிப்பிட்டேன்.',
      'என் எதிர்காலத் திட்டத்தைச் சொன்னேன் (futur proche / futur simple).',
      'conditionnel-இல் மரியாதையான விருப்பம் தெரிவித்தேன் (je serais ravi).',
      'அலுவல் முறையில், ஆனால் அன்புடன் எழுதினேன் (vous, Bien cordialement).'
    ]
  }
];

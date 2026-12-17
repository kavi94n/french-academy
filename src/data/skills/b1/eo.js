// Unités de production orale B1 (auto-évaluées, non notées). BROUILLON : à faire relire par un
// enseignant de FLE tamoulophone. Format : voir ../../skill-catalog.js.
export default [
  {
    id: 1,
    title: { fr: 'Donner son opinion : les écrans et les enfants', ta: 'கருத்துச் சொல்லுதல்: திரைகளும் குழந்தைகளும்' },
    intro: 'ஒரு சமூகத் தலைப்பில் உங்கள் கருத்தைத் தெளிவாக முன்வைத்து, வாதங்களுடனும் எடுத்துக்காட்டுகளுடனும் விளக்குங்கள்.',
    task: {
      ta: '"பத்து வயதுக்குக் குறைவான குழந்தைகள் கைபேசி வைத்திருக்கக்கூடாது" என்ற கருத்தைப் பற்றி இரண்டு நிமிடம் பேசுங்கள். உங்கள் நிலைப்பாட்டைச் சொல்லுங்கள், குறைந்தது இரண்டு வாதங்களையும் ஓர் எடுத்துக்காட்டையும் கொடுங்கள், எதிர்க் கருத்தையும் குறிப்பிட்டு முடியுங்கள். இது DELF B1 வாய்மொழித் தேர்வின் மூன்றாம் பகுதி போன்றது.',
      fr: '« Les enfants de moins de dix ans ne devraient pas avoir de téléphone portable. » Donnez votre opinion avec au moins deux arguments et un exemple.'
    },
    phrases: [
      { fr: 'À mon avis, … / Selon moi, …', ta: 'என் கருத்தில், …' },
      { fr: 'Je suis plutôt d’accord avec cette idée parce que…', ta: 'இந்தக் கருத்துடன் ஓரளவு உடன்படுகிறேன், ஏனெனில்…' },
      { fr: 'D’abord… De plus… Enfin…', ta: 'முதலாவதாக… மேலும்… இறுதியாக…' },
      { fr: 'Par exemple, …', ta: 'உதாரணமாக, …' },
      { fr: 'Il est vrai que…, mais…', ta: '… என்பது உண்மைதான், ஆனால்…' },
      { fr: 'Pour conclure, …', ta: 'முடிவாக, …' }
    ],
    model: [
      { fr: 'À mon avis, un enfant de moins de dix ans n’a pas besoin d’un téléphone personnel.', ta: 'என் கருத்தில், பத்து வயதுக்குக் குறைவான குழந்தைக்குச் சொந்தக் கைபேசி தேவையில்லை.' },
      { fr: 'D’abord, les écrans peuvent nuire au sommeil et à la concentration à l’école.', ta: 'முதலாவதாக, திரைகள் தூக்கத்தையும் பள்ளியில் கவனத்தையும் பாதிக்கலாம்.' },
      { fr: 'De plus, à cet âge, il est important de jouer dehors et de parler avec les autres.', ta: 'மேலும், அந்த வயதில் வெளியே விளையாடுவதும் மற்றவர்களுடன் பேசுவதும் முக்கியம்.' },
      { fr: 'Par exemple, mon neveu passait trois heures par jour sur un jeu, et ses notes ont baissé.', ta: 'உதாரணமாக, என் மருமகன் தினமும் மூன்று மணி நேரம் ஒரு விளையாட்டில் செலவிட்டான், அவனுடைய மதிப்பெண்கள் குறைந்தன.' },
      { fr: 'Il est vrai qu’un téléphone peut rassurer les parents, mais un appareil simple, sans internet, suffit.', ta: 'கைபேசி பெற்றோருக்கு நிம்மதி தரலாம் என்பது உண்மைதான், ஆனால் இணையம் இல்லாத எளிய கருவி போதும்.' },
      { fr: 'Pour conclure, je pense qu’il vaut mieux attendre le collège.', ta: 'முடிவாக, நடுநிலைப் பள்ளி வரை காத்திருப்பது நல்லது என்று நினைக்கிறேன்.' }
    ],
    checklist: [
      'என் நிலைப்பாட்டைத் தொடக்கத்திலேயே தெளிவாகச் சொன்னேன்.',
      'குறைந்தது இரண்டு வாதங்களைக் கொடுத்தேன்.',
      'ஒரு உறுதியான எடுத்துக்காட்டைக் கொடுத்தேன்.',
      'எதிர்க் கருத்தைக் குறிப்பிட்டேன் (Il est vrai que…, mais…).',
      'இணைப்புச் சொற்களுடன் ஒழுங்காக முடித்தேன் (Pour conclure).'
    ]
  },
  {
    id: 2,
    title: { fr: 'Régler un problème au magasin', ta: 'கடையில் ஒரு பிரச்சினையைத் தீர்த்தல்' },
    intro: 'ஒரு பொருள் பழுதாக இருக்கும்போது கடையில் மரியாதையாகப் புகார் செய்து, தீர்வைப் பேசிப் பெறப் பழகுங்கள்.',
    task: {
      ta: 'ஒரு வாரத்துக்கு முன் வாங்கிய மின் கெண்டி (bouilloire) வேலை செய்யவில்லை. கடைக்குத் திரும்பிச் சென்று விற்பனையாளரிடம் பேசுங்கள்: பிரச்சினையை விவரியுங்கள், ரசீதைக் காட்டுங்கள், பணத்தைத் திருப்பித் தரக் கேளுங்கள். விற்பனையாளர் மாற்றுப் பொருளை மட்டும் முன்மொழிந்தால், மரியாதையாகப் பேசி ஒரு தீர்வுக்கு வாருங்கள். இது DELF B1 வாய்மொழித் தேர்வின் இரண்டாம் பகுதி போன்ற பாத்திரப் பயிற்சி.',
      fr: 'Votre bouilloire, achetée il y a une semaine, ne fonctionne pas. Au magasin, expliquez le problème, montrez le ticket, demandez un remboursement et négociez une solution.'
    },
    phrases: [
      { fr: 'Bonjour, j’ai un problème avec un produit que j’ai acheté ici.', ta: 'வணக்கம், இங்கே வாங்கிய ஒரு பொருளில் எனக்குப் பிரச்சினை உள்ளது.' },
      { fr: 'Elle ne marche plus depuis hier.', ta: 'நேற்றிலிருந்து அது வேலை செய்யவில்லை.' },
      { fr: 'Voici le ticket de caisse.', ta: 'இதோ பணச்சீட்டு (ரசீது).' },
      { fr: 'Je voudrais être remboursé(e), s’il vous plaît.', ta: 'தயவுசெய்து என் பணத்தைத் திருப்பித் தர வேண்டும்.' },
      { fr: 'Je comprends, mais…', ta: 'புரிகிறது, ஆனால்…' },
      { fr: 'D’accord, dans ce cas, je préfère…', ta: 'சரி, அப்படியானால் நான் … விரும்புகிறேன்.' }
    ],
    model: [
      { fr: 'Bonjour madame. J’ai acheté cette bouilloire ici la semaine dernière, mais elle ne chauffe plus.', ta: 'வணக்கம் அம்மா. கடந்த வாரம் இந்தக் கெண்டியை இங்கே வாங்கினேன், ஆனால் அது சூடாகவில்லை.' },
      { fr: 'Ah, je suis désolée. Vous avez le ticket ?', ta: 'ஓ, மன்னிக்கவும். ரசீது இருக்கிறதா?' },
      { fr: 'Oui, le voici. Je voudrais être remboursé, s’il vous plaît.', ta: 'ஆம், இதோ. தயவுசெய்து பணத்தைத் திருப்பித் தர வேண்டும்.' },
      { fr: 'Nous ne remboursons pas, mais je peux vous l’échanger contre une neuve.', ta: 'நாங்கள் பணம் திருப்பித் தருவதில்லை, ஆனால் புதியதுடன் மாற்றித் தரலாம்.' },
      { fr: 'Je comprends, mais j’ai peur d’avoir le même problème. Vous avez un autre modèle ?', ta: 'புரிகிறது, ஆனால் அதே பிரச்சினை வருமோ என்று பயம். வேறு மாதிரி இருக்கிறதா?' },
      { fr: 'Oui, celui-ci, un peu plus cher, mais je vous le laisse au même prix. — Parfait, merci beaucoup !', ta: 'ஆம், இது, கொஞ்சம் விலை அதிகம், ஆனால் அதே விலைக்குத் தருகிறேன். — அருமை, மிக்க நன்றி!' }
    ],
    checklist: [
      'வணக்கம் சொல்லி, பிரச்சினையைத் தெளிவாக விவரித்தேன்.',
      'எப்போது வாங்கினேன், என்ன நடக்கிறது என்று சொன்னேன் (passé composé, depuis).',
      'என் கோரிக்கையை மரியாதையாக வைத்தேன் (je voudrais…).',
      'மறுப்புக்குப் (négation) பதில் சொல்லி, ஒரு மாற்றுத் தீர்வை முன்மொழிந்தேன்.',
      'கோபப்படாமல், மரியாதையுடன் முடித்தேன்.'
    ]
  },
  {
    id: 3,
    title: { fr: 'Raconter une expérience difficile', ta: 'ஒரு கடினமான அனுபவத்தை விவரித்தல்' },
    intro: 'உங்கள் வாழ்க்கையில் நடந்த ஒரு கடினமான அனுபவத்தையும் அதிலிருந்து நீங்கள் கற்றதையும் கடந்த காலங்களைச் சரியாகப் பயன்படுத்தி விவரியுங்கள்.',
    task: {
      ta: 'நீங்கள் சந்தித்த ஒரு சிரமமான சூழ்நிலையைப் பற்றி இரண்டு நிமிடம் பேசுங்கள் (தொலைந்து போனது, ஒரு முக்கியத் தேர்வு, புதிய வேலையின் முதல் நாள், முதல் நிர்வாக நடைமுறை…). என்ன நடந்தது, எப்படி உணர்ந்தீர்கள், எப்படிச் சமாளித்தீர்கள், என்ன கற்றீர்கள் என்று சொல்லுங்கள். நீங்கள் விரும்பும் அளவுக்கு மட்டும் பகிர்ந்துகொள்ளுங்கள்; கற்பனை அனுபவமும் ஏற்கத்தக்கது.',
      fr: 'Racontez une situation difficile que vous avez vécue (réelle ou imaginaire) : ce qui s’est passé, ce que vous avez ressenti, comment vous avez réagi et ce que vous avez appris.'
    },
    phrases: [
      { fr: 'Je me souviens d’un jour où…', ta: '… நடந்த ஒரு நாள் எனக்கு நினைவிருக்கிறது.' },
      { fr: 'J’étais en train de…, quand soudain…', ta: 'நான் … செய்துகொண்டிருந்தபோது, திடீரென்று…' },
      { fr: 'Je me suis senti(e) perdu(e) / stressé(e).', ta: 'நான் குழம்பிப் போனேன் / பதற்றமாக உணர்ந்தேன்.' },
      { fr: 'Heureusement, quelqu’un m’a aidé(e).', ta: 'அதிர்ஷ்டவசமாக, ஒருவர் எனக்கு உதவினார்.' },
      { fr: 'Finalement, …', ta: 'இறுதியில், …' },
      { fr: 'Cette expérience m’a appris que…', ta: 'இந்த அனுபவம் எனக்கு … என்று கற்றுத் தந்தது.' }
    ],
    model: [
      { fr: 'Je me souviens de mon premier jour dans une nouvelle entreprise, il y a deux ans.', ta: 'இரண்டு ஆண்டுகளுக்கு முன், ஒரு புதிய நிறுவனத்தில் என் முதல் நாள் எனக்கு நினைவிருக்கிறது.' },
      { fr: 'J’étais très stressé, parce que je ne comprenais pas bien les consignes en français.', ta: 'பிரெஞ்சில் சொல்லப்பட்ட அறிவுறுத்தல்கள் சரியாகப் புரியாததால் நான் மிகவும் பதற்றமாக இருந்தேன்.' },
      { fr: 'Le matin, j’ai fait une erreur dans une commande, et mon chef s’est énervé.', ta: 'காலையில் ஓர் ஆர்டரில் தவறு செய்தேன், என் மேலாளர் கோபமடைந்தார்.' },
      { fr: 'Heureusement, une collègue m’a expliqué calmement le fonctionnement du service.', ta: 'அதிர்ஷ்டவசமாக, ஒரு சக ஊழியை பிரிவின் செயல்முறையை அமைதியாக விளக்கினார்.' },
      { fr: 'Finalement, à la fin de la semaine, je me sentais beaucoup plus à l’aise.', ta: 'இறுதியில், வார இறுதியில் நான் மிகவும் இயல்பாக உணர்ந்தேன்.' },
      { fr: 'Cette expérience m’a appris qu’il ne faut pas avoir peur de poser des questions.', ta: 'கேள்விகள் கேட்கப் பயப்படக்கூடாது என்று இந்த அனுபவம் எனக்குக் கற்றுத் தந்தது.' }
    ],
    checklist: [
      'சூழலை imparfait-இல் விவரித்தேன் (j’étais, je ne comprenais pas).',
      'நிகழ்வுகளை passé composé-இல் சொன்னேன் (j’ai fait, elle m’a expliqué).',
      'என் உணர்வுகளைச் சொன்னேன்.',
      'நிகழ்வுகளை இணைப்புச் சொற்களுடன் வரிசைப்படுத்தினேன் (soudain, heureusement, finalement).',
      'கற்ற பாடத்துடன் முடித்தேன்.'
    ]
  },
  {
    id: 4,
    title: { fr: 'Présenter une fête de son pays', ta: 'உங்கள் நாட்டின் ஒரு திருவிழாவை அறிமுகப்படுத்துதல்' },
    intro: 'உங்கள் பண்பாட்டின் ஒரு திருவிழாவைப் பிரெஞ்சு மொழி பேசும் ஒருவருக்கு அறிமுகப்படுத்தி விளக்குங்கள்: பொருள், மரபுகள், உணவு, உங்கள் நினைவுகள்.',
    task: {
      ta: 'உங்கள் பிரெஞ்சு சக ஊழியர்கள் தீபாவளி அல்லது தமிழ்ப் புத்தாண்டு பற்றி அறிய விரும்புகிறார்கள். இரண்டு நிமிடம் அதை அறிமுகப்படுத்துங்கள்: எப்போது, ஏன் கொண்டாடப்படுகிறது, என்ன மரபுகள், என்ன உணவுகள், நீங்கள் அதை எப்படிக் கொண்டாடுகிறீர்கள். செயப்பாட்டு வினையையும் "on" ஐயும் பயன்படுத்துங்கள்.',
      fr: 'Présentez à des collègues français une fête de votre culture (Deepavali, Nouvel An tamoul…) : date, sens, traditions, plats, et comment vous la fêtez.'
    },
    phrases: [
      { fr: 'Cette fête a lieu en… / au mois de…', ta: 'இந்தத் திருவிழா … மாதத்தில் நடைபெறுகிறது.' },
      { fr: 'Elle symbolise…', ta: 'அது … ஐக் குறிக்கிறது.' },
      { fr: 'Ce jour-là, on…', ta: 'அன்று நாம் (மக்கள்) …' },
      { fr: 'On prépare des plats comme…', ta: '… போன்ற உணவுகளைத் தயாரிக்கிறோம்.' },
      { fr: 'Les maisons sont décorées de…', ta: 'வீடுகள் … ஆல் அலங்கரிக்கப்படுகின்றன.' },
      { fr: 'Pour moi, c’est surtout un moment de…', ta: 'என்னைப் பொறுத்தவரை, இது முக்கியமாக … இன் நேரம்.' }
    ],
    model: [
      { fr: 'Je voudrais vous présenter Deepavali, la fête des lumières.', ta: 'ஒளியின் திருவிழாவான தீபாவளியை உங்களுக்கு அறிமுகப்படுத்த விரும்புகிறேன்.' },
      { fr: 'Elle a lieu en octobre ou en novembre, selon le calendrier lunaire.', ta: 'சந்திர நாட்காட்டியைப் பொறுத்து அது அக்டோபர் அல்லது நவம்பரில் நடைபெறுகிறது.' },
      { fr: 'Elle symbolise la victoire de la lumière sur l’obscurité.', ta: 'அது இருளின் மீது ஒளியின் வெற்றியைக் குறிக்கிறது.' },
      { fr: 'Ce jour-là, on se lève tôt, on porte des vêtements neufs et les maisons sont décorées de petites lampes.', ta: 'அன்று சீக்கிரம் எழுந்து, புதிய ஆடைகள் அணிகிறோம், வீடுகள் சிறிய விளக்குகளால் அலங்கரிக்கப்படுகின்றன.' },
      { fr: 'On prépare beaucoup de sucreries, comme les laddous, et on les partage avec les voisins.', ta: 'லட்டு போன்ற நிறைய இனிப்புகளைத் தயாரித்து, அண்டை வீட்டாருடன் பகிர்ந்துகொள்கிறோம்.' },
      { fr: 'Ici, en France, nous la fêtons entre amis : pour moi, c’est surtout un moment de partage.', ta: 'இங்கே பிரான்சில், நண்பர்களுடன் கொண்டாடுகிறோம்: எனக்கு இது முக்கியமாகப் பகிர்வின் நேரம்.' }
    ],
    checklist: [
      'திருவிழாவின் பெயர், காலம், பொருளைச் சொன்னேன்.',
      'குறைந்தது மூன்று மரபுகளை விவரித்தேன்.',
      'பொதுவான வழக்கங்களுக்கு "on" பயன்படுத்தினேன்.',
      'ஒரு செயப்பாட்டு வினையைப் பயன்படுத்தினேன் (les maisons sont décorées).',
      'என் தனிப்பட்ட அனுபவம் அல்லது உணர்வுடன் முடித்தேன்.'
    ]
  },
  {
    id: 5,
    title: { fr: 'L’entretien d’embauche', ta: 'வேலை நேர்காணல்' },
    intro: 'வேலை நேர்காணலில் உங்களை அறிமுகப்படுத்தி, அனுபவம், திறன்கள், உந்துதல் ஆகியவற்றைப் பற்றிய கேள்விகளுக்குப் பதிலளிக்கப் பழகுங்கள்.',
    task: {
      ta: 'ஒரு பல்பொருள் அங்காடியில் விற்பனையாளர் வேலைக்கு நேர்காணலில் இருக்கிறீர்கள். நேர்காணல் செய்பவரின் மூன்று கேள்விகளுக்குப் பதிலளியுங்கள்: "உங்களைப் பற்றிச் சொல்லுங்கள்", "ஏன் இந்த வேலை?", "உங்கள் பலங்களும் பலவீனங்களும் என்ன?". "vous" பயன்படுத்துங்கள், எடுத்துக்காட்டுகளுடன் பதில் சொல்லுங்கள்.',
      fr: 'Entretien pour un poste de vendeur / vendeuse : répondez à « Présentez-vous », « Pourquoi ce poste ? » et « Quelles sont vos qualités et vos défauts ? ».'
    },
    phrases: [
      { fr: 'J’ai … ans d’expérience dans…', ta: '… துறையில் எனக்கு … ஆண்டு அனுபவம் உண்டு.' },
      { fr: 'J’ai travaillé comme… chez…', ta: '… நிறுவனத்தில் … ஆக வேலை செய்தேன்.' },
      { fr: 'Ce poste m’intéresse parce que…', ta: '… என்பதால் இந்த வேலை எனக்கு ஆர்வமாக உள்ளது.' },
      { fr: 'Je suis quelqu’un de sérieux / ponctuel / souriant.', ta: 'நான் பொறுப்பான / நேரம் தவறாத / புன்னகையுள்ள நபர்.' },
      { fr: 'Mon point faible, c’est…, mais je travaille dessus.', ta: 'என் பலவீனம் …, ஆனால் அதைச் சரிசெய்ய முயல்கிறேன்.' },
      { fr: 'Je suis disponible à partir du…', ta: '… முதல் நான் தயாராக இருக்கிறேன்.' }
    ],
    model: [
      { fr: 'Je m’appelle Priya, j’ai vingt-huit ans et j’habite en France depuis quatre ans.', ta: 'என் பெயர் பிரியா, எனக்கு இருபத்தெட்டு வயது, நான்கு ஆண்டுகளாகப் பிரான்சில் வசிக்கிறேன்.' },
      { fr: 'J’ai travaillé deux ans comme caissière dans une supérette, où j’accueillais les clients.', ta: 'ஒரு சிறிய கடையில் இரண்டு ஆண்டுகள் காசாளராக வேலை செய்தேன், அங்கே வாடிக்கையாளர்களை வரவேற்றேன்.' },
      { fr: 'Ce poste m’intéresse parce que j’aime le contact avec les gens et le travail en équipe.', ta: 'மக்களுடன் பழகுவதும் குழுவாக வேலை செய்வதும் பிடிக்கும் என்பதால் இந்த வேலை எனக்கு ஆர்வமாக உள்ளது.' },
      { fr: 'Je suis ponctuelle et patiente ; par exemple, je n’ai jamais été en retard en deux ans.', ta: 'நான் நேரம் தவறாதவள், பொறுமையானவள்; உதாரணமாக, இரண்டு ஆண்டுகளில் ஒருமுறை கூடத் தாமதமாக வந்ததில்லை.' },
      { fr: 'Mon point faible, c’est que je parle encore un peu lentement, mais je prends des cours de français.', ta: 'என் பலவீனம், நான் இன்னும் கொஞ்சம் மெதுவாகப் பேசுகிறேன், ஆனால் பிரெஞ்சு வகுப்புகளுக்குச் செல்கிறேன்.' },
      { fr: 'Je suis disponible à partir du 1er février.', ta: 'பிப்ரவரி 1 முதல் நான் தயாராக இருக்கிறேன்.' }
    ],
    checklist: [
      'என் அனுபவத்தை passé composé மற்றும் imparfait கொண்டு விவரித்தேன்.',
      'இந்த வேலையில் ஏன் ஆர்வம் என்று காரணத்துடன் சொன்னேன்.',
      'ஒரு பலத்தை ஓர் உறுதியான எடுத்துக்காட்டுடன் நிரூபித்தேன்.',
      'ஒரு பலவீனத்தை நேர்மறையாக முன்வைத்தேன்.',
      'முழுவதும் "vous" பயன்படுத்தி, மரியாதையான நடையில் பேசினேன்.'
    ]
  },
  {
    id: 6,
    title: { fr: 'Comparer deux modes de vie', ta: 'இரண்டு வாழ்க்கை முறைகளை ஒப்பிடுதல்' },
    intro: 'உங்கள் பிறந்த நாட்டின் வாழ்க்கையையும் பிரான்சின் வாழ்க்கையையும் ஒப்பீட்டுச் சொற்களுடன் ஒப்பிட்டு, உங்கள் தனிப்பட்ட கருத்தைச் சொல்லப் பழகுங்கள்.',
    task: {
      ta: 'ஒரு வானொலி நிகழ்ச்சி புலம்பெயர்ந்தோரிடம் கேட்கிறது: « உங்கள் நாட்டின் வாழ்க்கைக்கும் பிரான்சின் வாழ்க்கைக்கும் என்ன வேறுபாடு? » இரண்டு நிமிடம் பேசுங்கள்: குறைந்தது மூன்று துறைகளை ஒப்பிடுங்கள் (குடும்பம், வேலை, உணவு, நேரம்…), உங்களுக்கு எது பிடிக்கும், எதை இழந்ததாக உணர்கிறீர்கள் என்று சொல்லுங்கள்.',
      fr: 'Une émission de radio interroge des immigrés : « Quelles différences entre la vie dans votre pays et en France ? » Comparez au moins trois domaines (famille, travail, nourriture, rapport au temps…) et dites ce que vous appréciez et ce qui vous manque.'
    },
    phrases: [
      { fr: 'Au Sri Lanka, …, alors qu’en France…', ta: 'இலங்கையில் …, ஆனால் பிரான்சில் …' },
      { fr: 'Les gens sont plus / moins… qu’en…', ta: '… ஐ விட மக்கள் அதிகம் / குறைவாக …' },
      { fr: 'Contrairement à…, …', ta: '… க்கு மாறாக, …' },
      { fr: 'Ce qui me manque le plus, c’est…', ta: 'நான் மிகவும் இழந்ததாக உணர்வது …' },
      { fr: 'En revanche, j’apprécie beaucoup…', ta: 'மறுபுறம், … எனக்கு மிகவும் பிடிக்கும்.' },
      { fr: 'Finalement, je dirais que…', ta: 'இறுதியாக, … என்று சொல்வேன்.' }
    ],
    model: [
      { fr: 'Je vis en France depuis huit ans, et j’ai remarqué beaucoup de différences.', ta: 'எட்டு ஆண்டுகளாகப் பிரான்சில் வாழ்கிறேன், பல வேறுபாடுகளைக் கவனித்துள்ளேன்.' },
      { fr: 'D’abord la famille : au Sri Lanka, on vit souvent avec les grands-parents, alors qu’en France, chacun a son appartement.', ta: 'முதலில் குடும்பம்: இலங்கையில் பெரும்பாலும் தாத்தா பாட்டியுடன் வாழ்கிறோம், ஆனால் பிரான்சில் ஒவ்வொருவருக்கும் தனி வீடு.' },
      { fr: 'Ensuite le temps : ici, les gens sont plus ponctuels, tout est organisé à l’avance.', ta: 'அடுத்து நேரம்: இங்கே மக்கள் அதிக நேரந்தவறாமை கொண்டவர்கள், எல்லாம் முன்கூட்டியே ஒழுங்கமைக்கப்படுகிறது.' },
      { fr: 'Contrairement à mon pays, on mange moins épicé, mais on passe plus de temps à table.', ta: 'என் நாட்டுக்கு மாறாக, குறைவான காரத்துடன் சாப்பிடுகிறார்கள், ஆனால் மேசையில் அதிக நேரம் செலவிடுகிறார்கள்.' },
      { fr: 'Ce qui me manque le plus, c’est la chaleur des fêtes de quartier. En revanche, j’apprécie beaucoup la sécurité sociale et les écoles gratuites.', ta: 'நான் மிகவும் இழந்ததாக உணர்வது பகுதித் திருவிழாக்களின் உற்சாகம். மறுபுறம், சமூகப் பாதுகாப்பும் இலவசப் பள்ளிகளும் எனக்கு மிகவும் பிடிக்கும்.' },
      { fr: 'Finalement, je dirais que j’essaie de garder le meilleur des deux cultures.', ta: 'இறுதியாக, இரண்டு கலாசாரங்களின் சிறந்தவற்றையும் வைத்துக்கொள்ள முயல்கிறேன் என்று சொல்வேன்.' }
    ],
    checklist: [
      'குறைந்தது மூன்று துறைகளை ஒப்பிட்டேன்.',
      'ஒப்பீட்டுச் சொற்களைப் பயன்படுத்தினேன் (plus… que, moins… que, alors que, contrairement à).',
      'உறுதியான உதாரணங்களைத் தந்தேன்.',
      'எனக்குப் பிடித்ததையும் இழந்ததையும் சொன்னேன் (ce qui me manque).',
      'ஒரு தனிப்பட்ட முடிவுடன் முடித்தேன்.'
    ]
  },
  {
    id: 7,
    title: { fr: 'Raconter un film ou un livre', ta: 'ஒரு திரைப்படம் அல்லது நூலை விவரித்தல்' },
    intro: 'நீங்கள் பார்த்த ஒரு திரைப்படத்தின் அல்லது படித்த ஒரு நூலின் கதையைச் சுருக்கி, உங்கள் கருத்தைக் காரணங்களுடன் சொல்லப் பழகுங்கள்.',
    task: {
      ta: 'ஒரு நண்பர் நல்ல திரைப்படம் அல்லது நூல் பரிந்துரைக்கச் சொல்கிறார். இரண்டு நிமிடம் பேசுங்கள்: தலைப்பு, வகை, கதையின் சுருக்கம் (முடிவைச் சொல்லாமல்), உங்களுக்குப் பிடித்தது, பிடிக்காதது, யாருக்குப் பரிந்துரைக்கிறீர்கள்.',
      fr: 'Un ami vous demande de lui conseiller un film ou un livre. Présentez le titre et le genre, résumez l’histoire sans dévoiler la fin, donnez votre avis argumenté et dites à qui vous le recommandez.'
    },
    phrases: [
      { fr: 'C’est un film / un roman qui raconte l’histoire de…', ta: 'இது … இன் கதையைச் சொல்லும் ஒரு திரைப்படம் / நாவல்.' },
      { fr: 'Au début, … Puis… Mais un jour, …', ta: 'தொடக்கத்தில் … பிறகு … ஆனால் ஒரு நாள் …' },
      { fr: 'Je ne vais pas vous raconter la fin !', ta: 'முடிவைச் சொல்லப் போவதில்லை!' },
      { fr: 'Ce que j’ai beaucoup aimé, c’est…', ta: 'எனக்கு மிகவும் பிடித்தது …' },
      { fr: 'Le seul défaut, à mon avis, c’est…', ta: 'என் கருத்தில், ஒரே குறை …' },
      { fr: 'Je le conseille à tous ceux qui…', ta: '… அனைவருக்கும் இதைப் பரிந்துரைக்கிறேன்.' }
    ],
    model: [
      { fr: 'Je te conseille « Le Petit Prince », un court roman d’Antoine de Saint-Exupéry.', ta: 'அந்துவான் து செந்த்-எக்சுபெரியின் சிறு நாவலான « குட்டி இளவரசன் » ஐப் பரிந்துரைக்கிறேன்.' },
      { fr: 'C’est l’histoire d’un pilote dont l’avion tombe en panne dans le désert.', ta: 'பாலைவனத்தில் விமானம் பழுதான ஒரு விமானியின் கதை இது.' },
      { fr: 'Là, il rencontre un petit garçon qui vient d’une autre planète et qui lui raconte ses voyages.', ta: 'அங்கே வேறொரு கோளிலிருந்து வந்த ஒரு சிறுவனைச் சந்திக்கிறான், அவன் தன் பயணங்களைச் சொல்கிறான்.' },
      { fr: 'Je ne vais pas te raconter la fin ! Ce que j’ai beaucoup aimé, c’est que le livre parle d’amitié avec des mots très simples.', ta: 'முடிவைச் சொல்லப் போவதில்லை! எனக்கு மிகவும் பிடித்தது, இந்த நூல் மிக எளிய சொற்களில் நட்பைப் பற்றிப் பேசுவது.' },
      { fr: 'Le seul défaut, à mon avis, c’est que certains passages sont un peu tristes.', ta: 'என் கருத்தில், ஒரே குறை, சில பகுதிகள் சற்று சோகமானவை.' },
      { fr: 'Je le conseille à tous ceux qui apprennent le français : il existe même en tamoul !', ta: 'பிரெஞ்சு கற்கும் அனைவருக்கும் பரிந்துரைக்கிறேன்: இது தமிழிலும் உள்ளது!' }
    ],
    checklist: [
      'தலைப்பையும் வகையையும் சொன்னேன்.',
      'கதையை நிகழ்காலத்தில், ஒழுங்காகச் சுருக்கினேன் (au début, puis, mais un jour).',
      'முடிவைச் சொல்லவில்லை.',
      'பிடித்ததையும் ஒரு குறையையும் காரணங்களுடன் சொன்னேன்.',
      'யாருக்குப் பரிந்துரைக்கிறேன் என்று சொன்னேன்.'
    ]
  },
  {
    id: 8,
    title: { fr: 'Présenter son projet professionnel', ta: 'உங்கள் தொழில் திட்டத்தை முன்வைத்தல்' },
    intro: 'உங்கள் தொழில் திட்டம், அதன் காரணங்கள், ஏற்கனவே எடுத்த நடவடிக்கைகள், அடுத்த படிகள் ஆகியவற்றை ஒரு ஆலோசகருக்கு ஒழுங்காக விளக்கப் பழகுங்கள்.',
    task: {
      ta: 'வேலைவாய்ப்பு மையத்தில் ஒரு ஆலோசகர் உங்கள் தொழில் திட்டத்தைப் பற்றிக் கேட்கிறார். இரண்டு நிமிடம் பேசுங்கள்: நீங்கள் என்ன செய்ய விரும்புகிறீர்கள், ஏன், உங்கள் பலங்கள், ஏற்கனவே என்ன செய்தீர்கள், உங்களுக்கு என்ன உதவி தேவை.',
      fr: 'Un conseiller France Travail vous interroge sur votre projet professionnel. Expliquez ce que vous voulez faire, pourquoi, vos atouts, ce que vous avez déjà fait et l’aide dont vous avez besoin.'
    },
    phrases: [
      { fr: 'Mon projet, c’est de devenir…', ta: 'என் திட்டம் … ஆவது.' },
      { fr: 'J’ai choisi ce métier parce que…', ta: '… என்பதால் இந்தத் தொழிலைத் தேர்ந்தெடுத்தேன்.' },
      { fr: 'Je pense avoir les qualités nécessaires : …', ta: 'தேவையான குணங்கள் என்னிடம் உள்ளன என்று நினைக்கிறேன்: …' },
      { fr: 'J’ai déjà… / Je me suis renseigné(e) sur…', ta: 'நான் ஏற்கனவே … / … பற்றித் தகவல் சேகரித்தேன்.' },
      { fr: 'Ce qui me manque encore, c’est…', ta: 'இன்னும் எனக்குக் குறைவாக இருப்பது …' },
      { fr: 'J’aurais besoin de…', ta: 'எனக்கு … தேவைப்படும்.' }
    ],
    model: [
      { fr: 'Mon projet, c’est de devenir aide-soignante dans un hôpital.', ta: 'என் திட்டம் ஒரு மருத்துவமனையில் நோயாளர் உதவியாளர் ஆவது.' },
      { fr: 'J’ai choisi ce métier parce que j’ai longtemps aidé ma grand-mère malade, et j’ai aimé prendre soin d’elle.', ta: 'நோயுற்ற என் பாட்டியை நீண்ட காலம் கவனித்தேன், அவரைப் பராமரிப்பது எனக்குப் பிடித்திருந்தது; அதனால் இந்தத் தொழிலைத் தேர்ந்தெடுத்தேன்.' },
      { fr: 'Je pense avoir les qualités nécessaires : je suis patiente, calme et je supporte bien le travail de nuit.', ta: 'தேவையான குணங்கள் என்னிடம் உள்ளன: பொறுமை, அமைதி, இரவு வேலையையும் தாங்குவேன்.' },
      { fr: 'Je me suis déjà renseignée sur la formation, qui dure environ un an, et j’ai fait un stage de deux semaines dans une maison de retraite.', ta: 'சுமார் ஓராண்டு நீடிக்கும் பயிற்சி பற்றி ஏற்கனவே தகவல் சேகரித்தேன், ஒரு முதியோர் இல்லத்தில் இரண்டு வாரப் பயிற்சியும் செய்தேன்.' },
      { fr: 'Ce qui me manque encore, c’est un meilleur niveau à l’écrit, pour les dossiers des patients.', ta: 'இன்னும் குறைவாக இருப்பது, நோயாளர் கோப்புகளுக்கான சிறந்த எழுத்துத் திறன்.' },
      { fr: 'J’aurais besoin d’un financement pour la formation et d’un cours de français écrit.', ta: 'பயிற்சிக்கு நிதியுதவியும், எழுத்துப் பிரெஞ்சு வகுப்பும் எனக்குத் தேவைப்படும்.' }
    ],
    checklist: [
      'என் திட்டத்தைத் தொடக்கத்திலேயே தெளிவாகச் சொன்னேன்.',
      'தனிப்பட்ட அனுபவத்துடன் காரணத்தை விளக்கினேன்.',
      'என் குணங்களையும் திறன்களையும் சொன்னேன்.',
      'ஏற்கனவே எடுத்த நடவடிக்கைகளைச் சொன்னேன் (passé composé).',
      'conditionnel-இல் எனக்குத் தேவையான உதவியைக் கேட்டேன் (j’aurais besoin de).'
    ]
  },
  {
    id: 9,
    title: { fr: 'Conseiller un nouvel arrivant', ta: 'புதிதாக வந்தவருக்கு வழிகாட்டுதல்' },
    intro: 'பிரான்சுக்குப் புதிதாக வந்த ஒருவருக்கு நிர்வாக நடைமுறைகள், வீடு, வேலை, மொழி பற்றி ஒழுங்கான, முன்னுரிமையுடைய அறிவுரைகள் கூறப் பழகுங்கள்.',
    task: {
      ta: 'உங்கள் சங்கம் புதிதாக வந்த தமிழ்க் குடும்பங்களுக்கு ஒரு கூட்டம் நடத்துகிறது. இரண்டு நிமிடம் பேசுங்கள்: முதல் மாதங்களில் செய்ய வேண்டிய மூன்று அல்லது நான்கு முக்கியமான விஷயங்களை முன்னுரிமை வரிசையில் விளக்குங்கள், தவிர்க்க வேண்டிய ஒரு தவறைச் சொல்லுங்கள்.',
      fr: 'Votre association accueille des familles tamoules nouvellement arrivées. Expliquez, par ordre de priorité, trois ou quatre démarches essentielles des premiers mois et signalez une erreur à éviter.'
    },
    phrases: [
      { fr: 'La première chose à faire, c’est…', ta: 'முதலில் செய்ய வேண்டியது …' },
      { fr: 'Il est indispensable de…', ta: '… செய்வது இன்றியமையாதது.' },
      { fr: 'Je vous conseille de…', ta: '… செய்யுமாறு உங்களுக்கு அறிவுறுத்துகிறேன்.' },
      { fr: 'N’oubliez pas de…', ta: '… செய்ய மறக்காதீர்கள்.' },
      { fr: 'Surtout, évitez de…', ta: 'முக்கியமாக, … செய்வதைத் தவிருங்கள்.' },
      { fr: 'Si vous avez des questions, n’hésitez pas à…', ta: 'உங்களுக்குக் கேள்விகள் இருந்தால், … தயங்காதீர்கள்.' }
    ],
    model: [
      { fr: 'Bienvenue à tous ! Je vais vous donner quelques conseils, par ordre d’importance.', ta: 'அனைவருக்கும் வரவேற்பு! முக்கியத்துவ வரிசையில் சில அறிவுரைகள் தருகிறேன்.' },
      { fr: 'La première chose à faire, c’est de demander votre carte Vitale, pour être remboursés chez le médecin.', ta: 'முதலில் செய்ய வேண்டியது, மருத்துவச் செலவுகள் திருப்பித் தரப்பட உங்கள் சுகாதார அட்டையைக் கேட்பது.' },
      { fr: 'Ensuite, il est indispensable d’inscrire vos enfants à l’école : c’est obligatoire dès trois ans.', ta: 'அடுத்து, உங்கள் பிள்ளைகளைப் பள்ளியில் சேர்ப்பது இன்றியமையாதது: மூன்று வயது முதல் அது கட்டாயம்.' },
      { fr: 'Je vous conseille aussi de vous inscrire à un cours de français, même si vous travaillez déjà.', ta: 'நீங்கள் ஏற்கனவே வேலை செய்தாலும், ஒரு பிரெஞ்சு வகுப்பில் சேருமாறும் அறிவுறுத்துகிறேன்.' },
      { fr: 'N’oubliez pas de garder une copie de tous vos papiers. Surtout, évitez de signer un document que vous ne comprenez pas.', ta: 'உங்கள் எல்லா ஆவணங்களின் நகலையும் வைத்திருக்க மறக்காதீர்கள். முக்கியமாக, புரியாத ஆவணத்தில் கையெழுத்திடுவதைத் தவிருங்கள்.' },
      { fr: 'Si vous avez des questions, n’hésitez pas à venir à notre permanence le mercredi.', ta: 'கேள்விகள் இருந்தால், புதன்கிழமை எங்கள் உதவி நேரத்துக்கு வரத் தயங்காதீர்கள்.' }
    ],
    checklist: [
      'என் உரையை அறிமுகப்படுத்தி, அதன் அமைப்பை அறிவித்தேன்.',
      'அறிவுரைகளை முன்னுரிமை வரிசையில் சொன்னேன்.',
      'ஒவ்வோர் அறிவுரைக்கும் ஒரு காரணம் தந்தேன்.',
      'பல்வேறு வடிவங்களைப் பயன்படுத்தினேன் (il est indispensable de, je vous conseille de, n’oubliez pas de).',
      'தவிர்க்க வேண்டிய ஒரு தவறைச் சொல்லி, உதவி வழங்கி முடித்தேன்.'
    ]
  },
  {
    id: 10,
    title: { fr: 'Débattre : vivre en ville ou à la campagne ?', ta: 'விவாதம்: நகரத்திலா, கிராமத்திலா வாழ்வது?' },
    intro: 'ஓர் உரையாடலில் உங்கள் கருத்தைச் சொல்லவும், மற்றவரின் வாதத்துக்குப் பதில் சொல்லவும், ஒரு சமரசத்தை முன்மொழியவும் பழகுங்கள்.',
    task: {
      ta: 'உங்கள் துணைவர் நகரத்தை விட்டுக் கிராமப்புறத்தில் வாழ விரும்புகிறார். நீங்கள் தயங்குகிறீர்கள். உரையாடலில் உங்கள் பங்கைப் பேசுங்கள்: அவருடைய வாதத்தை ஏற்றுக்கொள்ளுங்கள், உங்கள் இரண்டு வாதங்களைச் சொல்லுங்கள், ஒரு கேள்வி கேளுங்கள், ஒரு சமரசத்தை முன்மொழியுங்கள்.',
      fr: 'Votre conjoint veut quitter la ville pour vivre à la campagne. Vous hésitez. Jouez votre rôle dans la discussion : reconnaissez son argument, donnez deux arguments, posez une question et proposez un compromis.'
    },
    phrases: [
      { fr: 'Je comprends ton point de vue, mais…', ta: 'உன் கண்ணோட்டம் புரிகிறது, ஆனால் …' },
      { fr: 'Tu as raison sur un point : …', ta: 'ஒரு விஷயத்தில் நீ சொல்வது சரி: …' },
      { fr: 'Par contre, je crains que…', ta: 'மாறாக, … என்று நான் அஞ்சுகிறேன்.' },
      { fr: 'Et comment on ferait pour… ?', ta: '… க்கு நாம் எப்படிச் செய்வோம்?' },
      { fr: 'Et si on… ?', ta: 'நாம் … செய்தால் என்ன? (முன்மொழிவு)' },
      { fr: 'Ce serait un bon compromis.', ta: 'அது ஒரு நல்ல சமரசமாக இருக்கும்.' }
    ],
    model: [
      { fr: 'Je comprends ton point de vue, et tu as raison sur un point : ici, le loyer est trop cher et il y a trop de bruit.', ta: 'உன் கண்ணோட்டம் புரிகிறது, ஒரு விஷயத்தில் நீ சொல்வது சரி: இங்கே வாடகை அதிகம், சத்தமும் அதிகம்.' },
      { fr: 'Par contre, je crains qu’on se sente isolés, loin de nos amis et du temple.', ta: 'மாறாக, நண்பர்களிடமிருந்தும் கோயிலிலிருந்தும் தொலைவில் தனிமைப்படுவோம் என்று அஞ்சுகிறேன்.' },
      { fr: 'Et puis, à la campagne, il faut une voiture pour tout : les courses, l’école, le médecin.', ta: 'மேலும், கிராமத்தில் எல்லாவற்றுக்கும் கார் தேவை: கடை, பள்ளி, மருத்துவர்.' },
      { fr: 'Et comment on ferait pour le travail ? Je ne veux pas passer trois heures par jour dans les transports.', ta: 'வேலைக்கு நாம் எப்படிச் செய்வோம்? ஒரு நாளில் மூன்று மணி நேரம் பயணத்தில் கழிக்க நான் விரும்பவில்லை.' },
      { fr: 'Et si on cherchait une maison dans une petite ville, avec une gare ?', ta: 'தொடர்வண்டி நிலையம் உள்ள ஒரு சிறு நகரில் வீடு தேடினால் என்ன?' },
      { fr: 'On aurait un jardin pour les enfants, mais on garderait les commerces. Ce serait un bon compromis, non ?', ta: 'பிள்ளைகளுக்குத் தோட்டம் இருக்கும், கடைகளும் அருகில் இருக்கும். அது ஒரு நல்ல சமரசம், இல்லையா?' }
    ],
    checklist: [
      'மற்றவரின் வாதத்தை ஏற்றுக்கொண்டு தொடங்கினேன் (tu as raison sur un point).',
      'என் கவலைகளை இரண்டு வாதங்களுடன் சொன்னேன் (je crains que + subjonctif).',
      'ஒரு நடைமுறைக் கேள்வி கேட்டேன்.',
      'si + imparfait பயன்படுத்தி ஒரு தீர்வை முன்மொழிந்தேன் (Et si on cherchait…).',
      'conditionnel-இல் சமரசத்தின் விளைவுகளைச் சொன்னேன் (on aurait, on garderait).'
    ]
  }
];

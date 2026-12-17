// Unités de production orale A2 (auto-évaluées, non notées). BROUILLON : à faire relire par un
// enseignant de FLE tamoulophone. Format : voir ../../skill-catalog.js.
export default [
  {
    id: 1,
    title: { fr: 'Raconter un voyage', ta: 'ஒரு பயணத்தை விவரித்தல்' },
    intro: 'நீங்கள் மேற்கொண்ட ஒரு பயணத்தைப் பற்றிக் கடந்த காலத்தில் பேசுங்கள்: எங்கே, எப்போது, யாருடன், என்ன செய்தீர்கள், எப்படி இருந்தது.',
    task: {
      ta: 'நீங்கள் மேற்கொண்ட ஒரு பயணம் அல்லது விடுமுறையை ஒன்றரை நிமிடம் விவரியுங்கள். முடிந்த செயல்களுக்கு passé composé, விவரணைக்கு imparfait பயன்படுத்துங்கள். இறுதியில் உங்கள் கருத்தைச் சொல்லுங்கள்.',
      fr: 'Racontez un voyage ou des vacances : où, quand, avec qui, ce que vous avez fait, comment c’était.'
    },
    phrases: [
      { fr: 'L’année dernière, je suis allé(e) à…', ta: 'கடந்த ஆண்டு நான் … போனேன்.' },
      { fr: 'J’y suis resté(e) deux semaines.', ta: 'அங்கே இரண்டு வாரங்கள் இருந்தேன்.' },
      { fr: 'Il faisait chaud et il y avait beaucoup de monde.', ta: 'வெப்பமாக இருந்தது, நிறைய மக்கள் இருந்தனர்.' },
      { fr: 'Nous avons visité…', ta: 'நாங்கள் … பார்வையிட்டோம்.' },
      { fr: 'Ce que j’ai préféré, c’est…', ta: 'எனக்கு மிகவும் பிடித்தது…' },
      { fr: 'C’était un voyage inoubliable.', ta: 'அது மறக்க முடியாத பயணம்.' }
    ],
    model: [
      { fr: 'L’été dernier, je suis allé au Sri Lanka avec ma famille.', ta: 'கடந்த கோடையில் என் குடும்பத்துடன் இலங்கை சென்றேன்.' },
      { fr: 'Nous y sommes restés trois semaines.', ta: 'அங்கே மூன்று வாரங்கள் இருந்தோம்.' },
      { fr: 'Il faisait très chaud, mais il y avait souvent de la pluie le soir.', ta: 'மிகவும் வெப்பமாக இருந்தது, ஆனால் மாலையில் அடிக்கடி மழை பெய்தது.' },
      { fr: 'Nous avons visité Kandy et nous avons vu le temple de la Dent.', ta: 'கண்டியைப் பார்வையிட்டு, தலதா மாளிகையைப் பார்த்தோம்.' },
      { fr: 'Ce que j’ai préféré, c’est la plage de Trincomalee.', ta: 'எனக்கு மிகவும் பிடித்தது திருகோணமலைக் கடற்கரை.' },
      { fr: 'C’était un voyage inoubliable, et je veux y retourner.', ta: 'அது மறக்க முடியாத பயணம், மீண்டும் அங்கே போக விரும்புகிறேன்.' }
    ],
    checklist: [
      'எங்கே, எப்போது, யாருடன் என்று சொன்னேன்.',
      'முடிந்த செயல்களுக்கு passé composé பயன்படுத்தினேன் (nous avons visité).',
      'விவரணைக்கு imparfait பயன்படுத்தினேன் (il faisait, il y avait).',
      'இயக்க வினைகளுக்கு être பயன்படுத்தினேன் (je suis allé(e)).',
      'என் கருத்துடன் முடித்தேன்.'
    ]
  },
  {
    id: 2,
    title: { fr: 'Chez le médecin', ta: 'மருத்துவரிடம்' },
    intro: 'மருத்துவரிடம் உங்கள் உடல்நிலையை விவரித்து, அவருடைய கேள்விகளுக்குப் பதிலளித்து, அறிவுரையைப் புரிந்துகொள்ளப் பழகுங்கள்.',
    task: {
      ta: 'உங்களுக்கு இரண்டு நாட்களாகக் காய்ச்சலும் தொண்டை வலியும் உள்ளன. மருத்துவரிடம் உங்கள் அறிகுறிகளை விவரியுங்கள்: எங்கே வலிக்கிறது, எப்போதிலிருந்து, என்ன மருந்து எடுத்தீர்கள். மருத்துவரின் பாத்திரத்தையும் நீங்களே பேசிப் பழகலாம். இது மொழிப் பயிற்சி மட்டுமே, மருத்துவ ஆலோசனை அல்ல.',
      fr: 'Chez le médecin : décrivez vos symptômes (douleur, depuis quand, médicaments pris) et répondez à ses questions.'
    },
    phrases: [
      { fr: 'Bonjour docteur, je ne me sens pas bien.', ta: 'வணக்கம் மருத்துவரே, எனக்கு உடல்நலம் சரியில்லை.' },
      { fr: 'J’ai mal à la gorge / à la tête / au ventre.', ta: 'எனக்குத் தொண்டை / தலை / வயிறு வலிக்கிறது.' },
      { fr: 'J’ai de la fièvre depuis deux jours.', ta: 'இரண்டு நாட்களாக எனக்குக் காய்ச்சல்.' },
      { fr: 'J’ai pris du paracétamol.', ta: 'பாராசிட்டமால் எடுத்தேன்.' },
      { fr: 'Je suis allergique à…', ta: 'எனக்கு … ஒவ்வாமை உண்டு.' },
      { fr: 'Combien de fois par jour ?', ta: 'நாளுக்கு எத்தனை முறை?' }
    ],
    model: [
      { fr: 'Bonjour docteur. Je ne me sens pas bien depuis deux jours.', ta: 'வணக்கம் மருத்துவரே. இரண்டு நாட்களாக உடல்நலம் சரியில்லை.' },
      { fr: 'Qu’est-ce qui ne va pas ?', ta: 'என்ன பிரச்சினை?' },
      { fr: 'J’ai mal à la gorge et j’ai de la fièvre, trente-huit cinq.', ta: 'தொண்டை வலிக்கிறது, காய்ச்சல் 38.5.' },
      { fr: 'Vous avez pris des médicaments ?', ta: 'ஏதாவது மருந்து எடுத்தீர்களா?' },
      { fr: 'Oui, du paracétamol hier soir. Je ne suis allergique à rien.', ta: 'ஆம், நேற்றிரவு பாராசிட்டமால். எனக்கு எதற்கும் ஒவ்வாமை இல்லை.' },
      { fr: 'Reposez-vous et buvez beaucoup d’eau. Revenez si ça ne va pas mieux dans trois jours.', ta: 'ஓய்வெடுங்கள், நிறையத் தண்ணீர் குடியுங்கள். மூன்று நாட்களில் சரியாகாவிட்டால் மீண்டும் வாருங்கள்.' }
    ],
    checklist: [
      'என் உடல்நிலையை மரியாதையாக அறிமுகப்படுத்தினேன்.',
      '"avoir mal à" சரியாகப் பயன்படுத்தினேன் (au ventre, à la tête, aux dents).',
      'எப்போதிலிருந்து என்று "depuis" கொண்டு சொன்னேன்.',
      'எடுத்த மருந்தை passé composé-இல் சொன்னேன்.',
      'மருத்துவரின் அறிவுரையைப் புரிந்துகொண்டதைத் திரும்பச் சொன்னேன்.'
    ]
  },
  {
    id: 3,
    title: { fr: 'Réserver une table par téléphone', ta: 'தொலைபேசியில் உணவக முன்பதிவு' },
    intro: 'ஓர் உணவகத்துக்குத் தொலைபேசியில் அழைத்து, நாள், நேரம், நபர்களின் எண்ணிக்கை, சிறப்புத் தேவைகள் ஆகியவற்றுடன் முன்பதிவு செய்யப் பழகுங்கள்.',
    task: {
      ta: 'சனிக்கிழமை இரவு ஆறு பேருக்கு ஒரு பிறந்தநாள் விருந்துக்காக உணவகத்தில் இடம் முன்பதிவு செய்ய அழைக்கிறீர்கள். நாள், நேரம், நபர்கள், ஒரு சைவ உணவுத் தேவை, உங்கள் பெயர், தொலைபேசி எண் ஆகியவற்றைச் சொல்லுங்கள். ஊழியரின் பாத்திரத்தையும் பேசிப் பழகலாம்.',
      fr: 'Téléphonez au restaurant pour réserver une table pour six personnes samedi soir (anniversaire, un plat végétarien).'
    },
    phrases: [
      { fr: 'Bonjour, je voudrais réserver une table, s’il vous plaît.', ta: 'வணக்கம், தயவுசெய்து ஒரு மேசை முன்பதிவு செய்ய விரும்புகிறேன்.' },
      { fr: 'Pour samedi soir, vers vingt heures.', ta: 'சனிக்கிழமை இரவு, சுமார் எட்டு மணிக்கு.' },
      { fr: 'Nous serons six.', ta: 'நாங்கள் ஆறு பேர்.' },
      { fr: 'Est-ce que vous avez des plats végétariens ?', ta: 'சைவ உணவுகள் உள்ளனவா?' },
      { fr: 'C’est au nom de…', ta: '… என்ற பெயரில்.' },
      { fr: 'Mon numéro, c’est le…', ta: 'என் எண்…' }
    ],
    model: [
      { fr: 'Restaurant Le Jardin, bonjour !', ta: '"லெ ஜார்தேன்" உணவகம், வணக்கம்!' },
      { fr: 'Bonjour, je voudrais réserver une table pour samedi soir, s’il vous plaît.', ta: 'வணக்கம், சனிக்கிழமை இரவுக்கு ஒரு மேசை முன்பதிவு செய்ய விரும்புகிறேன்.' },
      { fr: 'Pour combien de personnes, et à quelle heure ?', ta: 'எத்தனை பேருக்கு, எத்தனை மணிக்கு?' },
      { fr: 'Pour six personnes, vers vingt heures. C’est pour un anniversaire.', ta: 'ஆறு பேருக்கு, சுமார் எட்டு மணிக்கு. ஒரு பிறந்தநாளுக்காக.' },
      { fr: 'Est-ce que vous avez des plats végétariens ? Une amie ne mange pas de viande.', ta: 'சைவ உணவுகள் உள்ளனவா? ஒரு தோழி இறைச்சி சாப்பிடுவதில்லை.' },
      { fr: 'Oui, bien sûr. C’est à quel nom ? — Au nom de Selvan, 06 21 43 65 87.', ta: 'ஆம், நிச்சயமாக. எந்தப் பெயரில்? — செல்வன் என்ற பெயரில், 06 21 43 65 87.' }
    ],
    checklist: [
      'வணக்கம் சொல்லி, அழைப்பின் காரணத்தைச் சொன்னேன்.',
      'நாள், நேரம், நபர்களின் எண்ணிக்கையைத் தெளிவாகச் சொன்னேன்.',
      'ஒரு கேள்வியை மரியாதையாகக் கேட்டேன் (Est-ce que vous avez… ?).',
      'பெயரையும் தொலைபேசி எண்ணையும் சொன்னேன் (எண்களை இரண்டு இரண்டாக).',
      'நன்றி சொல்லி முடித்தேன்.'
    ]
  },
  {
    id: 4,
    title: { fr: 'Parler de ses projets', ta: 'உங்கள் திட்டங்களைப் பற்றிப் பேசுதல்' },
    intro: 'அடுத்த மாதங்களுக்கான உங்கள் திட்டங்களைப் பற்றிப் பேசுங்கள்: வேலை, படிப்பு, பயணம், குடும்பம்.',
    task: {
      ta: 'அடுத்த ஆண்டுக்கான உங்கள் மூன்று திட்டங்களைப் பற்றி ஒன்றரை நிமிடம் பேசுங்கள். ஒவ்வொரு திட்டத்துக்கும் ஒரு காரணம் சொல்லுங்கள். அருகிய எதிர்காலம் (aller + infinitif) மற்றும் "je voudrais", "j’espère" பயன்படுத்துங்கள்.',
      fr: 'Parlez de trois projets pour l’année prochaine et expliquez pourquoi (futur proche, je voudrais, j’espère).'
    },
    phrases: [
      { fr: 'L’année prochaine, je vais…', ta: 'அடுத்த ஆண்டு நான் … போகிறேன் (செய்யப்போகிறேன்).' },
      { fr: 'Je voudrais…', ta: 'நான் … விரும்புகிறேன்.' },
      { fr: 'J’espère…', ta: 'நான் … நம்புகிறேன்.' },
      { fr: 'parce que… / pour…', ta: 'ஏனெனில்… / … க்காக' },
      { fr: 'D’abord… ensuite… enfin…', ta: 'முதலில்… பிறகு… இறுதியாக…' },
      { fr: 'Si tout va bien, …', ta: 'எல்லாம் சரியாக நடந்தால், …' }
    ],
    model: [
      { fr: 'L’année prochaine, j’ai trois projets.', ta: 'அடுத்த ஆண்டுக்கு என்னிடம் மூன்று திட்டங்கள் உள்ளன.' },
      { fr: 'D’abord, je vais passer le DELF A2, parce que j’en ai besoin pour mon travail.', ta: 'முதலில், DELF A2 தேர்வு எழுதப்போகிறேன், ஏனெனில் வேலைக்கு அது தேவை.' },
      { fr: 'Ensuite, je voudrais apprendre à conduire.', ta: 'பிறகு, வாகனம் ஓட்டக் கற்க விரும்புகிறேன்.' },
      { fr: 'Comme ça, je pourrai aller voir mes amis plus facilement.', ta: 'அப்படிச் செய்தால், என் நண்பர்களை எளிதாகப் போய்ப் பார்க்க முடியும்.' },
      { fr: 'Enfin, j’espère partir en vacances en Inde pour voir ma grand-mère.', ta: 'இறுதியாக, என் பாட்டியைப் பார்க்க இந்தியாவுக்கு விடுமுறையில் போக நம்புகிறேன்.' },
      { fr: 'Si tout va bien, ce sera une très belle année !', ta: 'எல்லாம் சரியாக நடந்தால், இது மிக அழகான ஆண்டாக இருக்கும்!' }
    ],
    checklist: [
      'மூன்று திட்டங்களைச் சொன்னேன்.',
      'அருகிய எதிர்காலத்தைச் சரியாகப் பயன்படுத்தினேன் (je vais + infinitif).',
      'ஒவ்வொரு திட்டத்துக்கும் ஒரு காரணம் சொன்னேன் (parce que, pour).',
      'வரிசைச் சொற்களைப் பயன்படுத்தினேன் (d’abord, ensuite, enfin).',
      'தயக்கமின்றி, தொடர்ந்து பேசினேன்.'
    ]
  },
  {
    id: 5,
    title: { fr: 'Avant et maintenant', ta: 'முன்பும் இப்போதும்' },
    intro: 'உங்கள் வாழ்க்கை முன்பு எப்படி இருந்தது, இப்போது எப்படி இருக்கிறது என்று ஒப்பிட்டுப் பேசுங்கள்.',
    task: {
      ta: 'பத்து ஆண்டுகளுக்கு முன் உங்கள் வாழ்க்கையையும் இப்போதைய வாழ்க்கையையும் ஒப்பிட்டு ஒன்றரை நிமிடம் பேசுங்கள்: வசிப்பிடம், வேலை அல்லது படிப்பு, பழக்கங்கள். முன்பு உள்ளவற்றுக்கு imparfait, இப்போது உள்ளவற்றுக்கு நிகழ்காலம் பயன்படுத்துங்கள்.',
      fr: 'Comparez votre vie il y a dix ans et aujourd’hui : logement, travail ou études, habitudes (imparfait / présent).'
    },
    phrases: [
      { fr: 'Il y a dix ans, j’habitais…', ta: 'பத்து ஆண்டுகளுக்கு முன், நான் … இல் வசித்தேன்.' },
      { fr: 'À cette époque, je…', ta: 'அந்தக் காலத்தில், நான்…' },
      { fr: 'Avant, je prenais toujours le bus.', ta: 'முன்பு நான் எப்போதும் பேருந்தில் போவேன்.' },
      { fr: 'Maintenant, je…', ta: 'இப்போது, நான்…' },
      { fr: 'Ma vie a beaucoup changé.', ta: 'என் வாழ்க்கை மிகவும் மாறிவிட்டது.' },
      { fr: 'Ce qui me manque, c’est…', ta: 'எனக்கு இல்லாமல் வருத்தமாக இருப்பது…' }
    ],
    model: [
      { fr: 'Il y a dix ans, j’habitais à Jaffna avec mes parents.', ta: 'பத்து ஆண்டுகளுக்கு முன், நான் என் பெற்றோருடன் யாழ்ப்பாணத்தில் வசித்தேன்.' },
      { fr: 'J’étais étudiante et je ne parlais pas français.', ta: 'நான் மாணவியாக இருந்தேன், பிரெஞ்சு பேசத் தெரியாது.' },
      { fr: 'Le matin, j’allais à l’université à vélo.', ta: 'காலையில் சைக்கிளில் பல்கலைக்கழகத்துக்குப் போவேன்.' },
      { fr: 'Maintenant, j’habite à Lyon et je travaille dans une pharmacie.', ta: 'இப்போது நான் லியோனில் வசிக்கிறேன், ஒரு மருந்தகத்தில் வேலை செய்கிறேன்.' },
      { fr: 'Je prends le métro et je parle français tous les jours.', ta: 'மெட்ரோவில் போகிறேன், தினமும் பிரெஞ்சு பேசுகிறேன்.' },
      { fr: 'Ma vie a beaucoup changé, mais ce qui me manque, c’est la cuisine de ma mère.', ta: 'என் வாழ்க்கை மிகவும் மாறிவிட்டது, ஆனால் அம்மாவின் சமையல் இல்லாதது வருத்தம்.' }
    ],
    checklist: [
      'முன்பு உள்ளவற்றுக்கு imparfait பயன்படுத்தினேன் (j’habitais, j’étais).',
      'இப்போது உள்ளவற்றுக்கு நிகழ்காலம் பயன்படுத்தினேன்.',
      'குறைந்தது மூன்று வேறுபாடுகளைச் சொன்னேன்.',
      'நேரக் குறிப்புகளைப் பயன்படுத்தினேன் (il y a dix ans, avant, maintenant).',
      'என் உணர்வுடன் முடித்தேன்.'
    ]
  },
  {
    id: 6,
    title: { fr: 'Visiter un appartement', ta: 'ஒரு வீட்டைப் பார்வையிடுதல்' },
    intro: 'வாடகைக்கு ஒரு வீட்டைப் பார்க்கும்போது உரிமையாளரிடம் வாடகை, கட்டணங்கள், அருகிலுள்ள வசதிகள், கிடைக்கும் தேதி பற்றிக் கேள்விகள் கேட்கப் பழகுங்கள்.',
    task: {
      ta: 'நீங்கள் ஓர் அடுக்குமாடி வீட்டைப் பார்வையிடுகிறீர்கள். உரிமையாளரிடம் குறைந்தது ஐந்து கேள்விகள் கேளுங்கள்: வாடகை, கட்டணங்கள், வெப்பமூட்டல், போக்குவரத்து, கடைகள், எப்போது குடிவரலாம். பிறகு உங்கள் முடிவைச் சொல்லுங்கள்.',
      fr: 'Vous visitez un appartement. Posez au propriétaire au moins cinq questions (loyer, charges, chauffage, transports, commerces, date d’entrée), puis donnez votre décision.'
    },
    phrases: [
      { fr: 'Le loyer est de combien, charges comprises ?', ta: 'கட்டணங்கள் உட்பட வாடகை எவ்வளவு?' },
      { fr: 'Le chauffage est collectif ou individuel ?', ta: 'வெப்பமூட்டல் பொதுவானதா, தனியானதா?' },
      { fr: 'Est-ce qu’il y a un métro près d’ici ?', ta: 'இங்கே அருகில் சுரங்க ரயில் உண்டா?' },
      { fr: 'L’appartement est libre à partir de quand ?', ta: 'வீடு எப்போதிலிருந்து காலியாக இருக்கும்?' },
      { fr: 'Quels documents faut-il fournir ?', ta: 'என்ன ஆவணங்கள் தர வேண்டும்?' },
      { fr: 'Je vais réfléchir et je vous rappelle demain.', ta: 'யோசித்து நாளை உங்களை அழைக்கிறேன்.' }
    ],
    model: [
      { fr: 'Bonjour, merci pour la visite. L’appartement est très lumineux.', ta: 'வணக்கம், பார்வையிட அனுமதித்ததற்கு நன்றி. வீடு மிக வெளிச்சமாக உள்ளது.' },
      { fr: 'Le loyer est de combien, charges comprises ?', ta: 'கட்டணங்கள் உட்பட வாடகை எவ்வளவு?' },
      { fr: 'Et le chauffage, il est collectif ou individuel ?', ta: 'வெப்பமூட்டல் பொதுவானதா, தனியானதா?' },
      { fr: 'Est-ce qu’il y a une école et un supermarché près d’ici ? J’ai deux enfants.', ta: 'இங்கே அருகில் ஒரு பள்ளியும் பல்பொருள் அங்காடியும் உண்டா? எனக்கு இரண்டு பிள்ளைகள்.' },
      { fr: 'L’appartement est libre à partir de quand ? Et quels documents faut-il fournir ?', ta: 'வீடு எப்போதிலிருந்து காலி? என்ன ஆவணங்கள் தர வேண்டும்?' },
      { fr: 'Il me plaît beaucoup. Je vais en parler à ma femme et je vous rappelle demain.', ta: 'எனக்கு மிகவும் பிடித்திருக்கிறது. என் மனைவியிடம் பேசிவிட்டு நாளை அழைக்கிறேன்.' }
    ],
    checklist: [
      'நன்றி சொல்லி, வீட்டைப் பற்றி ஒரு நேர்மறைக் கருத்துடன் தொடங்கினேன்.',
      'குறைந்தது ஐந்து வேறுபட்ட கேள்விகள் கேட்டேன்.',
      'பல்வேறு கேள்வி வடிவங்களைப் பயன்படுத்தினேன் (est-ce que, combien, quand, quels).',
      'என் தேவைகளை விளக்கினேன் (j’ai deux enfants).',
      'என் முடிவையோ அடுத்த படியையோ சொல்லி முடித்தேன்.'
    ]
  },
  {
    id: 7,
    title: { fr: 'Parler de son travail', ta: 'உங்கள் வேலையைப் பற்றிப் பேசுதல்' },
    intro: 'உங்கள் வேலை, அன்றாடப் பணிகள், வேலை நேரம், உங்களுக்குப் பிடித்தது, கடினமானது ஆகியவற்றை ஒரு நிமிடத்துக்கு மேல் விவரிக்கப் பழகுங்கள்.',
    task: {
      ta: 'ஒரு வேலைவாய்ப்பு ஆலோசகர் உங்கள் தற்போதைய வேலையைப் பற்றிக் கேட்கிறார். உங்கள் வேலை, இடம், எவ்வளவு காலமாக, ஒரு சாதாரண நாள், நேரங்கள், உங்களுக்குப் பிடித்தது, கடினமானது ஆகியவற்றை விவரியுங்கள்.',
      fr: 'Un conseiller vous interroge sur votre travail actuel. Décrivez votre poste, depuis quand vous le faites, une journée type, vos horaires, ce que vous aimez et ce qui est difficile.'
    },
    phrases: [
      { fr: 'Je travaille comme… chez… depuis…', ta: '… முதல் … நிறுவனத்தில் … ஆக வேலை செய்கிறேன்.' },
      { fr: 'Je commence à… et je finis à…', ta: '… மணிக்குத் தொடங்கி … மணிக்கு முடிக்கிறேன்.' },
      { fr: 'D’abord je…, ensuite je…, enfin je…', ta: 'முதலில் நான் …, பிறகு …, இறுதியாக …' },
      { fr: 'Ce qui me plaît, c’est…', ta: 'எனக்குப் பிடித்தது …' },
      { fr: 'Ce qui est difficile, c’est…', ta: 'கடினமானது …' },
      { fr: 'Plus tard, j’aimerais…', ta: 'பின்னால், … செய்ய விரும்புகிறேன்.' }
    ],
    model: [
      { fr: 'Je travaille comme préparateur de commandes chez un grand distributeur depuis trois ans.', ta: 'மூன்று ஆண்டுகளாக ஒரு பெரிய விநியோக நிறுவனத்தில் ஆர்டர் தயாரிப்பாளராக வேலை செய்கிறேன்.' },
      { fr: 'Je travaille en équipe du matin : je commence à cinq heures et je finis à midi.', ta: 'காலைக் குழுவில் வேலை: ஐந்து மணிக்குத் தொடங்கி மதியம் முடிக்கிறேன்.' },
      { fr: 'D’abord, je regarde la liste des commandes sur mon scanner. Ensuite, je prépare les colis. Enfin, je les pose sur les palettes.', ta: 'முதலில் என் வருடியில் ஆர்டர் பட்டியலைப் பார்க்கிறேன். பிறகு பொட்டலங்களைத் தயாரிக்கிறேன். இறுதியாக அவற்றைத் தட்டுகளில் வைக்கிறேன்.' },
      { fr: 'Ce qui me plaît, c’est l’ambiance avec mes collègues.', ta: 'எனக்குப் பிடித்தது சக ஊழியர்களுடனான சூழல்.' },
      { fr: 'Ce qui est difficile, c’est le rythme et le froid en hiver.', ta: 'கடினமானது வேலையின் வேகமும் குளிர்காலக் குளிரும்.' },
      { fr: 'Plus tard, j’aimerais passer le permis cariste.', ta: 'பின்னால், சரக்குத் தூக்கி ஓட்டுநர் உரிமம் பெற விரும்புகிறேன்.' }
    ],
    checklist: [
      'என் வேலையையும் எவ்வளவு காலமாக என்றும் சொன்னேன் (depuis).',
      'என் வேலை நேரத்தைச் சொன்னேன்.',
      'ஒரு சாதாரண நாளை ஒழுங்காக விவரித்தேன் (d’abord, ensuite, enfin).',
      'பிடித்ததையும் கடினமானதையும் சொன்னேன் (ce qui…).',
      'ஓர் எதிர்காலத் திட்டத்தைச் சொன்னேன் (j’aimerais).'
    ]
  },
  {
    id: 8,
    title: { fr: 'Inviter, accepter, refuser', ta: 'அழைத்தல், ஏற்றல், மறுத்தல்' },
    intro: 'ஒரு நண்பரை ஒரு நிகழ்வுக்கு அழைக்கவும், ஓர் அழைப்பை ஏற்கவும், காரணத்துடன் மரியாதையாக மறுக்கவும் பழகுங்கள்.',
    task: {
      ta: 'முதலில் ஒரு நண்பரை உங்கள் மகளின் பிறந்தநாள் விருந்துக்கு அழையுங்கள்: நாள், நேரம், இடம் சொல்லுங்கள். பிறகு, இன்னொரு நண்பரின் திரைப்பட அழைப்பை ஒரு காரணத்துடன் மறுத்து, வேறொரு நாளை முன்மொழியுங்கள்.',
      fr: 'D’abord, invitez un ami à l’anniversaire de votre fille (jour, heure, lieu). Ensuite, refusez poliment l’invitation au cinéma d’un autre ami, avec une raison, et proposez un autre jour.'
    },
    phrases: [
      { fr: 'Ça te dirait de venir… ?', ta: '… வர உனக்கு விருப்பமா?' },
      { fr: 'On organise une petite fête samedi.', ta: 'சனிக்கிழமை ஒரு சிறிய விருந்து ஏற்பாடு செய்கிறோம்.' },
      { fr: 'Avec plaisir ! / Bonne idée !', ta: 'மகிழ்ச்சியுடன்! / நல்ல யோசனை!' },
      { fr: 'Désolé(e), je ne peux pas, parce que…', ta: 'மன்னிக்கவும், என்னால் முடியாது, ஏனெனில் …' },
      { fr: 'Une autre fois, peut-être ?', ta: 'இன்னொரு முறை, ஒருவேளை?' },
      { fr: 'Et dimanche, tu es libre ?', ta: 'ஞாயிறு நீ சும்மா இருக்கிறாயா?' }
    ],
    model: [
      { fr: 'Salut Karthik ! Ça te dirait de venir à l’anniversaire de Nila ?', ta: 'வணக்கம் கார்த்திக்! நிலாவின் பிறந்தநாளுக்கு வர உனக்கு விருப்பமா?' },
      { fr: 'On organise une petite fête samedi, à seize heures, chez nous.', ta: 'சனிக்கிழமை மாலை நான்கு மணிக்கு எங்கள் வீட்டில் ஒரு சிறிய விருந்து.' },
      { fr: 'Viens avec ta femme et les enfants, ils vont bien s’amuser !', ta: 'உன் மனைவி, பிள்ளைகளுடன் வா, அவர்கள் நன்றாக மகிழ்வார்கள்!' },
      { fr: 'Ah, Sophie, le cinéma vendredi soir ? C’est gentil, mais je ne peux pas.', ta: 'ஓ, சோஃபி, வெள்ளி இரவு திரைப்படமா? அன்பான அழைப்பு, ஆனால் என்னால் முடியாது.' },
      { fr: 'Désolé, je travaille de nuit cette semaine.', ta: 'மன்னிக்கவும், இந்த வாரம் இரவுப் பணியில் இருக்கிறேன்.' },
      { fr: 'Mais dimanche après-midi, tu es libre ? On pourrait y aller ensemble.', ta: 'ஆனால் ஞாயிறு மதியம் நீ சும்மா இருக்கிறாயா? நாம் சேர்ந்து போகலாம்.' }
    ],
    checklist: [
      'அழைப்பில் நிகழ்வு, நாள், நேரம், இடம் சொன்னேன்.',
      'ஒரு நட்பான கேள்வி வடிவத்தைப் பயன்படுத்தினேன் (Ça te dirait de…).',
      'மறுப்பதற்கு முன் நன்றி சொன்னேன் (C’est gentil, mais…).',
      'மறுப்பதற்கு ஒரு காரணம் தந்தேன் (parce que / je travaille…).',
      'வேறொரு நாளை முன்மொழிந்தேன் (On pourrait…).'
    ]
  },
  {
    id: 9,
    title: { fr: 'Se plaindre poliment à un voisin', ta: 'அண்டை வீட்டாரிடம் மரியாதையாகப் புகார் சொல்லுதல்' },
    intro: 'அண்டை வீட்டாரிடம் ஒரு பிரச்சினையை மரியாதையாக விளக்கி, அதன் விளைவுகளைச் சொல்லி, ஒரு தீர்வைக் கேட்கப் பழகுங்கள்.',
    task: {
      ta: 'மேல் வீட்டு அண்டையர் ஒவ்வோர் இரவும் தாமதமாக இசை போடுகிறார். அவர் கதவைத் தட்டி மரியாதையாகப் பேசுங்கள்: உங்களை அறிமுகப்படுத்துங்கள், பிரச்சினையை விளக்குங்கள், உங்கள் நிலைமையைச் சொல்லுங்கள், ஒரு தீர்வைக் கேளுங்கள், நட்பாக முடியுங்கள்.',
      fr: 'Votre voisin du dessus met de la musique tard chaque soir. Allez lui parler poliment : présentez-vous, expliquez le problème et ses conséquences, demandez une solution et terminez de façon amicale.'
    },
    phrases: [
      { fr: 'Excusez-moi de vous déranger.', ta: 'உங்களைத் தொந்தரவு செய்வதற்கு மன்னிக்கவும்.' },
      { fr: 'J’habite juste en dessous.', ta: 'நான் சரியாகக் கீழ் வீட்டில் வசிக்கிறேன்.' },
      { fr: 'Depuis quelques semaines, …', ta: 'சில வாரங்களாக, …' },
      { fr: 'Est-ce que ce serait possible de… ?', ta: '… செய்ய முடியுமா?' },
      { fr: 'Je comprends, mais…', ta: 'புரிகிறது, ஆனால் …' },
      { fr: 'Merci beaucoup, c’est très gentil.', ta: 'மிக்க நன்றி, மிகவும் அன்பானது.' }
    ],
    model: [
      { fr: 'Bonsoir monsieur, excusez-moi de vous déranger.', ta: 'மாலை வணக்கம் ஐயா, தொந்தரவுக்கு மன்னிக்கவும்.' },
      { fr: 'Je suis Arul, j’habite juste en dessous.', ta: 'நான் அருள், சரியாகக் கீழ் வீட்டில் வசிக்கிறேன்.' },
      { fr: 'Depuis quelques semaines, on entend de la musique très tard, après minuit.', ta: 'சில வாரங்களாக, நள்ளிரவுக்குப் பிறகும் இசை கேட்கிறது.' },
      { fr: 'Je me lève à quatre heures pour le travail, et mon bébé se réveille souvent.', ta: 'நான் வேலைக்காக நான்கு மணிக்கு எழுகிறேன், என் குழந்தையும் அடிக்கடி விழித்துக்கொள்கிறது.' },
      { fr: 'Est-ce que ce serait possible de baisser le son après vingt-deux heures ?', ta: 'இரவு பத்து மணிக்குப் பிறகு ஒலியைக் குறைக்க முடியுமா?' },
      { fr: 'Merci beaucoup, c’est très gentil. Bonne soirée !', ta: 'மிக்க நன்றி, மிகவும் அன்பானது. இனிய மாலை!' }
    ],
    checklist: [
      'மன்னிப்புக் கேட்டு மரியாதையாகத் தொடங்கினேன்.',
      'என்னை அறிமுகப்படுத்தினேன்.',
      'பிரச்சினையை நேரத்துடன் விளக்கினேன் (depuis…, après minuit).',
      'என் நிலைமையைச் சொன்னேன், கோபப்படவில்லை.',
      'conditionnel-இல் ஒரு தீர்வைக் கேட்டேன் (ce serait possible de…).'
    ]
  },
  {
    id: 10,
    title: { fr: 'Donner des conseils à un ami', ta: 'ஒரு நண்பருக்கு அறிவுரை கூறுதல்' },
    intro: 'பிரெஞ்சு கற்கத் தொடங்கும் ஒரு நண்பருக்கு, பல்வேறு வடிவங்களில் உறுதியான, நடைமுறை அறிவுரைகள் கூறப் பழகுங்கள்.',
    task: {
      ta: 'உங்கள் நண்பர் இப்போதுதான் பிரான்சுக்கு வந்திருக்கிறார், பிரெஞ்சு கற்பது கடினம் என்கிறார். அவருக்குக் குறைந்தது நான்கு அறிவுரைகள் கூறுங்கள், உங்கள் அனுபவத்தைப் பகிருங்கள், அவரை ஊக்கப்படுத்துங்கள்.',
      fr: 'Votre ami vient d’arriver en France et trouve le français difficile. Donnez-lui au moins quatre conseils, parlez de votre expérience et encouragez-le.'
    },
    phrases: [
      { fr: 'Tu devrais…', ta: 'நீ … செய்ய வேண்டும் (அறிவுரை).' },
      { fr: 'Essaie de…', ta: '… செய்ய முயற்சி செய்.' },
      { fr: 'Il faut… / Il ne faut pas…', ta: '… செய்ய வேண்டும் / … செய்யக்கூடாது.' },
      { fr: 'À ta place, je…', ta: 'உன் இடத்தில் நான் இருந்தால், …' },
      { fr: 'Moi, quand je suis arrivé(e), …', ta: 'நான் வந்தபோது, …' },
      { fr: 'Ne t’inquiète pas, ça va venir !', ta: 'கவலைப்படாதே, அது வந்துவிடும்!' }
    ],
    model: [
      { fr: 'Ne t’inquiète pas, c’est normal au début !', ta: 'கவலைப்படாதே, தொடக்கத்தில் அது இயல்பானது!' },
      { fr: 'D’abord, tu devrais t’inscrire à un cours à la mairie, c’est souvent gratuit.', ta: 'முதலில், நகராட்சியில் ஒரு வகுப்பில் சேர வேண்டும், அது பெரும்பாலும் இலவசம்.' },
      { fr: 'Essaie aussi d’écouter la radio française tous les jours, même dix minutes.', ta: 'ஒவ்வொரு நாளும், பத்து நிமிடமாவது, பிரெஞ்சு வானொலி கேட்க முயற்சி செய்.' },
      { fr: 'Il ne faut pas avoir peur de faire des fautes : parle avec tes collègues !', ta: 'தவறு செய்வதற்குப் பயப்படக்கூடாது: உன் சக ஊழியர்களுடன் பேசு!' },
      { fr: 'Moi, quand je suis arrivé, je notais cinq mots nouveaux chaque soir.', ta: 'நான் வந்தபோது, ஒவ்வொரு மாலையும் ஐந்து புதிய சொற்களை எழுதி வைத்தேன்.' },
      { fr: 'À ta place, je ferais pareil. Courage, ça va venir !', ta: 'உன் இடத்தில் நான் இருந்தால் அதையே செய்வேன். தைரியம், அது வந்துவிடும்!' }
    ],
    checklist: [
      'நண்பரை ஆறுதல்படுத்தித் தொடங்கினேன்.',
      'குறைந்தது நான்கு அறிவுரைகள் கூறினேன்.',
      'பல்வேறு வடிவங்களைப் பயன்படுத்தினேன் (tu devrais, essaie de, il faut, à ta place).',
      'என் சொந்த அனுபவத்தைப் பகிர்ந்தேன் (passé composé / imparfait).',
      'ஊக்கமூட்டும் சொற்களுடன் முடித்தேன்.'
    ]
  }
];

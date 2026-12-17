// Unités de production écrite B2 (auto-évaluées, non notées). BROUILLON : à faire relire par un
// enseignant de FLE tamoulophone. Format : voir ../../skill-catalog.js.
export default [
  {
    id: 1,
    title: { fr: 'Essai argumenté : la semaine de quatre jours', ta: 'வாதக் கட்டுரை: நான்கு நாள் வேலை வாரம்' },
    intro: 'ஒரு சமூகக் கேள்விக்கு அறிமுகம், வாதங்கள், எதிர்வாதம், முடிவு என்ற ஒழுங்கான கட்டமைப்புடன் ஒரு வாதக் கட்டுரை எழுதுங்கள்.',
    task: {
      ta: 'ஒரு செய்தி இணையதளம் கேட்கிறது: "நான்கு நாள் வேலை வாரம் எல்லோருக்கும் பொதுவாக்கப்பட வேண்டுமா?" உங்கள் கருத்தை ஒரு வாதக் கட்டுரையாக எழுதுங்கள்: தலைப்பை அறிமுகப்படுத்துங்கள், நன்மைகளையும் வரம்புகளையும் ஆராயுங்கள், ஒரு நுணுக்கமான முடிவைச் சொல்லுங்கள். இது DELF B2 எழுத்துத் தேர்வு போன்ற பயிற்சி.',
      fr: 'Faut-il généraliser la semaine de quatre jours ? Rédigez un essai argumenté qui examine les avantages et les limites de cette mesure (230 à 280 mots).'
    },
    minWords: 230,
    maxWords: 280,
    phrases: [
      { fr: 'Depuis quelques années, … suscite un vif débat.', ta: 'சில ஆண்டுகளாக, … கடுமையான விவாதத்தைத் தூண்டுகிறது.' },
      { fr: 'Il convient d’abord de souligner que…', ta: 'முதலில் … என்பதை வலியுறுத்த வேண்டும்.' },
      { fr: 'En outre, … / Par ailleurs, …', ta: 'மேலும், … / மற்றொரு புறம், …' },
      { fr: 'Néanmoins, il serait naïf de croire que…', ta: 'இருப்பினும், … என்று நம்புவது அப்பாவித்தனமாகும்.' },
      { fr: 'Dès lors, …', ta: 'ஆகவே, அதிலிருந்து…' },
      { fr: 'En somme, …', ta: 'மொத்தத்தில், …' }
    ],
    model: {
      paragraphs: [
        'Depuis quelques années, la semaine de quatre jours suscite un vif débat. Plusieurs entreprises l’ont testée avec succès, et certains réclament désormais sa généralisation. Cette mesure est-elle pour autant adaptée à tous ?',
        'Il convient d’abord de souligner ses avantages. Disposer d’un jour libre supplémentaire permet de mieux concilier vie professionnelle et vie familiale, de se reposer davantage et, par conséquent, de réduire la fatigue et les arrêts maladie. En outre, les salariés plus reposés sont souvent plus concentrés : plusieurs expériences montrent que la productivité ne baisse pas, voire qu’elle augmente. Par ailleurs, moins de trajets signifie moins de pollution et des économies pour les ménages.',
        'Néanmoins, il serait naïf de croire que ce modèle convient à tous les métiers. Dans les hôpitaux, les écoles ou les commerces, le service doit être assuré tous les jours : il faudrait alors embaucher davantage, ce qui représente un coût considérable. De plus, concentrer le travail sur quatre jours rallonge les journées, ce qui peut augmenter le stress, en particulier pour les parents de jeunes enfants.',
        'Dès lors, plutôt que d’imposer une règle unique, il me semble préférable d’encourager les entreprises à expérimenter, secteur par secteur, en concertation avec les salariés. L’État pourrait accompagner celles qui le souhaitent, par exemple grâce à des aides temporaires.',
        'En somme, la semaine de quatre jours représente une piste prometteuse pour améliorer la qualité de vie au travail, mais elle ne saurait constituer une solution miracle. Sa réussite dépendra de la capacité à l’adapter aux réalités de chaque métier.'
      ],
      ta: 'மாதிரியின் கட்டமைப்பு: கேள்வியுடன் அறிமுகம், நன்மைகள் (இணைப்புச் சொற்களுடன்), வரம்புகள் (Néanmoins), தனிப்பட்ட முன்மொழிவு (Dès lors), நுணுக்கமான முடிவு. ne saurait, voire, pour autant போன்ற B2 நிலை வெளிப்பாடுகளைக் கவனியுங்கள்.'
    },
    checklist: [
      'அறிமுகத்தில் தலைப்பை முன்வைத்து ஒரு கேள்வியை எழுப்பினேன்.',
      'நன்மைகளையும் வரம்புகளையும் தனித்தனிப் பத்திகளில் ஆராய்ந்தேன்.',
      'ஒவ்வொரு வாதத்தையும் ஒரு விளக்கம் அல்லது எடுத்துக்காட்டுடன் வலுப்படுத்தினேன்.',
      'பல்வேறு இணைப்புச் சொற்களைப் பயன்படுத்தினேன் (En outre, Néanmoins, Dès lors).',
      'ஒரு நுணுக்கமான, தனிப்பட்ட முடிவை எழுதினேன்.',
      'சொல் எண்ணிக்கை 230 முதல் 280 வரை உள்ளது.'
    ]
  },
  {
    id: 2,
    title: { fr: 'Lettre formelle au maire', ta: 'நகர மேயருக்கு முறையான கடிதம்' },
    intro: 'ஒரு பொதுப் பிரச்சினையை அதிகாரியிடம் முறையாக எடுத்துச் சொல்லி, வாதங்களுடனும் உறுதியான முன்மொழிவுகளுடனும் ஒரு கோரிக்கைக் கடிதம் எழுதுங்கள்.',
    task: {
      ta: 'உங்கள் பகுதியில் உள்ள ஒரு பள்ளிக்கு முன்னால் உள்ள சாலையில் வாகனங்கள் மிக வேகமாகச் செல்கின்றன; சமீபத்தில் பல ஆபத்தான நிகழ்வுகள் நடந்தன. பெற்றோர் சங்கத்தின் சார்பாக நகர மேயருக்கு ஒரு முறையான கடிதம் எழுதுங்கள்: நிலைமையை விவரியுங்கள், அபாயங்களை விளக்குங்கள், உறுதியான நடவடிக்கைகளை முன்மொழியுங்கள், ஒரு சந்திப்பைக் கேளுங்கள்.',
      fr: 'Au nom d’une association de parents, écrivez au maire pour dénoncer la vitesse excessive des voitures devant une école et proposer des mesures concrètes (230 à 280 mots).'
    },
    minWords: 230,
    maxWords: 280,
    phrases: [
      { fr: 'Monsieur le Maire, / Madame la Maire,', ta: 'மதிப்புக்குரிய மேயர் அவர்களே,' },
      { fr: 'Je me permets de solliciter votre attention sur…', ta: '… குறித்து உங்கள் கவனத்தை ஈர்க்க விரும்புகிறேன்.' },
      { fr: 'Force est de constater que…', ta: '… என்பதை ஒப்புக்கொள்ளாமல் இருக்க முடியாது.' },
      { fr: 'Il nous paraît indispensable de…', ta: '… செய்வது எங்களுக்கு இன்றியமையாததாகத் தோன்றுகிறது.' },
      { fr: 'Nous souhaiterions vivement vous rencontrer afin de…', ta: '… பொருட்டு உங்களைச் சந்திக்க மிகவும் விரும்புகிறோம்.' },
      { fr: 'Je vous prie d’agréer, Monsieur le Maire, l’expression de ma haute considération.', ta: 'மேயர் அவர்களே, என் உயர்ந்த மரியாதையை ஏற்றுக்கொள்ளுமாறு வேண்டுகிறேன் (முறையான முடிவு).' }
    ],
    model: {
      paragraphs: [
        'Monsieur le Maire,',
        'Au nom de l’association des parents d’élèves de l’école Jean-Moulin, je me permets de solliciter votre attention sur un problème de sécurité qui inquiète de nombreuses familles.',
        'Force est de constater que les automobilistes circulent beaucoup trop vite dans la rue Victor-Hugo, devant l’entrée de l’école. Bien que la vitesse y soit limitée à trente kilomètres à l’heure, aucun aménagement n’oblige les conducteurs à ralentir. Au cours du seul mois dernier, deux enfants ont failli être renversés en traversant, et plusieurs parents nous ont signalé des situations dangereuses aux heures d’entrée et de sortie.',
        'Nous ne remettons nullement en cause les efforts déjà accomplis par la municipalité en matière de circulation. Toutefois, il nous paraît indispensable d’agir avant qu’un accident grave ne se produise. Plusieurs mesures, peu coûteuses, pourraient améliorer la situation : l’installation d’un ralentisseur, un passage piéton surélevé et mieux éclairé, ainsi que la présence d’un agent aux heures de pointe. À plus long terme, la fermeture de la rue aux voitures pendant quelques minutes, matin et soir, pourrait également être étudiée.',
        'Nous souhaiterions vivement vous rencontrer afin de vous présenter ces propositions plus en détail et d’examiner ensemble les solutions possibles. Nous tenons à votre disposition les témoignages recueillis auprès des familles.',
        'Dans l’attente de votre réponse, je vous prie d’agréer, Monsieur le Maire, l’expression de ma haute considération.',
        'Pour l’association, Anitha Selvan, présidente'
      ],
      ta: 'மாதிரியில்: சார்பு மற்றும் நோக்கம், உண்மைகள் (Force est de constater, Bien que + subjonctif), நகராட்சியின் முயற்சிகளை ஒப்புக்கொள்ளுதல், படிப்படியான முன்மொழிவுகள், சந்திப்புக் கோரிக்கை, முறையான முடிவு. avant que … ne + subjonctif கவனியுங்கள்.'
    },
    checklist: [
      'முறையான விளிப்பையும் முடிவையும் பயன்படுத்தினேன்.',
      'யார் சார்பாக, எதற்காக எழுதுகிறேன் என்று முதலில் சொன்னேன்.',
      'உண்மைகளைத் துல்லியமாகவும் அமைதியாகவும் விவரித்தேன்.',
      'உறுதியான, நடைமுறைக்கு ஏற்ற தீர்வுகளை முன்மொழிந்தேன்.',
      'ஒரு சந்திப்பு அல்லது பதிலைத் தெளிவாகக் கோரினேன்.',
      'subjonctif ஐ குறைந்தது ஒருமுறை சரியாகப் பயன்படுத்தினேன்.'
    ]
  },
  {
    id: 3,
    title: { fr: 'Critique d’un film ou d’un livre', ta: 'ஒரு திரைப்படம் அல்லது நூலின் விமர்சனம்' },
    intro: 'ஒரு படைப்பைச் சுருக்கமாக அறிமுகப்படுத்தி, அதன் பலங்களையும் பலவீனங்களையும் மதிப்பிட்டு, நியாயமான பரிந்துரையுடன் ஒரு விமர்சனம் எழுதுங்கள்.',
    task: {
      ta: 'ஒரு கலாச்சார இணையதளத்துக்காக, நீங்கள் சமீபத்தில் பார்த்த ஒரு திரைப்படம் அல்லது படித்த ஒரு நூலின் விமர்சனத்தை எழுதுங்கள். கதையை முடிவைச் சொல்லாமல் சுருக்கமாக அறிமுகப்படுத்துங்கள், பலங்களையும் பலவீனங்களையும் எடுத்துக்காட்டுகளுடன் மதிப்பிடுங்கள், யாருக்குப் பரிந்துரைக்கிறீர்கள் என்று சொல்லுங்கள். கீழுள்ள மாதிரியில் உள்ள திரைப்படம் கற்பனையானது.',
      fr: 'Rédigez la critique d’un film ou d’un livre pour un site culturel : présentation sans révéler la fin, points forts, points faibles et recommandation (230 à 280 mots).'
    },
    minWords: 230,
    maxWords: 280,
    phrases: [
      { fr: 'Sorti en…, ce film raconte l’histoire de…', ta: '… இல் வெளியான இந்தத் திரைப்படம் … இன் கதையைச் சொல்கிறது.' },
      { fr: 'Ce qui frappe d’emblée, c’est…', ta: 'முதல் பார்வையிலேயே கவனத்தை ஈர்ப்பது…' },
      { fr: 'Le réalisateur parvient à…', ta: 'இயக்குநர் … செய்வதில் வெற்றி பெறுகிறார்.' },
      { fr: 'On peut regretter toutefois que…', ta: 'எனினும் … என்பது வருத்தத்துக்குரியது (+ subjonctif).' },
      { fr: 'Malgré ces quelques réserves, …', ta: 'இந்தச் சில குறைகள் இருந்தபோதிலும், …' },
      { fr: 'Je le recommande vivement à tous ceux qui…', ta: '… எல்லோருக்கும் இதை மிகவும் பரிந்துரைக்கிறேன்.' }
    ],
    model: {
      paragraphs: [
        '« La Dernière Saison » : un premier film sensible et juste',
        'Sorti cet automne, « La Dernière Saison » raconte l’histoire de Paul, un vieil agriculteur qui doit décider s’il vend la ferme familiale ou s’il la confie à sa petite-fille, venue de la ville. Ce premier long métrage, tourné dans le Jura, aborde avec délicatesse la question de la transmission entre générations.',
        'Ce qui frappe d’emblée, c’est la beauté de l’image. Les paysages, filmés au fil des saisons, ne sont jamais de simples décors : ils accompagnent les émotions des personnages. Le réalisateur parvient en outre à éviter les clichés sur le monde rural. Ses agriculteurs ne sont ni des héros ni des victimes, mais des êtres complexes, partagés entre fierté et fatigue. L’interprétation de l’acteur principal, tout en retenue, est particulièrement bouleversante : un regard ou un silence lui suffit pour exprimer ce que son personnage n’ose pas dire.',
        'On peut regretter toutefois que le scénario soit un peu prévisible dans sa seconde moitié. Certaines scènes s’étirent inutilement, et le personnage de la petite-fille, trop peu développé, manque d’épaisseur. Le spectateur aurait aimé mieux comprendre ses doutes et ses motivations.',
        'Malgré ces quelques réserves, « La Dernière Saison » reste une œuvre touchante et profondément humaine, qui invite à réfléchir sur ce que nous héritons de nos parents et sur ce que nous choisissons d’en faire. Je le recommande vivement à tous ceux qui apprécient le cinéma lent et contemplatif, mais peut-être moins aux amateurs de films d’action.'
      ],
      ta: 'மாதிரியில்: தலைப்புடன் ஒரு மதிப்பீடு, முடிவைச் சொல்லாத சுருக்கம், பலங்கள் (படம், நடிப்பு), பலவீனங்கள் (On peut regretter que + subjonctif), நுணுக்கமான பரிந்துரை. ni… ni…, tout en retenue போன்ற வெளிப்பாடுகளைக் கவனியுங்கள். திரைப்படம் கற்பனையானது.'
    },
    checklist: [
      'படைப்பை (தலைப்பு, வகை, சூழல்) அறிமுகப்படுத்தினேன்.',
      'முடிவைச் சொல்லாமல் கதையைச் சுருக்கமாகச் சொன்னேன்.',
      'குறைந்தது இரண்டு பலங்களை எடுத்துக்காட்டுகளுடன் விளக்கினேன்.',
      'ஒரு பலவீனத்தை மரியாதையாகவும் நியாயமாகவும் குறிப்பிட்டேன்.',
      'யாருக்குப் பரிந்துரைக்கிறேன் என்று தெளிவாகச் சொன்னேன்.',
      'மதிப்பீட்டுச் சொற்களை வேறுபடுத்தினேன் (bouleversant, prévisible, touchant).'
    ]
  },
  {
    id: 4,
    title: { fr: 'Forum : les réseaux sociaux et la démocratie', ta: 'இணைய மன்றம்: சமூக ஊடகங்களும் ஜனநாயகமும்' },
    intro: 'ஓர் இணைய விவாத மன்றத்தில், மற்றவர்களின் கருத்துகளுக்குப் பதில் சொல்லி, உங்கள் நிலைப்பாட்டை நுணுக்கமாகவும் மரியாதையாகவும் வாதிடுங்கள்.',
    task: {
      ta: 'ஓர் இணைய மன்றத்தில் "சமூக ஊடகங்கள் ஜனநாயகத்துக்கு ஆபத்தா?" என்ற விவாதம் நடக்கிறது. ஒருவர் "ஆம், அவற்றைக் கடுமையாகக் கட்டுப்படுத்த வேண்டும்" என்றும், மற்றொருவர் "இல்லை, அவை எல்லோருக்கும் குரல் கொடுக்கின்றன" என்றும் எழுதியுள்ளனர். உங்கள் பங்களிப்பை எழுதுங்கள்: இரு கருத்துகளையும் குறிப்பிடுங்கள், உங்கள் நுணுக்கமான நிலைப்பாட்டை வாதிடுங்கள், உறுதியான முன்மொழிவுகளைக் கொடுங்கள்.',
      fr: 'Sur un forum, deux internautes s’opposent : les réseaux sociaux menacent-ils la démocratie ? Rédigez votre contribution en réagissant à leurs avis et en défendant une position nuancée (230 à 280 mots).'
    },
    minWords: 230,
    maxWords: 280,
    phrases: [
      { fr: 'Je rejoins en partie… lorsqu’il affirme que…', ta: '… என்று அவர் சொல்லும்போது ஓரளவு உடன்படுகிறேன்.' },
      { fr: 'En revanche, je ne partage pas son avis sur…', ta: 'மாறாக, … குறித்த அவருடைய கருத்தை நான் ஏற்கவில்லை.' },
      { fr: 'Il ne s’agit pas de…, mais de…', ta: 'இது … பற்றியது அல்ல, … பற்றியது.' },
      { fr: 'Le problème réside moins dans… que dans…', ta: 'பிரச்சினை … இல் இருப்பதை விட … இல்தான் உள்ளது.' },
      { fr: 'C’est pourquoi je plaide pour…', ta: 'அதனால்தான் … க்காக நான் வாதிடுகிறேன்.' },
      { fr: 'À chacun d’entre nous de…', ta: '… செய்வது நம் ஒவ்வொருவரின் பொறுப்பு.' }
    ],
    model: {
      paragraphs: [
        'Bonjour à tous,',
        'Je rejoins en partie Marc lorsqu’il affirme que les réseaux sociaux peuvent fragiliser la démocratie. Les fausses informations y circulent plus vite que les démentis, et les algorithmes, qui nous montrent surtout ce qui nous ressemble, enferment chacun dans ses propres certitudes. Lors de plusieurs élections récentes, des campagnes de manipulation ont d’ailleurs été mises en évidence.',
        'En revanche, je ne partage pas son avis sur la nécessité de contrôler strictement ces plateformes. Qui déciderait de ce qui peut être publié ? Un tel pouvoir pourrait facilement être utilisé pour faire taire les opposants. Sur ce point, Leïla a raison de rappeler que les réseaux ont aussi permis à des citoyens ordinaires de dénoncer des injustices et de s’organiser.',
        'À mon sens, le problème réside moins dans les réseaux eux-mêmes que dans leur fonctionnement opaque et dans notre manque de recul. Il ne s’agit donc pas de censurer, mais de réguler intelligemment. C’est pourquoi je plaide pour deux mesures complémentaires : d’une part, obliger les plateformes à rendre leurs algorithmes plus transparents et à signaler clairement les contenus sponsorisés ; d’autre part, développer l’éducation aux médias dès l’école, afin que chacun apprenne à vérifier une source.',
        'Les réseaux sociaux ne sont ni bons ni mauvais en soi : tout dépend de l’usage que nous en faisons. À chacun d’entre nous, aussi, de réfléchir avant de partager.',
        'Bonne soirée, Devi'
      ],
      ta: 'மாதிரியில்: இருவரின் கருத்துகளையும் பெயருடன் குறிப்பிடுதல், பகுதியான ஒப்புதல் (Je rejoins en partie), மறுப்பு (En revanche), ஒரு சொல்லாட்சிக் கேள்வி, நுணுக்கமான நிலைப்பாடு, இரண்டு முன்மொழிவுகள் (d’une part… d’autre part), மன்றத்துக்கு ஏற்ற விளிப்பும் முடிவும்.'
    },
    checklist: [
      'மற்றவர்களின் கருத்துகளைக் குறிப்பிட்டு அவற்றுக்குப் பதில் சொன்னேன்.',
      'உடன்படுவதையும் உடன்படாததையும் தெளிவாக வேறுபடுத்தினேன்.',
      'ஒரு நுணுக்கமான, தனிப்பட்ட நிலைப்பாட்டை எடுத்தேன்.',
      'குறைந்தது இரண்டு உறுதியான முன்மொழிவுகளைக் கொடுத்தேன்.',
      'மரியாதையான தொனியைக் கடைப்பிடித்தேன், யாரையும் தாக்கவில்லை.',
      'மன்றத்துக்கு ஏற்ற விளிப்பையும் முடிவையும் பயன்படுத்தினேன்.'
    ]
  },
  {
    id: 5,
    title: { fr: 'Lettre de motivation formelle', ta: 'முறையான விண்ணப்பக் கடிதம்' },
    intro: 'ஒரு வேலை வாய்ப்புக்கு, உங்கள் அனுபவத்தையும் திறன்களையும் நிறுவனத்தின் தேவைகளுடன் இணைத்து, நம்பவைக்கும் முறையான கடிதம் எழுதுங்கள்.',
    task: {
      ta: 'ஒரு பெரிய நகரின் சுற்றுலா அலுவலகம் "பன்மொழி வரவேற்பு ஆலோசகர்" பணிக்கு ஆள் தேடுகிறது: பல மொழிகள் தெரிந்திருக்க வேண்டும், பொதுமக்களுடன் பணியாற்றிய அனுபவம், கணினித் திறன். ஒரு முறையான விண்ணப்பக் கடிதம் எழுதுங்கள்: விளம்பரத்தைக் குறிப்பிடுங்கள், உங்கள் அனுபவத்தையும் திறன்களையும் உறுதியான எடுத்துக்காட்டுகளுடன் விளக்குங்கள், ஏன் இந்த நிறுவனம் என்று சொல்லுங்கள், ஒரு நேர்காணலைக் கேளுங்கள். உங்கள் சொந்த விவரங்களுக்குப் பதில் கற்பனையான விவரங்களைப் பயன்படுத்தலாம்.',
      fr: 'L’office de tourisme d’une grande ville recrute un(e) conseiller(ère) d’accueil multilingue. Rédigez votre lettre de motivation (230 à 280 mots).'
    },
    minWords: 230,
    maxWords: 280,
    phrases: [
      { fr: 'Votre annonce parue sur… a retenu toute mon attention.', ta: '… இல் வெளியான உங்கள் விளம்பரம் என் முழுக் கவனத்தையும் ஈர்த்தது.' },
      { fr: 'Fort(e) d’une expérience de… ans dans…', ta: '… துறையில் … ஆண்டு அனுபவத்துடன்…' },
      { fr: 'J’ai notamment eu l’occasion de…', ta: 'குறிப்பாக … செய்யும் வாய்ப்பு எனக்குக் கிடைத்தது.' },
      { fr: 'Ce poste correspond pleinement à mes aspirations.', ta: 'இந்தப் பணி என் விருப்பங்களுக்கு முழுமையாகப் பொருந்துகிறது.' },
      { fr: 'Je serais ravi(e) de vous exposer mes motivations lors d’un entretien.', ta: 'ஒரு நேர்காணலில் என் விருப்பங்களை விளக்க மகிழ்ச்சியடைவேன்.' },
      { fr: 'Je vous prie d’agréer, Madame, Monsieur, mes salutations distinguées.', ta: 'அம்மா, ஐயா, என் மரியாதையான வணக்கங்களை ஏற்றுக்கொள்ளுமாறு வேண்டுகிறேன்.' }
    ],
    model: {
      paragraphs: [
        'Madame, Monsieur,',
        'Votre annonce parue sur votre site internet pour un poste de conseiller d’accueil multilingue a retenu toute mon attention. Passionné par les échanges entre cultures, je souhaite vous proposer ma candidature.',
        'Fort d’une expérience de quatre ans dans l’accueil du public, j’ai d’abord travaillé comme réceptionniste dans un hôtel international, où je renseignais chaque jour des voyageurs venus du monde entier. J’ai notamment eu l’occasion d’organiser des visites guidées et de gérer des réclamations délicates, ce qui m’a appris à rester calme et à trouver rapidement des solutions. Je parle couramment le français, le tamoul et l’anglais, et je possède des notions d’espagnol. Par ailleurs, je maîtrise les outils de réservation en ligne et les logiciels de bureautique.',
        'Ce poste correspond pleinement à mes aspirations. Votre ville accueille un nombre croissant de visiteurs venus d’Asie du Sud, et je suis convaincu que ma connaissance de leur langue et de leurs habitudes constituerait un véritable atout pour votre équipe. J’apprécie également les valeurs de service public que défend votre office, ainsi que votre engagement en faveur d’un tourisme responsable.',
        'Rigoureux, souriant et curieux, je serais ravi de mettre mes compétences au service de vos visiteurs. Je me tiens à votre disposition pour vous exposer plus en détail mes motivations lors d’un entretien.',
        'Je vous prie d’agréer, Madame, Monsieur, mes salutations distinguées.',
        'Arun Kumar'
      ],
      ta: 'மாதிரியில்: விளம்பரக் குறிப்பு, அனுபவம் உறுதியான எடுத்துக்காட்டுகளுடன் (J’ai notamment eu l’occasion de…), மொழிகள், திறன்கள், நிறுவனத்துக்கு ஏன் பொருந்துகிறேன் (constituerait un atout), குணங்கள், நேர்காணல் கோரிக்கை, முறையான முடிவு. பெயரும் விவரங்களும் கற்பனையானவை.'
    },
    checklist: [
      'விளம்பரத்தையும் பணியையும் தொடக்கத்திலேயே குறிப்பிட்டேன்.',
      'என் அனுபவத்தை உறுதியான எடுத்துக்காட்டுகளுடன் விளக்கினேன்.',
      'என் திறன்களைப் பணியின் தேவைகளுடன் இணைத்தேன்.',
      'ஏன் இந்த நிறுவனம் என்று விளக்கினேன்.',
      'ஒரு நேர்காணலை மரியாதையாகக் கேட்டேன்.',
      'முறையான விளிப்பையும் முடிவையும் பயன்படுத்தினேன்.'
    ]
  },
  {
    id: 6,
    title: { fr: 'Essai argumenté : les transports gratuits', ta: 'வாதக் கட்டுரை: இலவசப் பொதுப் போக்குவரத்து' },
    intro: 'ஒரு சமூகக் கேள்விக்கு நன்மைகள், வரம்புகள், நுணுக்கமான முடிவு என்ற ஒழுங்கான கட்டமைப்புடன் ஒரு வாதக் கட்டுரை எழுதுங்கள்.',
    task: {
      ta: 'ஒரு செய்தி இணையதளம் கேட்கிறது: « பொதுப் போக்குவரத்து எல்லா நகரங்களிலும் இலவசமாக்கப்பட வேண்டுமா? » அறிமுகம், நன்மைகள், வரம்புகள், உங்கள் தனிப்பட்ட முன்மொழிவு, முடிவு ஆகியவற்றுடன் ஒரு வாதக் கட்டுரை எழுதுங்கள்.',
      fr: 'Les transports en commun doivent-ils devenir gratuits dans toutes les villes ? Rédigez un essai argumenté qui examine les avantages et les limites de cette mesure (230 à 280 mots).'
    },
    minWords: 230,
    maxWords: 280,
    phrases: [
      { fr: 'La question de … fait aujourd’hui débat.', ta: '… பற்றிய கேள்வி இன்று விவாதத்துக்குரியதாக உள்ளது.' },
      { fr: 'Les partisans de cette mesure font valoir que…', ta: 'இந்த நடவடிக்கையின் ஆதரவாளர்கள் … என்று வாதிடுகிறார்கள்.' },
      { fr: 'Force est pourtant de constater que…', ta: 'ஆனால் … என்பதை ஒப்புக்கொள்ளத்தான் வேண்டும்.' },
      { fr: 'Encore faut-il que…', ta: 'ஆனால் அதற்கு … நடக்க வேண்டும் (நிபந்தனை).' },
      { fr: 'Plutôt que de…, il vaudrait mieux…', ta: '… செய்வதை விட, … செய்வது நல்லது.' },
      { fr: 'Pour conclure, …', ta: 'முடிவாக, …' }
    ],
    model: {
      paragraphs: [
        'La question de la gratuité des transports en commun fait aujourd’hui débat. Plusieurs villes françaises l’ont déjà adoptée, et certains souhaitent l’étendre à tout le pays. Mais cette mesure tient-elle vraiment ses promesses ?',
        'Les partisans de la gratuité font valoir deux arguments principaux. Elle constitue d’abord une mesure de justice sociale, puisque le coût d’un abonnement pèse lourdement sur le budget des familles modestes. Elle permettrait ensuite de réduire la pollution, en incitant les automobilistes à laisser leur voiture au garage. De fait, dans les villes concernées, la fréquentation des bus a souvent fortement augmenté.',
        'Force est pourtant de constater que les nouveaux usagers sont surtout d’anciens piétons ou cyclistes. La circulation automobile, elle, diminue peu. En outre, la vente des billets finance une part importante du réseau : la supprimer oblige à augmenter les impôts ou à réduire les investissements, au risque de dégrader le service.',
        'Plutôt que de généraliser la gratuité, il vaudrait mieux, à mon sens, améliorer la qualité du réseau et proposer des tarifs adaptés aux revenus. Un bus fréquent, ponctuel et confortable attire davantage les automobilistes qu’un bus gratuit qui passe toutes les demi-heures. La gratuité totale pourrait néanmoins se justifier dans les petites villes, où les recettes sont faibles.',
        'Pour conclure, la gratuité est une idée séduisante, mais elle ne saurait remplacer une véritable politique de transport. Encore faut-il que les élus aient le courage d’investir sur le long terme.'
      ],
      ta: 'மாதிரியின் கட்டமைப்பு: கேள்வியுடன் அறிமுகம், ஆதரவாளர்களின் இரண்டு வாதங்கள், உண்மைத் தரவுகளுடன் வரம்புகள் (Force est de constater), தனிப்பட்ட முன்மொழிவு (Plutôt que de… il vaudrait mieux), நுணுக்கமான முடிவு.'
    },
    checklist: [
      'அறிமுகத்தில் தலைப்பை முன்வைத்து ஒரு கேள்வியை எழுப்பினேன்.',
      'ஆதரவாளர்களின் வாதங்களை நடுநிலையாக முன்வைத்தேன்.',
      'வரம்புகளை உறுதியான உண்மைகளுடன் விளக்கினேன்.',
      'ஒரு தனிப்பட்ட, நடைமுறைக்கு ஏற்ற மாற்றை முன்மொழிந்தேன்.',
      'B2 நிலை இணைப்புச் சொற்களைப் பயன்படுத்தினேன் (Force est de constater, En outre, Plutôt que de).',
      'சொல் எண்ணிக்கை 230 முதல் 280 வரை உள்ளது.'
    ]
  },
  {
    id: 7,
    title: { fr: 'Lettre de réclamation formelle', ta: 'முறையான புகார்க் கடிதம்' },
    intro: 'ஒரு நிறுவனத்துக்கு எதிரான பிரச்சினைக்கு, உண்மைகள், உங்கள் உரிமைகள், தெளிவான கோரிக்கை, காலக்கெடு ஆகியவற்றுடன் ஒரு முறையான புகார்க் கடிதம் எழுதுங்கள்.',
    task: {
      ta: 'ஒரு இடமாற்ற நிறுவனம் உங்கள் வீட்டுப் பொருட்களை மாற்றியது. இரண்டு நாள் தாமதமாக வந்தது, ஒரு அலமாரி உடைந்திருந்தது, உங்கள் தொலைபேசி அழைப்புகளுக்குப் பதில் இல்லை. நிறுவன இயக்குநருக்கு ஒரு முறையான கடிதம் எழுதுங்கள்: உண்மைகளை விவரியுங்கள், ஒப்பந்தத்தைக் குறிப்பிடுங்கள், இழப்பீடு கேளுங்கள், காலக்கெடு கொடுங்கள்.',
      fr: 'Une entreprise de déménagement a livré vos meubles avec deux jours de retard et une armoire a été cassée. Vos appels sont restés sans réponse. Écrivez une lettre de réclamation au directeur pour exposer les faits et exiger un dédommagement (230 à 280 mots).'
    },
    minWords: 230,
    maxWords: 280,
    phrases: [
      { fr: 'Objet : réclamation concernant…', ta: 'பொருள்: … தொடர்பான புகார்' },
      { fr: 'Par la présente, je souhaite porter à votre connaissance…', ta: 'இக்கடிதம் மூலம் … உங்கள் கவனத்துக்குக் கொண்டுவர விரும்புகிறேன்.' },
      { fr: 'Conformément au contrat signé le…, …', ta: '… அன்று கையெழுத்திட்ட ஒப்பந்தத்தின்படி, …' },
      { fr: 'Malgré mes nombreuses relances, …', ta: 'நான் பலமுறை நினைவூட்டியும், …' },
      { fr: 'Je vous demande par conséquent de…', ta: 'எனவே … செய்யுமாறு கேட்டுக்கொள்கிறேன்.' },
      { fr: 'À défaut de réponse sous quinze jours, je me verrai contraint(e) de…', ta: 'பதினைந்து நாட்களுக்குள் பதில் இல்லையெனில், … செய்ய வேண்டிய கட்டாயத்துக்கு ஆளாவேன்.' }
    ],
    model: {
      paragraphs: [
        'Objet : réclamation concernant le déménagement du 3 mars (dossier n° 4521)',
        'Monsieur le Directeur,',
        'Par la présente, je souhaite porter à votre connaissance les graves dysfonctionnements constatés lors de mon déménagement de Bobigny à Aulnay-sous-Bois.',
        'Conformément au contrat signé le 10 février, vos équipes devaient livrer mes meubles le 3 mars avant midi. Or, la livraison n’a eu lieu que le 5 mars, ce qui m’a contraint à dormir deux nuits chez des proches avec mes deux enfants et à poser deux jours de congé non prévus. De plus, lors du déchargement, j’ai constaté que mon armoire avait été cassée. J’ai immédiatement signalé ce dommage sur le bon de livraison, en présence de votre chef d’équipe, et j’ai pris plusieurs photos.',
        'Malgré mes nombreuses relances téléphoniques et deux courriels restés sans réponse, je n’ai obtenu aucune explication de la part de votre service client. Ce manque de considération me paraît inacceptable de la part d’une entreprise qui se présente comme un spécialiste du déménagement.',
        'Je vous demande par conséquent de bien vouloir me rembourser le prix de l’armoire, soit 450 euros, ainsi qu’une partie du montant du déménagement, en compensation du retard. Vous trouverez ci-joint une copie du contrat, du bon de livraison et des photos.',
        'À défaut de réponse sous quinze jours, je me verrai contraint de saisir le médiateur de la consommation.',
        'Je vous prie d’agréer, Monsieur le Directeur, l’expression de mes salutations distinguées.',
        'Vimal Raj'
      ],
      ta: 'மாதிரியின் கட்டமைப்பு: பொருள் வரி, முறையான தொடக்கம், ஒப்பந்தத்தைக் குறிப்பிட்டு உண்மைகள் (Or = ஆனால், எதிர்பார்ப்புக்கு மாறாக), விளைவுகள், ஆதாரங்கள், நினைவூட்டல்கள், எண்ணுடன் தெளிவான கோரிக்கை, காலக்கெடுவுடன் எச்சரிக்கை, முறையான முடிவு.'
    },
    checklist: [
      'பொருள் வரியையும் முறையான தொடக்கத்தையும் எழுதினேன்.',
      'தேதிகள், ஒப்பந்தம் ஆகியவற்றுடன் உண்மைகளைத் துல்லியமாக விவரித்தேன்.',
      'பிரச்சினையின் விளைவுகளைச் சொன்னேன்.',
      'ஆதாரங்களைக் குறிப்பிட்டேன் (ci-joint).',
      'தொகையுடன் தெளிவான கோரிக்கை வைத்து, ஒரு காலக்கெடு கொடுத்தேன்.',
      'உறுதியாக ஆனால் மரியாதையாக எழுதினேன்; அவமதிக்கும் சொற்கள் இல்லை.'
    ]
  },
  {
    id: 8,
    title: { fr: 'Article : présenter une initiative locale', ta: 'கட்டுரை: ஒரு உள்ளூர் முயற்சியை அறிமுகப்படுத்துதல்' },
    intro: 'ஓர் உள்ளூர் இதழுக்காக, ஒரு சமூக முயற்சியை விவரித்து, அதன் விளைவுகளை மதிப்பிட்டு, வாசகர்களை ஈர்க்கும் ஒரு கட்டுரை எழுதுங்கள்.',
    task: {
      ta: 'உங்கள் நகர இதழ் « எங்கள் பகுதியைக் கட்டியெழுப்புபவர்கள் » என்ற தொடருக்குக் கட்டுரைகளைக் கேட்கிறது. உங்களுக்குத் தெரிந்த ஒரு முயற்சியை (மொழி உதவி, சமூகத் தோட்டம், உணவு வங்கி…) அறிமுகப்படுத்துங்கள்: கவர்ச்சியான தலைப்பு, அது என்ன, யார் நடத்துகிறார்கள், அதன் விளைவுகள், சிரமங்கள், வாசகர்களுக்கு ஓர் அழைப்பு.',
      fr: 'Le magazine de votre ville publie une série intitulée « Ceux qui font vivre nos quartiers ». Rédigez un article présentant une initiative locale : son origine, son fonctionnement, ses résultats, ses difficultés, et un appel aux lecteurs (230 à 280 mots).'
    },
    minWords: 230,
    maxWords: 280,
    phrases: [
      { fr: 'Tous les samedis matin, …', ta: 'ஒவ்வொரு சனிக்கிழமை காலையும், … (காட்சியுடன் தொடங்குதல்)' },
      { fr: 'À l’origine de ce projet, …', ta: 'இந்தத் திட்டத்தின் தொடக்கத்தில், …' },
      { fr: 'Le principe est simple : …', ta: 'அடிப்படைக் கொள்கை எளிமையானது: …' },
      { fr: 'En trois ans, …', ta: 'மூன்று ஆண்டுகளில், …' },
      { fr: 'Tout n’est pas rose pour autant : …', ta: 'அதற்காக எல்லாம் இனிமையானதல்ல: …' },
      { fr: 'Avis aux volontaires : …', ta: 'தன்னார்வலர்களுக்கு ஓர் அறிவிப்பு: …' }
    ],
    model: {
      paragraphs: [
        'Les mots pour s’en sortir',
        'Tous les samedis matin, la petite salle de la maison de quartier des Tilleuls se remplit d’une étrange musique : on y entend du tamoul, de l’arabe, du dari et, surtout, beaucoup de français hésitant. Bienvenue à l’atelier « Parler pour agir ».',
        'À l’origine de ce projet, il y a Malathi, arrivée de Jaffna il y a vingt ans. « Quand je suis arrivée, je ne pouvais même pas expliquer au pharmacien ce dont mon fils avait besoin. Je ne voulais pas que d’autres vivent la même humiliation », raconte-t-elle.',
        'Le principe est simple : des bénévoles, souvent d’anciens apprenants, aident les nouveaux arrivants à maîtriser le français de la vie quotidienne. On s’entraîne à prendre un rendez-vous chez le médecin, à remplir un dossier de la CAF ou à se présenter à un employeur, grâce à des jeux de rôle.',
        'En trois ans, plus de deux cents personnes ont fréquenté l’atelier. Certaines ont trouvé un emploi, d’autres ont réussi le DELF, et toutes ont gagné en confiance.',
        'Tout n’est pas rose pour autant : la salle est trop petite, la liste d’attente s’allonge et les subventions de la mairie ne couvrent même pas les photocopies. L’association cherche donc un local plus grand et des financements durables.',
        'Avis aux volontaires : nul besoin d’être professeur pour rejoindre l’équipe. Un peu de patience, deux heures par semaine et l’envie de partager suffisent. Comme le dit Malathi en souriant, « chaque mot appris est une porte qui s’ouvre ».'
      ],
      ta: 'மாதிரியின் கட்டமைப்பு: கவர்ச்சியான தலைப்பு, ஒரு காட்சியுடன் தொடக்கம், நிறுவனரின் கதை மற்றும் நேரடி மேற்கோள், செயல்முறை, எண்களுடன் விளைவுகள், சிரமங்கள், வாசகர்களுக்கு அழைப்பு, ஒரு மேற்கோளுடன் முடிவு.'
    },
    checklist: [
      'ஒரு கவர்ச்சியான தலைப்பையும் உயிரோட்டமான தொடக்கத்தையும் எழுதினேன்.',
      'முயற்சியின் தோற்றத்தையும் செயல்முறையையும் விளக்கினேன்.',
      'குறைந்தது ஒரு நேரடி மேற்கோளைச் சேர்த்தேன்.',
      'விளைவுகளை எண்களுடனும் உதாரணங்களுடனும் சொன்னேன்.',
      'சிரமங்களையும் குறிப்பிட்டு, நடுநிலையாக இருந்தேன்.',
      'வாசகர்களுக்கு ஓர் அழைப்புடன் முடித்தேன்.'
    ]
  },
  {
    id: 9,
    title: { fr: 'Courrier des lecteurs : transmettre sa langue', ta: 'வாசகர் கடிதம்: தாய்மொழியைக் கடத்துதல்' },
    intro: 'ஒரு நாளிதழ்க் கட்டுரைக்குப் பதிலாக, தனிப்பட்ட அனுபவத்தையும் வாதங்களையும் இணைத்து, உங்கள் கருத்தைத் தெரிவிக்கும் வாசகர் கடிதம் எழுதுங்கள்.',
    task: {
      ta: 'ஒரு நாளிதழ், « புலம்பெயர்ந்த பிள்ளைகள் வீட்டிலும் பிரெஞ்சு மட்டுமே பேச வேண்டும் » என்று ஒரு கல்வியாளர் சொல்லும் கட்டுரையை வெளியிட்டது. ஆசிரியர் குழுவுக்கு ஒரு கடிதம் எழுதுங்கள்: எந்தக் கட்டுரைக்குப் பதில் சொல்கிறீர்கள் என்று குறிப்பிடுங்கள், உங்கள் உடன்பாட்டை அல்லது மாறுபாட்டைச் சொல்லுங்கள், உங்கள் அனுபவத்தையும் வாதங்களையும் தாருங்கள், ஒரு முன்மொழிவுடன் முடியுங்கள்.',
      fr: 'Un journal a publié un article dans lequel un éducateur conseille aux familles immigrées de ne parler que français à la maison. Écrivez au courrier des lecteurs pour réagir, en vous appuyant sur votre expérience et sur des arguments (230 à 280 mots).'
    },
    minWords: 230,
    maxWords: 280,
    phrases: [
      { fr: 'C’est avec un vif intérêt, mais aussi une certaine inquiétude, que j’ai lu…', ta: '… ஐ மிகுந்த ஆர்வத்துடன், ஆனால் ஓரளவு கவலையுடனும் படித்தேன்.' },
      { fr: 'Si je partage son souci de…, je ne peux souscrire à…', ta: '… பற்றிய அவருடைய அக்கறையை நான் பகிர்ந்தாலும், … ஐ ஏற்க முடியாது.' },
      { fr: 'Mon expérience personnelle en témoigne : …', ta: 'என் தனிப்பட்ட அனுபவம் அதற்குச் சான்று: …' },
      { fr: 'Loin de…, … au contraire…', ta: '… ஆக இருப்பதற்குப் பதிலாக, மாறாக …' },
      { fr: 'Ne vaudrait-il pas mieux… ?', ta: '… செய்வது நல்லதல்லவா? (சொல்லாட்சிக் கேள்வி)' },
      { fr: 'Je vous prie d’agréer…', ta: 'என் வணக்கங்களை ஏற்றுக்கொள்ளுங்கள் (முறையான முடிவு)…' }
    ],
    model: {
      paragraphs: [
        'Madame, Monsieur,',
        'C’est avec un vif intérêt, mais aussi une certaine inquiétude, que j’ai lu l’article publié le 12 novembre, dans lequel un éducateur recommande aux familles immigrées de ne parler que français à leurs enfants.',
        'Si je partage son souci de voir ces enfants réussir à l’école, je ne peux souscrire à sa conclusion. Mon expérience personnelle en témoigne : arrivé du Sri Lanka à l’âge de huit ans, j’ai continué à parler tamoul avec mes parents. Loin de me freiner, cette langue m’a au contraire aidé, car je savais déjà lire et raisonner sur une langue. J’ai obtenu mon baccalauréat avec mention, et je parle aujourd’hui un français que l’on me dit irréprochable.',
        'Par ailleurs, de nombreux chercheurs ont montré qu’un enfant qui maîtrise sa langue maternelle apprend plus facilement une seconde langue. À l’inverse, des parents contraints de s’exprimer dans un français approximatif transmettent moins de vocabulaire et d’émotions. Sans oublier que l’enfant qui perd sa langue perd aussi le lien avec ses grands-parents et une partie de son identité.',
        'Ne vaudrait-il pas mieux encourager les familles à parler leur langue à la maison, tout en offrant aux enfants un accès riche au français à l’école, à la bibliothèque ou dans les activités sportives ? Les deux langues ne sont pas rivales, mais complémentaires.',
        'Je vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées.',
        'Arjun Pathmanathan, Sevran'
      ],
      ta: 'மாதிரியின் கட்டமைப்பு: எந்தக் கட்டுரை என்று குறிப்பிடுதல், பகுதி உடன்பாடும் மாறுபாடும் (Si je partage… je ne peux souscrire), தனிப்பட்ட சான்று, ஆய்வு வாதம், எதிர் விளைவுகள், சொல்லாட்சிக் கேள்வியுடன் முன்மொழிவு, முறையான முடிவு.'
    },
    checklist: [
      'எந்தக் கட்டுரைக்குப் பதில் சொல்கிறேன் என்று தெளிவாகக் குறிப்பிட்டேன்.',
      'என் நிலைப்பாட்டை நுணுக்கமாகச் சொன்னேன் (பகுதி உடன்பாடு, பகுதி மாறுபாடு).',
      'தனிப்பட்ட அனுபவத்தை ஒரு சான்றாகப் பயன்படுத்தினேன்.',
      'தனிப்பட்ட அனுபவத்தைத் தாண்டி ஒரு பொதுவான வாதத்தையும் தந்தேன்.',
      'ஒரு முன்மொழிவுடன் முடித்தேன் (சொல்லாட்சிக் கேள்வி பயன்படுத்தலாம்).',
      'முறையான மொழிநடையைக் கடைப்பிடித்தேன் (vous, formule de politesse).'
    ]
  },
  {
    id: 10,
    title: { fr: 'Proposition écrite à sa direction', ta: 'நிர்வாகத்துக்கு எழுத்து மூலமான முன்மொழிவு' },
    intro: 'உங்கள் பணியிடத்தில் ஒரு பிரச்சினையைக் கண்டறிந்து, ஆதாரங்களுடன் விளக்கி, உறுதியான தீர்வுகளை முன்மொழியும் ஒரு தொழில்முறைக் குறிப்பை எழுதுங்கள்.',
    task: {
      ta: 'நீங்கள் ஒரு கிடங்கில் குழுத் தலைவர். கடந்த மாதங்களில் சரக்குத் தூக்கிகள் சம்பந்தப்பட்ட சில சிறு விபத்துகள் நடந்துள்ளன. தள இயக்குநருக்கு ஒரு குறிப்பு எழுதுங்கள்: நிலைமையை எண்களுடன் விவரியுங்கள், காரணங்களை ஆராயுங்கள், மூன்று உறுதியான நடவடிக்கைகளை முன்மொழியுங்கள், ஒரு கூட்டத்தைக் கேளுங்கள்.',
      fr: 'Vous êtes chef d’équipe dans un entrepôt. Plusieurs incidents impliquant des chariots ont eu lieu ces derniers mois. Rédigez une note à la directrice du site : décrivez la situation, analysez les causes, proposez des mesures concrètes et demandez une réunion (230 à 280 mots).'
    },
    minWords: 230,
    maxWords: 280,
    phrases: [
      { fr: 'Objet : proposition visant à…', ta: 'பொருள்: … நோக்கிலான முன்மொழிவு' },
      { fr: 'Depuis…, nous avons recensé…', ta: '… முதல், … ஐப் பதிவு செய்துள்ளோம்.' },
      { fr: 'Après analyse, il apparaît que…', ta: 'ஆய்வுக்குப் பின், … என்று தெரிகிறது.' },
      { fr: 'Afin de remédier à cette situation, je propose…', ta: 'இந்த நிலைமையைச் சரிசெய்ய, … ஐ முன்மொழிகிறேன்.' },
      { fr: 'Ces mesures présenteraient l’avantage de…', ta: 'இந்த நடவடிக்கைகள் … என்ற நன்மையைக் கொண்டிருக்கும்.' },
      { fr: 'Je me tiens à votre disposition pour…', ta: '… க்காக உங்களுக்காகத் தயாராக இருக்கிறேன்.' }
    ],
    model: {
      paragraphs: [
        'Objet : proposition visant à renforcer la sécurité dans la zone de préparation',
        'Madame la Directrice,',
        'Depuis le mois de septembre, nous avons recensé six incidents impliquant des chariots élévateurs dans la zone de préparation des commandes. Aucun n’a entraîné de blessure grave, mais deux préparateurs ont été légèrement touchés et plusieurs palettes ont été endommagées. Je crains qu’un accident plus sérieux ne finisse par se produire.',
        'Après analyse avec l’équipe, il apparaît que ces incidents ont trois causes principales. D’abord, les allées réservées aux piétons ne sont plus clairement marquées au sol. Ensuite, l’éclairage est insuffisant au fond du bâtiment, surtout pendant le poste de nuit. Enfin, l’augmentation des commandes en fin d’année pousse certains caristes à rouler trop vite.',
        'Afin de remédier à cette situation, je propose trois mesures. Il s’agirait premièrement de refaire le marquage des allées piétonnes et d’installer des miroirs aux intersections. Il conviendrait ensuite de remplacer les éclairages défectueux. Je suggère enfin d’organiser, chaque mois, un court rappel des règles de circulation, animé par un cariste expérimenté.',
        'Ces mesures présenteraient l’avantage d’être rapides à mettre en œuvre et peu coûteuses, au regard du coût humain et financier d’un accident. Elles montreraient aussi aux salariés que leur sécurité est une priorité.',
        'Je me tiens à votre disposition pour en discuter lors d’une réunion, avec le responsable sécurité, à la date qui vous conviendra.',
        'Veuillez agréer, Madame la Directrice, mes salutations respectueuses.',
        'Rajan Sivakumar, chef d’équipe'
      ],
      ta: 'மாதிரியின் கட்டமைப்பு: பொருள் வரி, எண்களுடன் நிலைமை, மூன்று காரணங்கள் (D’abord, Ensuite, Enfin), conditionnel-இல் மூன்று முன்மொழிவுகள் (Il s’agirait, Il conviendrait), நன்மைகள், கூட்டக் கோரிக்கை, முறையான முடிவு.'
    },
    checklist: [
      'பொருள் வரியுடனும் முறையான தொடக்கத்துடனும் எழுதினேன்.',
      'நிலைமையை உறுதியான எண்களுடன் விவரித்தேன்.',
      'காரணங்களை ஒழுங்காக ஆராய்ந்தேன் (D’abord, Ensuite, Enfin).',
      'conditionnel-இல் உறுதியான, நடைமுறைக்கு ஏற்ற நடவடிக்கைகளை முன்மொழிந்தேன்.',
      'முன்மொழிவுகளின் நன்மைகளை விளக்கினேன்.',
      'ஒரு கூட்டத்தைக் கேட்டு, முறையாக முடித்தேன்.'
    ]
  }
];

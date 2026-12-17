// Examen blanc B2 n° 2 « type DELF ». BROUILLON : à faire relire par un enseignant de FLE tamoulophone.
// Sujet ORIGINAL rédigé pour l'application, pas un sujet officiel. Format : voir ../../exam-catalog.js.
export default {
  id: 2,
  title: { fr: 'Éducation et transmission', ta: 'கல்வியும் அறிவுக் கடத்தலும்' },
  intro: 'இந்த இரண்டாவது மாதிரித் தேர்வு பள்ளி, உயர்கல்வி, தலைமுறைகளுக்கு இடையிலான அறிவுக் கடத்தல் ஆகிய தலைப்புகளைச் சுற்றி அமைந்துள்ளது. நேர்காணல்களையும் அறிக்கைகளையும் நுணுக்கமாகப் புரிந்துகொள்ளுதல், வாதக் கட்டுரைகளைப் படித்தல், ஒரு வாதக் கடிதம் எழுதுதல், ஒரு நிலைப்பாட்டை முன்வைத்து விவாதித்தல்.',
  co: {
    exercises: [
      {
        title: { fr: 'Interview : les devoirs à la maison', ta: 'நேர்காணல்: வீட்டுப்பாடம்' },
        plays: 1, // une seule écoute (interview, bulletin d'informations) : format DELF B2
        situation: 'ஒரு வானொலி நிகழ்ச்சியில், கல்வியியல் ஆய்வாளர் ஒருவர் வீட்டுப்பாடத்தின் பயன் பற்றிப் பேசுகிறார். அவரது வாதங்களையும் நுணுக்கங்களையும் கவனியுங்கள்.',
        sound: 'radio',
        voices: { 'Le journaliste': 'm', 'La chercheuse': 'f' },
        lines: [
          { who: 'Le journaliste', fr: 'Les devoirs à la maison sont théoriquement interdits à l’école primaire depuis des décennies, et pourtant presque tous les enfants en font. Comment l’expliquez-vous ?', ta: 'தொடக்கப் பள்ளியில் வீட்டுப்பாடம் பல பத்தாண்டுகளாகக் கோட்பாட்டளவில் தடை செய்யப்பட்டுள்ளது, இருந்தும் ஏறக்குறைய எல்லாக் குழந்தைகளும் அதைச் செய்கிறார்கள். இதை எப்படி விளக்குகிறீர்கள்?' },
          { who: 'La chercheuse', fr: 'C’est d’abord une demande des parents. Beaucoup considèrent que les devoirs sont le seul moyen de savoir ce que leur enfant apprend en classe. Les enseignants, eux, craignent d’être jugés peu exigeants s’ils n’en donnent pas.', ta: 'முதலில் அது பெற்றோரின் கோரிக்கை. வகுப்பில் தங்கள் குழந்தை என்ன கற்கிறது என்று அறிய வீட்டுப்பாடமே ஒரே வழி என்று பலர் கருதுகிறார்கள். ஆசிரியர்களோ, வீட்டுப்பாடம் கொடுக்காவிட்டால் கண்டிப்பு இல்லாதவர்களாகக் கருதப்படுவோம் என்று அஞ்சுகிறார்கள்.' },
          { who: 'Le journaliste', fr: 'Mais est-ce que ça fonctionne ? Les élèves progressent-ils grâce aux devoirs ?', ta: 'ஆனால் அது பலன் தருகிறதா? வீட்டுப்பாடத்தால் மாணவர்கள் முன்னேறுகிறார்களா?' },
          { who: 'La chercheuse', fr: 'Les études sont nuancées. Pour les plus grands, au collège, un travail personnel court et bien expliqué a un effet positif. En revanche, à l’école primaire, les devoirs creusent surtout les inégalités : l’enfant dont les parents ont fait des études sera aidé, l’autre se retrouvera seul face à un exercice qu’il n’a pas compris.', ta: 'ஆய்வுகள் நுணுக்கமானவை. உயர் வகுப்புகளில், நடுநிலைப் பள்ளியில், குறுகிய, நன்கு விளக்கப்பட்ட தனிப்பணி நல்ல விளைவைத் தருகிறது. மாறாக, தொடக்கப் பள்ளியில் வீட்டுப்பாடம் பெரும்பாலும் ஏற்றத்தாழ்வுகளை ஆழப்படுத்துகிறது: படித்த பெற்றோரின் குழந்தைக்கு உதவி கிடைக்கும், மற்ற குழந்தை புரியாத பயிற்சியின் முன் தனியாக இருக்கும்.' },
          { who: 'Le journaliste', fr: 'Que proposez-vous alors ?', ta: 'அப்படியானால் என்ன முன்மொழிகிறீர்கள்?' },
          { who: 'La chercheuse', fr: 'Que le travail personnel se fasse à l’école, pendant des études surveillées gratuites, avec des adultes formés. Et que les parents soient informés autrement, par un cahier de liaison ou des rencontres régulières. Supprimer les devoirs sans rien proposer à la place serait une erreur.', ta: 'தனிப்பணி பள்ளியிலேயே, பயிற்சி பெற்ற பெரியவர்களுடன், இலவசக் கண்காணிப்புப் படிப்பு நேரத்தில் நடக்க வேண்டும். பெற்றோருக்குத் தொடர்புக் குறிப்பேடு அல்லது வழக்கமான சந்திப்புகள் மூலம் வேறு விதமாகத் தகவல் தர வேண்டும். மாற்று எதுவும் இல்லாமல் வீட்டுப்பாடத்தை நீக்குவது தவறாகும்.' }
        ],
        questions: [
          { fr: 'Selon la chercheuse, pourquoi les enseignants continuent-ils à donner des devoirs ?', ta: 'ஆய்வாளரின்படி, ஆசிரியர்கள் ஏன் தொடர்ந்து வீட்டுப்பாடம் கொடுக்கிறார்கள்?', options: ['Parce que la loi les y oblige', 'Parce qu’ils craignent de paraître peu exigeants', 'Parce que les élèves le demandent'], answer: 1, explanation: '"craignent d’être jugés peu exigeants" = கண்டிப்பு இல்லாதவர்களாகக் கருதப்படுவோம் என்ற அச்சம்.' },
          { fr: 'Pourquoi les parents sont-ils attachés aux devoirs ?', ta: 'பெற்றோர் ஏன் வீட்டுப்பாடத்தை விரும்புகிறார்கள்?', options: ['Pour occuper leurs enfants le soir', 'Pour savoir ce que leur enfant apprend', 'Pour préparer les examens'], answer: 1, explanation: 'வகுப்பில் குழந்தை என்ன கற்கிறது என்று அறிய ஒரே வழி என்று கருதுகிறார்கள்.' },
          { fr: 'Que disent les études sur les devoirs au collège ?', ta: 'நடுநிலைப் பள்ளியில் வீட்டுப்பாடம் பற்றி ஆய்வுகள் என்ன சொல்கின்றன?', options: ['Ils sont toujours inutiles', 'Un travail court et bien expliqué a un effet positif', 'Ils doivent durer au moins deux heures'], answer: 1, explanation: '"un travail personnel court et bien expliqué a un effet positif" = குறுகிய, நன்கு விளக்கப்பட்ட பணி பயனுள்ளது.' },
          { fr: 'Quel est le principal problème des devoirs à l’école primaire ?', ta: 'தொடக்கப் பள்ளியில் வீட்டுப்பாடத்தின் முக்கியப் பிரச்சினை என்ன?', options: ['Ils fatiguent les enseignants', 'Ils renforcent les inégalités entre les familles', 'Ils sont trop faciles'], answer: 1, explanation: '"les devoirs creusent surtout les inégalités" = ஏற்றத்தாழ்வுகளை ஆழப்படுத்துகின்றன.' },
          { fr: 'Quelle est la position finale de la chercheuse ?', ta: 'ஆய்வாளரின் இறுதி நிலைப்பாடு என்ன?', options: ['Supprimer purement et simplement les devoirs', 'Organiser le travail personnel à l’école et informer les parents autrement', 'Donner plus de devoirs aux élèves en difficulté'], answer: 1, explanation: 'பள்ளியிலேயே கண்காணிப்புப் படிப்பு, பெற்றோருக்கு வேறு வழியில் தகவல்; மாற்று இல்லாமல் நீக்குவது தவறு.' }
        ]
      },
      {
        title: { fr: 'Reportage : l’apprentissage, une voie d’excellence ?', ta: 'அறிக்கை: தொழிற்பயிற்சி, ஒரு சிறந்த வழியா?' },
        situation: 'ஒரு வானொலி அறிக்கை, தொழிற்பயிற்சி (apprentissage) மூலம் படிக்கும் இளைஞர்களைப் பற்றியது. அறிக்கை வெவ்வேறு தரப்புகளை முன்வைக்கிறது.',
        sound: 'radio',
        voices: { 'Le reporter': 'm2', Inès: 'f', 'Le chef d’entreprise': 'm' },
        lines: [
          { who: 'Le reporter', fr: 'Longtemps considéré comme une voie de second choix, l’apprentissage attire aujourd’hui un nombre record de jeunes : ils alternent cours à l’école et travail en entreprise, tout en étant payés.', ta: 'நீண்ட காலமாக இரண்டாம் தரத் தேர்வாகக் கருதப்பட்ட தொழிற்பயிற்சி, இன்று சாதனை அளவு இளைஞர்களை ஈர்க்கிறது: அவர்கள் பள்ளி வகுப்புகளையும் நிறுவன வேலையையும் மாறி மாறிச் செய்கிறார்கள், அதற்கு ஊதியமும் பெறுகிறார்கள்.' },
          { who: 'Inès', fr: 'Je prépare un diplôme d’ingénieure en alternance. Mes amis de fac me trouvaient courageuse, mais moi, je n’aurais jamais pu payer mes études autrement. Et à la fin, j’aurai trois ans d’expérience sur mon CV.', ta: 'நான் மாற்று முறையில் பொறியாளர் பட்டத்துக்குப் படிக்கிறேன். பல்கலைக்கழக நண்பர்கள் என்னைத் துணிச்சலானவள் என்றார்கள், ஆனால் வேறு வழியில் என் படிப்புக்குப் பணம் செலுத்தியிருக்க முடியாது. இறுதியில், என் சுயவிவரக் குறிப்பில் மூன்று ஆண்டு அனுபவம் இருக்கும்.' },
          { who: 'Le reporter', fr: 'Pour les entreprises, l’intérêt est double : former des jeunes selon leurs besoins et bénéficier d’aides publiques importantes.', ta: 'நிறுவனங்களுக்கு இரட்டைப் பயன்: தங்கள் தேவைகளுக்கு ஏற்ப இளைஞர்களைப் பயிற்றுவித்தல், கணிசமான அரசு உதவிகளைப் பெறுதல்.' },
          { who: 'Le chef d’entreprise', fr: 'Ces aides nous ont permis d’embaucher quatre apprentis cette année. Mais soyons honnêtes : si elles disparaissaient demain, beaucoup de petites entreprises comme la mienne ne pourraient plus suivre.', ta: 'இந்த உதவிகளால் இந்த ஆண்டு நான்கு பயிற்சியாளர்களை வேலைக்கு எடுக்க முடிந்தது. ஆனால் நேர்மையாகச் சொன்னால்: அவை நாளை மறைந்தால், என்னுடையது போன்ற பல சிறு நிறுவனங்களால் தொடர முடியாது.' },
          { who: 'Le reporter', fr: 'Reste une question : un apprenti sur quatre abandonne avant la fin de son contrat, souvent à cause de conditions de travail difficiles ou d’un mauvais accompagnement.', ta: 'ஒரு கேள்வி மிஞ்சுகிறது: நான்கில் ஒரு பயிற்சியாளர் ஒப்பந்தம் முடியும் முன் கைவிடுகிறார், பெரும்பாலும் கடினமான வேலைச் சூழல் அல்லது மோசமான வழிகாட்டுதல் காரணமாக.' }
        ],
        questions: [
          { fr: 'Comment l’apprentissage était-il perçu autrefois ?', ta: 'முன்பு தொழிற்பயிற்சி எப்படிப் பார்க்கப்பட்டது?', options: ['Comme une voie d’excellence', 'Comme une voie de second choix', 'Comme une voie réservée aux ingénieurs'], answer: 1, explanation: '"Longtemps considéré comme une voie de second choix" = இரண்டாம் தரத் தேர்வு.' },
          { fr: 'Pourquoi Inès a-t-elle choisi l’alternance ?', ta: 'இனேஸ் ஏன் மாற்று முறையைத் தேர்ந்தெடுத்தாள்?', options: ['Parce qu’elle n’a pas été acceptée à l’université', 'Pour financer ses études et acquérir de l’expérience', 'Parce que ses parents travaillent dans l’entreprise'], answer: 1, explanation: 'வேறு வழியில் படிப்புக்குப் பணம் செலுத்த முடியாது; மூன்று ஆண்டு அனுபவமும் கிடைக்கும்.' },
          { fr: 'Que reconnaît le chef d’entreprise ?', ta: 'நிறுவனத் தலைவர் எதை ஒப்புக்கொள்கிறார்?', options: ['Les apprentis coûtent trop cher', 'Sans les aides publiques, beaucoup de petites entreprises arrêteraient', 'Les apprentis sont moins efficaces'], answer: 1, explanation: 'உதவிகள் மறைந்தால் பல சிறு நிறுவனங்களால் தொடர முடியாது.' },
          { fr: 'Quel problème le reportage signale-t-il à la fin ?', ta: 'அறிக்கை இறுதியில் எந்தப் பிரச்சினையைச் சுட்டிக்காட்டுகிறது?', options: ['Les salaires des apprentis sont trop bas', 'Un apprenti sur quatre abandonne avant la fin', 'Les écoles manquent de professeurs'], answer: 1, explanation: '"un apprenti sur quatre abandonne" = நான்கில் ஒருவர் கைவிடுகிறார்.' }
        ]
      },
      {
        title: { fr: 'Chronique : les langues d’origine à l’école', ta: 'பத்தி: பள்ளியில் தாய்மொழிகள்' },
        situation: 'ஒரு வானொலிப் பத்தியில், ஒரு பத்தியாளர் பள்ளிகளில் புலம்பெயர்ந்தோரின் மொழிகளைக் கற்பிப்பது பற்றித் தன் கருத்தைச் சொல்கிறார்.',
        sound: 'radio',
        voices: { 'La chroniqueuse': 'f2' },
        lines: [
          { who: 'La chroniqueuse', fr: 'On entend souvent dire que, pour bien s’intégrer, un enfant d’immigrés devrait parler uniquement français, même à la maison. Les linguistes affirment exactement le contraire.', ta: 'நன்றாக ஒருங்கிணைய, புலம்பெயர்ந்தோரின் குழந்தை வீட்டிலும் பிரெஞ்சு மட்டுமே பேச வேண்டும் என்று அடிக்கடி கேட்கிறோம். மொழியியலாளர்கள் அதற்கு நேர் எதிராகக் கூறுகிறார்கள்.' },
          { who: 'La chroniqueuse', fr: 'Un enfant qui maîtrise bien sa langue maternelle apprend plus facilement une deuxième langue, car il a déjà compris comment fonctionne un système linguistique. À l’inverse, des parents qui s’obligent à parler un français approximatif transmettent moins de vocabulaire et moins d’émotions.', ta: 'தாய்மொழியை நன்கு அறிந்த குழந்தை இரண்டாவது மொழியை எளிதாகக் கற்கிறது, ஏனெனில் ஒரு மொழி அமைப்பு எப்படி இயங்குகிறது என்று ஏற்கெனவே புரிந்துகொண்டுள்ளது. மாறாக, அரைகுறைப் பிரெஞ்சு பேசத் தங்களைக் கட்டாயப்படுத்தும் பெற்றோர் குறைவான சொற்களையும் குறைவான உணர்வுகளையும் கடத்துகிறார்கள்.' },
          { who: 'La chroniqueuse', fr: 'Alors pourquoi l’arabe, le tamoul ou le portugais restent-ils si rares dans nos collèges, quand l’allemand ou l’italien y ont toute leur place ? Il ne s’agit pas de remplacer le français, mais de cesser de considérer certaines langues comme un handicap.', ta: 'அப்படியானால் ஜெர்மன், இத்தாலியம் நம் பள்ளிகளில் முழு இடம் பெற்றிருக்கும்போது, அரபு, தமிழ், போர்த்துகீசியம் ஏன் இவ்வளவு அரிதாக உள்ளன? இது பிரெஞ்சை மாற்றுவது பற்றியதல்ல, சில மொழிகளை ஒரு குறைபாடாகக் கருதுவதை நிறுத்துவது பற்றியது.' }
        ],
        questions: [
          { fr: 'Quelle idée reçue la chroniqueuse conteste-t-elle ?', ta: 'பத்தியாளர் எந்தப் பொதுக் கருத்தை மறுக்கிறார்?', options: ['Il faut apprendre l’anglais très tôt', 'Un enfant d’immigrés devrait parler uniquement français', 'Les langues étrangères sont inutiles'], answer: 1, explanation: 'வீட்டிலும் பிரெஞ்சு மட்டுமே பேச வேண்டும் என்ற கருத்தை மொழியியலாளர்கள் மறுக்கிறார்கள்.' },
          { fr: 'Pourquoi un enfant qui maîtrise sa langue maternelle apprend-il plus facilement le français ?', ta: 'தாய்மொழியை அறிந்த குழந்தை ஏன் பிரெஞ்சை எளிதாகக் கற்கிறது?', options: ['Parce qu’il a déjà compris le fonctionnement d’une langue', 'Parce que les langues se ressemblent', 'Parce qu’il a plus de temps'], answer: 0, explanation: 'ஒரு மொழி அமைப்பு எப்படி இயங்குகிறது என்று ஏற்கெனவே புரிந்துகொண்டுள்ளது.' },
          { fr: 'Que demande finalement la chroniqueuse ?', ta: 'இறுதியில் பத்தியாளர் என்ன கேட்கிறார்?', options: ['Remplacer le français par les langues d’origine', 'Ne plus considérer certaines langues comme un handicap', 'Supprimer l’allemand et l’italien'], answer: 1, explanation: 'பிரெஞ்சை மாற்றுவதல்ல, சில மொழிகளைக் குறைபாடாகக் கருதுவதை நிறுத்துவது.' }
        ]
      },
      {
        title: { fr: 'Flash info : les résultats du baccalauréat', ta: 'செய்திச் சுருக்கம்: உயர்நிலைத் தேர்வு முடிவுகள்' },
        plays: 1, // une seule écoute (interview, bulletin d'informations) : format DELF B2
        situation: 'வானொலியில் ஒரு குறுகிய செய்திச் சுருக்கம். எண்களையும் வெவ்வேறு எதிர்வினைகளையும் கவனியுங்கள்.',
        sound: 'radio',
        voices: { 'Le présentateur': 'm' },
        lines: [
          { who: 'Le présentateur', fr: 'Les résultats du baccalauréat sont tombés ce matin : quatre-vingt-onze pour cent des candidats ont obtenu leur diplôme, un taux légèrement inférieur à celui de l’an dernier.', ta: 'உயர்நிலைத் தேர்வு முடிவுகள் இன்று காலை வெளியாகின: தொண்ணூற்றொரு சதவீதத் தேர்வர்கள் பட்டயம் பெற்றனர், இது கடந்த ஆண்டைவிடச் சற்றுக் குறைவு.' },
          { who: 'Le présentateur', fr: 'Le ministère y voit la preuve d’une exigence retrouvée, tandis que plusieurs syndicats d’enseignants dénoncent des épreuves organisées dans la précipitation après les grèves du printemps.', ta: 'அமைச்சகம் இதை மீண்டும் வந்த கண்டிப்புக்குச் சான்றாகக் காண்கிறது, அதேசமயம் பல ஆசிரியர் சங்கங்கள், வசந்தகால வேலைநிறுத்தங்களுக்குப் பிறகு அவசரமாக நடத்தப்பட்ட தேர்வுகளைக் கண்டிக்கின்றன.' },
          { who: 'Le présentateur', fr: 'Les candidats ajournés de peu pourront passer les oraux de rattrapage dès lundi.', ta: 'சிறு வித்தியாசத்தில் தோல்வியடைந்தவர்கள் திங்கள் முதல் மீள்வாய்மொழித் தேர்வுகளை எழுதலாம்.' }
        ],
        questions: [
          { fr: 'Comment le taux de réussite a-t-il évolué ?', ta: 'தேர்ச்சி விகிதம் எப்படி மாறியுள்ளது?', options: ['Il a fortement augmenté', 'Il a légèrement baissé', 'Il est resté identique'], answer: 1, explanation: '"un taux légèrement inférieur à celui de l’an dernier" = சற்றுக் குறைவு.' },
          { fr: 'Comment le ministère interprète-t-il ce résultat ?', ta: 'அமைச்சகம் இந்த முடிவை எப்படி விளக்குகிறது?', options: ['Comme la preuve d’une exigence retrouvée', 'Comme un échec des enseignants', 'Comme une conséquence des grèves'], answer: 0, explanation: '"la preuve d’une exigence retrouvée" = மீண்டும் வந்த கண்டிப்புக்குச் சான்று.' },
          { fr: 'Que reprochent les syndicats d’enseignants ?', ta: 'ஆசிரியர் சங்கங்கள் என்ன குற்றம் சாட்டுகின்றன?', options: ['Des sujets trop faciles', 'Des épreuves organisées dans la précipitation', 'Des résultats publiés trop tard'], answer: 1, explanation: 'வேலைநிறுத்தங்களுக்குப் பிறகு அவசரமாக நடத்தப்பட்ட தேர்வுகள்.' }
        ]
      }
    ]
  },
  ce: {
    exercises: [
      {
        title: { fr: 'L’université à distance', ta: 'தொலைதூரப் பல்கலைக்கழகம்' },
        situation: 'ஒரு வார இதழில் தொலைதூரக் கல்வி பற்றிய இந்தக் கட்டுரையைப் படியுங்கள். ஆசிரியரின் நுணுக்கங்களைக் கவனியுங்கள்.',
        document: {
          kind: 'Article',
          title: 'Étudier en ligne : liberté ou solitude ?',
          paragraphs: [
            'Depuis quelques années, les formations universitaires entièrement à distance se multiplient. Leurs promoteurs y voient une révolution : un salarié de quarante ans, une mère de famille ou un habitant d’une petite ville peuvent désormais obtenir un diplôme sans quitter leur domicile ni abandonner leur emploi.',
            'Les chiffres invitent pourtant à la prudence. Dans certaines formations en ligne, à peine un inscrit sur trois va jusqu’au bout de l’année. Les chercheurs avancent plusieurs explications : la difficulté à s’organiser seul, l’absence d’échanges informels avec d’autres étudiants, mais aussi une conception des cours qui se contente parfois de filmer un professeur devant un tableau.',
            'Les formations qui réussissent ont un point commun : elles ne considèrent pas la distance comme une simple économie de moyens. Elles prévoient des tuteurs disponibles, des travaux de groupe obligatoires et, souvent, quelques journées de regroupement sur place.',
            'Autrement dit, l’enseignement à distance n’est pas moins coûteux que l’enseignement traditionnel, s’il est bien fait. Le risque serait que des universités sous-financées y voient surtout un moyen d’accueillir plus d’étudiants avec moins d’enseignants.'
          ]
        },
        questions: [
          { fr: 'Selon ses promoteurs, quel est le principal avantage de l’université à distance ?', ta: 'அதன் ஆதரவாளர்களின்படி, தொலைதூரப் பல்கலைக்கழகத்தின் முக்கிய நன்மை என்ன?', options: ['Elle est moins chère', 'Elle permet d’étudier sans quitter son domicile ni son emploi', 'Les diplômes sont plus faciles'], answer: 1, explanation: 'வீட்டை விட்டோ வேலையை விட்டோ போகாமல் பட்டம் பெறலாம்.' },
          { fr: 'Quel chiffre invite à la prudence ?', ta: 'எந்த எண் எச்சரிக்கையாக இருக்கத் தூண்டுகிறது?', options: ['Un inscrit sur trois seulement termine l’année', 'Les frais ont triplé', 'Un étudiant sur trois est étranger'], answer: 0, explanation: '"à peine un inscrit sur trois va jusqu’au bout" = மூவரில் ஒருவர் மட்டுமே முடிக்கிறார்.' },
          { fr: 'Quelle critique l’auteur fait-il à certains cours en ligne ?', ta: 'சில இணைய வகுப்புகள் மீது ஆசிரியர் என்ன விமர்சனம் வைக்கிறார்?', options: ['Ils sont trop longs', 'Ils se limitent à filmer un professeur devant un tableau', 'Ils sont en anglais'], answer: 1, explanation: 'பலகை முன் ஆசிரியரைப் படம் பிடிப்பதோடு நின்றுவிடுகின்றன.' },
          { fr: 'Qu’ont en commun les formations qui réussissent ?', ta: 'வெற்றிபெறும் பயிற்சிகளின் பொதுத்தன்மை என்ன?', options: ['Elles sont gratuites', 'Elles prévoient tuteurs, travaux de groupe et regroupements', 'Elles n’ont pas d’examen'], answer: 1, explanation: 'வழிகாட்டிகள், கட்டாயக் குழுப்பணி, சில நேரடிச் சந்திப்பு நாட்கள்.' }
        ]
      },
      {
        title: { fr: 'Tribune : faut-il supprimer les notes ?', ta: 'கருத்துரை: மதிப்பெண்களை நீக்க வேண்டுமா?' },
        situation: 'ஒரு நாளிதழில் ஓர் ஆசிரியர் எழுதிய இந்தக் கருத்துரையைப் படியுங்கள்.',
        document: {
          kind: 'Tribune',
          title: 'Les notes ne mesurent pas ce que nous croyons',
          paragraphs: [
            'Je suis professeur de mathématiques depuis vingt-deux ans, et j’ai longtemps défendu les notes sur vingt. Elles me semblaient simples, lisibles par tous, et justes. J’ai changé d’avis.',
            'Une expérience célèbre l’a montré : la même copie, corrigée par plusieurs enseignants, peut recevoir des notes allant de huit à quinze. Plus grave, une mauvaise note décourage souvent l’élève qui en aurait le plus besoin, sans lui dire précisément ce qu’il doit améliorer.',
            'Dans ma classe, j’ai remplacé les notes par des compétences : « acquis », « en cours d’acquisition », « non acquis », accompagnées d’un commentaire. Les élèves les plus faibles osent davantage poser des questions, et les meilleurs ne se contentent plus de calculer leur moyenne.',
            'Je ne prétends pas que ce système soit parfait. Les parents sont parfois déroutés, et il demande plus de temps de correction. Mais il a le mérite de rappeler que l’école est faite pour apprendre, et non pour classer.'
          ]
        },
        questions: [
          { fr: 'Quelle était l’opinion de l’auteur sur les notes autrefois ?', ta: 'முன்பு மதிப்பெண்கள் பற்றி ஆசிரியரின் கருத்து என்ன?', options: ['Il les trouvait injustes', 'Il les défendait car elles semblaient simples et justes', 'Il ne s’y intéressait pas'], answer: 1, explanation: 'எளிமையானவை, எல்லோருக்கும் புரிபவை, நியாயமானவை என்று ஆதரித்தார்; இப்போது கருத்தை மாற்றிக்கொண்டார்.' },
          { fr: 'Que montre l’expérience citée ?', ta: 'குறிப்பிடப்பட்ட சோதனை எதைக் காட்டுகிறது?', options: ['Que les élèves trichent', 'Qu’une même copie peut recevoir des notes très différentes', 'Que les notes motivent les élèves'], answer: 1, explanation: 'ஒரே விடைத்தாள் எட்டு முதல் பதினைந்து வரை வெவ்வேறு மதிப்பெண்கள் பெறலாம்.' },
          { fr: 'Quel effet le nouveau système a-t-il sur les élèves les plus faibles ?', ta: 'புதிய முறை பலவீனமான மாணவர்கள் மீது என்ன விளைவை ஏற்படுத்துகிறது?', options: ['Ils osent davantage poser des questions', 'Ils travaillent moins', 'Ils changent de classe'], answer: 0, explanation: '"osent davantage poser des questions" = அதிகமாகக் கேள்வி கேட்கத் துணிகிறார்கள்.' },
          { fr: 'Quelles limites l’auteur reconnaît-il ?', ta: 'ஆசிரியர் எந்த வரம்புகளை ஒப்புக்கொள்கிறார்?', options: ['Les élèves n’aiment pas ce système', 'Les parents sont déroutés et la correction prend plus de temps', 'Le système est interdit par le ministère'], answer: 1, explanation: 'பெற்றோர் குழம்புகிறார்கள், திருத்துவதற்கு அதிக நேரம் தேவை.' }
        ]
      },
      {
        title: { fr: 'Le mentorat entre générations', ta: 'தலைமுறைகளுக்கு இடையிலான வழிகாட்டுதல்' },
        situation: 'ஒரு சங்கத்தின் இதழில் வெளியான இந்தக் கட்டுரையைப் படியுங்கள்.',
        document: {
          kind: 'Article de vulgarisation',
          title: 'Quand les retraités accompagnent les jeunes vers l’emploi',
          paragraphs: [
            'Ingénieurs, comptables, artisans : chaque année, des milliers de retraités quittent le monde du travail avec des décennies d’expérience. Dans le même temps, de nombreux jeunes diplômés, notamment issus des quartiers populaires, peinent à trouver leur premier emploi faute de réseau.',
            'Le mentorat cherche à rapprocher ces deux mondes. Pendant six mois, un retraité bénévole rencontre un jeune une fois toutes les deux semaines : il l’aide à rédiger son CV, le prépare aux entretiens et, surtout, lui ouvre son carnet d’adresses.',
            'Les résultats sont encourageants : sept jeunes accompagnés sur dix trouvent un emploi ou une formation dans l’année. Les mentors, de leur côté, disent y trouver un sentiment d’utilité qui leur manquait depuis leur départ à la retraite.',
            'Les associations reconnaissent toutefois une limite : les jeunes les plus éloignés de l’emploi, sans diplôme, sont rarement orientés vers ces dispositifs, qui profitent d’abord à ceux qui en ont déjà les codes.'
          ]
        },
        questions: [
          { fr: 'Quel problème rencontrent de nombreux jeunes diplômés ?', ta: 'பல இளம் பட்டதாரிகள் என்ன பிரச்சினையைச் சந்திக்கிறார்கள்?', options: ['Ils n’ont pas de diplôme', 'Ils manquent de réseau pour trouver un premier emploi', 'Ils refusent les emplois proposés'], answer: 1, explanation: '"faute de réseau" = தொடர்புகள் இல்லாமை.' },
          { fr: 'Que fait le mentor pour le jeune ?', ta: 'வழிகாட்டி இளைஞருக்கு என்ன செய்கிறார்?', options: ['Il lui donne de l’argent', 'Il l’aide pour son CV, les entretiens et lui ouvre son réseau', 'Il l’embauche dans son entreprise'], answer: 1, explanation: 'சுயவிவரக் குறிப்பு, நேர்காணல் தயாரிப்பு, தொடர்புகளைத் திறத்தல்.' },
          { fr: 'Qu’en retirent les mentors ?', ta: 'வழிகாட்டிகள் என்ன பெறுகிறார்கள்?', options: ['Un salaire complémentaire', 'Un sentiment d’utilité', 'Une formation gratuite'], answer: 1, explanation: '"un sentiment d’utilité qui leur manquait" = பயனுள்ளவராக உணர்தல்.' },
          { fr: 'Quelle limite les associations reconnaissent-elles ?', ta: 'சங்கங்கள் எந்த வரம்பை ஒப்புக்கொள்கின்றன?', options: ['Il n’y a pas assez de retraités', 'Les jeunes sans diplôme en profitent rarement', 'Le programme est trop court'], answer: 1, explanation: 'பட்டம் இல்லாத, வேலையிலிருந்து மிகத் தொலைவில் உள்ள இளைஞர்கள் அரிதாகவே பயன்பெறுகிறார்கள்.' }
        ]
      }
    ]
  },
  pe: {
    tasks: [
      {
        title: { fr: 'Lettre au directeur d’établissement', ta: 'பள்ளி இயக்குநருக்கு ஒரு கடிதம்' },
        task: {
          ta: 'உங்கள் பிள்ளையின் நடுநிலைப் பள்ளி, வகுப்பறைகளில் மாணவர்களின் தொலைபேசிகளை முழுமையாகத் தடை செய்து, அதற்குப் பதிலாக எல்லா மாணவர்களுக்கும் பள்ளியின் கைக்கணினிகளைக் கொடுக்க முடிவு செய்துள்ளது. பெற்றோர் சார்பாக இயக்குநருக்கு ஒரு முறையான வாதக் கடிதம் எழுதுங்கள்: முடிவை விவரியுங்கள், அதன் நன்மைகளையும் தீமைகளையும் ஆராயுங்கள், உங்கள் நிலைப்பாட்டை நியாயப்படுத்தி, உறுதியான முன்மொழிவுகளைக் கொடுங்கள். குறைந்தது 250 சொற்கள்.',
          fr: 'Le collège de votre enfant interdit les téléphones et distribue des tablettes à tous les élèves. Au nom des parents, écrivez une lettre formelle et argumentée au directeur (250 mots minimum).'
        },
        minWords: 250,
        model: {
          paragraphs: [
            'Monsieur le Principal,',
            'Au nom de l’association des parents d’élèves, je me permets de réagir à la décision annoncée lors du dernier conseil d’administration : interdire les téléphones portables dans l’établissement et équiper chaque élève d’une tablette fournie par le collège.',
            'Nous saluons sans réserve la première partie de cette mesure. Nombre de parents constatent que leurs enfants, sollicités en permanence par les notifications, ont du mal à se concentrer, et certains conflits entre élèves naissent sur les réseaux sociaux avant d’éclater dans la cour. Libérer le temps scolaire de ces écrans personnels nous paraît donc légitime.',
            'En revanche, la distribution généralisée de tablettes soulève plusieurs interrogations. D’une part, il nous semble paradoxal de retirer un écran pour en imposer un autre, alors même que les médecins recommandent de limiter l’exposition des adolescents. D’autre part, le coût de ce matériel, de sa maintenance et de son renouvellement risque de peser sur d’autres projets, comme les sorties pédagogiques ou le soutien scolaire. Enfin, rien n’a été prévu pour accompagner les familles qui ne disposent pas d’une connexion internet à la maison.',
            'C’est pourquoi nous vous proposons de mettre en place ces tablettes de manière progressive, uniquement dans les disciplines où elles apportent une réelle plus-value, et de consacrer une partie du budget à des ateliers d’éducation aux médias, ouverts aux élèves comme aux parents.',
            'Nous restons à votre disposition pour en discuter lors d’une prochaine rencontre et vous prions d’agréer, Monsieur le Principal, l’expression de nos salutations distinguées.',
            'Pour l’association des parents d’élèves, Meena Rajendran'
          ],
          ta: 'மாதிரியில்: முறையான விளிப்பும் முடிவும், சூழலை விவரிக்கும் அறிமுகம், ஒரு பகுதியை ஆதரித்தல் (Nous saluons sans réserve…), வரிசையான எதிர்வாதங்கள் (D’une part, D’autre part, Enfin), உறுதியான முன்மொழிவு (C’est pourquoi nous vous proposons…). alors même que, risquer de, apporter une plus-value போன்ற B2 வெளிப்பாடுகளைக் கவனியுங்கள்.'
        }
      }
    ],
    grid: [
      { ta: 'பணியை மதித்தேன்: முறையான கடித வடிவம், சூழல் விவரிப்பு, குறைந்தது 250 சொற்கள்.', points: 3 },
      { ta: 'நன்மைகளையும் தீமைகளையும் ஆராய்ந்து, என் நிலைப்பாட்டைத் தெளிவாக வாதிட்டேன்.', points: 5 },
      { ta: 'உறுதியான எடுத்துக்காட்டுகளையும் ஒரு நடைமுறை முன்மொழிவையும் கொடுத்தேன்.', points: 3 },
      { ta: 'உரை ஒழுங்காக உள்ளது: பத்திகள், பல்வேறு இணைப்புச் சொற்கள், தர்க்கரீதியான முன்னேற்றம்.', points: 4 },
      { ta: 'துல்லியமான, பல்வேறு சொற்களைப் பயன்படுத்தினேன், ஒரே சொல்லைத் திரும்பத் திரும்பப் பயன்படுத்தவில்லை.', points: 4 },
      { ta: 'சிக்கலான வாக்கிய அமைப்புகளைச் சரியாகப் பயன்படுத்தினேன்: நிபந்தனை, விருப்ப வினை, உறவுப் பெயர்ச்சொற்கள்.', points: 6 }
    ]
  },
  po: {
    parts: [
      {
        title: { fr: 'Présenter et défendre un point de vue', ta: 'ஒரு நிலைப்பாட்டை முன்வைத்து வாதிடுதல்' },
        task: {
          ta: 'கீழே உள்ள சிறு ஆவணத்தைப் படியுங்கள் (முப்பது நிமிடத் தயாரிப்பு). அது எழுப்பும் கேள்வியை அறிமுகப்படுத்தி, ஒழுங்கான திட்டத்துடன், வாதங்களும் எடுத்துக்காட்டுகளும் கொண்டு உங்கள் நிலைப்பாட்டைச் சுமார் ஐந்து முதல் ஏழு நிமிடம் முன்வையுங்கள்.',
          fr: 'Dégagez le problème soulevé par le document, puis présentez et défendez votre point de vue de manière structurée.'
        },
        cues: ['« Plusieurs pays envisagent de rendre l’école obligatoire jusqu’à dix-huit ans. Pour ses défenseurs, c’est le meilleur moyen de lutter contre le décrochage. Pour ses opposants, garder à l’école des jeunes qui n’en veulent plus ne sert à rien. »'],
        model: [
          { fr: 'Ce document pose une question de fond : faut-il obliger tous les jeunes à rester en formation jusqu’à dix-huit ans ?', ta: 'இந்த ஆவணம் ஓர் அடிப்படைக் கேள்வியை எழுப்புகிறது: எல்லா இளைஞர்களையும் பதினெட்டு வயது வரை பயிற்சியில் இருக்கக் கட்டாயப்படுத்த வேண்டுமா?' },
          { fr: 'J’examinerai d’abord les arguments en faveur de cette mesure, puis ses limites, avant de proposer une position nuancée.', ta: 'முதலில் இந்த நடவடிக்கைக்கு ஆதரவான வாதங்களையும், பிறகு அதன் வரம்புகளையும் ஆராய்ந்து, நுணுக்கமான ஒரு நிலைப்பாட்டை முன்மொழிவேன்.' },
          { fr: 'D’un côté, un jeune qui quitte l’école à seize ans sans diplôme a beaucoup moins de chances de trouver un emploi stable.', ta: 'ஒரு பக்கம், பதினாறு வயதில் பட்டம் இல்லாமல் பள்ளியை விட்டுச் செல்லும் இளைஞருக்கு நிலையான வேலை கிடைக்கும் வாய்ப்பு மிகக் குறைவு.' },
          { fr: 'De l’autre, l’obligation n’a de sens que si l’on propose des parcours variés : apprentissage, service civique, formation professionnelle.', ta: 'மறுபக்கம், பல்வேறு வழிகளை வழங்கினால் மட்டுமே கட்டாயத்துக்குப் பொருள் உண்டு: தொழிற்பயிற்சி, குடிமைச் சேவை, தொழில்முறைப் பயிற்சி.' },
          { fr: 'Par exemple, mon cousin s’ennuyait au lycée, mais il s’est épanoui dans un apprentissage en mécanique.', ta: 'எடுத்துக்காட்டாக, என் உறவினர் உயர்நிலைப் பள்ளியில் சலிப்படைந்தார், ஆனால் இயந்திரவியல் தொழிற்பயிற்சியில் சிறந்து விளங்கினார்.' },
          { fr: 'En conclusion, je suis favorable à une obligation de formation, et non à une obligation de rester assis en classe.', ta: 'முடிவாக, வகுப்பில் உட்கார்ந்திருக்கும் கட்டாயத்தை அல்ல, பயிற்சிக் கட்டாயத்தையே ஆதரிக்கிறேன்.' }
        ]
      },
      {
        title: { fr: 'Débat avec l’examinateur', ta: 'தேர்வாளருடன் விவாதம்' },
        task: {
          ta: 'உங்கள் உரைக்குப் பிறகு, தேர்வாளர் உங்கள் கருத்தை எதிர்த்துக் கேள்விகள் கேட்பார். அமைதியாகக் கேட்டு, சரியான கருத்துகளை ஒப்புக்கொண்டு, உங்கள் நிலைப்பாட்டை வாதங்களுடன் பாதுகாத்து, தேவைப்பட்டால் அதை நுணுக்கப்படுத்துங்கள். கீழே உள்ள கேள்விகளுக்குப் பதில் சொல்லிப் பழகுங்கள்.',
          fr: 'Répondez aux objections de l’examinateur : nuancez, concédez si nécessaire et défendez votre position.'
        },
        cues: ['Mais qui va financer toutes ces formations supplémentaires ?', 'Un jeune de dix-sept ans n’est-il pas assez mûr pour choisir de travailler ?', 'Dans votre pays d’origine, comment cela se passe-t-il ?'],
        dialogue: [
          { who: 'examiner', fr: 'Votre proposition est séduisante, mais qui va financer toutes ces formations supplémentaires ?', ta: 'உங்கள் முன்மொழிவு கவர்ச்சிகரமானது, ஆனால் இந்தக் கூடுதல் பயிற்சிகளுக்கு யார் நிதியளிப்பார்கள்?' },
          { who: 'learner', ta: 'செலவை ஒப்புக்கொண்டு, அது ஒரு முதலீடு என்று வாதிடுங்கள்.', example: { fr: 'C’est vrai que cela a un coût. Mais un jeune sans qualification coûte aussi très cher à la société, en aides sociales notamment. Il s’agit donc plutôt d’un investissement.', ta: 'இதற்குச் செலவு உண்டு என்பது உண்மை. ஆனால் தகுதி இல்லாத இளைஞரும் சமூகத்துக்கு, குறிப்பாகச் சமூக உதவிகளில், அதிகச் செலவாகிறார். எனவே இது ஒரு முதலீடு.' } },
          { who: 'examiner', fr: 'Un jeune de dix-sept ans n’est-il pas assez mûr pour décider de travailler ?', ta: 'பதினேழு வயது இளைஞர் வேலை செய்ய முடிவெடுக்கும் அளவுக்கு முதிர்ச்சியடையவில்லையா?' },
          { who: 'learner', ta: 'நுணுக்கப்படுத்துங்கள்: வேலையும் பயிற்சியும் ஒன்றாக இருக்கலாம்.', example: { fr: 'Certains le sont, bien sûr. Mais justement, l’apprentissage permet de travailler tout en se formant : on ne lui interdit pas de travailler, on lui garantit un diplôme.', ta: 'சிலர் முதிர்ச்சியடைந்தவர்கள்தான். ஆனால் தொழிற்பயிற்சி வேலை செய்துகொண்டே பயிற்சி பெற உதவுகிறது: வேலையைத் தடுக்கவில்லை, ஒரு பட்டத்தை உறுதி செய்கிறோம்.' } }
        ],
        model: [
          { fr: 'Je reconnais que la question du financement est réelle, mais le décrochage coûte encore plus cher.', ta: 'நிதி பற்றிய கேள்வி உண்மையானது என்று ஒப்புக்கொள்கிறேன், ஆனால் படிப்பைக் கைவிடுவது இன்னும் அதிகச் செலவாகும்.' },
          { fr: 'Je ne dis pas qu’il faut interdire de travailler, mais qu’il faut garantir une qualification.', ta: 'வேலை செய்வதைத் தடுக்க வேண்டும் என்று சொல்லவில்லை, ஒரு தகுதியை உறுதி செய்ய வேண்டும் என்கிறேன்.' },
          { fr: 'Au Sri Lanka, beaucoup de jeunes quittent l’école tôt pour aider leur famille, et ils le regrettent souvent plus tard.', ta: 'இலங்கையில், பல இளைஞர்கள் குடும்பத்துக்கு உதவ சீக்கிரமே பள்ளியை விடுகிறார்கள், பின்னர் அடிக்கடி வருந்துகிறார்கள்.' }
        ]
      }
    ],
    grid: [
      { ta: 'ஆவணம் எழுப்பும் கேள்வியைத் தெளிவாக அறிமுகப்படுத்தினேன்.', points: 3 },
      { ta: 'என் உரைக்கு ஒரு தெளிவான திட்டம் இருந்தது, அதை அறிவித்துப் பின்பற்றினேன்.', points: 4 },
      { ta: 'என் நிலைப்பாட்டை உறுதியான வாதங்களுடனும் எடுத்துக்காட்டுகளுடனும் வாதிட்டேன்.', points: 4 },
      { ta: 'விவாதத்தில் எதிர்வாதங்களுக்குப் பதில் சொல்லி, ஒப்புக்கொண்டு, நுணுக்கப்படுத்தினேன்.', points: 4 },
      { ta: 'துல்லியமான, பல்வேறு சொற்களைப் பயன்படுத்தினேன்.', points: 4 },
      { ta: 'சிக்கலான இலக்கண அமைப்புகளைப் பெரும்பாலும் சரியாகப் பயன்படுத்தினேன்.', points: 4 },
      { ta: 'உச்சரிப்பும் ஒலியோட்டமும் தெளிவாகவும் இயல்பாகவும் இருந்தன.', points: 2 }
    ]
  }
};

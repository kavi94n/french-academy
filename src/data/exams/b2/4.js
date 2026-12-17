// Examen blanc B2 n° 4 « type DELF ». BROUILLON : à faire relire par un enseignant de FLE tamoulophone.
// Sujet ORIGINAL rédigé pour l'application, pas un sujet officiel. Format : voir ../../exam-catalog.js.
export default {
  id: 4,
  title: { fr: 'Médias et information', ta: 'ஊடகங்களும் தகவலும்' },
  intro: 'இந்த நான்காவது மாதிரித் தேர்வு செய்தி ஊடகங்கள், பொய்த் தகவல்கள், செயற்கை நுண்ணறிவு, தனிப்பட்ட தரவுகள் ஆகிய தலைப்புகளைச் சுற்றி அமைந்துள்ளது. கேட்டல் பகுதியில், பேசுபவர்களின் நோக்கத்தையும் தொனியையும் கவனியுங்கள்.',
  co: {
    exercises: [
      {
        title: { fr: 'Interview : vérifier l’information', ta: 'நேர்காணல்: தகவலைச் சரிபார்த்தல்' },
        plays: 1, // une seule écoute (interview, bulletin d'informations) : format DELF B2
        situation: 'ஒரு வானொலி நிகழ்ச்சியில், பொய்ச் செய்திகளைச் சரிபார்க்கும் பிரிவில் பணிபுரியும் ஒரு பத்திரிகையாளர் தன் வேலையைப் பற்றிப் பேசுகிறார்.',
        sound: 'radio',
        voices: { 'Le présentateur': 'm2', 'La journaliste': 'f' },
        lines: [
          { who: 'Le présentateur', fr: 'Vous dirigez une cellule de vérification des faits dans une grande rédaction. Concrètement, comment travaillez-vous ?', ta: 'ஒரு பெரிய செய்தி நிறுவனத்தில் உண்மை சரிபார்ப்புப் பிரிவை நீங்கள் வழிநடத்துகிறீர்கள். நடைமுறையில், எப்படி வேலை செய்கிறீர்கள்?' },
          { who: 'La journaliste', fr: 'Nous repérons chaque matin les contenus qui circulent le plus sur les réseaux sociaux. Pour une photo, par exemple, on recherche son origine : très souvent, une image présentée comme récente date en réalité de plusieurs années, ou provient d’un autre pays.', ta: 'ஒவ்வொரு காலையும் சமூக ஊடகங்களில் அதிகம் பரவும் உள்ளடக்கங்களைக் கண்டறிகிறோம். ஒரு புகைப்படத்துக்கு, எடுத்துக்காட்டாக, அதன் மூலத்தைத் தேடுகிறோம்: மிக அடிக்கடி, சமீபத்தியதாகக் காட்டப்படும் படம் உண்மையில் பல ஆண்டுகள் பழையது, அல்லது வேறொரு நாட்டிலிருந்து வந்தது.' },
          { who: 'Le présentateur', fr: 'Avec l’intelligence artificielle, votre travail devient-il plus difficile ?', ta: 'செயற்கை நுண்ணறிவால், உங்கள் வேலை கடினமாகிறதா?' },
          { who: 'La journaliste', fr: 'Beaucoup plus. On peut désormais fabriquer en quelques minutes une vidéo où un responsable politique prononce un discours qu’il n’a jamais tenu. Les outils de détection progressent, mais toujours avec un temps de retard.', ta: 'மிகவும் அதிகமாக. ஓர் அரசியல் தலைவர் ஒருபோதும் பேசாத உரையைப் பேசுவது போன்ற காணொளியை இப்போது சில நிமிடங்களில் உருவாக்கலாம். கண்டறியும் கருவிகள் முன்னேறுகின்றன, ஆனால் எப்போதும் ஒரு படி பின்தங்கியே.' },
          { who: 'Le présentateur', fr: 'Que peut faire chaque citoyen ?', ta: 'ஒவ்வொரு குடிமகனும் என்ன செய்யலாம்?' },
          { who: 'La journaliste', fr: 'Se poser trois questions avant de partager : qui a publié ce contenu ? D’autres médias sérieux en parlent-ils ? Et surtout, pourquoi est-ce que cette information me met en colère ? Car les fausses informations sont précisément conçues pour provoquer des émotions fortes.', ta: 'பகிரும் முன் மூன்று கேள்விகள் கேட்க வேண்டும்: இந்த உள்ளடக்கத்தை யார் வெளியிட்டார்? வேறு நம்பகமான ஊடகங்கள் இதைப் பற்றிப் பேசுகின்றனவா? முக்கியமாக, இந்தத் தகவல் ஏன் என்னைக் கோபப்படுத்துகிறது? ஏனெனில் பொய்த் தகவல்கள் துல்லியமாக வலுவான உணர்வுகளைத் தூண்டவே வடிவமைக்கப்படுகின்றன.' }
        ],
        questions: [
          { fr: 'Comment la journaliste commence-t-elle sa journée ?', ta: 'பத்திரிகையாளர் தன் நாளை எப்படித் தொடங்குகிறார்?', options: ['En écrivant des articles', 'En repérant les contenus les plus partagés sur les réseaux sociaux', 'En interviewant des responsables politiques'], answer: 1, explanation: 'சமூக ஊடகங்களில் அதிகம் பரவும் உள்ளடக்கங்களைக் கண்டறிகிறார்.' },
          { fr: 'Quel problème rencontre-t-on souvent avec les photos ?', ta: 'புகைப்படங்களில் அடிக்கடி என்ன பிரச்சினை?', options: ['Elles sont de mauvaise qualité', 'Elles sont anciennes ou viennent d’un autre pays', 'Elles sont protégées par le droit d’auteur'], answer: 1, explanation: 'சமீபத்தியதாகக் காட்டப்படும் படம் பல ஆண்டுகள் பழையது அல்லது வேறு நாட்டிலிருந்து வந்தது.' },
          { fr: 'Que dit-elle des outils de détection ?', ta: 'கண்டறியும் கருவிகள் பற்றி அவர் என்ன சொல்கிறார்?', options: ['Ils sont parfaits', 'Ils progressent mais ont toujours du retard', 'Ils n’existent pas encore'], answer: 1, explanation: 'கண்டறியும் கருவிகள் முன்னேறுகின்றன, ஆனால் எப்போதும் ஒரு படி பின்தங்கியே.' },
          { fr: 'Quelle est la troisième question à se poser ?', ta: 'கேட்க வேண்டிய மூன்றாவது கேள்வி என்ன?', options: ['Combien de personnes ont aimé ce contenu ?', 'Pourquoi cette information me met-elle en colère ?', 'Est-ce que l’image est belle ?'], answer: 1, explanation: 'இந்தத் தகவல் ஏன் என்னைக் கோபப்படுத்துகிறது என்று கேட்க வேண்டும்.' },
          { fr: 'Pourquoi cette dernière question est-elle importante ?', ta: 'இந்தக் கடைசிக் கேள்வி ஏன் முக்கியம்?', options: ['Parce que les fausses informations cherchent à provoquer des émotions fortes', 'Parce que la colère est mauvaise pour la santé', 'Parce que les médias sérieux ne parlent jamais d’émotions'], answer: 0, explanation: 'பொய்த் தகவல்கள் வலுவான உணர்வுகளைத் தூண்டவே வடிவமைக்கப்படுகின்றன.' }
        ]
      },
      {
        title: { fr: 'Reportage : la presse locale en danger', ta: 'அறிக்கை: ஆபத்தில் உள்ளூர் நாளிதழ்கள்' },
        situation: 'ஒரு வானொலி அறிக்கை, மூடப்படும் உள்ளூர் நாளிதழ்கள் பற்றியது. வெவ்வேறு பேச்சாளர்களின் கருத்துகளைக் கவனியுங்கள்.',
        sound: 'radio',
        voices: { 'Le reporter': 'm', 'Le rédacteur en chef': 'm2', 'Une lectrice': 'f2' },
        lines: [
          { who: 'Le reporter', fr: 'Depuis vingt ans, des dizaines de journaux locaux ont disparu en France. Les lecteurs vieillissent, les recettes publicitaires partent vers les géants du numérique, et les abonnements en ligne ne compensent pas les pertes.', ta: 'இருபது ஆண்டுகளாக, பிரான்சில் டஜன் கணக்கான உள்ளூர் நாளிதழ்கள் மறைந்துவிட்டன. வாசகர்கள் வயதாகிறார்கள், விளம்பர வருவாய் இணைய ராட்சதர்களிடம் செல்கிறது, இணையச் சந்தாக்கள் இழப்புகளை ஈடுசெய்வதில்லை.' },
          { who: 'Le rédacteur en chef', fr: 'Nous sommes passés de quinze journalistes à six. Nous couvrons toujours les conseils municipaux, les tribunaux, les fermetures d’usines. Si nous n’y allons pas, personne n’ira : aucun réseau social ne fera ce travail.', ta: 'பதினைந்து பத்திரிகையாளர்களிலிருந்து ஆறு பேராகக் குறைந்துவிட்டோம். நகர மன்றக் கூட்டங்கள், நீதிமன்றங்கள், தொழிற்சாலை மூடல்கள் ஆகியவற்றை இன்னும் செய்தியாக்குகிறோம். நாங்கள் போகாவிட்டால் யாரும் போக மாட்டார்கள்: எந்தச் சமூக ஊடகமும் இந்த வேலையைச் செய்யாது.' },
          { who: 'Le reporter', fr: 'Des chercheurs américains ont d’ailleurs observé que, dans les villes privées de journal local, la participation aux élections municipales recule et les dépenses publiques augmentent, faute de contrôle.', ta: 'உள்ளூர் நாளிதழ் இல்லாத நகரங்களில், கண்காணிப்பு இல்லாததால், நகராட்சித் தேர்தல்களில் வாக்களிப்பு குறைகிறது, பொதுச் செலவுகள் அதிகரிக்கின்றன என்று அமெரிக்க ஆய்வாளர்கள் கவனித்துள்ளனர்.' },
          { who: 'Une lectrice', fr: 'Je lis le journal tous les matins depuis cinquante ans. Mes petits-enfants, eux, ne savent même pas qu’il existe. Je leur ai offert un abonnement numérique pour Noël, on verra bien.', ta: 'ஐம்பது ஆண்டுகளாக ஒவ்வொரு காலையும் நாளிதழ் படிக்கிறேன். என் பேரப்பிள்ளைகளுக்கோ அது இருப்பதே தெரியாது. கிறிஸ்துமஸுக்கு அவர்களுக்கு ஓர் இணையச் சந்தா பரிசளித்தேன், பார்ப்போம்.' }
        ],
        questions: [
          { fr: 'Quelles causes expliquent la disparition des journaux locaux ?', ta: 'உள்ளூர் நாளிதழ்கள் மறைவதற்கு என்ன காரணங்கள்?', options: ['La censure du gouvernement', 'Le vieillissement des lecteurs et la perte des recettes publicitaires', 'Le prix du papier uniquement'], answer: 1, explanation: 'வாசகர்கள் வயதாகிறார்கள், விளம்பர வருவாய் இணைய நிறுவனங்களிடம் செல்கிறது.' },
          { fr: 'Pourquoi le rédacteur en chef juge-t-il son travail indispensable ?', ta: 'தலைமை ஆசிரியர் தன் வேலையை ஏன் இன்றியமையாததாகக் கருதுகிறார்?', options: ['Parce que personne d’autre ne couvrira l’actualité locale', 'Parce que son journal est le plus ancien', 'Parce que les réseaux sociaux le copient'], answer: 0, explanation: '"Si nous n’y allons pas, personne n’ira" = நாங்கள் போகாவிட்டால் யாரும் போக மாட்டார்கள்.' },
          { fr: 'Qu’ont observé les chercheurs américains ?', ta: 'அமெரிக்க ஆய்வாளர்கள் என்ன கவனித்தனர்?', options: ['Moins de participation aux élections et plus de dépenses publiques', 'Plus de lecteurs en ligne', 'Une baisse de la criminalité'], answer: 0, explanation: 'உள்ளூர் நாளிதழ் இல்லாத நகரங்களில் வாக்களிப்பு குறைவு, பொதுச் செலவு அதிகம்.' },
          { fr: 'Qu’a fait la lectrice pour ses petits-enfants ?', ta: 'வாசகி தன் பேரப்பிள்ளைகளுக்கு என்ன செய்தார்?', options: ['Elle leur a lu le journal', 'Elle leur a offert un abonnement numérique', 'Elle les a emmenés visiter la rédaction'], answer: 1, explanation: 'கிறிஸ்துமஸுக்கு இணையச் சந்தா பரிசளித்தார்.' }
        ]
      },
      {
        title: { fr: 'Chronique : nos données ne sont pas gratuites', ta: 'பத்தி: நம் தரவுகள் இலவசம் அல்ல' },
        situation: 'ஒரு வானொலிப் பத்தியில், ஒரு பத்தியாளர் இலவச இணையச் சேவைகள் பற்றி விமர்சனக் கருத்தைச் சொல்கிறார்.',
        sound: 'radio',
        voices: { 'La chroniqueuse': 'f2' },
        lines: [
          { who: 'La chroniqueuse', fr: 'Messagerie, cartes, vidéos, réseaux sociaux : nous utilisons chaque jour des dizaines de services gratuits. Gratuits, vraiment ? Comme le dit l’adage, si vous ne payez pas le produit, c’est que vous êtes le produit.', ta: 'செய்தி அனுப்புதல், வரைபடங்கள், காணொளிகள், சமூக ஊடகங்கள்: தினமும் டஜன் கணக்கான இலவசச் சேவைகளைப் பயன்படுத்துகிறோம். உண்மையில் இலவசமா? பழமொழி சொல்வது போல், நீங்கள் பொருளுக்குப் பணம் செலுத்தாவிட்டால், நீங்களே பொருள்.' },
          { who: 'La chroniqueuse', fr: 'Chacun de nos clics, de nos déplacements, de nos achats alimente des profils extrêmement précis, revendus à des annonceurs. Certaines applications de santé ont même transmis des informations sur la grossesse de leurs utilisatrices à des entreprises publicitaires.', ta: 'நம் ஒவ்வொரு சொடுக்கும், பயணமும், கொள்முதலும் மிகத் துல்லியமான சுயவிவரங்களுக்கு உணவாகின்றன, அவை விளம்பரதாரர்களுக்கு மறுவிற்பனை செய்யப்படுகின்றன. சில உடல்நலச் செயலிகள் தங்கள் பயனர்களின் கர்ப்பம் பற்றிய தகவல்களைக்கூட விளம்பர நிறுவனங்களுக்கு அனுப்பியுள்ளன.' },
          { who: 'La chroniqueuse', fr: 'Je ne vous demande pas de jeter votre téléphone. Mais prenez dix minutes pour vérifier les autorisations de vos applications : vous serez surpris de découvrir combien d’entre elles ont accès à votre micro ou à votre position, sans aucune raison.', ta: 'உங்கள் தொலைபேசியைத் தூக்கி எறியச் சொல்லவில்லை. ஆனால் உங்கள் செயலிகளின் அனுமதிகளைச் சரிபார்க்கப் பத்து நிமிடம் எடுங்கள்: எந்தக் காரணமும் இல்லாமல் எத்தனை செயலிகள் உங்கள் ஒலிவாங்கியையோ இருப்பிடத்தையோ அணுகுகின்றன என்று கண்டு வியப்படைவீர்கள்.' }
        ],
        questions: [
          { fr: 'Que signifie l’adage cité par la chroniqueuse ?', ta: 'பத்தியாளர் குறிப்பிடும் பழமொழியின் பொருள் என்ன?', options: ['Les services gratuits sont de mauvaise qualité', 'Quand un service est gratuit, ce sont nos données qui sont vendues', 'Il faut toujours payer pour avoir un bon service'], answer: 1, explanation: 'பணம் செலுத்தாவிட்டால், நம் தரவுகளே விற்கப்படும் பொருள்.' },
          { fr: 'Quel exemple choquant donne-t-elle ?', ta: 'அவர் என்ன அதிர்ச்சியான எடுத்துக்காட்டைக் கொடுக்கிறார்?', options: ['Des applications de santé ont transmis des informations sur la grossesse', 'Des réseaux sociaux ont été piratés', 'Des téléphones ont explosé'], answer: 0, explanation: 'உடல்நலச் செயலிகள் கர்ப்பம் பற்றிய தகவல்களை விளம்பர நிறுவனங்களுக்கு அனுப்பின.' },
          { fr: 'Que conseille-t-elle concrètement ?', ta: 'அவர் நடைமுறையில் என்ன ஆலோசனை சொல்கிறார்?', options: ['Jeter son téléphone', 'Vérifier les autorisations de ses applications', 'Ne plus utiliser internet'], answer: 1, explanation: 'பத்து நிமிடம் எடுத்துச் செயலிகளின் அனுமதிகளைச் சரிபார்த்தல்.' }
        ]
      },
      {
        title: { fr: 'Flash info : une loi sur les influenceurs', ta: 'செய்திச் சுருக்கம்: செல்வாக்காளர்கள் பற்றிய சட்டம்' },
        plays: 1, // une seule écoute (interview, bulletin d'informations) : format DELF B2
        situation: 'வானொலியில் ஒரு குறுகிய செய்திச் சுருக்கம். புதிய சட்டத்தின் உள்ளடக்கத்தையும் எதிர்வினைகளையும் கவனியுங்கள்.',
        sound: 'radio',
        voices: { 'Le présentateur': 'm' },
        lines: [
          { who: 'Le présentateur', fr: 'Les députés ont adopté cette nuit une loi qui encadre l’activité des influenceurs sur les réseaux sociaux. Ils devront désormais signaler clairement chaque publication rémunérée par une marque.', ta: 'சமூக ஊடகங்களில் செல்வாக்காளர்களின் செயல்பாட்டை ஒழுங்குபடுத்தும் சட்டத்தை நாடாளுமன்ற உறுப்பினர்கள் நேற்றிரவு நிறைவேற்றினர். இனி, ஒரு நிறுவனம் பணம் கொடுத்த ஒவ்வொரு பதிவையும் அவர்கள் தெளிவாகக் குறிப்பிட வேண்டும்.' },
          { who: 'Le présentateur', fr: 'La promotion de la chirurgie esthétique et de certains placements financiers risqués leur sera interdite. En cas d’infraction, les sanctions pourront aller jusqu’à trois cent mille euros d’amende.', ta: 'அழகுக்கான அறுவை சிகிச்சையையும் சில அபாயகரமான நிதி முதலீடுகளையும் விளம்பரப்படுத்த அவர்களுக்குத் தடை. மீறினால், அபராதம் மூன்று லட்சம் யூரோ வரை இருக்கலாம்.' },
          { who: 'Le présentateur', fr: 'Les associations de consommateurs saluent un premier pas, mais s’interrogent sur les moyens de contrôle, alors que de nombreux influenceurs vivent à l’étranger.', ta: 'நுகர்வோர் சங்கங்கள் இதை முதல் படியாக வரவேற்கின்றன, ஆனால் பல செல்வாக்காளர்கள் வெளிநாட்டில் வாழும்போது கண்காணிப்பு வழிமுறைகள் பற்றிக் கேள்வி எழுப்புகின்றன.' }
        ],
        questions: [
          { fr: 'Quelle obligation la loi impose-t-elle aux influenceurs ?', ta: 'சட்டம் செல்வாக்காளர்களுக்கு என்ன கடமையை விதிக்கிறது?', options: ['Payer plus d’impôts', 'Signaler clairement les publications payées par une marque', 'Vivre en France'], answer: 1, explanation: 'பணம் பெற்ற ஒவ்வொரு பதிவையும் தெளிவாகக் குறிப்பிட வேண்டும்.' },
          { fr: 'Quelle promotion sera interdite ?', ta: 'எந்த விளம்பரம் தடை செய்யப்படும்?', options: ['Celle des vêtements', 'Celle de la chirurgie esthétique et de placements risqués', 'Celle des jeux vidéo'], answer: 1, explanation: 'அழகு அறுவை சிகிச்சை, அபாயகரமான நிதி முதலீடுகள்.' },
          { fr: 'Quelle réserve expriment les associations de consommateurs ?', ta: 'நுகர்வோர் சங்கங்கள் என்ன ஐயத்தைத் தெரிவிக்கின்றன?', options: ['La loi est trop sévère', 'Le contrôle sera difficile car beaucoup d’influenceurs vivent à l’étranger', 'Les amendes sont trop faibles'], answer: 1, explanation: 'பலர் வெளிநாட்டில் வாழ்வதால் கண்காணிப்பது கடினம்.' }
        ]
      }
    ]
  },
  ce: {
    exercises: [
      {
        title: { fr: 'L’intelligence artificielle dans les rédactions', ta: 'செய்தி அறைகளில் செயற்கை நுண்ணறிவு' },
        situation: 'ஓர் ஊடக இதழில் இந்தக் கட்டுரையைப் படியுங்கள்.',
        document: {
          kind: 'Article',
          title: 'Des robots journalistes ? Pas si vite',
          paragraphs: [
            'Résultats sportifs, cours de la Bourse, bulletins météo : depuis plusieurs années déjà, certaines agences de presse confient la rédaction de textes courts et répétitifs à des programmes informatiques. L’arrivée des outils d’intelligence artificielle générative a relancé le débat : les journalistes vont-ils disparaître ?',
            'Les premières expériences invitent à la nuance. Un grand quotidien qui avait publié des articles entièrement rédigés par une machine a dû en corriger plus de la moitié : erreurs factuelles, citations inventées, chiffres approximatifs. La machine écrit vite et bien, mais elle ne sait pas si ce qu’elle écrit est vrai.',
            'La plupart des rédactions utilisent donc ces outils comme des assistants : pour transcrire un entretien, résumer un long rapport ou traduire une dépêche. Le temps ainsi gagné peut, en théorie, être consacré à l’enquête et au reportage sur le terrain.',
            'En théorie seulement. Car certains syndicats craignent que les éditeurs, confrontés à des difficultés financières, y voient surtout un moyen de réduire les effectifs. Le véritable enjeu n’est donc pas technologique, mais économique.'
          ]
        },
        questions: [
          { fr: 'Quels types de textes sont rédigés par des programmes depuis plusieurs années ?', ta: 'பல ஆண்டுகளாக எந்த வகை உரைகள் நிரல்களால் எழுதப்படுகின்றன?', options: ['Des enquêtes', 'Des textes courts et répétitifs', 'Des éditoriaux'], answer: 1, explanation: 'விளையாட்டு முடிவுகள், பங்குச் சந்தை, வானிலை போன்ற குறுகிய, திரும்பத் திரும்ப வரும் உரைகள்.' },
          { fr: 'Qu’a révélé l’expérience du grand quotidien ?', ta: 'பெரிய நாளிதழின் சோதனை எதை வெளிப்படுத்தியது?', options: ['Les lecteurs préfèrent les articles de machines', 'Plus de la moitié des articles ont dû être corrigés', 'Les articles étaient parfaits'], answer: 1, explanation: 'பாதிக்கும் மேற்பட்ட கட்டுரைகளில் தவறுகள், கற்பனை மேற்கோள்கள்.' },
          { fr: 'Comment la plupart des rédactions utilisent-elles ces outils ?', ta: 'பெரும்பாலான செய்தி அறைகள் இந்தக் கருவிகளை எப்படிப் பயன்படுத்துகின்றன?', options: ['Pour remplacer les journalistes', 'Comme des assistants pour transcrire, résumer ou traduire', 'Pour écrire les titres uniquement'], answer: 1, explanation: 'உதவியாளர்களாக: எழுத்துப்படியாக்கம், சுருக்கம், மொழிபெயர்ப்பு.' },
          { fr: 'Selon l’auteur, quel est le véritable enjeu ?', ta: 'ஆசிரியரின்படி உண்மையான பிரச்சினை என்ன?', options: ['Technologique', 'Économique', 'Juridique'], answer: 1, explanation: 'உண்மையான பிரச்சினை தொழில்நுட்பம் சார்ந்ததல்ல, பொருளாதாரம் சார்ந்தது.' }
        ]
      },
      {
        title: { fr: 'Tribune : interdire les réseaux sociaux avant quinze ans ?', ta: 'கருத்துரை: பதினைந்து வயதுக்கு முன் சமூக ஊடகத் தடையா?' },
        situation: 'ஒரு நாளிதழில், ஒரு மனநல மருத்துவர் எழுதிய இந்தக் கருத்துரையைப் படியுங்கள்.',
        document: {
          kind: 'Tribune',
          title: 'Protéger les enfants, oui ; les exclure, non',
          paragraphs: [
            'Plusieurs gouvernements envisagent d’interdire l’accès aux réseaux sociaux aux moins de quinze ans. En tant que pédopsychiatre, je reçois chaque semaine des adolescents victimes de harcèlement en ligne ou obsédés par leur image. Je comprends donc parfaitement l’intention. Je doute pourtant de l’efficacité de la mesure.',
            'D’abord, l’expérience montre que les interdictions d’âge sont facilement contournées : il suffit de mentir sur sa date de naissance. Vérifier l’âge de chaque utilisateur supposerait de transmettre des pièces d’identité à des plateformes dont on dénonce par ailleurs le peu de respect pour la vie privée.',
            'Ensuite, une interdiction risque de pousser les jeunes vers des espaces encore moins surveillés, et de les priver d’adultes à qui confier leurs difficultés, puisqu’ils n’oseront plus avouer ce qu’ils font en ligne.',
            'Plutôt que d’interdire, obligeons les plateformes à modifier leurs algorithmes pour les mineurs, et formons enfin les parents et les enseignants. Protéger, ce n’est pas fermer la porte ; c’est apprendre à traverser la pièce.'
          ]
        },
        questions: [
          { fr: 'Pourquoi l’auteur comprend-il l’intention des gouvernements ?', ta: 'அரசாங்கங்களின் நோக்கத்தை ஆசிரியர் ஏன் புரிந்துகொள்கிறார்?', options: ['Parce qu’il a lui-même des enfants', 'Parce qu’il reçoit des adolescents victimes de harcèlement ou obsédés par leur image', 'Parce qu’il travaille pour un réseau social'], answer: 1, explanation: 'ஒவ்வொரு வாரமும் இணையத் துன்புறுத்தல் அல்லது தோற்றம் பற்றிய மோகத்தால் பாதிக்கப்பட்ட பதின்ம வயதினரைச் சந்திக்கிறார்.' },
          { fr: 'Quel problème pose la vérification de l’âge ?', ta: 'வயதைச் சரிபார்ப்பதில் என்ன பிரச்சினை?', options: ['Elle coûte trop cher', 'Elle obligerait à transmettre des pièces d’identité à des plateformes peu fiables', 'Elle est interdite par la loi'], answer: 1, explanation: 'தனியுரிமையை மதிக்காத தளங்களுக்கு அடையாள ஆவணங்களை அனுப்ப வேண்டியிருக்கும்.' },
          { fr: 'Quel effet pervers l’auteur redoute-t-il ?', ta: 'ஆசிரியர் எந்த எதிர்மறை (négation) விளைவை அஞ்சுகிறார்?', options: ['Les jeunes iraient vers des espaces moins surveillés et se confieraient moins aux adultes', 'Les jeunes liraient plus de livres', 'Les plateformes feraient faillite'], answer: 0, explanation: 'குறைவாகக் கண்காணிக்கப்படும் இடங்களுக்குச் செல்வார்கள், பெரியவர்களிடம் மனம் திறக்க மாட்டார்கள்.' },
          { fr: 'Que propose l’auteur à la place ?', ta: 'அதற்குப் பதிலாக ஆசிரியர் என்ன முன்மொழிகிறார்?', options: ['Une interdiction totale des téléphones', 'Modifier les algorithmes pour les mineurs et former parents et enseignants', 'Laisser les plateformes s’autoréguler'], answer: 1, explanation: 'சிறார்களுக்கான வழிமுறைகளை மாற்றுதல், பெற்றோரையும் ஆசிரியர்களையும் பயிற்றுவித்தல்.' }
        ]
      },
      {
        title: { fr: 'Le podcast, nouvel âge d’or de la radio', ta: 'ஒலிக்கோவை: வானொலியின் புதிய பொற்காலம்' },
        situation: 'ஒரு பண்பாட்டு இதழில் இந்தக் கட்டுரையைப் படியுங்கள்.',
        document: {
          kind: 'Article de vulgarisation',
          title: 'Pourquoi nous écoutons de plus en plus de podcasts',
          paragraphs: [
            'Dans les transports, en cuisinant ou en courant : chaque mois, plus de quinze millions de Français écoutent des podcasts. Ce format, né il y a une vingtaine d’années, connaît aujourd’hui un succès que peu d’observateurs avaient anticipé.',
            'Plusieurs raisons l’expliquent. Le podcast s’écoute quand on le souhaite, sans contrainte d’horaire. Il permet aussi de traiter des sujets en profondeur, sur plusieurs heures, là où la télévision privilégie les formats courts. Enfin, la voix crée une intimité particulière : beaucoup d’auditeurs disent avoir l’impression qu’on leur parle à l’oreille.',
            'Le secteur reste pourtant fragile. La plupart des créateurs indépendants ne gagnent rien, et les grandes plateformes, qui rachètent les émissions les plus populaires, imposent peu à peu leurs règles.'
          ]
        },
        questions: [
          { fr: 'Combien de Français écoutent des podcasts chaque mois ?', ta: 'ஒவ்வொரு மாதமும் எத்தனை பிரெஞ்சுக்காரர்கள் ஒலிக்கோவைகளைக் கேட்கிறார்கள்?', options: ['Plus de cinq millions', 'Plus de quinze millions', 'Plus de cinquante millions'], answer: 1, explanation: '"plus de quinze millions" = ஒன்றரைக் கோடிக்கும் மேல்.' },
          { fr: 'Quel avantage du podcast l’article ne mentionne-t-il pas ?', ta: 'ஒலிக்கோவையின் எந்த நன்மையைக் கட்டுரை குறிப்பிடவில்லை?', options: ['La liberté d’horaire', 'Le traitement en profondeur des sujets', 'Le fait qu’il soit toujours gratuit'], answer: 2, explanation: 'நேரச் சுதந்திரம், ஆழமான அணுகல், நெருக்கமான குரல் — இலவசம் என்பது குறிப்பிடப்படவில்லை.' },
          { fr: 'Pourquoi le secteur reste-t-il fragile ?', ta: 'இந்தத் துறை ஏன் பலவீனமாக உள்ளது?', options: ['Les auditeurs se lassent', 'Les créateurs indépendants gagnent peu et les grandes plateformes imposent leurs règles', 'La loi interdit la publicité'], answer: 1, explanation: 'சுயாதீன படைப்பாளிகள் சம்பாதிப்பதில்லை; பெரிய தளங்கள் தங்கள் விதிகளைத் திணிக்கின்றன.' }
        ]
      }
    ]
  },
  pe: {
    tasks: [
      {
        title: { fr: 'Lettre au courrier des lecteurs', ta: 'வாசகர் கடிதப் பகுதிக்கு ஒரு கடிதம்' },
        task: {
          ta: 'உங்கள் நகர மன்றம், செலவுகளைக் குறைக்க, தன் அச்சிடப்பட்ட மாத இதழை நிறுத்தி, எல்லாத் தகவல்களையும் இனி ஒரு செயலி மூலம் மட்டுமே வெளியிட முடிவு செய்துள்ளது. உள்ளூர் நாளிதழின் வாசகர் கடிதப் பகுதிக்கு ஒரு வாதக் கடிதம் எழுதுங்கள்: முடிவை விவரியுங்கள், அதன் நன்மைகளையும் தீமைகளையும் ஆராயுங்கள், உங்கள் நிலைப்பாட்டை நியாயப்படுத்தி, உறுதியான முன்மொழிவுகளைக் கொடுங்கள். குறைந்தது 250 சொற்கள்.',
          fr: 'La mairie supprime son magazine papier et diffusera désormais ses informations uniquement par une application. Écrivez au courrier des lecteurs du journal local (250 mots minimum).'
        },
        minWords: 250,
        model: {
          paragraphs: [
            'Madame, Monsieur,',
            'J’ai appris avec surprise, dans vos colonnes, que la mairie avait décidé de supprimer le magazine municipal imprimé, distribué chaque mois dans nos boîtes aux lettres, au profit d’une application pour téléphone. Cette décision, présentée comme moderne et économique, mérite selon moi un véritable débat.',
            'Je ne nie pas les avantages de l’application. Elle permettra de diffuser plus rapidement les informations urgentes, comme une coupure d’eau ou la fermeture d’une école, et d’économiser plusieurs dizaines de milliers d’euros par an en papier et en distribution. Elle répond aussi à une préoccupation écologique que je partage.',
            'Néanmoins, cette décision risque d’exclure une partie importante des habitants. Ma voisine, qui a quatre-vingt-cinq ans, ne possède pas de téléphone intelligent ; c’est pourtant par le magazine qu’elle apprenait la date du repas des aînés ou les horaires du marché. De nombreuses familles de notre quartier, qui maîtrisent encore mal le français, gardaient également ce magazine pour le relire tranquillement. Une information qui ne parvient pas à tous cesse d’être un service public.',
            'C’est pourquoi je propose une solution intermédiaire : conserver une version papier simplifiée, disponible gratuitement à la mairie, dans les pharmacies et les commerces, et accessible par courrier sur simple demande. L’économie serait moindre, mais personne ne serait laissé de côté.',
            'En espérant que cette lettre contribuera à faire évoluer la réflexion, je vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées.',
            'Thiru Selvaraj, habitant du quartier des Tilleuls'
          ],
          ta: 'மாதிரியில்: முடிவை விவரிக்கும் அறிமுகம், நன்மைகளை ஒப்புக்கொள்ளுதல் (Je ne nie pas…), உறுதியான எடுத்துக்காட்டுகளுடன் எதிர்வாதம் (Néanmoins…), பொதுக் கோட்பாடு (Une information qui ne parvient pas à tous…), நடுவழித் தீர்வு, முறையான முடிவு.'
        }
      }
    ],
    grid: [
      { ta: 'பணியை மதித்தேன்: வாசகர் கடித வடிவம், சூழல் விவரிப்பு, குறைந்தது 250 சொற்கள்.', points: 3 },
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
        cues: ['« De plus en plus de personnes déclarent éviter volontairement l’actualité : trop anxiogène, trop négative. Selon une enquête, près d’un Français sur trois ne s’informe plus régulièrement. Faut-il s’en inquiéter pour la démocratie ? »'],
        model: [
          { fr: 'Ce document évoque un phénomène récent : de nombreuses personnes choisissent de ne plus suivre l’actualité, car elles la trouvent trop angoissante.', ta: 'இந்த ஆவணம் ஒரு சமீபத்திய நிகழ்வைக் குறிப்பிடுகிறது: பலர் செய்திகள் மிகவும் பதற்றமூட்டுவதாகக் கருதி, அவற்றைப் பின்பற்றுவதை நிறுத்துகிறார்கள்.' },
          { fr: 'Je chercherai d’abord à comprendre les raisons de ce rejet, puis j’expliquerai pourquoi il me semble préoccupant, avant de proposer quelques pistes.', ta: 'முதலில் இந்த நிராகரிப்பின் காரணங்களைப் புரிந்துகொள்ள முயல்வேன், பிறகு அது ஏன் கவலையளிக்கிறது என்று விளக்கி, சில வழிகளை முன்மொழிவேன்.' },
          { fr: 'Il faut reconnaître que les chaînes d’information en continu répètent les mêmes images dramatiques toute la journée, ce qui peut épuiser n’importe qui.', ta: 'தொடர் செய்தி அலைவரிசைகள் நாள் முழுவதும் அதே துயரக் காட்சிகளைத் திரும்பத் திரும்பக் காட்டுவதை ஒப்புக்கொள்ள வேண்டும், இது யாரையும் சோர்வடையச் செய்யும்.' },
          { fr: 'Cependant, un citoyen qui ne s’informe plus ne peut pas voter de manière éclairée, et devient plus vulnérable aux rumeurs.', ta: 'இருப்பினும், தகவல் பெறாத குடிமகன் தெளிவான முறையில் வாக்களிக்க முடியாது, வதந்திகளுக்கு எளிதில் ஆளாகிறார்.' },
          { fr: 'La solution n’est pas de tout suivre, mais de mieux choisir : un journal de qualité une fois par jour plutôt que des alertes permanentes.', ta: 'தீர்வு எல்லாவற்றையும் பின்பற்றுவதல்ல, சிறப்பாகத் தேர்ந்தெடுப்பது: தொடர் அறிவிப்புகளுக்குப் பதில் நாளுக்கு ஒருமுறை தரமான செய்தித்தாள்.' },
          { fr: 'En somme, s’informer moins mais mieux me semble être la meilleure réponse à cette fatigue.', ta: 'சுருக்கமாக, குறைவாக ஆனால் சிறப்பாகத் தகவல் பெறுவதே இந்தச் சோர்வுக்குச் சிறந்த பதில் என்று நினைக்கிறேன்.' }
        ]
      },
      {
        title: { fr: 'Débat avec l’examinateur', ta: 'தேர்வாளருடன் விவாதம்' },
        task: {
          ta: 'உங்கள் உரைக்குப் பிறகு, தேர்வாளர் உங்கள் கருத்தை எதிர்த்துக் கேள்விகள் கேட்பார். அமைதியாகக் கேட்டு, சரியான கருத்துகளை ஒப்புக்கொண்டு, உங்கள் நிலைப்பாட்டை வாதங்களுடன் பாதுகாத்து, தேவைப்பட்டால் அதை நுணுக்கப்படுத்துங்கள். கீழே உள்ள கேள்விகளுக்குப் பதில் சொல்லிப் பழகுங்கள்.',
          fr: 'Répondez aux objections de l’examinateur : nuancez, concédez si nécessaire et défendez votre position.'
        },
        cues: ['N’est-ce pas plutôt aux médias de changer leur manière de travailler ?', 'Un journal de qualité, c’est payant : tout le monde ne peut pas se l’offrir.', 'Et vous, comment vous informez-vous ?'],
        dialogue: [
          { who: 'examiner', fr: 'N’est-ce pas plutôt aux médias de changer leur manière de travailler ?', ta: 'தங்கள் வேலை முறையை மாற்ற வேண்டியது ஊடகங்கள்தானே?' },
          { who: 'learner', ta: 'ஊடகங்களின் பொறுப்பை ஒப்புக்கொண்டு, வாசகர்களுக்கும் பங்கு உண்டு என்று நுணுக்கப்படுத்துங்கள்.', example: { fr: 'Vous avez raison, les médias ont une grande responsabilité, notamment dans le choix des images. Mais les lecteurs aussi ont un rôle : tant que les contenus spectaculaires sont les plus cliqués, les médias continueront à en produire.', ta: 'நீங்கள் சொல்வது சரி, ஊடகங்களுக்கு, குறிப்பாகப் படங்களைத் தேர்ந்தெடுப்பதில், பெரிய பொறுப்பு உண்டு. ஆனால் வாசகர்களுக்கும் பங்கு உண்டு: பரபரப்பான உள்ளடக்கங்கள் அதிகம் சொடுக்கப்படும் வரை, ஊடகங்கள் அவற்றைத் தொடர்ந்து தயாரிக்கும்.' } },
          { who: 'examiner', fr: 'Un journal de qualité, c’est payant : tout le monde ne peut pas se l’offrir.', ta: 'தரமான செய்தித்தாளுக்குப் பணம் செலுத்த வேண்டும்: எல்லோராலும் அதை வாங்க முடியாது.' },
          { who: 'learner', ta: 'இந்தக் கருத்தை ஏற்று, இலவச மாற்றுகளை முன்மொழியுங்கள்.', example: { fr: 'C’est vrai. Mais il existe des solutions : les bibliothèques donnent accès gratuitement à de nombreux journaux, et la radio publique propose une information sérieuse sans abonnement.', ta: 'உண்மைதான். ஆனால் தீர்வுகள் உண்டு: நூலகங்கள் பல செய்தித்தாள்களை இலவசமாக அணுக வழி செய்கின்றன, பொது வானொலி சந்தா இல்லாமல் நம்பகமான தகவல்களை வழங்குகிறது.' } }
        ],
        model: [
          { fr: 'Je reconnais que les médias doivent aussi se remettre en question.', ta: 'ஊடகங்களும் தங்களைக் கேள்விக்குள்ளாக்க வேண்டும் என்று ஒப்புக்கொள்கிறேன்.' },
          { fr: 'L’argument du prix est juste, mais il existe des sources gratuites et fiables.', ta: 'விலை பற்றிய வாதம் சரியானது, ஆனால் இலவசமான, நம்பகமான ஆதாரங்கள் உள்ளன.' },
          { fr: 'Pour ma part, j’écoute la radio le matin et je lis un hebdomadaire le week-end.', ta: 'நான் காலையில் வானொலி கேட்கிறேன், வார இறுதியில் ஒரு வார இதழ் படிக்கிறேன்.' }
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

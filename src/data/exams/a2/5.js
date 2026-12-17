// Examen blanc A2 n° 5 « type DELF ». BROUILLON : à faire relire par un enseignant de FLE tamoulophone.
// Sujet ORIGINAL rédigé pour l'application, pas un sujet officiel. Format : voir ../../exam-catalog.js.
export default {
  id: 5,
  title: { fr: 'Logement, fêtes et voisinage', ta: 'வீடு, விழாக்கள், அண்டை வீட்டார்' },
  intro: 'இந்த ஐந்தாவது மாதிரித் தேர்வு வீடு தேடுதல், அண்டை வீட்டாருடன் வாழ்க்கை, விழாக்கள், கொண்டாட்டங்கள் ஆகிய தலைப்புகளைச் சுற்றி அமைந்துள்ளது. உண்மையான தேர்வு போல நேரம் வைத்து நான்கு பகுதிகளையும் செய்யுங்கள்.',
  co: {
    exercises: [
      {
        title: { fr: 'Un message de l’agence immobilière', ta: 'வீட்டு முகவர் அலுவலகத்தின் செய்தி' },
        situation: 'நீங்கள் ஒரு குடியிருப்பைத் தேடுகிறீர்கள். முகவர் உங்களுக்கு இந்தக் குரல் செய்தியை விட்டுள்ளார்.',
        sound: 'telephone',
        voices: { 'L’agent': 'm' },
        lines: [
          { who: 'L’agent', fr: 'Bonjour, c’est Julien de l’agence Bon Logis. J’ai un appartement pour vous : un trois pièces au deuxième étage, avec un balcon.', ta: 'வணக்கம், நான் போன் லொஜி அலுவலகத்திலிருந்து ஜூலியன். உங்களுக்கு ஒரு குடியிருப்பு உள்ளது: இரண்டாம் மாடியில், பால்கனியுடன் மூன்று அறைகள்.' },
          { who: 'L’agent', fr: 'Le loyer est de neuf cent cinquante euros par mois, charges comprises. L’école est juste à côté.', ta: 'வாடகை மாதத்துக்குத் தொள்ளாயிரத்து ஐம்பது யூரோ, கூடுதல் செலவுகள் உட்பட. பள்ளி பக்கத்திலேயே உள்ளது.' },
          { who: 'L’agent', fr: 'On peut le visiter jeudi à dix-huit heures. Rappelez-moi pour confirmer, s’il vous plaît.', ta: 'வியாழன் மாலை ஆறு மணிக்குப் பார்வையிடலாம். உறுதிப்படுத்த என்னைத் திரும்ப அழையுங்கள்.' }
        ],
        questions: [
          { fr: 'Comment est l’appartement ?', ta: 'குடியிருப்பு எப்படி இருக்கிறது?', options: ['Un studio au rez-de-chaussée', 'Un trois pièces avec un balcon', 'Une maison avec un jardin'], answer: 1, explanation: '"un trois pièces au deuxième étage, avec un balcon" = பால்கனியுடன் மூன்று அறைகள்.' },
          { fr: 'Combien coûte le loyer ?', ta: 'வாடகை எவ்வளவு?', options: ['850 €', '950 €', '1 050 €'], answer: 1, explanation: '"neuf cent cinquante euros" = தொள்ளாயிரத்து ஐம்பது யூரோ.' },
          { fr: 'Quand peut-on visiter ?', ta: 'எப்போது பார்வையிடலாம்?', options: ['Jeudi à 18 h', 'Mardi à 10 h', 'Samedi matin'], answer: 0, explanation: '"jeudi à dix-huit heures" = வியாழன் மாலை 6 மணி.' }
        ]
      },
      {
        title: { fr: 'Le marché de Noël', ta: 'கிறிஸ்துமஸ் சந்தை' },
        situation: 'நகர மையத்தில் ஒலிபெருக்கியில் இந்த அறிவிப்பைக் கேட்கிறீர்கள்.',
        sound: 'magasin',
        voices: { '': 'f2' },
        lines: [
          { who: '', fr: 'Bienvenue au marché de Noël ! Cette année, soixante chalets vous attendent sur la place de la mairie.', ta: 'கிறிஸ்துமஸ் சந்தைக்கு வரவேற்கிறோம்! இந்த ஆண்டு, நகராட்சிச் சதுக்கத்தில் அறுபது சிறு கடைகள் உங்களுக்காகக் காத்திருக்கின்றன.' },
          { who: '', fr: 'Ce soir à dix-neuf heures, ne manquez pas le concert de la chorale des enfants devant l’église.', ta: 'இன்று இரவு ஏழு மணிக்கு, தேவாலயத்தின் முன் குழந்தைகள் பாடகர் குழுவின் இசை நிகழ்ச்சியைத் தவறவிடாதீர்கள்.' },
          { who: '', fr: 'Le Père Noël sera là samedi et dimanche après-midi pour faire des photos avec les enfants.', ta: 'சனி, ஞாயிறு மதியம் குழந்தைகளுடன் புகைப்படம் எடுக்கக் கிறிஸ்துமஸ் தாத்தா வருவார்.' }
        ],
        questions: [
          { fr: 'Combien de chalets y a-t-il ?', ta: 'எத்தனை சிறு கடைகள் உள்ளன?', options: ['Seize', 'Soixante', 'Soixante-dix'], answer: 1, explanation: '"soixante chalets" = அறுபது.' },
          { fr: 'Que se passe-t-il ce soir ?', ta: 'இன்று இரவு என்ன நடக்கிறது?', options: ['Un feu d’artifice', 'Un concert d’enfants', 'Un spectacle de danse'], answer: 1, explanation: '"le concert de la chorale des enfants" = குழந்தைகள் இசை நிகழ்ச்சி.' },
          { fr: 'Quand les enfants peuvent-ils voir le Père Noël ?', ta: 'குழந்தைகள் கிறிஸ்துமஸ் தாத்தாவை எப்போது பார்க்கலாம்?', options: ['Tous les soirs', 'Le week-end après-midi', 'Le lundi matin'], answer: 1, explanation: '"samedi et dimanche après-midi" = வார இறுதி மதியம்.' }
        ]
      },
      {
        title: { fr: 'Un problème avec le voisin', ta: 'அண்டை வீட்டாருடன் ஒரு பிரச்சினை' },
        situation: 'சாராவும் அவள் அண்டை வீட்டுக்காரர் திரு. மொரோவும் படிக்கட்டில் சந்திக்கிறார்கள்.',
        sound: 'rue',
        voices: { Sarah: 'f', 'M. Moreau': 'm2' },
        lines: [
          { who: 'M. Moreau', fr: 'Bonjour mademoiselle. Excusez-moi, mais hier soir il y avait beaucoup de bruit chez vous.', ta: 'வணக்கம். மன்னிக்கவும், நேற்று இரவு உங்கள் வீட்டில் நிறையச் சத்தம் இருந்தது.' },
          { who: 'Sarah', fr: 'Oh, je suis vraiment désolée ! C’était mon anniversaire et mes amis sont restés jusqu’à une heure du matin.', ta: 'ஓ, மிகவும் வருந்துகிறேன்! அது என் பிறந்தநாள், என் நண்பர்கள் இரவு ஒரு மணி வரை இருந்தார்கள்.' },
          { who: 'M. Moreau', fr: 'Je comprends, mais je me lève à cinq heures pour aller travailler.', ta: 'புரிகிறது, ஆனால் வேலைக்குப் போக நான் ஐந்து மணிக்கு எழுகிறேன்.' },
          { who: 'Sarah', fr: 'La prochaine fois, je vous préviens avant. Et pour m’excuser, je vous apporte un morceau de gâteau !', ta: 'அடுத்த முறை முன்பே சொல்கிறேன். மன்னிப்புக்காக உங்களுக்கு ஒரு துண்டு கேக் கொண்டு வருகிறேன்!' }
        ],
        questions: [
          { fr: 'Pourquoi M. Moreau n’est-il pas content ?', ta: 'திரு. மொரோ ஏன் மகிழ்ச்சியாக இல்லை?', options: ['Sarah a cassé sa porte', 'Il y avait du bruit chez Sarah', 'Sarah n’a pas payé le loyer'], answer: 1, explanation: '"il y avait beaucoup de bruit chez vous" = நிறையச் சத்தம்.' },
          { fr: 'Qu’est-ce que Sarah a fêté ?', ta: 'சாரா எதைக் கொண்டாடினாள்?', options: ['Son mariage', 'Son nouveau travail', 'Son anniversaire'], answer: 2, explanation: '"C’était mon anniversaire" = அவள் பிறந்தநாள்.' },
          { fr: 'À quelle heure M. Moreau se lève-t-il ?', ta: 'திரு. மொரோ எத்தனை மணிக்கு எழுகிறார்?', options: ['À 1 h', 'À 5 h', 'À 7 h'], answer: 1, explanation: '"je me lève à cinq heures" = ஐந்து மணி.' },
          { fr: 'Que propose Sarah ?', ta: 'சாரா என்ன முன்மொழிகிறாள்?', options: ['De déménager', 'D’apporter du gâteau', 'D’inviter M. Moreau à la fête'], answer: 1, explanation: '"je vous apporte un morceau de gâteau" = ஒரு துண்டு கேக் கொண்டு வருகிறாள்.' }
        ]
      },
      {
        title: { fr: 'À la radio : la fête des voisins', ta: 'வானொலியில்: அண்டை வீட்டார் விழா' },
        situation: 'உள்ளூர் வானொலியில் ஒரு நிகழ்ச்சி பற்றிய அறிவிப்பைக் கேட்கிறீர்கள்.',
        sound: 'radio',
        voices: { 'La journaliste': 'f' },
        lines: [
          { who: 'La journaliste', fr: 'Vendredi prochain, c’est la fête des voisins ! Dans toute la ville, les habitants vont partager un repas dans la cour ou dans la rue.', ta: 'அடுத்த வெள்ளி, அண்டை வீட்டார் விழா! நகரம் முழுவதும், குடியிருப்பாளர்கள் முற்றத்திலோ தெருவிலோ ஒன்றாக உணவு பகிர்வார்கள்.' },
          { who: 'La journaliste', fr: 'Le principe est simple : chacun apporte un plat ou une boisson.', ta: 'விதி எளிது: ஒவ்வொருவரும் ஒரு உணவையோ பானத்தையோ கொண்டு வருவார்கள்.' },
          { who: 'La journaliste', fr: 'La mairie prête gratuitement des tables et des chaises. Il faut les réserver avant mardi.', ta: 'நகராட்சி மேசைகளையும் நாற்காலிகளையும் இலவசமாகக் கடன் கொடுக்கிறது. செவ்வாய்க்கு முன் முன்பதிவு செய்ய வேண்டும்.' }
        ],
        questions: [
          { fr: 'Où les habitants mangent-ils ensemble ?', ta: 'குடியிருப்பாளர்கள் எங்கே ஒன்றாகச் சாப்பிடுவார்கள்?', options: ['Au restaurant', 'Dans la cour ou dans la rue', 'À la mairie'], answer: 1, explanation: '"dans la cour ou dans la rue" = முற்றத்தில் அல்லது தெருவில்.' },
          { fr: 'Qu’est-ce que chacun apporte ?', ta: 'ஒவ்வொருவரும் என்ன கொண்டு வருவார்கள்?', options: ['Un cadeau', 'De l’argent', 'Un plat ou une boisson'], answer: 2, explanation: '"chacun apporte un plat ou une boisson" = ஒரு உணவு அல்லது பானம்.' },
          { fr: 'Que faut-il faire avant mardi ?', ta: 'செவ்வாய்க்கு முன் என்ன செய்ய வேண்டும்?', options: ['Réserver des tables et des chaises', 'Payer une inscription', 'Acheter les boissons'], answer: 0, explanation: '"Il faut les réserver avant mardi" = மேசை நாற்காலிகளை முன்பதிவு செய்ய வேண்டும்.' }
        ]
      }
    ]
  },
  ce: {
    exercises: [
      {
        title: { fr: 'Une annonce de location', ta: 'ஒரு வாடகை விளம்பரம்' },
        situation: 'வீட்டுத் தேடல் இணையதளத்தில் இந்த விளம்பரத்தைப் படிக்கிறீர்கள்.',
        document: {
          kind: 'Annonce',
          title: 'À louer — Bobigny, près du tramway',
          paragraphs: [
            'Appartement deux pièces de 45 m² au troisième étage avec ascenseur. Cuisine équipée, salle de bains avec douche.',
            'Loyer : 780 € par mois + 60 € de charges. Dépôt de garantie : un mois de loyer.',
            'Libre le 1er mars. Pas d’animaux. Visites le samedi uniquement, sur rendez-vous.'
          ]
        },
        questions: [
          { fr: 'Combien de pièces a l’appartement ?', ta: 'குடியிருப்பில் எத்தனை அறைகள்?', options: ['Une', 'Deux', 'Trois'], answer: 1, explanation: '"Appartement deux pièces" = இரண்டு அறைகள்.' },
          { fr: 'Combien faut-il payer chaque mois au total ?', ta: 'மொத்தமாக ஒவ்வொரு மாதமும் எவ்வளவு செலுத்த வேண்டும்?', options: ['780 €', '840 €', '1 560 €'], answer: 1, explanation: '780 € வாடகை + 60 € கூடுதல் செலவு = 840 €.' },
          { fr: 'Est-ce qu’on peut avoir un chat ?', ta: 'பூனை வைத்திருக்கலாமா?', options: ['Oui', 'Non', 'Seulement un petit chat'], answer: 1, explanation: '"Pas d’animaux" = விலங்குகளுக்கு அனுமதி இல்லை.' },
          { fr: 'Quand peut-on visiter ?', ta: 'எப்போது பார்வையிடலாம்?', options: ['Tous les jours', 'Le samedi, sur rendez-vous', 'Le 1er mars'], answer: 1, explanation: '"Visites le samedi uniquement, sur rendez-vous" = சனிக்கிழமை மட்டும், முன்பதிவுடன்.' }
        ]
      },
      {
        title: { fr: 'Une invitation', ta: 'ஓர் அழைப்பிதழ்' },
        situation: 'உங்கள் சக ஊழியர்கள் உங்களுக்கு இந்த அழைப்பிதழை அனுப்பியுள்ளனர்.',
        document: {
          kind: 'Invitation',
          title: 'Nous nous marions !',
          paragraphs: [
            'Lucie et Mathieu ont le plaisir de vous inviter à leur mariage, le samedi 21 juin, à 15 h, à la mairie de Montreuil.',
            'Après la cérémonie, un dîner aura lieu à la salle Les Tilleuls, 8 rue des Roses, à partir de 19 h.',
            'Merci de répondre avant le 15 mai. Pas de cadeau, s’il vous plaît : une participation à notre voyage au Japon nous fera très plaisir !'
          ]
        },
        questions: [
          { fr: 'Où a lieu la cérémonie ?', ta: 'விழா எங்கே நடக்கிறது?', options: ['À l’église', 'À la mairie de Montreuil', 'À la salle Les Tilleuls'], answer: 1, explanation: '"à la mairie de Montreuil" = மொந்த்ருய் நகராட்சி.' },
          { fr: 'À quelle heure commence le dîner ?', ta: 'இரவு விருந்து எத்தனை மணிக்குத் தொடங்கும்?', options: ['À 15 h', 'À 19 h', 'À 21 h'], answer: 1, explanation: '"à partir de 19 h" = மாலை 7 மணியிலிருந்து.' },
          { fr: 'Qu’est-ce que les mariés préfèrent comme cadeau ?', ta: 'மணமக்கள் பரிசாக எதை விரும்புகிறார்கள்?', options: ['Des objets pour la maison', 'Une participation à leur voyage', 'Des fleurs'], answer: 1, explanation: '"une participation à notre voyage au Japon" = அவர்களின் ஜப்பான் பயணத்துக்கு ஒரு பங்களிப்பு.' }
        ]
      },
      {
        title: { fr: 'Le mot du gardien', ta: 'கட்டடக் காவலரின் குறிப்பு' },
        situation: 'உங்கள் கட்டடத்தின் அஞ்சல் பெட்டிகளுக்கு அருகில் இந்தக் குறிப்பு உள்ளது.',
        document: {
          kind: 'Note',
          title: 'Information aux habitants',
          paragraphs: [
            'Chers habitants, l’ascenseur sera en réparation du lundi 4 au mercredi 6 novembre.',
            'Pendant ces trois jours, merci d’utiliser l’escalier. Les personnes âgées ou malades peuvent m’appeler : je peux monter les courses.',
            'Rappel : les vélos ne doivent pas rester dans le hall. Utilisez le local à vélos au sous-sol. Merci ! Le gardien, M. Diallo'
          ]
        },
        questions: [
          { fr: 'Pourquoi le gardien écrit-il ce mot ?', ta: 'காவலர் ஏன் இந்தக் குறிப்பை எழுதுகிறார்?', options: ['L’ascenseur sera en réparation', 'Le loyer va augmenter', 'Il part en vacances'], answer: 0, explanation: '"l’ascenseur sera en réparation" = மின்தூக்கி பழுதுபார்ப்பில் இருக்கும்.' },
          { fr: 'Comment le gardien peut-il aider les personnes âgées ?', ta: 'காவலர் முதியவர்களுக்கு எப்படி உதவ முடியும்?', options: ['Il peut monter leurs courses', 'Il peut les conduire chez le médecin', 'Il peut réparer leur vélo'], answer: 0, explanation: '"je peux monter les courses" = பொருட்களை மேலே கொண்டு செல்வார்.' },
          { fr: 'Où faut-il mettre les vélos ?', ta: 'மிதிவண்டிகளை எங்கே வைக்க வேண்டும்?', options: ['Dans le hall', 'Dans l’ascenseur', 'Dans le local au sous-sol'], answer: 2, explanation: '"le local à vélos au sous-sol" = அடித்தளத்தில் உள்ள மிதிவண்டி அறை.' }
        ]
      }
    ]
  },
  pe: {
    tasks: [
      {
        title: { fr: 'Décrire son nouveau logement', ta: 'புதிய வீட்டை விவரித்தல்' },
        task: {
          ta: 'நீங்கள் புதிய வீட்டுக்குக் குடிபெயர்ந்துவிட்டீர்கள். உங்கள் குடும்பத்தில் ஒருவருக்கு ஒரு மின்னஞ்சல் எழுதுங்கள்: வீடு எப்படி இருக்கிறது, சுற்றுப்புறம், அண்டை வீட்டார், பழைய வீட்டுடன் ஒப்பீடு. குறைந்தது 60 சொற்கள்.',
          fr: 'Vous avez déménagé. Décrivez votre nouveau logement à un membre de votre famille. 60 mots minimum.'
        },
        minWords: 60,
        model: {
          paragraphs: [
            'Chère tante,',
            'Ça y est, nous avons déménagé ! Notre nouvel appartement est plus grand que l’ancien : il y a trois chambres, alors les enfants ont chacun leur chambre. La cuisine est petite mais très claire. Le quartier est calme et il y a un grand parc juste en face. Nos voisins sont très gentils : hier, ils nous ont apporté des fleurs. Viens nous voir bientôt !',
            'Je t’embrasse, Lavanya'
          ],
          ta: 'மாதிரியில்: ஒப்பீடு (plus grand que l’ancien), "il y a" உடன் விவரணை, பெயரடைகள் (petite, claire, calme), இறந்தகாலம் (nous avons déménagé, ils nous ont apporté), அழைப்பு (Viens nous voir).'
        }
      },
      {
        title: { fr: 'Répondre à une invitation', ta: 'ஓர் அழைப்புக்குப் பதில் எழுதுதல்' },
        task: {
          ta: 'ஒரு நண்பர் உங்களைத் தன் பிறந்தநாள் விருந்துக்கு அழைத்துள்ளார், ஆனால் அந்த நாளில் உங்களால் போக முடியாது. பதில் எழுதுங்கள்: நன்றி சொல்லுங்கள், ஏன் வர முடியாது என்று விளக்குங்கள், வேறொரு நாளில் சந்திக்க முன்மொழியுங்கள். குறைந்தது 60 சொற்கள்.',
          fr: 'Vous refusez une invitation à un anniversaire et vous proposez une autre date. 60 mots minimum.'
        },
        minWords: 60,
        model: {
          paragraphs: [
            'Salut Mélanie,',
            'Merci beaucoup pour ton invitation, c’est très gentil ! Malheureusement, je ne peux pas venir samedi soir, parce que je travaille de nuit ce week-end. Je suis vraiment triste de ne pas fêter tes trente ans avec toi. Est-ce que tu es libre mardi prochain ? Je t’invite au restaurant indien près de chez moi, et je t’apporterai ton cadeau. Passe une très belle soirée !',
            'Bisous, Priya'
          ],
          ta: 'மாதிரியில்: நன்றி (Merci beaucoup pour…), மறுப்பு (Malheureusement, je ne peux pas…), காரணம் (parce que), வருத்தம் (Je suis vraiment triste de…), புதிய முன்மொழிவு (Est-ce que tu es libre… ? Je t’invite…).'
        }
      }
    ],
    grid: [
      { ta: 'இரண்டு உரைகளிலும் பணி கேட்ட எல்லாவற்றையும் செய்தேன், ஒவ்வொன்றும் குறைந்தது 60 சொற்கள்.', points: 6 },
      { ta: 'முதல் உரையில் வீட்டை விவரித்து, பழைய வீட்டுடன் ஒப்பிட்டேன்.', points: 4 },
      { ta: 'இரண்டாவது உரையில் மரியாதையாக மறுத்து, காரணத்தையும் புதிய முன்மொழிவையும் கொடுத்தேன்.', points: 3 },
      { ta: 'வீடு, விழாக்கள் தொடர்பான பல்வேறு சொற்களைப் பயன்படுத்தினேன்.', points: 4 },
      { ta: 'ஒப்பீடுகளும் வினை வடிவங்களும் சரியாக அமைந்துள்ளன.', points: 5 },
      { ta: 'இணைப்புச் சொற்களால் வாக்கியங்களை இணைத்தேன்.', points: 3 }
    ]
  },
  po: {
    parts: [
      {
        title: { fr: 'Entretien dirigé', ta: 'வழிநடத்தப்பட்ட நேர்காணல்' },
        task: {
          ta: 'தேர்வாளர் உங்கள் வீடு, சுற்றுப்புறம், நீங்கள் கொண்டாடும் விழாக்கள் பற்றிக் கேள்விகள் கேட்கிறார். சுமார் இரண்டு நிமிடம், தயாரிப்பு இல்லாமல் பேசுங்கள்.',
          fr: 'Parlez de votre logement, de votre quartier et des fêtes que vous célébrez.'
        },
        model: [
          { fr: 'J’habite au Blanc-Mesnil, dans un appartement au quatrième étage.', ta: 'நான் பிளான்-மெனிலில், நான்காம் மாடியில் உள்ள ஒரு குடியிருப்பில் வசிக்கிறேன்.' },
          { fr: 'Dans mon quartier, il y a un marché le dimanche et beaucoup de petits commerces.', ta: 'என் பகுதியில், ஞாயிறன்று ஒரு சந்தையும் நிறையச் சிறு கடைகளும் உள்ளன.' },
          { fr: 'Ma fête préférée, c’est Pongal : on prépare du riz sucré avec toute la famille.', ta: 'எனக்குப் பிடித்த விழா பொங்கல்: குடும்பத்துடன் சர்க்கரைப் பொங்கல் செய்வோம்.' },
          { fr: 'Je fête aussi Noël avec mes collègues français.', ta: 'என் பிரெஞ்சு சக ஊழியர்களுடன் கிறிஸ்துமஸையும் கொண்டாடுகிறேன்.' }
        ]
      },
      {
        title: { fr: 'Monologue suivi', ta: 'தொடர்ச்சியான தனிப் பேச்சு' },
        task: {
          ta: 'இரண்டு நிமிடம் தொடர்ந்து பேசுங்கள், பத்து நிமிடம் தயார் செய்யலாம். தலைப்பு: உங்கள் நாட்டில் ஒரு முக்கியமான விழாவை விவரியுங்கள்: எப்போது, எப்படிக் கொண்டாடுவீர்கள், என்ன சாப்பிடுவீர்கள், யாருடன்.',
          fr: 'Présentez une fête importante de votre pays.'
        },
        model: [
          { fr: 'Je vais vous présenter Deepavali, la fête des lumières.', ta: 'தீபாவளி, ஒளிகளின் விழாவை உங்களுக்கு அறிமுகப்படுத்துகிறேன்.' },
          { fr: 'Elle a lieu en octobre ou en novembre, ça change chaque année.', ta: 'அது அக்டோபர் அல்லது நவம்பரில் நடக்கும், ஒவ்வொரு ஆண்டும் மாறும்.' },
          { fr: 'Le matin, on met des vêtements neufs et on va au temple.', ta: 'காலையில் புதிய ஆடைகள் அணிந்து கோயிலுக்குப் போவோம்.' },
          { fr: 'Ensuite, on mange des gâteaux et on rend visite à la famille.', ta: 'பிறகு இனிப்புகள் சாப்பிட்டு, உறவினர்களைப் பார்க்கப் போவோம்.' }
        ]
      },
      {
        title: { fr: 'Exercice en interaction', ta: 'உரையாடல் பயிற்சி' },
        task: {
          ta: 'நீங்கள் ஒரு குடியிருப்பைப் பார்வையிடுகிறீர்கள்; தேர்வாளர் வீட்டு உரிமையாளர். வாடகை, கூடுதல் செலவுகள், போக்குவரத்து, குடியேறும் தேதி பற்றிக் கேட்டு, உங்கள் முடிவைச் சொல்லுங்கள்.',
          fr: 'Vous visitez un appartement à louer. Posez des questions au propriétaire et donnez votre décision.'
        },
        cues: ['Loyer : 820 € · Charges : 50 €', 'Bus 148 à deux minutes', 'Libre le 1er avril'],
        dialogue: [
          { who: 'examiner', fr: 'Bonjour, entrez ! Voici le salon et la cuisine.', ta: 'வணக்கம், உள்ளே வாருங்கள்! இதோ வரவேற்பறையும் சமையலறையும்.' },
          { who: 'learner', ta: 'வணக்கம் சொல்லி, வீட்டைப் பற்றி ஒரு நல்ல கருத்துச் சொல்லுங்கள்.', example: { fr: 'Bonjour ! C’est très lumineux, j’aime beaucoup.', ta: 'வணக்கம்! மிகவும் வெளிச்சமாக இருக்கிறது, எனக்கு மிகவும் பிடிக்கிறது.' } },
          { who: 'examiner', fr: 'Merci. Vous avez des questions ?', ta: 'நன்றி. ஏதாவது கேள்விகள் உண்டா?' },
          { who: 'learner', ta: 'வாடகையையும் கூடுதல் செலவுகளையும் கேளுங்கள்.', example: { fr: 'Oui, quel est le loyer ? Les charges sont comprises ?', ta: 'ஆம், வாடகை எவ்வளவு? கூடுதல் செலவுகள் அடங்குமா?' } },
          { who: 'examiner', fr: 'Le loyer est de huit cent vingt euros, plus cinquante euros de charges.', ta: 'வாடகை எண்ணூற்று இருபது யூரோ, கூடுதல் செலவு ஐம்பது யூரோ.' },
          { who: 'learner', ta: 'போக்குவரத்து பற்றிக் கேளுங்கள்.', example: { fr: 'Est-ce qu’il y a un bus près d’ici ?', ta: 'இங்கே அருகில் பேருந்து உண்டா?' } },
          { who: 'examiner', fr: 'Oui, le bus 148 s’arrête à deux minutes.', ta: 'ஆம், 148 பேருந்து இரண்டு நிமிடத் தொலைவில் நிற்கிறது.' },
          { who: 'learner', ta: 'எப்போது குடியேறலாம் என்று கேளுங்கள்.', example: { fr: 'Quand est-ce que l’appartement est libre ?', ta: 'குடியிருப்பு எப்போது காலியாகும்?' } },
          { who: 'examiner', fr: 'Le premier avril.', ta: 'ஏப்ரல் ஒன்றாம் தேதி.' },
          { who: 'learner', ta: 'உங்கள் முடிவைச் சொல்லுங்கள்.', example: { fr: 'Parfait, je le prends ! Qu’est-ce que je dois vous donner comme documents ?', ta: 'அருமை, எடுத்துக்கொள்கிறேன்! என்ன ஆவணங்கள் கொடுக்க வேண்டும்?' } }
        ],
        model: [
          { fr: 'C’est très lumineux, j’aime beaucoup le salon.', ta: 'மிகவும் வெளிச்சமாக இருக்கிறது, வரவேற்பறை எனக்கு மிகவும் பிடிக்கிறது.' },
          { fr: 'Quel est le loyer, charges comprises ?', ta: 'கூடுதல் செலவுகள் உட்பட வாடகை எவ்வளவு?' },
          { fr: 'Est-ce qu’il y a un bus ou un métro près d’ici ?', ta: 'அருகில் பேருந்தோ மெட்ரோவோ உண்டா?' },
          { fr: 'Je le prends. Quels documents faut-il donner ?', ta: 'எடுத்துக்கொள்கிறேன். என்ன ஆவணங்கள் கொடுக்க வேண்டும்?' }
        ]
      }
    ],
    grid: [
      { ta: 'நேர்காணலில் என் வீட்டையும் சுற்றுப்புறத்தையும் தெளிவாக விவரித்தேன்.', points: 4 },
      { ta: 'தனிப் பேச்சில் ஒரு விழாவை ஒழுங்காகவும் விவரங்களுடனும் அறிமுகப்படுத்தினேன்.', points: 6 },
      { ta: 'உரையாடல் பயிற்சியில் தேவையான கேள்விகளைக் கேட்டு, ஒரு முடிவைச் சொன்னேன்.', points: 6 },
      { ta: 'மரியாதையான தொடர்களைப் பயன்படுத்தினேன்.', points: 3 },
      { ta: 'வீடு, விழாக்கள் தொடர்பான சொற்களைப் பயன்படுத்தினேன்.', points: 3 },
      { ta: 'இலக்கணமும் உச்சரிப்பும் கேட்பவர் புரிந்துகொள்ளும் அளவுக்குத் தெளிவாக இருந்தன.', points: 3 }
    ]
  }
};

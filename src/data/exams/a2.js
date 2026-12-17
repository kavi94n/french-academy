// Examen blanc A2 « type DELF ». BROUILLON : à faire relire par un enseignant de FLE tamoulophone.
// Sujet ORIGINAL rédigé pour l'application, pas un sujet officiel. Format : voir ../exam-catalog.js.
import exam2 from './a2/2.js';
import exam3 from './a2/3.js';
import exam4 from './a2/4.js';
import exam5 from './a2/5.js';

export default [
  {
    id: 1,
    title: { fr: 'En ville et entre amis', ta: 'நகரத்திலும் நண்பர்களுடனும்' },
    intro: 'இந்த மாதிரித் தேர்வு DELF A2 இன் நான்கு பகுதிகளையும் பின்பற்றுகிறது: அன்றாடச் செய்திகளையும் உரையாடல்களையும் கேட்டல், நடைமுறை ஆவணங்களைப் படித்தல், இரண்டு தனிப்பட்ட செய்திகளை எழுதுதல், உங்களைப் பற்றியும் உங்கள் அனுபவங்களைப் பற்றியும் பேசுதல்.',
    co: {
      exercises: [
        {
          title: { fr: 'Un message du cabinet médical', ta: 'மருத்துவமனையிலிருந்து ஒரு செய்தி' },
          sound: 'telephone',
          voices: { 'La secrétaire': 'f' },
          situation: 'மருத்துவரின் செயலாளர் உங்கள் தொலைபேசியில் ஒரு செய்தி விட்டிருக்கிறார். கேட்டுப் பதில் சொல்லுங்கள்.',
          lines: [
            { who: 'La secrétaire', fr: 'Bonjour, ici le cabinet du docteur Martin. Je vous appelle pour votre rendez-vous de mardi à dix heures.', ta: 'வணக்கம், இது டாக்டர் மார்த்தானின் மருத்துவ அலுவலகம். செவ்வாய் பத்து மணிச் சந்திப்பு பற்றி அழைக்கிறேன்.' },
            { who: 'La secrétaire', fr: 'Le docteur est absent ce jour-là. Nous vous proposons jeudi à quatorze heures trente.', ta: 'அன்று மருத்துவர் இருக்க மாட்டார். வியாழன் பிற்பகல் இரண்டரை மணியை முன்மொழிகிறோம்.' },
            { who: 'La secrétaire', fr: 'Pouvez-vous nous rappeler pour confirmer ? N’oubliez pas votre carte Vitale. Merci, au revoir.', ta: 'உறுதிப்படுத்த எங்களை மீண்டும் அழைக்க முடியுமா? உங்கள் Vitale அட்டையை மறக்காதீர்கள். நன்றி, போய் வருகிறேன்.' }
          ],
          questions: [
            { fr: 'Pourquoi la secrétaire appelle-t-elle ?', ta: 'செயலாளர் ஏன் அழைக்கிறார்?', options: ['Pour annuler définitivement le rendez-vous', 'Pour changer la date du rendez-vous', 'Pour donner des résultats d’analyse'], answer: 1, explanation: 'மருத்துவர் இல்லாததால் வேறு நாளை முன்மொழிகிறார்: சந்திப்பின் தேதி மாற்றம்.' },
            { fr: 'Quel est le nouveau rendez-vous proposé ?', ta: 'முன்மொழியப்படும் புதிய சந்திப்பு எது?', options: ['Mardi à 10 h', 'Jeudi à 14 h 30', 'Jeudi à 10 h'], answer: 1, explanation: '"jeudi à quatorze heures trente" = வியாழன் 14 h 30; செவ்வாய் 10 h என்பது பழைய சந்திப்பு.' },
            { fr: 'Que devez-vous faire ?', ta: 'நீங்கள் என்ன செய்ய வேண்டும்?', options: ['Rappeler le cabinet', 'Envoyer un courriel', 'Venir sans rendez-vous'], answer: 0, explanation: '"Pouvez-vous nous rappeler pour confirmer ?" = உறுதிப்படுத்த மீண்டும் அழையுங்கள்.' }
          ]
        },
        {
          title: { fr: 'Une annonce au supermarché', ta: 'பல்பொருள் அங்காடியில் ஓர் அறிவிப்பு' },
          sound: 'magasin',
          voices: { '': 'f2' },
          situation: 'நீங்கள் பல்பொருள் அங்காடியில் பொருட்கள் வாங்கிக்கொண்டிருக்கிறீர்கள். ஒலிபெருக்கியில் ஓர் அறிவிப்பைக் கேட்கிறீர்கள்.',
          lines: [
            { who: '', fr: 'Chers clients, aujourd’hui seulement, profitez de nos offres au rayon fruits et légumes : moins trente pour cent sur les fraises !', ta: 'அன்பான வாடிக்கையாளர்களே, இன்று மட்டும், பழங்கள் காய்கறிகள் பகுதியில் எங்கள் சலுகைகளைப் பயன்படுத்துங்கள்: ஸ்ட்ராபெரிக்கு முப்பது சதவீதத் தள்ளுபடி!' },
            { who: '', fr: 'Pour deux paquets de café achetés, le troisième est offert.', ta: 'இரண்டு காபிப் பொட்டலங்கள் வாங்கினால், மூன்றாவது இலவசம்.' },
            { who: '', fr: 'Nous vous rappelons que le magasin ferme exceptionnellement à dix-neuf heures ce soir.', ta: 'இன்று மாலை கடை விதிவிலக்காக ஏழு மணிக்கு மூடப்படும் என்பதை நினைவூட்டுகிறோம்.' }
          ],
          questions: [
            { fr: 'Quel produit a une réduction de 30 % ?', ta: 'எந்தப் பொருளுக்கு 30% தள்ளுபடி?', options: ['Les fraises', 'Le café', 'Les légumes'], answer: 0, explanation: '"moins trente pour cent sur les fraises" = ஸ்ட்ராபெரிக்கு.' },
            { fr: 'Pour le café, quelle est l’offre ?', ta: 'காபிக்கு என்ன சலுகை?', options: ['Un paquet acheté, un offert', 'Deux paquets achetés, le troisième offert', 'Moins 30 %'], answer: 1, explanation: '"Pour deux paquets … le troisième est offert" = இரண்டு வாங்கினால் மூன்றாவது இலவசம்.' },
            { fr: 'Qu’est-ce qui est différent ce soir ?', ta: 'இன்று மாலை என்ன வேறுபாடு?', options: ['Le magasin ferme plus tard', 'Le magasin ferme à 19 h', 'Le magasin est fermé demain'], answer: 1, explanation: '"ferme exceptionnellement à dix-neuf heures" = விதிவிலக்காக 19 மணிக்கு மூடல்.' }
          ]
        },
        {
          title: { fr: 'Le week-end de Nadia', ta: 'நதியாவின் வார இறுதி' },
          sound: 'rue',
          voices: { Hugo: 'm', Nadia: 'f' },
          situation: 'திங்கள் காலை, நதியாவும் அவளுடைய சக ஊழியர் ஹூகோவும் வார இறுதியைப் பற்றிப் பேசுகிறார்கள்.',
          lines: [
            { who: 'Hugo', fr: 'Salut Nadia ! Tu as passé un bon week-end ?', ta: 'வணக்கம் நதியா! வார இறுதி நன்றாகக் கழிந்ததா?' },
            { who: 'Nadia', fr: 'Oui, super ! Samedi, je suis allée à la mer avec ma cousine. Il faisait beau, on a pique-niqué sur la plage.', ta: 'ஆம், அருமை! சனிக்கிழமை என் உறவுக்காரப் பெண்ணுடன் கடலுக்குப் போனேன். வானிலை நன்றாக இருந்தது, கடற்கரையில் சிற்றுண்டி சாப்பிட்டோம்.' },
            { who: 'Hugo', fr: 'Et dimanche ?', ta: 'ஞாயிறு?' },
            { who: 'Nadia', fr: 'Dimanche, j’étais fatiguée, alors je suis restée chez moi. J’ai lu un livre et j’ai appelé mes parents. Et toi ?', ta: 'ஞாயிறு களைப்பாக இருந்தேன், அதனால் வீட்டிலேயே இருந்தேன். ஒரு புத்தகம் படித்தேன், என் பெற்றோரை அழைத்தேன். நீ?' },
            { who: 'Hugo', fr: 'Moi, j’ai travaillé samedi, mais dimanche j’ai joué au foot avec des amis.', ta: 'நான் சனிக்கிழமை வேலை செய்தேன், ஆனால் ஞாயிறு நண்பர்களுடன் கால்பந்து விளையாடினேன்.' }
          ],
          questions: [
            { fr: 'Avec qui Nadia est-elle allée à la mer ?', ta: 'நதியா யாருடன் கடலுக்குப் போனாள்?', options: ['Avec Hugo', 'Avec sa cousine', 'Avec ses parents'], answer: 1, explanation: '"avec ma cousine" = தன் உறவுக்காரப் பெண்ணுடன்.' },
            { fr: 'Qu’est-ce qu’elles ont fait sur la plage ?', ta: 'கடற்கரையில் அவர்கள் என்ன செய்தார்கள்?', options: ['Un pique-nique', 'Du surf', 'Une promenade en bateau'], answer: 0, explanation: '"on a pique-niqué sur la plage" = கடற்கரையில் சிற்றுண்டி.' },
            { fr: 'Pourquoi Nadia est-elle restée chez elle dimanche ?', ta: 'ஞாயிறு நதியா ஏன் வீட்டில் இருந்தாள்?', options: ['Il pleuvait', 'Elle était fatiguée', 'Elle travaillait'], answer: 1, explanation: '"j’étais fatiguée, alors je suis restée chez moi" = களைப்பு; வேலை செய்தது ஹூகோ.' },
            { fr: 'Qu’a fait Hugo dimanche ?', ta: 'ஞாயிறு ஹூகோ என்ன செய்தான்?', options: ['Il a travaillé', 'Il a lu un livre', 'Il a joué au football'], answer: 2, explanation: '"dimanche j’ai joué au foot" = கால்பந்து; சனிக்கிழமை அவன் வேலை செய்தான்.' }
          ]
        },
        {
          title: { fr: 'À la radio : la nouvelle médiathèque', ta: 'வானொலியில்: புதிய நூலக மையம்' },
          sound: 'radio',
          voices: { 'Le journaliste': 'm' },
          situation: 'உள்ளூர் வானொலியில், ஒரு புதிய நூலக மையம் பற்றிய செய்தியைக் கேட்கிறீர்கள்.',
          lines: [
            { who: 'Le journaliste', fr: 'Bonne nouvelle pour les habitants : la nouvelle médiathèque ouvre ses portes le premier mars, à côté de la gare.', ta: 'குடியிருப்பாளர்களுக்கு நல்ல செய்தி: புதிய நூலக மையம் மார்ச் ஒன்றாம் தேதி, ரெயில் நிலையத்துக்கு அருகில் திறக்கிறது.' },
            { who: 'Le journaliste', fr: 'On pourra y emprunter des livres, des films et des jeux vidéo. L’inscription est gratuite pour tous.', ta: 'அங்கே புத்தகங்கள், திரைப்படங்கள், காணொளி விளையாட்டுகளை இரவல் வாங்கலாம். பதிவு எல்லோருக்கும் இலவசம்.' },
            { who: 'Le journaliste', fr: 'Elle sera ouverte du mardi au samedi, de dix heures à dix-neuf heures, et jusqu’à vingt et une heures le jeudi.', ta: 'செவ்வாய் முதல் சனி வரை காலை பத்து முதல் மாலை ஏழு வரை திறந்திருக்கும், வியாழனன்று இரவு ஒன்பது மணி வரை.' },
            { who: 'Le journaliste', fr: 'Des ateliers d’informatique pour les adultes auront lieu chaque samedi matin. Il faut s’inscrire à l’accueil.', ta: 'பெரியவர்களுக்கான கணினிப் பயிலரங்குகள் ஒவ்வொரு சனிக்கிழமை காலையும் நடக்கும். வரவேற்பில் பதிவு செய்ய வேண்டும்.' }
          ],
          questions: [
            { fr: 'Où se trouve la médiathèque ?', ta: 'நூலக மையம் எங்கே உள்ளது?', options: ['À côté de la gare', 'Dans le centre commercial', 'Près de l’école'], answer: 0, explanation: '"à côté de la gare" = ரெயில் நிலையத்துக்கு அருகில்.' },
            { fr: 'Combien coûte l’inscription ?', ta: 'பதிவுக் கட்டணம் எவ்வளவு?', options: ['Elle est gratuite', '10 €', 'Elle est gratuite seulement pour les enfants'], answer: 0, explanation: '"L’inscription est gratuite pour tous" = எல்லோருக்கும் இலவசம்.' },
            { fr: 'Quel jour peut-on y aller le soir jusqu’à 21 h ?', ta: 'எந்த நாள் இரவு 21 மணி வரை போகலாம்?', options: ['Le mardi', 'Le jeudi', 'Le samedi'], answer: 1, explanation: '"jusqu’à vingt et une heures le jeudi" = வியாழன்.' },
            { fr: 'Pour les ateliers d’informatique, que faut-il faire ?', ta: 'கணினிப் பயிலரங்குகளுக்கு என்ன செய்ய வேண்டும்?', options: ['Payer à l’entrée', 'S’inscrire à l’accueil', 'Apporter son ordinateur'], answer: 1, explanation: '"Il faut s’inscrire à l’accueil" = வரவேற்பில் பதிவு.' }
          ]
        }
      ]
    },
    ce: {
      exercises: [
        {
          title: { fr: 'Un courriel du propriétaire', ta: 'வீட்டு உரிமையாளரின் மின்னஞ்சல்' },
          situation: 'உங்கள் வீட்டு உரிமையாளர் கட்டடத்தின் எல்லா வாடகைதாரர்களுக்கும் இந்த மின்னஞ்சலை அனுப்பியுள்ளார்.',
          document: {
            kind: 'Courriel',
            title: 'Objet : travaux dans l’immeuble',
            paragraphs: [
              'Madame, Monsieur,',
              'Des travaux de peinture auront lieu dans l’escalier du 10 au 14 avril. Pendant ces jours, l’ascenseur ne fonctionnera pas.',
              'Le 12 avril, l’eau chaude sera coupée de 8 h à 12 h. Merci de ne pas laisser vos vélos dans l’entrée pendant les travaux.',
              'Pour toute question, vous pouvez appeler le gardien, M. Lopez, au 01 23 45 67 89.',
              'Cordialement, Hélène Bernard'
            ]
          },
          questions: [
            { fr: 'Pendant les travaux, qu’est-ce qui ne marchera pas ?', ta: 'பணிகள் நடக்கும்போது எது வேலை செய்யாது?', options: ['L’ascenseur', 'Le chauffage', 'L’électricité'], answer: 0, explanation: '"l’ascenseur ne fonctionnera pas" = மின்தூக்கி வேலை செய்யாது.' },
            { fr: 'Le 12 avril au matin, il n’y aura pas…', ta: 'ஏப்ரல் 12 காலையில் … இருக்காது.', options: ['d’eau froide', 'd’eau chaude', 'de gardien'], answer: 1, explanation: '"l’eau chaude sera coupée de 8 h à 12 h" = சுடுநீர் துண்டிக்கப்படும்.' },
            { fr: 'Qu’est-ce que la propriétaire demande ?', ta: 'உரிமையாளர் என்ன கேட்கிறார்?', options: ['De peindre les portes', 'De ne pas laisser les vélos dans l’entrée', 'De payer les travaux'], answer: 1, explanation: '"Merci de ne pas laisser vos vélos dans l’entrée" = நுழைவில் மிதிவண்டிகளை வைக்க வேண்டாம்.' },
            { fr: 'Qui faut-il contacter en cas de question ?', ta: 'கேள்வி இருந்தால் யாரைத் தொடர்புகொள்ள வேண்டும்?', options: ['Hélène Bernard', 'Le gardien', 'Les peintres'], answer: 1, explanation: '"vous pouvez appeler le gardien, M. Lopez" = காவலாளர்.' }
          ]
        },
        {
          title: { fr: 'Le programme du centre culturel', ta: 'கலாச்சார மையத்தின் நிகழ்ச்சி நிரல்' },
          situation: 'உங்கள் பகுதியின் கலாச்சார மையம் இந்த வாரத்துக்கான நிகழ்ச்சி நிரலை வெளியிட்டுள்ளது.',
          document: {
            kind: 'Programme',
            title: 'Centre culturel Aimé-Césaire – Cette semaine',
            paragraphs: [
              'Lundi 18 h 30 : cours de français pour adultes débutants (gratuit, sur inscription).',
              'Mercredi 14 h : atelier de dessin pour les 6–12 ans (5 €).',
              'Vendredi 20 h : concert de musique tamoule et indienne (8 €, gratuit pour les moins de 12 ans).',
              'Samedi 10 h : marché aux livres d’occasion dans la cour.'
            ]
          },
          questions: [
            { fr: 'Votre fils de 8 ans aime dessiner. Quel jour peut-il venir ?', ta: 'உங்கள் 8 வயது மகனுக்கு ஓவியம் வரையப் பிடிக்கும். அவன் எந்த நாள் வரலாம்?', options: ['Lundi', 'Mercredi', 'Samedi'], answer: 1, explanation: 'புதன் 14 மணி: 6 முதல் 12 வயது வரையிலான ஓவியப் பயிலரங்கு.' },
            { fr: 'Quelle activité est gratuite pour tout le monde ?', ta: 'எந்தச் செயல்பாடு எல்லோருக்கும் இலவசம்?', options: ['Le cours de français', 'Le concert', 'L’atelier de dessin'], answer: 0, explanation: 'பிரெஞ்சு வகுப்பு "gratuit" (பதிவுடன்); இசை நிகழ்ச்சி 12 வயதுக்குக் குறைந்தவர்களுக்கு மட்டுமே இலவசம்.' },
            { fr: 'Où a lieu le marché aux livres ?', ta: 'புத்தகச் சந்தை எங்கே நடக்கிறது?', options: ['Dans la cour', 'Dans la salle de concert', 'Dans la rue'], answer: 0, explanation: '"dans la cour" = மையத்தின் முற்றத்தில்.' }
          ]
        },
        {
          title: { fr: 'Annonces de logement', ta: 'வீட்டு வாடகை விளம்பரங்கள்' },
          situation: 'நீங்கள் ஒரு குடியிருப்பைத் தேடும் நண்பர்களுக்கு உதவுகிறீர்கள். மூன்று விளம்பரங்களைப் படியுங்கள்.',
          document: {
            kind: 'Annonces',
            title: 'Appartements à louer',
            paragraphs: [
              'A – Studio 25 m², centre-ville, 4e étage sans ascenseur, 620 € par mois. Idéal pour étudiant.',
              'B – Trois pièces 65 m², deux chambres, balcon, près d’une école, 1 050 € par mois. Animaux acceptés.',
              'C – Deux pièces 40 m², rez-de-chaussée, petit jardin, 800 € par mois. Libre le 1er juin.'
            ]
          },
          questions: [
            { fr: 'Un couple avec deux enfants et un chien cherche un logement. Quelle annonce ?', ta: 'இரண்டு பிள்ளைகளும் ஒரு நாயும் உள்ள தம்பதியர் வீடு தேடுகிறார்கள். எந்த விளம்பரம்?', options: ['A', 'B', 'C'], answer: 1, explanation: 'இரண்டு அறைகள், பள்ளிக்கு அருகில், விலங்குகள் அனுமதி: B.' },
            { fr: 'Mme Dubois a 80 ans et ne peut pas monter les escaliers. Quelle annonce ?', ta: 'திருமதி துபுவாவுக்கு 80 வயது, படிக்கட்டுகளில் ஏற முடியாது. எந்த விளம்பரம்?', options: ['A', 'B', 'C'], answer: 2, explanation: '"rez-de-chaussée" = தரைத் தளம்: C. A நான்காம் தளம், மின்தூக்கி இல்லை.' },
            { fr: 'Quel est le logement le moins cher ?', ta: 'மிகக் குறைந்த வாடகை உள்ள வீடு எது?', options: ['A', 'B', 'C'], answer: 0, explanation: 'A மாதம் 620 €: மூன்றில் மலிவானது.' }
          ]
        },
        {
          title: { fr: 'Un café pas comme les autres', ta: 'மற்றவற்றைப் போல் இல்லாத ஒரு காபிக் கடை' },
          situation: 'ஓர் உள்ளூர் இதழில் இந்தக் கட்டுரையைப் படிக்கிறீர்கள்.',
          document: {
            kind: 'Article',
            title: 'Le Café des voisins fête ses deux ans',
            paragraphs: [
              'Il y a deux ans, Malik, 28 ans, a ouvert le Café des voisins dans une ancienne boutique de la rue Danton. Son idée : créer un lieu où les habitants du quartier peuvent se rencontrer.',
              'Ici, les prix sont libres : chaque client paie ce qu’il peut. Le mardi soir, des bénévoles proposent de l’aide pour les papiers administratifs, et le samedi, on organise des après-midi jeux.',
              'Au début, ce n’était pas facile : peu de gens venaient. Aujourd’hui, le café accueille plus de cent personnes par semaine. Malik voudrait maintenant ouvrir un deuxième café dans une autre ville.'
            ]
          },
          questions: [
            { fr: 'Quel est l’objectif du café ?', ta: 'காபிக் கடையின் நோக்கம் என்ன?', options: ['Gagner beaucoup d’argent', 'Permettre aux habitants de se rencontrer', 'Vendre des jeux'], answer: 1, explanation: '"créer un lieu où les habitants … peuvent se rencontrer" = மக்கள் சந்திக்கும் இடம்.' },
            { fr: 'Comment les clients paient-ils ?', ta: 'வாடிக்கையாளர்கள் எப்படிப் பணம் செலுத்துகிறார்கள்?', options: ['Ils ne paient rien', 'Ils paient ce qu’ils peuvent', 'Ils paient un abonnement'], answer: 1, explanation: '"chaque client paie ce qu’il peut" = முடிந்ததைச் செலுத்துகிறார்கள்.' },
            { fr: 'Que se passe-t-il le mardi soir ?', ta: 'செவ்வாய் மாலை என்ன நடக்கிறது?', options: ['Des jeux', 'Un concert', 'Une aide pour les papiers'], answer: 2, explanation: 'தன்னார்வலர்கள் நிர்வாக ஆவணங்களுக்கு உதவுகிறார்கள்; விளையாட்டுகள் சனிக்கிழமை.' },
            { fr: 'Quel est le projet de Malik ?', ta: 'மாலிக்கின் திட்டம் என்ன?', options: ['Fermer le café', 'Ouvrir un deuxième café ailleurs', 'Agrandir la boutique'], answer: 1, explanation: '"ouvrir un deuxième café dans une autre ville" = வேறு நகரில் இரண்டாவது கடை.' }
          ]
        }
      ]
    },
    pe: {
      tasks: [
        {
          title: { fr: 'Raconter un événement', ta: 'ஒரு நிகழ்வைக் கூறுதல்' },
          task: {
            ta: 'கடந்த வார இறுதியில் நீங்கள் ஒரு திருமணத்துக்கோ குடும்ப விழாவுக்கோ சென்றீர்கள். உங்கள் பிரெஞ்சு நண்பருக்கு ஒரு மின்னஞ்சல் எழுதுங்கள்: எங்கே, யாருடன், என்ன நடந்தது, நீங்கள் என்ன உணர்ந்தீர்கள் என்று சொல்லுங்கள். குறைந்தது 60 சொற்கள்.',
            fr: 'Le week-end dernier, vous êtes allé(e) à une fête de famille. Racontez à un ami français ce que vous avez fait et ce que vous avez ressenti. 60 mots minimum.'
          },
          minWords: 60,
          model: {
            paragraphs: [
              'Salut Julie,',
              'Le week-end dernier, je suis allée au mariage de ma cousine à Lyon avec toute ma famille. La cérémonie était au temple le matin, et l’après-midi, nous avons mangé un délicieux repas dans une grande salle. Il y avait plus de deux cents invités ! Le soir, nous avons dansé jusqu’à minuit. J’étais très fatiguée, mais vraiment heureuse de revoir mes oncles et mes tantes.',
              'Et toi, ça va ? Bises, Meena'
            ],
            ta: 'மாதிரியில்: நிகழ்வுகளுக்கு passé composé (je suis allée, nous avons mangé), விவரிப்பு மற்றும் உணர்வுகளுக்கு imparfait (était, il y avait, j’étais). காலக் குறிப்புகள்: le matin, l’après-midi, le soir.'
          }
        },
        {
          title: { fr: 'Répondre à une invitation', ta: 'ஓர் அழைப்புக்குப் பதில் சொல்லுதல்' },
          task: {
            ta: 'உங்கள் சக ஊழியர் மார்க் சனிக்கிழமை மாலை தன் வீட்டில் இரவு உணவுக்கு அழைத்துள்ளார். நீங்கள் போக முடியாது. அவருக்குப் பதில் எழுதுங்கள்: நன்றி சொல்லுங்கள், ஏன் வர முடியாது என்று விளக்குங்கள், வேறொரு நாளில் சந்திக்க முன்மொழியுங்கள். குறைந்தது 60 சொற்கள்.',
            fr: 'Marc, un collègue, vous invite à dîner samedi soir. Vous ne pouvez pas y aller. Remerciez-le, expliquez pourquoi et proposez une autre date. 60 mots minimum.'
          },
          minWords: 60,
          model: {
            paragraphs: [
              'Bonjour Marc,',
              'Merci beaucoup pour ton invitation, c’est très gentil ! Malheureusement, samedi soir, je ne peux pas venir, parce que mes parents arrivent du Sri Lanka et je dois aller les chercher à l’aéroport. Je suis vraiment désolé. Est-ce qu’on peut se voir un autre jour ? Je te propose de déjeuner ensemble mercredi prochain, près du bureau. Dis-moi si c’est possible pour toi.',
              'À bientôt, Arun'
            ],
            ta: 'மாதிரியில்: நன்றி (Merci beaucoup…), மறுப்பு (négation) மற்றும் காரணம் (Malheureusement… parce que…), மன்னிப்பு, புதிய முன்மொழிவு (Je te propose de…), பதில் கேட்டல். நண்பருக்கு "tu".'
          }
        }
      ],
      grid: [
        { ta: 'இரண்டு உரைகளிலும் பணி கேட்ட எல்லாவற்றையும் செய்தேன், ஒவ்வொன்றும் குறைந்தது 60 சொற்கள்.', points: 6 },
        { ta: 'முதல் உரையில் நிகழ்வுகளை ஒழுங்காகக் கூறி, என் உணர்வுகளையும் சொன்னேன்.', points: 4 },
        { ta: 'விளிப்பும் முடிவும் நன்றி, மன்னிப்புத் தொடர்களும் சூழலுக்கு ஏற்றவை.', points: 3 },
        { ta: 'தலைப்புக்கு ஏற்ற, பல்வேறு சொற்களைப் பயன்படுத்தினேன்.', points: 4 },
        { ta: 'கடந்த கால வினை வடிவங்களும் (passé composé, imparfait) அவற்றின் துணைவினைகளும் சரியாக உள்ளன.', points: 5 },
        { ta: 'இணைப்புச் சொற்களால் வாக்கியங்களை இணைத்தேன் (உதாரணம்: parce que, alors).', points: 3 }
      ]
    },
    po: {
      parts: [
        {
          title: { fr: 'Entretien dirigé', ta: 'வழிநடத்தப்பட்ட நேர்காணல்' },
          task: {
            ta: 'தேர்வாளர் உங்களைப் பற்றிக் கேள்விகள் கேட்கிறார்: உங்கள் குடும்பம், வேலை அல்லது படிப்பு, ஒரு சாதாரண நாள், உங்கள் விருப்பங்கள். சுமார் இரண்டு நிமிடம், தயாரிப்பு இல்லாமல் பேசுங்கள்.',
            fr: 'Parlez de vous, de votre famille, de votre travail et de vos habitudes.'
          },
          model: [
            { fr: 'Je m’appelle Meena, j’ai trente-deux ans et je viens de Jaffna, au Sri Lanka.', ta: 'என் பெயர் மீனா, எனக்கு முப்பத்திரண்டு வயது, நான் இலங்கையின் யாழ்ப்பாணத்திலிருந்து வருகிறேன்.' },
            { fr: 'Je suis aide-soignante dans une maison de retraite. Je commence le travail à sept heures.', ta: 'நான் ஒரு முதியோர் இல்லத்தில் பராமரிப்பு உதவியாளர். காலை ஏழு மணிக்கு வேலை தொடங்குகிறேன்.' },
            { fr: 'Le soir, je prépare le dîner et j’aide mon fils à faire ses devoirs.', ta: 'மாலையில் இரவு உணவு தயாரித்து, என் மகனுக்கு வீட்டுப்பாடம் செய்ய உதவுகிறேன்.' },
            { fr: 'J’aime beaucoup la musique et, le dimanche, je vais au marché avec mon mari.', ta: 'எனக்கு இசை மிகவும் பிடிக்கும், ஞாயிறன்று கணவருடன் சந்தைக்குப் போவேன்.' }
          ]
        },
        {
          title: { fr: 'Monologue suivi', ta: 'தொடர்ச்சியான தனிப் பேச்சு' },
          task: {
            ta: 'கீழே உள்ள தலைப்பைப் பற்றி இரண்டு நிமிடம் தொடர்ந்து பேசுங்கள். பத்து நிமிடம் தயார் செய்யலாம். உங்களுக்குப் பிடித்த விழாவை விவரியுங்கள்: அது எப்போது, எப்படிக் கொண்டாடுகிறீர்கள், ஏன் அது உங்களுக்குப் பிடிக்கும்.',
            fr: 'Parlez de votre fête préférée : quand a-t-elle lieu, comment la fêtez-vous, pourquoi l’aimez-vous ?'
          },
          model: [
            { fr: 'Ma fête préférée, c’est Pongal. C’est la fête des récoltes, en janvier.', ta: 'எனக்குப் பிடித்த விழா பொங்கல். அது ஜனவரியில் வரும் அறுவடைத் திருநாள்.' },
            { fr: 'Ce jour-là, on se lève tôt, on met des vêtements neufs et on prépare le pongal, un plat de riz sucré.', ta: 'அன்று சீக்கிரம் எழுந்து, புதுத் துணி அணிந்து, இனிப்புச் சோறான பொங்கலைச் சமைக்கிறோம்.' },
            { fr: 'Quand j’étais petite, au Sri Lanka, toute la famille se réunissait dans la maison de mes grands-parents.', ta: 'நான் சிறுமியாக இருந்தபோது, இலங்கையில், குடும்பம் முழுவதும் என் தாத்தா பாட்டி வீட்டில் கூடும்.' },
            { fr: 'J’aime cette fête parce qu’elle me rappelle mon enfance et qu’on partage un moment avec les gens qu’on aime.', ta: 'இந்த விழா என் குழந்தைப் பருவத்தை நினைவூட்டுவதாலும், நேசிப்பவர்களுடன் ஒரு நேரத்தைப் பகிர்வதாலும் எனக்குப் பிடிக்கும்.' }
          ]
        },
        {
          title: { fr: 'Exercice en interaction', ta: 'உரையாடல் பயிற்சி' },
          task: {
            ta: 'நீங்கள் ரெயில் நிலையத்தின் பயணச்சீட்டு அலுவலகத்தில் இருக்கிறீர்கள்; தேர்வாளர் ஊழியர். அடுத்த வெள்ளிக்கிழமை போர்டோ நகருக்கு ஒரு பயணச்சீட்டு வாங்குங்கள்: நேரம், விலை, வகுப்பு, திரும்பும் பயணம் பற்றிக் கேளுங்கள், ஒரு தேர்வைச் செய்து பணம் செலுத்துங்கள்.',
            fr: 'Au guichet de la gare, vous achetez un billet pour Bordeaux vendredi prochain. Informez-vous sur les horaires et les prix, puis choisissez.'
          },
          cues: ['Départ 8 h 10 → arrivée 10 h 20 : 75 €', 'Départ 13 h 45 → arrivée 16 h 05 : 52 €', 'Aller-retour : réduction de 10 %'],
          dialogue: [
            { who: 'examiner', fr: 'Bonjour, je vous écoute.', ta: 'வணக்கம், சொல்லுங்கள்.' },
            { who: 'learner', ta: 'வணக்கம் சொல்லி, அடுத்த வெள்ளிக்கிழமை போர்டோவுக்கு ஒரு பயணச்சீட்டு கேளுங்கள்.', example: { fr: 'Bonjour, je voudrais un billet pour Bordeaux, vendredi prochain, s’il vous plaît.', ta: 'வணக்கம், அடுத்த வெள்ளிக்கிழமை போர்டோவுக்கு ஒரு பயணச்சீட்டு வேண்டும், தயவுசெய்து.' } },
            { who: 'examiner', fr: 'Oui. Vous voulez partir le matin ou l’après-midi ?', ta: 'சரி. காலையில் புறப்பட விரும்புகிறீர்களா, மதியத்திலா?' },
            { who: 'learner', ta: 'இன்னும் தெரியாது என்று சொல்லி, ரெயில்களின் நேரங்களைக் கேளுங்கள்.', example: { fr: 'Je ne sais pas encore. À quelle heure sont les trains ?', ta: 'இன்னும் தெரியவில்லை. ரெயில்கள் எத்தனை மணிக்கு?' } },
            { who: 'examiner', fr: 'Il y a un train à huit heures dix, qui arrive à dix heures vingt, et un autre à treize heures quarante-cinq, qui arrive à seize heures cinq.', ta: 'எட்டு பத்துக்கு ஒரு ரெயில், அது பத்து இருபதுக்குச் சேரும்; பதின்மூன்று நாற்பத்தைந்துக்கு இன்னொன்று, அது பதினாறு ஐந்துக்குச் சேரும்.' },
            { who: 'learner', ta: 'இரண்டு பயணச்சீட்டுகளின் விலையையும் கேளுங்கள்.', example: { fr: 'Et quel est le prix des billets ?', ta: 'பயணச்சீட்டுகளின் விலை என்ன?' } },
            { who: 'examiner', fr: 'Le train du matin coûte soixante-quinze euros, et celui de l’après-midi cinquante-deux euros.', ta: 'காலை ரெயில் எழுபத்தைந்து யூரோ, மதிய ரெயில் ஐம்பத்திரண்டு யூரோ.' },
            { who: 'learner', ta: 'ஒரு ரெயிலைத் தேர்ந்தெடுத்து, போய்வரும் சீட்டு மலிவா என்று கேளுங்கள்.', example: { fr: 'Je prends le train de l’après-midi. Et un aller-retour, c’est moins cher ?', ta: 'மதிய ரெயிலை எடுக்கிறேன். போய்வரும் சீட்டு மலிவா?' } },
            { who: 'examiner', fr: 'Oui, avec un aller-retour, vous avez dix pour cent de réduction. Vous revenez quand ?', ta: 'ஆம், போய்வரும் சீட்டுக்குப் பத்து சதவீதத் தள்ளுபடி. எப்போது திரும்புகிறீர்கள்?' },
            { who: 'learner', ta: 'திரும்பும் நாளைச் சொல்லி, போய்வரும் சீட்டைக் கேளுங்கள்.', example: { fr: 'Je reviens dimanche soir. Alors, un aller-retour, s’il vous plaît.', ta: 'ஞாயிறு மாலை திரும்புகிறேன். அப்படியானால் ஒரு போய்வரும் சீட்டு, தயவுசெய்து.' } },
            { who: 'examiner', fr: 'Très bien. En première ou en deuxième classe ?', ta: 'சரி. முதல் வகுப்பிலா, இரண்டாம் வகுப்பிலா?' },
            { who: 'learner', ta: 'வகுப்பைத் தேர்ந்தெடுத்து, அட்டையால் பணம் செலுத்தலாமா என்று கேளுங்கள்.', example: { fr: 'En deuxième classe. Je peux payer par carte ?', ta: 'இரண்டாம் வகுப்பில். அட்டையால் பணம் செலுத்தலாமா?' } },
            { who: 'examiner', fr: 'Bien sûr. Voici votre billet. Bon voyage !', ta: 'நிச்சயமாக. இதோ உங்கள் பயணச்சீட்டு. இனிய பயணம்!' }
          ],
          model: [
            { fr: 'Bonjour, je voudrais un billet pour Bordeaux, vendredi prochain, s’il vous plaît.', ta: 'வணக்கம், அடுத்த வெள்ளிக்கிழமை போர்டோவுக்கு ஒரு பயணச்சீட்டு வேண்டும், தயவுசெய்து.' },
            { fr: 'Il y a un train le matin à huit heures dix et un autre l’après-midi à treize heures quarante-cinq.', ta: 'காலை எட்டு பத்துக்கு ஒரு ரெயிலும், மதியம் ஒன்று நாற்பத்தைந்துக்கு இன்னொன்றும் உள்ளன.' },
            { fr: 'Quel est le prix du train de l’après-midi ? — Cinquante-deux euros.', ta: 'மதிய ரெயிலின் விலை என்ன? — ஐம்பத்திரண்டு யூரோ.' },
            { fr: 'D’accord, je prends celui-là. Et si je prends un aller-retour, c’est moins cher ?', ta: 'சரி, அதையே எடுக்கிறேன். போய்வரும் சீட்டு எடுத்தால் மலிவா?' },
            { fr: 'Oui, vous avez dix pour cent de réduction. — Parfait, un aller-retour alors. Je peux payer par carte ?', ta: 'ஆம், பத்து சதவீதத் தள்ளுபடி கிடைக்கும். — அருமை, அப்படியானால் போய்வரும் சீட்டு. அட்டையால் செலுத்தலாமா?' }
          ]
        }
      ],
      grid: [
        { ta: 'நேர்காணலில் என்னைப் பற்றியும் என் பழக்கங்களைப் பற்றியும் தெளிவாகப் பேசினேன்.', points: 4 },
        { ta: 'தனிப் பேச்சில் தலைப்பை விவரங்களுடனும் காரணங்களுடனும் இரண்டு நிமிடம் வளர்த்தேன்.', points: 6 },
        { ta: 'உரையாடல் பயிற்சியில் தேவையான தகவல்களைக் கேட்டு, ஒரு தேர்வைச் செய்து, பணியை முடித்தேன்.', points: 6 },
        { ta: 'மரியாதை வடிவத்தையும் (vous) மரியாதையான தொடர்களையும் சரியாகப் பயன்படுத்தினேன்.', points: 3 },
        { ta: 'தலைப்புகளுக்கு ஏற்ற சொற்களைப் பயன்படுத்தினேன்.', points: 3 },
        { ta: 'இலக்கணமும் உச்சரிப்பும் கேட்பவர் புரிந்துகொள்ளும் அளவுக்குத் தெளிவாக இருந்தன.', points: 3 }
      ]
    }
  },
  exam2,
  exam3,
  exam4,
  exam5
];

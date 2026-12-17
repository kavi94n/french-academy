// Examen blanc A2 n° 4 « type DELF ». BROUILLON : à faire relire par un enseignant de FLE tamoulophone.
// Sujet ORIGINAL rédigé pour l'application, pas un sujet officiel. Format : voir ../../exam-catalog.js.
export default {
  id: 4,
  title: { fr: 'Voyages et transports', ta: 'பயணங்களும் போக்குவரத்தும்' },
  intro: 'இந்த நான்காவது மாதிரித் தேர்வு பயணம், தொடர்வண்டி, விடுமுறை, வானிலை ஆகிய தலைப்புகளைச் சுற்றி அமைந்துள்ளது. கேட்டல், படித்தல், எழுதுதல், பேசுதல் ஆகிய நான்கு பகுதிகளையும் நேரம் வைத்துச் செய்யுங்கள்.',
  co: {
    exercises: [
      {
        title: { fr: 'Annonce à la gare', ta: 'தொடர்வண்டி நிலையத்தில் அறிவிப்பு' },
        situation: 'நீங்கள் தொடர்வண்டி நிலையத்தில் இருக்கிறீர்கள். இந்த அறிவிப்பைக் கேளுங்கள்.',
        sound: 'magasin',
        voices: { '': 'f2' },
        lines: [
          { who: '', fr: 'Votre attention, s’il vous plaît. Le train numéro 6512 à destination de Lyon partira avec vingt minutes de retard.', ta: 'கவனியுங்கள். லியோன் செல்லும் 6512 எண் தொடர்வண்டி இருபது நிமிடம் தாமதமாகப் புறப்படும்.' },
          { who: '', fr: 'Il partira de la voie numéro sept, et non de la voie deux.', ta: 'அது இரண்டாம் தடத்திலிருந்து அல்ல, ஏழாம் தடத்திலிருந்து புறப்படும்.' },
          { who: '', fr: 'La voiture-bar se trouve au milieu du train. Nous vous prions de nous excuser.', ta: 'சிற்றுண்டிப் பெட்டி தொடர்வண்டியின் நடுவில் உள்ளது. சிரமத்துக்கு மன்னிக்கவும்.' }
        ],
        questions: [
          { fr: 'Où va le train ?', ta: 'தொடர்வண்டி எங்கே போகிறது?', options: ['À Lyon', 'À Lille', 'À Lens'], answer: 0, explanation: '"à destination de Lyon" = லியோனுக்கு.' },
          { fr: 'Quel est le problème ?', ta: 'என்ன பிரச்சினை?', options: ['Le train est annulé', 'Le train a vingt minutes de retard', 'Le train est complet'], answer: 1, explanation: '"vingt minutes de retard" = இருபது நிமிடத் தாமதம்.' },
          { fr: 'De quelle voie part le train ?', ta: 'எந்தத் தடத்திலிருந்து புறப்படும்?', options: ['Voie 2', 'Voie 6', 'Voie 7'], answer: 2, explanation: '"de la voie numéro sept, et non de la voie deux" = ஏழாம் தடம்.' }
        ]
      },
      {
        title: { fr: 'Un message de vacances', ta: 'விடுமுறையிலிருந்து ஒரு செய்தி' },
        situation: 'உங்கள் தோழி அமேலி தன் விடுமுறையிலிருந்து குரல் செய்தி அனுப்பியுள்ளார்.',
        sound: 'telephone',
        voices: { Amélie: 'f' },
        lines: [
          { who: 'Amélie', fr: 'Coucou, c’est Amélie ! Je suis en Bretagne avec ma sœur depuis lundi. Il fait un peu froid, mais il ne pleut pas.', ta: 'வணக்கம், நான் அமேலி! திங்கள் முதல் என் சகோதரியுடன் பிரெத்தானில் இருக்கிறேன். கொஞ்சம் குளிர், ஆனால் மழை இல்லை.' },
          { who: 'Amélie', fr: 'Hier, on a fait du vélo au bord de la mer et on a mangé des crêpes. C’était délicieux !', ta: 'நேற்று கடற்கரையோரம் மிதிவண்டி ஓட்டினோம், கிரேப் சாப்பிட்டோம். மிகவும் சுவையாக இருந்தது!' },
          { who: 'Amélie', fr: 'Je rentre samedi. Tu peux arroser mes plantes encore deux jours ? Merci, bisous !', ta: 'சனிக்கிழமை திரும்புகிறேன். இன்னும் இரண்டு நாள் என் செடிகளுக்குத் தண்ணீர் ஊற்ற முடியுமா? நன்றி!' }
        ],
        questions: [
          { fr: 'Avec qui Amélie est-elle en vacances ?', ta: 'அமேலி யாருடன் விடுமுறையில் இருக்கிறார்?', options: ['Avec sa sœur', 'Avec son mari', 'Avec ses parents'], answer: 0, explanation: '"avec ma sœur" = சகோதரியுடன்.' },
          { fr: 'Quel temps fait-il ?', ta: 'வானிலை எப்படி?', options: ['Il fait chaud', 'Il pleut beaucoup', 'Il fait un peu froid'], answer: 2, explanation: '"Il fait un peu froid, mais il ne pleut pas" = கொஞ்சம் குளிர், மழை இல்லை.' },
          { fr: 'Qu’a fait Amélie hier ?', ta: 'நேற்று அமேலி என்ன செய்தார்?', options: ['Du bateau', 'Du vélo au bord de la mer', 'Une randonnée en montagne'], answer: 1, explanation: '"on a fait du vélo au bord de la mer" = கடற்கரையோரம் மிதிவண்டி.' },
          { fr: 'Que demande-t-elle ?', ta: 'அவர் என்ன கேட்கிறார்?', options: ['D’arroser ses plantes', 'De nourrir son chat', 'De venir la chercher'], answer: 0, explanation: '"arroser mes plantes" = செடிகளுக்குத் தண்ணீர் ஊற்றுவது.' }
        ]
      },
      {
        title: { fr: 'À l’agence de voyages', ta: 'பயண முகவர் அலுவலகத்தில்' },
        situation: 'ஒரு வாடிக்கையாளர் பயண முகவரிடம் பேசுகிறார்.',
        sound: 'rue',
        voices: { 'L’employée': 'f', 'Le client': 'm' },
        lines: [
          { who: 'Le client', fr: 'Bonjour, je voudrais un billet d’avion pour Colombo en août.', ta: 'வணக்கம், ஆகஸ்டில் கொழும்புக்கு ஒரு விமானச் சீட்டு வேண்டும்.' },
          { who: 'L’employée', fr: 'Pour combien de personnes ?', ta: 'எத்தனை பேருக்கு?' },
          { who: 'Le client', fr: 'Pour quatre : ma femme, mes deux enfants et moi.', ta: 'நான்கு பேருக்கு: என் மனைவி, இரண்டு பிள்ளைகள், நான்.' },
          { who: 'L’employée', fr: 'J’ai un vol direct à neuf cents euros par personne, ou un vol avec une escale à Dubaï à sept cents euros.', ta: 'நேரடி விமானம் ஒருவருக்கு தொள்ளாயிரம் யூரோ, அல்லது துபாயில் இடைநிறுத்தத்துடன் எழுநூறு யூரோ.' },
          { who: 'Le client', fr: 'Je prends le vol avec escale, c’est moins cher pour la famille.', ta: 'இடைநிறுத்தம் உள்ள விமானத்தை எடுக்கிறேன், குடும்பத்துக்கு மலிவு.' }
        ],
        questions: [
          { fr: 'Où le client veut-il aller ?', ta: 'வாடிக்கையாளர் எங்கே போக விரும்புகிறார்?', options: ['À Dubaï', 'À Colombo', 'À Chennai'], answer: 1, explanation: '"un billet d’avion pour Colombo" = கொழும்புக்கு.' },
          { fr: 'Combien de personnes voyagent ?', ta: 'எத்தனை பேர் பயணம் செய்கிறார்கள்?', options: ['Deux', 'Trois', 'Quatre'], answer: 2, explanation: '"Pour quatre" = நான்கு பேர்.' },
          { fr: 'Quel vol choisit-il ?', ta: 'அவர் எந்த விமானத்தைத் தேர்ந்தெடுக்கிறார்?', options: ['Le vol direct', 'Le vol avec escale', 'Aucun vol'], answer: 1, explanation: '"Je prends le vol avec escale" = இடைநிறுத்தம் உள்ள விமானம், ஏனெனில் மலிவு.' }
        ]
      },
      {
        title: { fr: 'À la radio : la météo', ta: 'வானொலியில்: வானிலை அறிக்கை' },
        situation: 'வார இறுதிக்கான வானிலை அறிக்கையை வானொலியில் கேட்கிறீர்கள்.',
        sound: 'radio',
        voices: { 'Le présentateur': 'm' },
        lines: [
          { who: 'Le présentateur', fr: 'Voici la météo du week-end. Samedi, du soleil dans le sud, avec des températures jusqu’à vingt-cinq degrés.', ta: 'இதோ வார இறுதி வானிலை. சனிக்கிழமை, தெற்கில் வெயில், இருபத்தைந்து பாகை வரை வெப்பநிலை.' },
          { who: 'Le présentateur', fr: 'Dans le nord, des nuages et de la pluie toute la journée.', ta: 'வடக்கில், நாள் முழுவதும் மேகமும் மழையும்.' },
          { who: 'Le présentateur', fr: 'Dimanche, attention au vent fort sur la côte atlantique. Prenez un parapluie si vous sortez !', ta: 'ஞாயிறன்று, அட்லாண்டிக் கடற்கரையில் பலத்த காற்றுக்குக் கவனம். வெளியே போனால் குடை எடுத்துச் செல்லுங்கள்!' }
        ],
        questions: [
          { fr: 'Quel temps fait-il samedi dans le sud ?', ta: 'சனிக்கிழமை தெற்கில் வானிலை எப்படி?', options: ['Du soleil', 'De la neige', 'Du vent'], answer: 0, explanation: '"du soleil dans le sud" = தெற்கில் வெயில்.' },
          { fr: 'Où va-t-il pleuvoir samedi ?', ta: 'சனிக்கிழமை எங்கே மழை பெய்யும்?', options: ['Dans le sud', 'Dans le nord', 'Partout'], answer: 1, explanation: '"Dans le nord, des nuages et de la pluie" = வடக்கில் மழை.' },
          { fr: 'Quel est le danger dimanche ?', ta: 'ஞாயிறன்று என்ன அபாயம்?', options: ['La chaleur', 'Le brouillard', 'Le vent fort sur la côte'], answer: 2, explanation: '"attention au vent fort sur la côte atlantique" = கடற்கரையில் பலத்த காற்று.' }
        ]
      }
    ]
  },
  ce: {
    exercises: [
      {
        title: { fr: 'Un billet de train', ta: 'ஒரு தொடர்வண்டிச் சீட்டு' },
        situation: 'நீங்கள் இணையத்தில் வாங்கிய தொடர்வண்டிச் சீட்டு இது. விவரங்களைப் படியுங்கள்.',
        document: {
          kind: 'Billet',
          title: 'Billet électronique — aller simple',
          paragraphs: [
            'Départ : Paris Gare de Lyon, vendredi 12 juillet, 8 h 14. Arrivée : Marseille Saint-Charles, 11 h 32.',
            'Voiture 14, place 52, côté fenêtre. Seconde classe.',
            'Prix : 49 €. Ce billet n’est pas remboursable, mais vous pouvez l’échanger jusqu’à la veille du départ.',
            'Présentez ce billet sur votre téléphone ou imprimé au contrôleur.'
          ]
        },
        questions: [
          { fr: 'Quelle est la ville d’arrivée ?', ta: 'சென்றடையும் நகரம் எது?', options: ['Paris', 'Lyon', 'Marseille'], answer: 2, explanation: '"Arrivée : Marseille Saint-Charles" = மார்செய்.' },
          { fr: 'Combien de temps dure le voyage ?', ta: 'பயணம் எவ்வளவு நேரம்?', options: ['Environ deux heures', 'Environ trois heures et demie', 'Environ cinq heures'], answer: 1, explanation: '8 h 14 முதல் 11 h 32 வரை = சுமார் மூன்றரை மணி நேரம்.' },
          { fr: 'Peut-on se faire rembourser ce billet ?', ta: 'இந்தச் சீட்டுக்குப் பணம் திரும்பப் பெறலாமா?', options: ['Oui, toujours', 'Non, mais on peut l’échanger', 'Oui, la veille seulement'], answer: 1, explanation: '"n’est pas remboursable, mais vous pouvez l’échanger" = பணம் திரும்பக் கிடைக்காது, ஆனால் மாற்றலாம்.' },
          { fr: 'Où est la place ?', ta: 'இருக்கை எங்கே?', options: ['Côté fenêtre', 'Côté couloir', 'En première classe'], answer: 0, explanation: '"côté fenêtre" = சன்னல் பக்கம்.' }
        ]
      },
      {
        title: { fr: 'Un camping au bord du lac', ta: 'ஏரிக்கரையில் ஒரு கூடார முகாம்' },
        situation: 'விடுமுறைக்கு ஒரு கூடார முகாமின் இந்த விளம்பரத்தைப் படிக்கிறீர்கள்.',
        document: {
          kind: 'Publicité',
          title: 'Camping Les Pins — au bord du lac d’Annecy',
          paragraphs: [
            'Ouvert d’avril à septembre. Emplacements pour tentes et petits chalets en bois pour quatre personnes.',
            'Sur place : piscine chauffée, épicerie, location de vélos et de bateaux.',
            'Les animaux sont acceptés (5 € par nuit). Réservation obligatoire en juillet et en août.'
          ]
        },
        questions: [
          { fr: 'Quand le camping est-il ouvert ?', ta: 'முகாம் எப்போது திறந்திருக்கும்?', options: ['Toute l’année', 'D’avril à septembre', 'Seulement en été'], answer: 1, explanation: '"Ouvert d’avril à septembre" = ஏப்ரல் முதல் செப்டம்பர் வரை.' },
          { fr: 'Qu’est-ce qu’on peut louer ?', ta: 'எதை வாடகைக்கு எடுக்கலாம்?', options: ['Des voitures', 'Des vélos et des bateaux', 'Des tentes'], answer: 1, explanation: '"location de vélos et de bateaux" = மிதிவண்டிகள், படகுகள்.' },
          { fr: 'Peut-on venir avec son chien ?', ta: 'நாயுடன் வரலாமா?', options: ['Non, c’est interdit', 'Oui, c’est gratuit', 'Oui, pour 5 € par nuit'], answer: 2, explanation: '"Les animaux sont acceptés (5 € par nuit)" = ஒரு இரவுக்கு 5 €.' }
        ]
      },
      {
        title: { fr: 'Une carte postale', ta: 'ஓர் அஞ்சல் அட்டை' },
        situation: 'உங்கள் நண்பர் தினேஷ் விடுமுறையிலிருந்து இந்த அஞ்சல் அட்டையை அனுப்பியுள்ளார்.',
        document: {
          kind: 'Carte postale',
          title: 'Bons baisers de Nice !',
          paragraphs: [
            'Cher Arjun,',
            'Je suis à Nice depuis une semaine avec ma famille. Notre hôtel est petit mais très propre, et il est à cinq minutes de la plage.',
            'Le matin, on se baigne. L’après-midi, il fait trop chaud, alors on visite les musées. Hier, on a pris le bus pour aller à Monaco : c’était magnifique !',
            'On rentre dimanche. À bientôt ! Dinesh'
          ]
        },
        questions: [
          { fr: 'Depuis combien de temps Dinesh est-il à Nice ?', ta: 'தினேஷ் எவ்வளவு காலமாக நீஸில் இருக்கிறார்?', options: ['Deux jours', 'Une semaine', 'Un mois'], answer: 1, explanation: '"depuis une semaine" = ஒரு வாரமாக.' },
          { fr: 'Que fait la famille l’après-midi ?', ta: 'மதியத்துக்குப் பிறகு குடும்பம் என்ன செய்கிறது?', options: ['Elle se baigne', 'Elle visite les musées', 'Elle dort'], answer: 1, explanation: 'மிகவும் வெப்பம் என்பதால் "on visite les musées" = அருங்காட்சியகங்கள்.' },
          { fr: 'Comment sont-ils allés à Monaco ?', ta: 'அவர்கள் மொனாக்கோவுக்கு எப்படிப் போனார்கள்?', options: ['En train', 'En voiture', 'En bus'], answer: 2, explanation: '"on a pris le bus" = பேருந்தில்.' }
        ]
      }
    ]
  },
  pe: {
    tasks: [
      {
        title: { fr: 'Raconter un voyage', ta: 'ஒரு பயணத்தைக் கூறுதல்' },
        task: {
          ta: 'நீங்கள் சமீபத்தில் ஒரு பயணம் சென்று வந்தீர்கள். உங்கள் நண்பருக்கு ஒரு மின்னஞ்சல் எழுதுங்கள்: எங்கே போனீர்கள், யாருடன், எப்படி, என்ன செய்தீர்கள், வானிலை எப்படி இருந்தது, உங்களுக்குப் பிடித்ததா. குறைந்தது 60 சொற்கள்.',
          fr: 'Racontez un voyage récent à un ami. 60 mots minimum.'
        },
        minWords: 60,
        model: {
          paragraphs: [
            'Salut Julie,',
            'Le week-end dernier, je suis allée à Strasbourg avec mon mari. Nous avons pris le train vendredi soir. Il faisait froid, mais il y avait le marché de Noël : c’était magnifique ! Samedi, nous avons visité la cathédrale et nous avons fait une promenade en bateau. Le soir, nous avons mangé dans un petit restaurant. J’ai adoré cette ville et je voudrais y retourner en été.',
            'Bises, Sangeetha'
          ],
          ta: 'மாதிரியில்: passé composé உடன் être (je suis allée) மற்றும் avoir (nous avons pris), விவரணைக்கு imparfait (il faisait froid, il y avait), உணர்வு (j’ai adoré), எதிர்கால விருப்பம் (je voudrais y retourner).'
        }
      },
      {
        title: { fr: 'Inviter un ami', ta: 'ஒரு நண்பரை அழைத்தல்' },
        task: {
          ta: 'நீங்கள் அடுத்த மாதம் கடற்கரைக்கு மூன்று நாள் பயணம் திட்டமிடுகிறீர்கள். ஒரு நண்பரை உங்களுடன் வர அழையுங்கள்: எங்கே, எப்போது, எப்படிப் போவீர்கள், என்ன செய்வீர்கள், அவர் என்ன கொண்டு வர வேண்டும். குறைந்தது 60 சொற்கள்.',
          fr: 'Invitez un ami à partir trois jours à la mer avec vous. 60 mots minimum.'
        },
        minWords: 60,
        model: {
          paragraphs: [
            'Salut Kevin,',
            'Le mois prochain, du 14 au 16 juin, je pars trois jours à La Rochelle avec mon frère. Tu veux venir avec nous ? Nous allons partir en voiture, alors le voyage ne coûte pas cher. Nous allons dormir dans un petit hôtel près du port. On va nager, faire du vélo et manger du poisson ! Apporte ton maillot de bain et une veste, parce que le soir il fait frais. Réponds-moi vite !',
            'Amitiés, Siva'
          ],
          ta: 'மாதிரியில்: அழைப்பு (Tu veux venir avec nous ?), திட்டங்களுக்கு futur proche (nous allons partir, on va nager), கட்டளை வடிவம் (Apporte, Réponds-moi), காரணம் (parce que, alors).'
        }
      }
    ],
    grid: [
      { ta: 'இரண்டு உரைகளிலும் பணி கேட்ட எல்லாவற்றையும் செய்தேன், ஒவ்வொன்றும் குறைந்தது 60 சொற்கள்.', points: 6 },
      { ta: 'முதல் உரையில் பயணத்தை ஒழுங்காகக் கூறி, என் கருத்தையும் சொன்னேன்.', points: 4 },
      { ta: 'இரண்டாவது உரையில் அழைப்பையும் திட்டத்தையும் தெளிவாக விளக்கினேன்.', points: 3 },
      { ta: 'பயணம், போக்குவரத்து, வானிலை தொடர்பான சொற்களைப் பயன்படுத்தினேன்.', points: 4 },
      { ta: 'இறந்தகாலமும் எதிர்காலமும் சரியாக அமைந்துள்ளன.', points: 5 },
      { ta: 'இணைப்புச் சொற்களால் வாக்கியங்களை இணைத்தேன்.', points: 3 }
    ]
  },
  po: {
    parts: [
      {
        title: { fr: 'Entretien dirigé', ta: 'வழிநடத்தப்பட்ட நேர்காணல்' },
        task: {
          ta: 'தேர்வாளர் உங்கள் பயணங்கள் பற்றிக் கேள்விகள் கேட்கிறார்: எங்கே பிறந்தீர்கள், எந்த நாடுகளுக்குப் போயிருக்கிறீர்கள், எப்படிப் பயணம் செய்ய விரும்புவீர்கள். சுமார் இரண்டு நிமிடம், தயாரிப்பு இல்லாமல் பேசுங்கள்.',
          fr: 'Parlez de vos voyages et de vos moyens de transport préférés.'
        },
        model: [
          { fr: 'Je suis né à Chennai, en Inde, et j’habite en France depuis cinq ans.', ta: 'நான் இந்தியாவின் சென்னையில் பிறந்தேன், ஐந்து ஆண்டுகளாகப் பிரான்சில் வசிக்கிறேன்.' },
          { fr: 'J’ai visité l’Italie et l’Espagne avec mes amis.', ta: 'நண்பர்களுடன் இத்தாலியையும் ஸ்பெயினையும் பார்த்திருக்கிறேன்.' },
          { fr: 'Je préfère voyager en train, parce que c’est confortable.', ta: 'தொடர்வண்டியில் பயணிப்பது எனக்குப் பிடிக்கும், ஏனெனில் அது வசதியானது.' },
          { fr: 'L’année prochaine, je voudrais aller au Canada.', ta: 'அடுத்த ஆண்டு கனடாவுக்குப் போக விரும்புகிறேன்.' }
        ]
      },
      {
        title: { fr: 'Monologue suivi', ta: 'தொடர்ச்சியான தனிப் பேச்சு' },
        task: {
          ta: 'இரண்டு நிமிடம் தொடர்ந்து பேசுங்கள், பத்து நிமிடம் தயார் செய்யலாம். தலைப்பு: உங்கள் நினைவில் நிற்கும் ஒரு விடுமுறை. எங்கே, யாருடன், என்ன செய்தீர்கள், ஏன் அது சிறப்பாக இருந்தது.',
          fr: 'Racontez des vacances dont vous vous souvenez bien.'
        },
        model: [
          { fr: 'Mes meilleures vacances, c’était à Trincomalee, il y a dix ans.', ta: 'என் சிறந்த விடுமுறை பத்து ஆண்டுகளுக்கு முன் திருகோணமலையில்.' },
          { fr: 'J’étais avec toute ma famille, mes cousins aussi.', ta: 'என் குடும்பம் முழுவதும், என் உறவினர்களும் இருந்தார்கள்.' },
          { fr: 'Tous les jours, on se baignait et on mangeait du poisson grillé sur la plage.', ta: 'தினமும் கடலில் குளித்தோம், கடற்கரையில் சுட்ட மீன் சாப்பிட்டோம்.' },
          { fr: 'C’était spécial parce que c’était la dernière fois que nous étions tous ensemble.', ta: 'அது சிறப்பானது, ஏனெனில் நாங்கள் அனைவரும் ஒன்றாக இருந்த கடைசி முறை அது.' }
        ]
      },
      {
        title: { fr: 'Exercice en interaction', ta: 'உரையாடல் பயிற்சி' },
        task: {
          ta: 'நீங்கள் தொடர்வண்டி நிலையச் சாளரத்தில் இருக்கிறீர்கள்; தேர்வாளர் ஊழியர். போர்தோவுக்கு ஒரு சீட்டு வாங்க வேண்டும்: நேரங்கள், விலை, இருக்கை பற்றிக் கேட்டு, ஒரு தொடர்வண்டியைத் தேர்ந்தெடுங்கள்.',
          fr: 'Au guichet de la gare, vous achetez un billet pour Bordeaux.'
        },
        cues: ['Départs : 7 h 50 · 13 h 10 · 18 h 30', 'Aller simple : 65 € · Aller-retour : 110 €', 'Réduction jeune : moins 30 %'],
        dialogue: [
          { who: 'examiner', fr: 'Bonjour, je vous écoute.', ta: 'வணக்கம், சொல்லுங்கள்.' },
          { who: 'learner', ta: 'போர்தோவுக்கு ஒரு சீட்டு வேண்டும் என்று சொல்லுங்கள்.', example: { fr: 'Bonjour, je voudrais un billet pour Bordeaux, samedi.', ta: 'வணக்கம், சனிக்கிழமை போர்தோவுக்கு ஒரு சீட்டு வேண்டும்.' } },
          { who: 'examiner', fr: 'Il y a des trains à sept heures cinquante, treize heures dix et dix-huit heures trente.', ta: 'காலை ஏழு ஐம்பது, மதியம் ஒன்று பத்து, மாலை ஆறரை மணிக்குத் தொடர்வண்டிகள் உள்ளன.' },
          { who: 'learner', ta: 'ஒரு நேரத்தைத் தேர்ந்தெடுங்கள்.', example: { fr: 'Le train de treize heures dix, s’il vous plaît.', ta: 'மதியம் ஒன்று பத்து தொடர்வண்டி, தயவுசெய்து.' } },
          { who: 'examiner', fr: 'Un aller simple ou un aller-retour ?', ta: 'ஒருவழிச் சீட்டா, இருவழிச் சீட்டா?' },
          { who: 'learner', ta: 'இரண்டின் விலையையும் கேளுங்கள்.', example: { fr: 'Combien coûte un aller-retour ?', ta: 'இருவழிச் சீட்டு எவ்வளவு?' } },
          { who: 'examiner', fr: 'Cent dix euros. L’aller simple coûte soixante-cinq euros.', ta: 'நூற்றுப் பத்து யூரோ. ஒருவழிச் சீட்டு அறுபத்தைந்து யூரோ.' },
          { who: 'learner', ta: 'தள்ளுபடி உண்டா என்று கேளுங்கள்.', example: { fr: 'Est-ce qu’il y a une réduction pour les jeunes ? J’ai vingt-deux ans.', ta: 'இளைஞர்களுக்குத் தள்ளுபடி உண்டா? எனக்கு இருபத்திரண்டு வயது.' } },
          { who: 'examiner', fr: 'Oui, moins trente pour cent avec la carte jeune.', ta: 'ஆம், இளைஞர் அட்டையுடன் முப்பது சதவீதம் குறைவு.' },
          { who: 'learner', ta: 'முடிவு செய்து, இருக்கையைப் பற்றிக் கேளுங்கள்.', example: { fr: 'Alors je prends un aller-retour. Je voudrais une place côté fenêtre.', ta: 'அப்படியானால் இருவழிச் சீட்டு எடுக்கிறேன். சன்னல் பக்க இருக்கை வேண்டும்.' } }
        ],
        model: [
          { fr: 'Je voudrais un billet pour Bordeaux, samedi après-midi.', ta: 'சனிக்கிழமை மதியம் போர்தோவுக்கு ஒரு சீட்டு வேண்டும்.' },
          { fr: 'Combien coûte un aller-retour ?', ta: 'இருவழிச் சீட்டு எவ்வளவு?' },
          { fr: 'Est-ce qu’il y a une réduction pour les jeunes ?', ta: 'இளைஞர்களுக்குத் தள்ளுபடி உண்டா?' },
          { fr: 'Je prends le train de treize heures dix, côté fenêtre.', ta: 'மதியம் ஒன்று பத்து தொடர்வண்டியை, சன்னல் பக்கம் எடுக்கிறேன்.' }
        ]
      }
    ],
    grid: [
      { ta: 'நேர்காணலில் என் பயணங்களைப் பற்றித் தெளிவாகப் பேசினேன்.', points: 4 },
      { ta: 'தனிப் பேச்சில் ஒரு நினைவை விவரங்களுடனும் உணர்வுகளுடனும் கூறினேன்.', points: 6 },
      { ta: 'உரையாடல் பயிற்சியில் தேவையான தகவல்களைக் கேட்டு, சீட்டை வாங்கினேன்.', points: 6 },
      { ta: 'மரியாதையான தொடர்களைப் பயன்படுத்தினேன்.', points: 3 },
      { ta: 'பயணம், நேரம், விலை தொடர்பான சொற்களைப் பயன்படுத்தினேன்.', points: 3 },
      { ta: 'இலக்கணமும் உச்சரிப்பும் கேட்பவர் புரிந்துகொள்ளும் அளவுக்குத் தெளிவாக இருந்தன.', points: 3 }
    ]
  }
};

// Examen blanc B1 « type DELF ». BROUILLON : à faire relire par un enseignant de FLE tamoulophone.
// Sujet ORIGINAL rédigé pour l'application, pas un sujet officiel. Format : voir ../exam-catalog.js.
import exam2 from './b1/2.js';
import exam3 from './b1/3.js';
import exam4 from './b1/4.js';
import exam5 from './b1/5.js';

export default [
  {
    id: 1,
    title: { fr: 'Vivre ensemble', ta: 'ஒன்றாக வாழ்தல்' },
    intro: 'இந்த மாதிரித் தேர்வு DELF B1 இன் நான்கு பகுதிகளையும் பின்பற்றுகிறது: வானொலி நிகழ்ச்சிகளையும் உரையாடல்களையும் கேட்டல், கட்டுரைகளையும் நடைமுறை ஆவணங்களையும் படித்தல், உங்கள் கருத்தை வாதங்களுடன் எழுதுதல், பேசிக் கலந்துரையாடி, ஒரு நிலைப்பாட்டை முன்வைத்தல்.',
    co: {
      exercises: [
        {
          title: { fr: 'Un message d’une agence d’emploi', ta: 'வேலைவாய்ப்பு நிறுவனத்தின் செய்தி' },
          sound: 'telephone',
          voices: { 'La conseillère': 'f' },
          situation: 'நீங்கள் ஒரு வேலைக்கு விண்ணப்பித்தீர்கள். வேலைவாய்ப்பு நிறுவனத்தின் ஆலோசகர் உங்கள் தொலைபேசியில் ஒரு செய்தி விட்டிருக்கிறார்.',
          lines: [
            { who: 'La conseillère', fr: 'Bonjour, ici Claire Morel, de l’agence Intérim Plus. J’ai bien reçu votre candidature pour le poste de préparateur de commandes.', ta: 'வணக்கம், இன்டெரிம் பிளஸ் நிறுவனத்திலிருந்து கிளேர் மொரெல் பேசுகிறேன். பொருள் தயாரிப்பாளர் பணிக்கான உங்கள் விண்ணப்பம் கிடைத்தது.' },
            { who: 'La conseillère', fr: 'L’entreprise souhaite vous rencontrer, mais le poste est finalement en horaires de nuit, de vingt et une heures à cinq heures du matin.', ta: 'நிறுவனம் உங்களைச் சந்திக்க விரும்புகிறது, ஆனால் இறுதியில் இந்தப் பணி இரவு நேரத்தில், இரவு ஒன்பது முதல் காலை ஐந்து மணி வரை.' },
            { who: 'La conseillère', fr: 'Si cela vous convient toujours, rappelez-moi avant vendredi midi. Pensez aussi à m’envoyer une copie de votre attestation de formation.', ta: 'இது இன்னும் உங்களுக்கு ஏற்றதாக இருந்தால், வெள்ளிக்கிழமை மதியத்துக்கு முன் என்னை அழையுங்கள். உங்கள் பயிற்சிச் சான்றிதழின் நகலையும் அனுப்ப நினைவில் கொள்ளுங்கள்.' }
          ],
          questions: [
            { fr: 'Qu’est-ce qui a changé dans l’offre d’emploi ?', ta: 'வேலை வாய்ப்பில் என்ன மாறியுள்ளது?', options: ['Le salaire', 'Les horaires', 'Le lieu de travail'], answer: 1, explanation: '"le poste est finalement en horaires de nuit" = இரவு நேர வேலை: நேரம் மாறியுள்ளது.' },
            { fr: 'Avant quand faut-il rappeler la conseillère ?', ta: 'ஆலோசகரை எப்போதுக்கு முன் அழைக்க வேண்டும்?', options: ['Avant vendredi midi', 'Avant jeudi soir', 'Avant lundi matin'], answer: 0, explanation: '"rappelez-moi avant vendredi midi" = வெள்ளி மதியத்துக்கு முன்.' },
            { fr: 'Quel document la conseillère demande-t-elle ?', ta: 'ஆலோசகர் எந்த ஆவணத்தைக் கேட்கிறார்?', options: ['Un CV mis à jour', 'Une attestation de formation', 'Une lettre de recommandation'], answer: 1, explanation: '"une copie de votre attestation de formation" = பயிற்சிச் சான்றிதழின் நகல்.' }
          ]
        },
        {
          title: { fr: 'Entre colocataires', ta: 'ஒரே வீட்டில் வசிப்பவர்களுக்கிடையே' },
          sound: 'salle',
          voices: { Inès: 'f', Samir: 'm' },
          situation: 'ஒரு குடியிருப்பில் சேர்ந்து வசிக்கும் இனெஸும் சமீரும் வீட்டு வேலைகளைப் பற்றிப் பேசுகிறார்கள்.',
          lines: [
            { who: 'Inès', fr: 'Samir, il faut qu’on parle. Je fais la vaisselle presque tous les soirs, et ça commence à m’énerver.', ta: 'சமீர், நாம் பேச வேண்டும். கிட்டத்தட்ட ஒவ்வொரு மாலையும் நான்தான் பாத்திரம் கழுவுகிறேன், அது எனக்கு எரிச்சலூட்டத் தொடங்குகிறது.' },
            { who: 'Samir', fr: 'Tu as raison, je suis désolé. Avec mes cours du soir, je rentre tard et je n’y pense pas.', ta: 'நீ சொல்வது சரி, மன்னித்துவிடு. மாலை வகுப்புகளால் தாமதமாக வருகிறேன், அதை நினைப்பதில்லை.' },
            { who: 'Inès', fr: 'Je comprends, mais on pourrait faire un planning. Par exemple, toi, tu t’occupes des courses et des poubelles, et moi de la cuisine.', ta: 'புரிகிறது, ஆனால் ஒரு கால அட்டவணை போடலாம். உதாரணமாக, நீ பொருட்கள் வாங்குவதையும் குப்பையையும் கவனி, நான் சமையலைக் கவனிக்கிறேன்.' },
            { who: 'Samir', fr: 'D’accord. Et le ménage, on le fait ensemble le dimanche matin ?', ta: 'சரி. வீட்டைச் சுத்தம் செய்வதை ஞாயிறு காலை சேர்ந்து செய்யலாமா?' },
            { who: 'Inès', fr: 'Parfait ! Je l’écris et je l’affiche sur le frigo.', ta: 'அருமை! அதை எழுதி குளிர்சாதனப் பெட்டியில் ஒட்டுகிறேன்.' }
          ],
          questions: [
            { fr: 'Pourquoi Inès est-elle mécontente ?', ta: 'இனெஸ் ஏன் அதிருப்தியாக இருக்கிறாள்?', options: ['Samir fait trop de bruit', 'Elle fait presque toujours la vaisselle', 'Samir ne paie pas le loyer'], answer: 1, explanation: '"Je fais la vaisselle presque tous les soirs" = கிட்டத்தட்ட எப்போதும் அவளே பாத்திரம் கழுவுகிறாள்.' },
            { fr: 'Comment Samir explique-t-il son comportement ?', ta: 'சமீர் தன் நடத்தையை எப்படி விளக்குகிறான்?', options: ['Il rentre tard à cause de ses cours', 'Il travaille la nuit', 'Il n’aime pas cuisiner'], answer: 0, explanation: '"Avec mes cours du soir, je rentre tard" = மாலை வகுப்புகளால் தாமதமாக வருகிறான்.' },
            { fr: 'Dans le nouveau planning, de quoi Samir s’occupe-t-il ?', ta: 'புதிய அட்டவணையில் சமீர் எதைக் கவனிப்பான்?', options: ['De la cuisine', 'Des courses et des poubelles', 'De la vaisselle seulement'], answer: 1, explanation: '"toi, tu t’occupes des courses et des poubelles" = பொருட்கள் வாங்குதலும் குப்பையும்.' },
            { fr: 'Comment se termine la conversation ?', ta: 'உரையாடல் எப்படி முடிகிறது?', options: ['Par une dispute', 'Par un accord', 'Samir décide de déménager'], answer: 1, explanation: '"D’accord… Parfait !" இருவரும் ஓர் ஒப்பந்தத்துக்கு வருகிறார்கள்.' }
          ]
        },
        {
          title: { fr: 'Interview : le bénévolat', ta: 'நேர்காணல்: தன்னார்வத் தொண்டு' },
          sound: 'radio',
          voices: { 'La journaliste': 'f', Ramesh: 'm' },
          situation: 'ஒரு வானொலி நிகழ்ச்சி, ஓர் உணவு உதவிச் சங்கத்தில் தன்னார்வலராக இருக்கும் ரமேஷை நேர்காணல் செய்கிறது.',
          lines: [
            { who: 'La journaliste', fr: 'Ramesh, vous êtes bénévole aux Restos du quartier depuis trois ans. Comment avez-vous commencé ?', ta: 'ரமேஷ், மூன்று ஆண்டுகளாக நீங்கள் பகுதி உணவகங்கள் சங்கத்தில் தன்னார்வலராக இருக்கிறீர்கள். எப்படித் தொடங்கினீர்கள்?' },
            { who: 'Ramesh', fr: 'Quand je suis arrivé en France, je ne connaissais personne. Une voisine m’a proposé de venir l’aider à distribuer des repas, et je ne suis jamais reparti !', ta: 'நான் பிரான்சுக்கு வந்தபோது யாரையும் தெரியாது. ஒரு பக்கத்து வீட்டுப் பெண் உணவு விநியோகத்தில் உதவ வரும்படி அழைத்தார், அதன்பின் நான் விலகவே இல்லை!' },
            { who: 'La journaliste', fr: 'Qu’est-ce que cela vous apporte ?', ta: 'இது உங்களுக்கு என்ன தருகிறது?' },
            { who: 'Ramesh', fr: 'Beaucoup de choses. J’ai fait de gros progrès en français, je me suis fait des amis, et je me sens utile.', ta: 'பல விஷயங்கள். பிரெஞ்சில் பெரிய முன்னேற்றம் அடைந்தேன், நண்பர்களைப் பெற்றேன், பயனுள்ளவனாக உணர்கிறேன்.' },
            { who: 'Ramesh', fr: 'Le plus difficile, c’est en hiver : il y a de plus en plus de familles, et nous manquons de bénévoles le samedi.', ta: 'மிகக் கடினமானது குளிர்காலம்: குடும்பங்கள் அதிகரித்து வருகின்றன, சனிக்கிழமைகளில் தன்னார்வலர்கள் போதவில்லை.' }
          ],
          questions: [
            { fr: 'Comment Ramesh a-t-il commencé le bénévolat ?', ta: 'ரமேஷ் தன்னார்வத் தொண்டை எப்படித் தொடங்கினார்?', options: ['Grâce à une voisine', 'Grâce à une annonce à la radio', 'Grâce à son employeur'], answer: 0, explanation: '"Une voisine m’a proposé de venir l’aider" = ஒரு பக்கத்து வீட்டுப் பெண்ணின் அழைப்பு.' },
            { fr: 'Dans quelle situation était-il à son arrivée en France ?', ta: 'பிரான்சுக்கு வந்தபோது அவருடைய நிலைமை என்ன?', options: ['Il avait beaucoup d’amis', 'Il ne connaissait personne', 'Il travaillait déjà dans l’association'], answer: 1, explanation: '"je ne connaissais personne" = யாரையும் தெரியாது.' },
            { fr: 'Lequel de ces bénéfices Ramesh ne cite-t-il pas ?', ta: 'இவற்றில் எந்த நன்மையை ரமேஷ் குறிப்பிடவில்லை?', options: ['Des progrès en français', 'De nouveaux amis', 'Un salaire'], answer: 2, explanation: 'அவர் பிரெஞ்சு முன்னேற்றம், நண்பர்கள், பயனுள்ள உணர்வு ஆகியவற்றைச் சொல்கிறார்; தன்னார்வலருக்குச் சம்பளம் இல்லை.' },
            { fr: 'Quel problème l’association rencontre-t-elle ?', ta: 'சங்கம் எந்தப் பிரச்சினையைச் சந்திக்கிறது?', options: ['Elle n’a plus de nourriture', 'Elle manque de bénévoles le samedi', 'Elle doit fermer en hiver'], answer: 1, explanation: '"nous manquons de bénévoles le samedi" = சனிக்கிழமைகளில் தன்னார்வலர் பற்றாக்குறை.' }
          ]
        },
        {
          title: { fr: 'Flash info : grève dans les transports', ta: 'செய்திச் சுருக்கம்: போக்குவரத்து வேலைநிறுத்தம்' },
          sound: 'radio',
          voices: { 'Le présentateur': 'm2' },
          situation: 'காலை வானொலிச் செய்திகளில் போக்குவரத்து பற்றிய ஒரு தகவலைக் கேட்கிறீர்கள்.',
          lines: [
            { who: 'Le présentateur', fr: 'Une grève touchera le réseau de bus et de tramway demain, de six heures à vingt heures.', ta: 'நாளை காலை ஆறு மணி முதல் இரவு எட்டு மணி வரை பேருந்து, டிராம் வலையமைப்பில் வேலைநிறுத்தம் நடக்கும்.' },
            { who: 'Le présentateur', fr: 'Les salariés réclament de meilleures conditions de travail, notamment des horaires moins fatigants.', ta: 'ஊழியர்கள் சிறந்த வேலை நிலைமைகளைக் கோருகிறார்கள், குறிப்பாகக் களைப்புக் குறைந்த வேலை நேரம்.' },
            { who: 'Le présentateur', fr: 'Seul un bus sur trois circulera. En revanche, le métro fonctionnera normalement. La mairie conseille de privilégier le vélo ou le covoiturage.', ta: 'மூன்றில் ஒரு பேருந்து மட்டுமே ஓடும். மாறாக, மெட்ரோ வழக்கம்போல் இயங்கும். மிதிவண்டி அல்லது பகிர்ந்த கார் பயணத்தைத் தேர்ந்தெடுக்கும்படி நகராட்சி அறிவுறுத்துகிறது.' }
          ],
          questions: [
            { fr: 'Que demandent les grévistes ?', ta: 'வேலைநிறுத்தம் செய்பவர்கள் என்ன கோருகிறார்கள்?', options: ['Une hausse de salaire', 'De meilleures conditions de travail', 'Plus de bus'], answer: 1, explanation: '"de meilleures conditions de travail, notamment des horaires moins fatigants" = சிறந்த வேலை நிலைமைகள்.' },
            { fr: 'Quel moyen de transport ne sera pas touché ?', ta: 'எந்தப் போக்குவரத்து பாதிக்கப்படாது?', options: ['Le bus', 'Le tramway', 'Le métro'], answer: 2, explanation: '"le métro fonctionnera normalement" = மெட்ரோ வழக்கம்போல்.' },
            { fr: 'Que conseille la mairie ?', ta: 'நகராட்சி என்ன அறிவுறுத்துகிறது?', options: ['De rester chez soi', 'De prendre le vélo ou de partager une voiture', 'De prendre un taxi'], answer: 1, explanation: '"privilégier le vélo ou le covoiturage" = மிதிவண்டி அல்லது பகிர்ந்த கார்.' }
          ]
        }
      ]
    },
    ce: {
      exercises: [
        {
          title: { fr: 'Choisir une formation', ta: 'ஒரு பயிற்சியைத் தேர்ந்தெடுத்தல்' },
          situation: 'உங்கள் நண்பர் பிரியா ஒரு பயிற்சியைத் தேடுகிறாள்: அவள் வேலை செய்வதால் மாலை அல்லது வார இறுதியில் மட்டுமே நேரம் உள்ளது, அவளிடம் பணம் குறைவு, பிள்ளைகளுடன் பணிபுரிய விரும்புகிறாள். நான்கு விளம்பரங்களைப் படியுங்கள்.',
          document: {
            kind: 'Annonces',
            title: 'Formations proposées par la Maison de l’emploi',
            paragraphs: [
              'A – Animateur périscolaire : formation de 4 semaines, du lundi au vendredi, de 9 h à 17 h. Gratuite pour les demandeurs d’emploi.',
              'B – Auxiliaire de puériculture : cours du soir (18 h 30 – 21 h 30) pendant 10 mois. Prise en charge possible par l’employeur ; sinon 2 400 €.',
              'C – Brevet d’aptitude aux fonctions d’animateur (BAFA) : sessions le week-end, coût réduit à 150 € grâce à une aide de la ville.',
              'D – Comptabilité et gestion : formation en ligne, à votre rythme, 300 €.'
            ]
          },
          questions: [
            { fr: 'Quelle formation correspond le mieux à Priya ?', ta: 'பிரியாவுக்கு எந்தப் பயிற்சி மிகப் பொருத்தமானது?', options: ['A', 'C', 'D'], answer: 1, explanation: 'C: வார இறுதி, மலிவு (150 €), பிள்ளைகளுடன் பணி. A பகல் நேரத்தில்; D பிள்ளைகள் தொடர்பானது அல்ல.' },
            { fr: 'Pourquoi la formation A ne lui convient-elle pas ?', ta: 'A ஏன் அவளுக்குப் பொருந்தவில்லை?', options: ['Elle est trop chère', 'Elle a lieu en journée en semaine', 'Elle ne concerne pas les enfants'], answer: 1, explanation: 'திங்கள் முதல் வெள்ளி வரை 9 முதல் 17 மணி வரை: அவள் வேலை செய்யும் நேரம்.' },
            { fr: 'Pour la formation B, qui peut payer ?', ta: 'B பயிற்சிக்கு யார் பணம் செலுத்தலாம்?', options: ['La ville', 'L’employeur', 'La Maison de l’emploi'], answer: 1, explanation: '"Prise en charge possible par l’employeur" = முதலாளி செலுத்தலாம்; இல்லையெனில் 2 400 €.' }
          ]
        },
        {
          title: { fr: 'Quitter la ville pour la campagne', ta: 'நகரத்தை விட்டுக் கிராமத்துக்குச் செல்லுதல்' },
          situation: 'ஒரு வார இதழில் வெளியான இந்தக் கட்டுரையைப் படியுங்கள்.',
          document: {
            kind: 'Article',
            title: 'Le télétravail ramène des habitants dans les villages',
            paragraphs: [
              'Depuis quelques années, de plus en plus de familles quittent les grandes villes pour s’installer à la campagne. La raison principale est le télétravail : beaucoup de salariés peuvent désormais travailler depuis chez eux deux ou trois jours par semaine.',
              'Pour Julie et Thomas, installés dans un village de Bretagne, le changement a été positif. « Avec le prix d’un deux-pièces à Paris, nous avons acheté une maison avec un jardin. Nos enfants jouent dehors, et nous respirons enfin ! »',
              'Mais cette nouvelle vie a aussi ses inconvénients. Les commerces et les médecins sont souvent loin, et la voiture devient indispensable. Certains nouveaux habitants se sentent isolés, surtout pendant l’hiver.',
              'Les maires, eux, sont plutôt satisfaits : l’arrivée de ces familles permet de garder les écoles ouvertes. Mais ils rappellent qu’une bonne connexion internet reste la condition pour attirer de nouveaux habitants.'
            ]
          },
          questions: [
            { fr: 'Quelle est la principale raison de ces départs ?', ta: 'இந்த இடம்பெயர்வுக்கு முக்கியக் காரணம் என்ன?', options: ['Le prix de l’essence', 'Le télétravail', 'Le chômage en ville'], answer: 1, explanation: '"La raison principale est le télétravail" = வீட்டிலிருந்து வேலை.' },
            { fr: 'Qu’est-ce que Julie et Thomas ont pu faire ?', ta: 'ஜூலியும் தோமாவும் என்ன செய்ய முடிந்தது?', options: ['Acheter une maison avec jardin', 'Ouvrir un commerce', 'Arrêter de travailler'], answer: 0, explanation: 'பாரிஸின் ஒரு சிறு குடியிருப்பின் விலைக்கு, தோட்டத்துடன் ஒரு வீடு வாங்கினார்கள்.' },
            { fr: 'Quel inconvénient l’article mentionne-t-il ?', ta: 'கட்டுரை எந்தத் தீமையைக் குறிப்பிடுகிறது?', options: ['Les maisons sont trop chères', 'La voiture devient indispensable', 'Il n’y a pas d’écoles'], answer: 1, explanation: 'கடைகளும் மருத்துவர்களும் தொலைவில்: கார் இன்றியமையாததாகிறது.' },
            { fr: 'Pourquoi les maires sont-ils satisfaits ?', ta: 'ஊர்த் தலைவர்கள் ஏன் திருப்தியாக உள்ளனர்?', options: ['Les impôts augmentent', 'Les écoles restent ouvertes', 'Les touristes sont plus nombreux'], answer: 1, explanation: '"permet de garder les écoles ouvertes" = பள்ளிகள் மூடப்படாமல் இருக்கின்றன.' },
            { fr: 'Selon les maires, quelle condition est nécessaire pour attirer des habitants ?', ta: 'ஊர்த் தலைவர்களின் கருத்தில், மக்களை ஈர்க்க எந்த நிபந்தனை அவசியம்?', options: ['Une gare', 'Une bonne connexion internet', 'Un hôpital'], answer: 1, explanation: '"une bonne connexion internet reste la condition" = நல்ல இணைய இணைப்பு.' }
          ]
        },
        {
          title: { fr: 'Le règlement de la résidence', ta: 'குடியிருப்பின் விதிமுறைகள்' },
          situation: 'நீங்கள் ஒரு புதிய குடியிருப்பில் குடியேறினீர்கள். நுழைவாயிலில் இந்த அறிவிப்பு ஒட்டப்பட்டுள்ளது.',
          document: {
            kind: 'Règlement',
            title: 'Résidence Les Tilleuls – Rappel des règles',
            paragraphs: [
              'Pour le confort de tous, merci d’éviter le bruit après 22 heures, en particulier dans les escaliers.',
              'Les poubelles jaunes sont réservées aux emballages et au papier. Le verre doit être déposé dans le conteneur situé à l’angle de la rue.',
              'Il est interdit de faire des barbecues sur les balcons. Les vélos et les poussettes doivent être rangés dans le local prévu à cet effet, au sous-sol.',
              'En cas de panne, contactez le syndic par courriel ; pour une urgence (fuite d’eau, panne d’électricité), appelez le numéro affiché dans le hall.'
            ]
          },
          questions: [
            { fr: 'Où faut-il jeter les bouteilles en verre ?', ta: 'கண்ணாடிப் போத்தல்களை எங்கே போட வேண்டும்?', options: ['Dans la poubelle jaune', 'Dans le conteneur au coin de la rue', 'Au sous-sol'], answer: 1, explanation: '"Le verre … dans le conteneur situé à l’angle de la rue" = தெருமுனையில் உள்ள கொள்கலன்.' },
            { fr: 'Qu’est-ce qui est interdit ?', ta: 'எது தடைசெய்யப்பட்டுள்ளது?', options: ['Les barbecues sur les balcons', 'Les vélos dans la résidence', 'Les visites après 22 h'], answer: 0, explanation: '"Il est interdit de faire des barbecues sur les balcons" = பால்கனியில் கரி அடுப்பு சமையல் தடை.' },
            { fr: 'Il y a une fuite d’eau chez vous. Que faites-vous ?', ta: 'உங்கள் வீட்டில் நீர்க் கசிவு. நீங்கள் என்ன செய்வீர்கள்?', options: ['J’envoie un courriel au syndic', 'J’appelle le numéro affiché dans le hall', 'J’attends le lendemain'], answer: 1, explanation: 'நீர்க் கசிவு அவசரநிலை: "appelez le numéro affiché dans le hall".' }
          ]
        },
        {
          title: { fr: 'Le téléphone portable au collège', ta: 'நடுநிலைப் பள்ளியில் கைபேசி' },
          situation: 'ஒரு நாளிதழின் வாசகர் கருத்துப் பகுதியில், ஒரு பெற்றோர் எழுதிய இந்தக் கருத்தைப் படியுங்கள். ஆசிரியரின் நிலைப்பாட்டைக் கவனியுங்கள்.',
          document: {
            kind: 'Courrier des lecteurs',
            title: 'Le portable à l’école : interdire ne suffit pas',
            paragraphs: [
              'Depuis que le téléphone portable est interdit dans le collège de ma fille, l’ambiance dans la cour a changé : les élèves discutent et jouent davantage. Je suis donc plutôt favorable à cette règle.',
              'Pourtant, je ne crois pas qu’elle règle le problème. Le soir, ma fille passe toujours des heures sur les réseaux sociaux. L’interdiction à l’école ne fait que déplacer la question à la maison.',
              'À mon avis, l’école devrait surtout apprendre aux jeunes à utiliser les écrans de façon raisonnable : reconnaître une fausse information, protéger sa vie privée, savoir s’arrêter. Et nous, les parents, nous devons montrer l’exemple.',
              'Sophie R., mère d’une élève de quatrième'
            ]
          },
          questions: [
            { fr: 'Quel effet positif de l’interdiction l’auteure a-t-elle observé ?', ta: 'தடையின் எந்த நேர்மறை விளைவை ஆசிரியர் கவனித்தார்?', options: ['Les notes ont augmenté', 'Les élèves discutent et jouent plus', 'Il y a moins de devoirs'], answer: 1, explanation: '"les élèves discutent et jouent davantage" = மாணவர்கள் அதிகம் பேசி விளையாடுகிறார்கள்.' },
            { fr: 'Quelle est la position de l’auteure sur l’interdiction ?', ta: 'தடை குறித்து ஆசிரியரின் நிலைப்பாடு என்ன?', options: ['Elle est totalement contre', 'Elle est plutôt pour, mais la juge insuffisante', 'Elle n’a pas d’opinion'], answer: 1, explanation: '"plutôt favorable" ஆனால் "je ne crois pas qu’elle règle le problème" = ஆதரவு, ஆனால் போதாது.' },
            { fr: 'Que veut dire « l’interdiction ne fait que déplacer la question à la maison » ?', ta: '"l’interdiction ne fait que déplacer la question à la maison" என்றால் என்ன?', options: ['Le problème disparaît', 'Le problème continue, mais à la maison', 'Les élèves déménagent'], answer: 1, explanation: 'பிரச்சினை தீரவில்லை, வீட்டுக்கு இடம் மாறுகிறது: மாலையில் மகள் சமூக ஊடகங்களில் நேரம் செலவிடுகிறாள்.' },
            { fr: 'Selon elle, quel est le rôle des parents ?', ta: 'அவருடைய கருத்தில், பெற்றோரின் பங்கு என்ன?', options: ['Confisquer les téléphones', 'Montrer l’exemple', 'Laisser faire l’école'], answer: 1, explanation: '"nous devons montrer l’exemple" = எடுத்துக்காட்டாக இருக்க வேண்டும்.' }
          ]
        }
      ]
    },
    pe: {
      tasks: [
        {
          title: { fr: 'Essai : les transports gratuits', ta: 'கட்டுரை: இலவசப் பொதுப் போக்குவரத்து' },
          task: {
            ta: 'உங்கள் நகரின் இதழ் வாசகர்களிடம் கேட்கிறது: "நகரில் பேருந்துகளும் டிராம்களும் இலவசமாக்கப்பட வேண்டுமா?" உங்கள் கருத்தை ஒரு கட்டுரையாக எழுதுங்கள்: தலைப்பை அறிமுகப்படுத்துங்கள், உங்கள் நிலைப்பாட்டைச் சொல்லுங்கள், எடுத்துக்காட்டுகளுடன் வாதங்களைக் கொடுங்கள், ஒரு முடிவுடன் நிறைவு செய்யுங்கள். குறைந்தது 160 சொற்கள்.',
            fr: 'Le magazine de votre ville demande : « Les bus et les tramways devraient-ils être gratuits ? » Donnez votre opinion de façon argumentée et illustrée d’exemples (160 mots minimum).'
          },
          minWords: 160,
          model: {
            paragraphs: [
              'Les transports en commun gratuits : une bonne idée ?',
              'Dans plusieurs villes françaises, les bus sont déjà gratuits, et le débat arrive aujourd’hui dans notre ville. Pour ma part, je suis plutôt favorable à cette mesure.',
              'D’abord, la gratuité aiderait les familles qui ont peu d’argent. Par exemple, une mère qui accompagne ses deux enfants à l’école dépense chaque mois plus de soixante euros en tickets. Ensuite, si les transports étaient gratuits, beaucoup d’habitants laisseraient leur voiture au garage. Il y aurait moins d’embouteillages et l’air serait moins pollué.',
              'Il est vrai que cette mesure coûte cher : quelqu’un doit payer, et ce seront peut-être les contribuables. De plus, les bus risquent d’être encore plus pleins aux heures de pointe. C’est pourquoi la ville devrait commencer par une période d’essai, par exemple le week-end, avant de décider.',
              'En conclusion, la gratuité ne résoudra pas tous les problèmes, mais elle me semble être un bon moyen de rendre la ville plus juste et plus agréable.'
            ],
            ta: 'மாதிரியில்: தலைப்பு, சூழலுடன் அறிமுகம், நிலைப்பாடு, இரண்டு வாதங்கள் எடுத்துக்காட்டுடன், எதிர்வாதம் (Il est vrai que…), ஒரு முன்மொழிவு, முடிவு. நிபந்தனை வாக்கியம் கவனியுங்கள்: si + imparfait → conditionnel (si les transports étaient gratuits, … laisseraient).'
          }
        }
      ],
      grid: [
        { ta: 'பணியை மதித்தேன்: கட்டுரை வடிவம், தலைப்பு, குறைந்தது 160 சொற்கள்.', points: 3 },
        { ta: 'உண்மைகளையும் எடுத்துக்காட்டுகளையும் தெளிவாக முன்வைத்தேன்.', points: 4 },
        { ta: 'என் கருத்தை வாதங்களுடனும் ஓர் எதிர்வாதத்துடனும் வெளிப்படுத்தினேன்.', points: 4 },
        { ta: 'உரை ஒழுங்காக உள்ளது: தெளிவான பத்திகளும் பொருத்தமான இணைப்புச் சொற்களும் உள்ளன.', points: 3 },
        { ta: 'தலைப்புக்கு ஏற்ற, பல்வேறு சொற்களைப் பிழையின்றிப் பயன்படுத்தினேன்.', points: 5 },
        { ta: 'இலக்கணம் சரி: காலங்கள், நிபந்தனை வடிவம், உடன்பாடுகள், எழுத்துக்கூட்டல்.', points: 6 }
      ]
    },
    po: {
      parts: [
        {
          title: { fr: 'Entretien dirigé', ta: 'வழிநடத்தப்பட்ட நேர்காணல்' },
          task: {
            ta: 'தேர்வாளர் உங்கள் வாழ்க்கை, அனுபவங்கள், திட்டங்கள் பற்றிக் கேள்விகள் கேட்கிறார். சுமார் மூன்று நிமிடம், தயாரிப்பு இல்லாமல் பேசுங்கள்: நீங்கள் யார், ஏன் பிரெஞ்சு கற்கிறீர்கள், உங்கள் எதிர்காலத் திட்டங்கள் என்ன.',
            fr: 'Parlez de vous, de votre parcours, de vos raisons d’apprendre le français et de vos projets.'
          },
          model: [
            { fr: 'Je m’appelle Ravi, j’ai trente-cinq ans et je vis en France depuis six ans.', ta: 'என் பெயர் ரவி, எனக்கு முப்பத்தைந்து வயது, ஆறு ஆண்டுகளாகப் பிரான்சில் வசிக்கிறேன்.' },
            { fr: 'Au début, je travaillais dans un restaurant, mais maintenant je suis chauffeur-livreur.', ta: 'தொடக்கத்தில் ஓர் உணவகத்தில் வேலை செய்தேன், இப்போது விநியோக ஓட்டுநராக இருக்கிறேன்.' },
            { fr: 'J’apprends le français pour mieux comprendre mes clients et pour aider mes enfants à l’école.', ta: 'வாடிக்கையாளர்களை நன்றாகப் புரிந்துகொள்ளவும், பள்ளியில் என் பிள்ளைகளுக்கு உதவவும் பிரெஞ்சு கற்கிறேன்.' },
            { fr: 'Plus tard, j’aimerais suivre une formation pour devenir chef d’équipe.', ta: 'பின்னர், குழுத் தலைவராக ஒரு பயிற்சி எடுக்க விரும்புகிறேன்.' }
          ]
        },
        {
          title: { fr: 'Exercice en interaction', ta: 'உரையாடல் பயிற்சி' },
          task: {
            ta: 'உங்கள் மேல் வீட்டில் வசிப்பவர் ஒவ்வொரு இரவும் தாமதமாக இசையை உரக்க வைக்கிறார். தேர்வாளர் அந்த அண்டை வீட்டார். அவரைச் சந்தித்து, பிரச்சினையை மரியாதையாக விளக்கி, இருவருக்கும் ஏற்ற தீர்வைக் கண்டுபிடியுங்கள். அவர் முதலில் தயங்குவார்.',
            fr: 'Votre voisin du dessus écoute de la musique très fort tard le soir. Vous allez le voir pour trouver une solution ensemble.'
          },
          dialogue: [
            { who: 'examiner', fr: 'Oui ? Bonsoir… Qu’est-ce que je peux faire pour vous ?', ta: 'ஆம்? வணக்கம்… உங்களுக்கு என்ன வேண்டும்?' },
            { who: 'learner', ta: 'மரியாதையாக வணக்கம் சொல்லி, நீங்கள் யார் என்று அறிமுகப்படுத்துங்கள்.', example: { fr: 'Bonsoir, excusez-moi de vous déranger. Je suis votre voisin du dessous.', ta: 'வணக்கம், தொந்தரவுக்கு மன்னிக்கவும். நான் உங்கள் கீழ் வீட்டில் வசிப்பவன்.' } },
            { who: 'examiner', fr: 'Ah, enchanté. Il y a un problème ?', ta: 'ஓ, சந்தித்ததில் மகிழ்ச்சி. ஏதாவது பிரச்சினையா?' },
            { who: 'learner', ta: 'பிரச்சினையை விளக்குங்கள்: இரவில் இசை கேட்கிறது, நீங்கள் சீக்கிரம் எழ வேண்டும்.', example: { fr: 'Voilà, j’entends souvent votre musique après minuit, et je me lève à cinq heures pour travailler.', ta: 'இதுதான்: நள்ளிரவுக்குப் பிறகு உங்கள் இசை அடிக்கடி கேட்கிறது, நான் வேலைக்காக ஐந்து மணிக்கு எழுகிறேன்.' } },
            { who: 'examiner', fr: 'Ah bon ? Je ne pensais pas que ça s’entendait autant… Mais le soir, c’est le seul moment où je peux me détendre, vous comprenez ?', ta: 'அப்படியா? இவ்வளவு கேட்கும் என்று நினைக்கவில்லை… ஆனால் மாலைதான் நான் ஓய்வெடுக்கும் ஒரே நேரம், புரிகிறதா?' },
            { who: 'learner', ta: 'அவரைப் புரிந்துகொள்வதாகச் சொல்லி, ஒரு தீர்வை முன்மொழியுங்கள்.', example: { fr: 'Je comprends. Est-ce que vous pourriez baisser le son après vingt-deux heures, ou mettre un casque ?', ta: 'புரிகிறது. இரவு பத்து மணிக்குப் பிறகு ஒலியைக் குறைக்கவோ, காதணிப் பேசியைப் பயன்படுத்தவோ முடியுமா?' } },
            { who: 'examiner', fr: 'Un casque… Je n’aime pas trop ça. Et vous, vous ne faites jamais de bruit ?', ta: 'காதணிப் பேசியா… எனக்கு அது அவ்வளவாகப் பிடிக்காது. நீங்கள் எப்போதுமே சத்தம் போடுவதில்லையா?' },
            { who: 'learner', ta: 'அமைதியாகப் பதில் சொல்லி, இருவருக்கும் ஏற்ற ஒரு சமரசத்தை முன்மொழியுங்கள்.', example: { fr: 'C’est possible, et dans ce cas, dites-le-moi. Mais on pourrait trouver un compromis : moins fort après vingt-deux heures, ça vous irait ?', ta: 'இருக்கலாம், அப்படியென்றால் என்னிடம் சொல்லுங்கள். ஆனால் ஒரு சமரசம் காணலாம்: இரவு பத்து மணிக்குப் பிறகு ஒலியைக் குறைத்தால், உங்களுக்குச் சரியா?' } },
            { who: 'examiner', fr: 'Bon, d’accord. Je vais faire attention après vingt-deux heures.', ta: 'சரி, ஒப்புக்கொள்கிறேன். இரவு பத்து மணிக்குப் பிறகு கவனமாக இருக்கிறேன்.' },
            { who: 'learner', ta: 'நன்றி சொல்லி, உரையாடலை அன்பாக முடியுங்கள்.', example: { fr: 'Merci beaucoup, c’est très gentil. Si ça pose encore problème, on en reparle. Bonne soirée !', ta: 'மிக்க நன்றி, மிகவும் அன்பானது. இன்னும் பிரச்சினை இருந்தால், மீண்டும் பேசலாம். நல்ல மாலையாக அமையட்டும்!' } },
            { who: 'examiner', fr: 'Bonne soirée à vous !', ta: 'உங்களுக்கும் நல்ல மாலையாக அமையட்டும்!' }
          ],
          model: [
            { fr: 'Bonsoir, excusez-moi de vous déranger. Je suis votre voisin du dessous.', ta: 'வணக்கம், தொந்தரவுக்கு மன்னிக்கவும். நான் உங்கள் கீழ் வீட்டில் வசிப்பவன்.' },
            { fr: 'Voilà, j’entends souvent votre musique après minuit, et je me lève à cinq heures pour travailler.', ta: 'இதுதான்: நள்ளிரவுக்குப் பிறகு உங்கள் இசை அடிக்கடி கேட்கிறது, நான் வேலைக்காக ஐந்து மணிக்கு எழுகிறேன்.' },
            { fr: '— Ah bon ? Je ne pensais pas que ça s’entendait autant… Mais c’est le seul moment où je peux me détendre.', ta: '— அப்படியா? இவ்வளவு கேட்கும் என்று நினைக்கவில்லை… ஆனால் நான் ஓய்வெடுக்கும் ஒரே நேரம் அதுதான்.' },
            { fr: 'Je comprends. Est-ce que vous pourriez baisser le son après vingt-deux heures, ou mettre un casque ?', ta: 'புரிகிறது. இரவு பத்து மணிக்குப் பிறகு ஒலியைக் குறைக்கவோ, காதணிப் பேசியைப் பயன்படுத்தவோ முடியுமா?' },
            { fr: '— D’accord, je vais essayer le casque. — Merci beaucoup, c’est très gentil. Si ça pose encore problème, on en reparle.', ta: '— சரி, காதணிப் பேசியை முயற்சிக்கிறேன். — மிக்க நன்றி, மிகவும் அன்பானது. இன்னும் பிரச்சினை இருந்தால், மீண்டும் பேசலாம்.' }
          ]
        },
        {
          title: { fr: 'Expression d’un point de vue', ta: 'ஒரு நிலைப்பாட்டை வெளிப்படுத்துதல்' },
          task: {
            ta: 'கீழே உள்ள சிறு ஆவணத்தைப் படியுங்கள் (பத்து நிமிடத் தயாரிப்பு). அதன் தலைப்பை அறிமுகப்படுத்தி, உங்கள் கருத்தை வாதங்களுடனும் எடுத்துக்காட்டுகளுடனும் சுமார் மூன்று நிமிடம் முன்வையுங்கள். பிறகு தேர்வாளர் சில கேள்விகள் கேட்பார்.',
            fr: 'Lisez le document, dégagez le thème et présentez votre opinion de manière argumentée.'
          },
          cues: [
            '« De plus en plus de familles vivent sans voiture en ville. Elles utilisent les transports en commun, le vélo, ou louent une voiture pour les vacances. Pour elles, c’est plus économique et plus écologique. Mais pour d’autres, la voiture reste indispensable. »'
          ],
          model: [
            { fr: 'Ce document parle d’un changement : en ville, beaucoup de familles décident de vivre sans voiture.', ta: 'இந்த ஆவணம் ஒரு மாற்றத்தைப் பற்றியது: நகரில் பல குடும்பங்கள் கார் இல்லாமல் வாழ முடிவு செய்கின்றன.' },
            { fr: 'La question est donc : peut-on vraiment vivre sans voiture aujourd’hui ?', ta: 'எனவே கேள்வி: இன்று உண்மையிலேயே கார் இல்லாமல் வாழ முடியுமா?' },
            { fr: 'À mon avis, en ville, c’est possible et même préférable. D’abord, une voiture coûte très cher : l’assurance, l’essence, le parking.', ta: 'என் கருத்தில், நகரில் அது சாத்தியம், விரும்பத்தக்கதும் கூட. முதலாவதாக, கார் மிகச் செலவானது: காப்பீடு, எரிபொருள், நிறுத்துமிடம்.' },
            { fr: 'Ensuite, les transports en commun sont nombreux. Par exemple, moi, je vais au travail en métro en vingt minutes.', ta: 'அடுத்து, பொதுப் போக்குவரத்து நிறைய உள்ளது. உதாரணமாக, நான் இருபது நிமிடத்தில் மெட்ரோவில் வேலைக்குச் செல்கிறேன்.' },
            { fr: 'Cependant, à la campagne ou pour les personnes qui travaillent la nuit, la voiture reste souvent nécessaire.', ta: 'இருப்பினும், கிராமப்புறங்களிலோ இரவில் வேலை செய்பவர்களுக்கோ கார் இன்னும் அடிக்கடி அவசியம்.' },
            { fr: 'Pour conclure, je pense que tout dépend de l’endroit où l’on habite.', ta: 'முடிவாக, எல்லாம் ஒருவர் வசிக்கும் இடத்தைப் பொறுத்தது என்று நினைக்கிறேன்.' }
          ]
        }
      ],
      grid: [
        { ta: 'நேர்காணலில் என் அனுபவங்களையும் திட்டங்களையும் விவரங்களுடன் பேசினேன்.', points: 3 },
        { ta: 'உரையாடல் பயிற்சியில் பிரச்சினையை விளக்கி, மரியாதையாகப் பேசி ஒரு தீர்வுக்கு வந்தேன்.', points: 5 },
        { ta: 'ஆவணத்தின் தலைப்பைத் தெளிவாக அறிமுகப்படுத்தினேன்.', points: 4 },
        { ta: 'என் கருத்தை வாதங்கள், எடுத்துக்காட்டுகள், ஒரு எதிர்வாதத்துடன் ஒழுங்காக முன்வைத்தேன்.', points: 5 },
        { ta: 'தலைப்புகளுக்கு ஏற்ற பல்வேறு சொற்களைப் பயன்படுத்தினேன்.', points: 3 },
        { ta: 'இலக்கணமும் உச்சரிப்பும் போதுமான அளவு சரி, பேச்சு தடையின்றி ஓடியது.', points: 5 }
      ]
    }
  },
  exam2,
  exam3,
  exam4,
  exam5
];

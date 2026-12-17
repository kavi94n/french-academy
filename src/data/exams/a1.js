// Examens blancs A1 « type DELF » (série de 5). BROUILLON : à faire relire par un enseignant de FLE tamoulophone.
// Sujet ORIGINAL rédigé pour l'application, pas un sujet officiel. Format : voir ../exam-catalog.js.
export default [
  {
    id: 1,
    title: { fr: 'La vie de tous les jours', ta: 'அன்றாட வாழ்க்கை' },
    intro: 'இந்த மாதிரித் தேர்வு DELF A1 இன் நான்கு பகுதிகளையும் பின்பற்றுகிறது: அன்றாடச் செய்திகளைக் கேட்டல், எளிய ஆவணங்களைப் படித்தல், ஒரு படிவத்தையும் ஒரு சிறு செய்தியையும் எழுதுதல், உங்களைப் பற்றிப் பேசுதல்.',
    co: {
      exercises: [
        {
          title: { fr: 'Un message sur le répondeur', ta: 'தொலைபேசியில் விடப்பட்ட செய்தி' },
          situation: 'உங்கள் நண்பர் உங்கள் தொலைபேசியில் ஒரு செய்தி விட்டிருக்கிறார். செய்தியைக் கேட்டு, கேள்விகளுக்குப் பதில் சொல்லுங்கள்.',
          sound: 'telephone',
          voices: { Kumar: 'm' },
          lines: [
            { who: 'Kumar', fr: 'Salut, c’est Kumar ! Samedi, c’est mon anniversaire.', ta: 'வணக்கம், நான் குமார்! சனிக்கிழமை என் பிறந்தநாள்.' },
            { who: 'Kumar', fr: 'Je t’invite à dîner chez moi, à dix-neuf heures.', ta: 'இரவு உணவுக்கு உன்னை என் வீட்டுக்கு அழைக்கிறேன், மாலை ஏழு மணிக்கு.' },
            { who: 'Kumar', fr: 'J’habite 12, rue de la Gare. Tu peux apporter un dessert ? Merci et à samedi !', ta: 'நான் 12, ரெயில் நிலையத் தெருவில் வசிக்கிறேன். ஓர் இனிப்பு கொண்டு வர முடியுமா? நன்றி, சனிக்கிழமை சந்திப்போம்!' }
          ],
          questions: [
            { fr: 'Pourquoi Kumar téléphone-t-il ?', ta: 'குமார் ஏன் அழைக்கிறார்?', options: ['Pour une invitation', 'Pour un rendez-vous chez le médecin', 'Pour acheter un gâteau'], answer: 0, explanation: '"Je t’invite à dîner" = இரவு உணவுக்கு அழைக்கிறார்.' },
            { fr: 'Quel jour est la fête ?', ta: 'விருந்து எந்த நாள்?', options: ['Vendredi', 'Samedi', 'Dimanche'], answer: 1, explanation: '"Samedi, c’est mon anniversaire" = சனிக்கிழமை.' },
            { fr: 'À quelle heure ?', ta: 'எத்தனை மணிக்கு?', options: ['À 9 h', 'À 17 h', 'À 19 h'], answer: 2, explanation: '"dix-neuf heures" = 19 மணி, அதாவது மாலை ஏழு மணி.' },
            { fr: 'Qu’est-ce que vous devez apporter ?', ta: 'நீங்கள் என்ன கொண்டு வர வேண்டும்?', options: ['Des boissons', 'Un dessert', 'Des fleurs'], answer: 1, explanation: '"Tu peux apporter un dessert ?" = ஓர் இனிப்பு.' }
          ]
        },
        {
          title: { fr: 'Une annonce à la gare', ta: 'ரெயில் நிலைய அறிவிப்பு' },
          situation: 'நீங்கள் ரெயில் நிலையத்தில் இருக்கிறீர்கள். ஓர் அறிவிப்பைக் கேட்கிறீர்கள்.',
          sound: 'gare',
          lines: [
            { who: '', fr: 'Mesdames et messieurs, le train pour Lille de dix heures quinze partira de la voie sept.', ta: 'பெரியோர்களே, பத்து மணி பதினைந்துக்குப் புறப்படும் லீல் செல்லும் ரெயில் ஏழாம் நடைமேடையிலிருந்து புறப்படும்.' },
            { who: '', fr: 'Attention : ce train a un retard de vingt minutes. Nous vous prions de nous excuser.', ta: 'கவனியுங்கள்: இந்த ரெயில் இருபது நிமிடம் தாமதமாக உள்ளது. மன்னிக்கவும்.' }
          ],
          questions: [
            { fr: 'Où va le train ?', ta: 'ரெயில் எங்கே செல்கிறது?', options: ['À Lyon', 'À Lille', 'À Nice'], answer: 1, explanation: '"le train pour Lille" = லீல் நகருக்கு.' },
            { fr: 'Le train part de quelle voie ?', ta: 'ரெயில் எந்த நடைமேடையிலிருந்து புறப்படுகிறது?', options: ['Voie 7', 'Voie 10', 'Voie 15'], answer: 0, explanation: '"de la voie sept" = ஏழாம் நடைமேடை; 10, 15 என்பவை நேரம்.' },
            { fr: 'Quel est le problème ?', ta: 'பிரச்சினை என்ன?', options: ['Le train est complet', 'Le train est supprimé', 'Le train a du retard'], answer: 2, explanation: '"un retard de vingt minutes" = இருபது நிமிடத் தாமதம்.' }
          ]
        },
        {
          title: { fr: 'Au marché', ta: 'சந்தையில்' },
          situation: 'ஒரு வாடிக்கையாளரும் ஒரு வியாபாரியும் சந்தையில் பேசுகிறார்கள். உரையாடலைக் கேளுங்கள்.',
          sound: 'rue',
          voices: { 'Le vendeur': 'm', 'La cliente': 'f' },
          lines: [
            { who: 'Le vendeur', fr: 'Bonjour madame, vous désirez ?', ta: 'வணக்கம் அம்மா, என்ன வேண்டும்?' },
            { who: 'La cliente', fr: 'Bonjour ! Un kilo de tomates et deux citrons, s’il vous plaît.', ta: 'வணக்கம்! ஒரு கிலோ தக்காளியும் இரண்டு எலுமிச்சையும், தயவுசெய்து.' },
            { who: 'Le vendeur', fr: 'Voilà. Ça fait quatre euros cinquante.', ta: 'இதோ. மொத்தம் நான்கு யூரோ ஐம்பது.' },
            { who: 'La cliente', fr: 'Je peux payer par carte ? — Oui, bien sûr.', ta: 'அட்டையால் பணம் செலுத்தலாமா? — ஆம், நிச்சயமாக.' }
          ],
          questions: [
            { fr: 'Qu’est-ce que la cliente achète ?', ta: 'வாடிக்கையாளர் என்ன வாங்குகிறார்?', options: ['Des tomates et des citrons', 'Des pommes et des citrons', 'Des tomates et des oranges'], answer: 0, explanation: '"Un kilo de tomates et deux citrons" = தக்காளியும் எலுமிச்சையும்.' },
            { fr: 'Combien paie-t-elle ?', ta: 'அவர் எவ்வளவு செலுத்துகிறார்?', options: ['4,15 €', '4,50 €', '5,40 €'], answer: 1, explanation: '"quatre euros cinquante" = நான்கு யூரோ ஐம்பது சென்ட், அதாவது 4,50 €.' },
            { fr: 'Comment paie-t-elle ?', ta: 'அவர் எப்படிப் பணம் செலுத்துகிறார்?', options: ['En espèces', 'Par chèque', 'Par carte'], answer: 2, explanation: '"Je peux payer par carte ? — Oui" = அட்டையால்.' }
          ]
        },
        {
          title: { fr: 'La météo à la radio', ta: 'வானொலியில் வானிலை' },
          situation: 'நாளைய வானிலை அறிக்கையை வானொலியில் கேட்கிறீர்கள்.',
          sound: 'radio',
          voices: { 'La présentatrice': 'f' },
          lines: [
            { who: 'La présentatrice', fr: 'Demain, à Paris, il va faire beau le matin, avec du soleil.', ta: 'நாளை பாரிஸில் காலையில் வெயிலுடன் நல்ல வானிலை இருக்கும்.' },
            { who: 'La présentatrice', fr: 'L’après-midi, attention, il va pleuvoir. Prenez votre parapluie !', ta: 'மதியம் கவனம், மழை பெய்யும். உங்கள் குடையை எடுத்துச் செல்லுங்கள்!' },
            { who: 'La présentatrice', fr: 'Il va faire douze degrés.', ta: 'வெப்பநிலை பன்னிரண்டு டிகிரி இருக்கும்.' }
          ],
          questions: [
            { fr: 'Quel temps fait-il demain matin ?', ta: 'நாளை காலை வானிலை எப்படி?', options: ['Il pleut', 'Il fait beau', 'Il neige'], answer: 1, explanation: '"il va faire beau le matin" = காலையில் நல்ல வானிலை.' },
            { fr: 'Et l’après-midi ?', ta: 'மதியம் எப்படி?', options: ['Il va pleuvoir', 'Il va faire chaud', 'Il va y avoir du vent'], answer: 0, explanation: '"il va pleuvoir" = மழை பெய்யும்.' },
            { fr: 'Quelle température est annoncée ?', ta: 'எந்த வெப்பநிலை அறிவிக்கப்படுகிறது?', options: ['2 degrés', '12 degrés', '20 degrés'], answer: 1, explanation: '"douze degrés" = 12 டிகிரி.' },
            { fr: 'Que conseille la présentatrice ?', ta: 'அறிவிப்பாளர் என்ன அறிவுறுத்துகிறார்?', options: ['De rester à la maison', 'De prendre un parapluie', 'De mettre des lunettes de soleil'], answer: 1, explanation: '"Prenez votre parapluie !" = குடையை எடுத்துச் செல்லுங்கள்.' }
          ]
        }
      ]
    },
    ce: {
      exercises: [
        {
          title: { fr: 'Les horaires de la piscine', ta: 'நீச்சல் குளத்தின் நேர அட்டவணை' },
          situation: 'நீங்கள் நீச்சல் குளத்துக்குப் போக விரும்புகிறீர்கள். நுழைவாயிலில் உள்ள அட்டவணையைப் படியுங்கள்.',
          document: {
            kind: 'Affiche',
            title: 'Piscine municipale – Horaires',
            paragraphs: [
              'Lundi : fermé.',
              'Mardi, jeudi et vendredi : 12 h – 14 h et 17 h – 20 h.',
              'Mercredi : 10 h – 18 h.',
              'Samedi et dimanche : 9 h – 13 h.',
              'Entrée : 3 € pour les adultes, 1,50 € pour les enfants. Bonnet de bain obligatoire.'
            ]
          },
          questions: [
            { fr: 'Quel jour la piscine est-elle fermée ?', ta: 'நீச்சல் குளம் எந்த நாள் மூடப்பட்டிருக்கும்?', options: ['Le lundi', 'Le mercredi', 'Le dimanche'], answer: 0, explanation: '"Lundi : fermé" = திங்கள் மூடப்படும்.' },
            { fr: 'Vous êtes libre le samedi après-midi. Vous pouvez aller à la piscine ?', ta: 'சனிக்கிழமை மதியம் உங்களுக்கு நேரம் உள்ளது. நீச்சல் குளத்துக்குப் போக முடியுமா?', options: ['Oui', 'Non', 'Seulement avec un enfant'], answer: 1, explanation: 'சனிக்கிழமை 9 முதல் 13 மணி வரை மட்டும்: மதியம் மூடப்பட்டிருக்கும்.' },
            { fr: 'Qu’est-ce qui est obligatoire ?', ta: 'எது கட்டாயம்?', options: ['Une serviette', 'Un bonnet de bain', 'Une carte d’identité'], answer: 1, explanation: '"Bonnet de bain obligatoire" = நீச்சல் தொப்பி கட்டாயம்.' }
          ]
        },
        {
          title: { fr: 'Un courriel d’une amie', ta: 'ஒரு தோழியின் மின்னஞ்சல்' },
          situation: 'உங்கள் தோழி லீனா உங்களுக்கு ஒரு மின்னஞ்சல் அனுப்பியுள்ளார். படித்துக் கேள்விகளுக்குப் பதில் சொல்லுங்கள்.',
          document: {
            kind: 'Courriel',
            title: 'Objet : cinéma jeudi ?',
            paragraphs: [
              'Salut !',
              'Jeudi soir, je vais au cinéma avec ma sœur. Nous allons voir un film comique. Tu viens avec nous ?',
              'Le film commence à 20 h 30. On a rendez-vous à 20 h devant le cinéma, place de la République. Après, on peut manger une pizza.',
              'Réponds-moi avant mercredi, s’il te plaît. Bisous, Lina'
            ]
          },
          questions: [
            { fr: 'Avec qui Lina va-t-elle au cinéma ?', ta: 'லீனா யாருடன் திரைப்படத்துக்குப் போகிறார்?', options: ['Avec sa mère', 'Avec sa sœur', 'Avec son frère'], answer: 1, explanation: '"avec ma sœur" = தன் சகோதரியுடன்.' },
            { fr: 'Quel type de film ?', ta: 'எந்த வகைத் திரைப்படம்?', options: ['Un film comique', 'Un film d’action', 'Un dessin animé'], answer: 0, explanation: '"un film comique" = நகைச்சுவைத் திரைப்படம்.' },
            { fr: 'À quelle heure est le rendez-vous ?', ta: 'சந்திப்பு எத்தனை மணிக்கு?', options: ['À 20 h', 'À 20 h 30', 'À 21 h'], answer: 0, explanation: '"On a rendez-vous à 20 h" = 20 மணி; 20 h 30 என்பது படம் தொடங்கும் நேரம்.' },
            { fr: 'Quand devez-vous répondre ?', ta: 'நீங்கள் எப்போது பதில் சொல்ல வேண்டும்?', options: ['Avant mercredi', 'Jeudi soir', 'Après le film'], answer: 0, explanation: '"Réponds-moi avant mercredi" = புதன்கிழமைக்கு முன்.' }
          ]
        },
        {
          title: { fr: 'Petites annonces', ta: 'சிறு விளம்பரங்கள்' },
          situation: 'ஒரு கடையின் அறிவிப்புப் பலகையில் மூன்று விளம்பரங்கள் உள்ளன. ஒவ்வொரு நபருக்கும் ஏற்ற விளம்பரத்தைத் தேர்ந்தெடுங்கள்.',
          document: {
            kind: 'Annonces',
            title: 'Tableau d’affichage',
            paragraphs: [
              'Annonce A – Cours de cuisine indienne le samedi matin. 15 € le cours. Tél. : 06 12 34 56 78.',
              'Annonce B – Je vends mon vélo, bon état, 80 €. Appelez Paul le soir.',
              'Annonce C – Étudiante cherche enfants à garder le mercredi après-midi. Contact : marie@exemple.fr'
            ]
          },
          questions: [
            { fr: 'Ravi veut apprendre à préparer des plats. Quelle annonce ?', ta: 'ரவி உணவு சமைக்கக் கற்க விரும்புகிறார். எந்த விளம்பரம்?', options: ['Annonce A', 'Annonce B', 'Annonce C'], answer: 0, explanation: '"Cours de cuisine" = சமையல் வகுப்பு: A.' },
            { fr: 'Sophie travaille le mercredi et cherche quelqu’un pour ses enfants. Quelle annonce ?', ta: 'சோஃபி புதன்கிழமை வேலை செய்கிறார், தன் பிள்ளைகளைக் கவனிக்க ஒருவரைத் தேடுகிறார். எந்த விளம்பரம்?', options: ['Annonce A', 'Annonce B', 'Annonce C'], answer: 2, explanation: '"enfants à garder le mercredi" = புதன்கிழமை பிள்ளைகளைக் கவனித்தல்: C.' },
            { fr: 'Combien coûte le vélo ?', ta: 'மிதிவண்டியின் விலை எவ்வளவு?', options: ['15 €', '56 €', '80 €'], answer: 2, explanation: '"Je vends mon vélo … 80 €" = 80 யூரோ.' }
          ]
        },
        {
          title: { fr: 'La fête du quartier', ta: 'பகுதித் திருவிழா' },
          situation: 'உங்கள் நகரின் இதழில் இந்தச் சிறு கட்டுரையைப் படிக்கிறீர்கள்.',
          document: {
            kind: 'Article',
            title: 'Grande fête du quartier Saint-Martin',
            paragraphs: [
              'Le dimanche 14 juin, le quartier Saint-Martin fait la fête ! Rendez-vous au jardin public, de 11 h à 18 h.',
              'Au programme : musique, jeux pour les enfants et un grand repas. Chaque famille apporte un plat de son pays.',
              'L’entrée est gratuite. En cas de pluie, la fête a lieu dans la salle des sports.'
            ]
          },
          questions: [
            { fr: 'Où a lieu la fête ?', ta: 'திருவிழா எங்கே நடக்கிறது?', options: ['À l’école', 'Au jardin public', 'À la mairie'], answer: 1, explanation: '"Rendez-vous au jardin public" = பொதுப் பூங்காவில்.' },
            { fr: 'Qu’est-ce que les familles apportent ?', ta: 'குடும்பங்கள் என்ன கொண்டு வருகின்றன?', options: ['Un plat de leur pays', 'Des jeux', 'De la musique'], answer: 0, explanation: '"Chaque famille apporte un plat de son pays" = தங்கள் நாட்டு உணவு.' },
            { fr: 'Combien coûte l’entrée ?', ta: 'நுழைவுக் கட்டணம் எவ்வளவு?', options: ['Rien, c’est gratuit', '3 €', '14 €'], answer: 0, explanation: '"L’entrée est gratuite" = இலவசம்.' },
            { fr: 'S’il pleut, que se passe-t-il ?', ta: 'மழை பெய்தால் என்ன நடக்கும்?', options: ['La fête est annulée', 'La fête a lieu dans la salle des sports', 'La fête est le lundi'], answer: 1, explanation: '"En cas de pluie … dans la salle des sports" = விளையாட்டு அரங்கில் நடக்கும்.' }
          ]
        }
      ]
    },
    pe: {
      tasks: [
        {
          title: { fr: 'Remplir un formulaire', ta: 'ஒரு படிவத்தை நிரப்புதல்' },
          task: {
            ta: 'நீங்கள் உங்கள் நகரின் விளையாட்டுக் கழகத்தில் சேர விரும்புகிறீர்கள். கீழே உள்ள பதிவுப் படிவத்தை பிரெஞ்சில் நிரப்புங்கள். உண்மையான தனிப்பட்ட விவரங்களுக்குப் பதில் கற்பனையான விவரங்களைப் பயன்படுத்தலாம்.',
            fr: 'Vous vous inscrivez au club de sport de votre ville. Complétez le formulaire.'
          },
          fields: [
            { fr: 'Nom', ta: 'குடும்பப் பெயர்' },
            { fr: 'Prénom', ta: 'முதல் பெயர்' },
            { fr: 'Date de naissance', ta: 'பிறந்த தேதி' },
            { fr: 'Nationalité', ta: 'தேசியம்' },
            { fr: 'Adresse', ta: 'முகவரி' },
            { fr: 'Profession', ta: 'தொழில்' },
            { fr: 'Sport choisi', ta: 'தேர்ந்தெடுத்த விளையாட்டு' },
            { fr: 'Jours disponibles', ta: 'நேரம் உள்ள நாட்கள்' }
          ],
          model: {
            paragraphs: [
              'Nom : SELVARAJAH — Prénom : Anu — Date de naissance : 3 mai 1995 — Nationalité : sri-lankaise',
              'Adresse : 8, avenue Jean-Jaurès, 93000 Bobigny — Profession : vendeuse',
              'Sport choisi : la natation — Jours disponibles : le mardi et le samedi'
            ],
            ta: 'மாதிரியில் உள்ள நபர் கற்பனையானவர். குடும்பப் பெயர் பெரிய எழுத்துகளில்; தேசியம் பெண்பாலில் (sri-lankaise); நாட்களுக்கு முன் "le" (le mardi = ஒவ்வொரு செவ்வாயும்).'
          }
        },
        {
          title: { fr: 'Écrire un message', ta: 'ஒரு செய்தி எழுதுதல்' },
          task: {
            ta: 'அடுத்த சனிக்கிழமை உங்கள் வீட்டில் ஒரு சிறு விருந்து நடத்துகிறீர்கள். உங்கள் பிரெஞ்சு நண்பர் ஒருவருக்கு ஒரு செய்தி எழுதி அவரை அழையுங்கள்: நாள், நேரம், இடம், என்ன நடக்கும், அவர் என்ன கொண்டு வரலாம் என்று சொல்லுங்கள். குறைந்தது 40 சொற்கள்.',
            fr: 'Vous invitez un ami français à une petite fête chez vous samedi prochain. Écrivez-lui un message (date, heure, lieu, programme). 40 mots minimum.'
          },
          minWords: 40,
          model: {
            paragraphs: [
              'Salut Thomas,',
              'Samedi prochain, je fais une petite fête chez moi pour fêter mon nouvel appartement. Tu es invité ! Rendez-vous à 19 heures, au 25, rue Victor-Hugo, troisième étage. Il y a de la musique et je prépare des plats sri-lankais. Tu peux apporter des boissons ? Réponds-moi vite !',
              'À bientôt, Priya'
            ],
            ta: 'மாதிரியில்: விளிப்பு (Salut), காரணம், அழைப்பு, நேரம், முகவரி, நிகழ்ச்சி, ஒரு கோரிக்கை, முடிவு (À bientôt). எல்லாம் நிகழ்காலத்தில், எளிய வாக்கியங்கள்.'
          }
        }
      ],
      grid: [
        { ta: 'படிவத்தின் ஒவ்வொரு புலத்தையும் சரியான வகைத் தகவலால் நிரப்பினேன்.', points: 5 },
        { ta: 'செய்தியில் பணி கேட்ட எல்லாத் தகவல்களும் (நாள், நேரம், இடம், நிகழ்ச்சி) உள்ளன, குறைந்தது 40 சொற்கள்.', points: 6 },
        { ta: 'விளிப்பும் முடிவும் நண்பருக்கு ஏற்றவை (Salut… / À bientôt).', points: 3 },
        { ta: 'அன்றாடச் சொற்களைச் சரியாகப் பயன்படுத்தினேன்.', points: 4 },
        { ta: 'வினைகளும் வாக்கிய அமைப்பும் சரி (நிகழ்காலம், être, avoir, aller).', points: 4 },
        { ta: 'எழுத்துக்கூட்டல் பிழைகள் குறைவு, உச்சரிப்புக் குறிகள் (é, è) சரி.', points: 3 }
      ]
    },
    po: {
      parts: [
        {
          title: { fr: 'Entretien dirigé', ta: 'வழிநடத்தப்பட்ட நேர்காணல்' },
          task: {
            ta: 'தேர்வாளர் உங்களைப் பற்றிக் கேள்விகள் கேட்கிறார். உங்கள் பெயர், வயது, நாடு, குடும்பம், வேலை அல்லது படிப்பு, ஓய்வு நேரச் செயல்பாடுகள் பற்றி ஒன்று அல்லது இரண்டு நிமிடம் பேசுங்கள். தயாரிப்பு இல்லாமல் செய்யும் பகுதி இது.',
            fr: 'Présentez-vous : nom, âge, pays, famille, travail ou études, loisirs.'
          },
          model: [
            { fr: 'Bonjour, je m’appelle Anu, j’ai trente ans et je suis sri-lankaise.', ta: 'வணக்கம், என் பெயர் அனு, எனக்கு முப்பது வயது, நான் இலங்கையைச் சேர்ந்தவள்.' },
            { fr: 'J’habite en France depuis deux ans, avec mon mari et ma fille.', ta: 'இரண்டு ஆண்டுகளாக என் கணவருடனும் மகளுடனும் பிரான்சில் வசிக்கிறேன்.' },
            { fr: 'Je suis vendeuse dans un magasin de vêtements.', ta: 'நான் ஒரு துணிக்கடையில் விற்பனையாளர்.' },
            { fr: 'Le week-end, j’aime cuisiner et nager.', ta: 'வார இறுதியில் சமைக்கவும் நீந்தவும் விரும்புகிறேன்.' }
          ]
        },
        {
          title: { fr: 'Échange d’informations', ta: 'தகவல் பரிமாற்றம்' },
          task: {
            ta: 'தேர்வாளரிடம் கேள்விகள் கேட்க வேண்டும். கீழே உள்ள ஒவ்வொரு சொல்லையும் பயன்படுத்தி ஒரு கேள்வி கேளுங்கள். உதாரணம்: "Sport ?" → "Vous faites du sport ?"',
            fr: 'Posez des questions à l’examinateur à partir des mots suivants.'
          },
          cues: ['Travail ?', 'Famille ?', 'Week-end ?', 'Cuisine ?', 'Vacances ?', 'Animaux ?'],
          model: [
            { fr: 'Qu’est-ce que vous faites comme travail ?', ta: 'நீங்கள் என்ன வேலை செய்கிறீர்கள்?' },
            { fr: 'Vous avez des enfants ?', ta: 'உங்களுக்குப் பிள்ளைகள் இருக்கிறார்களா?' },
            { fr: 'Qu’est-ce que vous faites le week-end ?', ta: 'வார இறுதியில் என்ன செய்கிறீர்கள்?' },
            { fr: 'Vous aimez cuisiner ?', ta: 'உங்களுக்குச் சமைக்கப் பிடிக்குமா?' },
            { fr: 'Où est-ce que vous allez en vacances ?', ta: 'விடுமுறையில் எங்கே போகிறீர்கள்?' },
            { fr: 'Vous avez un chat ou un chien ?', ta: 'உங்களிடம் பூனையோ நாயோ இருக்கிறதா?' }
          ]
        },
        {
          title: { fr: 'Dialogue simulé', ta: 'பாத்திரப் பயிற்சி உரையாடல்' },
          task: {
            ta: 'நீங்கள் ஒரு பழக்கடையில் இருக்கிறீர்கள்; தேர்வாளர் வியாபாரி. வணக்கம் சொல்லுங்கள், மூன்று பழங்களைக் கேளுங்கள், விலையைக் கேளுங்கள், பணம் செலுத்துங்கள், நன்றி சொல்லி விடைபெறுங்கள்.',
            fr: 'Vous achetez des fruits chez le marchand. Demandez les produits et les prix, puis payez.'
          },
          cues: ['Pommes : 2,50 € le kilo', 'Bananes : 1,80 € le kilo', 'Mangues : 1,20 € la pièce'],
          dialogue: [
            { who: 'examiner', fr: 'Bonjour madame ! Vous désirez ?', ta: 'வணக்கம் அம்மா! உங்களுக்கு என்ன வேண்டும்?' },
            { who: 'learner', ta: 'வணக்கம் சொல்லி, ஒரு கிலோ ஆப்பிள் கேளுங்கள்.', example: { fr: 'Bonjour monsieur ! Je voudrais un kilo de pommes, s’il vous plaît.', ta: 'வணக்கம் ஐயா! ஒரு கிலோ ஆப்பிள் வேண்டும், தயவுசெய்து.' } },
            { who: 'examiner', fr: 'Voilà, un kilo de pommes. Et avec ça ?', ta: 'இதோ, ஒரு கிலோ ஆப்பிள். இதோடு வேறு ஏதாவது?' },
            { who: 'learner', ta: 'இரண்டு மாம்பழங்கள் கேளுங்கள்; வாழைப்பழத்தின் விலையையும் கேளுங்கள்.', example: { fr: 'Deux mangues, s’il vous plaît. C’est combien, les bananes ?', ta: 'தயவுசெய்து இரண்டு மாம்பழங்கள். வாழைப்பழம் என்ன விலை?' } },
            { who: 'examiner', fr: 'Les bananes, c’est un euro quatre-vingts le kilo.', ta: 'வாழைப்பழம் கிலோ ஒரு யூரோ எண்பது.' },
            { who: 'learner', ta: 'ஒரு கிலோ வாழைப்பழமும் வாங்கி, மொத்த விலையைக் கேளுங்கள்.', example: { fr: 'Alors, un kilo de bananes aussi. Ça fait combien, en tout ?', ta: 'அப்படியானால் ஒரு கிலோ வாழைப்பழமும். மொத்தம் எவ்வளவு?' } },
            { who: 'examiner', fr: 'Ça fait six euros soixante-dix.', ta: 'மொத்தம் ஆறு யூரோ எழுபது.' },
            { who: 'learner', ta: 'பணம் கொடுத்து, நன்றி சொல்லி விடைபெறுங்கள்.', example: { fr: 'Voilà. Merci, au revoir !', ta: 'இதோ. நன்றி, போய் வருகிறேன்!' } },
            { who: 'examiner', fr: 'Merci à vous, bonne journée !', ta: 'உங்களுக்கும் நன்றி, நல்ல நாளாக அமையட்டும்!' }
          ],
          model: [
            { fr: 'Bonjour monsieur ! Je voudrais un kilo de pommes, s’il vous plaît.', ta: 'வணக்கம் ஐயா! ஒரு கிலோ ஆப்பிள் வேண்டும், தயவுசெய்து.' },
            { fr: 'Et aussi deux mangues. C’est combien, les bananes ?', ta: 'இரண்டு மாம்பழங்களும் வேண்டும். வாழைப்பழம் என்ன விலை?' },
            { fr: 'Un euro quatre-vingts le kilo. — Alors, un kilo de bananes aussi.', ta: 'கிலோ ஒரு யூரோ எண்பது. — அப்படியானால் ஒரு கிலோ வாழைப்பழமும்.' },
            { fr: 'Ça fait combien, en tout ? — Six euros soixante-dix. — Voilà. Merci, au revoir !', ta: 'மொத்தம் எவ்வளவு? — ஆறு யூரோ எழுபது. — இதோ. நன்றி, போய் வருகிறேன்!' }
          ]
        }
      ],
      grid: [
        { ta: 'என்னைப் பற்றி எளிய தகவல்களைத் தெளிவாகத் தந்தேன் (பெயர், நாடு, குடும்பம், வேலை, விருப்பங்கள்).', points: 5 },
        { ta: 'ஒவ்வொரு சொல்லிலிருந்தும் சரியான கேள்வியைக் கேட்டேன்.', points: 5 },
        { ta: 'கடை உரையாடலில் பொருட்களைக் கேட்டேன், விலை கேட்டேன், பணம் செலுத்தினேன்.', points: 5 },
        { ta: 'மரியாதையான வணக்கம், நன்றி சொற்களையும் மரியாதை வடிவத்தையும் (vous) பயன்படுத்தினேன்.', points: 3 },
        { ta: 'அடிப்படைச் சொற்களும் எண்களும் சரியாக இருந்தன.', points: 4 },
        { ta: 'என் பேச்சைக் கேட்பவர் புரிந்துகொள்ளும்படி தெளிவாகப் பேசினேன் (பதிவைக் கேட்டுச் சரிபாருங்கள்).', points: 3 }
      ]
    }
  },
  {
    id: 2,
    title: { fr: 'En ville', ta: 'நகரத்தில்' },
    intro: 'இந்த இரண்டாவது மாதிரித் தேர்வு நகர வாழ்க்கையைப் பற்றியது: கடையில் ஓர் அறிவிப்பு, மருத்துவ அலுவலகத்திலிருந்து ஒரு தொலைபேசிச் செய்தி, வானொலி நிகழ்ச்சி, தெருவில் வழி கேட்டல். அமைப்பு DELF A1 தேர்வைப் போலவே நான்கு பகுதிகள்.',
    co: {
      exercises: [
        {
          title: { fr: 'Une annonce au supermarché', ta: 'பல்பொருள் அங்காடியில் ஓர் அறிவிப்பு' },
          situation: 'நீங்கள் ஒரு பல்பொருள் அங்காடியில் பொருட்கள் வாங்குகிறீர்கள். ஒலிபெருக்கியில் ஓர் அறிவிப்பைக் கேட்கிறீர்கள்.',
          sound: 'magasin',
          voices: { 'L’annonce': 'f' },
          lines: [
            { who: 'L’annonce', fr: 'Chers clients, bonjour ! Aujourd’hui, au rayon fruits et légumes, les fraises sont à deux euros la barquette.', ta: 'அன்பான வாடிக்கையாளர்களே, வணக்கம்! இன்று பழம், காய்கறிப் பிரிவில் ஸ்ட்ராபெர்ரி ஒரு பெட்டி இரண்டு யூரோ.' },
            { who: 'L’annonce', fr: 'Attention : le magasin ferme à vingt heures ce soir. Merci et bonnes courses !', ta: 'கவனியுங்கள்: இன்று மாலை கடை இருபது மணிக்கு மூடப்படும். நன்றி, நல்ல முறையில் பொருட்கள் வாங்குங்கள்!' }
          ],
          questions: [
            { fr: 'Quel produit est en promotion ?', ta: 'எந்தப் பொருளுக்குச் சிறப்பு விலை?', options: ['Les fraises', 'Les tomates', 'Les pommes'], answer: 0, explanation: '"les fraises sont à deux euros" = ஸ்ட்ராபெர்ரிக்குச் சிறப்பு விலை.' },
            { fr: 'Combien coûte une barquette ?', ta: 'ஒரு பெட்டியின் விலை எவ்வளவு?', options: ['1 €', '2 €', '12 €'], answer: 1, explanation: '"deux euros la barquette" = ஒரு பெட்டி இரண்டு யூரோ.' },
            { fr: 'À quelle heure le magasin ferme-t-il ?', ta: 'கடை எத்தனை மணிக்கு மூடப்படும்?', options: ['À 18 h', 'À 19 h', 'À 20 h'], answer: 2, explanation: '"le magasin ferme à vingt heures" = இருபது மணி, அதாவது இரவு எட்டு மணி.' }
          ]
        },
        {
          title: { fr: 'Un message du cabinet médical', ta: 'மருத்துவ அலுவலகத்திலிருந்து ஒரு செய்தி' },
          situation: 'உங்கள் தொலைபேசியில் ஒரு குரல் செய்தி உள்ளது. அதைக் கேட்டுக் கேள்விகளுக்குப் பதில் சொல்லுங்கள்.',
          sound: 'telephone',
          voices: { 'La secrétaire': 'f2' },
          lines: [
            { who: 'La secrétaire', fr: 'Bonjour madame Selvi, ici le cabinet du docteur Petit. Votre rendez-vous de mardi est annulé.', ta: 'வணக்கம் செல்வி அம்மா, இது டாக்டர் பெத்தி அவர்களின் மருத்துவ அலுவலகம். செவ்வாய்க்கிழமை உங்கள் சந்திப்பு ரத்து செய்யப்பட்டது.' },
            { who: 'La secrétaire', fr: 'Le docteur peut vous voir jeudi, à quinze heures. Rappelez-nous, s’il vous plaît, au zéro un, quarante-cinq, vingt-deux, trente, dix. Merci, au revoir.', ta: 'டாக்டர் உங்களை வியாழக்கிழமை பதினைந்து மணிக்குப் பார்க்கலாம். தயவுசெய்து 01 45 22 30 10 என்ற எண்ணில் எங்களைத் திரும்ப அழையுங்கள். நன்றி, வணக்கம்.' }
          ],
          questions: [
            { fr: 'Qui téléphone ?', ta: 'யார் அழைக்கிறார்கள்?', options: ['Le cabinet médical', 'La pharmacie', 'L’école'], answer: 0, explanation: '"ici le cabinet du docteur Petit" = மருத்துவ அலுவலகம்.' },
            { fr: 'Quel est le nouveau jour du rendez-vous ?', ta: 'சந்திப்பின் புதிய நாள் எது?', options: ['Mardi', 'Jeudi', 'Samedi'], answer: 1, explanation: '"Le docteur peut vous voir jeudi" = வியாழக்கிழமை. செவ்வாய் சந்திப்புதான் ரத்து.' },
            { fr: 'À quelle heure ?', ta: 'எத்தனை மணிக்கு?', options: ['À 5 h', 'À 13 h', 'À 15 h'], answer: 2, explanation: '"à quinze heures" = 15 மணி, அதாவது மதியம் மூன்று மணி.' },
            { fr: 'Qu’est-ce que madame Selvi doit faire ?', ta: 'செல்வி அம்மா என்ன செய்ய வேண்டும்?', options: ['Rappeler le cabinet', 'Écrire un courriel', 'Aller à la pharmacie'], answer: 0, explanation: '"Rappelez-nous" = எங்களைத் திரும்ப அழையுங்கள்.' }
          ]
        },
        {
          title: { fr: 'L’agenda du week-end à la radio', ta: 'வானொலியில் வார இறுதி நிகழ்ச்சிகள்' },
          situation: 'உள்ளூர் வானொலியில் இந்த வார இறுதியின் நிகழ்ச்சிகளைப் பற்றிக் கேட்கிறீர்கள்.',
          sound: 'radio',
          voices: { 'Le présentateur': 'm' },
          lines: [
            { who: 'Le présentateur', fr: 'Bonjour à tous ! Voici l’agenda du week-end.', ta: 'அனைவருக்கும் வணக்கம்! இதோ வார இறுதி நிகழ்ச்சிகள்.' },
            { who: 'Le présentateur', fr: 'Samedi, il y a un concert gratuit au parc de la ville, à dix-sept heures.', ta: 'சனிக்கிழமை, நகரப் பூங்காவில் பதினேழு மணிக்கு ஓர் இலவச இசை நிகழ்ச்சி உண்டு.' },
            { who: 'Le présentateur', fr: 'Dimanche matin, c’est le marché aux fleurs, sur la place de la mairie. Bon week-end !', ta: 'ஞாயிறு காலை, நகராட்சி அலுவலகச் சதுக்கத்தில் மலர்ச் சந்தை. இனிய வார இறுதி!' }
          ],
          questions: [
            { fr: 'Combien coûte le concert ?', ta: 'இசை நிகழ்ச்சிக்கு எவ்வளவு கட்டணம்?', options: ['Il est gratuit', '5 €', '17 €'], answer: 0, explanation: '"un concert gratuit" = இலவசம். 17 என்பது நேரம்.' },
            { fr: 'Où est le concert ?', ta: 'இசை நிகழ்ச்சி எங்கே?', options: ['À la mairie', 'Au parc', 'Au cinéma'], answer: 1, explanation: '"au parc de la ville" = நகரப் பூங்காவில்.' },
            { fr: 'Qu’est-ce qu’il y a dimanche matin ?', ta: 'ஞாயிறு காலை என்ன நடக்கிறது?', options: ['Un concert', 'Un marché aux fleurs', 'Une fête de l’école'], answer: 1, explanation: '"Dimanche matin, c’est le marché aux fleurs" = மலர்ச் சந்தை.' }
          ]
        },
        {
          title: { fr: 'Demander son chemin', ta: 'வழி கேட்டல்' },
          situation: 'தெருவில் ஒருவர் ஒரு பெண்ணிடம் வழி கேட்கிறார். உரையாடலைக் கேளுங்கள்.',
          sound: 'rue',
          voices: { 'L’homme': 'm2', 'La femme': 'f' },
          lines: [
            { who: 'L’homme', fr: 'Excusez-moi, madame. La poste, s’il vous plaît ?', ta: 'மன்னிக்கவும் அம்மா. தபால் அலுவலகம் எங்கே, தயவுசெய்து?' },
            { who: 'La femme', fr: 'C’est tout près, à deux minutes. Allez tout droit, puis tournez à droite après la pharmacie.', ta: 'மிக அருகில், இரண்டு நிமிடம். நேராகச் சென்று, மருந்தகத்துக்குப் பிறகு வலப்பக்கம் திரும்புங்கள்.' },
            { who: 'L’homme', fr: 'À droite après la pharmacie. Merci beaucoup !', ta: 'மருந்தகத்துக்குப் பிறகு வலப்பக்கம். மிக்க நன்றி!' },
            { who: 'La femme', fr: 'De rien, bonne journée !', ta: 'பரவாயில்லை, நல்ல நாளாக அமையட்டும்!' }
          ],
          questions: [
            { fr: 'Qu’est-ce que l’homme cherche ?', ta: 'அந்த ஆண் எதைத் தேடுகிறார்?', options: ['La gare', 'La poste', 'La pharmacie'], answer: 1, explanation: '"La poste, s’il vous plaît ?" = தபால் அலுவலகம். மருந்தகம் வழியில் உள்ள அடையாளம் மட்டுமே.' },
            { fr: 'C’est loin ?', ta: 'அது தூரமா?', options: ['Non, à deux minutes', 'Oui, à vingt minutes', 'Oui, il faut prendre le bus'], answer: 0, explanation: '"C’est tout près, à deux minutes" = மிக அருகில், இரண்டு நிமிடம்.' },
            { fr: 'Après la pharmacie, il tourne…', ta: 'மருந்தகத்துக்குப் பிறகு அவர் எந்தப் பக்கம் திரும்ப வேண்டும்?', options: ['à gauche', 'à droite', 'il ne tourne pas'], answer: 1, explanation: '"tournez à droite" = வலப்பக்கம். gauche = இடது.' }
          ]
        }
      ]
    },
    ce: {
      exercises: [
        {
          title: { fr: 'Les horaires de la médiathèque', ta: 'நூலகத்தின் நேர அட்டவணை' },
          situation: 'நகர நூலகத்தின் கதவில் இந்த அறிவிப்பைப் படிக்கிறீர்கள்.',
          document: {
            kind: 'Affiche',
            title: 'Médiathèque Jules-Verne',
            paragraphs: [
              'Lundi : fermé. Mardi, jeudi, vendredi : 13 h – 19 h. Mercredi et samedi : 10 h – 18 h.',
              'L’inscription est gratuite. Apportez une pièce d’identité et un justificatif de domicile.',
              'Vous pouvez emprunter 10 livres et 3 films pour trois semaines.'
            ]
          },
          questions: [
            { fr: 'Le mercredi, la médiathèque ouvre à quelle heure ?', ta: 'புதன்கிழமை நூலகம் எத்தனை மணிக்குத் திறக்கும்?', options: ['À 10 h', 'À 13 h', 'À 19 h'], answer: 0, explanation: '"Mercredi et samedi : 10 h – 18 h" = பத்து மணிக்குத் திறக்கும்.' },
            { fr: 'Combien coûte l’inscription ?', ta: 'பதிவுக் கட்டணம் எவ்வளவு?', options: ['Rien', '3 €', '10 €'], answer: 0, explanation: '"L’inscription est gratuite" = இலவசம்.' },
            { fr: 'Combien de films pouvez-vous emprunter ?', ta: 'எத்தனை திரைப்படங்களை இரவல் பெறலாம்?', options: ['3', '10', '13'], answer: 0, explanation: '"10 livres et 3 films" = மூன்று திரைப்படங்கள்; பத்து என்பது புத்தகங்கள்.' }
          ]
        },
        {
          title: { fr: 'Un message d’une collègue', ta: 'ஒரு சக ஊழியரின் செய்தி' },
          situation: 'உங்கள் சக ஊழியர் ஜூலி உங்களுக்கு ஒரு குறுஞ்செய்தி அனுப்பியுள்ளார்.',
          document: {
            kind: 'SMS',
            title: 'Julie',
            paragraphs: [
              'Salut Arun ! Demain matin, je ne peux pas venir au magasin à 8 h : mon fils est malade.',
              'Tu peux ouvrir le magasin ? Les clés sont chez la gardienne. J’arrive à 11 h. Merci beaucoup ! Julie'
            ]
          },
          questions: [
            { fr: 'Pourquoi Julie ne peut pas venir à 8 h ?', ta: 'ஜூலி ஏன் எட்டு மணிக்கு வர முடியாது?', options: ['Elle est malade', 'Son fils est malade', 'Elle a un rendez-vous'], answer: 1, explanation: '"mon fils est malade" = அவருடைய மகனுக்கு உடல்நலம் சரியில்லை.' },
            { fr: 'Qu’est-ce qu’elle demande à Arun ?', ta: 'அவர் அருணிடம் என்ன கேட்கிறார்?', options: ['D’ouvrir le magasin', 'De fermer le magasin', 'D’appeler la gardienne'], answer: 0, explanation: '"Tu peux ouvrir le magasin ?" = கடையைத் திறக்க முடியுமா?' },
            { fr: 'Où sont les clés ?', ta: 'சாவிகள் எங்கே?', options: ['Chez Julie', 'Chez la gardienne', 'Au magasin'], answer: 1, explanation: '"Les clés sont chez la gardienne" = கட்டடக் காவலரிடம்.' }
          ]
        },
        {
          title: { fr: 'Le menu du restaurant', ta: 'உணவகத்தின் உணவுப் பட்டியல்' },
          situation: 'நீங்கள் ஓர் உணவகத்தின் முன் நிற்கிறீர்கள். உணவுப் பட்டியலைப் படியுங்கள்.',
          document: {
            kind: 'Menu',
            title: 'Restaurant Le Petit Pont – Menu du jour : 14 €',
            paragraphs: [
              'Entrée : salade de carottes ou soupe de légumes.',
              'Plat : poulet et riz, ou omelette aux champignons (végétarien).',
              'Dessert : fruit ou gâteau au chocolat (+ 2 €). Boisson non comprise.'
            ]
          },
          questions: [
            { fr: 'Quel plat est végétarien ?', ta: 'எந்த உணவு சைவம்?', options: ['Le poulet et riz', 'L’omelette aux champignons', 'La soupe de poisson'], answer: 1, explanation: '"omelette aux champignons (végétarien)" = காளான் ஆம்லெட் சைவம்.' },
            { fr: 'Vous prenez le gâteau au chocolat. Vous payez combien pour le menu ?', ta: 'சாக்லேட் கேக் எடுத்தால் மொத்த உணவுக்கு எவ்வளவு?', options: ['14 €', '16 €', '2 €'], answer: 1, explanation: '14 € + கேக்குக்குக் கூடுதலாக 2 € = 16 €.' },
            { fr: 'La boisson est dans le prix du menu ?', ta: 'பானம் உணவு விலையில் சேர்ந்ததா?', options: ['Oui', 'Non', 'Seulement l’eau'], answer: 1, explanation: '"Boisson non comprise" = பானம் சேர்க்கப்படவில்லை, தனியாகச் செலுத்த வேண்டும்.' }
          ]
        },
        {
          title: { fr: 'Une réunion dans l’immeuble', ta: 'கட்டடத்தில் ஒரு கூட்டம்' },
          situation: 'உங்கள் கட்டடத்தின் நுழைவாயிலில் இந்த அறிவிப்பு ஒட்டப்பட்டுள்ளது.',
          document: {
            kind: 'Avis',
            title: 'Réunion des locataires',
            paragraphs: [
              'Le jeudi 9 octobre, à 18 h 30, dans la salle du rez-de-chaussée.',
              'Sujet : la réparation de l’ascenseur et le nettoyage de la cour.',
              'Venez nombreux ! Vous ne pouvez pas venir ? Écrivez vos questions et mettez-les dans la boîte aux lettres de la gardienne.'
            ]
          },
          questions: [
            { fr: 'Où a lieu la réunion ?', ta: 'கூட்டம் எங்கே நடக்கிறது?', options: ['Au rez-de-chaussée', 'Dans la cour', 'À la mairie'], answer: 0, explanation: '"dans la salle du rez-de-chaussée" = தரைத்தளத்தில் உள்ள அறையில்.' },
            { fr: 'De quoi parle-t-on à la réunion ?', ta: 'கூட்டத்தில் எதைப் பற்றிப் பேசுவார்கள்?', options: ['Du loyer', 'De l’ascenseur et de la cour', 'Des fêtes de l’immeuble'], answer: 1, explanation: '"la réparation de l’ascenseur et le nettoyage de la cour" = மின்தூக்கியும் முற்றமும்.' },
            { fr: 'Vous ne pouvez pas venir. Que faites-vous ?', ta: 'உங்களால் வர முடியாது. என்ன செய்யலாம்?', options: ['Je téléphone à la mairie', 'J’écris mes questions pour la gardienne', 'Je viens le vendredi'], answer: 1, explanation: '"Écrivez vos questions … boîte aux lettres de la gardienne" = கேள்விகளை எழுதி காவலரின் அஞ்சல் பெட்டியில் போடுங்கள்.' }
          ]
        }
      ]
    },
    pe: {
      tasks: [
        {
          title: { fr: 'Remplir une fiche d’inscription', ta: 'ஒரு பதிவுப் படிவத்தை நிரப்புதல்' },
          task: {
            ta: 'நீங்கள் நகர நூலகத்தில் உறுப்பினராகச் சேர விரும்புகிறீர்கள். கீழே உள்ள படிவத்தை பிரெஞ்சில் நிரப்புங்கள். உண்மையான விவரங்களுக்குப் பதில் கற்பனையான விவரங்களைப் பயன்படுத்தலாம்.',
            fr: 'Vous vous inscrivez à la médiathèque. Complétez la fiche.'
          },
          fields: [
            { fr: 'Nom', ta: 'குடும்பப் பெயர்' },
            { fr: 'Prénom', ta: 'முதல் பெயர்' },
            { fr: 'Adresse', ta: 'முகவரி' },
            { fr: 'Numéro de téléphone', ta: 'தொலைபேசி எண்' },
            { fr: 'Langues parlées', ta: 'பேசும் மொழிகள்' },
            { fr: 'Situation de famille', ta: 'குடும்ப நிலை' },
            { fr: 'Livres ou films préférés', ta: 'பிடித்த புத்தகங்கள் அல்லது திரைப்படங்கள்' },
            { fr: 'Jour de visite préféré', ta: 'வர விரும்பும் நாள்' }
          ],
          model: {
            paragraphs: [
              'Nom : RAJAN — Prénom : Karthik — Adresse : 14, rue des Lilas, 93150 Le Blanc-Mesnil — Téléphone : 06 00 00 00 00',
              'Langues parlées : tamoul, anglais, un peu de français — Situation de famille : marié, deux enfants',
              'Livres ou films préférés : les livres de cuisine et les films comiques — Jour de visite préféré : le samedi'
            ],
            ta: 'மாதிரியில் உள்ள நபரும் தொலைபேசி எண்ணும் கற்பனையானவை. மொழிகளின் பெயர்கள் சிறிய எழுத்தில் தொடங்கும் (tamoul, anglais); "marié" ஆண்பால், பெண்ணுக்கு "mariée".'
          }
        },
        {
          title: { fr: 'Écrire un message à un ami', ta: 'ஒரு நண்பருக்குச் செய்தி எழுதுதல்' },
          task: {
            ta: 'அடுத்த சனிக்கிழமை நீங்கள் புதிய வீட்டுக்குக் குடிபெயர்கிறீர்கள். உங்கள் பிரெஞ்சு நண்பருக்கு ஒரு செய்தி எழுதி உதவி கேளுங்கள்: நாள், நேரம், முகவரி, அவர் என்ன செய்யலாம், அதன் பிறகு என்ன நடக்கும் என்று சொல்லுங்கள். குறைந்தது 40 சொற்கள்.',
            fr: 'Samedi prochain, vous déménagez. Écrivez un message à un ami pour lui demander de l’aide (jour, heure, adresse, ce qu’il peut faire). 40 mots minimum.'
          },
          minWords: 40,
          model: {
            paragraphs: [
              'Salut Lucas,',
              'Samedi prochain, je déménage dans un nouvel appartement ! Tu peux m’aider ? Rendez-vous à 9 heures chez moi, 3, rue Pasteur. Nous allons porter les cartons et les meubles. À midi, je prépare un bon repas pour tous. Merci beaucoup, réponds-moi vite !',
              'À samedi, Arun'
            ],
            ta: 'மாதிரியில்: விளிப்பு, செய்தி (குடிபெயர்தல்), உதவிக் கோரிக்கை, நேரம், முகவரி, வேலை, நன்றி, முடிவு. "je vais + வினை" (nous allons porter) அருகிலுள்ள எதிர்காலத்தைச் சொல்லும்.'
          }
        }
      ],
      grid: [
        { ta: 'படிவத்தின் ஒவ்வொரு புலத்தையும் சரியான வகைத் தகவலால் நிரப்பினேன்.', points: 5 },
        { ta: 'செய்தியில் பணி கேட்ட தகவல்கள் (நாள், நேரம், முகவரி, உதவி) உள்ளன, குறைந்தது 40 சொற்கள்.', points: 6 },
        { ta: 'விளிப்பும் முடிவும் நண்பருக்கு ஏற்றவை, நன்றியும் சொன்னேன்.', points: 3 },
        { ta: 'அன்றாடச் சொற்களைச் சரியாகப் பயன்படுத்தினேன்.', points: 4 },
        { ta: 'வினைகள் சரி (நிகழ்காலம், aller + வினை).', points: 4 },
        { ta: 'எழுத்துக்கூட்டல் பிழைகள் குறைவு, உச்சரிப்புக் குறிகள் சரி.', points: 3 }
      ]
    },
    po: {
      parts: [
        {
          title: { fr: 'Entretien dirigé', ta: 'வழிநடத்தப்பட்ட நேர்காணல்' },
          task: {
            ta: 'தேர்வாளர் உங்களைப் பற்றிக் கேள்விகள் கேட்கிறார்: உங்கள் பெயர், எங்கே வசிக்கிறீர்கள், உங்கள் வீடு, உங்கள் பகுதி, அங்கே என்ன செய்கிறீர்கள். ஒன்று அல்லது இரண்டு நிமிடம், தயாரிப்பு இல்லாமல் பேசுங்கள்.',
            fr: 'Parlez de vous, de votre logement et de votre quartier.'
          },
          model: [
            { fr: 'Bonjour, je m’appelle Karthik. J’ai trente-huit ans et je suis tamoul.', ta: 'வணக்கம், என் பெயர் கார்த்திக். எனக்கு முப்பத்தெட்டு வயது, நான் தமிழன்.' },
            { fr: 'J’habite au Blanc-Mesnil, dans un appartement de trois pièces, avec ma femme et mes deux enfants.', ta: 'நான் லெ பிளாங்-மெனிலில், மூன்று அறை கொண்ட ஒரு வீட்டில், மனைவியுடனும் இரண்டு பிள்ளைகளுடனும் வசிக்கிறேன்.' },
            { fr: 'Dans mon quartier, il y a un parc, une école et beaucoup de magasins.', ta: 'என் பகுதியில் ஒரு பூங்கா, ஒரு பள்ளி, நிறைய கடைகள் உள்ளன.' },
            { fr: 'Le dimanche, je vais au parc avec mes enfants.', ta: 'ஞாயிறன்று என் பிள்ளைகளுடன் பூங்காவுக்குப் போவேன்.' }
          ]
        },
        {
          title: { fr: 'Échange d’informations', ta: 'தகவல் பரிமாற்றம்' },
          task: {
            ta: 'கீழே உள்ள ஒவ்வொரு சொல்லையும் பயன்படுத்தித் தேர்வாளரிடம் ஒரு கேள்வி கேளுங்கள். உதாரணம்: "Quartier ?" → "Vous habitez dans quel quartier ?"',
            fr: 'Posez des questions à l’examinateur à partir des mots suivants.'
          },
          cues: ['Adresse ?', 'Transport ?', 'Magasins ?', 'Voisins ?', 'Restaurant ?', 'Parc ?'],
          model: [
            { fr: 'Où est-ce que vous habitez ?', ta: 'நீங்கள் எங்கே வசிக்கிறீர்கள்?' },
            { fr: 'Comment est-ce que vous allez au travail ?', ta: 'நீங்கள் வேலைக்கு எப்படிப் போகிறீர்கள்?' },
            { fr: 'Il y a des magasins près de chez vous ?', ta: 'உங்கள் வீட்டுக்கு அருகில் கடைகள் உள்ளனவா?' },
            { fr: 'Vous connaissez vos voisins ?', ta: 'உங்கள் அண்டை வீட்டாரை உங்களுக்குத் தெரியுமா?' },
            { fr: 'Quel est votre restaurant préféré ?', ta: 'உங்களுக்குப் பிடித்த உணவகம் எது?' },
            { fr: 'Vous allez souvent au parc ?', ta: 'நீங்கள் அடிக்கடி பூங்காவுக்குப் போவீர்களா?' }
          ]
        },
        {
          title: { fr: 'Dialogue simulé', ta: 'பாத்திரப் பயிற்சி உரையாடல்' },
          task: {
            ta: 'நீங்கள் ஒரு துணிக்கடையில் இருக்கிறீர்கள்; தேர்வாளர் விற்பனையாளர். ஒரு சட்டை வாங்குங்கள்: நிறம், அளவு, விலை கேளுங்கள், அணிந்து பார்க்கலாமா என்று கேளுங்கள், பணம் செலுத்துங்கள்.',
            fr: 'Vous achetez une chemise dans un magasin de vêtements. Demandez la couleur, la taille, le prix, puis payez.'
          },
          cues: ['Chemise bleue ou blanche : 25 €', 'Tailles : S, M, L', 'Cabines d’essayage au fond du magasin'],
          dialogue: [
            { who: 'examiner', fr: 'Bonjour monsieur, je peux vous aider ?', ta: 'வணக்கம் ஐயா, நான் உதவலாமா?' },
            { who: 'learner', ta: 'வணக்கம் சொல்லி, ஒரு சட்டை வேண்டும் என்று சொல்லுங்கள்.', example: { fr: 'Bonjour madame, je cherche une chemise, s’il vous plaît.', ta: 'வணக்கம் அம்மா, எனக்கு ஒரு சட்டை வேண்டும், தயவுசெய்து.' } },
            { who: 'examiner', fr: 'Nous avons des chemises bleues et des chemises blanches.', ta: 'எங்களிடம் நீலச் சட்டைகளும் வெள்ளைச் சட்டைகளும் உள்ளன.' },
            { who: 'learner', ta: 'ஒரு நிறத்தைத் தேர்ந்தெடுத்து, விலையைக் கேளுங்கள்.', example: { fr: 'Je préfère la chemise bleue. Elle coûte combien ?', ta: 'எனக்கு நீலச் சட்டை பிடிக்கும். அதன் விலை என்ன?' } },
            { who: 'examiner', fr: 'Vingt-cinq euros. Quelle est votre taille ?', ta: 'இருபத்தைந்து யூரோ. உங்கள் அளவு என்ன?' },
            { who: 'learner', ta: 'உங்கள் அளவைச் சொல்லி, அணிந்து பார்க்கலாமா என்று கேளுங்கள்.', example: { fr: 'Je fais du M. Je peux l’essayer ?', ta: 'என் அளவு M. இதை அணிந்து பார்க்கலாமா?' } },
            { who: 'examiner', fr: 'Bien sûr, les cabines sont au fond du magasin.', ta: 'நிச்சயமாக, உடை மாற்றும் அறைகள் கடையின் பின்பகுதியில் உள்ளன.' },
            { who: 'learner', ta: 'சட்டை சரியாக இருக்கிறது என்று சொல்லி, அதை வாங்குங்கள்; அட்டையால் செலுத்தலாமா என்று கேளுங்கள்.', example: { fr: 'C’est parfait, je la prends. Je peux payer par carte ?', ta: 'மிகச் சரியாக இருக்கிறது, இதை வாங்குகிறேன். அட்டையால் செலுத்தலாமா?' } },
            { who: 'examiner', fr: 'Oui, bien sûr. Merci et bonne journée !', ta: 'ஆம், நிச்சயமாக. நன்றி, நல்ல நாளாக அமையட்டும்!' }
          ],
          model: [
            { fr: 'Bonjour madame, je cherche une chemise, s’il vous plaît.', ta: 'வணக்கம் அம்மா, எனக்கு ஒரு சட்டை வேண்டும், தயவுசெய்து.' },
            { fr: 'Je préfère la chemise bleue. Elle coûte combien ? — Vingt-cinq euros.', ta: 'எனக்கு நீலச் சட்டை பிடிக்கும். அதன் விலை என்ன? — இருபத்தைந்து யூரோ.' },
            { fr: 'Je fais du M. Je peux l’essayer ?', ta: 'என் அளவு M. இதை அணிந்து பார்க்கலாமா?' },
            { fr: 'C’est parfait, je la prends. Je peux payer par carte ? Merci, au revoir !', ta: 'மிகச் சரியாக இருக்கிறது, இதை வாங்குகிறேன். அட்டையால் செலுத்தலாமா? நன்றி, போய் வருகிறேன்!' }
          ]
        }
      ],
      grid: [
        { ta: 'என்னைப் பற்றியும் என் வீடு, பகுதி பற்றியும் எளிய தகவல்களைத் தெளிவாகத் தந்தேன்.', points: 5 },
        { ta: 'ஒவ்வொரு சொல்லிலிருந்தும் சரியான கேள்வியைக் கேட்டேன்.', points: 5 },
        { ta: 'கடை உரையாடலில் நிறம், அளவு, விலை கேட்டு, பணம் செலுத்தினேன்.', points: 5 },
        { ta: 'மரியாதையான வணக்கம், நன்றி சொற்களையும் மரியாதை வடிவத்தையும் (vous) பயன்படுத்தினேன்.', points: 3 },
        { ta: 'அடிப்படைச் சொற்களும் எண்களும் நிறங்களும் சரியாக இருந்தன.', points: 4 },
        { ta: 'என் பேச்சைக் கேட்பவர் புரிந்துகொள்ளும்படி தெளிவாகப் பேசினேன் (பதிவைக் கேட்டுச் சரிபாருங்கள்).', points: 3 }
      ]
    }
  },
  {
    id: 3,
    title: { fr: 'Le travail et les études', ta: 'வேலையும் படிப்பும்' },
    intro: 'இந்த மூன்றாவது மாதிரித் தேர்வு வேலையையும் படிப்பையும் பற்றியது: மெட்ரோ நிலைய அறிவிப்பு, வானொலியில் வேலை விளம்பரம், ஒரு சக ஊழியரின் தொலைபேசிச் செய்தி, பிரெஞ்சு வகுப்பில் பதிவு செய்தல்.',
    co: {
      exercises: [
        {
          title: { fr: 'Une annonce dans le métro', ta: 'மெட்ரோ நிலையத்தில் ஓர் அறிவிப்பு' },
          situation: 'நீங்கள் மெட்ரோ நிலையத்தில் இருக்கிறீர்கள். ஓர் அறிவிப்பைக் கேட்கிறீர்கள்.',
          sound: 'gare',
          voices: { 'L’annonce': 'f2' },
          lines: [
            { who: 'L’annonce', fr: 'Mesdames et messieurs, attention : ce week-end, la ligne cinq est fermée pour travaux, entre les stations Gare du Nord et République.', ta: 'பெரியோர்களே, கவனியுங்கள்: இந்த வார இறுதியில், பணிகள் காரணமாக, கார் து நோர், ரெப்பூப்ளிக் நிலையங்களுக்கு இடையே ஐந்தாம் வழித்தடம் மூடப்பட்டுள்ளது.' },
            { who: 'L’annonce', fr: 'Des bus remplacent le métro. Ils partent toutes les dix minutes, devant la station.', ta: 'மெட்ரோவுக்குப் பதிலாகப் பேருந்துகள் இயங்கும். அவை நிலையத்தின் முன்னால் இருந்து பத்து நிமிடத்துக்கு ஒருமுறை புறப்படும்.' }
          ],
          questions: [
            { fr: 'Quelle ligne est fermée ?', ta: 'எந்த வழித்தடம் மூடப்பட்டுள்ளது?', options: ['La ligne 2', 'La ligne 5', 'La ligne 10'], answer: 1, explanation: '"la ligne cinq est fermée" = ஐந்தாம் வழித்தடம்.' },
            { fr: 'Quand ?', ta: 'எப்போது?', options: ['Ce soir', 'Ce week-end', 'Lundi'], answer: 1, explanation: '"ce week-end" = இந்த வார இறுதியில்.' },
            { fr: 'Qu’est-ce qui remplace le métro ?', ta: 'மெட்ரோவுக்குப் பதிலாக என்ன இயங்கும்?', options: ['Des taxis', 'Des bus', 'Des trains'], answer: 1, explanation: '"Des bus remplacent le métro" = பேருந்துகள்.' }
          ]
        },
        {
          title: { fr: 'Une offre d’emploi à la radio', ta: 'வானொலியில் ஒரு வேலை விளம்பரம்' },
          situation: 'வானொலியில் ஒரு விளம்பரத்தைக் கேட்கிறீர்கள்.',
          sound: 'radio',
          voices: { 'La publicité': 'f' },
          lines: [
            { who: 'La publicité', fr: 'Vous cherchez un travail pour l’été ? Le supermarché Soleil recrute trois vendeurs, de juin à août.', ta: 'கோடைக்காலத்துக்கு வேலை தேடுகிறீர்களா? சொலெய் பல்பொருள் அங்காடி ஜூன் முதல் ஆகஸ்ட் வரை மூன்று விற்பனையாளர்களைப் பணியமர்த்துகிறது.' },
            { who: 'La publicité', fr: 'Vous travaillez le matin, de six heures à midi. Envoyez votre CV sur notre site internet !', ta: 'காலையில், ஆறு மணி முதல் நண்பகல் வரை வேலை. உங்கள் சுயவிவரத்தை எங்கள் இணையதளத்தில் அனுப்புங்கள்!' }
          ],
          questions: [
            { fr: 'Combien de personnes le supermarché cherche-t-il ?', ta: 'அங்காடி எத்தனை பேரைத் தேடுகிறது?', options: ['2', '3', '6'], answer: 1, explanation: '"recrute trois vendeurs" = மூன்று விற்பனையாளர்கள்.' },
            { fr: 'Quand travaillent-ils ?', ta: 'அவர்கள் எப்போது வேலை செய்வார்கள்?', options: ['Le matin', 'L’après-midi', 'La nuit'], answer: 0, explanation: '"le matin, de six heures à midi" = காலையில்.' },
            { fr: 'Comment faut-il répondre ?', ta: 'எப்படி விண்ணப்பிக்க வேண்டும்?', options: ['Par téléphone', 'Sur le site internet', 'Au magasin'], answer: 1, explanation: '"Envoyez votre CV sur notre site internet" = இணையதளத்தில் அனுப்ப வேண்டும்.' }
          ]
        },
        {
          title: { fr: 'Un message d’une collègue', ta: 'ஒரு சக ஊழியரின் குரல் செய்தி' },
          situation: 'உங்கள் சக ஊழியர் கிளேர் உங்கள் தொலைபேசியில் ஒரு செய்தி விட்டிருக்கிறார்.',
          sound: 'telephone',
          voices: { 'Claire': 'f2' },
          lines: [
            { who: 'Claire', fr: 'Salut Karthik, c’est Claire. Demain, la réunion commence à neuf heures et demie, pas à neuf heures.', ta: 'வணக்கம் கார்த்திக், நான் கிளேர். நாளை கூட்டம் ஒன்பதரை மணிக்குத் தொடங்கும், ஒன்பது மணிக்கு அல்ல.' },
            { who: 'Claire', fr: 'Elle est dans la salle deux, au premier étage. Apporte ton ordinateur, s’il te plaît. À demain !', ta: 'அது முதல் மாடியில், இரண்டாம் அறையில் நடக்கும். தயவுசெய்து உன் கணினியைக் கொண்டு வா. நாளை சந்திப்போம்!' }
          ],
          questions: [
            { fr: 'À quelle heure commence la réunion ?', ta: 'கூட்டம் எத்தனை மணிக்குத் தொடங்கும்?', options: ['À 9 h', 'À 9 h 30', 'À 10 h'], answer: 1, explanation: '"à neuf heures et demie, pas à neuf heures" = ஒன்பதரை மணிக்கு.' },
            { fr: 'Où est la réunion ?', ta: 'கூட்டம் எங்கே?', options: ['Salle 2, premier étage', 'Salle 1, deuxième étage', 'Au rez-de-chaussée'], answer: 0, explanation: '"dans la salle deux, au premier étage" = முதல் மாடி, இரண்டாம் அறை.' },
            { fr: 'Qu’est-ce que Karthik doit apporter ?', ta: 'கார்த்திக் என்ன கொண்டு வர வேண்டும்?', options: ['Un cahier', 'Son ordinateur', 'Des cafés'], answer: 1, explanation: '"Apporte ton ordinateur" = உன் கணினியைக் கொண்டு வா.' }
          ]
        },
        {
          title: { fr: 'L’inscription au cours de français', ta: 'பிரெஞ்சு வகுப்பில் பதிவு செய்தல்' },
          situation: 'ஒரு மொழிப் பள்ளியின் வரவேற்பறையில் ஒருவர் பதிவு செய்கிறார். உரையாடலைக் கேளுங்கள்.',
          sound: 'salle',
          voices: { 'La secrétaire': 'f', 'Ravi': 'm' },
          lines: [
            { who: 'Ravi', fr: 'Bonjour, je voudrais m’inscrire au cours de français pour débutants.', ta: 'வணக்கம், தொடக்க நிலைப் பிரெஞ்சு வகுப்பில் சேர விரும்புகிறேன்.' },
            { who: 'La secrétaire', fr: 'Bien sûr. Il y a un cours le lundi soir et un cours le samedi matin.', ta: 'நிச்சயமாக. திங்கள் மாலை ஒரு வகுப்பும் சனிக்கிழமை காலை ஒரு வகுப்பும் உள்ளன.' },
            { who: 'Ravi', fr: 'Le samedi matin, c’est parfait pour moi. C’est combien ?', ta: 'சனிக்கிழமை காலை எனக்கு மிகவும் சரி. கட்டணம் எவ்வளவு?' },
            { who: 'La secrétaire', fr: 'Cent vingt euros pour trois mois. Le premier cours, c’est le samedi quatre octobre.', ta: 'மூன்று மாதங்களுக்கு நூற்றி இருபது யூரோ. முதல் வகுப்பு அக்டோபர் நான்காம் தேதி சனிக்கிழமை.' }
          ],
          questions: [
            { fr: 'Ravi choisit quel cours ?', ta: 'ரவி எந்த வகுப்பைத் தேர்ந்தெடுக்கிறார்?', options: ['Le lundi soir', 'Le samedi matin', 'Le samedi soir'], answer: 1, explanation: '"Le samedi matin, c’est parfait pour moi" = சனிக்கிழமை காலை.' },
            { fr: 'Combien coûte le cours ?', ta: 'வகுப்புக் கட்டணம் எவ்வளவு?', options: ['20 €', '100 €', '120 €'], answer: 2, explanation: '"Cent vingt euros" = 120 யூரோ.' },
            { fr: 'Pour combien de temps ?', ta: 'எவ்வளவு காலத்துக்கு?', options: ['Un mois', 'Trois mois', 'Un an'], answer: 1, explanation: '"pour trois mois" = மூன்று மாதங்களுக்கு.' }
          ]
        }
      ]
    },
    ce: {
      exercises: [
        {
          title: { fr: 'Une offre d’emploi', ta: 'ஒரு வேலை வாய்ப்பு அறிவிப்பு' },
          situation: 'ஓர் உணவகத்தின் சன்னலில் இந்த அறிவிப்பைப் படிக்கிறீர்கள்.',
          document: {
            kind: 'Annonce',
            title: 'Restaurant La Bonne Table cherche un serveur ou une serveuse',
            paragraphs: [
              'Travail à temps partiel : 20 heures par semaine, du jeudi au dimanche, le soir.',
              'Expérience non obligatoire. Vous parlez français et un peu d’anglais.',
              'Venez avec votre CV le mardi, entre 15 h et 17 h. Demandez Marc.'
            ]
          },
          questions: [
            { fr: 'Combien d’heures par semaine ?', ta: 'வாரத்துக்கு எத்தனை மணி நேரம்?', options: ['15 heures', '17 heures', '20 heures'], answer: 2, explanation: '"20 heures par semaine" = வாரத்துக்கு இருபது மணி நேரம்.' },
            { fr: 'Il faut avoir de l’expérience ?', ta: 'முன் அனுபவம் தேவையா?', options: ['Oui', 'Non', 'Deux ans minimum'], answer: 1, explanation: '"Expérience non obligatoire" = அனுபவம் கட்டாயமில்லை.' },
            { fr: 'Quand pouvez-vous apporter votre CV ?', ta: 'உங்கள் சுயவிவரத்தை எப்போது கொண்டு வரலாம்?', options: ['Le mardi après-midi', 'Le jeudi soir', 'Le dimanche matin'], answer: 0, explanation: '"le mardi, entre 15 h et 17 h" = செவ்வாய் மதியம்.' }
          ]
        },
        {
          title: { fr: 'Un courriel de l’école de langues', ta: 'மொழிப் பள்ளியின் மின்னஞ்சல்' },
          situation: 'மொழிப் பள்ளி உங்களுக்கு இந்த மின்னஞ்சலை அனுப்பியுள்ளது.',
          document: {
            kind: 'Courriel',
            title: 'Objet : votre inscription',
            paragraphs: [
              'Bonjour madame Priya,',
              'Votre inscription au cours de français A1 est confirmée. Le cours commence le lundi 6 octobre, à 18 h, dans la salle 4.',
              'Apportez un cahier et un stylo. Le livre est donné le premier jour. Bonne journée, l’équipe de l’école Bonjour'
            ]
          },
          questions: [
            { fr: 'Quel jour commence le cours ?', ta: 'வகுப்பு எந்த நாள் தொடங்கும்?', options: ['Le lundi 6 octobre', 'Le samedi 4 octobre', 'Le lundi 18 octobre'], answer: 0, explanation: '"Le cours commence le lundi 6 octobre" = அக்டோபர் 6, திங்கள்.' },
            { fr: 'Dans quelle salle ?', ta: 'எந்த அறையில்?', options: ['Salle 1', 'Salle 4', 'Salle 18'], answer: 1, explanation: '"dans la salle 4" = நான்காம் அறை; 18 என்பது நேரம்.' },
            { fr: 'Qu’est-ce que Priya doit acheter ?', ta: 'பிரியா என்ன கொண்டு வர வேண்டும்?', options: ['Le livre', 'Un cahier et un stylo', 'Un ordinateur'], answer: 1, explanation: '"Apportez un cahier et un stylo" = குறிப்பேடும் பேனாவும். புத்தகம் முதல் நாளில் தரப்படும்.' }
          ]
        },
        {
          title: { fr: 'Le planning de la semaine', ta: 'வாரப் பணி அட்டவணை' },
          situation: 'இது உங்கள் வேலை இடத்தில் உள்ள இந்த வாரப் பணி அட்டவணை. அனிதாவின் வரிசையைப் படியுங்கள்.',
          document: {
            kind: 'Planning',
            title: 'Planning – Anita',
            paragraphs: [
              'Lundi : 7 h – 14 h. Mardi : repos. Mercredi : 7 h – 14 h.',
              'Jeudi : 14 h – 21 h. Vendredi : 14 h – 21 h. Samedi : 9 h – 13 h. Dimanche : repos.'
            ]
          },
          questions: [
            { fr: 'Quels jours Anita ne travaille pas ?', ta: 'அனிதா எந்த நாட்களில் வேலை செய்வதில்லை?', options: ['Mardi et dimanche', 'Lundi et samedi', 'Jeudi et vendredi'], answer: 0, explanation: '"repos" = ஓய்வு நாள்: செவ்வாயும் ஞாயிறும்.' },
            { fr: 'Le jeudi, elle commence à quelle heure ?', ta: 'வியாழக்கிழமை அவர் எத்தனை மணிக்குத் தொடங்குவார்?', options: ['À 7 h', 'À 9 h', 'À 14 h'], answer: 2, explanation: '"Jeudi : 14 h – 21 h" = பதினான்கு மணிக்குத் தொடங்கும்.' },
            { fr: 'Quel jour travaille-t-elle seulement le matin ?', ta: 'எந்த நாள் அவர் காலையில் மட்டும் வேலை செய்கிறார்?', options: ['Le lundi', 'Le samedi', 'Le vendredi'], answer: 1, explanation: '"Samedi : 9 h – 13 h" = சனிக்கிழமை காலை மட்டும். திங்களும் 7–14, அது மதியம் இரண்டு மணி வரை.' }
          ]
        },
        {
          title: { fr: 'Une nouvelle épicerie', ta: 'ஒரு புதிய மளிகைக் கடை' },
          situation: 'உங்கள் நகரின் இதழில் இந்தச் சிறு கட்டுரையைப் படிக்கிறீர்கள்.',
          document: {
            kind: 'Article',
            title: 'Les épices de Meena',
            paragraphs: [
              'Meena est arrivée de Jaffna il y a dix ans. Le mois dernier, elle a ouvert une épicerie rue Jean-Moulin.',
              'Dans son magasin, il y a du riz, des épices, des légumes frais et des gâteaux faits maison.',
              'L’épicerie est ouverte tous les jours, sauf le lundi, de 9 h à 20 h.'
            ]
          },
          questions: [
            { fr: 'D’où vient Meena ?', ta: 'மீனா எங்கிருந்து வந்தவர்?', options: ['De Jaffna', 'De Paris', 'De Chennai'], answer: 0, explanation: '"Meena est arrivée de Jaffna" = யாழ்ப்பாணத்திலிருந்து.' },
            { fr: 'Qu’est-ce qu’on trouve dans le magasin ?', ta: 'கடையில் என்ன கிடைக்கும்?', options: ['Des vêtements', 'Du riz et des épices', 'Des livres'], answer: 1, explanation: '"du riz, des épices, des légumes frais…" = அரிசி, மசாலாப் பொருட்கள்.' },
            { fr: 'Quel jour l’épicerie est-elle fermée ?', ta: 'கடை எந்த நாள் மூடப்பட்டிருக்கும்?', options: ['Le dimanche', 'Le lundi', 'Le samedi'], answer: 1, explanation: '"tous les jours, sauf le lundi" = திங்கள் தவிர எல்லா நாளும் திறந்திருக்கும்.' }
          ]
        }
      ]
    },
    pe: {
      tasks: [
        {
          title: { fr: 'Remplir un formulaire de candidature', ta: 'வேலை விண்ணப்பப் படிவத்தை நிரப்புதல்' },
          task: {
            ta: 'ஒரு பல்பொருள் அங்காடியில் கோடைக்கால வேலைக்கு விண்ணப்பிக்கிறீர்கள். கீழே உள்ள படிவத்தை பிரெஞ்சில் நிரப்புங்கள். கற்பனையான விவரங்களைப் பயன்படுத்தலாம்.',
            fr: 'Vous voulez travailler cet été dans un supermarché. Complétez le formulaire.'
          },
          fields: [
            { fr: 'Nom et prénom', ta: 'பெயர்' },
            { fr: 'Âge', ta: 'வயது' },
            { fr: 'Nationalité', ta: 'தேசியம்' },
            { fr: 'Langues', ta: 'மொழிகள்' },
            { fr: 'Travail actuel', ta: 'தற்போதைய வேலை' },
            { fr: 'Poste demandé', ta: 'விரும்பும் பணி' },
            { fr: 'Disponibilités', ta: 'வேலை செய்ய முடியும் நாட்கள், நேரங்கள்' },
            { fr: 'Pourquoi ce travail ? (une phrase)', ta: 'ஏன் இந்த வேலை? (ஒரு வாக்கியம்)' }
          ],
          model: {
            paragraphs: [
              'Nom et prénom : KUMAR Ravi — Âge : 24 ans — Nationalité : indienne — Langues : tamoul, anglais, français (débutant)',
              'Travail actuel : étudiant — Poste demandé : vendeur — Disponibilités : du lundi au vendredi, le matin',
              'Pourquoi ce travail ? J’aime parler avec les clients et je veux pratiquer le français.'
            ],
            ta: 'மாதிரியில் உள்ள நபர் கற்பனையானவர். படிவங்களில் "Nationalité : indienne" என்று பெண்பாலில் எழுதுவது வழக்கம், ஏனெனில் "nationalité" பெண்பால் சொல். கடைசி வரியில் ஒரு காரணத்தை ஒரு முழு வாக்கியமாக எழுதுங்கள்.'
          }
        },
        {
          title: { fr: 'Écrire au professeur', ta: 'ஆசிரியருக்கு எழுதுதல்' },
          task: {
            ta: 'அடுத்த வகுப்புக்கு உங்களால் வர முடியாது. உங்கள் பிரெஞ்சு ஆசிரியருக்கு ஒரு மின்னஞ்சல் எழுதுங்கள்: ஏன் வர முடியாது, எந்த நாள் வர முடியாது என்று சொல்லி, வீட்டுப்பாடம் பற்றிக் கேளுங்கள். மரியாதையாக எழுதுங்கள். குறைந்தது 40 சொற்கள்.',
            fr: 'Vous ne pouvez pas aller au prochain cours. Écrivez un courriel à votre professeur : expliquez pourquoi et demandez les devoirs. 40 mots minimum.'
          },
          minWords: 40,
          model: {
            paragraphs: [
              'Bonjour madame Martin,',
              'Je suis désolée, je ne peux pas venir au cours de lundi soir. Je travaille de 14 heures à 21 heures ce jour-là. Est-ce que vous pouvez m’envoyer les devoirs par courriel, s’il vous plaît ? Je vais les faire pour le cours suivant.',
              'Merci beaucoup et bonne journée. Priya'
            ],
            ta: 'ஆசிரியருக்கு எழுதும்போது "vous" பயன்படுத்துங்கள், "Bonjour madame…" என்று தொடங்கி, "Merci… bonne journée" என்று முடியுங்கள். "Je suis désolée" (பெண்), "désolé" (ஆண்).'
          }
        }
      ],
      grid: [
        { ta: 'படிவத்தின் ஒவ்வொரு புலத்தையும் சரியான வகைத் தகவலால் நிரப்பினேன்.', points: 5 },
        { ta: 'மின்னஞ்சலில் காரணம், நாள், வீட்டுப்பாடக் கோரிக்கை உள்ளன, குறைந்தது 40 சொற்கள்.', points: 6 },
        { ta: 'ஆசிரியருக்கு ஏற்ற மரியாதையான விளிப்பும் முடிவும் (vous) பயன்படுத்தினேன்.', points: 3 },
        { ta: 'வேலை, படிப்பு பற்றிய சொற்களைச் சரியாகப் பயன்படுத்தினேன்.', points: 4 },
        { ta: 'வினைகள் சரியான வடிவத்தில் உள்ளன (நிகழ்காலம், «முடியும்», «விரும்பு» போன்ற வினைகள்).', points: 4 },
        { ta: 'எழுத்துக்கூட்டல் பிழைகள் குறைவு, உச்சரிப்புக் குறிகள் சரி.', points: 3 }
      ]
    },
    po: {
      parts: [
        {
          title: { fr: 'Entretien dirigé', ta: 'வழிநடத்தப்பட்ட நேர்காணல்' },
          task: {
            ta: 'தேர்வாளர் உங்கள் வேலை அல்லது படிப்பு பற்றிக் கேள்விகள் கேட்கிறார்: என்ன செய்கிறீர்கள், எங்கே, எந்த நேரங்களில், உங்களுக்குப் பிடித்தது என்ன. ஒன்று அல்லது இரண்டு நிமிடம் பேசுங்கள்.',
            fr: 'Parlez de votre travail ou de vos études : quoi, où, quand, ce que vous aimez.'
          },
          model: [
            { fr: 'Je m’appelle Priya, j’ai vingt-sept ans et je viens de Chennai, en Inde.', ta: 'என் பெயர் பிரியா, எனக்கு இருபத்தேழு வயது, நான் இந்தியாவின் சென்னையிலிருந்து வருகிறேன்.' },
            { fr: 'Je travaille dans une boulangerie, à côté de chez moi.', ta: 'நான் என் வீட்டுக்கு அருகில் ஒரு பேக்கரியில் வேலை செய்கிறேன்.' },
            { fr: 'Je commence à six heures du matin et je finis à treize heures.', ta: 'காலை ஆறு மணிக்குத் தொடங்கி, பதின்மூன்று மணிக்கு முடிக்கிறேன்.' },
            { fr: 'J’aime mon travail parce que je parle avec beaucoup de clients. Le soir, j’étudie le français.', ta: 'நிறைய வாடிக்கையாளர்களுடன் பேசுவதால் என் வேலை எனக்குப் பிடிக்கும். மாலையில் பிரெஞ்சு படிக்கிறேன்.' }
          ]
        },
        {
          title: { fr: 'Échange d’informations', ta: 'தகவல் பரிமாற்றம்' },
          task: {
            ta: 'கீழே உள்ள ஒவ்வொரு சொல்லையும் பயன்படுத்தித் தேர்வாளரிடம் அவருடைய வேலை, படிப்பு பற்றி ஒரு கேள்வி கேளுங்கள். உதாரணம்: "Bureau ?" → "Votre bureau est où ?"',
            fr: 'Posez des questions à l’examinateur à partir des mots suivants.'
          },
          cues: ['Profession ?', 'Horaires ?', 'Collègues ?', 'Langues ?', 'Déjeuner ?', 'Vacances ?'],
          model: [
            { fr: 'Quelle est votre profession ?', ta: 'உங்கள் தொழில் என்ன?' },
            { fr: 'Vous commencez le travail à quelle heure ?', ta: 'நீங்கள் எத்தனை மணிக்கு வேலையைத் தொடங்குகிறீர்கள்?' },
            { fr: 'Vous avez beaucoup de collègues ?', ta: 'உங்களுக்கு நிறைய சக ஊழியர்கள் இருக்கிறார்களா?' },
            { fr: 'Vous parlez quelles langues ?', ta: 'நீங்கள் எந்த மொழிகள் பேசுகிறீர்கள்?' },
            { fr: 'Où est-ce que vous déjeunez ?', ta: 'நீங்கள் மதிய உணவு எங்கே சாப்பிடுகிறீர்கள்?' },
            { fr: 'Vous avez combien de semaines de vacances ?', ta: 'உங்களுக்கு எத்தனை வாரம் விடுமுறை?' }
          ]
        },
        {
          title: { fr: 'Dialogue simulé', ta: 'பாத்திரப் பயிற்சி உரையாடல்' },
          task: {
            ta: 'நீங்கள் ஒரு திரையரங்கின் சீட்டு அலுவலகத்தில் இருக்கிறீர்கள்; தேர்வாளர் ஊழியர். உங்களுக்கும் உங்கள் பிள்ளைக்கும் சீட்டுகள் வாங்குங்கள்: காட்சி நேரம், விலை கேளுங்கள், ஒரு காட்சியைத் தேர்ந்தெடுத்துப் பணம் செலுத்துங்கள்.',
            fr: 'Au cinéma, vous achetez des billets pour vous et votre enfant. Demandez les horaires et les prix, choisissez, payez.'
          },
          cues: ['Séances : 18 h et 20 h 30', 'Adulte : 10 €', 'Enfant (moins de 14 ans) : 6 €'],
          dialogue: [
            { who: 'examiner', fr: 'Bonsoir, je vous écoute.', ta: 'மாலை வணக்கம், சொல்லுங்கள்.' },
            { who: 'learner', ta: 'வணக்கம் சொல்லி, படத்துக்கு இரண்டு சீட்டுகள் வேண்டும் என்று சொல்லுங்கள்.', example: { fr: 'Bonsoir, je voudrais deux billets pour le film, s’il vous plaît.', ta: 'மாலை வணக்கம், படத்துக்கு இரண்டு சீட்டுகள் வேண்டும், தயவுசெய்து.' } },
            { who: 'examiner', fr: 'Pour quelle séance ? Il y a une séance à dix-huit heures et une à vingt heures trente.', ta: 'எந்தக் காட்சிக்கு? பதினெட்டு மணிக்கு ஒரு காட்சியும், இருபதரை மணிக்கு ஒரு காட்சியும் உள்ளன.' },
            { who: 'learner', ta: 'ஒரு காட்சியைத் தேர்ந்தெடுத்து, விலையைக் கேளுங்கள்.', example: { fr: 'La séance de dix-huit heures, s’il vous plaît. C’est combien ?', ta: 'பதினெட்டு மணிக் காட்சி, தயவுசெய்து. எவ்வளவு?' } },
            { who: 'examiner', fr: 'C’est dix euros pour un adulte et six euros pour un enfant de moins de quatorze ans.', ta: 'பெரியவருக்குப் பத்து யூரோ, பதினான்கு வயதுக்குட்பட்ட குழந்தைக்கு ஆறு யூரோ.' },
            { who: 'learner', ta: 'ஒரு பெரியவருக்கும் ஒரு குழந்தைக்கும் சீட்டு வேண்டும் என்று சொல்லி, மொத்தம் எவ்வளவு என்று கேளுங்கள்.', example: { fr: 'Alors, un adulte et un enfant. Mon fils a huit ans. Ça fait combien ?', ta: 'அப்படியானால் ஒரு பெரியவர், ஒரு குழந்தை. என் மகனுக்கு எட்டு வயது. மொத்தம் எவ்வளவு?' } },
            { who: 'examiner', fr: 'Ça fait seize euros, s’il vous plaît.', ta: 'மொத்தம் பதினாறு யூரோ, தயவுசெய்து.' },
            { who: 'learner', ta: 'பணம் கொடுத்து, நன்றி சொல்லுங்கள்.', example: { fr: 'Voilà vingt euros. Merci beaucoup !', ta: 'இதோ இருபது யூரோ. மிக்க நன்றி!' } },
            { who: 'examiner', fr: 'Et voilà quatre euros. Bon film !', ta: 'இதோ நான்கு யூரோ மீதி. படத்தை ரசியுங்கள்!' }
          ],
          model: [
            { fr: 'Bonsoir, je voudrais deux billets pour le film, s’il vous plaît.', ta: 'மாலை வணக்கம், படத்துக்கு இரண்டு சீட்டுகள் வேண்டும், தயவுசெய்து.' },
            { fr: 'La séance de dix-huit heures. C’est combien ?', ta: 'பதினெட்டு மணிக் காட்சி. எவ்வளவு?' },
            { fr: 'Un adulte et un enfant : mon fils a huit ans. Ça fait combien ? — Seize euros.', ta: 'ஒரு பெரியவர், ஒரு குழந்தை: என் மகனுக்கு எட்டு வயது. மொத்தம் எவ்வளவு? — பதினாறு யூரோ.' },
            { fr: 'Voilà vingt euros. Merci beaucoup, bonne soirée !', ta: 'இதோ இருபது யூரோ. மிக்க நன்றி, நல்ல மாலையாக அமையட்டும்!' }
          ]
        }
      ],
      grid: [
        { ta: 'என் வேலை அல்லது படிப்பு பற்றி எளிய தகவல்களைத் தெளிவாகத் தந்தேன்.', points: 5 },
        { ta: 'ஒவ்வொரு சொல்லிலிருந்தும் சரியான கேள்வியைக் கேட்டேன்.', points: 5 },
        { ta: 'சீட்டு வாங்கும் உரையாடலில் நேரம், விலை கேட்டு, தேர்ந்தெடுத்து, பணம் செலுத்தினேன்.', points: 5 },
        { ta: 'மரியாதையான வணக்கம், நன்றி சொற்களையும் மரியாதை வடிவத்தையும் (vous) பயன்படுத்தினேன்.', points: 3 },
        { ta: 'நேரங்களும் எண்களும் விலைகளும் சரியாக இருந்தன.', points: 4 },
        { ta: 'என் பேச்சைக் கேட்பவர் புரிந்துகொள்ளும்படி தெளிவாகப் பேசினேன் (பதிவைக் கேட்டுச் சரிபாருங்கள்).', points: 3 }
      ]
    }
  },
  {
    id: 4,
    title: { fr: 'La maison et la santé', ta: 'வீடும் உடல்நலமும்' },
    intro: 'இந்த நான்காவது மாதிரித் தேர்வு வீடு, உடல்நலம், அண்டை வீட்டார் பற்றியது: விமான நிலைய அறிவிப்பு, வானொலியில் வெப்பக் காலக் குறிப்புகள், வீட்டு உரிமையாளரின் தொலைபேசிச் செய்தி, இரண்டு தோழிகளின் உரையாடல்.',
    co: {
      exercises: [
        {
          title: { fr: 'Une annonce à l’aéroport', ta: 'விமான நிலையத்தில் ஓர் அறிவிப்பு' },
          situation: 'நீங்கள் உங்கள் குடும்பத்தை வழியனுப்ப விமான நிலையத்தில் இருக்கிறீர்கள். ஓர் அறிவிப்பைக் கேட்கிறீர்கள்.',
          sound: 'gare',
          voices: { 'L’annonce': 'f' },
          lines: [
            { who: 'L’annonce', fr: 'Mesdames et messieurs, les passagers du vol sept cent trente-deux à destination de Colombo sont priés de se présenter porte vingt-deux.', ta: 'பெரியோர்களே, கொழும்பு செல்லும் எழுநூற்று முப்பத்திரண்டாம் எண் விமானத்தின் பயணிகள் இருபத்திரண்டாம் வாயிலுக்கு வர வேண்டும்.' },
            { who: 'L’annonce', fr: 'L’embarquement commence à quatorze heures. Préparez votre passeport et votre carte d’embarquement. Merci.', ta: 'விமானத்தில் ஏறுதல் பதினான்கு மணிக்குத் தொடங்கும். உங்கள் கடவுச்சீட்டையும் ஏறுதல் அட்டையையும் தயாராக வைத்திருங்கள். நன்றி.' }
          ],
          questions: [
            { fr: 'Où va l’avion ?', ta: 'விமானம் எங்கே செல்கிறது?', options: ['À Colombo', 'À Chennai', 'À Londres'], answer: 0, explanation: '"à destination de Colombo" = கொழும்புக்கு.' },
            { fr: 'Les passagers vont à quelle porte ?', ta: 'பயணிகள் எந்த வாயிலுக்குப் போக வேண்டும்?', options: ['Porte 7', 'Porte 14', 'Porte 22'], answer: 2, explanation: '"porte vingt-deux" = இருபத்திரண்டாம் வாயில். 732 என்பது விமான எண்.' },
            { fr: 'Qu’est-ce qu’il faut préparer ?', ta: 'எதைத் தயாராக வைத்திருக்க வேண்டும்?', options: ['Son billet de train', 'Son passeport et sa carte d’embarquement', 'Sa valise'], answer: 1, explanation: '"Préparez votre passeport et votre carte d’embarquement" = கடவுச்சீட்டும் ஏறுதல் அட்டையும்.' }
          ]
        },
        {
          title: { fr: 'Des conseils à la radio', ta: 'வானொலியில் சில அறிவுரைகள்' },
          situation: 'இந்த வாரம் மிகவும் வெப்பமாக இருக்கிறது. வானொலியில் சில அறிவுரைகளைக் கேட்கிறீர்கள்.',
          sound: 'radio',
          voices: { 'La journaliste': 'f2' },
          lines: [
            { who: 'La journaliste', fr: 'Cette semaine, il fait très chaud : trente-cinq degrés à Paris !', ta: 'இந்த வாரம் மிகவும் வெப்பமாக இருக்கிறது: பாரிஸில் முப்பத்தைந்து டிகிரி!' },
            { who: 'La journaliste', fr: 'Buvez beaucoup d’eau et restez à l’ombre entre midi et seize heures.', ta: 'நிறைய தண்ணீர் குடியுங்கள், நண்பகல் முதல் பதினாறு மணி வரை நிழலில் இருங்கள்.' },
            { who: 'La journaliste', fr: 'Et pensez aux personnes âgées : téléphonez à vos voisins et à votre famille.', ta: 'முதியவர்களையும் நினையுங்கள்: உங்கள் அண்டை வீட்டாரையும் குடும்பத்தினரையும் தொலைபேசியில் அழையுங்கள்.' }
          ],
          questions: [
            { fr: 'Quelle température fait-il à Paris ?', ta: 'பாரிஸில் வெப்பநிலை என்ன?', options: ['25 degrés', '30 degrés', '35 degrés'], answer: 2, explanation: '"trente-cinq degrés" = 35 டிகிரி.' },
            { fr: 'Quel conseil donne la journaliste ?', ta: 'செய்தியாளர் என்ன அறிவுரை தருகிறார்?', options: ['Boire beaucoup d’eau', 'Faire du sport à midi', 'Aller à la plage'], answer: 0, explanation: '"Buvez beaucoup d’eau" = நிறைய தண்ணீர் குடியுங்கள்.' },
            { fr: 'À qui faut-il penser ?', ta: 'யாரைப் பற்றி நினைக்க வேண்டும்?', options: ['Aux enfants', 'Aux personnes âgées', 'Aux touristes'], answer: 1, explanation: '"pensez aux personnes âgées" = முதியவர்களை நினையுங்கள்.' }
          ]
        },
        {
          title: { fr: 'Un message du propriétaire', ta: 'வீட்டு உரிமையாளரின் செய்தி' },
          situation: 'உங்கள் வீட்டு உரிமையாளர் உங்கள் தொலைபேசியில் ஒரு செய்தி விட்டிருக்கிறார்.',
          sound: 'telephone',
          voices: { 'Monsieur Bernard': 'm' },
          lines: [
            { who: 'Monsieur Bernard', fr: 'Bonjour madame, c’est monsieur Bernard, votre propriétaire. Le plombier vient chez vous vendredi, à dix heures, pour réparer la douche.', ta: 'வணக்கம் அம்மா, நான் உங்கள் வீட்டு உரிமையாளர் பெர்னார். குளியலறைக் குழாயைச் சரிசெய்யக் குழாய்ப் பணியாளர் வெள்ளிக்கிழமை பத்து மணிக்கு உங்கள் வீட்டுக்கு வருவார்.' },
            { who: 'Monsieur Bernard', fr: 'Vous n’êtes pas là ? Laissez la clé à votre voisine du premier étage. Merci, bonne journée.', ta: 'நீங்கள் வீட்டில் இல்லையா? சாவியை முதல் மாடியில் உள்ள உங்கள் அண்டை வீட்டுப் பெண்ணிடம் விட்டுச் செல்லுங்கள். நன்றி, நல்ல நாளாக அமையட்டும்.' }
          ],
          questions: [
            { fr: 'Qui vient vendredi ?', ta: 'வெள்ளிக்கிழமை யார் வருவார்?', options: ['Le propriétaire', 'Le plombier', 'La voisine'], answer: 1, explanation: '"Le plombier vient chez vous vendredi" = குழாய்ப் பணியாளர்.' },
            { fr: 'Pour réparer quoi ?', ta: 'எதைச் சரிசெய்ய?', options: ['La douche', 'La porte', 'Le chauffage'], answer: 0, explanation: '"pour réparer la douche" = குளியலறைக் குழாய் (ஷவர்).' },
            { fr: 'Si vous n’êtes pas là, que faites-vous ?', ta: 'நீங்கள் வீட்டில் இல்லாவிட்டால் என்ன செய்ய வேண்டும்?', options: ['Vous téléphonez au plombier', 'Vous laissez la clé à la voisine', 'Vous changez de jour'], answer: 1, explanation: '"Laissez la clé à votre voisine" = சாவியை அண்டை வீட்டுப் பெண்ணிடம் விடுங்கள்.' }
          ]
        },
        {
          title: { fr: 'Deux amies au téléphone', ta: 'தொலைபேசியில் இரண்டு தோழிகள்' },
          situation: 'அனிதாவும் ஜூலியும் ஞாயிற்றுக்கிழமை பற்றிப் பேசுகிறார்கள். உரையாடலைக் கேளுங்கள்.',
          sound: 'telephone',
          voices: { 'Anita': 'f', 'Julie': 'f2' },
          lines: [
            { who: 'Julie', fr: 'Salut Anita ! Tu viens au parc dimanche, avec les enfants ?', ta: 'வணக்கம் அனிதா! ஞாயிறன்று பிள்ளைகளுடன் பூங்காவுக்கு வருகிறாயா?' },
            { who: 'Anita', fr: 'Dimanche matin, je travaille. L’après-midi, c’est possible ?', ta: 'ஞாயிறு காலை எனக்கு வேலை. மதியத்துக்குப் பிறகு முடியுமா?' },
            { who: 'Julie', fr: 'Oui, d’accord. Rendez-vous à quatorze heures, devant l’entrée du parc.', ta: 'சரி. பதினான்கு மணிக்கு, பூங்கா நுழைவாயிலுக்கு முன்னால் சந்திப்போம்.' },
            { who: 'Anita', fr: 'Parfait ! J’apporte le goûter et des jus de fruits.', ta: 'மிகச் சரி! நான் சிற்றுண்டியும் பழச்சாறும் கொண்டு வருகிறேன்.' }
          ],
          questions: [
            { fr: 'Pourquoi Anita ne peut pas venir le matin ?', ta: 'அனிதா ஏன் காலையில் வர முடியாது?', options: ['Elle travaille', 'Elle est malade', 'Elle va au marché'], answer: 0, explanation: '"Dimanche matin, je travaille" = அவருக்கு வேலை இருக்கிறது.' },
            { fr: 'À quelle heure est le rendez-vous ?', ta: 'சந்திப்பு எத்தனை மணிக்கு?', options: ['À 10 h', 'À 14 h', 'À 16 h'], answer: 1, explanation: '"Rendez-vous à quatorze heures" = பதினான்கு மணி, மதியம் இரண்டு மணி.' },
            { fr: 'Qu’est-ce qu’Anita apporte ?', ta: 'அனிதா என்ன கொண்டு வருவார்?', options: ['Un ballon', 'Le goûter et des jus de fruits', 'Des sandwichs'], answer: 1, explanation: '"J’apporte le goûter et des jus de fruits" = சிற்றுண்டியும் பழச்சாறும்.' }
          ]
        }
      ]
    },
    ce: {
      exercises: [
        {
          title: { fr: 'Les poubelles de l’immeuble', ta: 'கட்டடத்தின் குப்பைத் தொட்டிகள்' },
          situation: 'உங்கள் கட்டடத்தின் குப்பைத் தொட்டி அறையில் இந்த அறிவிப்பு உள்ளது.',
          document: {
            kind: 'Affiche',
            title: 'Collecte des déchets',
            paragraphs: [
              'Poubelle verte (ordures ménagères) : lundi, mercredi et vendredi.',
              'Poubelle jaune (papier, carton, plastique) : jeudi.',
              'Le verre (bouteilles, pots) : dans le conteneur de la rue, pas dans les poubelles de l’immeuble.'
            ]
          },
          questions: [
            { fr: 'Quel jour passe la poubelle jaune ?', ta: 'மஞ்சள் குப்பைத் தொட்டி எந்த நாள் எடுக்கப்படும்?', options: ['Lundi', 'Jeudi', 'Vendredi'], answer: 1, explanation: '"Poubelle jaune … : jeudi" = வியாழக்கிழமை.' },
            { fr: 'Vous avez des boîtes en carton. Où les mettez-vous ?', ta: 'உங்களிடம் அட்டைப் பெட்டிகள் உள்ளன. அவற்றை எங்கே போடுவீர்கள்?', options: ['Dans la poubelle verte', 'Dans la poubelle jaune', 'Dans le conteneur de la rue'], answer: 1, explanation: '"Poubelle jaune (papier, carton, plastique)" = மஞ்சள் தொட்டி.' },
            { fr: 'Où faut-il jeter les bouteilles en verre ?', ta: 'கண்ணாடிப் போத்தல்களை எங்கே போட வேண்டும்?', options: ['Dans la poubelle verte', 'Dans la poubelle jaune', 'Dans le conteneur de la rue'], answer: 2, explanation: '"Le verre : dans le conteneur de la rue" = தெருவில் உள்ள பெரிய கொள்கலனில்.' }
          ]
        },
        {
          title: { fr: 'Un mot de la voisine', ta: 'அண்டை வீட்டுப் பெண்ணின் குறிப்பு' },
          situation: 'உங்கள் கதவின் கீழ் இந்தக் குறிப்பைக் கண்டெடுக்கிறீர்கள்.',
          document: {
            kind: 'Mot',
            title: 'Pour madame Meena (appartement 12)',
            paragraphs: [
              'Bonjour ! Le facteur est passé ce matin. Vous n’étiez pas là, alors j’ai votre colis chez moi.',
              'Je suis à la maison ce soir après 18 h. Sonnez à l’appartement 14 ! Bonne journée, Claire'
            ]
          },
          questions: [
            { fr: 'Qu’est-ce que Claire a pour Meena ?', ta: 'கிளேரிடம் மீனாவுக்கு என்ன இருக்கிறது?', options: ['Une lettre', 'Un colis', 'Des clés'], answer: 1, explanation: '"j’ai votre colis chez moi" = உங்கள் பொதி என்னிடம் இருக்கிறது.' },
            { fr: 'Quand Meena peut-elle aller chez Claire ?', ta: 'மீனா கிளேர் வீட்டுக்கு எப்போது போகலாம்?', options: ['Ce matin', 'Ce soir après 18 h', 'Demain matin'], answer: 1, explanation: '"ce soir après 18 h" = இன்று மாலை ஆறு மணிக்குப் பிறகு.' },
            { fr: 'Claire habite dans quel appartement ?', ta: 'கிளேர் எந்த வீட்டில் வசிக்கிறார்?', options: ['Appartement 12', 'Appartement 14', 'Appartement 18'], answer: 1, explanation: '"Sonnez à l’appartement 14" = 14 ஆம் எண் வீடு. 12 என்பது மீனாவின் வீடு.' }
          ]
        },
        {
          title: { fr: 'Petites annonces de logement', ta: 'வீட்டு வாடகை விளம்பரங்கள்' },
          situation: 'இணையத்தில் மூன்று வீட்டு விளம்பரங்களைப் படிக்கிறீர்கள். ஒவ்வொருவருக்கும் ஏற்றதைத் தேர்ந்தெடுங்கள்.',
          document: {
            kind: 'Annonces',
            title: 'Appartements à louer',
            paragraphs: [
              'A – Studio de 20 m², centre-ville, près du métro. 550 € par mois.',
              'B – Appartement de 3 pièces avec jardin, quartier calme, près d’une école. 980 € par mois.',
              'C – Appartement de 2 pièces au 5e étage avec ascenseur, vue sur le parc. 760 € par mois.'
            ]
          },
          questions: [
            { fr: 'Une famille avec deux enfants cherche un logement près d’une école. Quelle annonce ?', ta: 'இரண்டு பிள்ளைகள் உள்ள ஒரு குடும்பம் பள்ளிக்கு அருகில் வீடு தேடுகிறது. எந்த விளம்பரம்?', options: ['A', 'B', 'C'], answer: 1, explanation: '"3 pièces avec jardin … près d’une école" = மூன்று அறை, தோட்டம், பள்ளிக்கு அருகில்: B.' },
            { fr: 'Un étudiant seul veut habiter près du métro. Quelle annonce ?', ta: 'தனியாக வசிக்கும் ஒரு மாணவர் மெட்ரோவுக்கு அருகில் வசிக்க விரும்புகிறார். எந்த விளம்பரம்?', options: ['A', 'B', 'C'], answer: 0, explanation: '"Studio … près du métro" = மெட்ரோவுக்கு அருகில் ஒற்றை அறை வீடு: A.' },
            { fr: 'Combien coûte l’appartement avec vue sur le parc ?', ta: 'பூங்காவைப் பார்க்கும் வீட்டின் வாடகை எவ்வளவு?', options: ['550 €', '760 €', '980 €'], answer: 1, explanation: '"vue sur le parc. 760 €" = மாதம் 760 யூரோ.' }
          ]
        },
        {
          title: { fr: 'Le jardin partagé', ta: 'பகுதியின் பொதுத் தோட்டம்' },
          situation: 'நகர இதழில் இந்தச் சிறு கட்டுரையைப் படிக்கிறீர்கள்.',
          document: {
            kind: 'Article',
            title: 'Un jardin pour tout le quartier',
            paragraphs: [
              'Depuis le printemps, le quartier des Lilas a un jardin partagé, derrière la bibliothèque.',
              'Les habitants plantent des tomates, des haricots et des fleurs. Ils se retrouvent le mercredi après-midi et le samedi matin.',
              'Vous voulez participer ? L’inscription coûte 5 € par an. Contactez l’association à la mairie.'
            ]
          },
          questions: [
            { fr: 'Où est le jardin ?', ta: 'தோட்டம் எங்கே உள்ளது?', options: ['Derrière la bibliothèque', 'Devant la mairie', 'À côté de l’école'], answer: 0, explanation: '"derrière la bibliothèque" = நூலகத்தின் பின்னால்.' },
            { fr: 'Quand les jardiniers se retrouvent-ils ?', ta: 'தோட்டக்காரர்கள் எப்போது சந்திக்கிறார்கள்?', options: ['Le lundi et le jeudi', 'Le mercredi après-midi et le samedi matin', 'Tous les jours'], answer: 1, explanation: '"le mercredi après-midi et le samedi matin" = புதன் மதியமும் சனிக் காலையும்.' },
            { fr: 'Combien coûte l’inscription ?', ta: 'பதிவுக் கட்டணம் எவ்வளவு?', options: ['Rien', '5 € par an', '5 € par mois'], answer: 1, explanation: '"5 € par an" = ஆண்டுக்கு ஐந்து யூரோ.' }
          ]
        }
      ]
    },
    pe: {
      tasks: [
        {
          title: { fr: 'Remplir un formulaire de changement d’adresse', ta: 'முகவரி மாற்றப் படிவத்தை நிரப்புதல்' },
          task: {
            ta: 'நீங்கள் புதிய வீட்டுக்குக் குடிபெயர்ந்துள்ளீர்கள். உங்கள் மருத்துவ அலுவலகத்துக்கு முகவரி மாற்றப் படிவத்தை பிரெஞ்சில் நிரப்புங்கள். கற்பனையான விவரங்களைப் பயன்படுத்தலாம்.',
            fr: 'Vous avez déménagé. Complétez le formulaire de changement d’adresse pour votre médecin.'
          },
          fields: [
            { fr: 'Nom', ta: 'குடும்பப் பெயர்' },
            { fr: 'Prénom', ta: 'முதல் பெயர்' },
            { fr: 'Date de naissance', ta: 'பிறந்த தேதி' },
            { fr: 'Ancienne adresse', ta: 'பழைய முகவரி' },
            { fr: 'Nouvelle adresse', ta: 'புதிய முகவரி' },
            { fr: 'Date du déménagement', ta: 'குடிபெயர்ந்த தேதி' },
            { fr: 'Numéro de téléphone', ta: 'தொலைபேசி எண்' },
            { fr: 'Nombre de personnes dans le foyer', ta: 'வீட்டில் உள்ள நபர்களின் எண்ணிக்கை' }
          ],
          model: {
            paragraphs: [
              'Nom : SIVA — Prénom : Meena — Date de naissance : 12 février 1990',
              'Ancienne adresse : 5, rue Victor-Hugo, 93000 Bobigny — Nouvelle adresse : 21, avenue de la Paix, 93150 Le Blanc-Mesnil',
              'Date du déménagement : 1er septembre — Téléphone : 07 00 00 00 00 — Nombre de personnes : 4'
            ],
            ta: 'மாதிரியில் உள்ள நபரும் முகவரிகளும் எண்ணும் கற்பனையானவை. மாதத்தின் முதல் நாளுக்கு "1er" (premier) என்று எழுதுங்கள்; மற்ற நாட்களுக்கு எண் மட்டும் (2, 3…).'
          }
        },
        {
          title: { fr: 'Écrire à une voisine', ta: 'அண்டை வீட்டுப் பெண்ணுக்கு எழுதுதல்' },
          task: {
            ta: 'உங்கள் அண்டை வீட்டுப் பெண் கிளேர் உங்கள் பொதியைப் பெற்று வைத்திருந்தார். அவருக்கு நன்றி சொல்லி ஒரு சிறு குறிப்பு எழுதுங்கள், அவரை உங்கள் வீட்டுக்குத் தேநீர் அருந்த அழையுங்கள் (நாள், நேரம்). குறைந்தது 40 சொற்கள்.',
            fr: 'Votre voisine Claire a gardé votre colis. Écrivez-lui un mot pour la remercier et l’inviter à prendre le thé chez vous (jour, heure). 40 mots minimum.'
          },
          minWords: 40,
          model: {
            paragraphs: [
              'Bonjour Claire,',
              'Merci beaucoup pour le colis ! C’est un cadeau de ma sœur pour mon anniversaire. Je vous invite à prendre le thé chez moi samedi, à seize heures. Je prépare des gâteaux sri-lankais. Vous pouvez venir avec votre fille, bien sûr.',
              'À samedi ! Meena (appartement 12)'
            ],
            ta: 'அண்டை வீட்டாருக்கு "vous" பயன்படுத்துவது மரியாதை. மாதிரியில்: நன்றி, ஒரு விளக்கம், அழைப்பு (நாள், நேரம்), ஒரு சிறு விவரம், முடிவு.'
          }
        }
      ],
      grid: [
        { ta: 'படிவத்தின் ஒவ்வொரு புலத்தையும் சரியான வகைத் தகவலால் நிரப்பினேன்.', points: 5 },
        { ta: 'குறிப்பில் நன்றியும் அழைப்பும் (நாள், நேரம்) உள்ளன, குறைந்தது 40 சொற்கள்.', points: 6 },
        { ta: 'அண்டை வீட்டாருக்கு ஏற்ற மரியாதையான விளிப்பும் முடிவும் பயன்படுத்தினேன்.', points: 3 },
        { ta: 'வீடு, அன்றாட வாழ்க்கை பற்றிய சொற்களைச் சரியாகப் பயன்படுத்தினேன்.', points: 4 },
        { ta: 'வினைகள் சரியான வடிவத்தில் உள்ளன (நிகழ்காலம், அழைத்தல், வருதல் போன்ற வினைகள்).', points: 4 },
        { ta: 'எழுத்துக்கூட்டல் பிழைகள் குறைவு, உச்சரிப்புக் குறிகள் சரி.', points: 3 }
      ]
    },
    po: {
      parts: [
        {
          title: { fr: 'Entretien dirigé', ta: 'வழிநடத்தப்பட்ட நேர்காணல்' },
          task: {
            ta: 'தேர்வாளர் உங்கள் அன்றாட வாழ்க்கை பற்றிக் கேள்விகள் கேட்கிறார்: காலையில் என்ன செய்கிறீர்கள், என்ன சாப்பிடுகிறீர்கள், விளையாட்டு செய்கிறீர்களா, எப்போது தூங்குகிறீர்கள். ஒன்று அல்லது இரண்டு நிமிடம் பேசுங்கள்.',
            fr: 'Parlez de votre journée : le matin, les repas, le sport, le soir.'
          },
          model: [
            { fr: 'Je m’appelle Meena, j’ai trente-six ans et j’habite à Bobigny.', ta: 'என் பெயர் மீனா, எனக்கு முப்பத்தாறு வயது, நான் பொபினியில் வசிக்கிறேன்.' },
            { fr: 'Le matin, je me lève à six heures et je prépare le petit-déjeuner pour mes enfants.', ta: 'காலையில் ஆறு மணிக்கு எழுந்து, என் பிள்ளைகளுக்குக் காலை உணவு தயாரிக்கிறேன்.' },
            { fr: 'À midi, je mange du riz et des légumes. Je n’aime pas beaucoup la viande.', ta: 'நண்பகலில் சோறும் காய்கறிகளும் சாப்பிடுகிறேன். எனக்கு இறைச்சி அவ்வளவாகப் பிடிக்காது.' },
            { fr: 'Le soir, je marche une demi-heure dans le parc. Je me couche à vingt-deux heures.', ta: 'மாலையில் பூங்காவில் அரை மணி நேரம் நடக்கிறேன். இருபத்திரண்டு மணிக்குத் தூங்கப் போகிறேன்.' }
          ]
        },
        {
          title: { fr: 'Échange d’informations', ta: 'தகவல் பரிமாற்றம்' },
          task: {
            ta: 'கீழே உள்ள ஒவ்வொரு சொல்லையும் பயன்படுத்தித் தேர்வாளரிடம் அவருடைய வீடு, அன்றாட வாழ்க்கை பற்றி ஒரு கேள்வி கேளுங்கள். உதாரணம்: "Petit-déjeuner ?" → "Qu’est-ce que vous mangez le matin ?"',
            fr: 'Posez des questions à l’examinateur à partir des mots suivants.'
          },
          cues: ['Maison ?', 'Jardin ?', 'Cuisine ?', 'Sport ?', 'Réveil ?', 'Animaux ?'],
          model: [
            { fr: 'Vous habitez dans une maison ou dans un appartement ?', ta: 'நீங்கள் தனி வீட்டில் வசிக்கிறீர்களா, அடுக்கு வீட்டிலா?' },
            { fr: 'Vous avez un jardin ?', ta: 'உங்களிடம் தோட்டம் இருக்கிறதா?' },
            { fr: 'Vous aimez faire la cuisine ?', ta: 'உங்களுக்குச் சமைக்கப் பிடிக்குமா?' },
            { fr: 'Est-ce que vous faites du sport ?', ta: 'நீங்கள் விளையாட்டு செய்கிறீர்களா?' },
            { fr: 'Vous vous levez à quelle heure ?', ta: 'நீங்கள் எத்தனை மணிக்கு எழுகிறீர்கள்?' },
            { fr: 'Vous avez un animal ?', ta: 'உங்களிடம் ஒரு செல்லப் பிராணி இருக்கிறதா?' }
          ]
        },
        {
          title: { fr: 'Dialogue simulé', ta: 'பாத்திரப் பயிற்சி உரையாடல்' },
          task: {
            ta: 'நீங்கள் ஒரு மிதிவண்டி வாடகைக் கடையில் இருக்கிறீர்கள்; தேர்வாளர் ஊழியர். ஒரு மிதிவண்டியை வாடகைக்கு எடுங்கள்: விலை கேளுங்கள், எவ்வளவு நேரம் என்று சொல்லுங்கள், தலைக்கவசம் கேளுங்கள், பணம் செலுத்துங்கள்.',
            fr: 'Vous louez un vélo. Demandez les prix, dites pour combien de temps, demandez un casque, payez.'
          },
          cues: ['1 heure : 3 €', 'La journée : 12 €', 'Casque gratuit', 'Retour avant 19 h'],
          dialogue: [
            { who: 'examiner', fr: 'Bonjour ! Vous voulez louer un vélo ?', ta: 'வணக்கம்! மிதிவண்டி வாடகைக்கு வேண்டுமா?' },
            { who: 'learner', ta: 'ஆம் என்று சொல்லி, விலையைக் கேளுங்கள்.', example: { fr: 'Oui, bonjour. C’est combien, s’il vous plaît ?', ta: 'ஆம், வணக்கம். எவ்வளவு, தயவுசெய்து?' } },
            { who: 'examiner', fr: 'C’est trois euros de l’heure ou douze euros pour la journée.', ta: 'ஒரு மணி நேரத்துக்கு மூன்று யூரோ, அல்லது நாள் முழுவதுக்கும் பன்னிரண்டு யூரோ.' },
            { who: 'learner', ta: 'எவ்வளவு நேரத்துக்கு வேண்டும் என்று சொல்லுங்கள், தலைக்கவசம் உண்டா என்று கேளுங்கள்.', example: { fr: 'Je voudrais un vélo pour la journée. Vous avez un casque ?', ta: 'நாள் முழுவதுக்கும் ஒரு மிதிவண்டி வேண்டும். தலைக்கவசம் இருக்கிறதா?' } },
            { who: 'examiner', fr: 'Oui, le casque est gratuit. Attention, il faut rapporter le vélo avant dix-neuf heures.', ta: 'ஆம், தலைக்கவசம் இலவசம். கவனியுங்கள், மிதிவண்டியைப் பத்தொன்பது மணிக்கு முன் திருப்பித் தர வேண்டும்.' },
            { who: 'learner', ta: 'புரிந்தது என்று சொல்லி, அட்டையால் செலுத்தலாமா என்று கேளுங்கள்.', example: { fr: 'D’accord, avant dix-neuf heures. Je peux payer par carte ?', ta: 'சரி, பத்தொன்பது மணிக்கு முன். அட்டையால் செலுத்தலாமா?' } },
            { who: 'examiner', fr: 'Oui, bien sûr. Voilà votre vélo et votre casque. Bonne promenade !', ta: 'ஆம், நிச்சயமாக. இதோ உங்கள் மிதிவண்டியும் தலைக்கவசமும். இனிய பயணம்!' },
            { who: 'learner', ta: 'நன்றி சொல்லி விடைபெறுங்கள்.', example: { fr: 'Merci beaucoup, à ce soir !', ta: 'மிக்க நன்றி, இன்று மாலை சந்திப்போம்!' } },
            { who: 'examiner', fr: 'Au revoir, à ce soir !', ta: 'போய் வாருங்கள், இன்று மாலை சந்திப்போம்!' }
          ],
          model: [
            { fr: 'Bonjour, je voudrais louer un vélo. C’est combien, s’il vous plaît ?', ta: 'வணக்கம், ஒரு மிதிவண்டி வாடகைக்கு வேண்டும். எவ்வளவு, தயவுசெய்து?' },
            { fr: 'Je voudrais un vélo pour la journée. Vous avez un casque ?', ta: 'நாள் முழுவதுக்கும் ஒரு மிதிவண்டி வேண்டும். தலைக்கவசம் இருக்கிறதா?' },
            { fr: 'D’accord, je rapporte le vélo avant dix-neuf heures.', ta: 'சரி, மிதிவண்டியைப் பத்தொன்பது மணிக்கு முன் திருப்பித் தருகிறேன்.' },
            { fr: 'Je peux payer par carte ? Merci beaucoup, à ce soir !', ta: 'அட்டையால் செலுத்தலாமா? மிக்க நன்றி, இன்று மாலை சந்திப்போம்!' }
          ]
        }
      ],
      grid: [
        { ta: 'என் அன்றாட வாழ்க்கை பற்றி எளிய தகவல்களைத் தெளிவாகத் தந்தேன்.', points: 5 },
        { ta: 'ஒவ்வொரு சொல்லிலிருந்தும் சரியான கேள்வியைக் கேட்டேன்.', points: 5 },
        { ta: 'வாடகை உரையாடலில் விலை கேட்டு, நேரம் சொல்லி, தலைக்கவசம் கேட்டு, பணம் செலுத்தினேன்.', points: 5 },
        { ta: 'மரியாதையான வணக்கம், நன்றி சொற்களையும் மரியாதை வடிவத்தையும் (vous) பயன்படுத்தினேன்.', points: 3 },
        { ta: 'நேரங்களும் எண்களும் விலைகளும் சரியாக இருந்தன.', points: 4 },
        { ta: 'என் பேச்சைக் கேட்பவர் புரிந்துகொள்ளும்படி தெளிவாகப் பேசினேன் (பதிவைக் கேட்டுச் சரிபாருங்கள்).', points: 3 }
      ]
    }
  },
  {
    id: 5,
    title: { fr: 'Les loisirs et les fêtes', ta: 'ஓய்வும் விழாக்களும்' },
    intro: 'இந்த ஐந்தாவது மாதிரித் தேர்வு ஓய்வு நேரத்தையும் விழாக்களையும் பற்றியது: அருங்காட்சியக அறிவிப்பு, வானொலியில் ஓர் இசை நிகழ்ச்சி, பொங்கல் அழைப்பு, விடுமுறை பற்றிய உரையாடல்.',
    co: {
      exercises: [
        {
          title: { fr: 'Une annonce au musée', ta: 'அருங்காட்சியகத்தில் ஓர் அறிவிப்பு' },
          situation: 'நீங்கள் ஓர் அருங்காட்சியகத்தைப் பார்வையிடுகிறீர்கள். ஒலிபெருக்கியில் ஓர் அறிவிப்பைக் கேட்கிறீர்கள்.',
          sound: 'magasin',
          voices: { 'L’annonce': 'm' },
          lines: [
            { who: 'L’annonce', fr: 'Mesdames et messieurs, le musée ferme dans quinze minutes. Merci de vous diriger vers la sortie.', ta: 'பெரியோர்களே, அருங்காட்சியகம் பதினைந்து நிமிடத்தில் மூடப்படும். தயவுசெய்து வெளியேறும் வழியை நோக்கிச் செல்லுங்கள்.' },
            { who: 'L’annonce', fr: 'La boutique est ouverte jusqu’à dix-huit heures. Demain, le musée est ouvert de dix heures à dix-huit heures. Merci de votre visite !', ta: 'பரிசுப் பொருள் கடை பதினெட்டு மணி வரை திறந்திருக்கும். நாளை அருங்காட்சியகம் பத்து மணி முதல் பதினெட்டு மணி வரை திறந்திருக்கும். வருகைக்கு நன்றி!' }
          ],
          questions: [
            { fr: 'Quand le musée ferme-t-il ?', ta: 'அருங்காட்சியகம் எப்போது மூடப்படும்?', options: ['Dans 5 minutes', 'Dans 15 minutes', 'Dans 50 minutes'], answer: 1, explanation: '"le musée ferme dans quinze minutes" = பதினைந்து நிமிடத்தில்.' },
            { fr: 'Jusqu’à quelle heure la boutique est-elle ouverte ?', ta: 'கடை எத்தனை மணி வரை திறந்திருக்கும்?', options: ['17 h', '18 h', '19 h'], answer: 1, explanation: '"jusqu’à dix-huit heures" = பதினெட்டு மணி வரை.' },
            { fr: 'Demain, le musée ouvre à quelle heure ?', ta: 'நாளை அருங்காட்சியகம் எத்தனை மணிக்குத் திறக்கும்?', options: ['À 8 h', 'À 10 h', 'À 12 h'], answer: 1, explanation: '"de dix heures à dix-huit heures" = பத்து மணிக்குத் திறக்கும்.' }
          ]
        },
        {
          title: { fr: 'Une émission de musique', ta: 'ஓர் இசை வானொலி நிகழ்ச்சி' },
          situation: 'வானொலியில் இன்று மாலை நிகழ்ச்சியைப் பற்றிய அறிவிப்பைக் கேட்கிறீர்கள்.',
          sound: 'radio',
          voices: { 'Le présentateur': 'm2' },
          lines: [
            { who: 'Le présentateur', fr: 'Ce soir, à vingt heures, ne manquez pas notre émission spéciale « Musiques du monde ».', ta: 'இன்று இரவு இருபது மணிக்கு, எங்கள் «உலக இசை» சிறப்பு நிகழ்ச்சியைத் தவறவிடாதீர்கள்.' },
            { who: 'Le présentateur', fr: 'Au programme : de la musique indienne, de la musique sri-lankaise et une interview d’une chanteuse tamoule.', ta: 'நிகழ்ச்சியில்: இந்திய இசை, இலங்கை இசை, ஒரு தமிழ்ப் பாடகியுடன் நேர்காணல்.' },
            { who: 'Le présentateur', fr: 'Vous pouvez gagner deux places de concert : appelez-nous pendant l’émission !', ta: 'இரண்டு இசை நிகழ்ச்சிச் சீட்டுகளை வெல்லலாம்: நிகழ்ச்சியின்போது எங்களை அழையுங்கள்!' }
          ],
          questions: [
            { fr: 'À quelle heure est l’émission ?', ta: 'நிகழ்ச்சி எத்தனை மணிக்கு?', options: ['À 18 h', 'À 20 h', 'À 22 h'], answer: 1, explanation: '"à vingt heures" = இருபது மணி, இரவு எட்டு மணி.' },
            { fr: 'Qui parle dans l’émission ?', ta: 'நிகழ்ச்சியில் யார் பேசுகிறார்?', options: ['Une chanteuse tamoule', 'Un cuisinier', 'Un professeur'], answer: 0, explanation: '"une interview d’une chanteuse tamoule" = ஒரு தமிழ்ப் பாடகியுடன் நேர்காணல்.' },
            { fr: 'Qu’est-ce qu’on peut gagner ?', ta: 'என்ன வெல்லலாம்?', options: ['Un disque', 'Deux places de concert', 'Un voyage'], answer: 1, explanation: '"gagner deux places de concert" = இரண்டு இசை நிகழ்ச்சிச் சீட்டுகள்.' }
          ]
        },
        {
          title: { fr: 'Une invitation pour Pongal', ta: 'பொங்கலுக்கு ஓர் அழைப்பு' },
          situation: 'உங்கள் தோழி மீனா உங்கள் தொலைபேசியில் ஒரு செய்தி விட்டிருக்கிறார்.',
          sound: 'telephone',
          voices: { 'Meena': 'f' },
          lines: [
            { who: 'Meena', fr: 'Coucou, c’est Meena ! Pour Pongal, on fait une fête chez moi, dimanche à midi.', ta: 'வணக்கம், நான் மீனா! பொங்கலுக்கு என் வீட்டில் ஞாயிறு நண்பகல் ஒரு விருந்து வைக்கிறோம்.' },
            { who: 'Meena', fr: 'Il y a toute la famille et des amis français. Tu peux apporter des fleurs pour le kolam ? Rappelle-moi ce soir. Bisous !', ta: 'குடும்பம் முழுவதும், சில பிரெஞ்சு நண்பர்களும் வருவார்கள். கோலத்துக்குப் பூக்கள் கொண்டு வர முடியுமா? இன்று மாலை என்னைத் திரும்ப அழை. அன்புடன்!' }
          ],
          questions: [
            { fr: 'Quelle fête Meena organise-t-elle ?', ta: 'மீனா எந்த விழாவைக் கொண்டாடுகிறார்?', options: ['Pongal', 'Un anniversaire', 'Un mariage'], answer: 0, explanation: '"Pour Pongal, on fait une fête" = பொங்கல் விருந்து.' },
            { fr: 'Quand est la fête ?', ta: 'விருந்து எப்போது?', options: ['Samedi soir', 'Dimanche à midi', 'Lundi matin'], answer: 1, explanation: '"dimanche à midi" = ஞாயிறு நண்பகல்.' },
            { fr: 'Qu’est-ce que Meena demande ?', ta: 'மீனா என்ன கேட்கிறார்?', options: ['D’apporter des fleurs', 'De préparer le riz', 'D’inviter des amis'], answer: 0, explanation: '"Tu peux apporter des fleurs pour le kolam ?" = கோலத்துக்குப் பூக்கள்.' },
            { fr: 'Quand faut-il rappeler Meena ?', ta: 'மீனாவை எப்போது திரும்ப அழைக்க வேண்டும்?', options: ['Ce soir', 'Demain matin', 'Dimanche'], answer: 0, explanation: '"Rappelle-moi ce soir" = இன்று மாலை.' }
          ]
        },
        {
          title: { fr: 'Les vacances d’été', ta: 'கோடை விடுமுறை' },
          situation: 'வேலை இடத்தில் இரண்டு சக ஊழியர்கள் விடுமுறை பற்றிப் பேசுகிறார்கள். உரையாடலைக் கேளுங்கள்.',
          sound: 'salle',
          voices: { 'Lucas': 'm', 'Selvi': 'f2' },
          lines: [
            { who: 'Lucas', fr: 'Selvi, tu pars où en vacances cet été ?', ta: 'செல்வி, இந்தக் கோடையில் விடுமுறைக்கு எங்கே போகிறாய்?' },
            { who: 'Selvi', fr: 'Je vais au Canada, à Toronto, chez ma sœur. Je pars en juillet, pour trois semaines.', ta: 'கனடாவுக்கு, டொரண்டோவில் உள்ள என் சகோதரி வீட்டுக்குப் போகிறேன். ஜூலையில், மூன்று வாரங்களுக்குப் போகிறேன்.' },
            { who: 'Lucas', fr: 'Super ! Moi, je reste en France. Je vais à la mer, en Bretagne, avec mes enfants.', ta: 'அருமை! நான் பிரான்சிலேயே இருக்கிறேன். என் பிள்ளைகளுடன் பிரெத்தாஞ் பகுதியில் கடற்கரைக்குப் போகிறேன்.' }
          ],
          questions: [
            { fr: 'Où va Selvi ?', ta: 'செல்வி எங்கே போகிறார்?', options: ['En Bretagne', 'Au Canada', 'Au Sri Lanka'], answer: 1, explanation: '"Je vais au Canada, à Toronto" = கனடாவுக்கு.' },
            { fr: 'Pour combien de temps ?', ta: 'எவ்வளவு காலத்துக்கு?', options: ['Une semaine', 'Deux semaines', 'Trois semaines'], answer: 2, explanation: '"pour trois semaines" = மூன்று வாரங்கள்.' },
            { fr: 'Et Lucas, où va-t-il ?', ta: 'லூகாஸ் எங்கே போகிறார்?', options: ['À la montagne', 'À la mer', 'Au Canada'], answer: 1, explanation: '"Je vais à la mer, en Bretagne" = கடற்கரைக்கு.' }
          ]
        }
      ]
    },
    ce: {
      exercises: [
        {
          title: { fr: 'Le programme de la fête de la musique', ta: 'இசைத் திருவிழா நிகழ்ச்சி நிரல்' },
          situation: 'நகராட்சி அலுவலகத்தில் இந்த நிகழ்ச்சி நிரலைப் படிக்கிறீர்கள்.',
          document: {
            kind: 'Programme',
            title: 'Fête de la musique – samedi 21 juin',
            paragraphs: [
              '15 h : chorale des enfants, place de l’église.',
              '18 h : musique africaine, jardin public.',
              '20 h 30 : grand concert de rock, devant la mairie. Tous les concerts sont gratuits.'
            ]
          },
          questions: [
            { fr: 'À quelle heure chantent les enfants ?', ta: 'குழந்தைகள் எத்தனை மணிக்குப் பாடுகிறார்கள்?', options: ['À 15 h', 'À 18 h', 'À 20 h 30'], answer: 0, explanation: '"15 h : chorale des enfants" = மதியம் மூன்று மணி.' },
            { fr: 'Où est le concert de rock ?', ta: 'ராக் இசை நிகழ்ச்சி எங்கே?', options: ['Place de l’église', 'Au jardin public', 'Devant la mairie'], answer: 2, explanation: '"grand concert de rock, devant la mairie" = நகராட்சி அலுவலகத்தின் முன்.' },
            { fr: 'Combien coûtent les concerts ?', ta: 'இசை நிகழ்ச்சிகளுக்கு எவ்வளவு கட்டணம்?', options: ['Rien', '15 €', '21 €'], answer: 0, explanation: '"Tous les concerts sont gratuits" = எல்லாம் இலவசம்.' }
          ]
        },
        {
          title: { fr: 'Une carte postale', ta: 'ஓர் அஞ்சல் அட்டை' },
          situation: 'உங்கள் நண்பர் விடுமுறையிலிருந்து உங்களுக்கு இந்த அஞ்சல் அட்டையை அனுப்பியுள்ளார்.',
          document: {
            kind: 'Carte postale',
            title: 'Nice, le 10 août',
            paragraphs: [
              'Bonjour Anita !',
              'Je suis à Nice avec ma famille pour une semaine. Il fait beau et chaud. Le matin, nous allons à la plage ; l’après-midi, nous visitons la vieille ville.',
              'La cuisine est très bonne, mais les restaurants sont chers ! Je rentre samedi. Grosses bises, Karthik'
            ]
          },
          questions: [
            { fr: 'Où est Karthik ?', ta: 'கார்த்திக் எங்கே இருக்கிறார்?', options: ['À Paris', 'À Nice', 'À Lille'], answer: 1, explanation: '"Je suis à Nice" = நீஸ் நகரில்.' },
            { fr: 'Qu’est-ce qu’il fait le matin ?', ta: 'காலையில் அவர் என்ன செய்கிறார்?', options: ['Il visite la ville', 'Il va à la plage', 'Il travaille'], answer: 1, explanation: '"Le matin, nous allons à la plage" = காலையில் கடற்கரைக்குப் போகிறார்கள்.' },
            { fr: 'Qu’est-ce qui n’est pas bien, pour Karthik ?', ta: 'கார்த்திக்குக்கு எது சரியில்லை?', options: ['Le temps', 'La cuisine', 'Les prix des restaurants'], answer: 2, explanation: '"les restaurants sont chers" = உணவகங்கள் விலை அதிகம்.' }
          ]
        },
        {
          title: { fr: 'Les activités du centre social', ta: 'சமூக மையத்தின் செயல்பாடுகள்' },
          situation: 'உங்கள் பகுதியின் சமூக மையத்தின் விளம்பரத் தாளைப் படிக்கிறீர்கள். ஒவ்வொருவருக்கும் ஏற்ற செயல்பாட்டைத் தேர்ந்தெடுங்கள்.',
          document: {
            kind: 'Dépliant',
            title: 'Centre social des Lilas – activités',
            paragraphs: [
              'A – Yoga pour adultes : mardi, 19 h – 20 h. 30 € par trimestre.',
              'B – Atelier cuisine du monde : samedi, 10 h – 12 h. 5 € par atelier.',
              'C – Football pour les 8–12 ans : mercredi, 14 h – 16 h. Gratuit.'
            ]
          },
          questions: [
            { fr: 'Votre fils a dix ans et aime le sport. Quelle activité ?', ta: 'உங்கள் மகனுக்குப் பத்து வயது, அவனுக்கு விளையாட்டு பிடிக்கும். எந்தச் செயல்பாடு?', options: ['A', 'B', 'C'], answer: 2, explanation: '"Football pour les 8–12 ans" = 8 முதல் 12 வயதுக் குழந்தைகளுக்குக் கால்பந்து: C.' },
            { fr: 'Vous voulez apprendre des recettes d’autres pays. Quelle activité ?', ta: 'பிற நாடுகளின் சமையல் முறைகளைக் கற்க விரும்புகிறீர்கள். எந்தச் செயல்பாடு?', options: ['A', 'B', 'C'], answer: 1, explanation: '"Atelier cuisine du monde" = உலக உணவுச் சமையல் பயிற்சி: B.' },
            { fr: 'Le yoga a lieu quel jour ?', ta: 'யோகா எந்த நாள்?', options: ['Le mardi', 'Le mercredi', 'Le samedi'], answer: 0, explanation: '"Yoga pour adultes : mardi" = செவ்வாய்க்கிழமை.' }
          ]
        },
        {
          title: { fr: 'Une recette facile', ta: 'ஓர் எளிய சமையல் குறிப்பு' },
          situation: 'ஒரு சமையல் இதழில் இந்தக் குறிப்பைப் படிக்கிறீர்கள்.',
          document: {
            kind: 'Recette',
            title: 'Le pongal sucré (pour 4 personnes)',
            paragraphs: [
              'Ingrédients : 200 g de riz, 100 g de lentilles, 250 g de sucre de palme, du lait, du beurre clarifié et des noix de cajou.',
              'Faites cuire le riz et les lentilles dans le lait pendant 30 minutes. Ajoutez le sucre et mélangez.',
              'Faites dorer les noix de cajou dans le beurre et mettez-les sur le pongal. Servez chaud.'
            ]
          },
          questions: [
            { fr: 'Pour combien de personnes est la recette ?', ta: 'இந்தக் குறிப்பு எத்தனை பேருக்கு?', options: ['2', '4', '6'], answer: 1, explanation: '"pour 4 personnes" = நான்கு பேருக்கு.' },
            { fr: 'Combien de temps faut-il cuire le riz ?', ta: 'அரிசியை எவ்வளவு நேரம் வேக வைக்க வேண்டும்?', options: ['10 minutes', '20 minutes', '30 minutes'], answer: 2, explanation: '"pendant 30 minutes" = முப்பது நிமிடம்.' },
            { fr: 'Qu’est-ce qu’on met sur le pongal à la fin ?', ta: 'கடைசியில் பொங்கலின் மேல் எதை வைக்கிறோம்?', options: ['Du sucre', 'Des noix de cajou', 'Du lait'], answer: 1, explanation: '"Faites dorer les noix de cajou … mettez-les sur le pongal" = முந்திரிப் பருப்பு.' }
          ]
        }
      ]
    },
    pe: {
      tasks: [
        {
          title: { fr: 'S’inscrire à une sortie', ta: 'ஒரு சுற்றுலாவுக்குப் பதிவு செய்தல்' },
          task: {
            ta: 'உங்கள் பகுதியின் சமூக மையம் கடற்கரைக்கு ஒரு நாள் சுற்றுலா ஏற்பாடு செய்கிறது. கீழே உள்ள பதிவுப் படிவத்தை பிரெஞ்சில் நிரப்புங்கள். கற்பனையான விவரங்களைப் பயன்படுத்தலாம்.',
            fr: 'Le centre social organise une journée à la mer. Complétez la fiche d’inscription.'
          },
          fields: [
            { fr: 'Nom', ta: 'குடும்பப் பெயர்' },
            { fr: 'Prénom', ta: 'முதல் பெயர்' },
            { fr: 'Âge', ta: 'வயது' },
            { fr: 'Téléphone', ta: 'தொலைபேசி' },
            { fr: 'Nombre d’adultes', ta: 'பெரியவர்களின் எண்ணிக்கை' },
            { fr: 'Nombre d’enfants et âge', ta: 'குழந்தைகளின் எண்ணிக்கையும் வயதும்' },
            { fr: 'Repas : avec ou sans viande ?', ta: 'உணவு: இறைச்சியுடனா, இறைச்சி இல்லாமலா?' },
            { fr: 'Activité préférée à la plage', ta: 'கடற்கரையில் பிடித்த செயல்பாடு' }
          ],
          model: {
            paragraphs: [
              'Nom : RAVI — Prénom : Selvi — Âge : 34 ans — Téléphone : 06 00 00 00 00',
              'Nombre d’adultes : 2 — Nombre d’enfants : 2 (6 ans et 9 ans) — Repas : sans viande',
              'Activité préférée à la plage : nager et jouer au ballon avec les enfants'
            ],
            ta: 'மாதிரியில் உள்ள நபரும் எண்ணும் கற்பனையானவை. வயதுக்கு "ans" சேர்க்கவும் (34 ans). "sans viande" = இறைச்சி இல்லாமல், சைவ உணவுக்கு.'
          }
        },
        {
          title: { fr: 'Écrire une carte postale', ta: 'ஓர் அஞ்சல் அட்டை எழுதுதல்' },
          task: {
            ta: 'நீங்கள் விடுமுறையில் இருக்கிறீர்கள். ஒரு பிரெஞ்சு நண்பருக்கு அஞ்சல் அட்டை எழுதுங்கள்: நீங்கள் எங்கே இருக்கிறீர்கள், யாருடன், வானிலை எப்படி, என்ன செய்கிறீர்கள், எப்போது திரும்புவீர்கள் என்று சொல்லுங்கள். குறைந்தது 40 சொற்கள்.',
            fr: 'Vous êtes en vacances. Écrivez une carte postale à un ami français : où, avec qui, le temps, vos activités, votre retour. 40 mots minimum.'
          },
          minWords: 40,
          model: {
            paragraphs: [
              'Salut Thomas !',
              'Je suis en vacances à La Rochelle avec mon mari et mes enfants. Il fait beau, mais il y a du vent. Le matin, nous faisons du vélo et l’après-midi, nous allons à la plage. Les enfants adorent l’aquarium ! Je rentre dimanche soir.',
              'Bises, Selvi'
            ],
            ta: 'அஞ்சல் அட்டையில் இடம், உடன் வந்தவர்கள், வானிலை (il fait beau, il y a du vent), செயல்பாடுகள், திரும்பும் நாள். நண்பருக்கு "Salut" / "Bises".'
          }
        }
      ],
      grid: [
        { ta: 'படிவத்தின் ஒவ்வொரு புலத்தையும் சரியான வகைத் தகவலால் நிரப்பினேன்.', points: 5 },
        { ta: 'அஞ்சல் அட்டையில் இடம், வானிலை, செயல்பாடுகள், திரும்பும் நாள் உள்ளன, குறைந்தது 40 சொற்கள்.', points: 6 },
        { ta: 'விளிப்பும் முடிவும் நண்பருக்கு ஏற்றவை (Salut… / Bises).', points: 3 },
        { ta: 'ஓய்வு, வானிலை பற்றிய சொற்களைச் சரியாகப் பயன்படுத்தினேன்.', points: 4 },
        { ta: 'வினைகள் சரியான வடிவத்தில் உள்ளன (நிகழ்காலம், வானிலை சொல்லும் தொடர்கள்).', points: 4 },
        { ta: 'எழுத்துக்கூட்டல் பிழைகள் குறைவு, உச்சரிப்புக் குறிகள் சரி.', points: 3 }
      ]
    },
    po: {
      parts: [
        {
          title: { fr: 'Entretien dirigé', ta: 'வழிநடத்தப்பட்ட நேர்காணல்' },
          task: {
            ta: 'தேர்வாளர் உங்கள் ஓய்வு நேரம் பற்றிக் கேள்விகள் கேட்கிறார்: உங்களுக்குப் பிடித்தவை, வார இறுதியில் என்ன செய்கிறீர்கள், உங்களுக்குப் பிடித்த விழா. ஒன்று அல்லது இரண்டு நிமிடம் பேசுங்கள்.',
            fr: 'Parlez de vos loisirs, de votre week-end et de votre fête préférée.'
          },
          model: [
            { fr: 'Je m’appelle Selvi, j’ai trente-quatre ans et je suis mariée.', ta: 'என் பெயர் செல்வி, எனக்கு முப்பத்து நான்கு வயது, எனக்குத் திருமணமாகிவிட்டது.' },
            { fr: 'J’aime beaucoup la musique et la danse. Je danse le bharatanatyam depuis l’enfance.', ta: 'எனக்கு இசையும் நடனமும் மிகவும் பிடிக்கும். சிறு வயது முதல் பரதநாட்டியம் ஆடுகிறேன்.' },
            { fr: 'Le week-end, je vais au marché et je cuisine avec mes enfants.', ta: 'வார இறுதியில் சந்தைக்குப் போய், என் பிள்ளைகளுடன் சமைக்கிறேன்.' },
            { fr: 'Ma fête préférée, c’est Pongal : on prépare le riz sucré et on fait un kolam devant la maison.', ta: 'எனக்குப் பிடித்த விழா பொங்கல்: இனிப்புப் பொங்கல் செய்து, வீட்டின் முன் கோலம் போடுவோம்.' }
          ]
        },
        {
          title: { fr: 'Échange d’informations', ta: 'தகவல் பரிமாற்றம்' },
          task: {
            ta: 'கீழே உள்ள ஒவ்வொரு சொல்லையும் பயன்படுத்தித் தேர்வாளரிடம் அவருடைய ஓய்வு நேரம் பற்றி ஒரு கேள்வி கேளுங்கள். உதாரணம்: "Cinéma ?" → "Vous allez souvent au cinéma ?"',
            fr: 'Posez des questions à l’examinateur à partir des mots suivants.'
          },
          cues: ['Musique ?', 'Livres ?', 'Fête ?', 'Voyage ?', 'Télévision ?', 'Danse ?'],
          model: [
            { fr: 'Quelle musique est-ce que vous aimez ?', ta: 'உங்களுக்கு எந்த இசை பிடிக்கும்?' },
            { fr: 'Vous lisez des livres ?', ta: 'நீங்கள் புத்தகங்கள் படிப்பீர்களா?' },
            { fr: 'Quelle est votre fête préférée ?', ta: 'உங்களுக்குப் பிடித்த விழா எது?' },
            { fr: 'Vous aimez voyager ?', ta: 'உங்களுக்குப் பயணம் செய்யப் பிடிக்குமா?' },
            { fr: 'Vous regardez la télévision le soir ?', ta: 'மாலையில் நீங்கள் தொலைக்காட்சி பார்ப்பீர்களா?' },
            { fr: 'Est-ce que vous savez danser ?', ta: 'உங்களுக்கு நடனமாடத் தெரியுமா?' }
          ]
        },
        {
          title: { fr: 'Dialogue simulé', ta: 'பாத்திரப் பயிற்சி உரையாடல்' },
          task: {
            ta: 'நீங்கள் ஓர் உணவகத்தைத் தொலைபேசியில் அழைக்கிறீர்கள்; தேர்வாளர் உணவக ஊழியர். சனிக்கிழமை மாலைக்கு நான்கு பேருக்கு ஓர் இருக்கையை முன்பதிவு செய்யுங்கள்: நேரம், சைவ உணவு பற்றிக் கேளுங்கள், உங்கள் பெயரைச் சொல்லுங்கள்.',
            fr: 'Vous téléphonez au restaurant pour réserver une table pour 4 personnes samedi soir. Demandez l’heure possible et un plat végétarien, donnez votre nom.'
          },
          cues: ['Samedi : tables libres à 19 h et à 21 h', 'Plats végétariens : oui', 'Réservation au nom de…'],
          dialogue: [
            { who: 'examiner', fr: 'Restaurant Le Jardin, bonjour !', ta: 'லெ ஜார்தேன் உணவகம், வணக்கம்!' },
            { who: 'learner', ta: 'வணக்கம் சொல்லி, சனிக்கிழமை மாலைக்கு நான்கு பேருக்கு ஓர் இருக்கை வேண்டும் என்று சொல்லுங்கள்.', example: { fr: 'Bonjour, je voudrais réserver une table pour quatre personnes, samedi soir.', ta: 'வணக்கம், சனிக்கிழமை மாலைக்கு நான்கு பேருக்கு ஓர் இருக்கையை முன்பதிவு செய்ய விரும்புகிறேன்.' } },
            { who: 'examiner', fr: 'Samedi, j’ai une table à dix-neuf heures ou à vingt et une heures.', ta: 'சனிக்கிழமை பத்தொன்பது மணிக்கோ இருபத்தொரு மணிக்கோ ஓர் இருக்கை உள்ளது.' },
            { who: 'learner', ta: 'ஒரு நேரத்தைத் தேர்ந்தெடுத்து, சைவ உணவு உண்டா என்று கேளுங்கள்.', example: { fr: 'Dix-neuf heures, c’est parfait. Vous avez des plats végétariens ?', ta: 'பத்தொன்பது மணி மிகச் சரி. உங்களிடம் சைவ உணவுகள் உள்ளனவா?' } },
            { who: 'examiner', fr: 'Oui, nous avons trois plats végétariens. C’est à quel nom ?', ta: 'ஆம், எங்களிடம் மூன்று சைவ உணவுகள் உள்ளன. எந்தப் பெயரில்?' },
            { who: 'learner', ta: 'உங்கள் பெயரைச் சொல்லி, எழுத்துக்கூட்டிச் சொல்லுங்கள்.', example: { fr: 'Au nom de Selvi. Je l’épelle : S-E-L-V-I.', ta: 'செல்வி என்ற பெயரில். எழுத்துக்கூட்டிச் சொல்கிறேன்: S-E-L-V-I.' } },
            { who: 'examiner', fr: 'Très bien, madame. Une table pour quatre, samedi à dix-neuf heures.', ta: 'சரி அம்மா. சனிக்கிழமை பத்தொன்பது மணிக்கு நான்கு பேருக்கு ஓர் இருக்கை.' },
            { who: 'learner', ta: 'நன்றி சொல்லி விடைபெறுங்கள்.', example: { fr: 'Merci beaucoup. À samedi, au revoir !', ta: 'மிக்க நன்றி. சனிக்கிழமை சந்திப்போம், போய் வருகிறேன்!' } },
            { who: 'examiner', fr: 'Au revoir, madame, à samedi !', ta: 'போய் வாருங்கள் அம்மா, சனிக்கிழமை சந்திப்போம்!' }
          ],
          model: [
            { fr: 'Bonjour, je voudrais réserver une table pour quatre personnes, samedi soir.', ta: 'வணக்கம், சனிக்கிழமை மாலைக்கு நான்கு பேருக்கு ஓர் இருக்கையை முன்பதிவு செய்ய விரும்புகிறேன்.' },
            { fr: 'Dix-neuf heures, c’est parfait. Vous avez des plats végétariens ?', ta: 'பத்தொன்பது மணி மிகச் சரி. உங்களிடம் சைவ உணவுகள் உள்ளனவா?' },
            { fr: 'Au nom de Selvi. Je l’épelle : S-E-L-V-I.', ta: 'செல்வி என்ற பெயரில். எழுத்துக்கூட்டிச் சொல்கிறேன்: S-E-L-V-I.' },
            { fr: 'Merci beaucoup. À samedi, au revoir !', ta: 'மிக்க நன்றி. சனிக்கிழமை சந்திப்போம், போய் வருகிறேன்!' }
          ]
        }
      ],
      grid: [
        { ta: 'என் ஓய்வு நேரம், விருப்பங்கள் பற்றி எளிய தகவல்களைத் தெளிவாகத் தந்தேன்.', points: 5 },
        { ta: 'ஒவ்வொரு சொல்லிலிருந்தும் சரியான கேள்வியைக் கேட்டேன்.', points: 5 },
        { ta: 'முன்பதிவு உரையாடலில் நாள், நேரம், நபர்கள், பெயர் சொல்லி, சைவ உணவு பற்றிக் கேட்டேன்.', points: 5 },
        { ta: 'மரியாதையான வணக்கம், நன்றி சொற்களையும் மரியாதை வடிவத்தையும் (vous) பயன்படுத்தினேன்.', points: 3 },
        { ta: 'நேரங்களும் எண்களும் பெயர் எழுத்துகளும் சரியாக இருந்தன.', points: 4 },
        { ta: 'என் பேச்சைக் கேட்பவர் புரிந்துகொள்ளும்படி தெளிவாகப் பேசினேன் (பதிவைக் கேட்டுச் சரிபாருங்கள்).', points: 3 }
      ]
    }
  }
];

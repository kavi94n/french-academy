// Examen blanc B1 n° 5 « type DELF ». BROUILLON : à faire relire par un enseignant de FLE tamoulophone.
// Sujet ORIGINAL rédigé pour l'application, pas un sujet officiel. Format : voir ../../exam-catalog.js.
export default {
  id: 5,
  title: { fr: 'Culture et vie de quartier', ta: 'பண்பாடும் பகுதி வாழ்க்கையும்' },
  intro: 'இந்த ஐந்தாவது மாதிரித் தேர்வு பண்பாடு, ஓய்வு நேரம், கல்வி, பகுதி வாழ்க்கை ஆகிய தலைப்புகளைச் சுற்றி அமைந்துள்ளது. இது இந்தத் தொடரின் கடைசித் தேர்வு: உண்மையான தேர்வு நாளைப் போலவே, இடைவேளை இல்லாமல் செய்து பாருங்கள்.',
  co: {
    exercises: [
      {
        title: { fr: 'Un message du théâtre', ta: 'நாடக அரங்கின் செய்தி' },
        situation: 'நீங்கள் ஒரு நாடகத்துக்குச் சீட்டுகள் வாங்கியிருந்தீர்கள். அரங்கம் உங்களுக்கு இந்தச் செய்தியை விட்டுள்ளது.',
        sound: 'telephone',
        voices: { 'L’employée': 'f' },
        lines: [
          { who: 'L’employée', fr: 'Bonjour, ici le théâtre de la Ville. Suite à un problème technique dans la grande salle, la représentation de samedi soir est déplacée au dimanche après-midi, à quinze heures.', ta: 'வணக்கம், இது நகர நாடக அரங்கம். பெரிய அரங்கில் தொழில்நுட்பக் கோளாறு ஏற்பட்டதால், சனி இரவு நிகழ்ச்சி ஞாயிறு மதியம் மூன்று மணிக்கு மாற்றப்பட்டுள்ளது.' },
          { who: 'L’employée', fr: 'Vos billets restent valables. Si vous ne pouvez pas venir dimanche, nous vous remboursons intégralement, à condition de nous prévenir avant vendredi midi.', ta: 'உங்கள் சீட்டுகள் செல்லுபடியாகும். ஞாயிறு வர முடியாவிட்டால், வெள்ளி மதியத்துக்கு முன் தெரிவித்தால் முழுப் பணத்தையும் திருப்பித் தருவோம்.' },
          { who: 'L’employée', fr: 'Pour vous excuser de ce changement, une boisson vous sera offerte au bar du théâtre.', ta: 'இந்த மாற்றத்துக்கு மன்னிப்பாக, அரங்கின் சிற்றுண்டிக் கூடத்தில் உங்களுக்கு ஒரு பானம் இலவசமாக வழங்கப்படும்.' }
        ],
        questions: [
          { fr: 'Pourquoi la représentation est-elle déplacée ?', ta: 'நிகழ்ச்சி ஏன் மாற்றப்பட்டது?', options: ['Un acteur est malade', 'Il y a un problème technique', 'Il y a une grève'], answer: 1, explanation: '"Suite à un problème technique" = தொழில்நுட்பக் கோளாறு.' },
          { fr: 'Que faut-il faire pour être remboursé ?', ta: 'பணம் திரும்பப் பெற என்ன செய்ய வேண்டும்?', options: ['Prévenir avant vendredi midi', 'Venir au théâtre dimanche', 'Envoyer les billets par courrier'], answer: 0, explanation: '"à condition de nous prévenir avant vendredi midi" = வெள்ளி மதியத்துக்கு முன் தெரிவிக்க வேண்டும்.' },
          { fr: 'Qu’est-ce que le théâtre offre ?', ta: 'அரங்கம் என்ன இலவசமாகக் கொடுக்கிறது?', options: ['Un autre spectacle', 'Une boisson au bar', 'Un programme'], answer: 1, explanation: '"une boisson vous sera offerte au bar" = ஒரு பானம்.' }
        ]
      },
      {
        title: { fr: 'Une réunion de parents', ta: 'பெற்றோர் கூட்டம்' },
        situation: 'பள்ளியில் ஒரு ஆசிரியையும் ஒரு தந்தையும் ஒரு கல்விப் பயணம் பற்றிப் பேசுகிறார்கள்.',
        sound: 'salle',
        voices: { 'La professeure': 'f', 'M. Sivakumar': 'm' },
        lines: [
          { who: 'La professeure', fr: 'Monsieur Sivakumar, merci d’être venu. Je voulais vous parler du voyage scolaire en Angleterre, au mois de mai.', ta: 'திரு. சிவகுமார், வந்ததற்கு நன்றி. மே மாதம் இங்கிலாந்துக்கான பள்ளிப் பயணம் பற்றி உங்களிடம் பேச விரும்பினேன்.' },
          { who: 'M. Sivakumar', fr: 'Oui, mon fils en parle tous les jours. Mais quatre cent cinquante euros, c’est beaucoup pour nous en ce moment.', ta: 'ஆம், என் மகன் தினமும் அதைப் பற்றிப் பேசுகிறான். ஆனால் நானூற்று ஐம்பது யூரோ இப்போது எங்களுக்கு அதிகம்.' },
          { who: 'La professeure', fr: 'Je comprends. Sachez que le collège peut payer une partie du voyage pour les familles qui en ont besoin. Et vous pouvez aussi payer en trois fois.', ta: 'புரிகிறது. தேவைப்படும் குடும்பங்களுக்குப் பள்ளி பயணச் செலவில் ஒரு பகுதியைச் செலுத்தலாம் என்பதை அறிந்துகொள்ளுங்கள். மூன்று தவணைகளிலும் செலுத்தலாம்.' },
          { who: 'M. Sivakumar', fr: 'Ah, je ne savais pas. Qu’est-ce que je dois faire ?', ta: 'ஓ, எனக்குத் தெரியாது. நான் என்ன செய்ய வேண்டும்?' },
          { who: 'La professeure', fr: 'Il faut remplir ce dossier et le rendre à l’assistante sociale avant le quinze février, avec votre dernier avis d’imposition.', ta: 'இந்தக் கோப்பை நிரப்பி, உங்கள் கடைசி வரி அறிவிப்புடன், பிப்ரவரி பதினைந்துக்கு முன் சமூகநல உதவியாளரிடம் கொடுக்க வேண்டும்.' }
        ],
        questions: [
          { fr: 'Où va le voyage scolaire ?', ta: 'பள்ளிப் பயணம் எங்கே?', options: ['En Espagne', 'En Angleterre', 'En Allemagne'], answer: 1, explanation: '"le voyage scolaire en Angleterre" = இங்கிலாந்து.' },
          { fr: 'Quel est le problème de M. Sivakumar ?', ta: 'திரு. சிவகுமாரின் பிரச்சினை என்ன?', options: ['Son fils ne veut pas partir', 'Le voyage est cher pour sa famille', 'Il n’a pas de passeport pour son fils'], answer: 1, explanation: '"quatre cent cinquante euros, c’est beaucoup pour nous" = குடும்பத்துக்கு விலை அதிகம்.' },
          { fr: 'Quelles solutions propose la professeure ?', ta: 'ஆசிரியை என்ன தீர்வுகளை முன்மொழிகிறார்?', options: ['Une aide du collège et un paiement en trois fois', 'Un voyage plus court', 'Un travail pour le fils'], answer: 0, explanation: 'பள்ளியின் உதவி, மூன்று தவணைகளில் செலுத்துதல்.' },
          { fr: 'Avant quelle date faut-il rendre le dossier ?', ta: 'எந்தத் தேதிக்கு முன் கோப்பைக் கொடுக்க வேண்டும்?', options: ['Le 5 février', 'Le 15 février', 'Le 15 mai'], answer: 1, explanation: '"avant le quinze février" = பிப்ரவரி 15க்கு முன்.' }
        ]
      },
      {
        title: { fr: 'Interview : une bibliothèque de rue', ta: 'நேர்காணல்: ஒரு தெரு நூலகம்' },
        situation: 'வானொலியில், தன் தெருவில் ஒரு சிறு நூலகத்தை உருவாக்கிய ஒருவரை ஒரு பத்திரிகையாளர் நேர்காணல் செய்கிறார்.',
        sound: 'radio',
        voices: { 'Le journaliste': 'm2', Élise: 'f2' },
        lines: [
          { who: 'Le journaliste', fr: 'Élise, vous avez installé une boîte à livres au coin de votre rue. Comment ça fonctionne ?', ta: 'எலீஸ், உங்கள் தெருவின் முனையில் ஒரு புத்தகப் பெட்டியை வைத்துள்ளீர்கள். அது எப்படி இயங்குகிறது?' },
          { who: 'Élise', fr: 'C’est très simple : chacun peut prendre un livre gratuitement, et en déposer un autre s’il le souhaite. Il n’y a pas d’inscription, pas de date de retour.', ta: 'மிக எளிது: எவரும் இலவசமாக ஒரு புத்தகத்தை எடுக்கலாம், விரும்பினால் வேறொன்றை வைக்கலாம். பதிவு இல்லை, திருப்பித் தர வேண்டிய தேதியும் இல்லை.' },
          { who: 'Le journaliste', fr: 'Vous n’aviez pas peur que les livres disparaissent ?', ta: 'புத்தகங்கள் காணாமல் போகும் என்று பயப்படவில்லையா?' },
          { who: 'Élise', fr: 'Un peu, au début. Mais en réalité, la boîte est toujours pleine. Il y a même des livres en arabe, en portugais et en tamoul, parce que le quartier est très mélangé.', ta: 'தொடக்கத்தில் கொஞ்சம். ஆனால் உண்மையில் பெட்டி எப்போதும் நிரம்பியுள்ளது. பகுதி பல பண்பாடுகள் கலந்தது என்பதால், அரபு, போர்த்துகீசிய, தமிழ்ப் புத்தகங்களும் உள்ளன.' },
          { who: 'Élise', fr: 'Et surtout, les voisins se parlent davantage. Devant la boîte, on discute de ce qu’on a lu. C’est devenu un lieu de rencontre.', ta: 'முக்கியமாக, அண்டை வீட்டார் அதிகமாகப் பேசிக்கொள்கிறார்கள். பெட்டியின் முன், படித்தவற்றைப் பற்றி உரையாடுகிறார்கள். அது ஒரு சந்திப்பு இடமாகிவிட்டது.' }
        ],
        questions: [
          { fr: 'Comment fonctionne la boîte à livres ?', ta: 'புத்தகப் பெட்டி எப்படி இயங்குகிறது?', options: ['Il faut s’inscrire à la mairie', 'On prend un livre gratuitement et on peut en déposer un', 'On paie un euro par livre'], answer: 1, explanation: 'இலவசமாக எடுக்கலாம், விரும்பினால் வேறொன்றை வைக்கலாம்; பதிவு இல்லை.' },
          { fr: 'De quoi Élise avait-elle peur au début ?', ta: 'தொடக்கத்தில் எலீஸ் எதற்குப் பயந்தார்?', options: ['Que personne ne vienne', 'Que les livres disparaissent', 'Que la boîte soit cassée'], answer: 1, explanation: 'புத்தகங்கள் காணாமல் போகும் என்று கொஞ்சம் பயந்தார்.' },
          { fr: 'Pourquoi trouve-t-on des livres en plusieurs langues ?', ta: 'பல மொழிகளில் புத்தகங்கள் ஏன் உள்ளன?', options: ['La mairie les a achetés', 'Le quartier est très mélangé', 'Élise est traductrice'], answer: 1, explanation: '"le quartier est très mélangé" = பல பண்பாடுகள் கலந்த பகுதி.' },
          { fr: 'Quel est le plus grand effet positif selon Élise ?', ta: 'எலீஸின் கருத்தில் மிகப் பெரிய நல்ல விளைவு என்ன?', options: ['Les enfants lisent mieux à l’école', 'Les voisins se parlent davantage', 'Les librairies vendent plus'], answer: 1, explanation: 'அண்டை வீட்டார் அதிகமாகப் பேசுகிறார்கள்; அது ஒரு சந்திப்பு இடமாகிவிட்டது.' }
        ]
      },
      {
        title: { fr: 'Flash info : la Nuit des musées', ta: 'செய்திச் சுருக்கம்: அருங்காட்சியக இரவு' },
        situation: 'வானொலியில் ஒரு பண்பாட்டுச் செய்தியைக் கேட்கிறீர்கள்.',
        sound: 'radio',
        voices: { 'La présentatrice': 'f' },
        lines: [
          { who: 'La présentatrice', fr: 'Samedi soir, c’est la Nuit européenne des musées. Plus de mille musées en France ouvriront leurs portes gratuitement, de dix-huit heures à minuit.', ta: 'சனி இரவு, ஐரோப்பிய அருங்காட்சியக இரவு. பிரான்சில் ஆயிரத்துக்கும் மேற்பட்ட அருங்காட்சியகங்கள் மாலை ஆறு மணி முதல் நள்ளிரவு வரை இலவசமாகக் கதவுகளைத் திறக்கும்.' },
          { who: 'La présentatrice', fr: 'Au programme : des visites guidées, des concerts et des ateliers pour les enfants. Cette année, des élèves présenteront eux-mêmes certaines œuvres aux visiteurs.', ta: 'நிகழ்ச்சியில்: வழிகாட்டிப் பார்வைகள், இசை நிகழ்ச்சிகள், குழந்தைகளுக்கான பட்டறைகள். இந்த ஆண்டு, மாணவர்களே சில கலைப்படைப்புகளைப் பார்வையாளர்களுக்கு அறிமுகப்படுத்துவார்கள்.' },
          { who: 'La présentatrice', fr: 'Attention, certains musées très demandés demandent de réserver en ligne à l’avance.', ta: 'கவனம், அதிகம் விரும்பப்படும் சில அருங்காட்சியகங்கள் இணையத்தில் முன்பதிவு செய்யக் கேட்கின்றன.' }
        ],
        questions: [
          { fr: 'Combien coûte l’entrée ce soir-là ?', ta: 'அன்று இரவு நுழைவுக் கட்டணம் எவ்வளவு?', options: ['Elle est gratuite', 'Elle coûte la moitié du prix', 'Elle dépend du musée'], answer: 0, explanation: '"ouvriront leurs portes gratuitement" = இலவசம்.' },
          { fr: 'Quelle est la nouveauté de cette année ?', ta: 'இந்த ஆண்டின் புதுமை என்ன?', options: ['Des concerts', 'Des élèves présentent des œuvres', 'Des musées ouverts toute la nuit'], answer: 1, explanation: '"des élèves présenteront eux-mêmes certaines œuvres" = மாணவர்களே கலைப்படைப்புகளை அறிமுகப்படுத்துவார்கள்.' },
          { fr: 'Que faut-il faire pour certains musées ?', ta: 'சில அருங்காட்சியகங்களுக்கு என்ன செய்ய வேண்டும்?', options: ['Venir avant dix-huit heures', 'Réserver en ligne à l’avance', 'Payer un supplément'], answer: 1, explanation: '"réserver en ligne à l’avance" = இணையத்தில் முன்பதிவு.' }
        ]
      }
    ]
  },
  ce: {
    exercises: [
      {
        title: { fr: 'Choisir une sortie', ta: 'ஒரு வெளிச்செல்லலைத் தேர்ந்தெடுத்தல்' },
        situation: 'சந்திரன் இந்த ஞாயிறு தன் மனைவியுடனும் ஏழு, பத்து வயதுப் பிள்ளைகளுடனும் வெளியே போக விரும்புகிறான். குடும்பத்துக்கு மொத்தம் முப்பது யூரோவுக்கு மேல் செலவு செய்ய முடியாது, மழை பெய்யும் என்று எதிர்பார்க்கப்படுகிறது. நான்கு அறிவிப்புகளைப் படியுங்கள்.',
        document: {
          kind: 'Annonces',
          title: 'Ce week-end en famille',
          paragraphs: [
            'A. Musée des sciences — Expositions interactives pour les 6-14 ans. Ouvert le dimanche. Adultes 8 €, enfants 5 €.',
            'B. Pique-nique géant au parc — Animations, jeux, musique. Dimanche, gratuit. Annulé en cas de pluie.',
            'C. Concert de jazz — Salle des fêtes, dimanche 20 h. Déconseillé aux moins de 12 ans. 15 € par personne.',
            'D. Parc aquatique couvert — Piscines et toboggans. Ouvert tous les jours. Forfait famille (4 personnes) : 45 €.'
          ]
        },
        questions: [
          { fr: 'Quelle sortie correspond le mieux à la famille de Chandran ?', ta: 'சந்திரனின் குடும்பத்துக்கு எந்த வெளிச்செல்லல் மிகப் பொருத்தமானது?', options: ['A', 'B', 'D'], answer: 0, explanation: 'A: உள்ளரங்கம், ஞாயிறு திறந்திருக்கும், 8+8+5+5 = 26 € (முப்பதுக்குக் குறைவு), பிள்ளைகளின் வயதுக்கு ஏற்றது.' },
          { fr: 'Pourquoi le pique-nique n’est-il pas une bonne idée ?', ta: 'சுற்றுலா உணவு ஏன் நல்ல யோசனை அல்ல?', options: ['Il est payant', 'Il sera annulé s’il pleut', 'Il est réservé aux adultes'], answer: 1, explanation: '"Annulé en cas de pluie" — மழை எதிர்பார்க்கப்படுகிறது.' },
          { fr: 'Pourquoi le parc aquatique ne convient-il pas ?', ta: 'நீர் விளையாட்டுப் பூங்கா ஏன் பொருந்தவில்லை?', options: ['Il est fermé le dimanche', 'Il est trop cher', 'Il est en plein air'], answer: 1, explanation: 'குடும்பத் தொகுப்பு 45 €, வரம்பு 30 €.' }
        ]
      },
      {
        title: { fr: 'Apprendre à tout âge', ta: 'எந்த வயதிலும் கற்றல்' },
        situation: 'ஒரு வார இதழில் இந்தக் கட்டுரையைப் படிக்கிறீர்கள்.',
        document: {
          kind: 'Article',
          title: 'Retour sur les bancs de l’école après quarante ans',
          paragraphs: [
            'Ils sont cuisiniers, caristes ou aides-soignantes, et ils ont décidé de reprendre des études. En France, de plus en plus d’adultes de plus de quarante ans s’inscrivent à une formation pour changer de métier ou obtenir un diplôme qu’ils n’ont pas pu passer plus jeunes.',
            'Grâce au compte personnel de formation, chaque salarié dispose d’une somme d’argent pour se former, même s’il change d’employeur. Beaucoup ne le savent pas encore : selon une enquête, quatre salariés sur dix n’ont jamais consulté leur compte.',
            'Reprendre des études n’est pas toujours facile. Il faut concilier travail, famille et devoirs, et certains ont peur de ne plus savoir apprendre. « Le premier mois, je pensais abandonner », témoigne Rajan, 46 ans, qui prépare un diplôme de technicien. « Maintenant, je suis fier de montrer mes notes à mes enfants. »',
            'Les formateurs le confirment : les adultes sont souvent plus motivés que les jeunes, car ils savent exactement pourquoi ils apprennent.'
          ]
        },
        questions: [
          { fr: 'Pourquoi ces adultes reprennent-ils des études ?', ta: 'இந்த வயது வந்தவர்கள் ஏன் மீண்டும் படிக்கிறார்கள்?', options: ['Pour changer de métier ou obtenir un diplôme', 'Parce que leur employeur les oblige', 'Pour partir à l’étranger'], answer: 0, explanation: 'தொழில் மாற்ற அல்லது இளமையில் பெற முடியாத பட்டம் பெற.' },
          { fr: 'Qu’est-ce que le compte personnel de formation ?', ta: 'தனிப்பட்ட பயிற்சிக் கணக்கு என்றால் என்ன?', options: ['Un compte en banque pour les étudiants', 'Une somme d’argent pour se former', 'Une bourse pour les enfants'], answer: 1, explanation: 'ஒவ்வொரு ஊழியருக்கும் பயிற்சி பெறுவதற்கான ஒரு தொகை, நிறுவனம் மாறினாலும் இருக்கும்.' },
          { fr: 'Selon l’enquête, combien de salariés n’ont jamais consulté leur compte ?', ta: 'ஆய்வின்படி, எத்தனை ஊழியர்கள் தங்கள் கணக்கை ஒருபோதும் பார்த்ததில்லை?', options: ['Deux sur dix', 'Quatre sur dix', 'Six sur dix'], answer: 1, explanation: '"quatre salariés sur dix" = பத்தில் நால்வர்.' },
          { fr: 'Quelle difficulté Rajan a-t-il connue ?', ta: 'ராஜன் என்ன சிரமத்தைச் சந்தித்தார்?', options: ['Il n’avait pas d’argent', 'Il a pensé abandonner le premier mois', 'Ses enfants n’étaient pas d’accord'], answer: 1, explanation: '"Le premier mois, je pensais abandonner" = முதல் மாதம் கைவிட நினைத்தார்.' },
          { fr: 'Selon les formateurs, pourquoi les adultes sont-ils motivés ?', ta: 'பயிற்சியாளர்களின்படி, வயது வந்தவர்கள் ஏன் ஊக்கமாக இருக்கிறார்கள்?', options: ['Ils ont plus de temps libre', 'Ils savent exactement pourquoi ils apprennent', 'Les cours sont plus faciles'], answer: 1, explanation: 'ஏன் கற்கிறோம் என்பது அவர்களுக்குத் துல்லியமாகத் தெரியும்.' }
        ]
      },
      {
        title: { fr: 'Le conseil de quartier', ta: 'பகுதி மன்றம்' },
        situation: 'உங்கள் பகுதி மன்றம் அனைத்துக் குடியிருப்பாளர்களுக்கும் இந்தக் கடிதத்தை அனுப்பியுள்ளது.',
        document: {
          kind: 'Lettre',
          title: 'Votre avis compte !',
          paragraphs: [
            'Chers habitants, la mairie a réservé cinquante mille euros pour un projet choisi par les habitants de notre quartier. Trois projets ont été proposés : un terrain de sport pour les jeunes, un jardin partagé ou une salle pour les associations.',
            'Chaque habitant de plus de seize ans peut voter, même s’il n’est pas de nationalité française. Le vote aura lieu en ligne ou à la mairie annexe, du 3 au 17 mars.',
            'Avant le vote, une réunion publique aura lieu le 28 février à 19 h à l’école Jean-Jaurès. Les porteurs de projets présenteront leurs idées et répondront à vos questions.',
            'Le projet gagnant sera réalisé avant la fin de l’année. Le conseil de quartier'
          ]
        },
        questions: [
          { fr: 'Combien d’argent la mairie a-t-elle réservé ?', ta: 'நகராட்சி எவ்வளவு பணம் ஒதுக்கியுள்ளது?', options: ['Cinq mille euros', 'Cinquante mille euros', 'Cinq cent mille euros'], answer: 1, explanation: '"cinquante mille euros" = ஐம்பதாயிரம் யூரோ.' },
          { fr: 'Qui peut voter ?', ta: 'யார் வாக்களிக்கலாம்?', options: ['Seulement les Français majeurs', 'Tous les habitants de plus de seize ans', 'Seulement les membres des associations'], answer: 1, explanation: 'பதினாறு வயதுக்கு மேற்பட்ட எல்லாக் குடியிருப்பாளர்களும், பிரெஞ்சுக் குடியுரிமை இல்லாவிட்டாலும்.' },
          { fr: 'Que se passera-t-il le 28 février ?', ta: 'பிப்ரவரி 28 அன்று என்ன நடக்கும்?', options: ['Le résultat du vote', 'Une réunion publique de présentation', 'Le début des travaux'], answer: 1, explanation: 'திட்டங்களை அறிமுகப்படுத்தும் பொதுக் கூட்டம்.' }
        ]
      }
    ]
  },
  pe: {
    tasks: [
      {
        title: { fr: 'Essai : la culture gratuite ?', ta: 'கட்டுரை: பண்பாடு இலவசமாக வேண்டுமா?' },
        task: {
          ta: 'உங்கள் நகர இதழ் கேட்கிறது: "அருங்காட்சியகங்களும் நூலகங்களும் அனைவருக்கும் முழுமையாக இலவசமாக இருக்க வேண்டுமா?" உங்கள் கருத்தை ஒரு கட்டுரையாக எழுதுங்கள்: தலைப்பை அறிமுகப்படுத்துங்கள், நிலைப்பாட்டைச் சொல்லுங்கள், எடுத்துக்காட்டுகளுடன் வாதங்களைக் கொடுங்கள், ஓர் எதிர்வாதத்தைக் குறிப்பிட்டு, முடிவுடன் நிறைவு செய்யுங்கள். குறைந்தது 160 சொற்கள்.',
          fr: 'Le magazine de votre ville demande : « Les musées et les bibliothèques devraient-ils être entièrement gratuits pour tous ? » Donnez votre opinion de façon argumentée (160 mots minimum).'
        },
        minWords: 160,
        model: {
          paragraphs: [
            'La culture doit-elle être gratuite ?',
            'Aujourd’hui, l’entrée d’un musée coûte souvent entre dix et quinze euros. Pour une famille de quatre personnes, une simple sortie culturelle peut donc dépasser cinquante euros. C’est pourquoi je pense que les musées et les bibliothèques devraient être gratuits.',
            'En premier lieu, la culture ne doit pas être réservée à ceux qui ont de l’argent. Quand je suis arrivé en France, je ne connaissais personne, et c’est à la bibliothèque municipale, gratuite, que j’ai appris le français et découvert l’histoire du pays. En second lieu, la gratuité attire de nouveaux publics : pendant la Nuit des musées, on voit des familles qui n’entrent jamais dans un musée le reste de l’année.',
            'Certes, les musées ont besoin d’argent pour entretenir les bâtiments et payer leur personnel. Mais ce coût pourrait être financé par les impôts, par des entreprises partenaires, ou par un prix d’entrée réservé aux touristes.',
            'Pour conclure, rendre la culture gratuite, c’est investir dans l’éducation et dans la vie commune de toute une société.'
          ],
          ta: 'மாதிரியில்: எண்களுடன் சூழல், நிலைப்பாடு (C’est pourquoi je pense que…), En premier lieu / En second lieu உடன் வாதங்கள், தனிப்பட்ட அனுபவம் (Quand je suis arrivé…), எதிர்வாதம் (Certes…, Mais…), நிதி தொடர்பான முன்மொழிவுகள், முடிவு.'
        }
      }
    ],
    grid: [
      { ta: 'பணியை மதித்தேன்: கட்டுரை வடிவம், தலைப்பு, குறைந்தது 160 சொற்கள்.', points: 3 },
      { ta: 'உண்மைகளையும் எடுத்துக்காட்டுகளையும் தெளிவாக முன்வைத்தேன்.', points: 4 },
      { ta: 'என் கருத்தை வாதங்களுடனும் ஓர் எதிர்வாதத்துடனும் வெளிப்படுத்தினேன்.', points: 4 },
      { ta: 'உரை ஒழுங்காக உள்ளது: தெளிவான பத்திகளும் பொருத்தமான இணைப்புச் சொற்களும் உள்ளன.', points: 3 },
      { ta: 'பண்பாடு, சமூகம் தொடர்பான பல்வேறு சொற்களைப் பிழையின்றிப் பயன்படுத்தினேன்.', points: 5 },
      { ta: 'இலக்கணம் சரி: காலங்கள், நிபந்தனை வடிவம், உடன்பாடுகள், எழுத்துக்கூட்டல்.', points: 6 }
    ]
  },
  po: {
    parts: [
      {
        title: { fr: 'Entretien dirigé', ta: 'வழிநடத்தப்பட்ட நேர்காணல்' },
        task: {
          ta: 'தேர்வாளர் உங்கள் ஓய்வு நேரம், பண்பாட்டு ஆர்வங்கள், உங்கள் பகுதி பற்றிக் கேள்விகள் கேட்கிறார். சுமார் மூன்று நிமிடம், தயாரிப்பு இல்லாமல் பேசுங்கள்.',
          fr: 'Parlez de vos loisirs, de vos goûts culturels et de votre quartier.'
        },
        model: [
          { fr: 'Pendant mon temps libre, j’aime surtout regarder des films tamouls et français.', ta: 'ஓய்வு நேரத்தில் தமிழ், பிரெஞ்சுத் திரைப்படங்கள் பார்ப்பது எனக்குப் பிடிக்கும்.' },
          { fr: 'Le dernier film que j’ai vu au cinéma m’a beaucoup ému : il racontait l’histoire d’une famille immigrée.', ta: 'திரையரங்கில் கடைசியாகப் பார்த்த படம் என்னை மிகவும் நெகிழ வைத்தது: அது ஒரு புலம்பெயர்ந்த குடும்பத்தின் கதையைச் சொன்னது.' },
          { fr: 'Dans mon quartier, il y a une médiathèque où mes enfants empruntent des livres chaque semaine.', ta: 'என் பகுதியில் ஒரு ஊடக நூலகம் உள்ளது, என் பிள்ளைகள் ஒவ்வொரு வாரமும் அங்கே புத்தகங்கள் இரவல் வாங்குகிறார்கள்.' },
          { fr: 'Plus tard, j’aimerais participer à une association qui organise des fêtes de quartier.', ta: 'பின்னர், பகுதி விழாக்களை ஏற்பாடு செய்யும் ஒரு சங்கத்தில் பங்கேற்க விரும்புகிறேன்.' }
        ]
      },
      {
        title: { fr: 'Exercice en interaction', ta: 'உரையாடல் பயிற்சி' },
        task: {
          ta: 'நீங்களும் உங்கள் நண்பரும் சனிக்கிழமை மாலை வெளியே போக விரும்புகிறீர்கள், ஆனால் உங்கள் விருப்பங்கள் வேறுபடுகின்றன. தேர்வாளர் அந்த நண்பர். ஒவ்வொரு யோசனையையும் விவாதித்து, இருவருக்கும் ஏற்ற ஒரு முடிவுக்கு வாருங்கள். நண்பர் உங்கள் முதல் யோசனையை மறுப்பார்.',
          fr: 'Vous voulez sortir samedi soir avec un ami, mais vous n’avez pas les mêmes envies. Discutez et mettez-vous d’accord.'
        },
        dialogue: [
          { who: 'examiner', fr: 'Alors, qu’est-ce qu’on fait samedi soir ?', ta: 'சரி, சனிக்கிழமை மாலை என்ன செய்வோம்?' },
          { who: 'learner', ta: 'ஒரு யோசனையை முன்மொழிந்து, ஏன் என்று சொல்லுங்கள்.', example: { fr: 'J’ai vu qu’il y a une pièce de théâtre comique à la salle des fêtes. Ça pourrait être sympa, non ?', ta: 'விழா மண்டபத்தில் ஒரு நகைச்சுவை நாடகம் இருப்பதைப் பார்த்தேன். அது நன்றாக இருக்குமே, இல்லையா?' } },
          { who: 'examiner', fr: 'Le théâtre ? Bof… Je m’ennuie toujours au théâtre. Et puis c’est cher.', ta: 'நாடகமா? ம்ம்… நாடகத்தில் எனக்கு எப்போதும் சலிப்பு. மேலும் அது விலை அதிகம்.' },
          { who: 'learner', ta: 'அவரது கருத்தை ஏற்று, அவர் என்ன செய்ய விரும்புகிறார் என்று கேளுங்கள்.', example: { fr: 'D’accord, je comprends. Et toi, qu’est-ce que tu aurais envie de faire ?', ta: 'சரி, புரிகிறது. நீ என்ன செய்ய விரும்புகிறாய்?' } },
          { who: 'examiner', fr: 'Moi, je voudrais aller voir un match de football au bar avec des amis.', ta: 'நான் நண்பர்களுடன் ஒரு உணவகத்தில் கால்பந்து போட்டி பார்க்க விரும்புகிறேன்.' },
          { who: 'learner', ta: 'உங்கள் தயக்கத்தை மரியாதையாக விளக்குங்கள்.', example: { fr: 'Le problème, c’est que je ne m’intéresse pas beaucoup au football, et les bars sont très bruyants.', ta: 'பிரச்சினை என்னவென்றால், எனக்குக் கால்பந்தில் அவ்வளவு ஆர்வம் இல்லை, உணவகங்களும் மிகவும் சத்தமாக இருக்கும்.' } },
          { who: 'examiner', fr: 'Alors on fait quoi ? On reste chacun chez soi ?', ta: 'அப்படியானால் என்ன செய்வது? ஒவ்வொருவரும் வீட்டிலேயே இருப்பதா?' },
          { who: 'learner', ta: 'இருவருக்கும் ஏற்ற ஒரு சமரசத்தை முன்மொழியுங்கள்.', example: { fr: 'Non ! On pourrait aller dîner dans le nouveau restaurant sri-lankais, et après, si tu veux, on regarde la fin du match chez moi.', ta: 'இல்லை! புதிய இலங்கை உணவகத்தில் இரவு உணவு சாப்பிடலாம், பிறகு நீ விரும்பினால் என் வீட்டில் போட்டியின் இறுதிப் பகுதியைப் பார்க்கலாம்.' } },
          { who: 'examiner', fr: 'Ça, c’est une bonne idée ! Je réserve ?', ta: 'அது நல்ல யோசனை! நான் முன்பதிவு செய்யவா?' },
          { who: 'learner', ta: 'ஒப்புக்கொண்டு, நேரத்தை உறுதிசெய்யுங்கள்.', example: { fr: 'Oui, réserve pour vingt heures, comme ça on aura le temps.', ta: 'ஆம், இரவு எட்டு மணிக்கு முன்பதிவு செய், அப்போது நேரம் இருக்கும்.' } }
        ],
        model: [
          { fr: 'Il y a une pièce comique samedi, ça te dirait ?', ta: 'சனிக்கிழமை ஒரு நகைச்சுவை நாடகம் உள்ளது, உனக்கு விருப்பமா?' },
          { fr: 'D’accord, et toi, qu’est-ce que tu aurais envie de faire ?', ta: 'சரி, நீ என்ன செய்ய விரும்புகிறாய்?' },
          { fr: 'Je ne suis pas très fan de football, et les bars sont bruyants.', ta: 'எனக்குக் கால்பந்தில் அவ்வளவு ஆர்வம் இல்லை, உணவகங்களும் சத்தமானவை.' },
          { fr: 'On pourrait dîner ensemble, puis regarder la fin du match chez moi.', ta: 'சேர்ந்து இரவு உணவு சாப்பிட்டு, பிறகு என் வீட்டில் போட்டியின் முடிவைப் பார்க்கலாம்.' },
          { fr: 'Parfait, réserve pour vingt heures.', ta: 'அருமை, இரவு எட்டு மணிக்கு முன்பதிவு செய்.' }
        ]
      },
      {
        title: { fr: 'Expression d’un point de vue', ta: 'ஒரு கருத்தை முன்வைத்தல்' },
        task: {
          ta: 'கீழே உள்ள சிறு ஆவணத்தைப் படியுங்கள் (பத்து நிமிடத் தயாரிப்பு). அதன் தலைப்பை அறிமுகப்படுத்தி, உங்கள் கருத்தை வாதங்களுடனும் எடுத்துக்காட்டுகளுடனும் சுமார் மூன்று நிமிடம் முன்வையுங்கள். பிறகு தேர்வாளர் சில கேள்விகள் கேட்பார்.',
          fr: 'Lisez le document, dégagez le thème et présentez votre opinion de manière argumentée.'
        },
        cues: ['« Dans de nombreuses familles immigrées, les enfants parlent de moins en moins la langue de leurs parents. Certains parents organisent des cours le week-end pour transmettre leur langue et leur culture. D’autres pensent qu’il vaut mieux se concentrer sur le français. »'],
        model: [
          { fr: 'Ce document aborde une question importante : la transmission de la langue d’origine aux enfants dans les familles immigrées.', ta: 'இந்த ஆவணம் ஒரு முக்கியக் கேள்வியை எழுப்புகிறது: புலம்பெயர்ந்த குடும்பங்களில் பிள்ளைகளுக்குத் தாய்மொழியைக் கடத்துதல்.' },
          { fr: 'Pour moi, transmettre sa langue est essentiel, car c’est un lien avec la famille et l’histoire.', ta: 'என்னைப் பொறுத்தவரை, மொழியைக் கடத்துவது அத்தியாவசியம், ஏனெனில் அது குடும்பத்துடனும் வரலாற்றுடனும் உள்ள பிணைப்பு.' },
          { fr: 'Par exemple, mes enfants vont à l’école tamoule le samedi, et ils peuvent parler avec leurs grands-parents au téléphone.', ta: 'எடுத்துக்காட்டாக, என் பிள்ளைகள் சனிக்கிழமை தமிழ்ப் பள்ளிக்குப் போகிறார்கள், தாத்தா பாட்டியுடன் தொலைபேசியில் பேச முடிகிறது.' },
          { fr: 'De plus, les études montrent que les enfants bilingues apprennent souvent plus facilement d’autres langues.', ta: 'மேலும், இருமொழிக் குழந்தைகள் பெரும்பாலும் மற்ற மொழிகளை எளிதாகக் கற்கிறார்கள் என்று ஆய்வுகள் காட்டுகின்றன.' },
          { fr: 'Il est vrai que le français doit rester la priorité pour réussir à l’école, mais les deux langues ne sont pas en concurrence.', ta: 'பள்ளியில் வெற்றிபெறப் பிரெஞ்சு முன்னுரிமையாக இருக்க வேண்டும் என்பது உண்மை, ஆனால் இரண்டு மொழிகளும் போட்டியிடுவதில்லை.' },
          { fr: 'En conclusion, je pense qu’on peut être parfaitement français et garder sa langue maternelle.', ta: 'முடிவாக, முழுமையாகப் பிரெஞ்சுக்காரராக இருந்துகொண்டே தாய்மொழியையும் காக்கலாம் என்று நினைக்கிறேன்.' }
        ]
      }
    ],
    grid: [
      { ta: 'நேர்காணலில் என் ஆர்வங்களையும் பகுதியையும் விவரங்களுடன் பேசினேன்.', points: 3 },
      { ta: 'உரையாடல் பயிற்சியில் யோசனைகளை விவாதித்து, மரியாதையாகப் பேசி ஒரு சமரசத்துக்கு வந்தேன்.', points: 5 },
      { ta: 'ஆவணத்தின் தலைப்பைத் தெளிவாக அறிமுகப்படுத்தினேன்.', points: 4 },
      { ta: 'என் கருத்தை வாதங்கள், எடுத்துக்காட்டுகள், ஒரு எதிர்வாதத்துடன் ஒழுங்காக முன்வைத்தேன்.', points: 5 },
      { ta: 'தலைப்புகளுக்கு ஏற்ற பல்வேறு சொற்களைப் பயன்படுத்தினேன்.', points: 3 },
      { ta: 'இலக்கணமும் உச்சரிப்பும் போதுமான அளவு சரி, பேச்சு தடையின்றி ஓடியது.', points: 5 }
    ]
  }
};

// Examen blanc B1 n° 3 « type DELF ». BROUILLON : à faire relire par un enseignant de FLE tamoulophone.
// Sujet ORIGINAL rédigé pour l'application, pas un sujet officiel. Format : voir ../../exam-catalog.js.
export default {
  id: 3,
  title: { fr: 'La vie numérique', ta: 'இணைய வாழ்க்கை' },
  intro: 'இந்த மூன்றாவது மாதிரித் தேர்வு இணையம், திரைகள், சமூக ஊடகங்கள், தொலைவிலிருந்து வேலை ஆகிய தலைப்புகளைச் சுற்றி அமைந்துள்ளது. நான்கு பகுதிகளையும் உண்மையான தேர்வு போல நேரம் வைத்துச் செய்யுங்கள்.',
  co: {
    exercises: [
      {
        title: { fr: 'Un message de la médiathèque', ta: 'ஊடக நூலகத்தின் செய்தி' },
        situation: 'நகர ஊடக நூலகத்திலிருந்து உங்கள் தொலைபேசியில் ஒரு செய்தி வந்துள்ளது.',
        sound: 'telephone',
        voices: { 'La bibliothécaire': 'f' },
        lines: [
          { who: 'La bibliothécaire', fr: 'Bonjour, ici la médiathèque Aimé-Césaire. Vous vous êtes inscrit à notre atelier « Faire ses démarches en ligne ». Malheureusement, la séance de mardi est annulée, car l’animateur est malade.', ta: 'வணக்கம், இது எமே-செசேர் ஊடக நூலகம். "இணையத்தில் நடைமுறைகளைச் செய்தல்" பட்டறையில் பதிவு செய்திருந்தீர்கள். துரதிர்ஷ்டவசமாக, ஒருங்கிணைப்பாளர் நோய்வாய்ப்பட்டதால் செவ்வாய் அமர்வு ரத்து செய்யப்பட்டுள்ளது.' },
          { who: 'La bibliothécaire', fr: 'Elle est reportée au jeudi suivant, à la même heure. Si cette date ne vous convient pas, vous pouvez vous inscrire à la séance du samedi matin.', ta: 'அது அடுத்த வியாழனுக்கு, அதே நேரத்துக்கு மாற்றப்பட்டுள்ளது. அந்தத் தேதி பொருந்தாவிட்டால், சனி காலை அமர்வில் பதிவு செய்யலாம்.' },
          { who: 'La bibliothécaire', fr: 'N’oubliez pas d’apporter votre téléphone et vos identifiants. À bientôt !', ta: 'உங்கள் தொலைபேசியையும் உள்நுழைவு விவரங்களையும் கொண்டு வர மறக்காதீர்கள்.' }
        ],
        questions: [
          { fr: 'Pourquoi la séance de mardi est-elle annulée ?', ta: 'செவ்வாய் அமர்வு ஏன் ரத்து செய்யப்பட்டது?', options: ['La salle n’est pas libre', 'L’animateur est malade', 'Il n’y a pas assez d’inscrits'], answer: 1, explanation: '"car l’animateur est malade" = ஒருங்கிணைப்பாளர் நோய்வாய்ப்பட்டுள்ளார்.' },
          { fr: 'Quand la séance est-elle reportée ?', ta: 'அமர்வு எப்போதுக்கு மாற்றப்பட்டது?', options: ['Au jeudi suivant, même heure', 'Au mardi suivant', 'Au mois prochain'], answer: 0, explanation: '"reportée au jeudi suivant, à la même heure" = அடுத்த வியாழன், அதே நேரம்.' },
          { fr: 'Que faut-il apporter ?', ta: 'என்ன கொண்டு வர வேண்டும்?', options: ['Un ordinateur portable', 'Son téléphone et ses identifiants', 'Une pièce d’identité'], answer: 1, explanation: '"votre téléphone et vos identifiants" = தொலைபேசியும் உள்நுழைவு விவரங்களும்.' }
        ]
      },
      {
        title: { fr: 'Les écrans à la maison', ta: 'வீட்டில் திரைகள்' },
        situation: 'இரண்டு பெற்றோர், நாதாலியும் விஜய்யும், பள்ளி வாசலில் தங்கள் பிள்ளைகள் பற்றிப் பேசுகிறார்கள்.',
        sound: 'salle',
        voices: { Nathalie: 'f', Vijay: 'm' },
        lines: [
          { who: 'Nathalie', fr: 'Mon fils passe des heures sur sa console. Hier, il a joué jusqu’à minuit, et ce matin, impossible de le réveiller.', ta: 'என் மகன் தன் விளையாட்டுக் கருவியில் மணிக்கணக்கில் இருக்கிறான். நேற்று நள்ளிரவு வரை விளையாடினான், இன்று காலை எழுப்பவே முடியவில்லை.' },
          { who: 'Vijay', fr: 'Chez nous, on a mis une règle simple : pas d’écran dans les chambres, et tous les appareils restent dans le salon après vingt et une heures.', ta: 'எங்கள் வீட்டில் ஒரு எளிய விதி வைத்தோம்: அறைகளில் திரை இல்லை, இரவு ஒன்பது மணிக்குப் பிறகு எல்லாச் சாதனங்களும் வரவேற்பறையில் இருக்கும்.' },
          { who: 'Nathalie', fr: 'Et ça marche ? Mes enfants protesteraient tout de suite !', ta: 'அது வேலை செய்கிறதா? என் பிள்ளைகள் உடனே எதிர்ப்பார்கள்!' },
          { who: 'Vijay', fr: 'Les premiers jours étaient difficiles. Mais on a décidé la règle ensemble, en famille, et nous, les parents, on la respecte aussi. C’est ça le secret.', ta: 'முதல் சில நாட்கள் கடினமாக இருந்தன. ஆனால் குடும்பமாகச் சேர்ந்து விதியை முடிவு செய்தோம், பெற்றோரான நாங்களும் அதை மதிக்கிறோம். அதுதான் ரகசியம்.' },
          { who: 'Nathalie', fr: 'C’est vrai que moi, je regarde mon téléphone pendant les repas… Je vais en parler à la maison ce soir.', ta: 'உண்மைதான், நான் சாப்பிடும்போது தொலைபேசியைப் பார்க்கிறேன்… இன்று இரவு வீட்டில் இதைப் பற்றிப் பேசுகிறேன்.' }
        ],
        questions: [
          { fr: 'Quel est le problème du fils de Nathalie ?', ta: 'நாதாலியின் மகனின் பிரச்சினை என்ன?', options: ['Il a de mauvaises notes', 'Il joue trop tard le soir', 'Il ne veut pas aller à l’école'], answer: 1, explanation: 'நள்ளிரவு வரை விளையாடினான், காலையில் எழுப்ப முடியவில்லை.' },
          { fr: 'Quelle règle Vijay a-t-il mise en place ?', ta: 'விஜய் என்ன விதி வைத்துள்ளார்?', options: ['Une heure d’écran par jour', 'Pas d’écran dans les chambres et appareils au salon après 21 h', 'Pas d’écran le week-end'], answer: 1, explanation: 'அறைகளில் திரை இல்லை, இரவு 9 மணிக்குப் பிறகு சாதனங்கள் வரவேற்பறையில்.' },
          { fr: 'Selon Vijay, quel est le secret de la réussite ?', ta: 'விஜய்யின் கருத்துப்படி வெற்றியின் ரகசியம் என்ன?', options: ['Punir les enfants', 'Décider ensemble et que les parents respectent aussi la règle', 'Cacher les appareils'], answer: 1, explanation: 'குடும்பமாக முடிவு செய்தல், பெற்றோரும் விதியை மதித்தல்.' },
          { fr: 'Que reconnaît Nathalie à la fin ?', ta: 'இறுதியில் நாதாலி எதை ஒப்புக்கொள்கிறாள்?', options: ['Elle regarde son téléphone pendant les repas', 'Elle n’a pas de règle pour elle-même', 'Elle joue aussi à la console'], answer: 0, explanation: '"je regarde mon téléphone pendant les repas" = சாப்பிடும்போது தொலைபேசி பார்க்கிறாள்.' }
        ]
      },
      {
        title: { fr: 'Interview : le télétravail', ta: 'நேர்காணல்: தொலைவிலிருந்து வேலை' },
        situation: 'வானொலியில் ஒரு பத்திரிகையாளர், வீட்டிலிருந்து வேலை செய்யும் ஒரு கணக்காளரிடம் பேசுகிறார்.',
        sound: 'radio',
        voices: { 'Le journaliste': 'm', Sophie: 'f' },
        lines: [
          { who: 'Le journaliste', fr: 'Sophie, vous êtes comptable et vous travaillez trois jours par semaine depuis chez vous. Qu’est-ce que cela a changé dans votre vie ?', ta: 'சோஃபி, நீங்கள் கணக்காளர், வாரத்துக்கு மூன்று நாள் வீட்டிலிருந்து வேலை செய்கிறீர்கள். இது உங்கள் வாழ்க்கையில் என்ன மாற்றியது?' },
          { who: 'Sophie', fr: 'Avant, je passais presque trois heures par jour dans les transports. Maintenant, j’utilise ce temps pour faire du sport et m’occuper de ma fille.', ta: 'முன்பு, ஒரு நாளில் ஏறக்குறைய மூன்று மணி நேரம் போக்குவரத்தில் செலவழித்தேன். இப்போது அந்த நேரத்தை உடற்பயிற்சிக்கும் என் மகளைக் கவனிப்பதற்கும் பயன்படுத்துகிறேன்.' },
          { who: 'Le journaliste', fr: 'Il n’y a pas d’inconvénients ?', ta: 'தீமைகள் எதுவும் இல்லையா?' },
          { who: 'Sophie', fr: 'Si, bien sûr. Au début, je me sentais seule, et j’avais du mal à m’arrêter le soir : je consultais mes courriels jusqu’à vingt-deux heures !', ta: 'உண்டு, நிச்சயமாக. தொடக்கத்தில் தனிமையாக உணர்ந்தேன், மாலையில் வேலையை நிறுத்துவது கடினமாக இருந்தது: இரவு பத்து மணி வரை மின்னஞ்சல்களைப் பார்த்தேன்!' },
          { who: 'Sophie', fr: 'Aujourd’hui, j’ai un vrai bureau dans une petite pièce, et j’éteins mon ordinateur à dix-huit heures. Et je vais au bureau deux jours par semaine pour voir mes collègues.', ta: 'இன்று, ஒரு சிறிய அறையில் உண்மையான அலுவலக மேசை உள்ளது, மாலை ஆறு மணிக்குக் கணினியை அணைத்துவிடுகிறேன். சக ஊழியர்களைப் பார்க்க வாரத்துக்கு இரண்டு நாள் அலுவலகம் போகிறேன்.' }
        ],
        questions: [
          { fr: 'Combien de jours Sophie travaille-t-elle chez elle ?', ta: 'சோஃபி வீட்டில் எத்தனை நாள் வேலை செய்கிறாள்?', options: ['Deux jours', 'Trois jours', 'Cinq jours'], answer: 1, explanation: '"trois jours par semaine depuis chez vous" = வாரத்துக்கு மூன்று நாள்.' },
          { fr: 'Que fait-elle du temps gagné ?', ta: 'மிச்சமான நேரத்தை அவள் என்ன செய்கிறாள்?', options: ['Elle travaille plus', 'Elle fait du sport et s’occupe de sa fille', 'Elle dort plus longtemps'], answer: 1, explanation: '"faire du sport et m’occuper de ma fille" = உடற்பயிற்சி, மகளைக் கவனித்தல்.' },
          { fr: 'Quelle difficulté a-t-elle rencontrée au début ?', ta: 'தொடக்கத்தில் அவள் என்ன சிரமத்தைச் சந்தித்தாள்?', options: ['Sa connexion était trop lente', 'Elle avait du mal à arrêter de travailler le soir', 'Son chef ne lui faisait pas confiance'], answer: 1, explanation: 'இரவு பத்து மணி வரை மின்னஞ்சல்கள் பார்த்தாள் — நிறுத்துவது கடினம். தனிமையாகவும் உணர்ந்தாள்.' },
          { fr: 'Comment a-t-elle résolu ce problème ?', ta: 'இந்தப் பிரச்சினையை அவள் எப்படித் தீர்த்தாள்?', options: ['Elle a changé de travail', 'Elle éteint son ordinateur à 18 h et a un vrai bureau', 'Elle travaille la nuit'], answer: 1, explanation: 'தனி அலுவலக இடம், மாலை 6 மணிக்குக் கணினியை அணைத்தல்.' }
        ]
      },
      {
        title: { fr: 'Flash info : une panne géante', ta: 'செய்திச் சுருக்கம்: பெரிய இணையத் தடை' },
        situation: 'வானொலியில் ஒரு செய்திச் சுருக்கத்தைக் கேட்கிறீர்கள்.',
        sound: 'radio',
        voices: { 'Le présentateur': 'm2' },
        lines: [
          { who: 'Le présentateur', fr: 'Une panne informatique a perturbé ce matin les services d’une grande banque. Pendant près de quatre heures, ses clients n’ont pas pu payer par carte ni consulter leur compte en ligne.', ta: 'இன்று காலை ஒரு கணினிக் கோளாறு ஒரு பெரிய வங்கியின் சேவைகளைப் பாதித்தது. ஏறக்குறைய நான்கு மணி நேரம், அதன் வாடிக்கையாளர்கள் அட்டை மூலம் பணம் செலுத்தவோ இணையத்தில் கணக்கைப் பார்க்கவோ முடியவில்லை.' },
          { who: 'Le présentateur', fr: 'La banque affirme qu’il ne s’agit pas d’une attaque, mais d’une erreur lors d’une mise à jour. Aucune donnée personnelle n’a été volée.', ta: 'இது தாக்குதல் அல்ல, ஒரு மேம்படுத்தலின்போது ஏற்பட்ட பிழை என்று வங்கி கூறுகிறது. எந்தத் தனிப்பட்ட தரவும் திருடப்படவில்லை.' },
          { who: 'Le présentateur', fr: 'Les clients qui ont dû payer des frais à cause de la panne pourront demander un remboursement.', ta: 'தடையால் கட்டணம் செலுத்த நேர்ந்த வாடிக்கையாளர்கள் பணத்தைத் திரும்பக் கேட்கலாம்.' }
        ],
        questions: [
          { fr: 'Combien de temps a duré la panne ?', ta: 'தடை எவ்வளவு நேரம் நீடித்தது?', options: ['Environ une heure', 'Près de quatre heures', 'Toute la journée'], answer: 1, explanation: '"Pendant près de quatre heures" = ஏறக்குறைய நான்கு மணி நேரம்.' },
          { fr: 'Quelle est la cause de la panne selon la banque ?', ta: 'வங்கியின்படி தடைக்குக் காரணம் என்ன?', options: ['Une attaque de pirates', 'Une erreur pendant une mise à jour', 'Une coupure d’électricité'], answer: 1, explanation: '"une erreur lors d’une mise à jour" = மேம்படுத்தலின்போது பிழை.' },
          { fr: 'Que peuvent faire les clients qui ont payé des frais ?', ta: 'கட்டணம் செலுத்திய வாடிக்கையாளர்கள் என்ன செய்யலாம்?', options: ['Changer de banque gratuitement', 'Demander un remboursement', 'Porter plainte'], answer: 1, explanation: '"pourront demander un remboursement" = பணத்தைத் திரும்பக் கேட்கலாம்.' }
        ]
      }
    ]
  },
  ce: {
    exercises: [
      {
        title: { fr: 'Choisir une formation en informatique', ta: 'ஒரு கணினிப் பயிற்சியைத் தேர்ந்தெடுத்தல்' },
        situation: 'ரமேஷ் தன் வேலைக்காகக் கணினித் திறன்களை மேம்படுத்த விரும்புகிறான். அவன் மாலையில் மட்டுமே சுதந்திரமாக இருக்கிறான், நூறு யூரோவுக்கு மேல் செலவு செய்ய முடியாது, முடிவில் ஒரு சான்றிதழ் வேண்டும். நான்கு அறிவிப்புகளைப் படியுங்கள்.',
        document: {
          kind: 'Annonces',
          title: 'Formations numériques près de chez vous',
          paragraphs: [
            'A. Bureautique pour débutants — Traitement de texte et tableur. Le lundi et le jeudi de 18 h 30 à 20 h 30. 90 €. Attestation remise à la fin.',
            'B. Créer son site internet — Le samedi de 10 h à 16 h, pendant un mois. 120 €. Certificat de l’école.',
            'C. Tableur avancé — En ligne, à votre rythme. Gratuit, sans certificat.',
            'D. Sécurité informatique au travail — Le mardi de 19 h à 21 h. 150 €. Certificat reconnu par les entreprises.'
          ]
        },
        questions: [
          { fr: 'Quelle formation correspond le mieux à Ramesh ?', ta: 'ரமேஷுக்கு எந்தப் பயிற்சி மிகப் பொருத்தமானது?', options: ['A', 'B', 'D'], answer: 0, explanation: 'A: மாலை நேரம், 90 € (நூறுக்குக் குறைவு), சான்றிதழ் உண்டு. B சனி பகலில், 120 €; D 150 €.' },
          { fr: 'Pourquoi la formation C ne lui convient-elle pas ?', ta: 'C பயிற்சி அவனுக்கு ஏன் பொருந்தவில்லை?', options: ['Elle est trop chère', 'Elle ne donne pas de certificat', 'Elle a lieu le matin'], answer: 1, explanation: 'C இலவசம், மாலையிலும் செய்யலாம், ஆனால் "sans certificat" = சான்றிதழ் இல்லை.' },
          { fr: 'Quelle formation est la plus reconnue par les entreprises ?', ta: 'நிறுவனங்களால் அதிகம் அங்கீகரிக்கப்பட்ட பயிற்சி எது?', options: ['A', 'C', 'D'], answer: 2, explanation: 'D: "Certificat reconnu par les entreprises" = நிறுவனங்கள் அங்கீகரிக்கும் சான்றிதழ்.' }
        ]
      },
      {
        title: { fr: 'Les seniors et internet', ta: 'முதியவர்களும் இணையமும்' },
        situation: 'ஒரு செய்தித்தாளில் இந்தக் கட்டுரையைப் படிக்கிறீர்கள்.',
        document: {
          kind: 'Article',
          title: 'Quand les grands-parents se mettent au numérique',
          paragraphs: [
            'Prendre rendez-vous chez le médecin, déclarer ses impôts, consulter sa retraite : aujourd’hui, presque toutes les démarches se font en ligne. Pour beaucoup de personnes âgées, c’est une source d’angoisse. Selon une étude récente, un senior sur trois ne se sent pas capable d’utiliser internet seul.',
            'Dans la ville de Rennes, une association a eu une idée originale : des lycéens donnent des cours d’informatique à des retraités, une fois par semaine, après les cours.',
            '« Au début, j’avais peur de casser l’ordinateur », raconte Monique, 78 ans. « Maintenant, je fais des appels vidéo avec ma petite-fille qui vit au Canada. » Les jeunes y gagnent aussi : ils apprennent la patience et découvrent des histoires de vie passionnantes.',
            'L’association voudrait maintenant étendre l’expérience à d’autres villes, mais elle cherche des financements.'
          ]
        },
        questions: [
          { fr: 'Pourquoi le numérique inquiète-t-il les personnes âgées ?', ta: 'இணையம் முதியவர்களை ஏன் கவலைப்படுத்துகிறது?', options: ['Parce qu’internet coûte cher', 'Parce que presque toutes les démarches se font en ligne', 'Parce qu’ils n’ont pas d’électricité'], answer: 1, explanation: 'ஏறக்குறைய எல்லா நடைமுறைகளும் இணையத்தில் நடப்பதால் அது பதற்றம் தருகிறது.' },
          { fr: 'Selon l’étude, combien de seniors ne se sentent pas capables d’utiliser internet seuls ?', ta: 'ஆய்வின்படி, எத்தனை முதியவர்கள் தனியாக இணையத்தைப் பயன்படுத்த முடியாது என்று உணர்கிறார்கள்?', options: ['Un sur deux', 'Un sur trois', 'Un sur dix'], answer: 1, explanation: '"un senior sur trois" = மூவரில் ஒருவர்.' },
          { fr: 'Qui donne les cours à Rennes ?', ta: 'ரென் நகரில் யார் பாடம் நடத்துகிறார்கள்?', options: ['Des professeurs retraités', 'Des lycéens', 'Des employés de la mairie'], answer: 1, explanation: '"des lycéens donnent des cours" = உயர்நிலைப் பள்ளி மாணவர்கள்.' },
          { fr: 'Qu’est-ce que Monique peut faire maintenant ?', ta: 'மோனிக் இப்போது என்ன செய்ய முடியும்?', options: ['Déclarer ses impôts seule', 'Faire des appels vidéo avec sa petite-fille', 'Réparer un ordinateur'], answer: 1, explanation: 'கனடாவில் உள்ள பேத்தியுடன் காணொளி அழைப்புகள் செய்கிறார்.' },
          { fr: 'Que gagnent les jeunes dans cette expérience ?', ta: 'இந்த அனுபவத்தில் இளைஞர்கள் என்ன பெறுகிறார்கள்?', options: ['De l’argent', 'De la patience et des histoires de vie', 'Des points pour le baccalauréat'], answer: 1, explanation: 'பொறுமையைக் கற்றுக்கொள்கிறார்கள், சுவாரசியமான வாழ்க்கைக் கதைகளைக் கேட்கிறார்கள்.' }
        ]
      },
      {
        title: { fr: 'Les réseaux sociaux au travail', ta: 'வேலையில் சமூக ஊடகங்கள்' },
        situation: 'ஓர் இதழின் வாசகர் கடிதப் பகுதியில் இந்தக் கடிதத்தைப் படிக்கிறீர்கள்.',
        document: {
          kind: 'Courrier des lecteurs',
          title: 'Faut-il interdire le téléphone au bureau ?',
          paragraphs: [
            'Je suis responsable d’une petite équipe de dix personnes. L’année dernière, j’ai remarqué que mes collègues regardaient leur téléphone toutes les cinq minutes, et que le travail prenait du retard.',
            'J’aurais pu interdire les téléphones, mais je pense que cela aurait créé une mauvaise ambiance. Nous avons plutôt discuté ensemble et décidé de deux pauses « téléphone » de quinze minutes, le matin et l’après-midi.',
            'Résultat : les réunions sont plus courtes, et chacun dit se sentir moins fatigué en fin de journée. Bien sûr, en cas d’urgence familiale, tout le monde peut répondre à un appel.',
            'Je crois que la confiance fonctionne mieux que l’interdiction. Thierry, Nantes'
          ]
        },
        questions: [
          { fr: 'Quel problème Thierry a-t-il remarqué ?', ta: 'தியெரி எந்தப் பிரச்சினையைக் கவனித்தார்?', options: ['Ses collègues arrivaient en retard', 'Ses collègues regardaient trop leur téléphone', 'Ses collègues ne parlaient pas entre eux'], answer: 1, explanation: 'ஐந்து நிமிடத்துக்கு ஒருமுறை தொலைபேசியைப் பார்த்தார்கள், வேலை தாமதமானது.' },
          { fr: 'Pourquoi n’a-t-il pas interdit les téléphones ?', ta: 'அவர் ஏன் தொலைபேசிகளைத் தடை செய்யவில்லை?', options: ['La loi ne le permet pas', 'Cela aurait créé une mauvaise ambiance', 'Ses chefs ont refusé'], answer: 1, explanation: '"cela aurait créé une mauvaise ambiance" = மோசமான சூழல் உருவாகியிருக்கும்.' },
          { fr: 'Quel est le résultat de la nouvelle règle ?', ta: 'புதிய விதியின் விளைவு என்ன?', options: ['Les réunions sont plus courtes et l’équipe est moins fatiguée', 'Personne n’utilise plus son téléphone', 'L’équipe travaille le samedi'], answer: 0, explanation: 'கூட்டங்கள் குறுகியவை, நாள் முடிவில் குறைவான களைப்பு.' },
          { fr: 'Quelle est l’opinion de Thierry ?', ta: 'தியெரியின் கருத்து என்ன?', options: ['Il faut interdire les téléphones partout', 'La confiance marche mieux que l’interdiction', 'Les pauses sont inutiles'], answer: 1, explanation: '"la confiance fonctionne mieux que l’interdiction" = தடையைவிட நம்பிக்கை சிறந்தது.' }
        ]
      }
    ]
  },
  pe: {
    tasks: [
      {
        title: { fr: 'Essai : l’école et le numérique', ta: 'கட்டுரை: பள்ளியும் இணையக் கருவிகளும்' },
        task: {
          ta: 'பெற்றோர் சங்கத்தின் இதழ் கேட்கிறது: "தொடக்கப் பள்ளியிலிருந்தே ஒவ்வொரு மாணவருக்கும் ஒரு கைக்கணினி கொடுக்க வேண்டுமா?" உங்கள் கருத்தை ஒரு கட்டுரையாக எழுதுங்கள்: தலைப்பை அறிமுகப்படுத்துங்கள், நிலைப்பாட்டைச் சொல்லுங்கள், எடுத்துக்காட்டுகளுடன் வாதங்களைக் கொடுங்கள், ஓர் எதிர்வாதத்தைக் குறிப்பிட்டு, முடிவுடன் நிறைவு செய்யுங்கள். குறைந்தது 160 சொற்கள்.',
          fr: 'Le journal de l’association des parents demande : « Faut-il donner une tablette à chaque élève dès l’école primaire ? » Donnez votre opinion de façon argumentée (160 mots minimum).'
        },
        minWords: 160,
        model: {
          paragraphs: [
            'Une tablette pour chaque élève : progrès ou danger ?',
            'Dans plusieurs écoles, on distribue déjà des tablettes aux enfants dès l’âge de six ans. Cette idée divise les parents. Personnellement, je pense que ce n’est pas une bonne idée pour les plus jeunes.',
            'Tout d’abord, les enfants passent déjà beaucoup de temps devant les écrans à la maison. L’école devrait être un lieu où ils apprennent à écrire à la main, à lire de vrais livres et à jouer ensemble dans la cour. Ensuite, plusieurs médecins expliquent que les écrans fatiguent les yeux et peuvent réduire la concentration. Mon neveu, par exemple, n’arrive plus à lire un texte long sans se lever toutes les cinq minutes.',
            'Il est vrai que le numérique fait partie du monde de demain, et que les élèves doivent apprendre à l’utiliser. Mais on pourrait commencer au collège, avec quelques heures de cours par semaine, et apprendre aussi aux enfants les dangers d’internet.',
            'En conclusion, je préfère une école qui prépare d’abord les enfants à réfléchir, avant de leur donner des outils numériques.'
          ],
          ta: 'மாதிரியில்: தலைப்பு, சூழலுடன் அறிமுகம், தெளிவான நிலைப்பாடு (Personnellement, je pense que…), இணைப்புச் சொற்களுடன் இரண்டு வாதங்கள் (Tout d’abord, Ensuite), தனிப்பட்ட எடுத்துக்காட்டு, எதிர்வாதம் (Il est vrai que…), மாற்றுத் தீர்வு (on pourrait…), முடிவு.'
        }
      }
    ],
    grid: [
      { ta: 'பணியை மதித்தேன்: கட்டுரை வடிவம், தலைப்பு, குறைந்தது 160 சொற்கள்.', points: 3 },
      { ta: 'உண்மைகளையும் எடுத்துக்காட்டுகளையும் தெளிவாக முன்வைத்தேன்.', points: 4 },
      { ta: 'என் கருத்தை வாதங்களுடனும் ஓர் எதிர்வாதத்துடனும் வெளிப்படுத்தினேன்.', points: 4 },
      { ta: 'உரை ஒழுங்காக உள்ளது: தெளிவான பத்திகளும் பொருத்தமான இணைப்புச் சொற்களும் உள்ளன.', points: 3 },
      { ta: 'கல்வி, தொழில்நுட்பம் தொடர்பான பல்வேறு சொற்களைப் பிழையின்றிப் பயன்படுத்தினேன்.', points: 5 },
      { ta: 'இலக்கணம் சரி: காலங்கள், நிபந்தனை வடிவம், உடன்பாடுகள், எழுத்துக்கூட்டல்.', points: 6 }
    ]
  },
  po: {
    parts: [
      {
        title: { fr: 'Entretien dirigé', ta: 'வழிநடத்தப்பட்ட நேர்காணல்' },
        task: {
          ta: 'தேர்வாளர் இணையத்தையும் தொலைபேசியையும் நீங்கள் எப்படிப் பயன்படுத்துகிறீர்கள் என்று கேட்கிறார். சுமார் மூன்று நிமிடம், தயாரிப்பு இல்லாமல் பேசுங்கள்: உங்கள் பழக்கங்கள், அவற்றின் நன்மைகள், சிரமங்கள்.',
          fr: 'Parlez de votre utilisation d’internet et du téléphone dans votre vie quotidienne.'
        },
        model: [
          { fr: 'J’utilise mon téléphone surtout pour parler avec ma famille qui est restée à Jaffna.', ta: 'யாழ்ப்பாணத்தில் இருக்கும் என் குடும்பத்துடன் பேசவே பெரும்பாலும் தொலைபேசியைப் பயன்படுத்துகிறேன்.' },
          { fr: 'Grâce aux appels vidéo, mes enfants connaissent bien leurs grands-parents.', ta: 'காணொளி அழைப்புகளால், என் பிள்ளைகள் தங்கள் தாத்தா பாட்டியை நன்றாக அறிவார்கள்.' },
          { fr: 'Je fais aussi mes démarches administratives en ligne, mais parfois les sites sont compliqués.', ta: 'நிர்வாக நடைமுறைகளையும் இணையத்தில் செய்கிறேன், ஆனால் சில நேரம் இணையதளங்கள் சிக்கலானவை.' },
          { fr: 'Le soir, j’essaie de ne pas regarder mon téléphone pour mieux dormir.', ta: 'நன்றாகத் தூங்க, மாலையில் தொலைபேசியைப் பார்க்காமல் இருக்க முயல்கிறேன்.' }
        ]
      },
      {
        title: { fr: 'Exercice en interaction', ta: 'உரையாடல் பயிற்சி' },
        task: {
          ta: 'உங்கள் இணைய இணைப்பு ஒரு வாரமாக அடிக்கடி துண்டிக்கப்படுகிறது, நீங்கள் வீட்டிலிருந்து வேலை செய்கிறீர்கள். தேர்வாளர் இணைய நிறுவனத்தின் ஆலோசகர். பிரச்சினையை விளக்கி, ஒரு தீர்வையும் இழப்பீட்டையும் பேசிப் பெறுங்கள். ஆலோசகர் முதலில் தயங்குவார்.',
          fr: 'Votre connexion internet coupe souvent depuis une semaine. Vous appelez votre opérateur pour obtenir une solution et un geste commercial.'
        },
        dialogue: [
          { who: 'examiner', fr: 'Bonjour, service client, que puis-je faire pour vous ?', ta: 'வணக்கம், வாடிக்கையாளர் சேவை, உங்களுக்கு என்ன செய்யலாம்?' },
          { who: 'learner', ta: 'உங்களை அறிமுகப்படுத்தி, பிரச்சினையை விளக்குங்கள்.', example: { fr: 'Bonjour, depuis une semaine, ma connexion internet coupe plusieurs fois par jour.', ta: 'வணக்கம், ஒரு வாரமாக என் இணைய இணைப்பு நாளுக்குப் பலமுறை துண்டிக்கப்படுகிறது.' } },
          { who: 'examiner', fr: 'Vous avez essayé de redémarrer votre box ?', ta: 'உங்கள் இணையப் பெட்டியை மீண்டும் தொடங்கிப் பார்த்தீர்களா?' },
          { who: 'learner', ta: 'ஏற்கெனவே செய்ததைச் சொல்லி, பிரச்சினையின் விளைவை விளக்குங்கள்.', example: { fr: 'Oui, plusieurs fois. Le problème, c’est que je travaille chez moi et que j’ai raté deux réunions importantes.', ta: 'ஆம், பலமுறை. பிரச்சினை என்னவென்றால், நான் வீட்டிலிருந்து வேலை செய்கிறேன், இரண்டு முக்கியக் கூட்டங்களைத் தவறவிட்டேன்.' } },
          { who: 'examiner', fr: 'Je comprends. Un technicien peut passer dans dix jours.', ta: 'புரிகிறது. ஒரு தொழில்நுட்பர் பத்து நாட்களில் வரலாம்.' },
          { who: 'learner', ta: 'இது நீண்டது என்று சொல்லி, விரைவான தீர்வைக் கேளுங்கள்.', example: { fr: 'Dix jours, c’est beaucoup trop long pour moi. Est-ce qu’il n’y a pas une solution plus rapide ?', ta: 'பத்து நாள் எனக்கு மிக நீண்டது. விரைவான தீர்வு இல்லையா?' } },
          { who: 'examiner', fr: 'Je peux vous envoyer une clé 4G en attendant, elle arrivera demain.', ta: 'இடையில் ஒரு 4G சாவியை அனுப்பலாம், அது நாளை வரும்.' },
          { who: 'learner', ta: 'ஏற்றுக்கொண்டு, இழப்பீடு கேளுங்கள்.', example: { fr: 'D’accord, merci. Et pour ces jours sans connexion, est-ce que je pourrais avoir une réduction sur ma facture ?', ta: 'சரி, நன்றி. இணைப்பு இல்லாத இந்த நாட்களுக்கு, என் கட்டணத்தில் தள்ளுபடி கிடைக்குமா?' } },
          { who: 'examiner', fr: 'Je peux vous rembourser la moitié de votre abonnement ce mois-ci.', ta: 'இந்த மாதச் சந்தாவில் பாதியைத் திருப்பித் தர முடியும்.' },
          { who: 'learner', ta: 'நன்றி சொல்லி, உறுதிப்படுத்தலைக் கேளுங்கள்.', example: { fr: 'Merci, c’est correct. Vous pouvez m’envoyer un message de confirmation ?', ta: 'நன்றி, சரியானது. உறுதிப்படுத்தல் செய்தி அனுப்ப முடியுமா?' } }
        ],
        model: [
          { fr: 'Depuis une semaine, ma connexion coupe plusieurs fois par jour.', ta: 'ஒரு வாரமாக என் இணைப்பு நாளுக்குப் பலமுறை துண்டிக்கப்படுகிறது.' },
          { fr: 'J’ai déjà redémarré la box, mais rien n’a changé.', ta: 'இணையப் பெட்டியை ஏற்கெனவே மீண்டும் தொடங்கினேன், எதுவும் மாறவில்லை.' },
          { fr: 'Je travaille à domicile, donc c’est un vrai problème pour moi.', ta: 'நான் வீட்டிலிருந்து வேலை செய்கிறேன், எனவே இது எனக்கு உண்மையான பிரச்சினை.' },
          { fr: 'Est-ce qu’il existe une solution plus rapide ?', ta: 'விரைவான தீர்வு ஏதாவது உண்டா?' },
          { fr: 'Je souhaiterais aussi une réduction sur ma facture.', ta: 'என் கட்டணத்தில் ஒரு தள்ளுபடியும் வேண்டும்.' }
        ]
      },
      {
        title: { fr: 'Expression d’un point de vue', ta: 'ஒரு கருத்தை முன்வைத்தல்' },
        task: {
          ta: 'கீழே உள்ள சிறு ஆவணத்தைப் படியுங்கள் (பத்து நிமிடத் தயாரிப்பு). அதன் தலைப்பை அறிமுகப்படுத்தி, உங்கள் கருத்தை வாதங்களுடனும் எடுத்துக்காட்டுகளுடனும் சுமார் மூன்று நிமிடம் முன்வையுங்கள். பிறகு தேர்வாளர் சில கேள்விகள் கேட்பார்.',
          fr: 'Lisez le document, dégagez le thème et présentez votre opinion de manière argumentée.'
        },
        cues: ['« De plus en plus de jeunes s’informent uniquement par les réseaux sociaux. Ils lisent rarement un journal et regardent peu le journal télévisé. Certains experts s’inquiètent de la diffusion de fausses informations. »'],
        model: [
          { fr: 'Ce document parle de la manière dont les jeunes s’informent aujourd’hui, principalement grâce aux réseaux sociaux.', ta: 'இந்த ஆவணம் இன்று இளைஞர்கள் தகவல் பெறும் முறை பற்றி, முக்கியமாகச் சமூக ஊடகங்கள் மூலம், பேசுகிறது.' },
          { fr: 'À mon avis, les réseaux sociaux ont un avantage : l’information arrive très vite.', ta: 'என் கருத்தில், சமூக ஊடகங்களுக்கு ஒரு நன்மை உண்டு: தகவல் மிக வேகமாக வருகிறது.' },
          { fr: 'Mais le problème, c’est qu’on ne sait pas toujours qui a écrit le message, ni s’il est vrai.', ta: 'ஆனால் பிரச்சினை, செய்தியை யார் எழுதினார், அது உண்மையா என்று எப்போதும் தெரியாது.' },
          { fr: 'Par exemple, pendant la pandémie, beaucoup de fausses informations sur les médicaments ont circulé.', ta: 'எடுத்துக்காட்டாக, பெருந்தொற்றுக் காலத்தில் மருந்துகள் பற்றி நிறையப் பொய்த் தகவல்கள் பரவின.' },
          { fr: 'Je pense que l’école devrait apprendre aux jeunes à vérifier une information.', ta: 'ஒரு தகவலைச் சரிபார்க்கப் பள்ளி இளைஞர்களுக்குக் கற்றுக்கொடுக்க வேண்டும் என்று நினைக்கிறேன்.' },
          { fr: 'En conclusion, les réseaux sociaux ne sont pas mauvais en soi, mais il faut les utiliser avec un esprit critique.', ta: 'முடிவாக, சமூக ஊடகங்கள் தாமாகவே கெட்டவை அல்ல, ஆனால் அவற்றை விமர்சனப் பார்வையுடன் பயன்படுத்த வேண்டும்.' }
        ]
      }
    ],
    grid: [
      { ta: 'நேர்காணலில் என் பழக்கங்களை விவரங்களுடனும் எடுத்துக்காட்டுகளுடனும் பேசினேன்.', points: 3 },
      { ta: 'உரையாடல் பயிற்சியில் பிரச்சினையை விளக்கி, மரியாதையாகப் பேசி ஒரு தீர்வுக்கு வந்தேன்.', points: 5 },
      { ta: 'ஆவணத்தின் தலைப்பைத் தெளிவாக அறிமுகப்படுத்தினேன்.', points: 4 },
      { ta: 'என் கருத்தை வாதங்கள், எடுத்துக்காட்டுகள், ஒரு எதிர்வாதத்துடன் ஒழுங்காக முன்வைத்தேன்.', points: 5 },
      { ta: 'தலைப்புகளுக்கு ஏற்ற பல்வேறு சொற்களைப் பயன்படுத்தினேன்.', points: 3 },
      { ta: 'இலக்கணமும் உச்சரிப்பும் போதுமான அளவு சரி, பேச்சு தடையின்றி ஓடியது.', points: 5 }
    ]
  }
};

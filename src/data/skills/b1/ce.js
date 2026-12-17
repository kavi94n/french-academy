// Unités de compréhension des écrits B1. BROUILLON : à faire relire par un enseignant de FLE tamoulophone.
// Documents originaux rédigés pour l'application (pas de sujets officiels). Format : voir ../../skill-catalog.js.
export default [
  {
    id: 1,
    title: { fr: 'Les jardins partagés', ta: 'பகிர்ந்த தோட்டங்கள்' },
    intro: 'ஒரு செய்திக் கட்டுரையைப் படித்து, ஒரு நகரத் திட்டத்தின் நோக்கம், நன்மைகள், வரம்புகள் ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'ஒரு பிராந்தியச் செய்தித்தாளில் வெளியான இந்தக் கட்டுரை, நகரங்களில் பெருகிவரும் பகிர்ந்த தோட்டங்களைப் பற்றியது. ஆசிரியர் என்ன நன்மைகளைச் சொல்கிறார், என்ன சிக்கல்களைக் குறிப்பிடுகிறார் என்று கவனமாகப் படியுங்கள்.',
    document: {
      kind: 'Article',
      title: 'En ville, les jardins partagés poussent partout',
      paragraphs: [
        'Entre deux immeubles, sur un ancien parking ou au pied d’une école : les jardins partagés se multiplient dans nos villes. Le principe est simple. La mairie prête un terrain à une association, et les habitants cultivent ensemble légumes, fleurs et herbes aromatiques.',
        'Pour les participants, l’intérêt n’est pas seulement de manger des tomates fraîches. « Ici, j’ai rencontré des voisins que je croisais depuis dix ans sans leur parler », raconte Fatou, 62 ans. Les jardins servent aussi de lieu d’apprentissage : des écoles y organisent des ateliers sur la nature.',
        'Tout n’est pas parfait pour autant. Les listes d’attente sont longues, et certains jardiniers regrettent que des parcelles restent abandonnées pendant l’été. Pour éviter ce problème, plusieurs associations demandent désormais aux membres de signer une charte et de participer à des journées de travail collectif.'
      ]
    },
    glossary: [
      { fr: 'se multiplier', ta: 'பெருகுதல், அதிகரித்தல்' },
      { fr: 'prêter un terrain', ta: 'நிலத்தைக் கடனாக (பயன்பாட்டுக்கு) கொடுத்தல்' },
      { fr: 'cultiver', ta: 'பயிரிடுதல்' },
      { fr: 'une liste d’attente', ta: 'காத்திருப்புப் பட்டியல்' },
      { fr: 'une parcelle', ta: 'நிலத்தின் ஒரு சிறு பகுதி' },
      { fr: 'une charte', ta: 'விதிமுறைகளின் ஒப்பந்தம்' }
    ],
    questions: [
      { fr: 'Qui fournit le terrain des jardins partagés ?', ta: 'பகிர்ந்த தோட்டங்களுக்கான நிலத்தை யார் தருகிறார்கள்?', options: ['Les écoles', 'La mairie', 'Les habitants'], answer: 1, explanation: '"La mairie prête un terrain à une association" = நகராட்சி நிலத்தைக் கொடுக்கிறது.' },
      { fr: 'Selon Fatou, quel est l’intérêt principal du jardin ?', ta: 'ஃபத்துவின் கருத்தில், தோட்டத்தின் முக்கிய நன்மை என்ன?', options: ['Manger des légumes gratuits', 'Rencontrer ses voisins', 'Faire du sport'], answer: 1, explanation: 'பல ஆண்டுகளாகப் பேசாத அண்டை வீட்டாரை அவள் அங்கே சந்தித்தாள்: சமூகத் தொடர்பு.' },
      { fr: 'Comment les écoles utilisent-elles les jardins ?', ta: 'பள்ளிகள் தோட்டங்களை எப்படிப் பயன்படுத்துகின்றன?', options: ['Pour des ateliers sur la nature', 'Pour la cantine', 'Pour le sport'], answer: 0, explanation: '"des écoles y organisent des ateliers sur la nature" = இயற்கை பற்றிய பட்டறைகள்.' },
      { fr: 'Quel problème l’article mentionne-t-il ?', ta: 'கட்டுரை குறிப்பிடும் பிரச்சினை என்ன?', options: ['Le manque d’eau', 'Des parcelles abandonnées en été', 'Le prix trop élevé'], answer: 1, explanation: '"des parcelles restent abandonnées pendant l’été" = கோடையில் சில பகுதிகள் கைவிடப்படுகின்றன.' },
      { fr: 'Quelle solution certaines associations proposent-elles ?', ta: 'சில சங்கங்கள் முன்மொழியும் தீர்வு என்ன?', options: ['Fermer les jardins l’été', 'Faire signer une charte et organiser du travail collectif', 'Embaucher des jardiniers'], answer: 1, explanation: 'உறுப்பினர்கள் ஒப்பந்தத்தில் கையொப்பமிட்டு, கூட்டுப் பணி நாட்களில் பங்கேற்க வேண்டும்.' }
    ]
  },
  {
    id: 2,
    title: { fr: 'La réponse du service client', ta: 'வாடிக்கையாளர் சேவையின் பதில்' },
    intro: 'ஒரு புகாருக்கு நிறுவனம் அனுப்பிய பதில் மின்னஞ்சலைப் படித்து, அவர்கள் ஏற்றுக்கொள்வதையும் முன்மொழிவதையும் புரிந்துகொள்ளுங்கள்.',
    situation: 'நீங்கள் இணையத்தில் வாங்கிய சலவை இயந்திரம் உடைந்த நிலையில் வந்ததாகப் புகார் அளித்தீர்கள். நிறுவனம் இந்தப் பதிலை அனுப்பியுள்ளது. அவர்கள் என்ன முன்மொழிகிறார்கள், நீங்கள் என்ன செய்ய வேண்டும் என்று படியுங்கள்.',
    document: {
      kind: 'Courriel',
      title: 'Objet : votre réclamation n° 45821',
      paragraphs: [
        'Madame, Monsieur,',
        'Nous avons bien reçu votre réclamation concernant le lave-linge livré le 3 mars, dont la porte était cassée. Nous vous présentons toutes nos excuses pour ce désagrément.',
        'Nous vous proposons deux solutions : soit un échange gratuit de l’appareil, avec une livraison sous dix jours ; soit un remboursement intégral, qui sera effectué dans un délai de quinze jours après la reprise de l’appareil.',
        'Merci de nous indiquer votre choix en répondant à ce courriel avant le 20 mars. Un transporteur viendra récupérer l’appareil à votre domicile ; vous n’avez rien à payer.',
        'Le service client'
      ]
    },
    glossary: [
      { fr: 'une réclamation', ta: 'புகார்' },
      { fr: 'un désagrément', ta: 'சிரமம், தொந்தரவு' },
      { fr: 'un échange', ta: 'மாற்றித் தருதல்' },
      { fr: 'un remboursement intégral', ta: 'முழுப் பணத்தையும் திருப்பித் தருதல்' },
      { fr: 'la reprise', ta: 'திரும்பப் பெறுதல்' },
      { fr: 'un transporteur', ta: 'பொருள் எடுத்துச் செல்லும் நிறுவனம்' }
    ],
    questions: [
      { fr: 'Quel était le problème du lave-linge ?', ta: 'சலவை இயந்திரத்தின் பிரச்சினை என்ன?', options: ['Il ne démarrait pas', 'La porte était cassée', 'Il était trop bruyant'], answer: 1, explanation: '"dont la porte était cassée" = அதன் கதவு உடைந்திருந்தது.' },
      { fr: 'Combien de solutions l’entreprise propose-t-elle ?', ta: 'நிறுவனம் எத்தனை தீர்வுகளை முன்மொழிகிறது?', options: ['Une', 'Deux', 'Trois'], answer: 1, explanation: '"soit … soit …" = இரண்டு தீர்வுகள்: மாற்றுதல் அல்லது பணம் திருப்புதல்.' },
      { fr: 'En cas de remboursement, quand sera-t-il effectué ?', ta: 'பணம் திருப்பித் தரப்பட்டால், அது எப்போது?', options: ['Immédiatement', 'Quinze jours après la reprise de l’appareil', 'Dix jours après la commande'], answer: 1, explanation: '"dans un délai de quinze jours après la reprise" = இயந்திரத்தைத் திரும்பப் பெற்ற பதினைந்து நாட்களுக்குள்.' },
      { fr: 'Que doit faire le client ?', ta: 'வாடிக்கையாளர் என்ன செய்ய வேண்டும்?', options: ['Rapporter l’appareil au magasin', 'Indiquer son choix avant le 20 mars', 'Appeler le transporteur'], answer: 1, explanation: '"Merci de nous indiquer votre choix … avant le 20 mars" = மார்ச் 20க்கு முன் தேர்வைத் தெரிவித்தல்.' },
      { fr: 'Le client doit-il payer le transport ?', ta: 'போக்குவரத்துக்கு வாடிக்கையாளர் பணம் செலுத்த வேண்டுமா?', options: ['Oui, en partie', 'Non, rien', 'Oui, entièrement'], answer: 1, explanation: '"vous n’avez rien à payer" = நீங்கள் எதுவும் செலுத்த வேண்டியதில்லை.' }
    ]
  },
  {
    id: 3,
    title: { fr: 'Témoignage : apprendre une langue à 40 ans', ta: 'அனுபவப் பகிர்வு: 40 வயதில் ஒரு மொழி கற்றல்' },
    intro: 'ஒரு இணைய மன்றத்தில் ஒருவர் எழுதிய அனுபவப் பகிர்வைப் படித்து, அவருடைய சிரமங்கள், உத்திகள், அறிவுரைகள் ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'மொழி கற்போருக்கான ஓர் இணைய மன்றத்தில், சுரேஷ் என்பவர் தன் அனுபவத்தைப் பகிர்கிறார். அவர் ஏன் பிரெஞ்சு கற்கத் தொடங்கினார், என்ன சிரமங்கள், என்ன உதவியது, என்ன அறிவுரை கூறுகிறார் என்று படியுங்கள்.',
    document: {
      kind: 'Forum',
      title: 'Mon expérience : on n’est jamais trop vieux pour apprendre',
      paragraphs: [
        'Je suis arrivé en France à 40 ans, sans parler un mot de français. Au début, je comptais sur mes enfants pour tout traduire, et je me sentais vraiment dépendant. C’est pour cette raison que j’ai décidé de prendre des cours.',
        'Le plus difficile, pour moi, a été la prononciation : les sons [y] et les voyelles nasales n’existent pas en tamoul. J’avais aussi peur de faire des erreurs devant les autres, alors je ne parlais presque pas.',
        'Ce qui m’a aidé ? D’abord, écouter la radio tous les jours dans le bus, même sans tout comprendre. Ensuite, accepter de me tromper : les Français sont souvent patients quand on fait un effort. Mon conseil : fixez-vous de petits objectifs, par exemple apprendre cinq mots par jour, et parlez dès que vous pouvez !'
      ]
    },
    glossary: [
      { fr: 'compter sur quelqu’un', ta: 'ஒருவரை நம்பியிருத்தல்' },
      { fr: 'dépendant(e)', ta: 'பிறரைச் சார்ந்திருக்கும்' },
      { fr: 'avoir peur de', ta: '… க்குப் பயப்படுதல்' },
      { fr: 'se tromper', ta: 'தவறு செய்தல்' },
      { fr: 'patient(e)', ta: 'பொறுமையுள்ள' },
      { fr: 'se fixer un objectif', ta: 'ஓர் இலக்கை நிர்ணயித்தல்' }
    ],
    questions: [
      { fr: 'Pourquoi Suresh a-t-il commencé les cours ?', ta: 'சுரேஷ் ஏன் வகுப்புகளைத் தொடங்கினார்?', options: ['Pour trouver un travail', 'Parce qu’il se sentait dépendant de ses enfants', 'Pour passer un examen'], answer: 1, explanation: 'பிள்ளைகள் மொழிபெயர்ப்பதை நம்பியிருந்ததால் சார்ந்திருப்பதாக உணர்ந்தார்: அதுவே காரணம்.' },
      { fr: 'Quelle a été sa plus grande difficulté ?', ta: 'அவருடைய மிகப் பெரிய சிரமம் எது?', options: ['La grammaire', 'La prononciation', 'L’écriture'], answer: 1, explanation: '"Le plus difficile, pour moi, a été la prononciation" = உச்சரிப்பு.' },
      { fr: 'Pourquoi ne parlait-il presque pas au début ?', ta: 'தொடக்கத்தில் அவர் ஏன் அதிகம் பேசவில்லை?', options: ['Il avait peur de faire des erreurs', 'Il était trop fatigué', 'Il n’avait pas le temps'], answer: 0, explanation: '"J’avais peur de faire des erreurs devant les autres" = மற்றவர் முன் தவறு செய்யப் பயந்தார்.' },
      { fr: 'Qu’est-ce qui l’a aidé ?', ta: 'அவருக்கு என்ன உதவியது?', options: ['Regarder des films sous-titrés', 'Écouter la radio et accepter ses erreurs', 'Prendre des cours particuliers'], answer: 1, explanation: 'தினமும் வானொலி கேட்டதும், தவறு செய்வதை ஏற்றுக்கொண்டதும் உதவின.' },
      { fr: 'Quel est son conseil principal ?', ta: 'அவருடைய முக்கிய அறிவுரை என்ன?', options: ['Se fixer de petits objectifs et parler vite', 'Attendre de bien maîtriser la grammaire', 'Apprendre seul à la maison'], answer: 0, explanation: '"fixez-vous de petits objectifs … et parlez dès que vous pouvez" = சிறிய இலக்குகள், விரைவில் பேசத் தொடங்குதல்.' }
    ]
  },
  {
    id: 4,
    title: { fr: 'Le règlement de la médiathèque', ta: 'நூலக விதிமுறைகள்' },
    intro: 'ஒரு பொது நூலகத்தின் விதிமுறைகளைப் படித்து, உறுப்பினராகும் முறை, கடன் வாங்கும் விதிகள், தாமதத்தின் விளைவுகள் ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'உங்கள் நகரின் பொது நூலகத்தில் (médiathèque) உறுப்பினராக விரும்புகிறீர்கள். அதன் இணையதளத்தில் உள்ள விதிமுறைகளின் இந்தப் பகுதியைப் படியுங்கள்.',
    document: {
      kind: 'Règlement',
      title: 'Médiathèque municipale – Conditions de prêt',
      paragraphs: [
        'Inscription : elle est gratuite pour les habitants de la commune, sur présentation d’une pièce d’identité et d’un justificatif de domicile de moins de trois mois. Pour les autres personnes, elle coûte 20 € par an.',
        'Prêt : chaque abonné peut emprunter jusqu’à dix documents (livres, DVD, magazines) pour une durée de trois semaines. Le prêt peut être prolongé une fois, en ligne ou à l’accueil, sauf si le document est réservé par un autre lecteur.',
        'Retards : en cas de retard de plus de quinze jours, l’abonné ne peut plus emprunter tant qu’il n’a pas rendu ses documents. Tout document perdu ou abîmé doit être remplacé ou remboursé.'
      ]
    },
    glossary: [
      { fr: 'une pièce d’identité', ta: 'அடையாள ஆவணம்' },
      { fr: 'un justificatif de domicile', ta: 'முகவரிச் சான்று' },
      { fr: 'emprunter', ta: 'கடனாகப் பெறுதல் (இரவல்)' },
      { fr: 'prolonger', ta: 'நீட்டித்தல்' },
      { fr: 'un abonné', ta: 'உறுப்பினர்' },
      { fr: 'abîmé(e)', ta: 'சேதமடைந்த' }
    ],
    questions: [
      { fr: 'Pour un habitant de la ville, combien coûte l’inscription ?', ta: 'நகரில் வசிப்பவருக்கு உறுப்பினர் கட்டணம் எவ்வளவு?', options: ['Rien', '10 €', '20 €'], answer: 0, explanation: '"elle est gratuite pour les habitants de la commune" = நகரவாசிகளுக்கு இலவசம்.' },
      { fr: 'Quels documents faut-il présenter pour s’inscrire ?', ta: 'பதிவுக்கு எந்த ஆவணங்கள் தேவை?', options: ['Une photo et un chèque', 'Une pièce d’identité et un justificatif de domicile récent', 'Un diplôme'], answer: 1, explanation: 'அடையாள ஆவணமும் மூன்று மாதத்துக்குள்ளான முகவரிச் சான்றும்.' },
      { fr: 'Combien de temps peut-on garder un livre au maximum, avec une prolongation ?', ta: 'நீட்டிப்புடன் ஒரு புத்தகத்தை அதிகபட்சம் எவ்வளவு காலம் வைத்திருக்கலாம்?', options: ['Trois semaines', 'Six semaines', 'Deux mois'], answer: 1, explanation: 'மூன்று வாரங்கள், ஒருமுறை நீட்டிக்கலாம்: மொத்தம் ஆறு வாரங்கள்.' },
      { fr: 'Quand ne peut-on pas prolonger un prêt ?', ta: 'எப்போது கடனை நீட்டிக்க முடியாது?', options: ['Le week-end', 'Si un autre lecteur a réservé le document', 'Si on a moins de 18 ans'], answer: 1, explanation: '"sauf si le document est réservé par un autre lecteur" = வேறொருவர் முன்பதிவு செய்திருந்தால்.' },
      { fr: 'Que se passe-t-il après quinze jours de retard ?', ta: 'பதினைந்து நாள் தாமதத்துக்குப் பின் என்ன நடக்கும்?', options: ['On paie une amende de 20 €', 'On ne peut plus emprunter avant de rendre ses documents', 'L’inscription est annulée'], answer: 1, explanation: 'ஆவணங்களைத் திருப்பித் தரும் வரை மேலும் கடன் பெற முடியாது.' }
    ]
  },
  {
    id: 5,
    title: { fr: 'Le vélo en ville : la solution ?', ta: 'நகரில் மிதிவண்டி: தீர்வா?' },
    intro: 'ஒரு கருத்துக் கட்டுரையைப் படித்து, ஆசிரியரின் நிலைப்பாட்டையும் வாதங்களையும் எதிர்வாதங்களையும் அடையாளம் காணுங்கள்.',
    situation: 'ஒரு செய்தி இணையதளத்தில் வெளியான இந்தக் கருத்துக் கட்டுரை நகரங்களில் மிதிவண்டிப் பயன்பாடு பற்றியது. ஆசிரியர் என்ன நினைக்கிறார், என்ன வாதங்களை முன்வைக்கிறார், எந்த வரம்புகளை ஒப்புக்கொள்கிறார் என்று படியுங்கள்.',
    document: {
      kind: 'Article d’opinion',
      title: 'Pédaler pour respirer',
      paragraphs: [
        'Depuis cinq ans, le nombre de cyclistes a doublé dans les grandes villes françaises. Je suis convaincue que c’est une excellente nouvelle. Le vélo ne pollue pas, il ne fait pas de bruit et il permet de rester en forme sans aller à la salle de sport.',
        'Il est vrai que tout le monde ne peut pas abandonner sa voiture. Les personnes âgées, les familles avec de jeunes enfants ou ceux qui habitent loin de leur travail ont encore besoin d’autres solutions. De plus, rouler à vélo reste dangereux là où les pistes cyclables sont rares.',
        'C’est pourquoi les villes doivent aller plus loin : construire des pistes sécurisées, installer des parkings à vélos près des gares et aider financièrement ceux qui veulent acheter un vélo électrique. Le vélo ne résoudra pas tout, mais il fait partie de la solution.'
      ]
    },
    glossary: [
      { fr: 'un(e) cycliste', ta: 'மிதிவண்டி ஓட்டுபவர்' },
      { fr: 'doubler', ta: 'இரட்டிப்பாதல்' },
      { fr: 'convaincu(e)', ta: 'உறுதியாக நம்பும்' },
      { fr: 'une piste cyclable', ta: 'மிதிவண்டிப் பாதை' },
      { fr: 'sécurisé(e)', ta: 'பாதுகாப்பான' },
      { fr: 'résoudre', ta: 'தீர்த்தல்' }
    ],
    questions: [
      { fr: 'Comment a évolué le nombre de cyclistes ?', ta: 'மிதிவண்டி ஓட்டுபவர்களின் எண்ணிக்கை எப்படி மாறியுள்ளது?', options: ['Il a doublé', 'Il a baissé', 'Il est stable'], answer: 0, explanation: '"le nombre de cyclistes a doublé" = இரட்டிப்பாகியுள்ளது.' },
      { fr: 'Quelle est l’opinion de l’auteure ?', ta: 'ஆசிரியரின் கருத்து என்ன?', options: ['Elle est contre le vélo', 'Elle est favorable au vélo', 'Elle n’a pas d’avis'], answer: 1, explanation: '"Je suis convaincue que c’est une excellente nouvelle" = அவர் ஆதரிக்கிறார்.' },
      { fr: 'Quelle limite reconnaît-elle ?', ta: 'அவர் எந்த வரம்பை ஒப்புக்கொள்கிறார்?', options: ['Le vélo coûte trop cher', 'Tout le monde ne peut pas abandonner la voiture', 'Le vélo pollue'], answer: 1, explanation: '"Il est vrai que tout le monde ne peut pas abandonner sa voiture" = எல்லோராலும் காரைக் கைவிட முடியாது.' },
      { fr: 'Pourquoi le vélo peut-il être dangereux ?', ta: 'மிதிவண்டி ஏன் ஆபத்தானதாக இருக்கலாம்?', options: ['À cause du manque de pistes cyclables', 'À cause de la pluie', 'À cause des piétons'], answer: 0, explanation: '"là où les pistes cyclables sont rares" = மிதிவண்டிப் பாதைகள் குறைவான இடங்களில்.' },
      { fr: 'Que propose l’auteure aux villes ?', ta: 'ஆசிரியர் நகரங்களுக்கு என்ன முன்மொழிகிறார்?', options: ['Interdire les voitures', 'Construire des pistes sécurisées et aider à acheter des vélos électriques', 'Rendre les transports gratuits'], answer: 1, explanation: 'பாதுகாப்பான பாதைகள், நிலையங்களுக்கு அருகில் நிறுத்துமிடங்கள், மின் மிதிவண்டிக்கு நிதியுதவி.' }
    ]
  },
  {
    id: 6,
    title: { fr: 'La semaine de quatre jours', ta: 'நான்கு நாள் வேலை வாரம்' },
    intro: 'நான்கு நாள் வேலை வாரம் பற்றிய ஒரு செய்திக் கட்டுரையைப் படித்து, நன்மைகள், குறைகள், வெவ்வேறு கருத்துகள் ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'ஒரு பிரெஞ்சு நாளிதழில் வேலை நேரம் பற்றிய ஒரு கட்டுரை வந்துள்ளது. எழுதியவர் எதை விவரிக்கிறார், யார் ஆதரிக்கிறார்கள், யார் தயங்குகிறார்கள் என்று கவனியுங்கள்.',
    document: {
      kind: 'Article',
      title: 'Travailler quatre jours au lieu de cinq : le bon calcul ?',
      paragraphs: [
        'Depuis un an, une entreprise de transport de Nantes teste la semaine de quatre jours. Les salariés travaillent le même nombre d’heures, mais sur quatre journées un peu plus longues, et ils sont libres le vendredi.',
        'Les premiers résultats sont encourageants : les absences ont diminué de 20 % et la plupart des employés se disent moins fatigués. « J’ai enfin du temps pour mes enfants », explique Leïla, préparatrice de commandes.',
        'Cependant, tout le monde n’est pas convaincu. Certains salariés trouvent les journées de neuf heures épuisantes, surtout dans les métiers physiques. Les clients, eux, se plaignent parfois de ne pas pouvoir joindre le service le vendredi.',
        'Pour la direction, l’expérience reste positive, à condition de bien organiser les équipes. Elle a donc décidé de la prolonger jusqu’à la fin de l’année avant de prendre une décision définitive.'
      ],
      ta: [
        'ஓராண்டாக, நாந்த் நகரிலுள்ள ஒரு போக்குவரத்து நிறுவனம் நான்கு நாள் வேலை வாரத்தைச் சோதிக்கிறது. ஊழியர்கள் அதே மணி நேரம் வேலை செய்கிறார்கள், ஆனால் சற்று நீண்ட நான்கு நாட்களில்; வெள்ளிக்கிழமை அவர்களுக்கு விடுமுறை.',
        'முதல் முடிவுகள் நம்பிக்கை அளிக்கின்றன: விடுப்புகள் 20 % குறைந்தன, பெரும்பாலான ஊழியர்கள் குறைவாகக் களைப்படைவதாகச் சொல்கிறார்கள். « இறுதியாக என் குழந்தைகளுக்கு நேரம் கிடைக்கிறது » என்கிறார் சரக்குத் தயாரிப்பாளர் லெய்லா.',
        'ஆனாலும் எல்லோரும் ஒப்புக்கொள்ளவில்லை. சில ஊழியர்களுக்கு, குறிப்பாக உடல் உழைப்பு வேலைகளில், ஒன்பது மணி நேர நாட்கள் மிகவும் களைப்பூட்டுகின்றன. வெள்ளிக்கிழமை சேவையைத் தொடர்புகொள்ள முடியவில்லை என்று வாடிக்கையாளர்கள் சில நேரம் புகார் செய்கிறார்கள்.',
        'நிர்வாகத்துக்கு, அணிகளை நன்றாக ஒழுங்கமைத்தால் இந்தச் சோதனை நேர்மறையானதே. எனவே இறுதி முடிவு எடுப்பதற்கு முன் ஆண்டு இறுதி வரை அதை நீட்டிக்க முடிவு செய்துள்ளது.'
      ]
    },
    glossary: [
      { fr: 'tester', ta: 'சோதித்துப் பார்த்தல்' },
      { fr: 'les absences', ta: 'வேலைக்கு வராத நாட்கள்' },
      { fr: 'épuisant', ta: 'மிகவும் களைப்பூட்டும்' },
      { fr: 'joindre quelqu’un', ta: 'ஒருவரைத் தொடர்புகொள்ளுதல்' },
      { fr: 'définitif', ta: 'இறுதியான' }
    ],
    expressions: [
      { fr: 'Tout le monde n’est pas convaincu.', ta: 'எல்லோரும் ஒப்புக்கொள்ளவில்லை (சிலர் சந்தேகத்துடன் இருக்கிறார்கள்).' },
      { fr: 'à condition de…', ta: '… என்ற நிபந்தனையில்' }
    ],
    grammar: [
      { fr: 'cependant', ta: 'முரணைக் காட்டும் இணைப்புச்சொல் (எனினும்): நேர்மறை முடிவுகளுக்குப் பின் எதிர்க் கருத்துகள் வருகின்றன.' },
      { fr: 'se dire + adjectif', ta: '« ils se disent moins fatigués » = தாங்கள் குறைவாகக் களைப்படைவதாகச் சொல்கிறார்கள்.' }
    ],
    questions: [
      { kind: 'idee', fr: 'De quoi parle l’article ?', ta: 'கட்டுரை எதைப் பற்றியது?', options: ['D’une entreprise qui teste la semaine de quatre jours', 'D’une grève des transports', 'D’une nouvelle loi sur les salaires'], answer: 0, explanation: 'நாந்த் நகர நிறுவனம் ஒன்று நான்கு நாள் வேலை வாரத்தைச் சோதிப்பது பற்றியது.' },
      { kind: 'vf', fr: 'Les salariés travaillent moins d’heures qu’avant.', ta: 'ஊழியர்கள் முன்பைவிடக் குறைவான மணி நேரம் வேலை செய்கிறார்கள். சரியா தவறா?', options: ['Vrai', 'Faux', 'Le texte ne le dit pas'], answer: 1, explanation: 'தவறு: « le même nombre d’heures » — அதே மணி நேரம், ஆனால் நான்கு நாட்களில்.' },
      { kind: 'nombre', fr: 'De combien les absences ont-elles diminué ?', ta: 'விடுப்புகள் எவ்வளவு குறைந்தன?', options: ['De 9 %', 'De 20 %', 'De 4 %'], answer: 1, explanation: '« les absences ont diminué de 20 % ». = விடுப்புகள் 20 சதவீதம் குறைந்தன.' },
      { kind: 'info', fr: 'Quel problème rencontrent les clients ?', ta: 'வாடிக்கையாளர்களுக்கு என்ன பிரச்சினை?', options: ['Les prix ont augmenté.', 'Ils ne peuvent pas joindre le service le vendredi.', 'Les livraisons sont en retard.'], answer: 1, explanation: '« ne pas pouvoir joindre le service le vendredi » = வெள்ளிக்கிழமை தொடர்புகொள்ள முடியவில்லை.' },
      { kind: 'mot', fr: 'Dans le texte, « épuisantes » veut dire…', ta: 'உரையில் « épuisantes » என்பதன் பொருள்…', options: ['très fatigantes', 'très courtes', 'très bien payées'], answer: 0, explanation: '« épuisant » = மிகவும் களைப்பூட்டும்.' },
      { kind: 'intention', fr: 'Quelle est la position de la direction ?', ta: 'நிர்வாகத்தின் நிலைப்பாடு என்ன?', options: ['Elle arrête l’expérience.', 'Elle prolonge l’expérience avant de décider.', 'Elle impose la semaine de quatre jours à tous.'], answer: 1, explanation: '« Elle a donc décidé de la prolonger jusqu’à la fin de l’année avant de prendre une décision définitive. » = இறுதி முடிவுக்கு முன் சோதனையை ஆண்டு இறுதி வரை நீட்டிக்கிறது.' }
    ]
  },
  {
    id: 7,
    title: { fr: 'Une critique de film', ta: 'ஒரு திரைப்பட விமர்சனம்' },
    intro: 'ஒரு திரைப்பட விமர்சனத்தைப் படித்து, கதை, விமர்சகரின் பாராட்டுகள், குறைகள், அவரது முடிவு ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'ஒரு கலாசார இதழில் புதிய பிரெஞ்சுப் படம் ஒன்றின் விமர்சனம் வந்துள்ளது. இந்தப் படத்தைப் பார்க்கலாமா என்று முடிவு செய்ய அதைப் படியுங்கள்.',
    document: {
      kind: 'Critique',
      title: '« Le Dernier Quai » : un premier film touchant',
      paragraphs: [
        'Dans « Le Dernier Quai », la réalisatrice Inès Moreau raconte l’histoire d’Amir, un docker de Marseille qui doit quitter son travail après trente ans, car le port va être automatisé.',
        'Le film est d’abord une réussite grâce à son acteur principal, Karim Saïdi, bouleversant de vérité. Les scènes avec sa fille, qui veut partir étudier à Paris, sont particulièrement émouvantes.',
        'On peut regretter quelques longueurs au milieu du film et une fin un peu trop prévisible. La musique, très présente, devient parfois envahissante.',
        'Malgré ces défauts, « Le Dernier Quai » pose des questions importantes sur le travail et la dignité. Un premier film sincère, à voir en salle dès mercredi.'
      ],
      ta: [
        '« லெ தெர்னியே கே » படத்தில், இயக்குநர் இனெஸ் மொரோ, மார்செய் துறைமுகத் தொழிலாளி அமீரின் கதையைச் சொல்கிறார்; துறைமுகம் தானியங்கிமயமாவதால் முப்பது ஆண்டுகளுக்குப் பின் அவர் வேலையை விட வேண்டியுள்ளது.',
        'முதலாவதாக, இந்தப் படம் வெற்றி பெறுவது அதன் முதன்மை நடிகர் கரீம் சயீதியால்; அவரது நடிப்பு உண்மையாக நெஞ்சைத் தொடுகிறது. பாரிஸில் படிக்கச் செல்ல விரும்பும் அவரது மகளுடனான காட்சிகள் குறிப்பாக நெகிழ்ச்சியானவை.',
        'படத்தின் நடுவில் சில இழுவையான பகுதிகளும், எளிதில் ஊகிக்கக்கூடிய முடிவும் வருத்தம் தருகின்றன. அதிகம் ஒலிக்கும் இசை சில நேரம் தொந்தரவாகிறது.',
        'இந்தக் குறைகள் இருந்தும், இந்தப் படம் வேலை, கண்ணியம் பற்றி முக்கியமான கேள்விகளை எழுப்புகிறது. ஒரு நேர்மையான முதல் படம்; புதன் முதல் திரையரங்குகளில் பாருங்கள்.'
      ]
    },
    glossary: [
      { fr: 'un docker', ta: 'துறைமுகச் சரக்குத் தொழிலாளி' },
      { fr: 'automatiser', ta: 'தானியங்கிமயமாக்குதல்' },
      { fr: 'bouleversant', ta: 'நெஞ்சை உலுக்கும்' },
      { fr: 'des longueurs', ta: 'இழுவையான, சலிப்பான பகுதிகள்' },
      { fr: 'prévisible', ta: 'எளிதில் ஊகிக்கக்கூடிய' },
      { fr: 'envahissant', ta: 'அளவுக்கு மீறி ஆக்கிரமிக்கும்' }
    ],
    expressions: [
      { fr: 'On peut regretter…', ta: '… என்பது வருத்தமளிக்கிறது (விமர்சனத்தில் குறையை மென்மையாகச் சொல்லும் வழி).' },
      { fr: 'à voir en salle', ta: 'திரையரங்கில் பார்க்க வேண்டியது' }
    ],
    grammar: [
      { fr: 'malgré + nom', ta: '« Malgré ces défauts » = இந்தக் குறைகள் இருந்தும் (malgré-க்குப் பின் பெயர்ச்சொல்).' }
    ],
    questions: [
      { kind: 'resume', fr: 'Quelle est l’histoire du film ?', ta: 'படத்தின் கதை என்ன?', options: ['Un docker qui doit quitter son travail', 'Une étudiante qui devient actrice', 'Un voyage en bateau'], answer: 0, explanation: 'துறைமுகம் தானியங்கிமயமாவதால் அமீர் வேலையை விட வேண்டியுள்ளது.' },
      { kind: 'info', fr: 'Qu’est-ce que le critique apprécie le plus ?', ta: 'விமர்சகருக்கு எது மிகவும் பிடித்தது?', options: ['La musique', 'La fin du film', 'Le jeu de l’acteur principal'], answer: 2, explanation: '« une réussite grâce à son acteur principal, … bouleversant de vérité ». = முதன்மை நடிகரின் உண்மையான, நெஞ்சைத் தொடும் நடிப்பு.' },
      { kind: 'info', fr: 'Que veut faire la fille d’Amir ?', ta: 'அமீரின் மகள் என்ன செய்ய விரும்புகிறாள்?', options: ['Travailler au port', 'Partir étudier à Paris', 'Devenir réalisatrice'], answer: 1, explanation: '« sa fille, qui veut partir étudier à Paris ». = அவள் பாரிஸில் படிக்கச் செல்ல விரும்புகிறாள்.' },
      { kind: 'mot', fr: 'Une fin « prévisible », c’est une fin…', ta: '« prévisible » முடிவு என்பது…', options: ['qu’on devine facilement', 'très surprenante', 'très triste'], answer: 0, explanation: '« prévisible » = முன்கூட்டியே ஊகிக்கக்கூடிய.' },
      { kind: 'vf', fr: 'Le critique trouve la musique parfaite.', ta: 'விமர்சகருக்கு இசை முழுமையாகப் பிடித்தது. சரியா தவறா?', options: ['Vrai', 'Faux', 'Le texte ne le dit pas'], answer: 1, explanation: 'தவறு: இசை « parfois envahissante » — சில நேரம் தொந்தரவாக உள்ளது.' },
      { kind: 'intention', fr: 'Globalement, le critique…', ta: 'மொத்தத்தில் விமர்சகர்…', options: ['recommande le film malgré quelques défauts', 'déconseille le film', 'n’a pas vu le film'], answer: 0, explanation: '« Malgré ces défauts… à voir en salle » — குறைகள் இருந்தும் பரிந்துரைக்கிறார்.' }
    ]
  },
  {
    id: 8,
    title: { fr: 'Faire reconnaître son diplôme', ta: 'உங்கள் பட்டத்தை அங்கீகரிக்கச் செய்தல்' },
    intro: 'வெளிநாட்டுப் பட்டத்தைப் பிரான்சில் அங்கீகரிக்கச் செய்வது பற்றிய ஒரு நடைமுறைக் குறிப்பைப் படித்து, படிகளையும் நிபந்தனைகளையும் புரிந்துகொள்ளுங்கள்.',
    situation: 'இலங்கையில் பெற்ற பட்டத்தைப் பிரான்சில் பயன்படுத்த விரும்புகிறீர்கள். ஓர் அரசுத் தகவல் இணையதளத்தில் இந்தக் குறிப்பைக் கண்டீர்கள்.',
    document: {
      kind: 'Fiche pratique',
      title: 'Diplôme étranger : comment obtenir une attestation de comparabilité ?',
      paragraphs: [
        'Vous avez obtenu un diplôme à l’étranger et vous souhaitez travailler ou reprendre des études en France ? L’attestation de comparabilité indique à quel niveau français correspond votre diplôme.',
        'La demande se fait uniquement en ligne. Vous devez fournir une copie de votre diplôme, le relevé de vos notes et leur traduction en français par un traducteur assermenté.',
        'Le délai de traitement est d’environ quatre mois. La démarche est gratuite, mais la traduction reste à votre charge.',
        'Attention : cette attestation n’est pas une équivalence. Pour certaines professions réglementées, comme infirmier ou médecin, une autorisation spéciale est obligatoire.'
      ],
      ta: [
        'நீங்கள் வெளிநாட்டில் பட்டம் பெற்று, பிரான்சில் வேலை செய்யவோ மீண்டும் படிக்கவோ விரும்புகிறீர்களா? உங்கள் பட்டம் எந்தப் பிரெஞ்சு நிலைக்குச் சமம் என்பதை ஒப்பீட்டுச் சான்றிதழ் காட்டுகிறது.',
        'விண்ணப்பம் இணையத்தில் மட்டுமே. உங்கள் பட்டத்தின் நகல், மதிப்பெண் பட்டியல், அங்கீகரிக்கப்பட்ட மொழிபெயர்ப்பாளர் செய்த பிரெஞ்சு மொழிபெயர்ப்பு ஆகியவற்றை வழங்க வேண்டும்.',
        'செயலாக்க நேரம் சுமார் நான்கு மாதங்கள். நடைமுறை இலவசம், ஆனால் மொழிபெயர்ப்புச் செலவு உங்களுடையது.',
        'கவனம்: இந்தச் சான்றிதழ் சமநிலை அங்கீகாரம் அல்ல. செவிலியர், மருத்துவர் போன்ற ஒழுங்குபடுத்தப்பட்ட தொழில்களுக்குச் சிறப்பு அனுமதி கட்டாயம்.'
      ]
    },
    glossary: [
      { fr: 'l’attestation de comparabilité', ta: 'ஒப்பீட்டுச் சான்றிதழ் (பட்ட நிலையைக் காட்டுவது)' },
      { fr: 'le relevé de notes', ta: 'மதிப்பெண் பட்டியல்' },
      { fr: 'un traducteur assermenté', ta: 'அங்கீகரிக்கப்பட்ட மொழிபெயர்ப்பாளர்' },
      { fr: 'le délai de traitement', ta: 'விண்ணப்பத்தைச் செயலாக்கும் நேரம்' },
      { fr: 'une profession réglementée', ta: 'சட்டத்தால் ஒழுங்குபடுத்தப்பட்ட தொழில்' }
    ],
    expressions: [
      { fr: 'à votre charge', ta: 'செலவு உங்களுடையது' },
      { fr: 'reprendre des études', ta: 'மீண்டும் படிக்கத் தொடங்குதல்' }
    ],
    grammar: [
      { fr: 'la voix passive', ta: '« La demande se fait en ligne » (se faire = செய்யப்படுகிறது) — நடைமுறைக் குறிப்புகளில் அடிக்கடி வரும் அமைப்பு.' }
    ],
    questions: [
      { kind: 'idee', fr: 'À quoi sert l’attestation de comparabilité ?', ta: 'ஒப்பீட்டுச் சான்றிதழ் எதற்குப் பயன்படும்?', options: ['À connaître le niveau français de son diplôme', 'À obtenir un titre de séjour', 'À s’inscrire à la CAF'], answer: 0, explanation: '« indique à quel niveau français correspond votre diplôme ». = உங்கள் பட்டம் எந்தப் பிரெஞ்சு நிலைக்குச் சமம் என்பதைக் காட்டுகிறது.' },
      { kind: 'info', fr: 'Comment fait-on la demande ?', ta: 'விண்ணப்பம் எப்படிச் செய்வது?', options: ['Par courrier', 'Uniquement en ligne', 'Au guichet de la mairie'], answer: 1, explanation: '« La demande se fait uniquement en ligne. » = விண்ணப்பம் இணையத்தில் மட்டுமே.' },
      { kind: 'nombre', fr: 'Combien de temps faut-il attendre ?', ta: 'எவ்வளவு காலம் காத்திருக்க வேண்டும்?', options: ['Environ quatre semaines', 'Environ quatre mois', 'Un an'], answer: 1, explanation: '« Le délai de traitement est d’environ quatre mois. » = சுமார் நான்கு மாதங்கள்.' },
      { kind: 'vf', fr: 'La démarche et la traduction sont gratuites.', ta: 'நடைமுறையும் மொழிபெயர்ப்பும் இலவசம். சரியா தவறா?', options: ['Vrai', 'Faux', 'Le texte ne le dit pas'], answer: 1, explanation: 'தவறு: நடைமுறை இலவசம், ஆனால் « la traduction reste à votre charge ».' },
      { kind: 'mot', fr: 'Un traducteur « assermenté » est…', ta: '« assermenté » மொழிபெயர்ப்பாளர் என்பவர்…', options: ['officiellement reconnu', 'très rapide', 'bénévole'], answer: 0, explanation: '« assermenté » = நீதிமன்றத்தால் அங்கீகரிக்கப்பட்ட, அதிகாரப்பூர்வ.' },
      { kind: 'intention', fr: 'Pourquoi le dernier paragraphe commence par « Attention » ?', ta: 'கடைசிப் பத்தி ஏன் « Attention » என்று தொடங்குகிறது?', options: ['Pour signaler une limite importante', 'Pour donner une bonne nouvelle', 'Pour raconter une histoire'], answer: 0, explanation: 'இந்தச் சான்றிதழ் சமநிலை அங்கீகாரம் அல்ல என்ற முக்கியக் கட்டுப்பாட்டை எச்சரிக்கிறது.' }
    ]
  },
  {
    id: 9,
    title: { fr: 'Un forum de parents : les écrans', ta: 'பெற்றோர் கலந்துரையாடல்: திரைகள்' },
    intro: 'குழந்தைகளும் திரைகளும் பற்றிய ஓர் இணைய விவாதத்தைப் படித்து, ஒவ்வொருவரின் கருத்தையும் காரணங்களையும் ஒப்பிடுங்கள்.',
    situation: 'ஒரு பெற்றோர் இணையதளத்தில் « குழந்தைகளுக்குத் திரைகளை எப்படிக் கட்டுப்படுத்துவது? » என்ற கேள்விக்கு மூவர் பதில் எழுதியுள்ளனர்.',
    document: {
      kind: 'Forum',
      title: 'Écrans et enfants : comment faites-vous ?',
      paragraphs: [
        'Sabine, 38 ans : Chez nous, pas d’écran pendant les repas ni dans les chambres. Mes enfants ont droit à une heure par jour, le soir, après les devoirs. Au début, ils protestaient, mais maintenant ils lisent beaucoup plus.',
        'Thiru, 45 ans : Je ne crois pas aux interdictions. Mon fils de quatorze ans apprend beaucoup grâce aux vidéos, notamment en anglais et en programmation. L’important, c’est de discuter avec lui de ce qu’il regarde.',
        'Marion, 31 ans : Je suis entre les deux. Pour les petits, je limite strictement, mais je pense qu’il faut surtout donner l’exemple : si nous, les parents, sommes tout le temps sur notre téléphone, les enfants feront pareil.'
      ],
      ta: [
        'சபின், 38: எங்கள் வீட்டில் உணவு நேரத்திலும் படுக்கையறைகளிலும் திரை இல்லை. என் குழந்தைகளுக்குத் தினமும் மாலை, வீட்டுப்பாடத்துக்குப் பின் ஒரு மணி நேரம் மட்டும். தொடக்கத்தில் எதிர்த்தார்கள், இப்போது அதிகம் படிக்கிறார்கள்.',
        'திரு, 45: தடைகளில் எனக்கு நம்பிக்கை இல்லை. என் பதினான்கு வயது மகன் காணொளிகளால் நிறைய கற்கிறான், குறிப்பாக ஆங்கிலமும் நிரலாக்கமும். அவன் பார்ப்பதைப் பற்றி அவனுடன் பேசுவதே முக்கியம்.',
        'மரியோன், 31: நான் இரண்டுக்கும் நடுவில். சிறு குழந்தைகளுக்குக் கண்டிப்பாகக் கட்டுப்படுத்துகிறேன், ஆனால் முக்கியமாக முன்மாதிரியாக இருக்க வேண்டும் என்று நினைக்கிறேன்: பெற்றோராகிய நாமே எப்போதும் தொலைபேசியில் இருந்தால், குழந்தைகளும் அப்படியே செய்வார்கள்.'
      ]
    },
    glossary: [
      { fr: 'avoir droit à', ta: '…க்கு உரிமை / அனுமதி இருத்தல்' },
      { fr: 'protester', ta: 'எதிர்ப்புத் தெரிவித்தல்' },
      { fr: 'une interdiction', ta: 'தடை' },
      { fr: 'la programmation', ta: 'கணினி நிரலாக்கம்' },
      { fr: 'donner l’exemple', ta: 'முன்மாதிரியாக இருத்தல்' }
    ],
    expressions: [
      { fr: 'Je suis entre les deux.', ta: 'நான் இரண்டு கருத்துகளுக்கும் நடுவில் இருக்கிறேன்.' },
      { fr: 'faire pareil', ta: 'அதையே செய்தல்' }
    ],
    grammar: [
      { fr: 'si + présent, futur', ta: '« si nous sommes tout le temps sur notre téléphone, les enfants feront pareil » — நிகழ்கால நிபந்தனை, எதிர்கால விளைவு.' }
    ],
    questions: [
      { kind: 'qui', fr: 'Qui est contre les interdictions ?', ta: 'தடைகளுக்கு எதிரானவர் யார்?', options: ['Sabine', 'Thiru', 'Marion'], answer: 1, explanation: '« Je ne crois pas aux interdictions » என்று திரு சொல்கிறார்.' },
      { kind: 'nombre', fr: 'Combien de temps d’écran ont les enfants de Sabine ?', ta: 'சபினின் குழந்தைகளுக்கு எவ்வளவு திரை நேரம்?', options: ['Une heure par jour', 'Deux heures par jour', 'Pas du tout'], answer: 0, explanation: '« une heure par jour, le soir, après les devoirs ». = தினமும் மாலை, வீட்டுப்பாடத்துக்குப் பின் ஒரு மணி நேரம்.' },
      { kind: 'info', fr: 'Selon Thiru, qu’est-ce qui est important ?', ta: 'திருவின் கருத்தில் எது முக்கியம்?', options: ['Interdire le téléphone', 'Discuter avec son fils de ce qu’il regarde', 'Acheter un ordinateur'], answer: 1, explanation: '« L’important, c’est de discuter avec lui de ce qu’il regarde. » = மகன் பார்ப்பதைப் பற்றி அவனுடன் பேசுவதே முக்கியம்.' },
      { kind: 'vf', fr: 'Les enfants de Sabine lisent moins qu’avant.', ta: 'சபினின் குழந்தைகள் முன்பைவிடக் குறைவாகப் படிக்கிறார்கள். சரியா தவறா?', options: ['Vrai', 'Faux', 'Le texte ne le dit pas'], answer: 1, explanation: 'தவறு: « maintenant ils lisent beaucoup plus » — இப்போது அதிகம் படிக்கிறார்கள்.' },
      { kind: 'expression', fr: '« Donner l’exemple » veut dire…', ta: '« donner l’exemple » என்பதன் பொருள்…', options: ['montrer le bon comportement par ses actions', 'expliquer une règle de grammaire', 'offrir un cadeau'], answer: 0, explanation: 'நாமே சரியாக நடந்து காட்டுதல் — குழந்தைகள் பெற்றோரைப் பார்த்துப் பின்பற்றுவார்கள்.' },
      { kind: 'resume', fr: 'Quelle phrase résume l’opinion de Marion ?', ta: 'மரியோனின் கருத்தை எந்த வாக்கியம் சுருக்குகிறது?', options: ['Limiter pour les petits et montrer l’exemple', 'Tout interdire', 'Laisser les enfants libres'], answer: 0, explanation: 'சிறியவர்களுக்குக் கட்டுப்பாடு, பெற்றோர் முன்மாதிரியாக இருத்தல் — இரண்டுக்கும் நடுவிலான கருத்து.' }
    ]
  },
  {
    id: 10,
    title: { fr: 'Une lettre du syndic', ta: 'குடியிருப்பு நிர்வாகத்தின் கடிதம்' },
    intro: 'குடியிருப்புக் கட்டட நிர்வாகத்தின் அலுவல் கடிதத்தைப் படித்து, முடிவுகள், செலவுகள், குடியிருப்பாளர்கள் செய்ய வேண்டியவை ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'நீங்கள் வசிக்கும் கட்டடத்தின் நிர்வாக அலுவலகத்திலிருந்து (syndic) எல்லாக் குடியிருப்பாளர்களுக்கும் ஒரு கடிதம் வந்துள்ளது.',
    document: {
      kind: 'Lettre officielle',
      title: 'Résidence Les Acacias – Travaux de rénovation',
      paragraphs: [
        'Madame, Monsieur, lors de l’assemblée générale du 12 mars, les copropriétaires ont voté la rénovation de la façade et l’isolation de la toiture.',
        'Les travaux commenceront le 2 mai et dureront environ dix semaines. Pendant cette période, un échafaudage sera installé et il sera interdit d’utiliser les balcons côté rue.',
        'Nous vous demandons de libérer vos balcons avant le 30 avril. Les plantes, les vélos et le linge devront être rentrés à l’intérieur.',
        'Ces travaux permettront de réduire les factures de chauffage d’environ 25 %. Pour toute question, une permanence aura lieu dans le hall chaque mardi de 17 h à 19 h.'
      ],
      ta: [
        'அம்மையீர், ஐயா, மார்ச் 12 அன்று நடந்த பொதுக் கூட்டத்தில், உரிமையாளர்கள் முகப்புச் சுவரைப் புதுப்பிக்கவும் கூரைக்கு வெப்பக் காப்புச் செய்யவும் வாக்களித்தனர்.',
        'வேலைகள் மே 2 அன்று தொடங்கி சுமார் பத்து வாரங்கள் நடக்கும். இந்தக் காலத்தில் சாரம் அமைக்கப்படும், தெருப் பக்கப் பால்கனிகளைப் பயன்படுத்தத் தடை.',
        'ஏப்ரல் 30க்கு முன் உங்கள் பால்கனிகளைக் காலி செய்யுமாறு கேட்கிறோம். செடிகள், மிதிவண்டிகள், உலர்த்தும் துணிகள் உள்ளே எடுக்கப்பட வேண்டும்.',
        'இந்த வேலைகள் வெப்பமூட்டிக் கட்டணத்தைச் சுமார் 25 % குறைக்கும். கேள்விகளுக்கு, ஒவ்வொரு செவ்வாயும் மாலை 5 முதல் 7 வரை நுழைவுக்கூடத்தில் ஒருவர் இருப்பார்.'
      ]
    },
    glossary: [
      { fr: 'le syndic', ta: 'குடியிருப்புக் கட்டட நிர்வாகி' },
      { fr: 'l’assemblée générale', ta: 'பொதுக் கூட்டம்' },
      { fr: 'la façade', ta: 'கட்டடத்தின் முகப்புச் சுவர்' },
      { fr: 'un échafaudage', ta: 'கட்டுமானச் சாரம்' },
      { fr: 'une permanence', ta: 'குறிப்பிட்ட நேரத்தில் ஒருவர் இருந்து உதவும் சேவை' }
    ],
    expressions: [
      { fr: 'libérer son balcon', ta: 'பால்கனியைக் காலி செய்தல்' },
      { fr: 'Pour toute question…', ta: 'எந்தக் கேள்விக்கும்… (அலுவல் கடிதங்களில் வழக்கமானது)' }
    ],
    grammar: [
      { fr: 'le futur simple dans les annonces', ta: '« commenceront, dureront, sera installé » — அலுவல் அறிவிப்புகளில் எதிர்காலத் திட்டங்கள் futur simple-இல்.' }
    ],
    questions: [
      { kind: 'idee', fr: 'Pourquoi le syndic écrit cette lettre ?', ta: 'நிர்வாகி ஏன் இந்தக் கடிதம் எழுதுகிறார்?', options: ['Pour annoncer des travaux', 'Pour augmenter le loyer', 'Pour inviter à une fête'], answer: 0, explanation: 'முகப்புச் சுவர் புதுப்பித்தல், கூரை வெப்பக் காப்பு வேலைகளை அறிவிக்க.' },
      { kind: 'nombre', fr: 'Quand commencent les travaux ?', ta: 'வேலைகள் எப்போது தொடங்குகின்றன?', options: ['Le 12 mars', 'Le 30 avril', 'Le 2 mai'], answer: 2, explanation: '« Les travaux commenceront le 2 mai »; மார்ச் 12 = கூட்டம், ஏப்ரல் 30 = பால்கனி காலி செய்யும் கடைசி நாள்.' },
      { kind: 'info', fr: 'Que doivent faire les habitants avant le 30 avril ?', ta: 'ஏப்ரல் 30க்கு முன் குடியிருப்பாளர்கள் என்ன செய்ய வேண்டும்?', options: ['Payer les travaux', 'Libérer leurs balcons', 'Venir à l’assemblée'], answer: 1, explanation: '« Nous vous demandons de libérer vos balcons avant le 30 avril. » = பால்கனிகளைக் காலி செய்ய வேண்டும்.' },
      { kind: 'mot', fr: 'Un « échafaudage » sert à…', ta: '« échafaudage » எதற்குப் பயன்படும்?', options: ['travailler en hauteur sur la façade', 'garer les voitures', 'chauffer l’immeuble'], answer: 0, explanation: 'கட்டடத்தின் வெளிப்புறத்தில் உயரத்தில் வேலை செய்ய அமைக்கப்படும் சாரம்.' },
      { kind: 'nombre', fr: 'De combien les factures de chauffage vont-elles baisser ?', ta: 'வெப்பமூட்டிக் கட்டணம் எவ்வளவு குறையும்?', options: ['D’environ 10 %', 'D’environ 25 %', 'D’environ 50 %'], answer: 1, explanation: '« réduire les factures de chauffage d’environ 25 % ». = வெப்பமூட்டிக் கட்டணம் சுமார் 25 சதவீதம் குறையும்.' },
      { kind: 'vf', fr: 'On pourra utiliser les balcons côté rue pendant les travaux.', ta: 'வேலையின்போது தெருப் பக்கப் பால்கனிகளைப் பயன்படுத்தலாம். சரியா தவறா?', options: ['Vrai', 'Faux', 'Le texte ne le dit pas'], answer: 1, explanation: 'தவறு: « il sera interdit d’utiliser les balcons côté rue ».' }
    ]
  }
];

// Histoires graduées A2 : passé composé et imparfait, vie quotidienne et nature. Textes originaux.
export default [
  {
    id: 'voyage-en-train',
    level: 'A2',
    emoji: '🚆',
    title: { fr: 'Un voyage en train', ta: 'ஒரு ரயில் பயணம்' },
    sentences: [
      { fr: 'Le mois dernier, Priya est allée à Lyon en train.', ta: 'கடந்த மாதம், பிரியா ரயிலில் லியோனுக்குச் சென்றாள்.' },
      { fr: 'Elle a acheté son billet sur Internet.', ta: 'அவள் தன் பயணச்சீட்டை இணையத்தில் வாங்கினாள்.' },
      { fr: 'Le train est parti à neuf heures et il est arrivé à onze heures.', ta: 'ரயில் ஒன்பது மணிக்குப் புறப்பட்டு, பதினொரு மணிக்கு வந்து சேர்ந்தது.' },
      { fr: 'Par la fenêtre, elle a vu des champs, des vaches et des rivières.', ta: 'ஜன்னல் வழியாக அவள் வயல்களையும், பசுக்களையும், ஆறுகளையும் பார்த்தாள்.' },
      { fr: 'Ce paysage lui a rappelé les rizières de son village.', ta: 'அந்தக் காட்சி அவளுக்குத் தன் கிராமத்தின் நெல் வயல்களை நினைவூட்டியது.' },
      { fr: 'À Lyon, elle a retrouvé son amie Anita.', ta: 'லியோனில் அவள் தன் தோழி அனிதாவைச் சந்தித்தாள்.' },
      { fr: 'Elles ont visité la vieille ville et elles ont mangé dans un petit restaurant.', ta: 'இருவரும் பழைய நகரத்தைச் சுற்றிப் பார்த்தார்கள்; ஒரு சிறிய உணவகத்தில் சாப்பிட்டார்கள்.' },
      { fr: 'Le soir, Priya est rentrée à Paris, fatiguée mais heureuse.', ta: 'மாலையில் பிரியா பாரிஸுக்குத் திரும்பினாள் — களைப்பாக, ஆனால் மகிழ்ச்சியாக.' }
    ],
    note: 'passé composé: பெரும்பாலான வினைகள் avoir உடன் (elle a acheté, elle a vu). இயக்கத்தைக் காட்டும் சில வினைகள் être உடன் — அப்போது பெண்பாலுக்கு -e சேரும்: elle est allée, elle est rentrée.',
    questions: [
      { fr: 'Comment Priya a-t-elle acheté son billet ?', prompt: 'பிரியா பயணச்சீட்டை எப்படி வாங்கினாள்?', options: ['Sur Internet.', 'À la gare.', 'Par téléphone.', 'Dans le train.'] },
      { fr: 'Qu’est-ce qu’elle a vu par la fenêtre ?', prompt: 'ஜன்னல் வழியாக அவள் என்ன பார்த்தாள்?', options: ['Des champs, des vaches et des rivières.', 'La mer.', 'Des montagnes avec de la neige.', 'Une grande ville.'] },
      { fr: 'Qui a-t-elle retrouvé à Lyon ?', prompt: 'லியோனில் அவள் யாரைச் சந்தித்தாள்?', options: ['Son amie Anita.', 'Sa mère.', 'Son frère.', 'Un collègue.'] }
    ]
  },
  {
    id: 'quand-il-etait-petit',
    level: 'A2',
    emoji: '🌊',
    title: { fr: 'Quand il était petit', ta: 'அவன் சிறுவனாக இருந்தபோது' },
    sentences: [
      { fr: 'Quand Arun était petit, il habitait dans un village près de la mer.', ta: 'அருண் சிறுவனாக இருந்தபோது, கடலுக்கு அருகில் உள்ள ஒரு கிராமத்தில் வசித்து வந்தான்.' },
      { fr: 'Chaque matin, il allait à l’école à pied avec ses cousins.', ta: 'ஒவ்வொரு காலையும் அவன் தன் உறவுக்காரப் பையன்களுடன் நடந்தே பள்ளிக்குச் செல்வான்.' },
      { fr: 'Après l’école, ils jouaient au cricket sur la plage.', ta: 'பள்ளி முடிந்ததும், அவர்கள் கடற்கரையில் கிரிக்கெட் விளையாடுவார்கள்.' },
      { fr: 'Son père était pêcheur.', ta: 'அவனுடைய அப்பா ஒரு மீனவர்.' },
      { fr: 'Le soir, la famille mangeait du poisson et du riz.', ta: 'மாலையில் குடும்பத்தினர் மீனும் சோறும் சாப்பிடுவார்கள்.' },
      { fr: 'Il n’y avait pas de télévision, mais sa grand-mère racontait des histoires.', ta: 'தொலைக்காட்சி இல்லை; ஆனால் அவனுடைய பாட்டி கதைகள் சொல்வார்.' },
      { fr: 'Aujourd’hui, Arun vit en France.', ta: 'இன்று அருண் பிரான்சில் வாழ்கிறார்.' },
      { fr: 'Quand il entend la mer, il pense à son enfance.', ta: 'கடலின் ஓசையைக் கேட்கும்போது, அவர் தன் குழந்தைப் பருவத்தை நினைக்கிறார்.' }
    ],
    note: 'imparfait: கடந்த காலத்தில் வழக்கமாக நடந்தவை, பழைய நிலைமைகள்: il habitait (வசித்து வந்தான்), ils jouaient (விளையாடுவார்கள்). தமிழில் «…வான் / …வார்கள்» போன்ற வழக்கப் பொருள்.',
    questions: [
      { fr: 'Où habitait Arun quand il était petit ?', prompt: 'சிறுவனாக இருந்தபோது அருண் எங்கே வசித்தான்?', options: ['Dans un village près de la mer.', 'À Paris.', 'À la montagne.', 'Dans une grande ville.'] },
      { fr: 'Que faisaient-ils après l’école ?', prompt: 'பள்ளி முடிந்ததும் அவர்கள் என்ன செய்வார்கள்?', options: ['Ils jouaient au cricket.', 'Ils travaillaient.', 'Ils regardaient la télévision.', 'Ils dormaient.'] },
      { fr: 'Que faisait la grand-mère le soir ?', prompt: 'மாலையில் பாட்டி என்ன செய்வார்?', options: ['Elle racontait des histoires.', 'Elle chantait à la radio.', 'Elle faisait des gâteaux.', 'Elle lisait le journal.'] }
    ]
  },
  {
    id: 'pongal-a-paris',
    level: 'A2',
    emoji: '🍯',
    title: { fr: 'Pongal à Paris', ta: 'பாரிஸில் பொங்கல்' },
    sentences: [
      { fr: 'En janvier, l’association tamoule du quartier a organisé une fête pour Pongal.', ta: 'ஜனவரியில், பகுதியின் தமிழ்ச் சங்கம் பொங்கலுக்காக ஒரு விழா ஏற்பாடு செய்தது.' },
      { fr: 'Priya a invité sa collègue Claire, qui ne connaissait pas cette fête.', ta: 'இந்த விழாவைப் பற்றித் தெரியாத தன் சக ஊழியர் கிளேரைப் பிரியா அழைத்தாள்.' },
      { fr: 'Dans la salle, des femmes ont fait cuire le riz dans un grand pot.', ta: 'அரங்கில் சில பெண்கள் ஒரு பெரிய பானையில் அரிசியைச் சமைத்தார்கள்.' },
      { fr: 'Quand le lait a débordé, tout le monde a crié : « Pongalo pongal ! »', ta: 'பால் பொங்கி வழிந்தபோது எல்லோரும் «பொங்கலோ பொங்கல்!» என்று கூவினார்கள்.' },
      { fr: 'Priya a expliqué : « C’est une fête pour remercier le soleil et la nature. »', ta: 'பிரியா விளக்கினாள்: «இது சூரியனுக்கும் இயற்கைக்கும் நன்றி சொல்லும் விழா.»' },
      { fr: 'Claire a goûté le pongal sucré et elle a beaucoup aimé.', ta: 'கிளேர் சர்க்கரைப் பொங்கலைச் சுவைத்தாள்; அவளுக்கு மிகவும் பிடித்தது.' },
      { fr: 'Ensuite, des enfants ont dansé sur une musique traditionnelle.', ta: 'பிறகு குழந்தைகள் பாரம்பரிய இசைக்கு நடனமாடினார்கள்.' },
      { fr: 'En partant, Claire a dit : « L’année prochaine, je reviendrai ! »', ta: 'புறப்படும்போது கிளேர், «அடுத்த ஆண்டு மீண்டும் வருவேன்!» என்றாள்.' }
    ],
    note: 'imparfait = அப்போதைய நிலை: «qui ne connaissait pas» (தெரியாமல் இருந்தாள்). passé composé = முடிந்த செயல்கள்: a invité, a goûté, ont dansé. «je reviendrai» = futur simple (வருவேன்).',
    questions: [
      { fr: 'D’après Priya, à quoi sert la fête de Pongal ?', prompt: 'பிரியாவின் விளக்கப்படி பொங்கல் எதற்கான விழா?', options: ['Pour remercier le soleil et la nature.', 'Pour fêter la nouvelle année française.', 'Pour un anniversaire.', 'Pour la fin de l’école.'] },
      { fr: 'Qu’est-ce que Claire a pensé du pongal sucré ?', prompt: 'கிளேருக்குச் சர்க்கரைப் பொங்கல் எப்படி இருந்தது?', options: ['Elle a beaucoup aimé.', 'Elle n’a pas aimé.', 'Elle n’a pas goûté.', 'C’était trop salé.'] },
      { fr: 'Que fera Claire l’année prochaine ?', prompt: 'அடுத்த ஆண்டு கிளேர் என்ன செய்வாள்?', options: ['Elle reviendra.', 'Elle partira en Inde.', 'Elle organisera la fête.', 'Elle ne viendra pas.'] }
    ]
  },
  {
    id: 'demenagement',
    level: 'A2',
    emoji: '📦',
    title: { fr: 'Le déménagement', ta: 'புதிய வீட்டுக்குக் குடிபெயர்தல்' },
    sentences: [
      { fr: 'Le mois dernier, Arun et sa femme ont déménagé dans un nouvel appartement.', ta: 'கடந்த மாதம் அருணும் அவர் மனைவியும் ஒரு புதிய வீட்டுக்குக் குடிபெயர்ந்தார்கள்.' },
      { fr: 'L’ancien appartement était petit et sombre.', ta: 'பழைய வீடு சிறியதாகவும் இருட்டாகவும் இருந்தது.' },
      { fr: 'Le nouveau est au troisième étage, avec un balcon.', ta: 'புதிய வீடு மூன்றாவது மாடியில், ஒரு மாடத்துடன் இருக்கிறது.' },
      { fr: 'Des amis sont venus aider à porter les cartons.', ta: 'பெட்டிகளைத் தூக்க உதவ நண்பர்கள் வந்தார்கள்.' },
      { fr: 'Malheureusement, il n’y avait pas d’ascenseur !', ta: 'துரதிர்ஷ்டவசமாக, மின்தூக்கி இல்லை!' },
      { fr: 'Le soir, ils étaient fatigués, mais ils ont mangé tous ensemble sur le balcon.', ta: 'மாலையில் அவர்கள் களைப்பாக இருந்தார்கள்; ஆனால் எல்லோரும் சேர்ந்து மாடத்தில் சாப்பிட்டார்கள்.' },
      { fr: 'Maintenant, Arun cultive des tomates et des piments dans des pots.', ta: 'இப்போது அருண் தொட்டிகளில் தக்காளியும் மிளகாயும் வளர்க்கிறார்.' },
      { fr: 'Il dit : « Un petit jardin, c’est un peu de nature en ville. »', ta: 'அவர் சொல்கிறார்: «ஒரு சிறிய தோட்டம் என்பது நகரத்தில் கொஞ்சம் இயற்கை.»' }
    ],
    note: 'விவரிக்க imparfait: était petit, il n’y avait pas, ils étaient fatigués. நடந்த செயல்களுக்கு passé composé: ont déménagé, sont venus, ont mangé.',
    questions: [
      { fr: 'Comment était l’ancien appartement ?', prompt: 'பழைய வீடு எப்படி இருந்தது?', options: ['Petit et sombre.', 'Grand et clair.', 'Neuf.', 'Avec un jardin.'] },
      { fr: 'Quel était le problème ?', prompt: 'என்ன பிரச்சினை இருந்தது?', options: ['Il n’y avait pas d’ascenseur.', 'Il pleuvait.', 'Les amis ne sont pas venus.', 'Le camion était en panne.'] },
      { fr: 'Que fait pousser Arun dans ses pots maintenant ?', prompt: 'இப்போது அருண் தொட்டிகளில் என்ன வளர்க்கிறார்?', options: ['Des tomates et des piments.', 'Des roses.', 'Un manguier.', 'Rien.'] }
    ]
  }
];

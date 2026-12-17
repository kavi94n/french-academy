// Histoires graduées B1 : récit au passé, discours rapporté, hypothèse, subjonctif. Textes originaux.
export default [
  {
    id: 'entretien-embauche',
    level: 'B1',
    emoji: '🤝',
    title: { fr: 'L’entretien d’embauche', ta: 'வேலை நேர்காணல்' },
    sentences: [
      { fr: 'Karthik avait rendez-vous pour un entretien d’embauche dans un grand hôtel.', ta: 'கார்த்திக்குக்கு ஒரு பெரிய விடுதியில் வேலை நேர்காணல் இருந்தது.' },
      { fr: 'La veille, il avait préparé ses réponses et repassé sa chemise.', ta: 'முந்தைய நாளே அவர் தன் பதில்களைத் தயார் செய்து, சட்டையையும் இஸ்திரி போட்டிருந்தார்.' },
      { fr: 'Il est arrivé dix minutes en avance, ce qui a fait bonne impression.', ta: 'அவர் பத்து நிமிடம் முன்னதாக வந்தார்; அது நல்ல எண்ணத்தை உண்டாக்கியது.' },
      { fr: 'La directrice lui a demandé pourquoi il voulait travailler à l’accueil.', ta: 'வரவேற்புப் பிரிவில் ஏன் வேலை செய்ய விரும்புகிறார் என்று இயக்குநர் அவரிடம் கேட்டார்.' },
      { fr: 'Il a répondu qu’il aimait aider les gens et qu’il parlait trois langues.', ta: 'மக்களுக்கு உதவுவது தனக்குப் பிடிக்கும் என்றும், தான் மூன்று மொழிகள் பேசுவதாகவும் அவர் பதில் சொன்னார்.' },
      { fr: '« Si vous étiez à ma place, que feriez-vous face à un client mécontent ? »', ta: '«என் இடத்தில் நீங்கள் இருந்தால், அதிருப்தியான வாடிக்கையாளரிடம் என்ன செய்வீர்கள்?»' },
      { fr: '« Je l’écouterais calmement, puis je chercherais une solution avec lui. »', ta: '«அவரை அமைதியாகக் கேட்பேன்; பிறகு அவருடன் சேர்ந்து ஒரு தீர்வைத் தேடுவேன்.»' },
      { fr: 'Une semaine plus tard, il a reçu un courriel : il était embauché !', ta: 'ஒரு வாரம் கழித்து அவருக்கு ஒரு மின்னஞ்சல் வந்தது: அவருக்கு வேலை கிடைத்தது!' }
    ],
    note: 'மற்றவர் சொன்னதைச் சொல்லும்போது (discours indirect), கடந்த காலச் சொல்லுக்குப் பின் imparfait: il a répondu qu’il aimait… நிபந்தனை: si + imparfait → conditionnel: si vous étiez…, que feriez-vous ? / j’écouterais.',
    questions: [
      { fr: 'Quand Karthik est-il arrivé ?', prompt: 'கார்த்திக் எப்போது வந்தார்?', options: ['Dix minutes en avance.', 'En retard.', 'À midi.', 'Il n’est pas venu.'] },
      { fr: 'Que ferait-il face à un client mécontent ?', prompt: 'அதிருப்தியான வாடிக்கையாளரிடம் அவர் என்ன செய்வார்?', options: ['Il l’écouterait et chercherait une solution.', 'Il appellerait la police.', 'Il partirait.', 'Il se fâcherait.'] },
      { fr: 'Quel est le résultat ?', prompt: 'முடிவு என்ன?', options: ['Il a été embauché.', 'Il a refusé le poste.', 'Il doit revenir.', 'Il n’a pas eu de réponse.'] }
    ]
  },
  {
    id: 'jardin-partage',
    level: 'B1',
    emoji: '🌱',
    title: { fr: 'Le jardin partagé', ta: 'பொதுத் தோட்டம்' },
    sentences: [
      { fr: 'Dans notre quartier, un terrain vide est devenu un jardin partagé.', ta: 'எங்கள் பகுதியில், ஒரு வெற்று நிலம் பொதுத் தோட்டமாக மாறியது.' },
      { fr: 'Chaque famille s’occupe d’une petite parcelle, mais les outils sont communs.', ta: 'ஒவ்வொரு குடும்பமும் ஒரு சிறு பகுதியைப் பராமரிக்கிறது; ஆனால் கருவிகள் எல்லோருக்கும் பொதுவானவை.' },
      { fr: 'Grâce au jardin, des voisins qui ne se parlaient jamais sont devenus amis.', ta: 'தோட்டத்தின் மூலம், ஒருபோதும் பேசிக்கொள்ளாத அண்டை வீட்டார் நண்பர்களானார்கள்.' },
      { fr: 'Les enfants apprennent d’où viennent les légumes et pourquoi les abeilles sont importantes.', ta: 'காய்கறிகள் எங்கிருந்து வருகின்றன, தேனீக்கள் ஏன் முக்கியம் என்று குழந்தைகள் கற்றுக்கொள்கிறார்கள்.' },
      { fr: 'On récupère l’eau de pluie et on fait du compost avec les épluchures.', ta: 'மழைநீரைச் சேமிக்கிறோம்; காய்கறித் தோல்களிலிருந்து உரம் தயாரிக்கிறோம்.' },
      { fr: 'Cet été, malgré la chaleur, les tomates ont bien poussé.', ta: 'இந்தக் கோடையில், வெப்பம் இருந்தும், தக்காளிகள் நன்றாக வளர்ந்தன.' },
      { fr: 'Il faut que chacun vienne arroser au moins une fois par semaine.', ta: 'ஒவ்வொருவரும் வாரத்துக்குக் குறைந்தது ஒரு முறையாவது வந்து தண்ணீர் ஊற்ற வேண்டும்.' },
      { fr: 'Ce petit coin de nature a changé la vie du quartier.', ta: 'இந்தச் சிறிய இயற்கை மூலை பகுதியின் வாழ்க்கையையே மாற்றியது.' }
    ],
    note: 'grâce à = …மூலம் (நல்ல காரணம்); malgré = …இருந்தும். «il faut que» பிறகு subjonctif: il faut que chacun vienne.',
    questions: [
      { fr: 'Qu’est-ce que le jardin a changé pour les voisins ?', prompt: 'தோட்டத்தால் அண்டை வீட்டாருக்கு என்ன நடந்தது?', options: ['Ils sont devenus amis.', 'Ils ont déménagé.', 'Ils se sont disputés.', 'Ils ont vendu le terrain.'] },
      { fr: 'Que font-ils avec les épluchures de légumes ?', prompt: 'காய்கறித் தோல்களை என்ன செய்கிறார்கள்?', options: ['Du compost.', 'Ils les jettent.', 'Ils les vendent.', 'Ils les brûlent.'] },
      { fr: 'Que doit faire chacun ?', prompt: 'ஒவ்வொருவரும் என்ன செய்ய வேண்டும்?', options: ['Venir arroser au moins une fois par semaine.', 'Payer chaque mois.', 'Planter des fleurs.', 'Venir tous les jours.'] }
    ]
  }
];

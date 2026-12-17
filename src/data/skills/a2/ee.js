// Unités de production écrite A2 (auto-évaluées, non notées). BROUILLON : à faire relire par un
// enseignant de FLE tamoulophone. Format : voir ../../skill-catalog.js.
export default [
  {
    id: 1,
    title: { fr: 'Répondre à une invitation', ta: 'அழைப்புக்குப் பதில் எழுதுதல்' },
    intro: 'ஒரு நண்பரின் அழைப்புக்கு நன்றி சொல்லி, ஏற்கவோ மறுக்கவோ செய்து, காரணம் சொல்லும் மின்னஞ்சல் எழுதுங்கள்.',
    task: {
      ta: 'உங்கள் நண்பர் லூகா தன் திருமணத்துக்கு உங்களை அழைத்துள்ளார். உங்களால் போக முடியாது. நன்றி சொல்லுங்கள், வருத்தம் தெரிவியுங்கள், காரணத்தை விளக்குங்கள், வேறு ஒரு சந்திப்பை முன்மொழியுங்கள்.',
      fr: 'Votre ami Luca vous invite à son mariage, mais vous ne pouvez pas y aller. Remerciez-le, expliquez pourquoi et proposez une autre rencontre (60 à 80 mots).'
    },
    minWords: 60,
    maxWords: 80,
    phrases: [
      { fr: 'Merci beaucoup pour ton invitation.', ta: 'உன் அழைப்புக்கு மிக்க நன்றி.' },
      { fr: 'Je suis vraiment désolé(e), mais…', ta: 'உண்மையிலேயே வருந்துகிறேன், ஆனால்…' },
      { fr: 'je ne pourrai pas venir parce que…', ta: '… என்பதால் என்னால் வர முடியாது.' },
      { fr: 'Je te souhaite…', ta: 'உனக்கு … வாழ்த்துகிறேன்.' },
      { fr: 'Est-ce qu’on pourrait se voir… ?', ta: '… நாம் சந்திக்கலாமா?' },
      { fr: 'Je t’embrasse,', ta: 'அன்புடன்,' }
    ],
    model: {
      paragraphs: [
        'Cher Luca,',
        'Merci beaucoup pour ton invitation, ça me fait très plaisir ! Malheureusement, je ne pourrai pas venir à ton mariage le 12 juillet, parce que je serai en Inde pour l’anniversaire de mon grand-père. Je suis vraiment désolé. Je te souhaite une magnifique journée avec Clara. Est-ce qu’on pourrait dîner ensemble en septembre, à mon retour ? Tu me montreras les photos !',
        'Je t’embrasse, Ravi'
      ],
      ta: 'மாதிரியில்: நன்றி, மறுப்பு (négation) + காரணம் (parce que + எதிர்காலம்), வருத்தம், வாழ்த்து, புதிய முன்மொழிவு (on pourrait), நண்பருக்கு ஏற்ற முடிவு.'
    },
    checklist: [
      'அழைப்புக்கு நன்றி சொன்னேன்.',
      'மறுத்து, ஒரு தெளிவான காரணம் சொன்னேன் (parce que).',
      'வருத்தம் தெரிவித்து வாழ்த்தினேன்.',
      'வேறு ஒரு சந்திப்பை முன்மொழிந்தேன் (on pourrait…).',
      'எதிர்காலச் செயல்களுக்கு எதிர்கால வினையைப் பயன்படுத்தினேன் (je serai, je ne pourrai pas).'
    ]
  },
  {
    id: 2,
    title: { fr: 'Raconter une fête', ta: 'ஒரு விழாவை விவரித்தல்' },
    intro: 'நீங்கள் கலந்துகொண்ட ஒரு விழாவைப் பற்றி நண்பருக்கு எழுதுங்கள்: நிகழ்வு, விருந்தினர்கள், நடந்தவை, உணர்வுகள்.',
    task: {
      ta: 'கடந்த வார இறுதியில் நீங்கள் ஒரு பொங்கல், தீபாவளி அல்லது பிறந்தநாள் விழாவில் கலந்துகொண்டீர்கள். அங்கு இல்லாத ஒரு நண்பருக்கு அதை விவரித்து எழுதுங்கள்: எங்கே, யார் இருந்தனர், என்ன செய்தீர்கள், சூழல் எப்படி இருந்தது.',
      fr: 'Le week-end dernier, vous avez participé à une fête (Pongal, Deepavali, anniversaire…). Racontez-la à un ami qui n’était pas là (60 à 80 mots).'
    },
    minWords: 60,
    maxWords: 80,
    phrases: [
      { fr: 'Samedi dernier, nous avons fêté…', ta: 'கடந்த சனிக்கிழமை நாங்கள் … கொண்டாடினோம்.' },
      { fr: 'Il y avait beaucoup de monde.', ta: 'நிறைய மக்கள் இருந்தனர்.' },
      { fr: 'Nous avons préparé…', ta: 'நாங்கள் … தயாரித்தோம்.' },
      { fr: 'L’ambiance était…', ta: 'சூழல் … ஆக இருந்தது.' },
      { fr: 'Dommage que tu ne sois pas venu(e) !', ta: 'நீ வராதது வருத்தம்!' },
      { fr: 'La prochaine fois, viens avec nous !', ta: 'அடுத்த முறை எங்களுடன் வா!' }
    ],
    model: {
      paragraphs: [
        'Salut Julie,',
        'Samedi dernier, nous avons fêté Pongal chez mes cousins. Il y avait toute la famille et beaucoup d’amis. Le matin, nous avons préparé le pongal sucré dans une grande casserole et les enfants ont dessiné des kolams devant la porte. L’après-midi, nous avons mangé, chanté et dansé. L’ambiance était très chaleureuse. C’était dommage que tu ne sois pas là ! La prochaine fois, viens avec nous !',
        'Bises, Meena'
      ],
      ta: 'மாதிரியில்: நிகழ்வு, இடம், விருந்தினர்கள், செயல்கள் (passé composé), சூழல் விவரணை (imparfait: il y avait, l’ambiance était), உணர்வு, அழைப்பு.'
    },
    checklist: [
      'நிகழ்வு, நாள், இடத்தைச் சொன்னேன்.',
      'செயல்களை passé composé-இல் எழுதினேன்.',
      'சூழலை imparfait-இல் விவரித்தேன் (il y avait, c’était).',
      'நேரக் குறிப்புகளைப் பயன்படுத்தினேன் (le matin, l’après-midi).',
      'நண்பருக்கு ஏற்ற தொடக்கமும் முடிவும் எழுதினேன்.'
    ]
  },
  {
    id: 3,
    title: { fr: 'Demander des informations', ta: 'தகவல் கேட்டு எழுதுதல்' },
    intro: 'ஒரு நிறுவனத்திடம் தகவல் கேட்கும் மரியாதையான மின்னஞ்சல் எழுதுங்கள்: நோக்கம், கேள்விகள், முடிவு.',
    task: {
      ta: 'உங்கள் பகுதியில் உள்ள விளையாட்டு மன்றத்தில் நீச்சல் வகுப்புகளில் சேர விரும்புகிறீர்கள். நேரங்கள், விலை, பதிவுக்குத் தேவையான ஆவணங்கள் பற்றிக் கேட்டு மன்றத்துக்கு ஒரு மரியாதையான மின்னஞ்சல் எழுதுங்கள்.',
      fr: 'Vous voulez vous inscrire à des cours de natation dans un club de sport. Écrivez un courriel poli pour demander les horaires, le prix et les documents nécessaires (60 à 80 mots).'
    },
    minWords: 60,
    maxWords: 80,
    phrases: [
      { fr: 'Madame, Monsieur,', ta: 'மதிப்பிற்குரிய ஐயா / அம்மையீர்,' },
      { fr: 'Je vous écris pour avoir des informations sur…', ta: '… பற்றித் தகவல் பெற உங்களுக்கு எழுதுகிறேன்.' },
      { fr: 'Pourriez-vous m’indiquer… ?', ta: 'எனக்கு … தெரிவிக்க முடியுமா?' },
      { fr: 'Quels documents faut-il fournir ?', ta: 'எந்த ஆவணங்களைக் கொடுக்க வேண்டும்?' },
      { fr: 'Je vous remercie par avance.', ta: 'முன்கூட்டியே நன்றி.' },
      { fr: 'Cordialement,', ta: 'மரியாதையுடன்,' }
    ],
    model: {
      paragraphs: [
        'Madame, Monsieur,',
        'Je vous écris pour avoir des informations sur vos cours de natation pour adultes. Je suis débutant et je voudrais apprendre à nager cette année. Pourriez-vous m’indiquer les jours et les horaires des cours ? Quel est le prix pour un trimestre ? Enfin, quels documents faut-il fournir pour l’inscription ? Faut-il un certificat médical ?',
        'Je vous remercie par avance de votre réponse. Cordialement, Arun Kumar'
      ],
      ta: 'மாதிரியில்: மரியாதையான விளிப்பு, நோக்கம், தன்னைப் பற்றிய ஒரு தகவல், மூன்று கேள்விகள் (Pourriez-vous…, Quel…, Faut-il…), முன்கூட்டிய நன்றி, முறையான முடிவு. எப்போதும் "vous".'
    },
    checklist: [
      'மரியாதையான விளிப்புடன் தொடங்கினேன் (Madame, Monsieur).',
      'எழுதும் நோக்கத்தை முதல் வாக்கியத்தில் சொன்னேன்.',
      'குறைந்தது மூன்று கேள்விகளை மரியாதையாகக் கேட்டேன் (Pourriez-vous… ?).',
      '"vous" மட்டும் பயன்படுத்தினேன்.',
      'முறையான முடிவுடன் பெயரை எழுதினேன் (Cordialement).'
    ]
  },
  {
    id: 4,
    title: { fr: 'Donner des conseils à un ami', ta: 'நண்பருக்கு அறிவுரை கூறுதல்' },
    intro: 'பிரான்சுக்குப் புதிதாக வரும் நண்பருக்கு நடைமுறை அறிவுரைகள் எழுதுங்கள்: வீடு, போக்குவரத்து, மொழி, நிர்வாக நடைமுறைகள்.',
    task: {
      ta: 'உங்கள் நண்பர் அடுத்த மாதம் பிரான்சுக்கு வேலைக்காக வருகிறார், அவருக்குப் பிரெஞ்சு அதிகம் தெரியாது. அவருக்கு ஒரு மின்னஞ்சல் எழுதி நான்கு அறிவுரைகள் கொடுங்கள்.',
      fr: 'Un ami arrive en France le mois prochain pour travailler. Il parle peu français. Écrivez-lui un courriel avec quatre conseils (60 à 80 mots).'
    },
    minWords: 60,
    maxWords: 80,
    phrases: [
      { fr: 'Je suis content(e) que tu viennes !', ta: 'நீ வருவதில் மகிழ்ச்சி!' },
      { fr: 'Je te conseille de…', ta: '… செய்யுமாறு உனக்கு அறிவுறுத்துகிறேன்.' },
      { fr: 'Tu devrais…', ta: 'நீ … செய்ய வேண்டும் (அறிவுரை).' },
      { fr: 'N’oublie pas de…', ta: '… செய்ய மறக்காதே.' },
      { fr: 'Il vaut mieux…', ta: '… செய்வது நல்லது.' },
      { fr: 'Si tu as besoin d’aide, appelle-moi.', ta: 'உதவி தேவைப்பட்டால் என்னை அழை.' }
    ],
    model: {
      paragraphs: [
        'Salut Vinoth,',
        'Je suis très content que tu viennes en France ! Voici quelques conseils. D’abord, je te conseille de t’inscrire à un cours de français gratuit à la mairie. Ensuite, tu devrais acheter une carte de transport mensuelle, c’est moins cher. N’oublie pas d’ouvrir un compte bancaire dès ton arrivée. Enfin, il vaut mieux chercher un logement près de ton travail. Si tu as besoin d’aide, appelle-moi !',
        'À bientôt, Kumar'
      ],
      ta: 'மாதிரியில்: மகிழ்ச்சி (que + subjonctif: que tu viennes), நான்கு அறிவுரைகள், ஒவ்வொன்றும் வேறு அமைப்பில் (je te conseille de, tu devrais, n’oublie pas de, il vaut mieux), வரிசைச் சொற்கள், உதவி முன்மொழிவு.'
    },
    checklist: [
      'நண்பர் வருவதில் மகிழ்ச்சியைத் தெரிவித்தேன்.',
      'நான்கு அறிவுரைகள் கொடுத்தேன்.',
      'அறிவுரைகளுக்கு வெவ்வேறு அமைப்புகளைப் பயன்படுத்தினேன் (tu devrais, je te conseille de…).',
      'வரிசைச் சொற்களைப் பயன்படுத்தினேன் (d’abord, ensuite, enfin).',
      'உதவி முன்மொழிந்து முடித்தேன்.'
    ]
  },
  {
    id: 5,
    title: { fr: 'Un souvenir d’enfance', ta: 'சிறுவயது நினைவு' },
    intro: 'உங்கள் சிறுவயதின் ஒரு நினைவை விவரித்து எழுதுங்கள்: இடம், பழக்கங்கள், ஒரு சிறப்பு நிகழ்வு, இன்றைய உணர்வு.',
    task: {
      ta: 'ஒரு பிரெஞ்சு இணையதளம் "என் சிறுவயது நினைவு" என்ற தலைப்பில் வாசகர்களின் சிறிய உரைகளை வெளியிடுகிறது. உங்கள் சிறுவயதில் நீங்கள் எங்கே வசித்தீர்கள், வழக்கமாக என்ன செய்தீர்கள், மறக்க முடியாத ஒரு நாளைப் பற்றி எழுதுங்கள்.',
      fr: 'Un site internet publie des « souvenirs d’enfance ». Racontez le vôtre : où vous habitiez, vos habitudes, un jour inoubliable (60 à 80 mots).'
    },
    minWords: 60,
    maxWords: 80,
    phrases: [
      { fr: 'Quand j’étais petit(e), j’habitais…', ta: 'நான் சிறியவனாக / சிறியவளாக இருந்தபோது … இல் வசித்தேன்.' },
      { fr: 'Tous les dimanches, nous allions…', ta: 'ஒவ்வொரு ஞாயிறும் நாங்கள் … போவோம்.' },
      { fr: 'Je me souviens de…', ta: '… எனக்கு நினைவிருக்கிறது.' },
      { fr: 'Un jour, …', ta: 'ஒரு நாள், …' },
      { fr: 'Ce jour-là, j’étais très fier / fière.', ta: 'அன்று நான் மிகவும் பெருமையாக இருந்தேன்.' },
      { fr: 'Aujourd’hui encore, …', ta: 'இன்றும் கூட, …' }
    ],
    model: {
      paragraphs: [
        'Quand j’étais petit, j’habitais dans un village près de Madurai, chez mes grands-parents. Tous les matins, j’allais à l’école à pied avec mes cousins. Le soir, nous jouions au cricket dans la rue. Je me souviens surtout d’un jour : mon grand-père m’a offert un vélo rouge pour mes dix ans. J’étais si fier ! Aujourd’hui encore, quand je vois un vélo rouge, je pense à lui.',
        'Senthil'
      ],
      ta: 'மாதிரியில்: பழக்கங்களுக்கும் விவரணைக்கும் imparfait (j’habitais, nous jouions, j’étais), ஒரு முறை நடந்த நிகழ்வுக்கு passé composé (m’a offert), இன்றைய உணர்வுக்கு நிகழ்காலம்.'
    },
    checklist: [
      'சிறுவயது வசிப்பிடத்தையும் பழக்கங்களையும் imparfait-இல் எழுதினேன்.',
      'ஒரு சிறப்பு நிகழ்வை passé composé-இல் விவரித்தேன்.',
      'நேரக் குறிப்புகளைப் பயன்படுத்தினேன் (quand j’étais petit(e), un jour, tous les…).',
      'ஓர் உணர்வைச் சொன்னேன்.',
      'இன்றுடன் இணைத்து முடித்தேன்.'
    ]
  },
  {
    id: 6,
    title: { fr: 'Un mot pour un voisin', ta: 'அண்டை வீட்டாருக்கு ஒரு குறிப்பு' },
    intro: 'அண்டை வீட்டாருக்கு ஒரு பிரச்சினையை மரியாதையாகச் சொல்லி, தீர்வு கேட்கும் சிறு குறிப்பு எழுதுங்கள்.',
    task: {
      ta: 'உங்கள் மேல் வீட்டு அண்டை வீட்டார் ஒவ்வொரு இரவும் தாமதமாக இசையைச் சத்தமாக வைக்கிறார்கள். அவர்கள் கதவில் வைக்க ஒரு குறிப்பு எழுதுங்கள்: நீங்கள் யார், பிரச்சினை என்ன, ஏன் அது உங்களுக்குச் சிரமம், என்ன கேட்கிறீர்கள். மரியாதையாக இருங்கள்.',
      fr: 'Votre voisin du dessus écoute de la musique forte tard le soir. Écrivez-lui un mot poli : présentez-vous, expliquez le problème et proposez une solution (60 à 80 mots).'
    },
    minWords: 60,
    maxWords: 80,
    phrases: [
      { fr: 'Je suis votre voisin(e) du deuxième étage.', ta: 'நான் இரண்டாவது மாடியில் உள்ள உங்கள் அண்டை வீட்டுக்காரர்.' },
      { fr: 'Je me permets de vous écrire parce que…', ta: '… என்பதால் உங்களுக்கு எழுதுகிறேன் (மரியாதையான தொடக்கம்).' },
      { fr: 'Le soir, on entend…', ta: 'மாலையில் … கேட்கிறது.' },
      { fr: 'Est-ce que vous pourriez… ?', ta: 'நீங்கள் … செய்ய முடியுமா? (மரியாதையான கோரிக்கை)' },
      { fr: 'Merci d’avance pour votre compréhension.', ta: 'உங்கள் புரிதலுக்கு முன்கூட்டியே நன்றி.' }
    ],
    model: {
      paragraphs: [
        'Bonjour,',
        'Je suis votre voisine du deuxième étage. Je me permets de vous écrire parce que, depuis quelques semaines, on entend de la musique très forte après minuit. Je me lève à cinq heures pour aller travailler et j’ai du mal à dormir. Est-ce que vous pourriez baisser le volume après vingt-deux heures ? Nous pouvons aussi en parler, je suis souvent là le dimanche.',
        'Merci d’avance pour votre compréhension. Mme Selvam, appartement 2B'
      ],
      ta: 'மாதிரியில்: மரியாதையான தொடக்கம், பிரச்சினை (depuis + காலம்), உங்களுக்கு ஏற்படும் சிரமம், conditionnel-இல் கோரிக்கை (vous pourriez), பேசத் தயார் என்ற முன்மொழிவு, நன்றியுடன் முடிவு.'
    },
    checklist: [
      'நான் யார் என்று சொன்னேன் (மாடி, வீட்டு எண்).',
      'பிரச்சினையைத் தெளிவாகச் சொன்னேன், குற்றம் சாட்டாமல்.',
      'அது எனக்கு ஏன் சிரமம் என்று விளக்கினேன்.',
      'conditionnel-இல் மரியாதையாகக் கேட்டேன் (pourriez-vous, est-ce que vous pourriez).',
      'vous பயன்படுத்தினேன், tu அல்ல.'
    ]
  },
  {
    id: 7,
    title: { fr: 'Donner son avis sur un restaurant', ta: 'ஓர் உணவகம் பற்றிக் கருத்து எழுதுதல்' },
    intro: 'நீங்கள் சென்ற ஓர் உணவகத்தைப் பற்றி இணையத்தில் ஒரு கருத்து எழுதுங்கள்: நல்லது, குறை, உங்கள் மதிப்பீடு.',
    task: {
      ta: 'கடந்த வார இறுதியில் ஓர் உணவகத்துக்குச் சென்றீர்கள். இணையதளத்தில் ஒரு கருத்து எழுதுங்கள்: எப்போது, யாருடன் சென்றீர்கள், என்ன சாப்பிட்டீர்கள், உங்களுக்கு என்ன பிடித்தது, என்ன பிடிக்கவில்லை, மற்றவர்களுக்குப் பரிந்துரைப்பீர்களா.',
      fr: 'Vous êtes allé(e) dans un restaurant le week-end dernier. Écrivez un avis sur un site internet : ce que vous avez mangé, ce que vous avez aimé ou pas, et si vous le recommandez (60 à 80 mots).'
    },
    minWords: 60,
    maxWords: 80,
    phrases: [
      { fr: 'Samedi dernier, nous avons dîné à…', ta: 'கடந்த சனிக்கிழமை நாங்கள் … இல் இரவு உணவு சாப்பிட்டோம்.' },
      { fr: 'J’ai pris… / J’ai goûté…', ta: 'நான் … எடுத்தேன் / சுவைத்தேன்.' },
      { fr: 'C’était délicieux / un peu trop salé.', ta: 'மிகச் சுவையாக / கொஞ்சம் உப்பு அதிகமாக இருந்தது.' },
      { fr: 'Le service était rapide / lent.', ta: 'பரிமாறல் வேகமாக / மெதுவாக இருந்தது.' },
      { fr: 'Je recommande ce restaurant.', ta: 'இந்த உணவகத்தைப் பரிந்துரைக்கிறேன்.' }
    ],
    model: {
      paragraphs: [
        'Samedi dernier, j’ai dîné avec ma famille au restaurant Le Jardin d’Asie. J’ai pris un curry de poulet avec du riz et c’était délicieux ! Les prix sont raisonnables : nous avons payé cent euros pour cinq personnes. Le serveur était très gentil, mais le service était un peu lent et la salle était bruyante. Je recommande ce restaurant pour un repas en famille. Ma note : quatre sur cinq.'
      ],
      ta: 'மாதிரியில்: எப்போது, யாருடன் (passé composé), உணவு, விலை, நல்லது (délicieux, gentil), குறை (mais… un peu lent), பரிந்துரை, மதிப்பெண்.'
    },
    checklist: [
      'எப்போது, யாருடன் சென்றேன் என்று சொன்னேன் (passé composé).',
      'சாப்பிட்டதை விவரித்தேன்.',
      'ஒரு நல்லதையும் ஒரு குறையையும் சொன்னேன் (mais).',
      'விவரணங்களுக்கு imparfait பயன்படுத்தினேன் (c’était, le service était).',
      'இறுதியில் பரிந்துரைத்தேன் அல்லது பரிந்துரைக்கவில்லை.'
    ]
  },
  {
    id: 8,
    title: { fr: 'Raconter son week-end sur un blog', ta: 'வார இறுதியை வலைப்பதிவில் விவரித்தல்' },
    intro: 'உங்கள் வார இறுதியை ஒரு வலைப்பதிவில் கதையாக எழுதுங்கள்: நடந்தவை வரிசையாக, உங்கள் உணர்வுகளுடன்.',
    task: {
      ta: 'உங்கள் கடந்த வார இறுதியைப் பற்றி உங்கள் வலைப்பதிவில் எழுதுங்கள்: எங்கே சென்றீர்கள், யாருடன், என்ன செய்தீர்கள், வானிலை எப்படி இருந்தது, உங்களுக்கு எப்படி இருந்தது. d’abord, ensuite, enfin போன்ற சொற்களைப் பயன்படுத்துங்கள்.',
      fr: 'Racontez votre dernier week-end sur votre blog : où vous êtes allé(e), avec qui, ce que vous avez fait et ce que vous avez ressenti. Utilisez d’abord, ensuite, enfin (60 à 80 mots).'
    },
    minWords: 60,
    maxWords: 80,
    phrases: [
      { fr: 'Ce week-end, je suis allé(e)…', ta: 'இந்த வார இறுதியில் நான் … சென்றேன்.' },
      { fr: 'D’abord… Ensuite… Enfin…', ta: 'முதலில்… அதன்பின்… இறுதியாக…' },
      { fr: 'Il faisait beau / Il pleuvait.', ta: 'வானிலை நன்றாக இருந்தது / மழை பெய்துகொண்டிருந்தது.' },
      { fr: 'C’était génial / fatigant.', ta: 'அருமையாக / களைப்பாக இருந்தது.' },
      { fr: 'J’ai passé un très bon moment.', ta: 'மிக இனிய நேரத்தைக் கழித்தேன்.' }
    ],
    model: {
      paragraphs: [
        'Ce week-end, je suis allé à Honfleur avec mes cousins. D’abord, nous avons pris le train très tôt le samedi matin. Il faisait beau et le port était magnifique. Ensuite, nous avons mangé des crêpes et nous nous sommes promenés au bord de la mer. Le dimanche, il pleuvait, alors nous avons visité un petit musée. Enfin, nous sommes rentrés le soir, fatigués mais contents. J’ai passé un très bon moment !'
      ],
      ta: 'மாதிரியில்: நிகழ்வுகள் வரிசையாக (d’abord, ensuite, enfin), செயல்கள் passé composé-இல், வானிலையும் விவரணமும் imparfait-இல் (il faisait beau, il pleuvait), உணர்வுகளுடன் முடிவு.'
    },
    checklist: [
      'எங்கே, யாருடன், எப்போது என்று சொன்னேன்.',
      'நிகழ்வுகளை d’abord, ensuite, enfin கொண்டு வரிசைப்படுத்தினேன்.',
      'செயல்களுக்கு passé composé பயன்படுத்தினேன் (être அல்லது avoir சரியாக).',
      'வானிலை, விவரணத்துக்கு imparfait பயன்படுத்தினேன்.',
      'என் உணர்வுகளைச் சொல்லி முடித்தேன்.'
    ]
  },
  {
    id: 9,
    title: { fr: 'Demander un jour de congé', ta: 'ஒரு நாள் விடுப்பு கேட்டு எழுதுதல்' },
    intro: 'உங்கள் பொறுப்பாளருக்கு ஒரு நாள் விடுப்பு கேட்டு மரியாதையான மின்னஞ்சல் எழுதுங்கள்.',
    task: {
      ta: 'அடுத்த மாதம் ஒரு குடும்ப நிகழ்வுக்காக உங்களுக்கு ஒரு நாள் விடுப்பு தேவை. உங்கள் பொறுப்பாளருக்கு மின்னஞ்சல் எழுதுங்கள்: எந்த நாள், ஏன், உங்கள் வேலையை யார் பார்த்துக்கொள்வார்கள் என்று சொல்லி, மரியாதையாகக் கேளுங்கள்.',
      fr: 'Vous avez besoin d’un jour de congé le mois prochain pour un événement familial. Écrivez un courriel poli à votre responsable : quel jour, pourquoi, et comment votre travail sera fait (60 à 80 mots).'
    },
    minWords: 60,
    maxWords: 80,
    phrases: [
      { fr: 'Madame, Monsieur, / Bonjour Madame…,', ta: 'அம்மையீர், ஐயா, / வணக்கம் அம்மா…, (அலுவல் தொடக்கம்)' },
      { fr: 'Je voudrais vous demander un jour de congé le…', ta: '… அன்று ஒரு நாள் விடுப்பு கேட்க விரும்புகிறேன்.' },
      { fr: 'En effet, …', ta: 'ஏனெனில், … (காரணத்தை விளக்க)' },
      { fr: 'Mon collègue … a accepté de me remplacer.', ta: 'என் சக ஊழியர் … எனக்குப் பதிலாக வேலை பார்க்க ஒப்புக்கொண்டார்.' },
      { fr: 'Je vous remercie par avance.', ta: 'முன்கூட்டியே உங்களுக்கு நன்றி.' },
      { fr: 'Cordialement,', ta: 'அன்புடன் (அலுவல் மின்னஞ்சல் முடிவு),' }
    ],
    model: {
      paragraphs: [
        'Bonjour Madame Leroy,',
        'Je voudrais vous demander un jour de congé le vendredi 14 mars. En effet, mon frère se marie ce jour-là à Lyon et toute ma famille sera présente. J’ai déjà parlé avec mon collègue Thomas : il a accepté de me remplacer pour la préparation des commandes. Je peux aussi travailler le samedi suivant si c’est nécessaire.',
        'Je vous remercie par avance. Cordialement, Kumar Sivam'
      ],
      ta: 'மாதிரியில்: மரியாதையான தொடக்கம், கோரிக்கை (je voudrais), காரணம் (en effet), வேலை எப்படி நடக்கும் என்ற தீர்வு, ஈடுசெய்யும் முன்மொழிவு, அலுவல் முடிவு.'
    },
    checklist: [
      'அலுவல் முறையில் தொடங்கி முடித்தேன் (Madame…, Cordialement).',
      'தேதியைத் தெளிவாகச் சொன்னேன்.',
      'காரணத்தை விளக்கினேன் (en effet, parce que).',
      'என் வேலையை யார் பார்த்துக்கொள்வார்கள் என்று சொன்னேன்.',
      'conditionnel-இல் மரியாதையாகக் கேட்டேன் (je voudrais).'
    ]
  },
  {
    id: 10,
    title: { fr: 'Présenter son quartier', ta: 'உங்கள் பகுதியை அறிமுகப்படுத்துதல்' },
    intro: 'உங்களைப் பார்க்க வரும் ஒரு நண்பருக்கு உங்கள் பகுதியை விவரித்து, என்ன செய்யலாம் என்று சொல்லும் மின்னஞ்சல் எழுதுங்கள்.',
    task: {
      ta: 'உங்கள் தோழி அடுத்த மாதம் முதல் முறையாக உங்களைப் பார்க்க வருகிறாள். உங்கள் பகுதியை விவரியுங்கள்: அது எங்கே உள்ளது, அங்கே என்ன இருக்கிறது, உங்களுக்கு என்ன பிடிக்கும், என்ன பிடிக்காது, அவள் வந்தால் இருவரும் என்ன செய்யலாம்.',
      fr: 'Une amie vient vous voir pour la première fois le mois prochain. Décrivez-lui votre quartier, ce que vous aimez ou pas, et ce que vous ferez ensemble (60 à 80 mots).'
    },
    minWords: 60,
    maxWords: 80,
    phrases: [
      { fr: 'J’habite dans un quartier…', ta: 'நான் … ஒரு பகுதியில் வசிக்கிறேன்.' },
      { fr: 'Il y a… / Il n’y a pas de…', ta: '… இருக்கிறது / … இல்லை.' },
      { fr: 'Ce que j’aime, c’est…', ta: 'எனக்குப் பிடித்தது … தான்.' },
      { fr: 'Le seul problème, c’est…', ta: 'ஒரே பிரச்சினை … தான்.' },
      { fr: 'Quand tu viendras, nous irons…', ta: 'நீ வரும்போது நாம் … போவோம்.' }
    ],
    model: {
      paragraphs: [
        'Chère Anita,',
        'J’habite dans un quartier animé du nord de Paris, près de la gare du Nord. Il y a beaucoup de petits restaurants indiens et sri-lankais, un grand marché et un joli parc. Ce que j’aime, c’est l’ambiance : on entend parler tamoul dans la rue ! Le seul problème, c’est le bruit le soir. Quand tu viendras, nous irons manger des dosas et nous nous promènerons au bord du canal.',
        'À bientôt, Meera'
      ],
      ta: 'மாதிரியில்: இடம், il y a கொண்டு விவரணம், பிடித்தது (ce que j’aime, c’est), ஒரு குறை, எதிர்காலத் திட்டம் (quand tu viendras + futur simple), நண்பருக்கு ஏற்ற தொடக்கம் / முடிவு.'
    },
    checklist: [
      'என் பகுதி எங்கே உள்ளது என்று சொன்னேன்.',
      'il y a / il n’y a pas de கொண்டு விவரித்தேன்.',
      'பிடித்ததையும் ஒரு குறையையும் சொன்னேன்.',
      'quand + futur simple கொண்டு திட்டங்களைச் சொன்னேன் (quand tu viendras, nous irons).',
      'நண்பருக்கு tu பயன்படுத்தினேன்; தொடக்கமும் முடிவும் பொருத்தமாக உள்ளன.'
    ]
  }
];

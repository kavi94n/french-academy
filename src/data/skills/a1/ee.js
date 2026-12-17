// Unités de production écrite A1 (auto-évaluées, non notées). BROUILLON : à faire relire par un
// enseignant de FLE tamoulophone. Format : voir ../../skill-catalog.js.
export default [
  {
    id: 1,
    title: { fr: 'Inviter un ami', ta: 'ஒரு நண்பரை அழைத்தல்' },
    intro: 'ஒரு நண்பருக்குச் சிறிய அழைப்புச் செய்தி எழுதுங்கள்: நிகழ்வு, நாள், நேரம், இடம்.',
    task: {
      ta: 'சனிக்கிழமை உங்கள் வீட்டில் ஒரு சிறிய விருந்து வைக்கிறீர்கள். ஒரு நண்பருக்கு மின்னஞ்சல் எழுதி அழையுங்கள்: என்ன நிகழ்வு, எந்த நாள், எத்தனை மணிக்கு, எங்கே, அவர் என்ன கொண்டு வரலாம் என்று சொல்லுங்கள்.',
      fr: 'Vous organisez une petite fête samedi chez vous. Écrivez un courriel à un ami pour l’inviter (40 à 60 mots).'
    },
    minWords: 40,
    maxWords: 60,
    phrases: [
      { fr: 'Salut Paul,', ta: 'வணக்கம் போல், (நண்பருக்கு)' },
      { fr: 'Je t’invite à…', ta: 'உன்னை … க்கு அழைக்கிறேன்.' },
      { fr: 'C’est samedi à 19 heures, chez moi.', ta: 'சனிக்கிழமை இரவு 7 மணிக்கு, என் வீட்டில்.' },
      { fr: 'Mon adresse, c’est…', ta: 'என் முகவரி…' },
      { fr: 'Tu peux apporter…', ta: 'நீ … கொண்டு வரலாம்.' },
      { fr: 'À samedi ! Amitiés,', ta: 'சனிக்கிழமை சந்திப்போம்! அன்புடன்,' }
    ],
    model: {
      paragraphs: [
        'Salut Paul,',
        'Samedi, je fais une petite fête chez moi pour fêter mon nouvel appartement. Je t’invite ! C’est à 19 heures, au 8 avenue Victor-Hugo, 2e étage. Il y a de la musique et des plats tamouls. Tu peux apporter des boissons si tu veux. Réponds-moi vite !',
        'Amitiés, Arun'
      ],
      ta: 'மாதிரியில்: விளிப்பு (Salut Paul), காரணம் (புதிய வீடு), நாள், நேரம், முகவரி, என்ன கொண்டு வரலாம், முடிவு (Amitiés) — எல்லாம் உள்ளன.'
    },
    checklist: [
      'நண்பருக்கு ஏற்ற விளிப்புடன் தொடங்கினேன் (Salut…).',
      'நிகழ்வு, நாள், நேரம், இடம் ஆகிய நான்கையும் சொன்னேன்.',
      'நண்பர் என்ன செய்ய வேண்டும் என்று சொன்னேன் (பதில், கொண்டு வருவது).',
      '"tu" பயன்படுத்தினேன் (நண்பர் என்பதால்).',
      'கையொப்பத்துடன் முடித்தேன்.'
    ]
  },
  {
    id: 2,
    title: { fr: 'Une carte postale de vacances', ta: 'விடுமுறை அஞ்சல் அட்டை' },
    intro: 'விடுமுறையிலிருந்து குடும்பத்தினருக்கு ஒரு அஞ்சல் அட்டை எழுதுங்கள்: இடம், வானிலை, செயல்பாடுகள், உணர்வுகள்.',
    task: {
      ta: 'நீங்கள் ஒரு வாரம் கடற்கரை நகரத்தில் விடுமுறையில் இருக்கிறீர்கள். உங்கள் குடும்பத்துக்கு ஒரு அஞ்சல் அட்டை எழுதுங்கள்: நீங்கள் எங்கே இருக்கிறீர்கள், வானிலை எப்படி, என்ன செய்கிறீர்கள், உங்களுக்குப் பிடித்திருக்கிறதா என்று சொல்லுங்கள்.',
      fr: 'Vous êtes en vacances au bord de la mer. Écrivez une carte postale à votre famille (40 à 60 mots).'
    },
    minWords: 40,
    maxWords: 60,
    phrases: [
      { fr: 'Chers tous,', ta: 'அன்புள்ள அனைவருக்கும்,' },
      { fr: 'Je suis à… depuis…', ta: 'நான் … முதல் … இல் இருக்கிறேன்.' },
      { fr: 'Il fait beau / Il pleut.', ta: 'வானிலை நன்றாக இருக்கிறது / மழை பெய்கிறது.' },
      { fr: 'Le matin, je…', ta: 'காலையில், நான்…' },
      { fr: 'C’est magnifique !', ta: 'மிக அழகாக இருக்கிறது!' },
      { fr: 'Je vous embrasse,', ta: 'அன்புடன் அணைத்துக்கொள்கிறேன், (குடும்பத்துக்கு)' }
    ],
    model: {
      paragraphs: [
        'Chers tous,',
        'Je suis à La Rochelle depuis trois jours avec mes amis. Il fait très beau et il fait chaud. Le matin, je me promène sur le port. L’après-midi, nous allons à la plage. Le soir, nous mangeons du poisson. C’est magnifique ! Je rentre dimanche.',
        'Je vous embrasse, Meena'
      ],
      ta: 'மாதிரியில்: இடம், காலம், வானிலை, நாளின் மூன்று பகுதிகளின் செயல்பாடுகள், உணர்வு, திரும்பும் நாள் — எல்லாம் நிகழ்காலத்தில்.'
    },
    checklist: [
      'குடும்பத்துக்கு ஏற்ற விளிப்புடன் தொடங்கினேன்.',
      'நான் எங்கே இருக்கிறேன் என்றும் வானிலையையும் சொன்னேன்.',
      'குறைந்தது மூன்று செயல்பாடுகளை விவரித்தேன்.',
      'என் உணர்வை ஒரு வாக்கியத்தில் சொன்னேன்.',
      'வினைகளை நிகழ்காலத்தில் சரியாக மாற்றினேன்.'
    ]
  },
  {
    id: 3,
    title: { fr: 'S’excuser d’une absence', ta: 'வர இயலாமைக்கு மன்னிப்புக் கேட்டல்' },
    intro: 'ஒரு வகுப்புக்கோ சந்திப்புக்கோ வர முடியாது என்று மரியாதையாகத் தெரிவிக்கும் சிறிய செய்தி எழுதுங்கள்.',
    task: {
      ta: 'நாளை உங்கள் பிரெஞ்சு வகுப்புக்கு வர முடியாது. உங்கள் ஆசிரியருக்கு ஒரு மின்னஞ்சல் எழுதுங்கள்: மன்னிப்புக் கேளுங்கள், காரணம் சொல்லுங்கள், அடுத்த வகுப்புக்கான பாடங்களைக் கேளுங்கள்.',
      fr: 'Vous ne pouvez pas aller au cours de français demain. Écrivez un courriel à votre professeur (40 à 60 mots).'
    },
    minWords: 40,
    maxWords: 60,
    phrases: [
      { fr: 'Bonjour madame,', ta: 'வணக்கம் அம்மையீர், (ஆசிரியைக்கு)' },
      { fr: 'Je suis désolé(e), je ne peux pas venir…', ta: 'மன்னிக்கவும், என்னால் வர முடியாது…' },
      { fr: 'parce que…', ta: 'ஏனெனில்…' },
      { fr: 'Pouvez-vous m’envoyer… ?', ta: 'எனக்கு … அனுப்ப முடியுமா?' },
      { fr: 'Merci beaucoup.', ta: 'மிக்க நன்றி.' },
      { fr: 'Cordialement,', ta: 'மரியாதையுடன், (முடிவு)' }
    ],
    model: {
      paragraphs: [
        'Bonjour madame,',
        'Je suis désolé, je ne peux pas venir au cours de français demain parce que je travaille toute la journée. Pouvez-vous m’envoyer les exercices de la leçon, s’il vous plaît ? Je vais les faire ce week-end. Je serai là lundi prochain.',
        'Merci beaucoup. Cordialement, Ravi'
      ],
      ta: 'மாதிரியில்: மரியாதையான விளிப்பு, மன்னிப்பு, காரணம் (parce que), கோரிக்கை (Pouvez-vous…), அடுத்த வருகை, மரியாதையான முடிவு. ஆசிரியருக்கு "vous".'
    },
    checklist: [
      'மரியாதையான விளிப்புடன் தொடங்கினேன் (Bonjour madame / monsieur).',
      'மன்னிப்புக் கேட்டு, காரணம் சொன்னேன் (parce que).',
      'ஒரு கோரிக்கையை மரியாதையாக வைத்தேன் (Pouvez-vous… ?).',
      '"vous" பயன்படுத்தினேன்.',
      'மரியாதையான சொல்லுடன் முடித்து, பெயரை எழுதினேன்.'
    ]
  },
  {
    id: 4,
    title: { fr: 'Décrire son logement', ta: 'உங்கள் வீட்டை விவரித்தல்' },
    intro: 'ஒரு நண்பருக்கு உங்கள் வீட்டை விவரியுங்கள்: அறைகள், அளவு, இடம், உங்களுக்குப் பிடித்தது.',
    task: {
      ta: 'நீங்கள் புதிய வீட்டுக்குக் குடிபெயர்ந்துள்ளீர்கள். ஒரு நண்பருக்கு மின்னஞ்சல் எழுதி அதை விவரியுங்கள்: எத்தனை அறைகள், எந்த மாடி, எங்கே உள்ளது, உங்களுக்கு என்ன பிடிக்கும், என்ன பிடிக்காது.',
      fr: 'Vous avez un nouveau logement. Écrivez un courriel à un ami pour le décrire (40 à 60 mots).'
    },
    minWords: 40,
    maxWords: 60,
    phrases: [
      { fr: 'J’ai un nouvel appartement !', ta: 'எனக்கு ஒரு புதிய வீடு!' },
      { fr: 'Il y a deux chambres et un salon.', ta: 'இரண்டு படுக்கையறைகளும் ஒரு வரவேற்பறையும் உள்ளன.' },
      { fr: 'C’est au troisième étage.', ta: 'அது மூன்றாம் மாடியில் உள்ளது.' },
      { fr: 'Il est près de… / loin de…', ta: 'அது … அருகில் / … இலிருந்து தூரத்தில்.' },
      { fr: 'J’aime beaucoup… mais…', ta: 'எனக்கு … மிகவும் பிடிக்கும், ஆனால்…' },
      { fr: 'Viens me voir !', ta: 'என்னைப் பார்க்க வா!' }
    ],
    model: {
      paragraphs: [
        'Salut Karim,',
        'J’ai un nouvel appartement ! Il est au troisième étage, près de la gare. Il y a deux chambres, un salon, une petite cuisine et une salle de bains. J’aime beaucoup le salon parce qu’il est grand et clair. Mais il n’y a pas d’ascenseur ! Viens me voir samedi !',
        'À bientôt, Priya'
      ],
      ta: 'மாதிரியில்: இடம், மாடி, அறைகள் (il y a), பிடித்தது + காரணம் (parce que), பிடிக்காதது (mais), அழைப்பு — எல்லாம் நிகழ்காலத்தில்.'
    },
    checklist: [
      'வீடு எங்கே உள்ளது, எந்த மாடி என்று சொன்னேன்.',
      '"il y a" கொண்டு அறைகளைப் பட்டியலிட்டேன்.',
      'குறைந்தது இரண்டு பெயரடைகளைப் (adjectif) பயன்படுத்தினேன் (grand, petit, clair…).',
      'பிடித்தது, பிடிக்காதது இரண்டையும் சொன்னேன் (mais).',
      'நண்பருக்கு ஏற்ற முடிவுடன் எழுதினேன்.'
    ]
  },
  {
    id: 5,
    title: { fr: 'Raconter son week-end', ta: 'உங்கள் வார இறுதியை விவரித்தல்' },
    intro: 'கடந்த வார இறுதியில் நீங்கள் செய்தவற்றைப் பற்றி ஒரு சிறிய செய்தி எழுதுங்கள் (கடந்த காலம்).',
    task: {
      ta: 'ஒரு நண்பர் "உன் வார இறுதி எப்படி இருந்தது?" என்று கேட்கிறார். கடந்த சனி, ஞாயிறு நீங்கள் செய்தவற்றைப் பற்றி பதில் எழுதுங்கள்: எங்கே போனீர்கள், யாருடன், என்ன செய்தீர்கள், பிடித்ததா.',
      fr: 'Un ami vous demande comment s’est passé votre week-end. Répondez-lui (40 à 60 mots, au passé composé).'
    },
    minWords: 40,
    maxWords: 60,
    phrases: [
      { fr: 'Samedi, je suis allé(e)…', ta: 'சனிக்கிழமை நான் … போனேன்.' },
      { fr: 'J’ai visité…', ta: 'நான் … பார்வையிட்டேன்.' },
      { fr: 'Nous avons mangé…', ta: 'நாங்கள் … சாப்பிட்டோம்.' },
      { fr: 'Dimanche, je suis resté(e) à la maison.', ta: 'ஞாயிற்றுக்கிழமை நான் வீட்டிலேயே இருந்தேன்.' },
      { fr: 'C’était super !', ta: 'அருமையாக இருந்தது!' },
      { fr: 'Et toi ?', ta: 'நீ எப்படி?' }
    ],
    model: {
      paragraphs: [
        'Salut Léa,',
        'Mon week-end était super ! Samedi, je suis allé au marché avec ma sœur. Nous avons acheté des fruits et nous avons mangé dans un petit restaurant. Dimanche, je suis resté à la maison et j’ai regardé un film. Et toi, tu as fait quoi ?',
        'Bises, Arun'
      ],
      ta: 'மாதிரியில்: avoir உடன் (j’ai regardé, nous avons mangé) மற்றும் être உடன் (je suis allé, je suis resté) passé composé; இரண்டு நாட்கள்; உணர்வு; கேள்வியுடன் முடிவு.'
    },
    checklist: [
      'செயல்களை passé composé-இல் எழுதினேன்.',
      'இயக்க வினைகளுக்கு "être" பயன்படுத்தினேன் (je suis allé(e)).',
      'சனி, ஞாயிறு இரண்டையும் பற்றிச் சொன்னேன்.',
      'என் உணர்வைச் சொன்னேன் (C’était super !).',
      'நண்பரிடம் ஒரு கேள்வியுடன் முடித்தேன்.'
    ]
  },
  {
    id: 6,
    title: { fr: 'Écrire des phrases simples sur soi', ta: 'உங்களைப் பற்றிய எளிய வாக்கியங்கள்' },
    intro: 'எழுவாய் + வினை + மற்றவை என்ற அமைப்பில் உங்களைப் பற்றி ஐந்து எளிய வாக்கியங்கள் எழுதுங்கள்.',
    task: {
      ta: 'உங்களைப் பற்றி ஐந்து தனித்தனி வாக்கியங்கள் எழுதுங்கள்: பெயர், வயது, நாடு, வசிக்கும் நகரம், உங்களுக்குப் பிடித்த ஒன்று.',
      fr: 'Écrivez cinq phrases simples sur vous : nom, âge, pays, ville, et une chose que vous aimez (25 à 45 mots).'
    },
    minWords: 25,
    maxWords: 45,
    phrases: [
      { fr: 'Je m’appelle…', ta: 'என் பெயர்…' },
      { fr: 'J’ai … ans.', ta: 'எனக்கு … வயது.' },
      { fr: 'Je viens du Sri Lanka / d’Inde.', ta: 'நான் இலங்கையிலிருந்து / இந்தியாவிலிருந்து வருகிறேன்.' },
      { fr: 'J’habite à…', ta: 'நான் … இல் வசிக்கிறேன்.' },
      { fr: 'J’aime… / J’adore…', ta: 'எனக்கு … பிடிக்கும் / மிகவும் பிடிக்கும்.' }
    ],
    model: {
      paragraphs: [
        'Je m’appelle Nithya. J’ai vingt-six ans. Je viens du Sri Lanka, de Batticaloa. J’habite à Montreuil, près de Paris. J’aime la cuisine et la musique tamoule.'
      ],
      ta: 'மாதிரியில் ஐந்து வாக்கியங்கள்; ஒவ்வொன்றும் எழுவாயுடன் (je) தொடங்குகிறது, ஒரு வினைச்சொல் உள்ளது, புள்ளியுடன் முடிகிறது.'
    },
    checklist: [
      'ஒவ்வொரு வாக்கியத்திலும் எழுவாயும் வினைச்சொல்லும் உள்ளன.',
      'வயதுக்கு « avoir » பயன்படுத்தினேன் (J’ai … ans).',
      'நாட்டுக்கு du / de / d’, நகரத்துக்கு à பயன்படுத்தினேன்.',
      'ஒவ்வொரு வாக்கியமும் பெரிய எழுத்தில் தொடங்கி, புள்ளியுடன் முடிகிறது.'
    ]
  },
  {
    id: 7,
    title: { fr: 'Se présenter à un nouveau groupe', ta: 'புதிய குழுவுக்கு உங்களை அறிமுகப்படுத்துதல்' },
    intro: 'பிரெஞ்சு வகுப்பின் இணையக் குழுவுக்கு உங்களை அறிமுகப்படுத்தும் ஒரு சிறிய செய்தி எழுதுங்கள்.',
    task: {
      ta: 'நீங்கள் ஒரு பிரெஞ்சு வகுப்பில் சேர்ந்திருக்கிறீர்கள். வகுப்பின் இணையக் குழுவில் உங்களை அறிமுகப்படுத்துங்கள்: பெயர், நாடு, வேலை அல்லது படிப்பு, ஏன் பிரெஞ்சு கற்கிறீர்கள், ஒரு பொழுதுபோக்கு.',
      fr: 'Vous commencez un cours de français. Présentez-vous sur le groupe en ligne de la classe (40 à 60 mots).'
    },
    minWords: 40,
    maxWords: 60,
    phrases: [
      { fr: 'Bonjour à tous !', ta: 'அனைவருக்கும் வணக்கம்!' },
      { fr: 'Je suis… (métier)', ta: 'நான் … (தொழில்)' },
      { fr: 'J’apprends le français parce que…', ta: '… என்பதால் பிரெஞ்சு கற்கிறேன்.' },
      { fr: 'Dans mon temps libre, je…', ta: 'ஓய்வு நேரத்தில் நான்…' },
      { fr: 'À bientôt !', ta: 'விரைவில் சந்திப்போம்!' }
    ],
    model: {
      paragraphs: [
        'Bonjour à tous !',
        'Je m’appelle Ganesh et je viens d’Inde, de Chennai. Je suis cuisinier dans un restaurant à Paris. J’apprends le français parce que je veux parler avec mes clients et mes collègues. Dans mon temps libre, je joue au cricket avec mes amis. À bientôt !'
      ],
      ta: 'மாதிரியில்: வாழ்த்து, பெயர், நாடு, வேலை, பிரெஞ்சு கற்கும் காரணம் (parce que), பொழுதுபோக்கு, முடிவு.'
    },
    checklist: [
      'குழுவுக்கு ஏற்ற வாழ்த்துடன் தொடங்கினேன் (Bonjour à tous).',
      'பெயர், நாடு, வேலை / படிப்பு, காரணம், பொழுதுபோக்கு — ஐந்தையும் சொன்னேன்.',
      'காரணம் சொல்ல « parce que » பயன்படுத்தினேன்.',
      'தொழிலுக்கு முன் சுட்டுச்சொல் இல்லாமல் எழுதினேன் (Je suis cuisinier).',
      'ஒரு முடிவு வாக்கியத்துடன் முடித்தேன்.'
    ]
  },
  {
    id: 8,
    title: { fr: 'Décrire sa famille', ta: 'உங்கள் குடும்பத்தை விவரித்தல்' },
    intro: 'ஒரு பிரெஞ்சு நண்பருக்கு உங்கள் குடும்பத்தை விவரிக்கும் சிறு உரை எழுதுங்கள்.',
    task: {
      ta: 'உங்கள் பிரெஞ்சுத் தோழி உங்கள் குடும்பத்தைப் பற்றிக் கேட்கிறாள். உங்கள் குடும்ப உறுப்பினர்களை விவரியுங்கள்: யார், வயது, வேலை, எங்கே வசிக்கிறார்கள், ஒருவரின் குணம்.',
      fr: 'Une amie française vous pose des questions sur votre famille. Décrivez votre famille (40 à 60 mots).'
    },
    minWords: 40,
    maxWords: 60,
    phrases: [
      { fr: 'Dans ma famille, il y a…', ta: 'என் குடும்பத்தில் … இருக்கிறார்கள்.' },
      { fr: 'Mon père / Ma mère s’appelle…', ta: 'என் அப்பா / அம்மாவின் பெயர்…' },
      { fr: 'Il / Elle a … ans.', ta: 'அவருக்கு … வயது.' },
      { fr: 'Il / Elle travaille comme… / est…', ta: 'அவர் … ஆக வேலை செய்கிறார்.' },
      { fr: 'Il est gentil. / Elle est drôle.', ta: 'அவன் அன்பானவன். / அவள் வேடிக்கையானவள்.' }
    ],
    model: {
      paragraphs: [
        'Chère Julie,',
        'Dans ma famille, il y a cinq personnes. Mon père s’appelle Raj, il a cinquante-huit ans et il est chauffeur de taxi. Ma mère est très gentille, elle travaille dans une école. J’ai deux sœurs : Anu est étudiante à Lyon et Priya habite encore avec mes parents à Jaffna.',
        'Bises, Mathi'
      ],
      ta: 'மாதிரியில்: எண்ணிக்கை (il y a), ஒவ்வொருவரின் பெயர், வயது, வேலை, இடம்; பெண்பாலுக்கு ஏற்ற இசைவு (gentille, étudiante).'
    },
    checklist: [
      'உடைமைச் சொற்களைச் சரியாக எழுதினேன் (mon père, ma mère, mes sœurs).',
      'பெண்பாலுக்குப் பெயரடை இசைவு செய்தேன் (gentil → gentille).',
      'வயதுக்கு « avoir » பயன்படுத்தினேன் (il a … ans).',
      'குறைந்தது மூன்று குடும்ப உறுப்பினர்களை விவரித்தேன்.',
      'தோழிக்கு ஏற்ற வாழ்த்தும் முடிவும் எழுதினேன் (Chère…, Bises).'
    ]
  },
  {
    id: 9,
    title: { fr: 'Un petit message à un collègue', ta: 'சக ஊழியருக்கு ஒரு சிறு செய்தி' },
    intro: 'நடைமுறைத் தகவல் தரும் சிறு செய்தி ஒன்று எழுதுங்கள்: என்ன, எப்போது, ஏன்.',
    task: {
      ta: 'நாளை நீங்கள் மருத்துவரிடம் செல்வதால் காலை 10 மணிக்கு மட்டுமே வேலைக்கு வருவீர்கள். உங்கள் சக ஊழியர் லூகாவுக்கு ஒரு குறுஞ்செய்தி எழுதுங்கள்: காரணம், நீங்கள் வரும் நேரம், அவர் உங்களுக்காகச் செய்ய வேண்டிய ஒரு சிறிய உதவி.',
      fr: 'Demain, vous arrivez au travail à 10 heures parce que vous avez un rendez-vous chez le médecin. Écrivez un SMS à votre collègue Luca (25 à 45 mots).'
    },
    minWords: 25,
    maxWords: 45,
    phrases: [
      { fr: 'Salut Luca,', ta: 'ஹாய் லூகா,' },
      { fr: 'Demain, j’arrive à 10 heures.', ta: 'நாளை நான் 10 மணிக்கு வருவேன்.' },
      { fr: 'J’ai rendez-vous chez le médecin.', ta: 'எனக்கு மருத்துவரிடம் அப்பாயின்ட்மென்ட் இருக்கிறது.' },
      { fr: 'Tu peux… s’il te plaît ?', ta: 'தயவுசெய்து நீ … செய்ய முடியுமா?' },
      { fr: 'Merci beaucoup ! À demain.', ta: 'மிக்க நன்றி! நாளை சந்திப்போம்.' }
    ],
    model: {
      paragraphs: [
        'Salut Luca, demain j’arrive au travail à 10 heures parce que j’ai rendez-vous chez le médecin. Tu peux prévenir le chef, s’il te plaît ? Et tu peux ouvrir l’entrepôt à 7 heures ? Merci beaucoup ! À demain. Kumar'
      ],
      ta: 'மாதிரியில்: விளிப்பு, வரும் நேரம், காரணம் (parce que), இரண்டு உதவிகள் (Tu peux… ?), நன்றி, கையொப்பம்.'
    },
    checklist: [
      'நேரத்தையும் காரணத்தையும் தெளிவாகச் சொன்னேன்.',
      'சக ஊழியருக்கு « tu » பயன்படுத்தினேன்.',
      'உதவி கேட்க « Tu peux… ? » பயன்படுத்தினேன்.',
      'நன்றியுடனும் கையொப்பத்துடனும் முடித்தேன்.'
    ]
  },
  {
    id: 10,
    title: { fr: 'Décrire sa journée', ta: 'உங்கள் அன்றாட நாளை விவரித்தல்' },
    intro: 'நிகழ்காலத்தில், வரிசைச் சொற்களுடன் (d’abord, puis, ensuite, enfin) உங்கள் வழக்கமான ஒரு நாளை விவரியுங்கள்.',
    task: {
      ta: 'ஒரு பிரெஞ்சு வலைப்பதிவுக்காக உங்கள் வழக்கமான வேலை நாளை விவரியுங்கள்: காலை முதல் இரவு வரை நீங்கள் என்ன செய்கிறீர்கள், எத்தனை மணிக்கு.',
      fr: 'Pour un blog, décrivez une journée habituelle de travail, du matin au soir (50 à 70 mots).'
    },
    minWords: 50,
    maxWords: 70,
    phrases: [
      { fr: 'Je me lève à … heures.', ta: 'நான் … மணிக்கு எழுகிறேன்.' },
      { fr: 'D’abord… puis… ensuite… enfin…', ta: 'முதலில்… பிறகு… அதன் பின்… கடைசியாக…' },
      { fr: 'Je prends le bus / le métro.', ta: 'நான் பேருந்தில் / மெட்ரோவில் செல்கிறேன்.' },
      { fr: 'Je commence / Je finis à…', ta: 'நான் … மணிக்குத் தொடங்குகிறேன் / முடிக்கிறேன்.' },
      { fr: 'Le soir, je…', ta: 'மாலையில் நான்…' }
    ],
    model: {
      paragraphs: [
        'Je me lève à six heures. D’abord, je prends une douche, puis je prends un café avec du pain. À sept heures, je prends le métro pour aller au travail. Je commence à huit heures et je finis à seize heures. Ensuite, je fais les courses. Le soir, je mange avec ma famille et enfin, je me couche à vingt-deux heures.'
      ],
      ta: 'மாதிரியில்: நேரங்கள் (à six heures), வரிசைச் சொற்கள் (d’abord, puis, ensuite, enfin), தன்வினைகள் (je me lève, je me couche), எல்லாம் நிகழ்காலத்தில்.'
    },
    checklist: [
      'எல்லா வினைகளையும் நிகழ்காலத்தில் (présent) எழுதினேன்.',
      'குறைந்தது மூன்று வரிசைச் சொற்கள் பயன்படுத்தினேன் (d’abord, puis, ensuite, enfin).',
      'தன்வினைகளைச் சரியாக எழுதினேன் (je me lève, je me couche).',
      'நேரங்களை « à … heures » என்று எழுதினேன்.',
      'காலை முதல் இரவு வரை வரிசையாக விவரித்தேன்.'
    ]
  }
];

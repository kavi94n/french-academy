// Unités de compréhension de l'oral A2. BROUILLON : à faire relire par un enseignant de FLE tamoulophone.
// Documents originaux rédigés pour l'application (pas de sujets officiels). Format : voir ../../skill-catalog.js.
export default [
  {
    id: 1,
    title: { fr: 'Le répondeur du cabinet médical', ta: 'மருத்துவமனையின் குரல் அஞ்சல்' },
    intro: 'ஒரு மருத்துவ அலுவலகத்தின் தானியங்கிச் செய்தியைக் கேட்டு, திறக்கும் நேரங்களையும் அவசர நிலையில் என்ன செய்ய வேண்டும் என்பதையும் புரிந்துகொள்ளுங்கள்.',
    situation: 'நீங்கள் ஒரு மருத்துவரைச் சந்திக்க நேரம் கேட்க அழைக்கிறீர்கள், ஆனால் அலுவலகம் மூடியுள்ளது. தானியங்கிச் செய்தியைக் கேளுங்கள்: மருத்துவர் எப்போது இருப்பார், எப்படி முன்பதிவு செய்யலாம், அவசரத்துக்கு எந்த எண்.',
    lines: [
      { who: 'Message', fr: 'Bonjour, vous êtes bien au cabinet du docteur Martin.', ta: 'வணக்கம், இது மருத்துவர் மார்த்தானின் அலுவலகம்.' },
      { who: 'Message', fr: 'Le cabinet est fermé pour le moment.', ta: 'அலுவலகம் இப்போது மூடியுள்ளது.' },
      { who: 'Message', fr: 'Le docteur reçoit du lundi au vendredi, de 9 heures à 12 heures et de 15 heures à 19 heures, et le samedi matin.', ta: 'மருத்துவர் திங்கள் முதல் வெள்ளி வரை, காலை 9 முதல் 12 வரையும் மாலை 3 முதல் 7 வரையும், சனிக்கிழமை காலையும் நோயாளிகளைப் பார்க்கிறார்.' },
      { who: 'Message', fr: 'Vous pouvez aussi prendre rendez-vous sur notre site internet.', ta: 'எங்கள் இணையதளத்திலும் முன்பதிவு செய்யலாம்.' },
      { who: 'Message', fr: 'Le docteur sera en vacances du 20 au 27 décembre.', ta: 'டிசம்பர் 20 முதல் 27 வரை மருத்துவர் விடுமுறையில் இருப்பார்.' },
      { who: 'Message', fr: 'En cas d’urgence, appelez le 15. Merci et à bientôt.', ta: 'அவசர நிலையில் 15 ஐ அழையுங்கள். நன்றி, மீண்டும் சந்திப்போம்.' }
    ],
    questions: [
      { fr: 'Le docteur reçoit-il le samedi ?', ta: 'மருத்துவர் சனிக்கிழமை நோயாளிகளைப் பார்க்கிறாரா?', options: ['Non, jamais', 'Oui, le matin', 'Oui, toute la journée'], answer: 1, explanation: '"et le samedi matin" = சனிக்கிழமை காலை மட்டும்.' },
      { fr: 'À quelle heure commencent les consultations de l’après-midi ?', ta: 'மதியப் பார்வை நேரம் எத்தனை மணிக்குத் தொடங்குகிறது?', options: ['À 12 heures', 'À 15 heures', 'À 19 heures'], answer: 1, explanation: '"de 15 heures à 19 heures" = மாலை 3 மணி முதல்.' },
      { fr: 'Comment peut-on prendre rendez-vous quand le cabinet est fermé ?', ta: 'அலுவலகம் மூடியிருக்கும்போது எப்படி முன்பதிவு செய்யலாம்?', options: ['Sur le site internet', 'Par SMS', 'À la pharmacie'], answer: 0, explanation: '"prendre rendez-vous sur notre site internet" = இணையதளத்தில் முன்பதிவு.' },
      { fr: 'Quand le docteur sera-t-il absent ?', ta: 'மருத்துவர் எப்போது இருக்க மாட்டார்?', options: ['Du 2 au 7 décembre', 'Du 20 au 27 décembre', 'Tout le mois de décembre'], answer: 1, explanation: '"en vacances du 20 au 27 décembre" = டிசம்பர் 20 முதல் 27 வரை விடுமுறை.' },
      { fr: 'Quel numéro faut-il appeler en cas d’urgence ?', ta: 'அவசர நிலையில் எந்த எண்ணை அழைக்க வேண்டும்?', options: ['Le 15', 'Le 50', 'Le 115'], answer: 0, explanation: '"appelez le 15" = 15 (பிரான்சில் மருத்துவ அவசர எண்).' }
    ]
  },
  {
    id: 2,
    title: { fr: 'Retour de vacances', ta: 'விடுமுறையிலிருந்து திரும்புதல்' },
    intro: 'இரண்டு சக ஊழியர்கள் கடந்த விடுமுறையைப் பற்றிப் பேசுவதைக் கேட்டு, கடந்த காலத்தில் நடந்தவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'திங்கள் காலை, அலுவலகத்தில் சோஃபி தன் சக ஊழியர் கார்த்திக்கைச் சந்திக்கிறாள். அவன் எங்கே போனான், யாருடன், எப்படி இருந்தது என்று கவனியுங்கள்.',
    lines: [
      { who: 'Sophie', fr: 'Salut Karthik ! Tu as passé de bonnes vacances ?', ta: 'வணக்கம் கார்த்திக்! விடுமுறை நன்றாக இருந்ததா?' },
      { who: 'Karthik', fr: 'Oui, excellentes ! Je suis allé en Bretagne avec ma famille.', ta: 'ஆம், மிகச் சிறப்பாக! நான் என் குடும்பத்துடன் பிரெத்தானி சென்றேன்.' },
      { who: 'Sophie', fr: 'Ah, super ! Vous êtes restés combien de temps ?', ta: 'அருமை! எவ்வளவு காலம் இருந்தீர்கள்?' },
      { who: 'Karthik', fr: 'Dix jours. Nous avons loué une petite maison près de la mer.', ta: 'பத்து நாட்கள். கடலுக்கு அருகில் ஒரு சிறிய வீட்டை வாடகைக்கு எடுத்தோம்.' },
      { who: 'Sophie', fr: 'Et il a fait beau ?', ta: 'வானிலை நன்றாக இருந்ததா?' },
      { who: 'Karthik', fr: 'Pas toujours. Il a plu trois jours, alors nous avons visité des musées.', ta: 'எப்போதும் இல்லை. மூன்று நாள் மழை பெய்தது, அதனால் அருங்காட்சியகங்களைப் பார்வையிட்டோம்.' },
      { who: 'Karthik', fr: 'Mais les enfants ont adoré la plage. Et toi, tu es partie ?', ta: 'ஆனால் பிள்ளைகளுக்குக் கடற்கரை மிகவும் பிடித்தது. நீ எங்காவது போனாயா?' },
      { who: 'Sophie', fr: 'Non, cette année je suis restée à Paris.', ta: 'இல்லை, இந்த ஆண்டு நான் பாரிஸிலேயே இருந்தேன்.' }
    ],
    questions: [
      { fr: 'Où Karthik est-il parti en vacances ?', ta: 'கார்த்திக் விடுமுறைக்கு எங்கே போனான்?', options: ['En Bretagne', 'À Paris', 'En Provence'], answer: 0, explanation: '"Je suis allé en Bretagne" = பிரெத்தானிக்குப் போனேன்.' },
      { fr: 'Combien de temps est-il resté ?', ta: 'அவன் எவ்வளவு காலம் இருந்தான்?', options: ['Trois jours', 'Une semaine', 'Dix jours'], answer: 2, explanation: '"Dix jours" = பத்து நாட்கள்.' },
      { fr: 'Où a-t-il logé ?', ta: 'அவன் எங்கே தங்கினான்?', options: ['À l’hôtel', 'Dans une maison louée', 'Chez des amis'], answer: 1, explanation: '"Nous avons loué une petite maison" = ஒரு வீட்டை வாடகைக்கு எடுத்தோம்.' },
      { fr: 'Qu’ont-ils fait quand il a plu ?', ta: 'மழை பெய்தபோது அவர்கள் என்ன செய்தார்கள்?', options: ['Ils sont allés à la plage', 'Ils ont visité des musées', 'Ils sont restés à la maison'], answer: 1, explanation: '"nous avons visité des musées" = அருங்காட்சியகங்களைப் பார்வையிட்டோம்.' },
      { fr: 'Et Sophie, qu’a-t-elle fait ?', ta: 'சோஃபி என்ன செய்தாள்?', options: ['Elle est partie en Bretagne', 'Elle est restée à Paris', 'Elle a travaillé à l’étranger'], answer: 1, explanation: '"je suis restée à Paris" = பாரிஸிலேயே இருந்தேன்.' }
    ]
  },
  {
    id: 3,
    title: { fr: 'Annonce au supermarché', ta: 'பல்பொருள் அங்காடி அறிவிப்பு' },
    intro: 'ஒரு பல்பொருள் அங்காடியின் ஒலிபெருக்கி அறிவிப்பைக் கேட்டு, தள்ளுபடிகளையும் மூடும் நேரத்தையும் புரிந்துகொள்ளுங்கள்.',
    situation: 'நீங்கள் சனிக்கிழமை மாலை ஒரு பல்பொருள் அங்காடியில் இருக்கிறீர்கள். ஒலிபெருக்கியில் ஓர் அறிவிப்பு வருகிறது. எந்தப் பொருட்களுக்குத் தள்ளுபடி, எவ்வளவு, கடை எப்போது மூடுகிறது என்று கவனியுங்கள்.',
    lines: [
      { who: 'Annonce', fr: 'Chers clients, bonsoir !', ta: 'அன்புள்ள வாடிக்கையாளர்களே, மாலை வணக்கம்!' },
      { who: 'Annonce', fr: 'Aujourd’hui seulement, profitez de nos promotions au rayon fruits et légumes.', ta: 'இன்று மட்டும், பழங்கள், காய்கறிகள் பிரிவில் எங்கள் தள்ளுபடிகளைப் பயன்படுத்துங்கள்.' },
      { who: 'Annonce', fr: 'Les mangues sont à moins trente pour cent.', ta: 'மாம்பழங்களுக்கு முப்பது சதவீதம் தள்ளுபடி.' },
      { who: 'Annonce', fr: 'Pour deux paquets de riz achetés, le troisième est gratuit.', ta: 'இரண்டு அரிசிப் பொதிகள் வாங்கினால், மூன்றாவது இலவசம்.' },
      { who: 'Annonce', fr: 'Nous vous rappelons que le magasin ferme ce soir à 20 heures.', ta: 'இன்று இரவு 8 மணிக்குக் கடை மூடப்படும் என்பதை நினைவூட்டுகிறோம்.' },
      { who: 'Annonce', fr: 'Merci de vous diriger vers les caisses avant la fermeture.', ta: 'மூடுவதற்கு முன் பணம் செலுத்தும் இடத்துக்குச் செல்லுங்கள்.' }
    ],
    questions: [
      { fr: 'Les promotions sont valables combien de temps ?', ta: 'தள்ளுபடிகள் எவ்வளவு காலம் செல்லும்?', options: ['Aujourd’hui seulement', 'Toute la semaine', 'Jusqu’à demain'], answer: 0, explanation: '"Aujourd’hui seulement" = இன்று மட்டும்.' },
      { fr: 'Quelle est la réduction sur les mangues ?', ta: 'மாம்பழங்களுக்கு எவ்வளவு தள்ளுபடி?', options: ['13 %', '30 %', '50 %'], answer: 1, explanation: '"moins trente pour cent" = 30 % தள்ளுபடி.' },
      { fr: 'Combien de paquets de riz faut-il acheter pour en avoir un gratuit ?', ta: 'ஒரு பொதி இலவசமாகப் பெற எத்தனை அரிசிப் பொதிகள் வாங்க வேண்டும்?', options: ['Un', 'Deux', 'Trois'], answer: 1, explanation: '"Pour deux paquets achetés, le troisième est gratuit" = இரண்டு வாங்கினால் மூன்றாவது இலவசம்.' },
      { fr: 'À quelle heure ferme le magasin ?', ta: 'கடை எத்தனை மணிக்கு மூடுகிறது?', options: ['À 19 heures', 'À 20 heures', 'À 21 heures'], answer: 1, explanation: '"le magasin ferme ce soir à 20 heures" = இரவு 8 மணி.' }
    ]
  },
  {
    id: 4,
    title: { fr: 'À la poste', ta: 'அஞ்சல் அலுவலகத்தில்' },
    intro: 'அஞ்சல் அலுவலகத்தில் ஒரு பொதியை அனுப்பும் உரையாடலைக் கேட்டு, எடை, விலை, விநியோக நேரம் ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'பிரியா தன் அம்மாவுக்கு இலங்கைக்கு ஒரு பொதியை அனுப்ப அஞ்சல் அலுவலகம் செல்கிறாள். பொதியின் எடை, இரண்டு விருப்பங்களின் விலை, அவள் எதைத் தேர்ந்தெடுக்கிறாள் என்று கவனியுங்கள்.',
    lines: [
      { who: 'L’employé', fr: 'Bonjour madame, c’est pour envoyer ce colis ?', ta: 'வணக்கம் அம்மா, இந்தப் பொதியை அனுப்பவா?' },
      { who: 'Priya', fr: 'Oui, je voudrais l’envoyer au Sri Lanka.', ta: 'ஆம், இதை இலங்கைக்கு அனுப்ப விரும்புகிறேன்.' },
      { who: 'L’employé', fr: 'Je le pèse… Il fait deux kilos. Vous avez deux possibilités.', ta: 'எடை பார்க்கிறேன்… இரண்டு கிலோ. உங்களுக்கு இரண்டு விருப்பங்கள் உள்ளன.' },
      { who: 'L’employé', fr: 'L’envoi normal coûte trente-cinq euros et arrive en dix jours environ.', ta: 'சாதாரண அனுப்புதல் முப்பத்தைந்து யூரோ, சுமார் பத்து நாட்களில் சேரும்.' },
      { who: 'L’employé', fr: 'L’envoi rapide coûte soixante euros et arrive en quatre jours.', ta: 'விரைவு அனுப்புதல் அறுபது யூரோ, நான்கு நாட்களில் சேரும்.' },
      { who: 'Priya', fr: 'Ce n’est pas urgent. Je prends l’envoi normal.', ta: 'அவசரம் இல்லை. சாதாரண அனுப்புதலைத் தேர்ந்தெடுக்கிறேன்.' },
      { who: 'L’employé', fr: 'Très bien. Remplissez ce formulaire, s’il vous plaît.', ta: 'சரி. தயவுசெய்து இந்தப் படிவத்தை நிரப்புங்கள்.' }
    ],
    questions: [
      { fr: 'Où Priya envoie-t-elle le colis ?', ta: 'பிரியா பொதியை எங்கே அனுப்புகிறாள்?', options: ['En Inde', 'Au Sri Lanka', 'Au Canada'], answer: 1, explanation: '"l’envoyer au Sri Lanka" = இலங்கைக்கு அனுப்ப.' },
      { fr: 'Combien pèse le colis ?', ta: 'பொதியின் எடை எவ்வளவு?', options: ['Deux kilos', 'Quatre kilos', 'Dix kilos'], answer: 0, explanation: '"Il fait deux kilos" = இரண்டு கிலோ.' },
      { fr: 'Combien coûte l’envoi rapide ?', ta: 'விரைவு அனுப்புதல் என்ன விலை?', options: ['35 €', '45 €', '60 €'], answer: 2, explanation: '"L’envoi rapide coûte soixante euros" = விரைவு அனுப்புதல் அறுபது யூரோ (60 €).' },
      { fr: 'Quelle option choisit Priya et pourquoi ?', ta: 'பிரியா எந்த விருப்பத்தைத் தேர்ந்தெடுக்கிறாள், ஏன்?', options: ['L’envoi rapide, parce que c’est urgent', 'L’envoi normal, parce que ce n’est pas urgent', 'Aucune, c’est trop cher'], answer: 1, explanation: '"Ce n’est pas urgent. Je prends l’envoi normal." = அவசரம் இல்லை, சாதாரண அனுப்புதல்.' }
    ]
  },
  {
    id: 5,
    title: { fr: 'La météo à la radio', ta: 'வானொலியில் வானிலை அறிக்கை' },
    intro: 'வானொலியில் வரும் வானிலை அறிக்கையைக் கேட்டு, பகுதிகள், வெப்பநிலைகள், வரவிருக்கும் நாட்களின் வானிலை ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'காலையில் வேலைக்குக் கிளம்பும் முன் வானொலியில் வானிலை அறிக்கையைக் கேட்கிறீர்கள். வடக்கிலும் தெற்கிலும் வானிலை எப்படி, வெப்பநிலை என்ன, வார இறுதி எப்படி இருக்கும் என்று கவனியுங்கள்.',
    lines: [
      { who: 'La présentatrice', fr: 'Voici la météo pour aujourd’hui, mardi.', ta: 'இன்று செவ்வாய்க்கிழமைக்கான வானிலை.' },
      { who: 'La présentatrice', fr: 'Dans le nord du pays, le ciel sera gris et il va pleuvoir toute la journée.', ta: 'நாட்டின் வடக்கில் வானம் மேகமூட்டமாக இருக்கும், நாள் முழுவதும் மழை பெய்யும்.' },
      { who: 'La présentatrice', fr: 'Les températures ne dépasseront pas douze degrés.', ta: 'வெப்பநிலை பன்னிரண்டு டிகிரியைத் தாண்டாது.' },
      { who: 'La présentatrice', fr: 'Dans le sud, au contraire, beaucoup de soleil, avec vingt-deux degrés à Marseille.', ta: 'தெற்கில் மாறாக, அதிக வெயில், மார்சேயில் இருபத்திரண்டு டிகிரி.' },
      { who: 'La présentatrice', fr: 'Ce week-end, le beau temps va arriver partout en France.', ta: 'இந்த வார இறுதியில், பிரான்ஸ் முழுவதும் நல்ல வானிலை வரும்.' },
      { who: 'La présentatrice', fr: 'N’oubliez pas votre parapluie ce matin si vous habitez à Lille !', ta: 'நீங்கள் லில் நகரில் வசித்தால், இன்று காலை குடையை மறக்காதீர்கள்!' }
    ],
    questions: [
      { fr: 'Quel temps fait-il dans le nord aujourd’hui ?', ta: 'இன்று வடக்கில் வானிலை எப்படி?', options: ['Il fait beau', 'Il pleut', 'Il neige'], answer: 1, explanation: '"il va pleuvoir toute la journée" = நாள் முழுவதும் மழை.' },
      { fr: 'Quelle est la température maximale dans le nord ?', ta: 'வடக்கில் அதிகபட்ச வெப்பநிலை என்ன?', options: ['2 degrés', '12 degrés', '22 degrés'], answer: 1, explanation: '"ne dépasseront pas douze degrés" = 12 டிகிரியைத் தாண்டாது.' },
      { fr: 'Quel temps fait-il à Marseille ?', ta: 'மார்சேயில் வானிலை எப்படி?', options: ['Du soleil et 22 degrés', 'De la pluie et 12 degrés', 'Du vent et 20 degrés'], answer: 0, explanation: '"beaucoup de soleil, avec vingt-deux degrés à Marseille" = வெயில், 22 டிகிரி.' },
      { fr: 'Comment sera le temps ce week-end ?', ta: 'இந்த வார இறுதியில் வானிலை எப்படி இருக்கும்?', options: ['Pluvieux dans le nord', 'Beau partout', 'Froid dans le sud'], answer: 1, explanation: '"le beau temps va arriver partout" = எங்கும் நல்ல வானிலை.' },
      { fr: 'Qui doit prendre un parapluie ce matin ?', ta: 'இன்று காலை யார் குடை எடுக்க வேண்டும்?', options: ['Les habitants de Marseille', 'Les habitants de Lille', 'Tout le monde'], answer: 1, explanation: '"si vous habitez à Lille" = லில் நகரில் வசிப்பவர்கள்.' }
    ]
  },
  {
    id: 6,
    title: { fr: 'À la pharmacie', ta: 'மருந்தகத்தில்' },
    intro: 'மருந்தகத்தில் நடக்கும் உரையாடலைக் கேட்டு, நோயாளிக்கு என்ன பிரச்சினை, மருந்தாளர் என்ன அறிவுரை சொல்கிறார் என்பதைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'மாலினிக்குத் தொண்டைவலி. மருத்துவரிடம் போகாமல் முதலில் மருந்தகத்துக்குச் செல்கிறாள்.',
    lines: [
      { who: 'La pharmacienne', fr: 'Bonjour madame, je peux vous aider ?', ta: 'வணக்கம் அம்மா, நான் உங்களுக்கு உதவலாமா?' },
      { who: 'Malini', fr: 'Bonjour. J’ai mal à la gorge depuis deux jours et je tousse un peu.', ta: 'வணக்கம். இரண்டு நாட்களாகத் தொண்டைவலி, கொஞ்சம் இருமலும் இருக்கிறது.' },
      { who: 'La pharmacienne', fr: 'Vous avez de la fièvre ?', ta: 'காய்ச்சல் இருக்கிறதா?' },
      { who: 'Malini', fr: 'Non, je ne crois pas.', ta: 'இல்லை, இல்லை என்று நினைக்கிறேன்.' },
      { who: 'La pharmacienne', fr: 'Alors je vous donne des pastilles pour la gorge. Prenez-en une toutes les trois heures, pas plus de six par jour.', ta: 'அப்படியானால் தொண்டைக்கு மாத்திரை வில்லைகள் தருகிறேன். மூன்று மணி நேரத்துக்கு ஒன்று, நாளுக்கு ஆறுக்கு மேல் வேண்டாம்.' },
      { who: 'La pharmacienne', fr: 'Buvez beaucoup d’eau chaude. Si ça ne va pas mieux dans trois jours, allez voir votre médecin.', ta: 'நிறைய வெந்நீர் குடியுங்கள். மூன்று நாளில் சரியாகவில்லை என்றால் உங்கள் மருத்துவரைப் பாருங்கள்.' },
      { who: 'Malini', fr: 'D’accord. Ça fait combien ?', ta: 'சரி. எவ்வளவு ஆகிறது?' },
      { who: 'La pharmacienne', fr: 'Quatre euros quatre-vingts.', ta: 'நான்கு யூரோ எண்பது சென்ட்.' }
    ],
    questions: [
      { kind: 'info', fr: 'Quel est le problème de Malini ?', ta: 'மாலினிக்கு என்ன பிரச்சினை?', options: ['Elle a mal au ventre.', 'Elle a mal à la gorge.', 'Elle a de la fièvre.'], answer: 1, explanation: '« J’ai mal à la gorge depuis deux jours » = தொண்டைவலி; காய்ச்சல் இல்லை.' },
      { kind: 'nombre', fr: 'Depuis combien de temps est-elle malade ?', ta: 'எவ்வளவு காலமாக அவளுக்கு உடல்நலம் சரியில்லை?', options: ['Deux jours', 'Trois jours', 'Une semaine'], answer: 0, explanation: '« depuis deux jours » = இரண்டு நாட்களாக. மூன்று நாள் என்பது மருத்துவரைப் பார்க்கும் முன் காத்திருக்கும் காலம்.' },
      { kind: 'nombre', fr: 'Combien de pastilles au maximum par jour ?', ta: 'நாளுக்கு அதிகபட்சம் எத்தனை வில்லைகள்?', options: ['Trois', 'Quatre', 'Six'], answer: 2, explanation: '« pas plus de six par jour » = நாளுக்கு ஆறுக்கு மேல் இல்லை.' },
      { kind: 'info', fr: 'Que conseille la pharmacienne ?', ta: 'மருந்தாளர் என்ன அறிவுரை சொல்கிறார்?', options: ['Boire beaucoup d’eau chaude', 'Aller tout de suite à l’hôpital', 'Ne rien manger'], answer: 0, explanation: '« Buvez beaucoup d’eau chaude » = நிறைய வெந்நீர் குடியுங்கள்.' },
      { kind: 'completer', fr: 'Complétez : « Si ça ne va pas mieux dans trois jours, allez voir votre … »', ta: 'நிறைவு செய்யுங்கள்: « மூன்று நாளில் சரியாகவில்லை என்றால் … பாருங்கள் »', options: ['médecin', 'voisin', 'patron'], answer: 0, explanation: '« allez voir votre médecin » = உங்கள் மருத்துவரைப் பாருங்கள்.' },
      { kind: 'lieu', fr: 'Où se passe la conversation ?', ta: 'உரையாடல் எங்கே நடக்கிறது?', options: ['Chez le médecin', 'À la pharmacie', 'À l’hôpital'], answer: 1, explanation: 'பேசுபவர் « la pharmacienne » (மருந்தாளர்); மாலினி மருந்தகத்தில் இருக்கிறாள்.' }
    ]
  },
  {
    id: 7,
    title: { fr: 'Visiter un appartement', ta: 'வாடகை வீட்டைப் பார்க்க அழைத்தல்' },
    intro: 'வாடகை வீடு பற்றிய தொலைபேசி உரையாடலைக் கேட்டு, விலை, அறைகள், சந்திப்பு நேரம் ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'சதீஷ் ஓர் இணைய விளம்பரத்தைப் பார்த்து, வீட்டு உரிமையாளரைத் தொலைபேசியில் அழைக்கிறார்.',
    lines: [
      { who: 'Satish', fr: 'Bonjour monsieur, j’appelle pour l’appartement de la rue Victor-Hugo. Il est toujours libre ?', ta: 'வணக்கம் ஐயா, விக்டர்-ஹ்யூகோ தெருவில் உள்ள வீட்டுக்காக அழைக்கிறேன். அது இன்னும் காலியாக இருக்கிறதா?' },
      { who: 'Le propriétaire', fr: 'Oui, il est libre à partir du premier mars.', ta: 'ஆம், மார்ச் ஒன்றாம் தேதியிலிருந்து காலியாக இருக்கும்.' },
      { who: 'Satish', fr: 'Il y a combien de chambres ?', ta: 'எத்தனை படுக்கை அறைகள் உள்ளன?' },
      { who: 'Le propriétaire', fr: 'Deux chambres, un salon et une petite cuisine. C’est au troisième étage, avec ascenseur.', ta: 'இரண்டு படுக்கை அறைகள், ஒரு வரவேற்பறை, ஒரு சிறிய சமையலறை. மூன்றாவது மாடியில், லிஃப்ட் வசதியுடன்.' },
      { who: 'Satish', fr: 'Et le loyer, c’est combien ?', ta: 'வாடகை எவ்வளவு?' },
      { who: 'Le propriétaire', fr: 'Huit cent cinquante euros par mois, charges comprises.', ta: 'மாதம் எண்ணூற்று ஐம்பது யூரோ, பராமரிப்புச் செலவுகள் உட்பட.' },
      { who: 'Satish', fr: 'Je peux le visiter cette semaine ?', ta: 'இந்த வாரம் வீட்டைப் பார்க்க வரலாமா?' },
      { who: 'Le propriétaire', fr: 'Jeudi à dix-huit heures, ça vous va ?', ta: 'வியாழன் மாலை ஆறு மணி, உங்களுக்குச் சரியா?' },
      { who: 'Satish', fr: 'Parfait, à jeudi !', ta: 'சரியானது, வியாழன் சந்திப்போம்!' }
    ],
    questions: [
      { kind: 'idee', fr: 'Pourquoi Satish téléphone ?', ta: 'சதீஷ் ஏன் தொலைபேசியில் அழைக்கிறார்?', options: ['Pour louer un appartement', 'Pour vendre sa maison', 'Pour réparer l’ascenseur'], answer: 0, explanation: 'விளம்பரத்தில் பார்த்த வீட்டை வாடகைக்கு எடுக்க விசாரிக்கிறார்.' },
      { kind: 'nombre', fr: 'Combien de chambres a l’appartement ?', ta: 'வீட்டில் எத்தனை படுக்கை அறைகள்?', options: ['Une', 'Deux', 'Trois'], answer: 1, explanation: '« Deux chambres » — மூன்று என்பது மாடி எண் (troisième étage).' },
      { kind: 'nombre', fr: 'Quel est le loyer ?', ta: 'வாடகை எவ்வளவு?', options: ['580 € par mois', '850 € par mois', '815 € par mois'], answer: 1, explanation: '« Huit cent cinquante euros » = 850 €, charges comprises (செலவுகள் உட்பட).' },
      { kind: 'vf', fr: 'Il n’y a pas d’ascenseur.', ta: 'லிஃப்ட் இல்லை. சரியா தவறா?', options: ['Vrai', 'Faux', 'On ne sait pas'], answer: 1, explanation: 'தவறு: « au troisième étage, avec ascenseur ».' },
      { kind: 'nombre', fr: 'Quand Satish visite l’appartement ?', ta: 'சதீஷ் எப்போது வீட்டைப் பார்க்கச் செல்கிறார்?', options: ['Jeudi à 18 heures', 'Le premier mars', 'Mardi à 8 heures'], answer: 0, explanation: '« Jeudi à dix-huit heures » — மார்ச் 1 என்பது வீடு காலியாகும் தேதி.' },
      { kind: 'expression', fr: '« Ça vous va ? » veut dire…', ta: '« Ça vous va ? » என்பதன் பொருள்…', options: ['C’est bien pour vous ?', 'Vous allez où ?', 'Vous allez bien ?'], answer: 0, explanation: '« Ça vous va ? » = உங்களுக்கு வசதியா, சரியா? (ஒரு நேரத்தை முன்மொழியும்போது.)' }
    ]
  },
  {
    id: 8,
    title: { fr: 'Annonce à la gare', ta: 'ரயில் நிலைய அறிவிப்பு' },
    intro: 'ரயில் நிலையத்தில் ஒலிபெருக்கி அறிவிப்பைக் கேட்டு, ரயில் தாமதம், நடைமேடை, காரணம் ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'நீங்கள் லில் நகருக்குச் செல்லும் ரயிலுக்காகக் காத்திருக்கிறீர்கள். ஒலிபெருக்கியில் ஓர் அறிவிப்பு வருகிறது.',
    lines: [
      { who: 'Annonce', fr: 'Mesdames et messieurs, votre attention, s’il vous plaît.', ta: 'பெண்களே, ஆண்களே, தயவுசெய்து கவனியுங்கள்.' },
      { who: 'Annonce', fr: 'Le train TER numéro 847 à destination de Lille, prévu à 14 h 20, partira avec un retard d’environ vingt-cinq minutes.', ta: 'லில் நோக்கிச் செல்லும் 847 எண் பிராந்திய ரயில், 14:20க்குத் திட்டமிடப்பட்டது, சுமார் இருபத்தைந்து நிமிடம் தாமதமாகப் புறப்படும்.' },
      { who: 'Annonce', fr: 'Ce retard est dû à un problème technique.', ta: 'இந்தத் தாமதத்துக்குக் காரணம் ஒரு தொழில்நுட்பக் கோளாறு.' },
      { who: 'Annonce', fr: 'Attention : le départ se fera voie 7, et non voie 3.', ta: 'கவனியுங்கள்: புறப்பாடு 3ஆம் நடைமேடையில் அல்ல, 7ஆம் நடைமேடையில்.' },
      { who: 'Annonce', fr: 'Nous vous prions de nous excuser pour ce désagrément.', ta: 'இந்தச் சிரமத்துக்கு மன்னிப்புக் கேட்கிறோம்.' }
    ],
    questions: [
      { kind: 'info', fr: 'Où va le train ?', ta: 'ரயில் எங்கே செல்கிறது?', options: ['À Lyon', 'À Lille', 'À Paris'], answer: 1, explanation: '« à destination de Lille » = லில் நோக்கி.' },
      { kind: 'nombre', fr: 'À quelle heure le train devait partir ?', ta: 'ரயில் முதலில் எத்தனை மணிக்குப் புறப்பட வேண்டும்?', options: ['14 h 20', '14 h 45', '13 h 20'], answer: 0, explanation: '« prévu à 14 h 20 » = திட்டமிட்ட நேரம். 25 நிமிடத் தாமதத்துடன் சுமார் 14:45க்குப் புறப்படும்.' },
      { kind: 'nombre', fr: 'Combien de minutes de retard ?', ta: 'எத்தனை நிமிடத் தாமதம்?', options: ['Quinze minutes', 'Vingt minutes', 'Vingt-cinq minutes'], answer: 2, explanation: '« un retard d’environ vingt-cinq minutes » = சுமார் இருபத்தைந்து நிமிடத் தாமதம்.' },
      { kind: 'info', fr: 'Pourquoi le train est en retard ?', ta: 'ரயில் ஏன் தாமதம்?', options: ['À cause de la neige', 'À cause d’un problème technique', 'À cause d’une grève'], answer: 1, explanation: '« dû à un problème technique » = தொழில்நுட்பக் கோளாறால்.' },
      { kind: 'lieu', fr: 'De quelle voie part le train ?', ta: 'எந்த நடைமேடையிலிருந்து ரயில் புறப்படும்?', options: ['Voie 3', 'Voie 7', 'Voie 847'], answer: 1, explanation: '« voie 7, et non voie 3 » — நடைமேடை மாறியுள்ளது; 847 என்பது ரயில் எண்.' },
      { kind: 'mot', fr: 'Un « désagrément », c’est…', ta: '« désagrément » என்றால்…', options: ['un petit problème qui gêne', 'un billet de train', 'une bonne nouvelle'], answer: 0, explanation: '« désagrément » = சிரமம், அசௌகரியம்.' }
    ]
  },
  {
    id: 9,
    title: { fr: 'Chez le médecin', ta: 'மருத்துவரிடம்' },
    intro: 'மருத்துவருக்கும் நோயாளிக்கும் இடையிலான உரையாடலைக் கேட்டு, அறிகுறிகள், சிகிச்சை, விடுப்பு ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'ராஜன் வேலையில் முதுகுவலியுடன் இருக்கிறார். அவர் தன் பொது மருத்துவரைப் பார்க்கச் செல்கிறார்.',
    lines: [
      { who: 'Le médecin', fr: 'Bonjour monsieur, qu’est-ce qui ne va pas ?', ta: 'வணக்கம் ஐயா, என்ன பிரச்சினை?' },
      { who: 'Rajan', fr: 'J’ai très mal au dos depuis lundi. J’ai porté des cartons lourds au travail.', ta: 'திங்கள் முதல் எனக்குக் கடுமையான முதுகுவலி. வேலையில் கனமான அட்டைப் பெட்டிகளைத் தூக்கினேன்.' },
      { who: 'Le médecin', fr: 'Vous avez mal quand vous marchez ?', ta: 'நடக்கும்போது வலிக்கிறதா?' },
      { who: 'Rajan', fr: 'Un peu, mais surtout quand je me penche.', ta: 'கொஞ்சம், ஆனால் குனியும்போதுதான் அதிகம்.' },
      { who: 'Le médecin', fr: 'Bon, ce n’est pas grave. Je vous prescris des médicaments contre la douleur et cinq séances de kiné.', ta: 'சரி, இது கடுமையானது அல்ல. வலி நிவாரண மருந்துகளும் இயன்முறை மருத்துவத்தில் ஐந்து அமர்வுகளும் பரிந்துரைக்கிறேன்.' },
      { who: 'Le médecin', fr: 'Je vous donne aussi un arrêt de travail de trois jours. Il ne faut pas porter de charges lourdes.', ta: 'மூன்று நாள் வேலை விடுப்புச் சான்றும் தருகிறேன். கனமான சுமைகளைத் தூக்கக் கூடாது.' },
      { who: 'Rajan', fr: 'Merci docteur. Je dois revenir ?', ta: 'நன்றி டாக்டர். நான் மீண்டும் வர வேண்டுமா?' },
      { who: 'Le médecin', fr: 'Seulement si vous avez encore mal dans deux semaines.', ta: 'இரண்டு வாரங்களில் இன்னும் வலித்தால் மட்டும்.' }
    ],
    questions: [
      { kind: 'info', fr: 'Où Rajan a-t-il mal ?', ta: 'ராஜனுக்கு எங்கே வலிக்கிறது?', options: ['Au dos', 'À la tête', 'Au genou'], answer: 0, explanation: '« J’ai très mal au dos » = முதுகுவலி.' },
      { kind: 'info', fr: 'Pourquoi a-t-il mal ?', ta: 'அவருக்கு ஏன் வலிக்கிறது?', options: ['Il est tombé dans la rue.', 'Il a porté des cartons lourds.', 'Il a fait du sport.'], answer: 1, explanation: '« J’ai porté des cartons lourds au travail » = வேலையில் கனமான பெட்டிகள் தூக்கினார்.' },
      { kind: 'nombre', fr: 'Combien de séances de kiné ?', ta: 'இயன்முறை மருத்துவத்தில் எத்தனை அமர்வுகள்?', options: ['Trois', 'Cinq', 'Deux'], answer: 1, explanation: '« cinq séances de kiné »; மூன்று என்பது விடுப்பு நாட்கள்.' },
      { kind: 'nombre', fr: 'L’arrêt de travail dure…', ta: 'வேலை விடுப்பு எத்தனை நாள்?', options: ['trois jours', 'deux semaines', 'cinq jours'], answer: 0, explanation: '« un arrêt de travail de trois jours » = மூன்று நாள் வேலை விடுப்பு.' },
      { kind: 'vf', fr: 'Le médecin dit que c’est grave.', ta: 'இது கடுமையானது என்று மருத்துவர் சொல்கிறார். சரியா தவறா?', options: ['Vrai', 'Faux', 'On ne sait pas'], answer: 1, explanation: 'தவறு: « ce n’est pas grave » = இது கடுமையானது அல்ல.' },
      { kind: 'qui', fr: 'Qui parle avec Rajan ?', ta: 'ராஜனுடன் பேசுவது யார்?', options: ['Son patron', 'Son médecin', 'Un pharmacien'], answer: 1, explanation: '« Merci docteur » — அவர் தன் மருத்துவரிடம் பேசுகிறார்.' }
    ]
  },
  {
    id: 10,
    title: { fr: 'Un message vocal du travail', ta: 'வேலையிலிருந்து ஒரு குரல் செய்தி' },
    intro: 'பொறுப்பாளரின் குரல் செய்தியை இரண்டு முறை மட்டுமே கேட்க முடியும். தேர்வில் போல, மாற்றங்களைக் கவனமாகக் கேளுங்கள்.',
    situation: 'வெள்ளிக்கிழமை மாலை, உங்கள் பொறுப்பாளர் அடுத்த வாரம் பற்றி ஒரு குரல் செய்தி விட்டிருக்கிறார்.',
    maxPlays: 2,
    lines: [
      { who: 'M. Durand', fr: 'Bonjour Kumar, c’est Marc Durand, de l’entrepôt.', ta: 'வணக்கம் குமார், நான் மார்க் டுராண், கிடங்கிலிருந்து பேசுகிறேன்.' },
      { who: 'M. Durand', fr: 'Je vous appelle pour un changement de planning la semaine prochaine.', ta: 'அடுத்த வாரப் பணி அட்டவணையில் ஒரு மாற்றம் பற்றிச் சொல்ல அழைக்கிறேன்.' },
      { who: 'M. Durand', fr: 'Lundi et mardi, vous commencez à six heures au lieu de huit heures, parce qu’on a une grosse livraison.', ta: 'திங்கள், செவ்வாய் இரண்டு நாளும் எட்டு மணிக்குப் பதிலாக ஆறு மணிக்குத் தொடங்குவீர்கள், ஏனெனில் பெரிய சரக்கு விநியோகம் உள்ளது.' },
      { who: 'M. Durand', fr: 'Par contre, mercredi, vous êtes en repos.', ta: 'மாறாக, புதன்கிழமை உங்களுக்கு ஓய்வு.' },
      { who: 'M. Durand', fr: 'Et n’oubliez pas la formation sécurité jeudi à quatorze heures, en salle B.', ta: 'வியாழன் மதியம் இரண்டு மணிக்கு B அறையில் பாதுகாப்புப் பயிற்சியை மறக்காதீர்கள்.' },
      { who: 'M. Durand', fr: 'Si vous avez un problème, rappelez-moi au 06 12 45 78 90. Bon week-end !', ta: 'ஏதாவது பிரச்சினை என்றால் 06 12 45 78 90 என்ற எண்ணில் என்னைத் திரும்ப அழையுங்கள். இனிய வார இறுதி!' }
    ],
    questions: [
      { kind: 'qui', fr: 'Qui laisse le message ?', ta: 'செய்தியை விட்டவர் யார்?', options: ['Un collègue de l’entrepôt', 'Le médecin', 'Un client'], answer: 0, explanation: '« c’est Marc Durand, de l’entrepôt » — கிடங்கின் பொறுப்பாளர்.' },
      { kind: 'nombre', fr: 'Lundi, Kumar commence à…', ta: 'திங்கள் அன்று குமார் எத்தனை மணிக்குத் தொடங்குகிறார்?', options: ['six heures', 'huit heures', 'quatorze heures'], answer: 0, explanation: '« vous commencez à six heures au lieu de huit heures » — வழக்கமான எட்டு மணிக்குப் பதிலாக ஆறு மணி.' },
      { kind: 'info', fr: 'Pourquoi commence-t-il plus tôt ?', ta: 'அவர் ஏன் சீக்கிரம் தொடங்குகிறார்?', options: ['Parce qu’il y a une grosse livraison', 'Parce qu’un collègue est malade', 'Parce qu’il y a une formation'], answer: 0, explanation: '« parce qu’on a une grosse livraison » = பெரிய சரக்கு விநியோகம்.' },
      { kind: 'info', fr: 'Quel jour Kumar ne travaille pas ?', ta: 'எந்த நாள் குமாருக்கு வேலை இல்லை?', options: ['Mardi', 'Mercredi', 'Jeudi'], answer: 1, explanation: '« mercredi, vous êtes en repos » = புதன்கிழமை ஓய்வு.' },
      { kind: 'lieu', fr: 'Où a lieu la formation sécurité ?', ta: 'பாதுகாப்புப் பயிற்சி எங்கே நடக்கிறது?', options: ['En salle A', 'En salle B', 'Au bureau du directeur'], answer: 1, explanation: '« jeudi à quatorze heures, en salle B » = வியாழன் மதியம் இரண்டு மணி, B அறையில்.' },
      { kind: 'expression', fr: '« Au lieu de huit heures » veut dire…', ta: '« au lieu de huit heures » என்பதன் பொருள்…', options: ['à la place de huit heures', 'après huit heures', 'vers huit heures'], answer: 0, explanation: '« au lieu de » = …க்குப் பதிலாக.' }
    ]
  }
];

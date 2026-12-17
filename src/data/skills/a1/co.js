// Unités de compréhension de l'oral A1. BROUILLON : à faire relire par un enseignant de FLE tamoulophone.
// Documents originaux rédigés pour l'application (pas de sujets officiels). Format : voir ../../skill-catalog.js.
export default [
  {
    id: 1,
    title: { fr: 'À la boulangerie', ta: 'அடுமனையில்' },
    intro: 'ஒரு அடுமனையில் நடக்கும் சிறிய உரையாடலைக் கேட்டு, முக்கியத் தகவல்களைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'பிரியா ஒரு அடுமனைக்குச் (boulangerie) சென்று ரொட்டி வாங்குகிறாள். விற்பனையாளருடன் அவள் பேசுவதைக் கேளுங்கள்: அவள் என்ன வாங்குகிறாள், எவ்வளவு பணம் கொடுக்கிறாள் என்பதைக் கவனியுங்கள்.',
    lines: [
      { who: 'La vendeuse', fr: 'Bonjour madame, qu’est-ce que vous désirez ?', ta: 'வணக்கம் அம்மா, உங்களுக்கு என்ன வேண்டும்?' },
      { who: 'Priya', fr: 'Bonjour ! Je voudrais deux baguettes, s’il vous plaît.', ta: 'வணக்கம்! தயவுசெய்து இரண்டு நீள ரொட்டிகள் வேண்டும்.' },
      { who: 'La vendeuse', fr: 'Voilà. Et avec ceci ?', ta: 'இதோ. வேறு ஏதாவது?' },
      { who: 'Priya', fr: 'Un croissant aussi, pour ma fille.', ta: 'ஒரு குரோசான்டும், என் மகளுக்காக.' },
      { who: 'La vendeuse', fr: 'Très bien. Ça fait trois euros vingt.', ta: 'சரி. மொத்தம் மூன்று யூரோ இருபது சென்ட்.' },
      { who: 'Priya', fr: 'Je peux payer par carte ?', ta: 'அட்டை மூலம் பணம் செலுத்தலாமா?' },
      { who: 'La vendeuse', fr: 'Oui, bien sûr. Merci et bonne journée !', ta: 'ஆம், நிச்சயமாக. நன்றி, இனிய நாள்!' }
    ],
    questions: [
      { fr: 'Combien de baguettes Priya achète-t-elle ?', ta: 'பிரியா எத்தனை ரொட்டிகள் வாங்குகிறாள்?', options: ['Une', 'Deux', 'Trois'], answer: 1, explanation: '"deux baguettes" என்று அவள் கேட்கிறாள்: இரண்டு.' },
      { fr: 'Pour qui est le croissant ?', ta: 'குரோசான்ட் யாருக்காக?', options: ['Pour sa fille', 'Pour son mari', 'Pour elle'], answer: 0, explanation: '"pour ma fille" = என் மகளுக்காக.' },
      { fr: 'Combien Priya paie-t-elle ?', ta: 'பிரியா எவ்வளவு செலுத்துகிறாள்?', options: ['2,30 €', '3,20 €', '13,20 €'], answer: 1, explanation: '"trois euros vingt" = மூன்று யூரோ இருபது சென்ட், அதாவது 3,20 €.' },
      { fr: 'Comment Priya paie-t-elle ?', ta: 'பிரியா எப்படிப் பணம் செலுத்துகிறாள்?', options: ['En espèces', 'Par carte', 'Par chèque'], answer: 1, explanation: '"Je peux payer par carte ?" — விற்பனையாளர் "ஆம்" என்கிறார்: அட்டை மூலம்.' }
    ]
  },
  {
    id: 2,
    title: { fr: 'Un message sur le répondeur', ta: 'குரல் அஞ்சலில் ஒரு செய்தி' },
    intro: 'ஒரு நண்பர் விட்டுச் சென்ற குரல் செய்தியைக் கேட்டு, சந்திப்பின் நாள், நேரம், இடம் ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'கார்த்திக்கின் தொலைபேசிக்கு அவனுடைய நண்பன் தோமா ஒரு குரல் செய்தி அனுப்புகிறான். சந்திப்பு எப்போது, எங்கே, அவன் என்ன கொண்டு வர வேண்டும் என்பதைக் கவனியுங்கள்.',
    lines: [
      { who: 'Thomas', fr: 'Salut Karthik, c’est Thomas.', ta: 'வணக்கம் கார்த்திக், நான் தோமா.' },
      { who: 'Thomas', fr: 'Samedi, on fait un pique-nique au parc avec les collègues.', ta: 'சனிக்கிழமை, சக ஊழியர்களுடன் பூங்காவில் ஒரு சிற்றுலா உணவு ஏற்பாடு செய்கிறோம்.' },
      { who: 'Thomas', fr: 'Rendez-vous à midi, devant l’entrée du parc.', ta: 'மதியம் பன்னிரண்டு மணிக்கு, பூங்காவின் நுழைவாயிலுக்கு முன் சந்திப்போம்.' },
      { who: 'Thomas', fr: 'Tu peux apporter des boissons ?', ta: 'நீ பானங்கள் கொண்டு வர முடியுமா?' },
      { who: 'Thomas', fr: 'Rappelle-moi ce soir. Mon numéro, c’est le 06 12 34 56 78. À plus !', ta: 'இன்று மாலை என்னைத் திரும்ப அழை. என் எண் 06 12 34 56 78. பிறகு பார்க்கலாம்!' }
    ],
    questions: [
      { fr: 'Quel jour est le pique-nique ?', ta: 'சிற்றுலா உணவு எந்த நாள்?', options: ['Vendredi', 'Samedi', 'Dimanche'], answer: 1, explanation: '"Samedi" = சனிக்கிழமை.' },
      { fr: 'À quelle heure est le rendez-vous ?', ta: 'சந்திப்பு எத்தனை மணிக்கு?', options: ['À 10 heures', 'À midi', 'À 14 heures'], answer: 1, explanation: '"à midi" = மதியம் பன்னிரண்டு மணி.' },
      { fr: 'Où est le rendez-vous ?', ta: 'சந்திப்பு எங்கே?', options: ['Devant le parc', 'À la gare', 'Chez Thomas'], answer: 0, explanation: '"devant l’entrée du parc" = பூங்காவின் நுழைவாயிலுக்கு முன்.' },
      { fr: 'Qu’est-ce que Karthik doit apporter ?', ta: 'கார்த்திக் என்ன கொண்டு வர வேண்டும்?', options: ['Un gâteau', 'Des boissons', 'Des sandwichs'], answer: 1, explanation: '"Tu peux apporter des boissons ?" = பானங்கள்.' },
      { fr: 'Quand Karthik doit-il rappeler Thomas ?', ta: 'கார்த்திக் தோமாவை எப்போது திரும்ப அழைக்க வேண்டும்?', options: ['Ce soir', 'Demain matin', 'Samedi'], answer: 0, explanation: '"Rappelle-moi ce soir" = இன்று மாலை அழை.' }
    ]
  },
  {
    id: 3,
    title: { fr: 'Une annonce à la gare', ta: 'ரயில் நிலைய அறிவிப்பு' },
    intro: 'ரயில் நிலையத்தில் ஒலிபெருக்கியில் வரும் அறிவிப்பைக் கேட்டு, ரயில், நேரம், நடைமேடை ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'நீங்கள் பாரிஸ் லியோன் ரயில் நிலையத்தில் இருக்கிறீர்கள். ஒலிபெருக்கியில் ஓர் அறிவிப்பு வருகிறது. ரயில் எங்கே போகிறது, எத்தனை மணிக்குப் புறப்படுகிறது, எந்த நடைமேடை, ஏதாவது தாமதம் உண்டா என்று கவனியுங்கள்.',
    lines: [
      { who: 'Annonce', fr: 'Mesdames et messieurs, votre attention, s’il vous plaît.', ta: 'பெரியோர்களே, தயவுசெய்து கவனியுங்கள்.' },
      { who: 'Annonce', fr: 'Le train à destination de Marseille partira à 10 h 45.', ta: 'மார்சேய் செல்லும் ரயில் 10.45 மணிக்குப் புறப்படும்.' },
      { who: 'Annonce', fr: 'Il a un retard de quinze minutes.', ta: 'அது பதினைந்து நிமிடம் தாமதமாக உள்ளது.' },
      { who: 'Annonce', fr: 'Il partira de la voie B.', ta: 'அது B நடைமேடையிலிருந்து புறப்படும்.' },
      { who: 'Annonce', fr: 'Nous vous prions de nous excuser pour ce retard.', ta: 'இந்தத் தாமதத்துக்கு மன்னிப்புக் கோருகிறோம்.' }
    ],
    questions: [
      { fr: 'Où va le train ?', ta: 'ரயில் எங்கே போகிறது?', options: ['À Lyon', 'À Marseille', 'À Paris'], answer: 1, explanation: '"à destination de Marseille" = மார்சேய் நோக்கி. லியோன் என்பது நிலையத்தின் பெயர் மட்டும்.' },
      { fr: 'À quelle heure part le train ?', ta: 'ரயில் எத்தனை மணிக்குப் புறப்படுகிறது?', options: ['10 h 15', '10 h 45', '11 h 45'], answer: 1, explanation: '"partira à 10 h 45" = 10.45 மணிக்குப் புறப்படும்.' },
      { fr: 'Le train a combien de minutes de retard ?', ta: 'ரயில் எத்தனை நிமிடம் தாமதம்?', options: ['5 minutes', '15 minutes', '50 minutes'], answer: 1, explanation: '"un retard de quinze minutes" = பதினைந்து நிமிடத் தாமதம்.' },
      { fr: 'De quelle voie part le train ?', ta: 'ரயில் எந்த நடைமேடையிலிருந்து புறப்படுகிறது?', options: ['Voie A', 'Voie B', 'Voie D'], answer: 1, explanation: '"de la voie B" = B நடைமேடையிலிருந்து.' }
    ]
  },
  {
    id: 4,
    title: { fr: 'Au marché', ta: 'சந்தையில்' },
    intro: 'சந்தையில் ஒரு வாடிக்கையாளருக்கும் வியாபாரிக்கும் இடையிலான உரையாடலைக் கேட்டு, அளவுகளையும் விலைகளையும் புரிந்துகொள்ளுங்கள்.',
    situation: 'சனிக்கிழமை காலை, கார்த்திக் சந்தையில் காய்கறிகள் வாங்குகிறான். அவன் என்ன வாங்குகிறான், எவ்வளவு, மொத்த விலை என்ன என்பதைக் கவனியுங்கள்.',
    lines: [
      { who: 'Le marchand', fr: 'Bonjour monsieur, qu’est-ce que je vous sers ?', ta: 'வணக்கம் ஐயா, உங்களுக்கு என்ன தரட்டும்?' },
      { who: 'Karthik', fr: 'Je voudrais un kilo de tomates, s’il vous plaît.', ta: 'தயவுசெய்து ஒரு கிலோ தக்காளி வேண்டும்.' },
      { who: 'Le marchand', fr: 'Voilà. Avec ceci ?', ta: 'இதோ. வேறு என்ன?' },
      { who: 'Karthik', fr: 'Des oignons aussi. Ils sont à combien ?', ta: 'வெங்காயமும். அவை என்ன விலை?' },
      { who: 'Le marchand', fr: 'Deux euros le kilo.', ta: 'கிலோ இரண்டு யூரோ.' },
      { who: 'Karthik', fr: 'Alors, un demi-kilo. C’est tout.', ta: 'அப்படியானால், அரை கிலோ. அவ்வளவுதான்.' },
      { who: 'Le marchand', fr: 'Ça fait quatre euros en tout. Bonne journée !', ta: 'மொத்தம் நான்கு யூரோ. இனிய நாள்!' }
    ],
    questions: [
      { fr: 'Quel jour sommes-nous ?', ta: 'இன்று என்ன நாள்?', options: ['Samedi', 'Dimanche', 'Lundi'], answer: 0, explanation: 'சூழலில் சொல்லப்பட்டது: சனிக்கிழமை காலை. உரையாடலில் நாள் சொல்லப்படவில்லை; சூழலையும் கவனியுங்கள்.' },
      { fr: 'Combien de tomates achète Karthik ?', ta: 'கார்த்திக் எவ்வளவு தக்காளி வாங்குகிறான்?', options: ['Un demi-kilo', 'Un kilo', 'Deux kilos'], answer: 1, explanation: '"un kilo de tomates" = ஒரு கிலோ தக்காளி.' },
      { fr: 'Combien coûte un kilo d’oignons ?', ta: 'ஒரு கிலோ வெங்காயம் என்ன விலை?', options: ['Un euro', 'Deux euros', 'Quatre euros'], answer: 1, explanation: '"Deux euros le kilo" = கிலோ இரண்டு யூரோ.' },
      { fr: 'Combien Karthik paie-t-il en tout ?', ta: 'கார்த்திக் மொத்தம் எவ்வளவு செலுத்துகிறான்?', options: ['Deux euros', 'Trois euros', 'Quatre euros'], answer: 2, explanation: '"Ça fait quatre euros en tout" = மொத்தம் நான்கு யூரோ.' }
    ]
  },
  {
    id: 5,
    title: { fr: 'Une nouvelle voisine', ta: 'புதிய அண்டை வீட்டுக்காரி' },
    intro: 'இரண்டு அண்டை வீட்டுக்காரர்கள் முதல் முறையாகச் சந்தித்துத் தங்களை அறிமுகப்படுத்திக்கொள்வதைக் கேளுங்கள்.',
    situation: 'குடியிருப்புக் கட்டடத்தின் படிக்கட்டில் மரீ என்ற புதிய அண்டை வீட்டுக்காரியை அனிதா சந்திக்கிறாள். மரீ எங்கிருந்து வருகிறாள், என்ன வேலை செய்கிறாள், எந்த மாடியில் வசிக்கிறாள் என்று கவனியுங்கள்.',
    lines: [
      { who: 'Marie', fr: 'Bonjour ! Je suis votre nouvelle voisine. Je m’appelle Marie.', ta: 'வணக்கம்! நான் உங்கள் புதிய அண்டை வீட்டுக்காரி. என் பெயர் மரீ.' },
      { who: 'Anita', fr: 'Enchantée, Marie ! Moi, c’est Anita. Vous habitez à quel étage ?', ta: 'மகிழ்ச்சி, மரீ! நான் அனிதா. நீங்கள் எந்த மாடியில் வசிக்கிறீர்கள்?' },
      { who: 'Marie', fr: 'Au quatrième, à côté de l’ascenseur.', ta: 'நான்காம் மாடியில், மின்தூக்கிக்குப் பக்கத்தில்.' },
      { who: 'Anita', fr: 'Vous venez d’où ?', ta: 'நீங்கள் எங்கிருந்து வருகிறீர்கள்?' },
      { who: 'Marie', fr: 'Je viens de Bordeaux. Je suis infirmière à l’hôpital.', ta: 'நான் போர்தோவிலிருந்து வருகிறேன். மருத்துவமனையில் செவிலியராக இருக்கிறேன்.' },
      { who: 'Anita', fr: 'Bienvenue ! Si vous avez besoin de quelque chose, j’habite au deuxième.', ta: 'வருக! ஏதாவது தேவைப்பட்டால், நான் இரண்டாம் மாடியில் வசிக்கிறேன்.' }
    ],
    questions: [
      { fr: 'À quel étage habite Marie ?', ta: 'மரீ எந்த மாடியில் வசிக்கிறாள்?', options: ['Au deuxième', 'Au quatrième', 'Au rez-de-chaussée'], answer: 1, explanation: '"Au quatrième" = நான்காம் மாடியில். இரண்டாம் மாடி அனிதாவின் வீடு.' },
      { fr: 'D’où vient Marie ?', ta: 'மரீ எங்கிருந்து வருகிறாள்?', options: ['De Paris', 'De Lyon', 'De Bordeaux'], answer: 2, explanation: '"Je viens de Bordeaux" = போர்தோவிலிருந்து.' },
      { fr: 'Quelle est la profession de Marie ?', ta: 'மரீயின் தொழில் என்ன?', options: ['Infirmière', 'Professeure', 'Vendeuse'], answer: 0, explanation: '"Je suis infirmière" = நான் செவிலியர்.' },
      { fr: 'Où est l’appartement de Marie ?', ta: 'மரீயின் வீடு எங்கே உள்ளது?', options: ['À côté de l’ascenseur', 'En face de l’escalier', 'Au-dessus du parking'], answer: 0, explanation: '"à côté de l’ascenseur" = மின்தூக்கிக்குப் பக்கத்தில்.' }
    ]
  },
  {
    id: 6,
    title: { fr: 'Le premier jour au travail', ta: 'வேலையில் முதல் நாள்' },
    intro: 'புதிய வேலையில் வணக்கம் சொல்லி அறிமுகமாகும் உரையாடலைக் கேட்டு, யார் யார் என்பதைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'சுரேஷ் ஒரு கிடங்கில் (entrepôt) வேலையைத் தொடங்குகிறார். பொறுப்பாளர் அவரை வரவேற்கிறார்.',
    lines: [
      { who: 'Mme Petit', fr: 'Bonjour ! Vous êtes Suresh, le nouveau cariste ?', ta: 'வணக்கம்! நீங்கள்தான் சுரேஷ், புதிய ஃபோர்க்லிஃப்ட் ஓட்டுநரா?' },
      { who: 'Suresh', fr: 'Oui, bonjour madame. Enchanté.', ta: 'ஆம், வணக்கம் அம்மா. உங்களைச் சந்தித்ததில் மகிழ்ச்சி.' },
      { who: 'Mme Petit', fr: 'Je suis Claire Petit, la responsable de l’équipe. Bienvenue !', ta: 'நான் கிளேர் பெட்டி, குழுவின் பொறுப்பாளர். வருக!' },
      { who: 'Mme Petit', fr: 'Voici Marco. Il travaille ici depuis trois ans. Il va vous aider aujourd’hui.', ta: 'இவர் மார்கோ. மூன்று ஆண்டுகளாக இங்கே வேலை செய்கிறார். இன்று உங்களுக்கு உதவுவார்.' },
      { who: 'Marco', fr: 'Salut Suresh ! On commence à huit heures et la pause est à midi.', ta: 'ஹாய் சுரேஷ்! நாம் எட்டு மணிக்குத் தொடங்குவோம், இடைவேளை நண்பகல் பன்னிரண்டு மணிக்கு.' },
      { who: 'Suresh', fr: 'D’accord, merci beaucoup !', ta: 'சரி, மிக்க நன்றி!' }
    ],
    questions: [
      { kind: 'qui', fr: 'Qui est Claire Petit ?', ta: 'கிளேர் பெட்டி யார்?', options: ['La responsable de l’équipe', 'Une nouvelle collègue', 'La cliente'], answer: 0, explanation: '« la responsable de l’équipe » = குழுவின் பொறுப்பாளர்.' },
      { kind: 'lieu', fr: 'Où se passe la conversation ?', ta: 'உரையாடல் எங்கே நடக்கிறது?', options: ['Dans un entrepôt', 'Dans une école', 'Dans un restaurant'], answer: 0, explanation: '« cariste » (ஃபோர்க்லிஃப்ட் ஓட்டுநர்), « équipe » — வேலை இடம், சூழலில் சொன்னபடி கிடங்கு.' },
      { kind: 'nombre', fr: 'Depuis combien de temps Marco travaille ici ?', ta: 'மார்கோ எவ்வளவு காலமாக இங்கே வேலை செய்கிறார்?', options: ['Trois mois', 'Trois ans', 'Huit ans'], answer: 1, explanation: '« depuis trois ans » = மூன்று ஆண்டுகளாக.' },
      { kind: 'nombre', fr: 'À quelle heure est la pause ?', ta: 'இடைவேளை எத்தனை மணிக்கு?', options: ['À huit heures', 'À midi', 'À deux heures'], answer: 1, explanation: '« la pause est à midi » = நண்பகல் 12 மணி.' },
      { kind: 'expression', fr: 'Suresh dit « Enchanté ». Ça veut dire…', ta: 'சுரேஷ் « Enchanté » என்கிறார். இதன் பொருள்…', options: ['Je suis content de vous rencontrer.', 'Je suis fatigué.', 'Au revoir.'], answer: 0, explanation: '« Enchanté(e) » = உங்களைச் சந்தித்ததில் மகிழ்ச்சி (முதல் சந்திப்பில் சொல்வது).' }
    ]
  },
  {
    id: 7,
    title: { fr: 'Demander son chemin', ta: 'வழி கேட்டல்' },
    intro: 'வழி கேட்கும் உரையாடலைக் கேட்டு, எங்கே போக வேண்டும், எப்படிப் போக வேண்டும் என்பதைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'தெருவில் வசந்தி ஒரு பெண்ணிடம் அஞ்சல் அலுவலகத்துக்கு வழி கேட்கிறாள்.',
    lines: [
      { who: 'Vasanthi', fr: 'Excusez-moi, madame. La poste, s’il vous plaît ?', ta: 'மன்னிக்கவும் அம்மா. அஞ்சல் அலுவலகம் எங்கே, தயவுசெய்து?' },
      { who: 'La dame', fr: 'La poste ? Alors, vous allez tout droit jusqu’au feu.', ta: 'அஞ்சல் அலுவலகமா? சரி, சிக்னல் வரை நேராகப் போங்கள்.' },
      { who: 'La dame', fr: 'Au feu, vous tournez à gauche, rue de la Gare.', ta: 'சிக்னலில் இடது பக்கம் திரும்புங்கள், ரூ த லா கார் தெருவில்.' },
      { who: 'La dame', fr: 'La poste est à côté de la pharmacie, en face de la banque.', ta: 'அஞ்சல் அலுவலகம் மருந்தகத்தின் பக்கத்தில், வங்கிக்கு எதிரே இருக்கிறது.' },
      { who: 'Vasanthi', fr: 'C’est loin ?', ta: 'தொலைவா?' },
      { who: 'La dame', fr: 'Non, c’est à cinq minutes à pied.', ta: 'இல்லை, நடந்து ஐந்து நிமிடம்.' },
      { who: 'Vasanthi', fr: 'Merci beaucoup, bonne journée !', ta: 'மிக்க நன்றி, இனிய நாள்!' }
    ],
    questions: [
      { kind: 'info', fr: 'Où veut aller Vasanthi ?', ta: 'வசந்தி எங்கே போக விரும்புகிறாள்?', options: ['À la poste', 'À la banque', 'À la gare'], answer: 0, explanation: 'அவள் கேட்பது: « La poste, s’il vous plaît ? » = அஞ்சல் அலுவலகம் எங்கே?' },
      { kind: 'info', fr: 'Au feu, il faut tourner…', ta: 'சிக்னலில் எந்தப் பக்கம் திரும்ப வேண்டும்?', options: ['à droite', 'à gauche', 'tout droit'], answer: 1, explanation: '« vous tournez à gauche » = இடது பக்கம் திரும்புங்கள்.' },
      { kind: 'lieu', fr: 'La poste est à côté…', ta: 'அஞ்சல் அலுவலகம் எதன் பக்கத்தில்?', options: ['de la banque', 'de la pharmacie', 'de la gare'], answer: 1, explanation: '« à côté de la pharmacie » = மருந்தகத்தின் பக்கத்தில்; வங்கி அதற்கு எதிரே (en face).' },
      { kind: 'nombre', fr: 'C’est à combien de minutes à pied ?', ta: 'நடந்து எத்தனை நிமிடம்?', options: ['Deux minutes', 'Cinq minutes', 'Quinze minutes'], answer: 1, explanation: '« à cinq minutes à pied » = நடந்து ஐந்து நிமிடம்.' },
      { kind: 'completer', fr: 'Complétez : « Vous allez tout droit jusqu’au … »', ta: 'நிறைவு செய்யுங்கள்: « … வரை நேராகப் போங்கள் »', options: ['feu', 'pont', 'parc'], answer: 0, explanation: '« jusqu’au feu » = சிக்னல் வரை.' }
    ]
  },
  {
    id: 8,
    title: { fr: 'S’inscrire à la médiathèque', ta: 'நூலகத்தில் பதிவு செய்தல்' },
    intro: 'தனிப்பட்ட தகவல்கள் (பெயர், முகவரி, தொலைபேசி எண்) கேட்கப்படும் உரையாடலைக் கேட்டு, எண்களையும் எழுத்துகளையும் புரிந்துகொள்ளுங்கள்.',
    situation: 'கார்த்திக் நகர நூலகத்தில் (médiathèque) உறுப்பினராகப் பதிவு செய்கிறான்.',
    lines: [
      { who: 'L’employée', fr: 'Bonjour. Vous voulez une carte de médiathèque ? Votre nom, s’il vous plaît ?', ta: 'வணக்கம். நூலக அட்டை வேண்டுமா? உங்கள் பெயர், தயவுசெய்து?' },
      { who: 'Karthik', fr: 'Je m’appelle Karthik Sivam. Sivam : S, I, V, A, M.', ta: 'என் பெயர் கார்த்திக் சிவம். சிவம்: S, I, V, A, M.' },
      { who: 'L’employée', fr: 'Merci. Votre adresse ?', ta: 'நன்றி. உங்கள் முகவரி?' },
      { who: 'Karthik', fr: 'J’habite 27, rue Jean-Jaurès, à Bondy.', ta: 'நான் 27, ரூ ழான்-ழோரெஸ், போண்டியில் வசிக்கிறேன்.' },
      { who: 'L’employée', fr: 'Et votre numéro de téléphone ?', ta: 'உங்கள் தொலைபேசி எண்?' },
      { who: 'Karthik', fr: 'C’est le 06 45 18 32 70.', ta: 'அது 06 45 18 32 70.' },
      { who: 'L’employée', fr: 'Parfait. La carte est gratuite. Vous pouvez emprunter cinq livres pour trois semaines.', ta: 'சரி. அட்டை இலவசம். ஐந்து புத்தகங்களை மூன்று வாரங்களுக்கு எடுத்துச் செல்லலாம்.' }
    ],
    questions: [
      { kind: 'info', fr: 'Comment s’écrit le nom de famille de Karthik ?', ta: 'கார்த்திக்கின் குடும்பப் பெயர் எப்படி எழுதப்படுகிறது?', options: ['Sivam', 'Sivan', 'Civam'], answer: 0, explanation: 'அவர் எழுத்துக்கூட்டிச் சொல்கிறார்: S, I, V, A, M.' },
      { kind: 'nombre', fr: 'Quel est le numéro de sa rue ?', ta: 'அவருடைய வீட்டு எண் என்ன?', options: ['7', '17', '27'], answer: 2, explanation: '« vingt-sept » = இருபத்தேழு (27).' },
      { kind: 'nombre', fr: 'Quel est son numéro de téléphone ?', ta: 'அவருடைய தொலைபேசி எண் என்ன?', options: ['06 45 18 32 70', '06 54 18 32 17', '06 45 80 32 70'], answer: 0, explanation: 'பிரெஞ்சில் எண் இரண்டிரண்டாகச் சொல்லப்படும்: zéro six, quarante-cinq, dix-huit, trente-deux, soixante-dix.' },
      { kind: 'nombre', fr: 'Combien de livres peut-il emprunter ?', ta: 'அவர் எத்தனை புத்தகங்கள் எடுக்கலாம்?', options: ['Trois', 'Cinq', 'Dix'], answer: 1, explanation: '« cinq livres pour trois semaines » — ஐந்து புத்தகங்கள், மூன்று வாரங்களுக்கு.' },
      { kind: 'vf', fr: 'La carte coûte cinq euros.', ta: 'அட்டை ஐந்து யூரோ. சரியா தவறா?', options: ['Vrai', 'Faux', 'On ne sait pas'], answer: 1, explanation: 'தவறு: « La carte est gratuite » — இலவசம்.' }
    ]
  },
  {
    id: 9,
    title: { fr: 'Au marché', ta: 'சந்தையில்' },
    intro: 'சந்தையில் பொருட்கள் வாங்கும் உரையாடலைக் கேட்டு, அளவுகளையும் விலைகளையும் புரிந்துகொள்ளுங்கள்.',
    situation: 'ஞாயிற்றுக்கிழமை காலை, கலா சந்தையில் ஒரு காய்கறி வியாபாரியிடம் பொருட்கள் வாங்குகிறாள்.',
    lines: [
      { who: 'Le marchand', fr: 'Bonjour madame ! Qu’est-ce qu’il vous faut ?', ta: 'வணக்கம் அம்மா! உங்களுக்கு என்ன வேண்டும்?' },
      { who: 'Kala', fr: 'Bonjour. Un kilo de tomates et deux kilos de pommes de terre, s’il vous plaît.', ta: 'வணக்கம். ஒரு கிலோ தக்காளியும் இரண்டு கிலோ உருளைக்கிழங்கும், தயவுசெய்து.' },
      { who: 'Le marchand', fr: 'Voilà. Et avec ça ?', ta: 'இதோ. இதோடு வேறு?' },
      { who: 'Kala', fr: 'Vous avez des mangues ?', ta: 'உங்களிடம் மாம்பழங்கள் இருக்கின்றனவா?' },
      { who: 'Le marchand', fr: 'Oui, elles viennent d’arriver ! Deux euros pièce.', ta: 'ஆம், இப்போதுதான் வந்தன! ஒன்று இரண்டு யூரோ.' },
      { who: 'Kala', fr: 'Alors, trois mangues. Ça fait combien ?', ta: 'அப்படியானால் மூன்று மாம்பழங்கள். மொத்தம் எவ்வளவு?' },
      { who: 'Le marchand', fr: 'Tomates trois euros, pommes de terre deux euros, mangues six euros… Ça fait onze euros.', ta: 'தக்காளி மூன்று யூரோ, உருளைக்கிழங்கு இரண்டு யூரோ, மாம்பழம் ஆறு யூரோ… மொத்தம் பதினொரு யூரோ.' }
    ],
    questions: [
      { kind: 'nombre', fr: 'Combien de kilos de pommes de terre achète Kala ?', ta: 'கலா எத்தனை கிலோ உருளைக்கிழங்கு வாங்குகிறாள்?', options: ['Un kilo', 'Deux kilos', 'Trois kilos'], answer: 1, explanation: '« deux kilos de pommes de terre » = இரண்டு கிலோ உருளைக்கிழங்கு.' },
      { kind: 'nombre', fr: 'Combien coûte une mangue ?', ta: 'ஒரு மாம்பழம் எவ்வளவு?', options: ['Deux euros', 'Trois euros', 'Six euros'], answer: 0, explanation: '« Deux euros pièce » = ஒவ்வொன்றும் இரண்டு யூரோ.' },
      { kind: 'nombre', fr: 'Combien Kala paie en tout ?', ta: 'கலா மொத்தம் எவ்வளவு செலுத்துகிறாள்?', options: ['Six euros', 'Onze euros', 'Douze euros'], answer: 1, explanation: '3 + 2 + 6 = 11: « Ça fait onze euros » = மொத்தம் பதினொரு யூரோ.' },
      { kind: 'expression', fr: 'Le marchand dit « Et avec ça ? ». Il veut savoir…', ta: '« Et avec ça ? » என்று கேட்கும்போது வியாபாரி என்ன தெரிந்துகொள்ள விரும்புகிறார்?', options: ['si elle veut autre chose', 'si elle paie par carte', 'si elle a un sac'], answer: 0, explanation: '« Et avec ça ? » = இதோடு வேறு ஏதாவது வேண்டுமா? (கடைகளில் வழக்கமான கேள்வி).' },
      { kind: 'completer', fr: 'Complétez : « Oui, elles viennent d’… ! »', ta: 'நிறைவு செய்யுங்கள்: « ஆம், இப்போதுதான் … ! »', options: ['arriver', 'acheter', 'partir'], answer: 0, explanation: '« venir d’arriver » = இப்போதுதான் வந்து சேர்ந்தது.' }
    ]
  },
  {
    id: 10,
    title: { fr: 'Une annonce à la gare', ta: 'ரயில் நிலைய அறிவிப்பு' },
    intro: 'ரயில் நிலைய ஒலிபெருக்கி அறிவிப்பைக் கேட்டு, ரயில், நேரம், நடைமேடை ஆகியவற்றைப் புரிந்துகொள்ளுங்கள். தேர்வு போல, இரண்டு முறை மட்டும் கேட்கலாம்.',
    situation: 'நீங்கள் பாரிஸ் லியோன் நிலையத்தில் லியோனுக்குச் செல்லும் ரயிலுக்காகக் காத்திருக்கிறீர்கள். ஓர் அறிவிப்பு ஒலிக்கிறது.',
    maxPlays: 2,
    lines: [
      { who: 'Annonce', fr: 'Mesdames et messieurs, votre attention, s’il vous plaît.', ta: 'பயணிகளே, தயவுசெய்து கவனியுங்கள்.' },
      { who: 'Annonce', fr: 'Le train à destination de Lyon, prévu à quatorze heures dix, partira avec vingt minutes de retard.', ta: '14.10 மணிக்குப் புறப்பட வேண்டிய லியோன் ரயில் இருபது நிமிடம் தாமதமாகப் புறப்படும்.' },
      { who: 'Annonce', fr: 'Il partira de la voie numéro sept.', ta: 'அது ஏழாம் நடைமேடையிலிருந்து புறப்படும்.' },
      { who: 'Annonce', fr: 'Nous vous prions de nous excuser pour ce retard.', ta: 'இந்தத் தாமதத்துக்கு மன்னிப்புக் கோருகிறோம்.' }
    ],
    questions: [
      { kind: 'info', fr: 'Où va le train ?', ta: 'ரயில் எங்கே செல்கிறது?', options: ['À Lyon', 'À Lille', 'À Paris'], answer: 0, explanation: '« à destination de Lyon » = லியோனுக்குச் செல்லும்.' },
      { kind: 'nombre', fr: 'À quelle heure le train devait partir ?', ta: 'ரயில் முதலில் எத்தனை மணிக்குப் புறப்பட இருந்தது?', options: ['14 h 10', '14 h 20', '4 h 10'], answer: 0, explanation: '« quatorze heures dix » = 14.10 (மதியம் 2.10).' },
      { kind: 'nombre', fr: 'Combien de minutes de retard ?', ta: 'எத்தனை நிமிடம் தாமதம்?', options: ['Dix minutes', 'Vingt minutes', 'Sept minutes'], answer: 1, explanation: '« vingt minutes de retard » = இருபது நிமிடத் தாமதம்.' },
      { kind: 'lieu', fr: 'De quelle voie part le train ?', ta: 'ரயில் எந்த நடைமேடையிலிருந்து புறப்படுகிறது?', options: ['Voie 1', 'Voie 7', 'Voie 17'], answer: 1, explanation: '« la voie numéro sept » — ரயில் நிலையத்தில் « voie » = நடைமேடை / தண்டவாளம்.' },
      { kind: 'intention', fr: 'Pourquoi cette annonce ?', ta: 'இந்த அறிவிப்பு எதற்காக?', options: ['Pour informer d’un retard', 'Pour annoncer une grève', 'Pour vendre des billets'], answer: 0, explanation: 'ரயில் தாமதம் பற்றிப் பயணிகளுக்குத் தெரிவிக்க: « retard », « Nous vous prions de nous excuser ».' }
    ]
  }
];

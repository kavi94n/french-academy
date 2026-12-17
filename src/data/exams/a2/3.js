// Examen blanc A2 n° 3 « type DELF ». BROUILLON : à faire relire par un enseignant de FLE tamoulophone.
// Sujet ORIGINAL rédigé pour l'application, pas un sujet officiel. Format : voir ../../exam-catalog.js.
export default {
  id: 3,
  title: { fr: 'La santé et le quotidien', ta: 'உடல்நலமும் அன்றாட வாழ்க்கையும்' },
  intro: 'இந்த மூன்றாவது மாதிரித் தேர்வு உடல்நலம், மருத்துவர், மருந்தகம், அன்றாடப் பழக்கங்கள் ஆகிய தலைப்புகளைச் சுற்றி அமைந்துள்ளது. நான்கு பகுதிகள்: கேட்டல், படித்தல், எழுதுதல், பேசுதல். ஒவ்வொரு பகுதிக்கும் இருபத்தைந்து புள்ளிகள்.',
  co: {
    exercises: [
      {
        title: { fr: 'Le cabinet médical', ta: 'மருத்துவரின் அலுவலகம்' },
        situation: 'நீங்கள் மருத்துவரின் அலுவலகத்தை அழைக்கிறீர்கள்; இந்தப் பதிவுசெய்யப்பட்ட செய்தியைக் கேட்கிறீர்கள்.',
        sound: 'telephone',
        voices: { 'La secrétaire': 'f' },
        lines: [
          { who: 'La secrétaire', fr: 'Bonjour, vous êtes bien au cabinet du docteur Martin. Le cabinet est fermé cette semaine.', ta: 'வணக்கம், இது மருத்துவர் மார்த்தானின் அலுவலகம். இந்த வாரம் அலுவலகம் மூடப்பட்டுள்ளது.' },
          { who: 'La secrétaire', fr: 'Le docteur sera de retour lundi prochain. Pour prendre rendez-vous, vous pouvez aussi utiliser notre site internet.', ta: 'மருத்துவர் அடுத்த திங்கள் திரும்புவார். சந்திப்பு நேரம் பெற எங்கள் இணையதளத்தையும் பயன்படுத்தலாம்.' },
          { who: 'La secrétaire', fr: 'En cas d’urgence, appelez le 15.', ta: 'அவசரநிலையில் 15 ஐ அழையுங்கள்.' }
        ],
        questions: [
          { fr: 'Pourquoi le cabinet ne répond-il pas ?', ta: 'அலுவலகம் ஏன் பதில் சொல்லவில்லை?', options: ['Il est fermé cette semaine', 'La ligne est occupée', 'Il est trop tard'], answer: 0, explanation: '"Le cabinet est fermé cette semaine" = இந்த வாரம் மூடப்பட்டுள்ளது.' },
          { fr: 'Comment peut-on prendre rendez-vous ?', ta: 'சந்திப்பு நேரத்தை எப்படிப் பெறலாம்?', options: ['Par courrier', 'Sur le site internet', 'À la pharmacie'], answer: 1, explanation: '"utiliser notre site internet" = இணையதளம் மூலம்.' },
          { fr: 'Quel numéro faut-il appeler en cas d’urgence ?', ta: 'அவசரநிலையில் எந்த எண்ணை அழைக்க வேண்டும்?', options: ['Le 17', 'Le 18', 'Le 15'], answer: 2, explanation: '"appelez le 15" = 15 ஐ அழையுங்கள்.' }
        ]
      },
      {
        title: { fr: 'À la pharmacie', ta: 'மருந்தகத்தில்' },
        situation: 'மருந்தகத்தில் மருந்தாளர் ஒரு வாடிக்கையாளருக்கு விளக்குகிறார்.',
        sound: 'magasin',
        voices: { 'La pharmacienne': 'f2', 'Le client': 'm' },
        lines: [
          { who: 'Le client', fr: 'Bonjour, j’ai mal à la gorge depuis deux jours.', ta: 'வணக்கம், இரண்டு நாட்களாக எனக்குத் தொண்டை வலி.' },
          { who: 'La pharmacienne', fr: 'Vous avez de la fièvre ?', ta: 'உங்களுக்குக் காய்ச்சல் இருக்கிறதா?' },
          { who: 'Le client', fr: 'Non, pas de fièvre.', ta: 'இல்லை, காய்ச்சல் இல்லை.' },
          { who: 'La pharmacienne', fr: 'Alors prenez ces pastilles, une toutes les trois heures, et buvez beaucoup d’eau chaude. Si ça ne va pas mieux dans trois jours, allez voir votre médecin.', ta: 'அப்படியானால் இந்த மாத்திரைகளை மூன்று மணி நேரத்துக்கு ஒன்று எடுங்கள், நிறைய வெந்நீர் குடியுங்கள். மூன்று நாட்களில் சரியாகாவிட்டால் உங்கள் மருத்துவரைப் பாருங்கள்.' }
        ],
        questions: [
          { fr: 'Quel est le problème du client ?', ta: 'வாடிக்கையாளரின் பிரச்சினை என்ன?', options: ['Il a mal au dos', 'Il a mal à la gorge', 'Il a de la fièvre'], answer: 1, explanation: '"j’ai mal à la gorge" = தொண்டை வலி. காய்ச்சல் இல்லை என்று சொல்கிறார்.' },
          { fr: 'Combien de pastilles peut-il prendre ?', ta: 'எத்தனை மாத்திரைகள் எடுக்கலாம்?', options: ['Une toutes les trois heures', 'Trois par jour', 'Une le soir'], answer: 0, explanation: '"une toutes les trois heures" = மூன்று மணி நேரத்துக்கு ஒன்று.' },
          { fr: 'Que doit-il faire si ça ne va pas mieux ?', ta: 'சரியாகாவிட்டால் அவர் என்ன செய்ய வேண்டும்?', options: ['Revenir à la pharmacie', 'Aller voir son médecin', 'Aller à l’hôpital'], answer: 1, explanation: '"allez voir votre médecin" = மருத்துவரைப் பாருங்கள்.' }
        ]
      },
      {
        title: { fr: 'Le sport du week-end', ta: 'வார இறுதி விளையாட்டு' },
        situation: 'இரண்டு அண்டை வீட்டார், மனோனும் லூகாவும், படிக்கட்டில் பேசிக்கொள்கிறார்கள்.',
        sound: 'rue',
        voices: { Manon: 'f', Lucas: 'm' },
        lines: [
          { who: 'Manon', fr: 'Salut Lucas ! Tu as l’air fatigué.', ta: 'வணக்கம் லூகா! நீ களைப்பாகத் தெரிகிறாய்.' },
          { who: 'Lucas', fr: 'Oui, hier j’ai couru dix kilomètres avec mon club. C’était ma première course !', ta: 'ஆம், நேற்று என் சங்கத்துடன் பத்து கிலோமீட்டர் ஓடினேன். அது என் முதல் ஓட்டப் போட்டி!' },
          { who: 'Manon', fr: 'Bravo ! Tu cours souvent ?', ta: 'வாழ்த்துகள்! நீ அடிக்கடி ஓடுவாயா?' },
          { who: 'Lucas', fr: 'Deux fois par semaine, le mercredi soir et le samedi matin. Tu veux venir avec nous ?', ta: 'வாரத்துக்கு இரண்டு முறை, புதன் மாலையும் சனி காலையும். எங்களுடன் வர விரும்புகிறாயா?' },
          { who: 'Manon', fr: 'Je préfère la natation, mais pourquoi pas essayer samedi !', ta: 'எனக்கு நீச்சல்தான் பிடிக்கும், ஆனால் சனிக்கிழமை முயற்சி செய்யலாம்!' }
        ],
        questions: [
          { fr: 'Pourquoi Lucas est-il fatigué ?', ta: 'லூகா ஏன் களைப்பாக இருக்கிறான்?', options: ['Il a mal dormi', 'Il a couru dix kilomètres', 'Il a beaucoup travaillé'], answer: 1, explanation: '"j’ai couru dix kilomètres" = பத்து கிலோமீட்டர் ஓடினான்.' },
          { fr: 'Quand Lucas court-il ?', ta: 'லூகா எப்போது ஓடுகிறான்?', options: ['Tous les jours', 'Le mercredi soir et le samedi matin', 'Le dimanche seulement'], answer: 1, explanation: '"le mercredi soir et le samedi matin" = புதன் மாலை, சனி காலை.' },
          { fr: 'Quel sport Manon préfère-t-elle ?', ta: 'மனோனுக்கு எந்த விளையாட்டு பிடிக்கும்?', options: ['La course', 'Le vélo', 'La natation'], answer: 2, explanation: '"Je préfère la natation" = நீச்சல்.' },
          { fr: 'Que décide Manon ?', ta: 'மனோன் என்ன முடிவு செய்கிறாள்?', options: ['D’essayer samedi', 'De ne jamais courir', 'D’aller à la piscine avec Lucas'], answer: 0, explanation: '"pourquoi pas essayer samedi" = சனிக்கிழமை முயற்சி செய்வாள்.' }
        ]
      },
      {
        title: { fr: 'À la radio : conseils pour l’hiver', ta: 'வானொலியில்: குளிர்காலத்துக்கான ஆலோசனைகள்' },
        situation: 'வானொலியில் ஒரு மருத்துவர் குளிர்காலத்தில் உடல்நலம் பற்றிப் பேசுகிறார்.',
        sound: 'radio',
        voices: { 'Le médecin': 'm2' },
        lines: [
          { who: 'Le médecin', fr: 'En hiver, beaucoup de personnes attrapent un rhume. Pour l’éviter, lavez-vous souvent les mains avec du savon.', ta: 'குளிர்காலத்தில் பலருக்குச் சளி பிடிக்கிறது. அதைத் தவிர்க்க, சோப்பால் அடிக்கடி கைகளைக் கழுவுங்கள்.' },
          { who: 'Le médecin', fr: 'Ouvrez les fenêtres dix minutes chaque matin pour changer l’air de la maison.', ta: 'வீட்டின் காற்றை மாற்ற ஒவ்வொரு காலையும் பத்து நிமிடம் சன்னல்களைத் திறங்கள்.' },
          { who: 'Le médecin', fr: 'Et surtout, dormez bien : au moins sept heures par nuit.', ta: 'முக்கியமாக, நன்றாகத் தூங்குங்கள்: ஒரு இரவுக்குக் குறைந்தது ஏழு மணி நேரம்.' }
        ],
        questions: [
          { fr: 'De quel problème parle le médecin ?', ta: 'மருத்துவர் எந்தப் பிரச்சினை பற்றிப் பேசுகிறார்?', options: ['Le rhume', 'Le mal de dents', 'Les allergies'], answer: 0, explanation: '"attrapent un rhume" = சளி பிடிக்கிறது.' },
          { fr: 'Combien de temps faut-il ouvrir les fenêtres ?', ta: 'சன்னல்களை எவ்வளவு நேரம் திறக்க வேண்டும்?', options: ['Une heure', 'Dix minutes', 'Toute la journée'], answer: 1, explanation: '"dix minutes chaque matin" = ஒவ்வொரு காலையும் பத்து நிமிடம்.' },
          { fr: 'Combien d’heures faut-il dormir au minimum ?', ta: 'குறைந்தது எத்தனை மணி நேரம் தூங்க வேண்டும்?', options: ['Cinq heures', 'Six heures', 'Sept heures'], answer: 2, explanation: '"au moins sept heures par nuit" = குறைந்தது ஏழு மணி நேரம்.' }
        ]
      }
    ]
  },
  ce: {
    exercises: [
      {
        title: { fr: 'Une ordonnance', ta: 'ஒரு மருந்துச் சீட்டு' },
        situation: 'மருத்துவர் உங்களுக்கு இந்த மருந்துச் சீட்டைக் கொடுத்தார். கவனமாகப் படியுங்கள்.',
        document: {
          kind: 'Ordonnance',
          title: 'Docteur Claire Dubois — médecin généraliste',
          paragraphs: [
            'Patient : M. Arun Raj, 34 ans.',
            'Sirop contre la toux : une cuillère le matin et une le soir, pendant cinq jours.',
            'Comprimés contre la douleur : un comprimé si nécessaire, maximum trois par jour. Ne pas prendre l’estomac vide.',
            'Repos à la maison pendant deux jours. Revenir me voir si la fièvre dépasse 39 degrés.'
          ]
        },
        questions: [
          { fr: 'Combien de fois par jour faut-il prendre le sirop ?', ta: 'ஒரு நாளில் எத்தனை முறை மருந்துப் பாகு எடுக்க வேண்டும்?', options: ['Une fois', 'Deux fois', 'Trois fois'], answer: 1, explanation: '"une cuillère le matin et une le soir" = காலையும் மாலையும், இரண்டு முறை.' },
          { fr: 'Combien de comprimés peut-on prendre au maximum par jour ?', ta: 'ஒரு நாளில் அதிகபட்சம் எத்தனை மாத்திரைகள் எடுக்கலாம்?', options: ['Deux', 'Trois', 'Cinq'], answer: 1, explanation: '"maximum trois par jour" = அதிகபட்சம் மூன்று.' },
          { fr: 'Comment faut-il prendre les comprimés ?', ta: 'மாத்திரைகளை எப்படி எடுக்க வேண்டும்?', options: ['Avant de manger', 'Pas l’estomac vide', 'Seulement la nuit'], answer: 1, explanation: '"Ne pas prendre l’estomac vide" = வெறும் வயிற்றில் எடுக்கக் கூடாது.' },
          { fr: 'Quand faut-il revenir chez le médecin ?', ta: 'எப்போது மருத்துவரிடம் திரும்ப வர வேண்டும்?', options: ['Dans cinq jours', 'Si la fièvre dépasse 39 degrés', 'Demain matin'], answer: 1, explanation: '"si la fièvre dépasse 39 degrés" = காய்ச்சல் 39 பாகையைத் தாண்டினால்.' }
        ]
      },
      {
        title: { fr: 'Le règlement de la piscine', ta: 'நீச்சல் குளத்தின் விதிமுறைகள்' },
        situation: 'நகர நீச்சல் குளத்தின் நுழைவாயிலில் இந்த விதிமுறைகளைப் படிக்கிறீர்கள்.',
        document: {
          kind: 'Règlement',
          title: 'Piscine municipale — à lire avant d’entrer',
          paragraphs: [
            'Le bonnet de bain est obligatoire pour tous. Les shorts de plage sont interdits.',
            'Prenez une douche avant d’entrer dans l’eau.',
            'Les enfants de moins de dix ans doivent être accompagnés d’un adulte.',
            'Horaires : du lundi au vendredi de 12 h à 20 h, le samedi et le dimanche de 9 h à 18 h.'
          ]
        },
        questions: [
          { fr: 'Qu’est-ce qui est obligatoire ?', ta: 'எது கட்டாயம்?', options: ['Le bonnet de bain', 'Le short de plage', 'Les lunettes de soleil'], answer: 0, explanation: '"Le bonnet de bain est obligatoire" = நீச்சல் தொப்பி கட்டாயம்.' },
          { fr: 'Que faut-il faire avant d’entrer dans l’eau ?', ta: 'தண்ணீரில் இறங்கும் முன் என்ன செய்ய வேண்டும்?', options: ['Manger', 'Prendre une douche', 'Payer au bord'], answer: 1, explanation: '"Prenez une douche" = குளியல் எடுங்கள்.' },
          { fr: 'Un enfant de huit ans peut-il venir seul ?', ta: 'எட்டு வயதுக் குழந்தை தனியாக வரலாமா?', options: ['Oui', 'Non, il doit venir avec un adulte', 'Seulement le samedi'], answer: 1, explanation: 'பத்து வயதுக்குக் குறைவான குழந்தைகளுடன் ஒரு பெரியவர் வர வேண்டும்.' }
        ]
      },
      {
        title: { fr: 'Un message d’une amie', ta: 'ஒரு தோழியின் செய்தி' },
        situation: 'உங்கள் தோழி யமுனா உங்களுக்கு இந்தச் செய்தியை எழுதியுள்ளார்.',
        document: {
          kind: 'Message',
          title: 'De : Yamuna',
          paragraphs: [
            'Coucou ! Je suis désolée, je ne peux pas venir au cinéma ce soir. Mon fils est malade : il a de la fièvre et il tousse beaucoup.',
            'Je reste à la maison avec lui demain aussi. On peut aller voir le film la semaine prochaine, jeudi par exemple ?',
            'Est-ce que tu peux me rendre un service ? Si tu passes devant la pharmacie, achète-moi du sirop pour enfant, s’il te plaît. Je te rembourse. Merci !'
          ]
        },
        questions: [
          { fr: 'Pourquoi Yamuna ne vient-elle pas au cinéma ?', ta: 'யமுனா ஏன் திரையரங்குக்கு வரவில்லை?', options: ['Elle travaille', 'Son fils est malade', 'Elle n’aime pas le film'], answer: 1, explanation: '"Mon fils est malade" = மகனுக்கு உடல்நலம் சரியில்லை.' },
          { fr: 'Quand propose-t-elle d’aller au cinéma ?', ta: 'எப்போது திரையரங்குக்குப் போக முன்மொழிகிறார்?', options: ['Demain', 'Jeudi de la semaine prochaine', 'Ce week-end'], answer: 1, explanation: '"la semaine prochaine, jeudi par exemple" = அடுத்த வார வியாழன்.' },
          { fr: 'Quel service demande-t-elle ?', ta: 'அவர் என்ன உதவி கேட்கிறார்?', options: ['Garder son fils', 'Acheter du sirop pour enfant', 'Appeler le médecin'], answer: 1, explanation: '"achète-moi du sirop pour enfant" = குழந்தைக்கான மருந்துப் பாகு வாங்கச் சொல்கிறார்.' }
        ]
      }
    ]
  },
  pe: {
    tasks: [
      {
        title: { fr: 'Excuser une absence', ta: 'வராததற்கு மன்னிப்புக் கேட்டல்' },
        task: {
          ta: 'நீங்கள் உடல்நலம் சரியில்லாததால் இந்த வாரம் பிரெஞ்சு வகுப்புக்குப் போக முடியாது. உங்கள் ஆசிரியருக்கு ஒரு மின்னஞ்சல் எழுதுங்கள்: என்ன நடந்தது, எத்தனை நாட்கள் வர மாட்டீர்கள், பாடங்களை எப்படிப் பிடிப்பீர்கள் என்று சொல்லுங்கள். குறைந்தது 60 சொற்கள்.',
          fr: 'Vous êtes malade et vous ne pouvez pas aller au cours de français. Écrivez à votre professeur. 60 mots minimum.'
        },
        minWords: 60,
        model: {
          paragraphs: [
            'Bonjour Madame Lefèvre,',
            'Je suis désolé, mais je ne peux pas venir au cours cette semaine. Depuis dimanche, j’ai de la fièvre et j’ai très mal à la tête. Hier, je suis allé chez le médecin et il m’a dit de rester à la maison pendant trois jours. Est-ce que vous pouvez m’envoyer les exercices de la semaine ? Je vais les faire chez moi et je vous les rendrai lundi.',
            'Merci beaucoup et à lundi, Kumaran'
          ],
          ta: 'மாதிரியில்: மன்னிப்பு (Je suis désolé), காரணம் (j’ai de la fièvre), இறந்தகாலம் (je suis allé, il m’a dit), மரியாதையான கோரிக்கை (Est-ce que vous pouvez…), எதிர்காலம் (je vais les faire, je vous les rendrai).'
        }
      },
      {
        title: { fr: 'Donner des conseils', ta: 'ஆலோசனைகள் கொடுத்தல்' },
        task: {
          ta: 'உங்கள் நண்பர் எப்போதும் களைப்பாக இருப்பதாகவும் நன்றாகத் தூங்குவதில்லை என்றும் எழுதியுள்ளார். அவருக்குப் பதில் எழுதுங்கள்: அனுதாபம் காட்டுங்கள், மூன்று ஆலோசனைகள் கொடுங்கள், ஒன்றாக ஏதாவது செய்ய முன்மொழியுங்கள். குறைந்தது 60 சொற்கள்.',
          fr: 'Votre ami est toujours fatigué. Répondez-lui et donnez-lui des conseils. 60 mots minimum.'
        },
        minWords: 60,
        model: {
          paragraphs: [
            'Salut Vinoth,',
            'Je suis triste de lire que tu es toujours fatigué. J’ai quelques conseils pour toi. D’abord, ne regarde pas ton téléphone dans ton lit, c’est mauvais pour le sommeil. Ensuite, essaie de te coucher tous les soirs à la même heure. Enfin, tu devrais faire un peu de sport : la marche, c’est parfait ! Si tu veux, on peut marcher ensemble au parc samedi matin.',
            'Courage ! Anitha'
          ],
          ta: 'மாதிரியில்: அனுதாபம் (Je suis triste de…), ஆலோசனைகள் கட்டளை வடிவில் (ne regarde pas, essaie) மற்றும் "tu devrais" உடன், வரிசைச் சொற்கள் (D’abord, Ensuite, Enfin), முன்மொழிவு (on peut marcher ensemble).'
        }
      }
    ],
    grid: [
      { ta: 'இரண்டு உரைகளிலும் பணி கேட்ட எல்லாவற்றையும் செய்தேன், ஒவ்வொன்றும் குறைந்தது 60 சொற்கள்.', points: 6 },
      { ta: 'முதல் உரையில் காரணத்தைச் சொல்லி மரியாதையாக மன்னிப்புக் கேட்டேன்.', points: 4 },
      { ta: 'இரண்டாவது உரையில் தெளிவான ஆலோசனைகளைக் கொடுத்து ஒரு முன்மொழிவைச் செய்தேன்.', points: 3 },
      { ta: 'உடல்நலம், அன்றாட வாழ்க்கை தொடர்பான பொருத்தமான சொற்களைப் பயன்படுத்தினேன்.', points: 4 },
      { ta: 'நிகழ்காலம், இறந்தகாலம், கட்டளை வடிவம் ஆகியவற்றைச் சரியாக அமைத்தேன்.', points: 5 },
      { ta: 'வரிசைச் சொற்களாலும் இணைப்புச் சொற்களாலும் உரையை ஒழுங்குபடுத்தினேன்.', points: 3 }
    ]
  },
  po: {
    parts: [
      {
        title: { fr: 'Entretien dirigé', ta: 'வழிநடத்தப்பட்ட நேர்காணல்' },
        task: {
          ta: 'தேர்வாளர் உங்கள் அன்றாட வாழ்க்கை பற்றிக் கேள்விகள் கேட்கிறார்: காலையில் என்ன செய்வீர்கள், எப்படி உணவு உண்பீர்கள், விளையாட்டு செய்வீர்களா. சுமார் இரண்டு நிமிடம், தயாரிப்பு இல்லாமல் பேசுங்கள்.',
          fr: 'Parlez de votre journée, de vos repas et de vos activités sportives.'
        },
        model: [
          { fr: 'Je me lève à six heures et je prends un café avec du pain.', ta: 'காலை ஆறு மணிக்கு எழுந்து, ரொட்டியுடன் ஒரு காபி குடிக்கிறேன்.' },
          { fr: 'À midi, je mange à la cantine de mon entreprise.', ta: 'மதியம், என் நிறுவனத்தின் உணவகத்தில் சாப்பிடுகிறேன்.' },
          { fr: 'Le soir, je cuisine du riz et des légumes pour ma famille.', ta: 'மாலையில், என் குடும்பத்துக்குச் சோறும் காய்கறிகளும் சமைக்கிறேன்.' },
          { fr: 'Je ne fais pas beaucoup de sport, mais je marche trente minutes chaque jour.', ta: 'நான் அதிகம் விளையாட்டு செய்வதில்லை, ஆனால் தினமும் முப்பது நிமிடம் நடக்கிறேன்.' }
        ]
      },
      {
        title: { fr: 'Monologue suivi', ta: 'தொடர்ச்சியான தனிப் பேச்சு' },
        task: {
          ta: 'இரண்டு நிமிடம் தொடர்ந்து பேசுங்கள், பத்து நிமிடம் தயார் செய்யலாம். தலைப்பு: நல்ல உடல்நலத்துக்கு நீங்கள் என்ன செய்கிறீர்கள்? உங்கள் பழக்கங்களையும், இலங்கை அல்லது இந்தியாவில் இருந்தபோது இருந்த பழக்கங்களையும் ஒப்பிடுங்கள்.',
          fr: 'Que faites-vous pour être en bonne santé ? Comparez avec vos habitudes d’avant.'
        },
        model: [
          { fr: 'Pour être en bonne santé, je mange beaucoup de fruits et de légumes.', ta: 'நல்ல உடல்நலத்துக்காக நிறையப் பழங்களும் காய்கறிகளும் சாப்பிடுகிறேன்.' },
          { fr: 'À Jaffna, je marchais beaucoup parce que je n’avais pas de voiture.', ta: 'யாழ்ப்பாணத்தில், கார் இல்லாததால் நிறைய நடந்தேன்.' },
          { fr: 'Maintenant, je prends souvent le métro, alors je marche moins.', ta: 'இப்போது அடிக்கடி மெட்ரோவில் போகிறேன், அதனால் குறைவாக நடக்கிறேன்.' },
          { fr: 'Alors le week-end, je vais à la piscine avec mes enfants.', ta: 'அதனால் வார இறுதியில் என் பிள்ளைகளுடன் நீச்சல் குளத்துக்குப் போகிறேன்.' }
        ]
      },
      {
        title: { fr: 'Exercice en interaction', ta: 'உரையாடல் பயிற்சி' },
        task: {
          ta: 'நீங்கள் மருத்துவர் சந்திப்பு நேரத்துக்காக அலுவலகத்தை அழைக்கிறீர்கள்; தேர்வாளர் செயலாளர். உங்கள் பிரச்சினையைச் சொல்லி, உங்களுக்கு ஏற்ற நாளையும் நேரத்தையும் தேர்ந்தெடுங்கள்.',
          fr: 'Vous téléphonez au cabinet médical pour prendre rendez-vous. Expliquez votre problème et choisissez un créneau.'
        },
        cues: ['Mardi 9 h 30 · Mercredi 17 h · Vendredi 11 h', 'Apporter la carte Vitale', 'Consultation : 30 €'],
        dialogue: [
          { who: 'examiner', fr: 'Cabinet du docteur Petit, bonjour.', ta: 'மருத்துவர் பெத்தியின் அலுவலகம், வணக்கம்.' },
          { who: 'learner', ta: 'வணக்கம் சொல்லி, சந்திப்பு நேரம் வேண்டும் என்று சொல்லுங்கள்.', example: { fr: 'Bonjour, je voudrais prendre rendez-vous avec le docteur, s’il vous plaît.', ta: 'வணக்கம், மருத்துவருடன் ஒரு சந்திப்பு நேரம் வேண்டும்.' } },
          { who: 'examiner', fr: 'Oui. C’est pour quel problème ?', ta: 'சரி. என்ன பிரச்சினைக்கு?' },
          { who: 'learner', ta: 'உங்கள் பிரச்சினையை விளக்குங்கள்.', example: { fr: 'J’ai mal au dos depuis une semaine.', ta: 'ஒரு வாரமாக எனக்கு முதுகு வலி.' } },
          { who: 'examiner', fr: 'D’accord. Je peux vous proposer mardi à neuf heures trente, mercredi à dix-sept heures ou vendredi à onze heures.', ta: 'சரி. செவ்வாய் காலை ஒன்பதரை, புதன் மாலை ஐந்து, அல்லது வெள்ளி காலை பதினொரு மணி தரலாம்.' },
          { who: 'learner', ta: 'ஒரு நேரத்தைத் தேர்ந்தெடுத்து, காரணம் சொல்லுங்கள்.', example: { fr: 'Mercredi à dix-sept heures, c’est parfait, parce que je travaille le matin.', ta: 'புதன் மாலை ஐந்து மணி சரியாக இருக்கும், ஏனெனில் காலையில் வேலை செய்கிறேன்.' } },
          { who: 'examiner', fr: 'Très bien. Vous êtes monsieur… ?', ta: 'சரி. உங்கள் பெயர்…?' },
          { who: 'learner', ta: 'உங்கள் பெயரைச் சொல்லி, கொண்டு வர வேண்டியது என்ன என்று கேளுங்கள்.', example: { fr: 'Je m’appelle Raj Kumar. Qu’est-ce que je dois apporter ?', ta: 'என் பெயர் ராஜ் குமார். நான் என்ன கொண்டு வர வேண்டும்?' } },
          { who: 'examiner', fr: 'Votre carte Vitale. La consultation coûte trente euros.', ta: 'உங்கள் சுகாதார அட்டை. ஆலோசனைக் கட்டணம் முப்பது யூரோ.' },
          { who: 'learner', ta: 'நன்றி சொல்லி விடைபெறுங்கள்.', example: { fr: 'Merci beaucoup, au revoir !', ta: 'மிக்க நன்றி, போய் வருகிறேன்!' } }
        ],
        model: [
          { fr: 'Bonjour, je voudrais un rendez-vous, s’il vous plaît.', ta: 'வணக்கம், ஒரு சந்திப்பு நேரம் வேண்டும்.' },
          { fr: 'J’ai mal au dos depuis une semaine.', ta: 'ஒரு வாரமாக முதுகு வலி.' },
          { fr: 'Mercredi à dix-sept heures, ça me va très bien.', ta: 'புதன் மாலை ஐந்து மணி எனக்குச் சரியாக இருக்கும்.' },
          { fr: 'Qu’est-ce que je dois apporter ? Merci, au revoir.', ta: 'நான் என்ன கொண்டு வர வேண்டும்? நன்றி, போய் வருகிறேன்.' }
        ]
      }
    ],
    grid: [
      { ta: 'நேர்காணலில் என் அன்றாட வாழ்க்கையைத் தெளிவாக விவரித்தேன்.', points: 4 },
      { ta: 'தனிப் பேச்சில் இப்போதைய பழக்கங்களையும் முந்தைய பழக்கங்களையும் ஒப்பிட்டேன்.', points: 6 },
      { ta: 'உரையாடல் பயிற்சியில் என் பிரச்சினையை விளக்கி, ஒரு நேரத்தைத் தேர்ந்தெடுத்தேன்.', points: 6 },
      { ta: 'தொலைபேசியில் மரியாதையான தொடர்களைப் பயன்படுத்தினேன்.', points: 3 },
      { ta: 'உடலின் பகுதிகள், உடல்நலம் தொடர்பான சொற்களைப் பயன்படுத்தினேன்.', points: 3 },
      { ta: 'இலக்கணமும் உச்சரிப்பும் கேட்பவர் புரிந்துகொள்ளும் அளவுக்குத் தெளிவாக இருந்தன.', points: 3 }
    ]
  }
};

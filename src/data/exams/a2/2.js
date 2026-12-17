// Examen blanc A2 n° 2 « type DELF ». BROUILLON : à faire relire par un enseignant de FLE tamoulophone.
// Sujet ORIGINAL rédigé pour l'application, pas un sujet officiel. Format : voir ../../exam-catalog.js.
export default {
  id: 2,
  title: { fr: 'Le travail et les démarches', ta: 'வேலையும் நடைமுறைகளும்' },
  intro: 'இந்த இரண்டாவது மாதிரித் தேர்வு DELF A2 இன் நான்கு பகுதிகளையும் பின்பற்றுகிறது: வேலை, கடை, அலுவலகம் தொடர்பான செய்திகளைக் கேட்டல், அறிவிப்புகளையும் கடிதங்களையும் படித்தல், இரண்டு சிறு செய்திகளை எழுதுதல், உங்கள் வேலையையும் பழக்கங்களையும் பற்றிப் பேசுதல்.',
  co: {
    exercises: [
      {
        title: { fr: 'Un message de la banque', ta: 'வங்கியிலிருந்து ஒரு செய்தி' },
        situation: 'உங்கள் தொலைபேசியில் வங்கி ஆலோசகரின் இந்தச் செய்தியைக் கேட்கிறீர்கள்.',
        sound: 'telephone',
        voices: { 'Le conseiller': 'm' },
        lines: [
          { who: 'Le conseiller', fr: 'Bonjour, ici Thomas Leroy, votre conseiller à la banque du Centre. Votre nouvelle carte bancaire est arrivée.', ta: 'வணக்கம், மத்திய வங்கியில் உங்கள் ஆலோசகர் தோமா லெருவா பேசுகிறேன். உங்கள் புதிய வங்கி அட்டை வந்துவிட்டது.' },
          { who: 'Le conseiller', fr: 'Vous pouvez venir la chercher à l’agence du lundi au vendredi, de neuf heures à dix-sept heures.', ta: 'திங்கள் முதல் வெள்ளி வரை காலை ஒன்பது முதல் மாலை ஐந்து மணி வரை கிளைக்கு வந்து அதைப் பெற்றுக்கொள்ளலாம்.' },
          { who: 'Le conseiller', fr: 'N’oubliez pas d’apporter votre pièce d’identité. Bonne journée !', ta: 'உங்கள் அடையாள அட்டையைக் கொண்டு வர மறக்காதீர்கள். இனிய நாள்!' }
        ],
        questions: [
          { fr: 'Pourquoi le conseiller appelle-t-il ?', ta: 'ஆலோசகர் ஏன் அழைக்கிறார்?', options: ['Pour proposer un prêt', 'Parce que la nouvelle carte est arrivée', 'Pour fermer le compte'], answer: 1, explanation: '"Votre nouvelle carte bancaire est arrivée" = புதிய அட்டை வந்துவிட்டது.' },
          { fr: 'Quand peut-on aller à l’agence ?', ta: 'எப்போது கிளைக்குப் போகலாம்?', options: ['Du lundi au vendredi', 'Le samedi seulement', 'Tous les jours'], answer: 0, explanation: '"du lundi au vendredi" = திங்கள் முதல் வெள்ளி வரை.' },
          { fr: 'Qu’est-ce qu’il faut apporter ?', ta: 'என்ன கொண்டு வர வேண்டும்?', options: ['Une facture', 'Une photo', 'Une pièce d’identité'], answer: 2, explanation: '"apporter votre pièce d’identité" = அடையாள அட்டை.' }
        ]
      },
      {
        title: { fr: 'Une annonce à la poste', ta: 'அஞ்சல் அலுவலகத்தில் ஓர் அறிவிப்பு' },
        situation: 'நீங்கள் அஞ்சல் அலுவலகத்தில் வரிசையில் நிற்கும்போது இந்த அறிவிப்பைக் கேட்கிறீர்கள்.',
        sound: 'magasin',
        voices: { '': 'f2' },
        lines: [
          { who: '', fr: 'Mesdames et messieurs, pour envoyer un colis, merci de vous diriger vers le guichet numéro trois.', ta: 'அன்பர்களே, பொதி அனுப்ப மூன்றாம் எண் சாளரத்துக்குச் செல்லுங்கள்.' },
          { who: '', fr: 'Pour acheter des timbres, vous pouvez aussi utiliser la machine à côté de l’entrée.', ta: 'அஞ்சல் தலைகள் வாங்க, நுழைவாயிலுக்கு அருகிலுள்ள இயந்திரத்தையும் பயன்படுத்தலாம்.' },
          { who: '', fr: 'Attention : aujourd’hui, le bureau de poste ferme à midi.', ta: 'கவனம்: இன்று அஞ்சல் அலுவலகம் மதியம் பன்னிரண்டு மணிக்கு மூடப்படும்.' }
        ],
        questions: [
          { fr: 'Où faut-il aller pour envoyer un colis ?', ta: 'பொதி அனுப்ப எங்கே போக வேண்டும்?', options: ['Au guichet 1', 'Au guichet 3', 'À la machine'], answer: 1, explanation: '"guichet numéro trois" = மூன்றாம் எண் சாளரம்.' },
          { fr: 'Où peut-on acheter des timbres ?', ta: 'அஞ்சல் தலைகளை எங்கே வாங்கலாம்?', options: ['À la machine près de l’entrée', 'Au café', 'Seulement au guichet 3'], answer: 0, explanation: '"la machine à côté de l’entrée" = நுழைவாயிலுக்கு அருகிலுள்ள இயந்திரம்.' },
          { fr: 'À quelle heure ferme la poste aujourd’hui ?', ta: 'இன்று அஞ்சல் அலுவலகம் எத்தனை மணிக்கு மூடப்படும்?', options: ['À 12 h', 'À 17 h', 'À 19 h'], answer: 0, explanation: '"ferme à midi" = மதியம் 12 மணி.' }
        ]
      },
      {
        title: { fr: 'Le premier jour de travail', ta: 'வேலையின் முதல் நாள்' },
        situation: 'இரண்டு நண்பர்கள், லேயாவும் கரீமும், பேருந்தில் பேசிக்கொள்கிறார்கள்.',
        sound: 'rue',
        voices: { Léa: 'f', Karim: 'm' },
        lines: [
          { who: 'Léa', fr: 'Alors Karim, comment s’est passé ton premier jour au restaurant ?', ta: 'கரீம், உணவகத்தில் உன் முதல் நாள் எப்படி இருந்தது?' },
          { who: 'Karim', fr: 'Très bien ! Le chef est sympa et mes collègues m’ont beaucoup aidé.', ta: 'மிக நன்றாக! தலைமைச் சமையல்காரர் அன்பானவர், சக ஊழியர்கள் எனக்கு நிறைய உதவினார்கள்.' },
          { who: 'Léa', fr: 'Tu as travaillé en cuisine ?', ta: 'நீ சமையலறையில் வேலை செய்தாயா?' },
          { who: 'Karim', fr: 'Non, j’ai servi les clients en salle. Mais j’ai cassé deux verres !', ta: 'இல்லை, உணவுக் கூடத்தில் வாடிக்கையாளர்களுக்குப் பரிமாறினேன். ஆனால் இரண்டு கண்ணாடிக் குவளைகளை உடைத்துவிட்டேன்!' },
          { who: 'Léa', fr: 'Ce n’est pas grave. Et tu finis à quelle heure ?', ta: 'பரவாயில்லை. நீ எத்தனை மணிக்கு வேலை முடிக்கிறாய்?' },
          { who: 'Karim', fr: 'À vingt-trois heures, alors je rentre en taxi.', ta: 'இரவு பதினொரு மணிக்கு, அதனால் வாடகைக் காரில் வீடு திரும்புகிறேன்.' }
        ],
        questions: [
          { fr: 'Où Karim travaille-t-il ?', ta: 'கரீம் எங்கே வேலை செய்கிறான்?', options: ['Dans un hôtel', 'Dans un restaurant', 'Dans un magasin'], answer: 1, explanation: '"ton premier jour au restaurant" = உணவகம்.' },
          { fr: 'Qu’a fait Karim aujourd’hui ?', ta: 'இன்று கரீம் என்ன செய்தான்?', options: ['Il a cuisiné', 'Il a servi les clients', 'Il a fait la vaisselle'], answer: 1, explanation: '"j’ai servi les clients en salle" = வாடிக்கையாளர்களுக்குப் பரிமாறினான்.' },
          { fr: 'Quel petit problème a-t-il eu ?', ta: 'அவனுக்கு என்ன சிறு பிரச்சினை ஏற்பட்டது?', options: ['Il est arrivé en retard', 'Il a cassé deux verres', 'Il a perdu ses clés'], answer: 1, explanation: '"j’ai cassé deux verres" = இரண்டு குவளைகளை உடைத்தான்.' },
          { fr: 'Comment rentre-t-il le soir ?', ta: 'மாலையில் அவன் எப்படி வீடு திரும்புகிறான்?', options: ['En bus', 'À pied', 'En taxi'], answer: 2, explanation: '"je rentre en taxi" = வாடகைக் காரில்.' }
        ]
      },
      {
        title: { fr: 'À la radio : un forum de l’emploi', ta: 'வானொலியில்: வேலைவாய்ப்புக் கண்காட்சி' },
        situation: 'உள்ளூர் வானொலியில் இந்தச் செய்தியைக் கேட்கிறீர்கள்.',
        sound: 'radio',
        voices: { 'La présentatrice': 'f' },
        lines: [
          { who: 'La présentatrice', fr: 'Vous cherchez un travail ? Le forum de l’emploi a lieu jeudi prochain, à la salle des fêtes, de dix heures à seize heures.', ta: 'வேலை தேடுகிறீர்களா? வேலைவாய்ப்புக் கண்காட்சி அடுத்த வியாழன், விழா மண்டபத்தில், காலை பத்து முதல் மாலை நான்கு மணி வரை நடக்கிறது.' },
          { who: 'La présentatrice', fr: 'Plus de quarante entreprises seront présentes : des supermarchés, des hôpitaux et des entreprises de transport.', ta: 'நாற்பதுக்கும் மேற்பட்ட நிறுவனங்கள் வரும்: பல்பொருள் அங்காடிகள், மருத்துவமனைகள், போக்குவரத்து நிறுவனங்கள்.' },
          { who: 'La présentatrice', fr: 'L’entrée est libre. Pensez à apporter plusieurs copies de votre CV !', ta: 'நுழைவு இலவசம். உங்கள் சுயவிவரக் குறிப்பின் பல நகல்களைக் கொண்டு வர நினைவில் கொள்ளுங்கள்!' }
        ],
        questions: [
          { fr: 'Quand a lieu le forum ?', ta: 'கண்காட்சி எப்போது நடக்கிறது?', options: ['Jeudi prochain', 'Ce soir', 'Samedi matin'], answer: 0, explanation: '"jeudi prochain" = அடுத்த வியாழன்.' },
          { fr: 'Quelles entreprises seront présentes ?', ta: 'எந்த நிறுவனங்கள் வரும்?', options: ['Des banques et des écoles', 'Des supermarchés, des hôpitaux et des transports', 'Seulement des restaurants'], answer: 1, explanation: 'பல்பொருள் அங்காடிகள், மருத்துவமனைகள், போக்குவரத்து நிறுவனங்கள்.' },
          { fr: 'Que faut-il apporter ?', ta: 'என்ன கொண்டு வர வேண்டும்?', options: ['De l’argent pour l’entrée', 'Des copies de son CV', 'Un diplôme traduit'], answer: 1, explanation: 'நுழைவு இலவசம்; சுயவிவரக் குறிப்பின் பல நகல்கள் கொண்டு வர வேண்டும்.' }
        ]
      }
    ]
  },
  ce: {
    exercises: [
      {
        title: { fr: 'Un message de la mairie', ta: 'நகராட்சியின் ஒரு செய்தி' },
        situation: 'உங்கள் கட்டடத்தின் நுழைவாயிலில் இந்த அறிவிப்பு ஒட்டப்பட்டுள்ளது.',
        document: {
          kind: 'Affiche',
          title: 'Collecte des encombrants',
          paragraphs: [
            'La mairie organise la collecte des gros objets (meubles, matelas, vélos cassés) le mercredi 15 mai.',
            'Déposez vos objets devant votre immeuble le mardi soir, après 20 h. Les appareils électriques ne sont pas acceptés : apportez-les à la déchetterie.',
            'Pour plus d’informations, appelez le 3975 (appel gratuit).'
          ]
        },
        questions: [
          { fr: 'Quels objets la mairie collecte-t-elle ?', ta: 'நகராட்சி எந்தப் பொருட்களைச் சேகரிக்கிறது?', options: ['Les vêtements', 'Les gros objets comme les meubles', 'Les journaux'], answer: 1, explanation: '"gros objets (meubles, matelas, vélos cassés)" = தளபாடங்கள் போன்ற பெரிய பொருட்கள்.' },
          { fr: 'Quand faut-il déposer les objets ?', ta: 'பொருட்களை எப்போது வைக்க வேண்டும்?', options: ['Le mardi soir après 20 h', 'Le mercredi à midi', 'Le lundi matin'], answer: 0, explanation: '"le mardi soir, après 20 h" = செவ்வாய் இரவு 8 மணிக்குப் பிறகு.' },
          { fr: 'Que faut-il faire avec une vieille télévision ?', ta: 'பழைய தொலைக்காட்சியை என்ன செய்ய வேண்டும்?', options: ['La laisser devant l’immeuble', 'L’apporter à la déchetterie', 'La donner à la mairie'], answer: 1, explanation: 'மின் சாதனங்கள் ஏற்கப்படாது: "apportez-les à la déchetterie" = கழிவு மையத்துக்குக் கொண்டு செல்லுங்கள்.' },
          { fr: 'Combien coûte l’appel au 3975 ?', ta: '3975 எண்ணை அழைக்க எவ்வளவு செலவு?', options: ['C’est gratuit', '1 €', 'Le prix d’un appel normal'], answer: 0, explanation: '"appel gratuit" = இலவச அழைப்பு.' }
        ]
      },
      {
        title: { fr: 'Une offre d’emploi', ta: 'ஒரு வேலை விளம்பரம்' },
        situation: 'வேலைவாய்ப்பு இணையதளத்தில் இந்த விளம்பரத்தைப் படிக்கிறீர்கள்.',
        document: {
          kind: 'Annonce',
          title: 'Boulangerie Le Bon Pain recrute',
          paragraphs: [
            'Nous cherchons un vendeur ou une vendeuse pour notre boulangerie du quartier de la gare.',
            'Horaires : du mardi au samedi, de 6 h 30 à 13 h 30. Salaire : 1 450 € par mois.',
            'Vous êtes souriant(e) et vous aimez le contact avec les clients. Une première expérience dans la vente est un plus, mais nous formons les débutants.',
            'Envoyez votre CV par courriel à contact@lebonpain.fr avant le 30 juin.'
          ]
        },
        questions: [
          { fr: 'Quel poste propose la boulangerie ?', ta: 'அடுமனை எந்தப் பணியை வழங்குகிறது?', options: ['Boulanger', 'Vendeur ou vendeuse', 'Livreur'], answer: 1, explanation: '"un vendeur ou une vendeuse" = விற்பனையாளர்.' },
          { fr: 'Quels sont les jours de travail ?', ta: 'வேலை நாட்கள் எவை?', options: ['Du lundi au vendredi', 'Du mardi au samedi', 'Le week-end seulement'], answer: 1, explanation: '"du mardi au samedi" = செவ்வாய் முதல் சனி வரை.' },
          { fr: 'Faut-il avoir de l’expérience ?', ta: 'அனுபவம் தேவையா?', options: ['Oui, c’est obligatoire', 'Non, les débutants sont formés', 'Oui, trois ans minimum'], answer: 1, explanation: '"nous formons les débutants" = தொடக்கநிலையினருக்குப் பயிற்சி அளிக்கிறார்கள்; அனுபவம் கூடுதல் நன்மை மட்டுமே.' }
        ]
      },
      {
        title: { fr: 'Un courriel d’une collègue', ta: 'சக ஊழியரின் ஒரு மின்னஞ்சல்' },
        situation: 'உங்கள் சக ஊழியர் சோஃபி உங்களுக்கு இந்த மின்னஞ்சலை அனுப்பியுள்ளார்.',
        document: {
          kind: 'Courriel',
          title: 'Objet : pot de départ',
          paragraphs: [
            'Salut,',
            'Comme tu le sais, Pierre part à la retraite à la fin du mois. Nous organisons une petite fête pour lui vendredi 28, à 17 h, dans la salle de réunion.',
            'Chacun apporte quelque chose à manger ou à boire. Moi, je fais un gâteau au chocolat. Et nous allons lui offrir un livre de voyage, parce qu’il veut visiter le Canada.',
            'Si tu veux participer au cadeau, donne cinq euros à Nathalie avant mercredi. Merci ! Sophie'
          ]
        },
        questions: [
          { fr: 'Pourquoi organise-t-on une fête ?', ta: 'ஏன் ஒரு விருந்து ஏற்பாடு செய்யப்படுகிறது?', options: ['Pour l’anniversaire de Pierre', 'Parce que Pierre part à la retraite', 'Pour un nouveau collègue'], answer: 1, explanation: '"Pierre part à la retraite" = பியேர் ஓய்வு பெறுகிறார்.' },
          { fr: 'Que va apporter Sophie ?', ta: 'சோஃபி என்ன கொண்டு வருவார்?', options: ['Des boissons', 'Un gâteau au chocolat', 'Un livre'], answer: 1, explanation: '"je fais un gâteau au chocolat" = சாக்லேட் கேக்.' },
          { fr: 'Pour participer au cadeau, que faut-il faire ?', ta: 'பரிசில் பங்கேற்க என்ன செய்ய வேண்டும்?', options: ['Acheter un livre', 'Donner 5 € à Nathalie avant mercredi', 'Écrire une carte'], answer: 1, explanation: '"donne cinq euros à Nathalie avant mercredi" = புதனுக்கு முன் நதாலியிடம் 5 €.' }
        ]
      }
    ]
  },
  pe: {
    tasks: [
      {
        title: { fr: 'Raconter une semaine de travail', ta: 'ஒரு வேலை வாரத்தைக் கூறுதல்' },
        task: {
          ta: 'நீங்கள் புதிய வேலையில் முதல் வாரத்தை முடித்துவிட்டீர்கள். உங்கள் நண்பருக்கு ஒரு மின்னஞ்சல் எழுதுங்கள்: எந்த வேலை, என்ன செய்தீர்கள், சக ஊழியர்கள் எப்படி, உங்களுக்குப் பிடித்ததா என்று சொல்லுங்கள். குறைந்தது 60 சொற்கள்.',
          fr: 'Vous avez fini votre première semaine dans un nouveau travail. Racontez-la à un ami. 60 mots minimum.'
        },
        minWords: 60,
        model: {
          paragraphs: [
            'Salut Paul,',
            'J’ai fini ma première semaine au supermarché ! Lundi, j’étais un peu stressé, mais tout s’est bien passé. J’ai rangé les produits dans les rayons et j’ai aidé les clients à trouver les articles. Mes collègues sont très gentils, surtout Fatou, qui m’a expliqué beaucoup de choses. Je commence tôt, à six heures, mais je finis à quatorze heures, alors j’ai mes après-midi libres. Je suis content !',
            'À bientôt, Ravi'
          ],
          ta: 'மாதிரியில்: முடிந்த செயல்களுக்கு passé composé (j’ai rangé, j’ai aidé), அப்போதைய நிலைக்கு imparfait (j’étais stressé), தற்போதைய பழக்கங்களுக்கு présent (je commence, je finis). இணைப்புச் சொற்கள்: mais, alors, surtout.'
        }
      },
      {
        title: { fr: 'Demander un renseignement', ta: 'ஒரு தகவலைக் கேட்டல்' },
        task: {
          ta: 'நீங்கள் ஒரு மொழிப் பள்ளியின் விளம்பரத்தைப் பார்த்தீர்கள். பள்ளிக்கு ஒரு மின்னஞ்சல் எழுதுங்கள்: உங்களை அறிமுகப்படுத்துங்கள், வகுப்புகளின் நாட்கள், நேரம், விலை பற்றிக் கேளுங்கள், ஏன் கற்க விரும்புகிறீர்கள் என்று சொல்லுங்கள். குறைந்தது 60 சொற்கள்.',
          fr: 'Vous écrivez à une école de langues pour demander des informations sur les cours. 60 mots minimum.'
        },
        minWords: 60,
        model: {
          paragraphs: [
            'Madame, Monsieur,',
            'Je m’appelle Priya Kumar et j’habite à Créteil depuis un an. J’ai vu votre annonce pour les cours de français du soir. Je voudrais savoir quels jours ont lieu les cours, à quelle heure ils commencent et combien ils coûtent par mois. Je travaille la journée dans une crèche, alors je suis libre seulement après dix-huit heures. Je veux améliorer mon français pour mieux parler avec les parents.',
            'Merci d’avance pour votre réponse. Cordialement, Priya Kumar'
          ],
          ta: 'மாதிரியில்: முறையான விளிப்பு (Madame, Monsieur), அறிமுகம், மறைமுகக் கேள்விகள் (Je voudrais savoir quels jours… à quelle heure… combien…), காரணம் (pour mieux parler), மரியாதையான முடிவு (Merci d’avance… Cordialement).'
        }
      }
    ],
    grid: [
      { ta: 'இரண்டு உரைகளிலும் பணி கேட்ட எல்லாவற்றையும் செய்தேன், ஒவ்வொன்றும் குறைந்தது 60 சொற்கள்.', points: 6 },
      { ta: 'முதல் உரையில் என் வாரத்தை ஒழுங்காகக் கூறி, என் கருத்தையும் சொன்னேன்.', points: 4 },
      { ta: 'இரண்டாவது உரையில் தேவையான கேள்விகளை மரியாதையாகக் கேட்டேன்.', points: 3 },
      { ta: 'வேலை, பள்ளி தொடர்பான பல்வேறு சொற்களைப் பயன்படுத்தினேன்.', points: 4 },
      { ta: 'நிகழ்காலம், இறந்தகாலம் ஆகிய வினை வடிவங்களைச் சரியாகப் பயன்படுத்தினேன்.', points: 5 },
      { ta: 'இணைப்புச் சொற்களால் வாக்கியங்களை இணைத்தேன் (உதாரணம்: mais, alors, parce que).', points: 3 }
    ]
  },
  po: {
    parts: [
      {
        title: { fr: 'Entretien dirigé', ta: 'வழிநடத்தப்பட்ட நேர்காணல்' },
        task: {
          ta: 'தேர்வாளர் உங்களைப் பற்றிக் கேள்விகள் கேட்கிறார்: உங்கள் வேலை அல்லது படிப்பு, உங்கள் வீடு, போக்குவரத்து, ஓய்வு நேரம். சுமார் இரண்டு நிமிடம், தயாரிப்பு இல்லாமல் பேசுங்கள்.',
          fr: 'Parlez de votre travail, de votre logement et de vos loisirs.'
        },
        model: [
          { fr: 'Je m’appelle Selvan, j’ai quarante ans et je suis chauffeur de bus.', ta: 'என் பெயர் செல்வன், எனக்கு நாற்பது வயது, நான் பேருந்து ஓட்டுநர்.' },
          { fr: 'J’habite dans un appartement avec ma femme et nos deux filles, près du parc.', ta: 'பூங்காவுக்கு அருகில் உள்ள ஒரு குடியிருப்பில் என் மனைவியுடனும் இரண்டு மகள்களுடனும் வசிக்கிறேன்.' },
          { fr: 'Je vais au travail à vélo, ça me prend quinze minutes.', ta: 'மிதிவண்டியில் வேலைக்குப் போகிறேன், பதினைந்து நிமிடம் ஆகும்.' },
          { fr: 'Pendant mon temps libre, je joue au cricket avec des amis le dimanche.', ta: 'ஓய்வு நேரத்தில் ஞாயிறன்று நண்பர்களுடன் கிரிக்கெட் விளையாடுகிறேன்.' }
        ]
      },
      {
        title: { fr: 'Monologue suivi', ta: 'தொடர்ச்சியான தனிப் பேச்சு' },
        task: {
          ta: 'கீழே உள்ள தலைப்பைப் பற்றி இரண்டு நிமிடம் தொடர்ந்து பேசுங்கள். பத்து நிமிடம் தயார் செய்யலாம். நீங்கள் செய்த அல்லது செய்ய விரும்பும் வேலையை விவரியுங்கள்: என்ன செய்கிறீர்கள், எது பிடிக்கும், எது கடினம்.',
          fr: 'Parlez d’un travail que vous avez fait ou que vous aimeriez faire.'
        },
        model: [
          { fr: 'Au Sri Lanka, j’ai travaillé trois ans dans un magasin de téléphones.', ta: 'இலங்கையில், ஒரு தொலைபேசிக் கடையில் மூன்று ஆண்டுகள் வேலை செய்தேன்.' },
          { fr: 'Je vendais des téléphones et je réparais les petits problèmes.', ta: 'தொலைபேசிகளை விற்றேன், சிறு பழுதுகளைச் சரிசெய்தேன்.' },
          { fr: 'J’aimais parler avec les clients, mais les journées étaient longues.', ta: 'வாடிக்கையாளர்களுடன் பேசுவது எனக்குப் பிடித்தது, ஆனால் நாட்கள் நீளமாக இருந்தன.' },
          { fr: 'Plus tard, je voudrais ouvrir ma propre boutique en France.', ta: 'பின்னர், பிரான்சில் என் சொந்தக் கடையைத் திறக்க விரும்புகிறேன்.' }
        ]
      },
      {
        title: { fr: 'Exercice en interaction', ta: 'உரையாடல் பயிற்சி' },
        task: {
          ta: 'நீங்கள் ஒரு உடற்பயிற்சி மையத்தின் வரவேற்பில் இருக்கிறீர்கள்; தேர்வாளர் ஊழியர். உறுப்பினராகச் சேர விரும்புகிறீர்கள்: திறக்கும் நேரம், விலை, வகுப்புகள் பற்றிக் கேட்டு, ஒரு சந்தாவைத் தேர்ந்தெடுங்கள்.',
          fr: 'À l’accueil d’une salle de sport, vous vous informez sur les horaires, les prix et les cours, puis vous choisissez un abonnement.'
        },
        cues: ['Ouvert de 7 h à 22 h', 'Un mois : 35 € · Un an : 300 €', 'Cours de yoga le mardi et le jeudi à 19 h'],
        dialogue: [
          { who: 'examiner', fr: 'Bonjour, je peux vous aider ?', ta: 'வணக்கம், உங்களுக்கு உதவலாமா?' },
          { who: 'learner', ta: 'வணக்கம் சொல்லி, உறுப்பினராகச் சேர விரும்புவதாகச் சொல்லுங்கள்.', example: { fr: 'Bonjour, je voudrais m’inscrire dans votre salle de sport.', ta: 'வணக்கம், உங்கள் உடற்பயிற்சி மையத்தில் சேர விரும்புகிறேன்.' } },
          { who: 'examiner', fr: 'Très bien. Vous avez des questions ?', ta: 'சரி. ஏதாவது கேள்விகள் உண்டா?' },
          { who: 'learner', ta: 'திறக்கும் நேரங்களைக் கேளுங்கள்.', example: { fr: 'Oui, quels sont vos horaires d’ouverture ?', ta: 'ஆம், நீங்கள் எந்த நேரங்களில் திறந்திருக்கிறீர்கள்?' } },
          { who: 'examiner', fr: 'Nous sommes ouverts tous les jours, de sept heures à vingt-deux heures.', ta: 'தினமும் காலை ஏழு முதல் இரவு பத்து மணி வரை திறந்திருக்கிறோம்.' },
          { who: 'learner', ta: 'சந்தாவின் விலையைக் கேளுங்கள்.', example: { fr: 'Et combien coûte l’abonnement ?', ta: 'சந்தா எவ்வளவு?' } },
          { who: 'examiner', fr: 'C’est trente-cinq euros pour un mois, ou trois cents euros pour un an.', ta: 'ஒரு மாதத்துக்கு முப்பத்தைந்து யூரோ, அல்லது ஒரு வருடத்துக்கு முந்நூறு யூரோ.' },
          { who: 'learner', ta: 'யோகா வகுப்புகள் உள்ளனவா என்று கேளுங்கள்.', example: { fr: 'Est-ce qu’il y a des cours de yoga ?', ta: 'யோகா வகுப்புகள் உள்ளனவா?' } },
          { who: 'examiner', fr: 'Oui, le mardi et le jeudi à dix-neuf heures. C’est compris dans l’abonnement.', ta: 'ஆம், செவ்வாயும் வியாழனும் இரவு ஏழு மணிக்கு. அது சந்தாவில் அடங்கும்.' },
          { who: 'learner', ta: 'ஒரு சந்தாவைத் தேர்ந்தெடுத்து, காரணம் சொல்லுங்கள்.', example: { fr: 'Parfait. Je prends l’abonnement d’un an, c’est moins cher.', ta: 'அருமை. ஒரு வருடச் சந்தாவை எடுக்கிறேன், அது மலிவு.' } },
          { who: 'examiner', fr: 'Très bien. Il me faut une photo et votre adresse.', ta: 'சரி. எனக்கு ஒரு புகைப்படமும் உங்கள் முகவரியும் வேண்டும்.' }
        ],
        model: [
          { fr: 'Bonjour, je voudrais m’inscrire. Quels sont vos horaires ?', ta: 'வணக்கம், சேர விரும்புகிறேன். உங்கள் நேரங்கள் என்ன?' },
          { fr: 'Combien coûte l’abonnement pour un mois et pour un an ?', ta: 'ஒரு மாதத்துக்கும் ஒரு வருடத்துக்கும் சந்தா எவ்வளவு?' },
          { fr: 'Est-ce qu’il y a des cours de yoga le soir ?', ta: 'மாலையில் யோகா வகுப்புகள் உள்ளனவா?' },
          { fr: 'Je prends l’abonnement d’un an, parce que c’est plus économique.', ta: 'ஒரு வருடச் சந்தாவை எடுக்கிறேன், ஏனெனில் அது சிக்கனமானது.' }
        ]
      }
    ],
    grid: [
      { ta: 'நேர்காணலில் என் வேலை, வீடு, ஓய்வு பற்றித் தெளிவாகப் பேசினேன்.', points: 4 },
      { ta: 'தனிப் பேச்சில் தலைப்பை விவரங்களுடன் இரண்டு நிமிடம் வளர்த்தேன்.', points: 6 },
      { ta: 'உரையாடல் பயிற்சியில் தகவல்களைக் கேட்டு, ஒரு தேர்வைச் செய்தேன்.', points: 6 },
      { ta: 'மரியாதை வடிவத்தையும் (vous) மரியாதையான தொடர்களையும் பயன்படுத்தினேன்.', points: 3 },
      { ta: 'தலைப்புகளுக்கு ஏற்ற சொற்களைப் பயன்படுத்தினேன்.', points: 3 },
      { ta: 'இலக்கணமும் உச்சரிப்பும் கேட்பவர் புரிந்துகொள்ளும் அளவுக்குத் தெளிவாக இருந்தன.', points: 3 }
    ]
  }
};

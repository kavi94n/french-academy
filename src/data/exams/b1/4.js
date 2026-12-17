// Examen blanc B1 n° 4 « type DELF ». BROUILLON : à faire relire par un enseignant de FLE tamoulophone.
// Sujet ORIGINAL rédigé pour l'application, pas un sujet officiel. Format : voir ../../exam-catalog.js.
export default {
  id: 4,
  title: { fr: 'Santé, alimentation et sport', ta: 'உடல்நலம், உணவு, விளையாட்டு' },
  intro: 'இந்த நான்காவது மாதிரித் தேர்வு உணவுப் பழக்கங்கள், விளையாட்டு, மன அழுத்தம், சுகாதார அமைப்பு ஆகிய தலைப்புகளைச் சுற்றி அமைந்துள்ளது. ஒவ்வொரு பகுதியிலும் குறைந்தது ஐந்து புள்ளிகள் பெற வேண்டும், மொத்தம் நூறில் ஐம்பது.',
  co: {
    exercises: [
      {
        title: { fr: 'Un message de la salle de sport', ta: 'உடற்பயிற்சி மையத்தின் செய்தி' },
        situation: 'நீங்கள் உறுப்பினராக உள்ள உடற்பயிற்சி மையத்திலிருந்து ஒரு செய்தி வந்துள்ளது.',
        sound: 'telephone',
        voices: { 'Le coach': 'm' },
        lines: [
          { who: 'Le coach', fr: 'Bonjour, c’est Antoine, votre coach au club Forme Plus. Je vous appelle parce que vous n’êtes pas venu depuis trois semaines. Tout va bien ?', ta: 'வணக்கம், நான் அந்துவான், ஃபோர்ம் ப்ளூஸ் மையத்தில் உங்கள் பயிற்சியாளர். மூன்று வாரங்களாக நீங்கள் வரவில்லை என்பதால் அழைக்கிறேன். எல்லாம் நலமா?' },
          { who: 'Le coach', fr: 'Je vous rappelle que votre abonnement comprend un bilan gratuit avec moi. On pourrait faire un programme plus court, adapté à vos horaires de travail.', ta: 'உங்கள் சந்தாவில் என்னுடன் ஒரு இலவச மதிப்பீடு அடங்கும் என்பதை நினைவூட்டுகிறேன். உங்கள் வேலை நேரத்துக்கு ஏற்ற, குறுகிய பயிற்சித் திட்டம் ஒன்றை அமைக்கலாம்.' },
          { who: 'Le coach', fr: 'Je suis disponible tous les jours sauf le lundi. Envoyez-moi un message pour fixer un rendez-vous.', ta: 'திங்கள் தவிர எல்லா நாட்களிலும் நான் இருப்பேன். சந்திப்பை உறுதிசெய்ய எனக்கு ஒரு செய்தி அனுப்புங்கள்.' }
        ],
        questions: [
          { fr: 'Pourquoi le coach appelle-t-il ?', ta: 'பயிற்சியாளர் ஏன் அழைக்கிறார்?', options: ['Parce que l’abonnement n’est pas payé', 'Parce que la personne ne vient plus depuis trois semaines', 'Pour annoncer la fermeture du club'], answer: 1, explanation: '"vous n’êtes pas venu depuis trois semaines" = மூன்று வாரங்களாக வரவில்லை.' },
          { fr: 'Que propose le coach ?', ta: 'பயிற்சியாளர் என்ன முன்மொழிகிறார்?', options: ['Un mois gratuit', 'Un bilan gratuit et un programme plus court', 'Des cours de natation'], answer: 1, explanation: 'இலவச மதிப்பீடு, வேலை நேரத்துக்கு ஏற்ற குறுகிய திட்டம்.' },
          { fr: 'Quand le coach n’est-il pas disponible ?', ta: 'பயிற்சியாளர் எப்போது இருக்க மாட்டார்?', options: ['Le lundi', 'Le week-end', 'Le soir'], answer: 0, explanation: '"tous les jours sauf le lundi" = திங்கள் தவிர.' }
        ]
      },
      {
        title: { fr: 'Le repas du midi', ta: 'மதிய உணவு' },
        situation: 'இரண்டு சக ஊழியர்கள், ஷாலினியும் பொலும், மதிய உணவு நேரத்தில் பேசுகிறார்கள்.',
        sound: 'salle',
        voices: { Shalini: 'f', Paul: 'm' },
        lines: [
          { who: 'Paul', fr: 'Encore une salade, Shalini ? Tu fais un régime ?', ta: 'மீண்டும் சாலடா, ஷாலினி? உணவுக் கட்டுப்பாட்டில் இருக்கிறாயா?' },
          { who: 'Shalini', fr: 'Pas du tout ! Mais le soir, je prépare toujours trop de légumes, alors j’apporte les restes. C’est plus sain et ça me coûte presque rien.', ta: 'இல்லவே இல்லை! மாலையில் எப்போதும் அதிகமாகக் காய்கறிகள் சமைக்கிறேன், அதனால் மீதத்தைக் கொண்டு வருகிறேன். அது ஆரோக்கியமானது, செலவும் ஏறக்குறைய இல்லை.' },
          { who: 'Paul', fr: 'Moi, je n’ai jamais le temps de cuisiner. Je mange un sandwich devant mon ordinateur, et à quinze heures, j’ai déjà faim.', ta: 'எனக்குச் சமைக்க ஒருபோதும் நேரமில்லை. கணினி முன் ஒரு சாண்ட்விச் சாப்பிடுகிறேன், மதியம் மூன்று மணிக்கே பசிக்கிறது.' },
          { who: 'Shalini', fr: 'Essaie de cuisiner le dimanche pour plusieurs jours. Et surtout, fais une vraie pause : manger en travaillant, ce n’est pas bon pour la digestion.', ta: 'ஞாயிறன்று பல நாட்களுக்குச் சேர்த்துச் சமைத்துப் பார். முக்கியமாக, உண்மையான இடைவேளை எடு: வேலை செய்துகொண்டே சாப்பிடுவது செரிமானத்துக்கு நல்லதல்ல.' },
          { who: 'Paul', fr: 'Tu as raison. Demain, on mange ensemble dans le parc ?', ta: 'நீ சொல்வது சரி. நாளை பூங்காவில் சேர்ந்து சாப்பிடலாமா?' }
        ],
        questions: [
          { fr: 'Pourquoi Shalini mange-t-elle une salade ?', ta: 'ஷாலினி ஏன் சாலட் சாப்பிடுகிறாள்?', options: ['Elle fait un régime', 'Elle apporte les restes de son dîner', 'Elle n’aime pas la viande'], answer: 1, explanation: 'மாலையில் அதிகமாகச் சமைத்த காய்கறிகளின் மீதத்தைக் கொண்டு வருகிறாள்; உணவுக் கட்டுப்பாடு இல்லை.' },
          { fr: 'Quel est le problème de Paul ?', ta: 'பொலின் பிரச்சினை என்ன?', options: ['Il mange trop', 'Il n’a pas le temps de cuisiner et il a vite faim', 'Il n’aime pas les légumes'], answer: 1, explanation: 'சமைக்க நேரமில்லை, சாண்ட்விச் சாப்பிடுகிறான், மூன்று மணிக்கே பசிக்கிறது.' },
          { fr: 'Quels conseils Shalini donne-t-elle ?', ta: 'ஷாலினி என்ன ஆலோசனைகள் கொடுக்கிறாள்?', options: ['Aller au restaurant', 'Cuisiner le dimanche et faire une vraie pause', 'Manger plus de pain'], answer: 1, explanation: 'ஞாயிறன்று பல நாட்களுக்குச் சமைத்தல், உண்மையான இடைவேளை எடுத்தல்.' },
          { fr: 'Que propose Paul à la fin ?', ta: 'இறுதியில் பொல் என்ன முன்மொழிகிறான்?', options: ['De manger ensemble au parc', 'D’aller au restaurant', 'De cuisiner pour Shalini'], answer: 0, explanation: '"on mange ensemble dans le parc ?" = பூங்காவில் சேர்ந்து சாப்பிடுதல்.' }
        ]
      },
      {
        title: { fr: 'Interview : courir après une maladie', ta: 'நேர்காணல்: நோய்க்குப் பிறகு ஓட்டம்' },
        situation: 'வானொலியில், ஒரு நீண்ட நோய்க்குப் பிறகு மாரத்தான் ஓடிய ஒருவர் பேசுகிறார்.',
        sound: 'radio',
        voices: { 'La journaliste': 'f2', Ganesh: 'm' },
        lines: [
          { who: 'La journaliste', fr: 'Ganesh, il y a trois ans, vous avez passé deux mois à l’hôpital. Dimanche dernier, vous avez couru le marathon de Paris. Comment est-ce possible ?', ta: 'கணேஷ், மூன்று ஆண்டுகளுக்கு முன் இரண்டு மாதம் மருத்துவமனையில் இருந்தீர்கள். கடந்த ஞாயிறு பாரிஸ் மாரத்தான் ஓடினீர்கள். இது எப்படிச் சாத்தியம்?' },
          { who: 'Ganesh', fr: 'Quand je suis sorti de l’hôpital, je ne pouvais même pas monter un escalier. Mon médecin m’a conseillé de marcher un peu chaque jour.', ta: 'மருத்துவமனையிலிருந்து வெளியே வந்தபோது, ஒரு படிக்கட்டு கூட ஏற முடியவில்லை. தினமும் கொஞ்சம் நடக்க என் மருத்துவர் ஆலோசனை சொன்னார்.' },
          { who: 'Ganesh', fr: 'Au début, dix minutes, puis trente. Après six mois, j’ai commencé à courir avec un groupe de mon quartier. Sans eux, j’aurais abandonné.', ta: 'தொடக்கத்தில் பத்து நிமிடம், பிறகு முப்பது. ஆறு மாதங்களுக்குப் பிறகு என் பகுதியின் ஒரு குழுவுடன் ஓடத் தொடங்கினேன். அவர்கள் இல்லாவிட்டால் கைவிட்டிருப்பேன்.' },
          { who: 'La journaliste', fr: 'Quel message voulez-vous transmettre ?', ta: 'என்ன செய்தியைச் சொல்ல விரும்புகிறீர்கள்?' },
          { who: 'Ganesh', fr: 'Qu’il ne faut pas vouloir aller trop vite. Le plus important, c’est la régularité, et d’écouter son corps. Et bien sûr, de demander l’avis de son médecin.', ta: 'மிக வேகமாகப் போக விரும்பக் கூடாது என்பதுதான். தொடர்ச்சியும், உடலைக் கேட்பதுமே மிக முக்கியம். நிச்சயமாக, மருத்துவரின் கருத்தையும் கேட்க வேண்டும்.' }
        ],
        questions: [
          { fr: 'Qu’est-ce que Ganesh a fait dimanche dernier ?', ta: 'கடந்த ஞாயிறு கணேஷ் என்ன செய்தார்?', options: ['Il est sorti de l’hôpital', 'Il a couru le marathon de Paris', 'Il a commencé à marcher'], answer: 1, explanation: '"vous avez couru le marathon de Paris" = பாரிஸ் மாரத்தான் ஓடினார்.' },
          { fr: 'Que lui a conseillé son médecin ?', ta: 'மருத்துவர் அவருக்கு என்ன ஆலோசனை சொன்னார்?', options: ['De courir tout de suite', 'De marcher un peu chaque jour', 'De nager'], answer: 1, explanation: '"marcher un peu chaque jour" = தினமும் கொஞ்சம் நடத்தல்.' },
          { fr: 'Quel rôle a joué le groupe du quartier ?', ta: 'பகுதிக் குழு என்ன பங்கு வகித்தது?', options: ['Il l’a aidé à ne pas abandonner', 'Il a payé son inscription', 'Il a organisé le marathon'], answer: 0, explanation: '"Sans eux, j’aurais abandonné" = அவர்கள் இல்லாவிட்டால் கைவிட்டிருப்பார்.' },
          { fr: 'Quel est le message principal de Ganesh ?', ta: 'கணேஷின் முக்கியச் செய்தி என்ன?', options: ['Il faut courir tous les jours', 'La régularité et l’écoute de son corps sont essentielles', 'Le marathon est trop dangereux'], answer: 1, explanation: 'மிக வேகமாகப் போகக் கூடாது; தொடர்ச்சியும் உடலைக் கேட்பதும் முக்கியம்.' }
        ]
      },
      {
        title: { fr: 'Flash info : les urgences débordées', ta: 'செய்திச் சுருக்கம்: நிரம்பி வழியும் அவசரப் பிரிவுகள்' },
        situation: 'வானொலியில் ஒரு செய்திச் சுருக்கத்தைக் கேட்கிறீர்கள்.',
        sound: 'radio',
        voices: { 'Le présentateur': 'm2' },
        lines: [
          { who: 'Le présentateur', fr: 'Avec l’épidémie de grippe, les services d’urgence de la région sont débordés. Certains patients attendent plus de six heures avant de voir un médecin.', ta: 'காய்ச்சல் தொற்றுநோயால், பிராந்தியத்தின் அவசரப் பிரிவுகள் நிரம்பி வழிகின்றன. சில நோயாளிகள் மருத்துவரைப் பார்க்க ஆறு மணி நேரத்துக்கு மேல் காத்திருக்கிறார்கள்.' },
          { who: 'Le présentateur', fr: 'Les autorités demandent de ne pas aller aux urgences pour des problèmes simples, et d’appeler d’abord son médecin traitant ou le numéro de garde.', ta: 'சிறிய பிரச்சினைகளுக்கு அவசரப் பிரிவுக்குப் போக வேண்டாம், முதலில் உங்கள் குடும்ப மருத்துவரையோ பணியில் உள்ள மருத்துவர் எண்ணையோ அழையுங்கள் என்று அதிகாரிகள் கேட்கிறார்கள்.' },
          { who: 'Le présentateur', fr: 'Les pharmacies peuvent désormais vacciner contre la grippe sans ordonnance.', ta: 'மருந்தகங்கள் இனி மருந்துச் சீட்டு இல்லாமல் காய்ச்சலுக்குத் தடுப்பூசி போடலாம்.' }
        ],
        questions: [
          { fr: 'Pourquoi les urgences sont-elles débordées ?', ta: 'அவசரப் பிரிவுகள் ஏன் நிரம்பி வழிகின்றன?', options: ['À cause d’un accident', 'À cause de l’épidémie de grippe', 'À cause d’une grève'], answer: 1, explanation: '"Avec l’épidémie de grippe" = காய்ச்சல் தொற்றுநோயால்.' },
          { fr: 'Que demandent les autorités ?', ta: 'அதிகாரிகள் என்ன கேட்கிறார்கள்?', options: ['D’aller directement aux urgences', 'D’appeler d’abord son médecin ou le numéro de garde', 'De rester chez soi sans rien faire'], answer: 1, explanation: 'முதலில் குடும்ப மருத்துவரையோ பணியில் உள்ள மருத்துவர் எண்ணையோ அழைக்க வேண்டும்.' },
          { fr: 'Quelle nouveauté concerne les pharmacies ?', ta: 'மருந்தகங்கள் தொடர்பான புதுமை என்ன?', options: ['Elles sont ouvertes la nuit', 'Elles peuvent vacciner contre la grippe sans ordonnance', 'Elles vendent des tests gratuits'], answer: 1, explanation: 'மருந்துச் சீட்டு இல்லாமல் காய்ச்சல் தடுப்பூசி போடலாம்.' }
        ]
      }
    ]
  },
  ce: {
    exercises: [
      {
        title: { fr: 'Choisir une activité sportive', ta: 'ஒரு விளையாட்டுச் செயல்பாட்டைத் தேர்ந்தெடுத்தல்' },
        situation: 'லக்ஷ்மிக்கு ஐம்பது வயது, முழங்கால் வலி இருப்பதால் ஓட முடியாது. அவள் ஒரு குழுவுடன், வார இறுதியில் விளையாட்டு செய்ய விரும்புகிறாள். நான்கு அறிவிப்புகளைப் படியுங்கள்.',
        document: {
          kind: 'Annonces',
          title: 'Sport pour tous — saison 2026',
          paragraphs: [
            'A. Course à pied en groupe — Tous niveaux, le dimanche à 8 h au bord du lac.',
            'B. Aquagym — Exercices doux dans l’eau, idéal pour les articulations. Le samedi à 10 h, en groupe de douze personnes.',
            'C. Yoga en ligne — Cours vidéo individuels, à suivre chez soi quand on veut.',
            'D. Marche nordique — Marche avec bâtons, recommandée en cas de douleurs au dos. Le mercredi à 18 h.'
          ]
        },
        questions: [
          { fr: 'Quelle activité convient le mieux à Lakshmi ?', ta: 'லக்ஷ்மிக்கு எந்தச் செயல்பாடு மிகப் பொருத்தமானது?', options: ['A', 'B', 'D'], answer: 1, explanation: 'B: மூட்டுகளுக்கு மென்மையானது, சனிக்கிழமை, குழுவாக. A ஓட்டம் (முழங்காலுக்குக் கெடுதல்); D புதன்கிழமை.' },
          { fr: 'Pourquoi le cours C ne lui convient-il pas ?', ta: 'C வகுப்பு அவளுக்கு ஏன் பொருந்தவில்லை?', options: ['Il est trop cher', 'Il n’est pas en groupe', 'Il a lieu le soir'], answer: 1, explanation: 'C தனிப்பட்ட காணொளி வகுப்புகள்; அவள் குழுவுடன் செய்ய விரும்புகிறாள்.' },
          { fr: 'Pour quel problème la marche nordique est-elle recommandée ?', ta: 'எந்தப் பிரச்சினைக்கு நோர்டிக் நடை பரிந்துரைக்கப்படுகிறது?', options: ['Les douleurs au dos', 'Les problèmes de sommeil', 'Le stress'], answer: 0, explanation: '"recommandée en cas de douleurs au dos" = முதுகு வலிக்கு.' }
        ]
      },
      {
        title: { fr: 'Le sucre caché', ta: 'மறைந்திருக்கும் சர்க்கரை' },
        situation: 'ஓர் உடல்நல இதழில் இந்தக் கட்டுரையைப் படிக்கிறீர்கள்.',
        document: {
          kind: 'Article',
          title: 'Le sucre est partout, même là où on ne l’attend pas',
          paragraphs: [
            'L’Organisation mondiale de la santé recommande de ne pas dépasser vingt-cinq grammes de sucre ajouté par jour, soit environ six morceaux. Pourtant, en France, un adulte en consomme en moyenne deux fois plus.',
            'Le problème, c’est que ce sucre est souvent invisible. Il se cache dans des produits salés : les sauces tomate, le pain de mie, les plats préparés ou même certaines soupes. Une seule canette de soda contient déjà l’équivalent de sept morceaux.',
            'Trop de sucre augmente le risque de diabète, de maladies du cœur et de problèmes dentaires. Les enfants sont particulièrement concernés, car beaucoup de produits qui leur sont destinés sont très sucrés.',
            'Pour réduire sa consommation, les nutritionnistes conseillent de lire les étiquettes, de cuisiner davantage soi-même et de remplacer les sodas par de l’eau ou du thé sans sucre.'
          ]
        },
        questions: [
          { fr: 'Combien de sucre ajouté l’OMS recommande-t-elle au maximum par jour ?', ta: 'உலக சுகாதார அமைப்பு ஒரு நாளுக்கு அதிகபட்சம் எவ்வளவு சேர்க்கப்பட்ட சர்க்கரையைப் பரிந்துரைக்கிறது?', options: ['Environ six morceaux', 'Environ douze morceaux', 'Environ deux morceaux'], answer: 0, explanation: 'இருபத்தைந்து கிராம், அதாவது ஏறக்குறைய ஆறு துண்டுகள்.' },
          { fr: 'Combien de sucre consomme un adulte français en moyenne ?', ta: 'ஒரு பிரெஞ்சு வயது வந்தவர் சராசரியாக எவ்வளவு சர்க்கரை உட்கொள்கிறார்?', options: ['Autant que la recommandation', 'Deux fois plus que la recommandation', 'Moitié moins'], answer: 1, explanation: '"en consomme en moyenne deux fois plus" = இரண்டு மடங்கு அதிகம்.' },
          { fr: 'Pourquoi dit-on que le sucre est « caché » ?', ta: 'சர்க்கரை "மறைந்திருக்கிறது" என்று ஏன் சொல்கிறார்கள்?', options: ['Il est dans des produits salés', 'Il est interdit', 'Il n’a pas de goût'], answer: 0, explanation: 'தக்காளிச் சாஸ், ரொட்டி, தயார் உணவுகள் போன்ற உப்புப் பொருட்களில் உள்ளது.' },
          { fr: 'Pourquoi les enfants sont-ils particulièrement concernés ?', ta: 'குழந்தைகள் ஏன் குறிப்பாகப் பாதிக்கப்படுகிறார்கள்?', options: ['Ils font moins de sport', 'Beaucoup de produits pour enfants sont très sucrés', 'Ils ne vont pas chez le dentiste'], answer: 1, explanation: 'அவர்களுக்கான பல பொருட்கள் மிகவும் இனிப்பானவை.' },
          { fr: 'Quel conseil les nutritionnistes ne donnent-ils pas ?', ta: 'ஊட்டச்சத்து நிபுணர்கள் எந்த ஆலோசனையைக் கொடுக்கவில்லை?', options: ['Lire les étiquettes', 'Cuisiner soi-même', 'Supprimer complètement les fruits'], answer: 2, explanation: 'லேபிள்களைப் படித்தல், சொந்தமாகச் சமைத்தல், சோடாவுக்குப் பதில் தண்ணீர் — பழங்களை நீக்கச் சொல்லவில்லை.' }
        ]
      },
      {
        title: { fr: 'Une lettre au directeur de l’hôpital', ta: 'மருத்துவமனை இயக்குநருக்கு ஒரு கடிதம்' },
        situation: 'ஓர் உள்ளூர் செய்தித்தாளின் வாசகர் கடிதப் பகுதியில் இந்தக் கடிதம் வெளியிடப்பட்டது.',
        document: {
          kind: 'Courrier des lecteurs',
          title: 'Merci au personnel de nuit',
          paragraphs: [
            'Le mois dernier, ma mère de quatre-vingt-deux ans a été hospitalisée en urgence pendant une semaine. Je voudrais remercier publiquement les infirmières et les aides-soignants de l’équipe de nuit.',
            'Malgré la fatigue et le manque de personnel, ils ont toujours pris le temps de rassurer ma mère, qui ne parle pas bien français. Une infirmière a même utilisé une application de traduction pour lui expliquer son traitement en tamoul.',
            'Je regrette seulement que les familles ne puissent pas rester la nuit auprès des personnes âgées. Pour ma mère, ces nuits seules ont été difficiles.',
            'J’espère que l’hôpital pourra réfléchir à cette question. Kavitha S., Bobigny'
          ]
        },
        questions: [
          { fr: 'Pourquoi Kavitha écrit-elle cette lettre ?', ta: 'கவிதா ஏன் இந்தக் கடிதத்தை எழுதுகிறார்?', options: ['Pour se plaindre de l’hôpital', 'Pour remercier l’équipe de nuit', 'Pour demander un remboursement'], answer: 1, explanation: '"remercier publiquement les infirmières et les aides-soignants de l’équipe de nuit" = இரவுக் குழுவுக்கு நன்றி.' },
          { fr: 'Qu’a fait une infirmière pour aider sa mère ?', ta: 'அவரது தாய்க்கு உதவ ஒரு செவிலியர் என்ன செய்தார்?', options: ['Elle a appelé un interprète', 'Elle a utilisé une application de traduction', 'Elle a appris le tamoul'], answer: 1, explanation: 'மொழிபெயர்ப்புச் செயலி மூலம் சிகிச்சையைத் தமிழில் விளக்கினார்.' },
          { fr: 'Que regrette Kavitha ?', ta: 'கவிதா எதற்கு வருந்துகிறார்?', options: ['Le prix des repas', 'Que les familles ne puissent pas rester la nuit', 'Le manque de médecins le jour'], answer: 1, explanation: 'குடும்பங்கள் இரவில் முதியவர்களுடன் தங்க முடியாதது.' }
        ]
      }
    ]
  },
  pe: {
    tasks: [
      {
        title: { fr: 'Essai : le sport obligatoire au travail ?', ta: 'கட்டுரை: வேலையில் கட்டாய விளையாட்டா?' },
        task: {
          ta: 'ஒரு நிறுவனம் தன் ஊழியர்களுக்கு வேலை நேரத்தில் வாரத்துக்கு ஒரு மணி நேர விளையாட்டைக் கட்டாயமாக்க விரும்புகிறது. நிறுவனத்தின் உள் இதழுக்கு உங்கள் கருத்தை ஒரு கட்டுரையாக எழுதுங்கள்: தலைப்பை அறிமுகப்படுத்துங்கள், நிலைப்பாட்டைச் சொல்லுங்கள், எடுத்துக்காட்டுகளுடன் வாதங்களைக் கொடுங்கள், ஓர் எதிர்வாதத்தைக் குறிப்பிட்டு, முடிவுடன் நிறைவு செய்யுங்கள். குறைந்தது 160 சொற்கள்.',
          fr: 'Votre entreprise veut rendre obligatoire une heure de sport par semaine pendant le temps de travail. Donnez votre opinion dans le journal interne (160 mots minimum).'
        },
        minWords: 160,
        model: {
          paragraphs: [
            'Une heure de sport au travail : bonne idée ou fausse bonne idée ?',
            'La direction propose d’organiser une heure de sport obligatoire chaque semaine, pendant nos horaires de travail. Cette proposition a provoqué beaucoup de discussions entre collègues. Pour ma part, je suis favorable au principe, mais pas à l’obligation.',
            'D’un côté, faire du sport est excellent pour la santé. Beaucoup d’entre nous restent assis huit heures par jour devant un écran, et les douleurs de dos sont fréquentes. Une activité physique régulière réduirait sans doute le stress et les arrêts maladie. De plus, faire du sport ensemble permettrait de mieux connaître les collègues des autres services.',
            'D’un autre côté, chacun a son corps, son âge et ses limites. Certains collègues ont des problèmes de santé ou ne se sentent pas à l’aise devant les autres. Obliger tout le monde risquerait de créer des tensions.',
            'C’est pourquoi je propose que l’entreprise offre cette heure à ceux qui le souhaitent, avec plusieurs activités au choix : marche, yoga ou football. Ainsi, la santé de chacun serait respectée.'
          ],
          ta: 'மாதிரியில்: தலைப்பு, சூழல், நுணுக்கமான நிலைப்பாடு (favorable au principe, mais pas à l’obligation), இரண்டு பக்கங்களும் (D’un côté… D’un autre côté…), conditionnel உடன் விளைவுகள் (réduirait, permettrait, risquerait), ஒரு மாற்று முன்மொழிவுடன் முடிவு.'
        }
      }
    ],
    grid: [
      { ta: 'பணியை மதித்தேன்: கட்டுரை வடிவம், தலைப்பு, குறைந்தது 160 சொற்கள்.', points: 3 },
      { ta: 'உண்மைகளையும் எடுத்துக்காட்டுகளையும் தெளிவாக முன்வைத்தேன்.', points: 4 },
      { ta: 'என் கருத்தை வாதங்களுடனும் ஓர் எதிர்வாதத்துடனும் வெளிப்படுத்தினேன்.', points: 4 },
      { ta: 'உரை ஒழுங்காக உள்ளது: தெளிவான பத்திகளும் பொருத்தமான இணைப்புச் சொற்களும் உள்ளன.', points: 3 },
      { ta: 'உடல்நலம், வேலை தொடர்பான பல்வேறு சொற்களைப் பிழையின்றிப் பயன்படுத்தினேன்.', points: 5 },
      { ta: 'இலக்கணம் சரி: காலங்கள், நிபந்தனை வடிவம், உடன்பாடுகள், எழுத்துக்கூட்டல்.', points: 6 }
    ]
  },
  po: {
    parts: [
      {
        title: { fr: 'Entretien dirigé', ta: 'வழிநடத்தப்பட்ட நேர்காணல்' },
        task: {
          ta: 'தேர்வாளர் உங்கள் உணவுப் பழக்கங்கள், விளையாட்டு, ஓய்வு பற்றிக் கேள்விகள் கேட்கிறார். சுமார் மூன்று நிமிடம், தயாரிப்பு இல்லாமல் பேசுங்கள்.',
          fr: 'Parlez de vos habitudes alimentaires, de vos activités physiques et de la manière dont vous vous détendez.'
        },
        model: [
          { fr: 'À la maison, nous mangeons surtout de la cuisine tamoule : du riz, des légumes et des lentilles.', ta: 'வீட்டில் பெரும்பாலும் தமிழ் உணவு சாப்பிடுகிறோம்: சோறு, காய்கறிகள், பருப்பு.' },
          { fr: 'Depuis que je vis en France, j’ai découvert les fromages, mais j’en mange peu.', ta: 'பிரான்சில் வாழத் தொடங்கியதிலிருந்து பாலாடைக்கட்டிகளைக் கண்டுபிடித்தேன், ஆனால் குறைவாகவே சாப்பிடுகிறேன்.' },
          { fr: 'Mon travail est très physique, alors je ne fais pas d’autre sport pendant la semaine.', ta: 'என் வேலை உடல் உழைப்பு அதிகம், அதனால் வாரத்தில் வேறு விளையாட்டு செய்வதில்லை.' },
          { fr: 'Pour me détendre, j’écoute de la musique et je joue au cricket avec mes amis le dimanche.', ta: 'ஓய்வெடுக்க இசை கேட்கிறேன், ஞாயிறன்று நண்பர்களுடன் கிரிக்கெட் விளையாடுகிறேன்.' }
        ]
      },
      {
        title: { fr: 'Exercice en interaction', ta: 'உரையாடல் பயிற்சி' },
        task: {
          ta: 'உங்கள் நண்பர் தினமும் மிகவும் களைப்பாக இருக்கிறார், மோசமாகச் சாப்பிடுகிறார், விளையாட்டு செய்வதில்லை. தேர்வாளர் அந்த நண்பர். அவரது பழக்கங்களை மாற்றச் சம்மதிக்க வையுங்கள். அவர் பல சாக்குப்போக்குகள் சொல்வார்.',
          fr: 'Votre ami est toujours fatigué, mange mal et ne fait pas de sport. Vous essayez de le convaincre de changer ses habitudes.'
        },
        dialogue: [
          { who: 'examiner', fr: 'Salut… Excuse-moi, je suis crevé, j’ai encore mal dormi.', ta: 'வணக்கம்… மன்னித்துக்கொள், மிகவும் களைப்பாக இருக்கிறேன், மீண்டும் சரியாகத் தூங்கவில்லை.' },
          { who: 'learner', ta: 'கவலையைத் தெரிவித்து, என்ன நடக்கிறது என்று கேளுங்கள்.', example: { fr: 'Encore ? Ça fait plusieurs semaines que tu es fatigué. Qu’est-ce qui se passe ?', ta: 'மீண்டுமா? பல வாரங்களாக நீ களைப்பாக இருக்கிறாய். என்ன நடக்கிறது?' } },
          { who: 'examiner', fr: 'Je travaille beaucoup, je mange vite, souvent des pizzas, et le soir je regarde des séries jusqu’à deux heures.', ta: 'நிறைய வேலை செய்கிறேன், வேகமாகச் சாப்பிடுகிறேன், பெரும்பாலும் பீட்சா, இரவில் இரண்டு மணி வரை தொடர்கள் பார்க்கிறேன்.' },
          { who: 'learner', ta: 'பிரச்சினைக்கான காரணத்தைச் சுட்டிக்காட்டி, ஓர் ஆலோசனை கொடுங்கள்.', example: { fr: 'Je pense que c’est pour ça que tu es fatigué. Tu devrais te coucher plus tôt, au moins en semaine.', ta: 'அதனால்தான் நீ களைப்பாக இருக்கிறாய் என்று நினைக்கிறேன். குறைந்தது வார நாட்களில் சீக்கிரம் தூங்க வேண்டும்.' } },
          { who: 'examiner', fr: 'Oui, mais les séries, c’est mon seul moment de détente !', ta: 'ஆம், ஆனால் தொடர்கள்தான் என் ஒரே ஓய்வு நேரம்!' },
          { who: 'learner', ta: 'அவரைப் புரிந்துகொண்டு, வேறு ஓய்வு முறையை முன்மொழியுங்கள்.', example: { fr: 'Je comprends, mais tu pourrais te détendre autrement. Pourquoi ne pas venir marcher avec moi le soir, après le travail ?', ta: 'புரிகிறது, ஆனால் வேறு விதமாக ஓய்வெடுக்கலாம். வேலைக்குப் பிறகு மாலையில் என்னுடன் நடக்க வரலாமே?' } },
          { who: 'examiner', fr: 'Marcher ? Je n’ai pas le temps, et puis je déteste le sport.', ta: 'நடப்பதா? எனக்கு நேரமில்லை, மேலும் விளையாட்டு எனக்குப் பிடிக்காது.' },
          { who: 'learner', ta: 'ஒரு சிறிய, எளிய சமரசத்தை முன்மொழியுங்கள்.', example: { fr: 'Ce n’est pas vraiment du sport, juste vingt minutes. On essaie deux fois cette semaine, et si tu n’aimes pas, on arrête.', ta: 'இது உண்மையில் விளையாட்டு இல்லை, வெறும் இருபது நிமிடம். இந்த வாரம் இரண்டு முறை முயற்சி செய்வோம், பிடிக்காவிட்டால் நிறுத்திவிடலாம்.' } },
          { who: 'examiner', fr: 'Bon… d’accord, on essaie mercredi.', ta: 'சரி… புதன்கிழமை முயற்சி செய்வோம்.' }
        ],
        model: [
          { fr: 'Ça fait plusieurs semaines que tu es fatigué, je m’inquiète pour toi.', ta: 'பல வாரங்களாக நீ களைப்பாக இருக்கிறாய், உன்னைப் பற்றிக் கவலைப்படுகிறேன்.' },
          { fr: 'Tu devrais te coucher plus tôt et manger plus de légumes.', ta: 'நீ சீக்கிரம் தூங்கி, அதிகக் காய்கறிகள் சாப்பிட வேண்டும்.' },
          { fr: 'Je comprends que tu aies besoin de te détendre.', ta: 'உனக்கு ஓய்வு தேவை என்பது புரிகிறது.' },
          { fr: 'Pourquoi ne pas marcher vingt minutes avec moi après le travail ?', ta: 'வேலைக்குப் பிறகு என்னுடன் இருபது நிமிடம் நடக்கலாமே?' },
          { fr: 'On essaie cette semaine, et on voit si ça t’aide.', ta: 'இந்த வாரம் முயற்சி செய்வோம், உனக்கு உதவுகிறதா என்று பார்ப்போம்.' }
        ]
      },
      {
        title: { fr: 'Expression d’un point de vue', ta: 'ஒரு கருத்தை முன்வைத்தல்' },
        task: {
          ta: 'கீழே உள்ள சிறு ஆவணத்தைப் படியுங்கள் (பத்து நிமிடத் தயாரிப்பு). அதன் தலைப்பை அறிமுகப்படுத்தி, உங்கள் கருத்தை வாதங்களுடனும் எடுத்துக்காட்டுகளுடனும் சுமார் மூன்று நிமிடம் முன்வையுங்கள். பிறகு தேர்வாளர் சில கேள்விகள் கேட்பார்.',
          fr: 'Lisez le document, dégagez le thème et présentez votre opinion de manière argumentée.'
        },
        cues: ['« Plusieurs villes ont décidé de supprimer les distributeurs de boissons sucrées et de friandises dans les écoles et les hôpitaux. Les parents sont plutôt satisfaits, mais certains élèves parlent d’une atteinte à leur liberté. »'],
        model: [
          { fr: 'Ce document présente une décision de certaines villes : retirer les distributeurs de sucreries dans les écoles et les hôpitaux.', ta: 'இந்த ஆவணம் சில நகரங்களின் ஒரு முடிவை முன்வைக்கிறது: பள்ளிகளிலும் மருத்துவமனைகளிலும் இனிப்புப் பண்டங்கள் விற்கும் இயந்திரங்களை அகற்றுதல்.' },
          { fr: 'Je trouve que c’est une décision logique, surtout dans un hôpital, qui doit donner l’exemple.', ta: 'இது தர்க்கரீதியான முடிவு என்று நினைக்கிறேன், குறிப்பாக முன்மாதிரியாக இருக்க வேண்டிய மருத்துவமனையில்.' },
          { fr: 'À l’école, les enfants achètent souvent des bonbons au lieu de manger un vrai goûter.', ta: 'பள்ளியில், குழந்தைகள் உண்மையான சிற்றுண்டிக்குப் பதிலாக அடிக்கடி மிட்டாய்கள் வாங்குகிறார்கள்.' },
          { fr: 'Cependant, je comprends les élèves : interdire ne suffit pas, il faut aussi expliquer.', ta: 'இருப்பினும், மாணவர்களைப் புரிந்துகொள்கிறேன்: தடை செய்வது போதாது, விளக்கவும் வேண்டும்.' },
          { fr: 'On pourrait remplacer ces distributeurs par des machines qui vendent des fruits et de l’eau.', ta: 'இந்த இயந்திரங்களுக்குப் பதிலாகப் பழங்களும் தண்ணீரும் விற்கும் இயந்திரங்களை வைக்கலாம்.' },
          { fr: 'Pour conclure, je suis pour cette mesure, à condition qu’elle soit accompagnée d’une vraie éducation à la nutrition.', ta: 'முடிவாக, இந்த நடவடிக்கையை ஆதரிக்கிறேன், அதனுடன் உண்மையான ஊட்டச்சத்துக் கல்வியும் இருந்தால்.' }
        ]
      }
    ],
    grid: [
      { ta: 'நேர்காணலில் என் பழக்கங்களை விவரங்களுடனும் எடுத்துக்காட்டுகளுடனும் பேசினேன்.', points: 3 },
      { ta: 'உரையாடல் பயிற்சியில் நண்பரைச் சம்மதிக்க வைக்க வாதங்களைப் பயன்படுத்தி ஒரு சமரசத்துக்கு வந்தேன்.', points: 5 },
      { ta: 'ஆவணத்தின் தலைப்பைத் தெளிவாக அறிமுகப்படுத்தினேன்.', points: 4 },
      { ta: 'என் கருத்தை வாதங்கள், எடுத்துக்காட்டுகள், ஒரு எதிர்வாதத்துடன் ஒழுங்காக முன்வைத்தேன்.', points: 5 },
      { ta: 'தலைப்புகளுக்கு ஏற்ற பல்வேறு சொற்களைப் பயன்படுத்தினேன்.', points: 3 },
      { ta: 'இலக்கணமும் உச்சரிப்பும் போதுமான அளவு சரி, பேச்சு தடையின்றி ஓடியது.', points: 5 }
    ]
  }
};

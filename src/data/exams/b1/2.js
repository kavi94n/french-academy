// Examen blanc B1 n° 2 « type DELF ». BROUILLON : à faire relire par un enseignant de FLE tamoulophone.
// Sujet ORIGINAL rédigé pour l'application, pas un sujet officiel. Format : voir ../../exam-catalog.js.
export default {
  id: 2,
  title: { fr: 'Consommer autrement', ta: 'வேறு விதமாக நுகர்தல்' },
  intro: 'இந்த இரண்டாவது மாதிரித் தேர்வு சுற்றுச்சூழல், நுகர்வுப் பழக்கங்கள், கழிவுகள் ஆகிய தலைப்புகளைச் சுற்றி அமைந்துள்ளது. நான்கு பகுதிகள்: வானொலி நிகழ்ச்சிகளையும் உரையாடல்களையும் கேட்டல், கட்டுரைகளைப் படித்தல், வாதங்களுடன் ஒரு கருத்துக் கட்டுரை எழுதுதல், பேசிக் கலந்துரையாடுதல்.',
  co: {
    exercises: [
      {
        title: { fr: 'Un message du service des déchets', ta: 'கழிவு மேலாண்மைச் சேவையின் செய்தி' },
        situation: 'நகராட்சியின் கழிவு மேலாண்மைச் சேவையிலிருந்து உங்கள் தொலைபேசியில் ஒரு செய்தி வந்துள்ளது.',
        sound: 'telephone',
        voices: { 'L’agent': 'm' },
        lines: [
          { who: 'L’agent', fr: 'Bonjour, ici le service des déchets de la mairie. Vous avez demandé un composteur pour votre jardin : il est disponible.', ta: 'வணக்கம், நகராட்சியின் கழிவுச் சேவை பேசுகிறது. உங்கள் தோட்டத்துக்கு ஒரு உரக்குழிப் பெட்டி கேட்டிருந்தீர்கள்: அது தயாராக உள்ளது.' },
          { who: 'L’agent', fr: 'Vous pouvez venir le chercher au centre technique, rue des Lilas, le mercredi ou le samedi matin. Il est gratuit, mais vous devez suivre une courte formation d’une heure sur place.', ta: 'லீலா தெருவில் உள்ள தொழில்நுட்ப மையத்தில் புதன் அல்லது சனி காலை வந்து பெற்றுக்கொள்ளலாம். அது இலவசம், ஆனால் அங்கே ஒரு மணி நேரச் சிறு பயிற்சியில் கலந்துகொள்ள வேண்டும்.' },
          { who: 'L’agent', fr: 'Pensez à apporter un justificatif de domicile. Merci et à bientôt.', ta: 'முகவரிச் சான்று ஒன்றைக் கொண்டு வர நினைவில் கொள்ளுங்கள். நன்றி.' }
        ],
        questions: [
          { fr: 'Qu’est-ce que la personne a demandé ?', ta: 'அந்த நபர் என்ன கேட்டிருந்தார்?', options: ['Une nouvelle poubelle', 'Un composteur', 'Un ramassage des encombrants'], answer: 1, explanation: '"Vous avez demandé un composteur" = உரக்குழிப் பெட்டி கேட்டிருந்தார்.' },
          { fr: 'Quelle est la condition pour l’obtenir ?', ta: 'அதைப் பெற என்ன நிபந்தனை?', options: ['Payer dix euros', 'Suivre une formation d’une heure', 'Avoir un grand jardin'], answer: 1, explanation: 'அது இலவசம், ஆனால் "suivre une courte formation d’une heure" = ஒரு மணி நேரப் பயிற்சி கட்டாயம்.' },
          { fr: 'Quel document faut-il apporter ?', ta: 'எந்த ஆவணம் கொண்டு வர வேண்டும்?', options: ['Un justificatif de domicile', 'Un passeport', 'Une facture d’électricité payée'], answer: 0, explanation: '"un justificatif de domicile" = முகவரிச் சான்று.' }
        ]
      },
      {
        title: { fr: 'Faut-il acheter neuf ?', ta: 'புதியதுதான் வாங்க வேண்டுமா?' },
        situation: 'இரண்டு சக ஊழியர்கள், கிளாராவும் மெஹ்தியும், ஓய்வறையில் ஒரு தொலைபேசி வாங்குவது பற்றிப் பேசுகிறார்கள்.',
        sound: 'salle',
        voices: { Clara: 'f', Mehdi: 'm' },
        lines: [
          { who: 'Mehdi', fr: 'Mon téléphone est tombé par terre, l’écran est cassé. Je crois que je vais en acheter un nouveau.', ta: 'என் தொலைபேசி கீழே விழுந்துவிட்டது, திரை உடைந்துவிட்டது. புதியது ஒன்று வாங்கப் போகிறேன் என்று நினைக்கிறேன்.' },
          { who: 'Clara', fr: 'Tu as pensé à le faire réparer ? Un écran, ça coûte environ quatre-vingts euros.', ta: 'அதைப் பழுது பார்க்க யோசித்தாயா? ஒரு திரைக்கு ஏறக்குறைய எண்பது யூரோ ஆகும்.' },
          { who: 'Mehdi', fr: 'Oui, mais il a déjà quatre ans, la batterie ne tient plus la journée.', ta: 'ஆம், ஆனால் அதற்கு ஏற்கெனவே நான்கு வயது, மின்கலம் நாள் முழுவதும் தாங்குவதில்லை.' },
          { who: 'Clara', fr: 'Alors achète un téléphone reconditionné. Moi, j’ai acheté le mien deux fois moins cher qu’un neuf, avec une garantie d’un an. Il marche parfaitement.', ta: 'அப்படியானால் புதுப்பிக்கப்பட்ட தொலைபேசி வாங்கு. நான் என்னுடையதைப் புதியதைவிடப் பாதி விலையில், ஓராண்டு உத்தரவாதத்துடன் வாங்கினேன். அது சிறப்பாக வேலை செய்கிறது.' },
          { who: 'Mehdi', fr: 'Tu as raison, et c’est mieux pour la planète. Tu m’envoies l’adresse du site ?', ta: 'நீ சொல்வது சரி, அது பூமிக்கும் நல்லது. அந்த இணையதள முகவரியை எனக்கு அனுப்புகிறாயா?' }
        ],
        questions: [
          { fr: 'Quel est le problème de Mehdi ?', ta: 'மெஹ்தியின் பிரச்சினை என்ன?', options: ['Il a perdu son téléphone', 'L’écran de son téléphone est cassé', 'Il n’a plus de forfait'], answer: 1, explanation: '"l’écran est cassé" = திரை உடைந்துவிட்டது.' },
          { fr: 'Pourquoi Mehdi hésite-t-il à le faire réparer ?', ta: 'அதைப் பழுதுபார்க்க மெஹ்தி ஏன் தயங்குகிறான்?', options: ['La réparation est trop chère', 'Le téléphone est vieux et la batterie est faible', 'Il n’y a pas de réparateur près de chez lui'], answer: 1, explanation: 'தொலைபேசிக்கு நான்கு வயது, மின்கலம் நாள் முழுவதும் தாங்குவதில்லை.' },
          { fr: 'Que conseille Clara ?', ta: 'கிளாரா என்ன ஆலோசனை சொல்கிறாள்?', options: ['Acheter un téléphone reconditionné', 'Attendre les soldes', 'Ne plus utiliser de téléphone'], answer: 0, explanation: '"achète un téléphone reconditionné" = புதுப்பிக்கப்பட்ட தொலைபேசி.' },
          { fr: 'Quels avantages Clara cite-t-elle ?', ta: 'கிளாரா என்ன நன்மைகளைக் குறிப்பிடுகிறாள்?', options: ['Il est plus rapide et plus léger', 'Il est deux fois moins cher et garanti un an', 'Il est livré le jour même'], answer: 1, explanation: '"deux fois moins cher qu’un neuf, avec une garantie d’un an" = பாதி விலை, ஓராண்டு உத்தரவாதம்.' }
        ]
      },
      {
        title: { fr: 'Interview : une épicerie sans emballage', ta: 'நேர்காணல்: பொதியில்லாக் கடை' },
        situation: 'வானொலியில், ஒரு பத்திரிகையாளர் பொதியில்லாப் பொருட்களை விற்கும் கடையைத் திறந்த ஒருவரை நேர்காணல் செய்கிறார்.',
        sound: 'radio',
        voices: { 'La journaliste': 'f', Karthik: 'm' },
        lines: [
          { who: 'La journaliste', fr: 'Karthik, vous avez ouvert il y a deux ans une épicerie où tout est vendu sans emballage. D’où vient cette idée ?', ta: 'கார்த்திக், இரண்டு ஆண்டுகளுக்கு முன் எல்லாம் பொதியில்லாமல் விற்கப்படும் ஒரு கடையைத் திறந்தீர்கள். இந்த எண்ணம் எங்கிருந்து வந்தது?' },
          { who: 'Karthik', fr: 'Quand j’étais petit, à Madurai, ma grand-mère allait au marché avec ses propres sacs et ses boîtes. Ici, j’étais choqué par la quantité de plastique qu’on jette chaque semaine.', ta: 'நான் சிறுவனாக இருந்தபோது, மதுரையில், என் பாட்டி தன் சொந்தப் பைகளுடனும் பெட்டிகளுடனும் சந்தைக்குப் போவார். இங்கே, ஒவ்வொரு வாரமும் தூக்கி எறியப்படும் பிளாஸ்டிக்கின் அளவு என்னை அதிர்ச்சியடையச் செய்தது.' },
          { who: 'La journaliste', fr: 'Et les clients suivent ?', ta: 'வாடிக்கையாளர்கள் வருகிறார்களா?' },
          { who: 'Karthik', fr: 'Au début, c’était difficile : les gens pensaient que c’était plus cher. En réalité, on achète seulement la quantité dont on a besoin, donc on gaspille moins. Aujourd’hui, j’ai environ trois cents clients réguliers.', ta: 'தொடக்கத்தில் கடினமாக இருந்தது: அது விலை அதிகம் என்று மக்கள் நினைத்தார்கள். உண்மையில், தேவையான அளவு மட்டுமே வாங்குவதால் குறைவாக வீணாகிறது. இன்று சுமார் முந்நூறு நிரந்தர வாடிக்கையாளர்கள் உள்ளனர்.' },
          { who: 'Karthik', fr: 'Mon prochain projet, c’est de proposer des ateliers pour apprendre à fabriquer ses propres produits ménagers.', ta: 'என் அடுத்த திட்டம், சொந்த வீட்டுச் சுத்தப் பொருட்களைத் தயாரிக்கக் கற்றுக்கொள்ளப் பட்டறைகள் நடத்துவது.' }
        ],
        questions: [
          { fr: 'Qu’est-ce qui a inspiré Karthik ?', ta: 'கார்த்திக்கிற்கு எது ஊக்கம் அளித்தது?', options: ['Un voyage en Allemagne', 'Les habitudes de sa grand-mère', 'Un reportage à la télévision'], answer: 1, explanation: 'பாட்டி தன் சொந்தப் பைகளுடனும் பெட்டிகளுடனும் சந்தைக்குப் போனது அவருக்கு ஊக்கம் தந்தது.' },
          { fr: 'Qu’est-ce qui l’a choqué en France ?', ta: 'பிரான்சில் எது அவரை அதிர்ச்சியடையச் செய்தது?', options: ['Les prix élevés', 'La quantité de plastique jetée', 'Le manque de marchés'], answer: 1, explanation: '"la quantité de plastique qu’on jette" = தூக்கி எறியப்படும் பிளாஸ்டிக்கின் அளவு.' },
          { fr: 'Pourquoi les clients hésitaient-ils au début ?', ta: 'தொடக்கத்தில் வாடிக்கையாளர்கள் ஏன் தயங்கினார்கள்?', options: ['Ils pensaient que c’était plus cher', 'La boutique était trop loin', 'Il y avait peu de produits'], answer: 0, explanation: '"les gens pensaient que c’était plus cher" = விலை அதிகம் என்று நினைத்தார்கள்.' },
          { fr: 'Quel est son prochain projet ?', ta: 'அவரது அடுத்த திட்டம் என்ன?', options: ['Ouvrir un deuxième magasin', 'Vendre sur internet', 'Organiser des ateliers de fabrication de produits ménagers'], answer: 2, explanation: 'சொந்த வீட்டுச் சுத்தப் பொருட்களைத் தயாரிக்கப் பட்டறைகள் நடத்துவது.' }
        ]
      },
      {
        title: { fr: 'Flash info : la canicule', ta: 'செய்திச் சுருக்கம்: கடும் வெப்பம்' },
        situation: 'வானொலியில் ஒரு செய்திச் சுருக்கத்தைக் கேட்கிறீர்கள்.',
        sound: 'radio',
        voices: { 'La présentatrice': 'f2' },
        lines: [
          { who: 'La présentatrice', fr: 'Une vague de chaleur touche le sud du pays depuis trois jours, avec des températures qui dépassent quarante degrés. Les autorités ont déclenché l’alerte rouge dans quatre départements.', ta: 'மூன்று நாட்களாக நாட்டின் தெற்குப் பகுதியை ஒரு வெப்ப அலை தாக்குகிறது, வெப்பநிலை நாற்பது பாகையைத் தாண்டுகிறது. நான்கு மாவட்டங்களில் அதிகாரிகள் சிவப்பு எச்சரிக்கை விடுத்துள்ளனர்.' },
          { who: 'La présentatrice', fr: 'Les écoles fermeront à midi jusqu’à vendredi, et les piscines municipales resteront ouvertes plus tard le soir.', ta: 'வெள்ளி வரை பள்ளிகள் மதியம் மூடப்படும், நகர நீச்சல் குளங்கள் மாலையில் கூடுதல் நேரம் திறந்திருக்கும்.' },
          { who: 'La présentatrice', fr: 'Les médecins rappellent de boire régulièrement et de prendre des nouvelles des personnes âgées qui vivent seules.', ta: 'தொடர்ந்து தண்ணீர் குடிக்கவும், தனியாக வாழும் முதியவர்களின் நலத்தைக் கேட்டறியவும் மருத்துவர்கள் நினைவூட்டுகிறார்கள்.' }
        ],
        questions: [
          { fr: 'Depuis combien de temps dure la vague de chaleur ?', ta: 'வெப்ப அலை எவ்வளவு காலமாக நீடிக்கிறது?', options: ['Depuis trois jours', 'Depuis une semaine', 'Depuis hier'], answer: 0, explanation: '"depuis trois jours" = மூன்று நாட்களாக.' },
          { fr: 'Quelle mesure concerne les écoles ?', ta: 'பள்ளிகள் தொடர்பான நடவடிக்கை என்ன?', options: ['Elles sont fermées toute la semaine', 'Elles ferment à midi jusqu’à vendredi', 'Elles ouvrent plus tôt le matin'], answer: 1, explanation: '"Les écoles fermeront à midi jusqu’à vendredi" = வெள்ளி வரை மதியம் மூடப்படும்.' },
          { fr: 'Que recommandent les médecins ?', ta: 'மருத்துவர்கள் என்ன பரிந்துரைக்கிறார்கள்?', options: ['Rester à la piscine', 'Boire souvent et s’occuper des personnes âgées seules', 'Ne pas sortir de chez soi pendant une semaine'], answer: 1, explanation: 'தொடர்ந்து குடிக்கவும், தனியாக வாழும் முதியவர்களைப் பற்றிக் கேட்டறியவும்.' }
        ]
      }
    ]
  },
  ce: {
    exercises: [
      {
        title: { fr: 'Choisir une association', ta: 'ஒரு சங்கத்தைத் தேர்ந்தெடுத்தல்' },
        situation: 'தீபா சுற்றுச்சூழல் தொடர்பான ஒரு சங்கத்தில் தன்னார்வலராகச் சேர விரும்புகிறாள். அவள் சனிக்கிழமை காலைகளில் மட்டுமே சுதந்திரமாக இருக்கிறாள், வெளியில் வேலை செய்ய விரும்புகிறாள், குழந்தைகளுடன் வேலை செய்ய விருப்பமில்லை. நான்கு அறிவிப்புகளைப் படியுங்கள்.',
        document: {
          kind: 'Annonces',
          title: 'Devenez bénévole !',
          paragraphs: [
            'A. Les Jardins partagés — Aidez-nous à cultiver nos potagers en plein air. Rendez-vous le samedi de 9 h à 12 h. Aucune expérience nécessaire.',
            'B. Planète Junior — Animez des ateliers sur le recyclage pour les enfants de 6 à 10 ans, le mercredi après-midi.',
            'C. Repair Café — Vous savez réparer des objets ? Rejoignez notre équipe, le premier dimanche du mois, dans la salle municipale.',
            'D. Rivière propre — Participez au nettoyage des berges de la Marne, un samedi matin sur deux. Gants et sacs fournis.'
          ]
        },
        questions: [
          { fr: 'Quelles associations correspondent aux horaires de Deepa ?', ta: 'தீபாவின் நேரத்துக்கு எந்தச் சங்கங்கள் பொருந்துகின்றன?', options: ['A et D', 'B et C', 'C et D'], answer: 0, explanation: 'A (சனி காலை 9–12) மற்றும் D (இரண்டு வாரத்துக்கு ஒரு சனி காலை) மட்டுமே சனி காலையில் உள்ளன.' },
          { fr: 'Pourquoi l’annonce B ne convient-elle pas à Deepa ?', ta: 'B அறிவிப்பு தீபாவுக்கு ஏன் பொருந்தவில்லை?', options: ['Elle demande une expérience', 'Elle concerne des enfants et le mercredi', 'Elle est payante'], answer: 1, explanation: 'B குழந்தைகளுடன், புதன் மதியம் — தீபாவுக்கு இரண்டுமே பொருந்தவில்லை.' },
          { fr: 'Qu’est-ce que l’association D fournit aux bénévoles ?', ta: 'D சங்கம் தன்னார்வலர்களுக்கு என்ன வழங்குகிறது?', options: ['Un repas', 'Des gants et des sacs', 'Un transport'], answer: 1, explanation: '"Gants et sacs fournis" = கையுறைகளும் பைகளும் வழங்கப்படும்.' }
        ]
      },
      {
        title: { fr: 'La mode jetable', ta: 'தூக்கி எறியும் நாகரிக ஆடைகள்' },
        situation: 'ஒரு இதழில் ஆடைத் தொழில் பற்றிய இந்தக் கட்டுரையைப் படிக்கிறீர்கள்.',
        document: {
          kind: 'Article',
          title: 'Vêtements : achetons-nous trop ?',
          paragraphs: [
            'En vingt ans, le nombre de vêtements achetés par personne a presque doublé en Europe. Pourtant, nous les portons beaucoup moins longtemps : un tee-shirt est souvent jeté après une dizaine d’utilisations seulement.',
            'Cette « mode rapide » a un coût caché. Pour fabriquer un seul jean, il faut plusieurs milliers de litres d’eau, et les usines se trouvent souvent dans des pays où les ouvriers sont mal payés.',
            'Face à ce constat, de nouvelles habitudes apparaissent. Les boutiques de seconde main attirent de plus en plus de jeunes, et certaines marques proposent désormais de réparer gratuitement leurs vêtements.',
            'Pour les spécialistes, la solution n’est pas d’arrêter d’acheter, mais d’acheter mieux : des vêtements de qualité, que l’on garde plusieurs années.'
          ]
        },
        questions: [
          { fr: 'Selon l’article, comment nos habitudes ont-elles changé en vingt ans ?', ta: 'கட்டுரையின்படி, இருபது ஆண்டுகளில் நம் பழக்கங்கள் எப்படி மாறியுள்ளன?', options: ['Nous achetons moins de vêtements', 'Nous achetons presque deux fois plus de vêtements', 'Nous gardons nos vêtements plus longtemps'], answer: 1, explanation: '"a presque doublé" = ஏறக்குறைய இரட்டிப்பாகியுள்ளது.' },
          { fr: 'Quel « coût caché » l’article mentionne-t-il ?', ta: 'கட்டுரை எந்த "மறைந்த விலை"யைக் குறிப்பிடுகிறது?', options: ['La consommation d’eau et les bas salaires', 'Le prix des magasins', 'Les frais de livraison'], answer: 0, explanation: 'ஒரு ஜீன்ஸுக்குப் பல ஆயிரம் லிட்டர் தண்ணீர், தொழிலாளர்களுக்குக் குறைந்த ஊதியம்.' },
          { fr: 'Quelle nouvelle habitude est citée ?', ta: 'எந்தப் புதிய பழக்கம் குறிப்பிடப்படுகிறது?', options: ['Louer des vêtements pour un mois', 'Acheter des vêtements de seconde main', 'Fabriquer ses vêtements soi-même'], answer: 1, explanation: '"Les boutiques de seconde main attirent de plus en plus de jeunes" = பயன்படுத்திய ஆடைக் கடைகள்.' },
          { fr: 'Que proposent certaines marques ?', ta: 'சில நிறுவனங்கள் என்ன வழங்குகின்றன?', options: ['Des réductions pour les étudiants', 'La réparation gratuite de leurs vêtements', 'Un vêtement offert pour un vêtement rendu'], answer: 1, explanation: '"réparer gratuitement leurs vêtements" = ஆடைகளை இலவசமாகப் பழுதுபார்த்தல்.' },
          { fr: 'Quelle est la conclusion des spécialistes ?', ta: 'நிபுணர்களின் முடிவு என்ன?', options: ['Il faut arrêter d’acheter des vêtements', 'Il faut acheter mieux et garder plus longtemps', 'Il faut acheter seulement en ligne'], answer: 1, explanation: '"acheter mieux… que l’on garde plusieurs années" = தரமானதை வாங்கிப் பல ஆண்டுகள் வைத்திருத்தல்.' }
        ]
      },
      {
        title: { fr: 'Le tri dans la résidence', ta: 'குடியிருப்பில் கழிவுப் பிரிப்பு' },
        situation: 'உங்கள் குடியிருப்பின் நிர்வாகம் அனைத்துக் குடியிருப்பாளர்களுக்கும் இந்தக் கடிதத்தை அனுப்பியுள்ளது.',
        document: {
          kind: 'Lettre',
          title: 'Nouvelles règles de tri à partir du 1er janvier',
          paragraphs: [
            'Madame, Monsieur, à partir du 1er janvier, tous les emballages en plastique, en métal et en carton iront dans le bac jaune, même les pots de yaourt et les films plastiques.',
            'Les restes de repas devront être déposés dans les nouveaux bacs marron installés près du local vélos. Ils seront transformés en compost pour les espaces verts de la ville.',
            'Le verre continue d’aller dans les conteneurs situés à l’entrée de la rue. Nous avons constaté que des sacs sont régulièrement laissés à côté des bacs : nous vous rappelons que c’est interdit et que les frais de nettoyage seront partagés entre tous les locataires.',
            'Une réunion d’information aura lieu le 12 décembre à 19 h dans le hall. Le syndic'
          ]
        },
        questions: [
          { fr: 'Où faudra-t-il mettre un pot de yaourt ?', ta: 'தயிர்க் குவளையை எங்கே போட வேண்டும்?', options: ['Dans le bac jaune', 'Dans le bac marron', 'Dans le conteneur à verre'], answer: 0, explanation: '"même les pots de yaourt" → மஞ்சள் தொட்டி.' },
          { fr: 'Que deviendront les restes de repas ?', ta: 'உணவு மீதங்கள் என்ன ஆகும்?', options: ['Ils seront brûlés', 'Ils seront transformés en compost', 'Ils seront donnés aux animaux'], answer: 1, explanation: '"Ils seront transformés en compost" = உரமாக மாற்றப்படும்.' },
          { fr: 'Quel problème le syndic signale-t-il ?', ta: 'நிர்வாகம் எந்தப் பிரச்சினையைச் சுட்டிக்காட்டுகிறது?', options: ['Les bacs sont trop petits', 'Des sacs sont laissés à côté des bacs', 'Le local vélos est fermé'], answer: 1, explanation: '"des sacs sont régulièrement laissés à côté des bacs" = தொட்டிகளுக்கு அருகில் பைகள் விடப்படுகின்றன; சுத்தம் செய்யும் செலவு அனைவருக்கும் பகிரப்படும்.' }
        ]
      }
    ]
  },
  pe: {
    tasks: [
      {
        title: { fr: 'Essai : interdire les objets en plastique', ta: 'கட்டுரை: பிளாஸ்டிக் பொருட்களுக்குத் தடை' },
        task: {
          ta: 'ஓர் இணையதள விவாதக் களம் கேட்கிறது: "ஒருமுறை பயன்படுத்தித் தூக்கி எறியும் எல்லாப் பிளாஸ்டிக் பொருட்களையும் தடை செய்ய வேண்டுமா?" உங்கள் கருத்தை ஒரு கட்டுரையாக எழுதுங்கள்: தலைப்பை அறிமுகப்படுத்துங்கள், உங்கள் நிலைப்பாட்டைச் சொல்லுங்கள், எடுத்துக்காட்டுகளுடன் வாதங்களைக் கொடுங்கள், ஓர் எதிர்வாதத்தையும் குறிப்பிட்டு, முடிவுடன் நிறைவு செய்யுங்கள். குறைந்தது 160 சொற்கள்.',
          fr: 'Un forum en ligne demande : « Faut-il interdire tous les objets en plastique jetables ? » Donnez votre opinion de façon argumentée et illustrée d’exemples (160 mots minimum).'
        },
        minWords: 160,
        model: {
          paragraphs: [
            'Le plastique jetable : faut-il tout interdire ?',
            'Chaque jour, nous utilisons des sacs, des bouteilles et des couverts en plastique pendant quelques minutes, puis nous les jetons. Certains pays ont déjà interdit une partie de ces objets. Selon moi, il faudrait aller plus loin.',
            'Premièrement, ces objets polluent pendant des centaines d’années. On en retrouve dans les rivières, dans la mer et même dans les poissons que nous mangeons. Deuxièmement, il existe déjà des solutions simples : une gourde, un sac en tissu ou une boîte réutilisable. Dans mon quartier, la boulangerie accepte que les clients apportent leur propre sac, et personne ne s’en plaint.',
            'Il est vrai que certains objets restent utiles, par exemple dans les hôpitaux, où le matériel jetable protège les malades. De plus, les petits commerçants auraient besoin de temps et d’aide pour changer leurs habitudes. C’est pourquoi l’interdiction devrait être progressive et prévoir des exceptions.',
            'En conclusion, interdire le plastique jetable n’est pas une contrainte inutile : c’est une manière de protéger notre santé et celle des générations futures.'
          ],
          ta: 'மாதிரியில்: தலைப்பு, அறிமுகம், நிலைப்பாடு (Selon moi, il faudrait…), எண்ணிட்ட வாதங்கள் (Premièrement, Deuxièmement), தனிப்பட்ட எடுத்துக்காட்டு, எதிர்வாதம் (Il est vrai que…), சமரசத் தீர்வு (C’est pourquoi…), முடிவு. Conditionnel கவனியுங்கள்: il faudrait, auraient besoin, devrait.'
        }
      }
    ],
    grid: [
      { ta: 'பணியை மதித்தேன்: கட்டுரை வடிவம், தலைப்பு, குறைந்தது 160 சொற்கள்.', points: 3 },
      { ta: 'உண்மைகளையும் எடுத்துக்காட்டுகளையும் தெளிவாக முன்வைத்தேன்.', points: 4 },
      { ta: 'என் கருத்தை வாதங்களுடனும் ஓர் எதிர்வாதத்துடனும் வெளிப்படுத்தினேன்.', points: 4 },
      { ta: 'உரை ஒழுங்காக உள்ளது: தெளிவான பத்திகளும் பொருத்தமான இணைப்புச் சொற்களும் உள்ளன.', points: 3 },
      { ta: 'சுற்றுச்சூழல் தொடர்பான பல்வேறு சொற்களைப் பிழையின்றிப் பயன்படுத்தினேன்.', points: 5 },
      { ta: 'இலக்கணம் சரி: காலங்கள், நிபந்தனை வடிவம், உடன்பாடுகள், எழுத்துக்கூட்டல்.', points: 6 }
    ]
  },
  po: {
    parts: [
      {
        title: { fr: 'Entretien dirigé', ta: 'வழிநடத்தப்பட்ட நேர்காணல்' },
        task: {
          ta: 'தேர்வாளர் உங்கள் அன்றாடப் பழக்கங்கள் பற்றிக் கேள்விகள் கேட்கிறார். சுமார் மூன்று நிமிடம், தயாரிப்பு இல்லாமல் பேசுங்கள்: நீங்கள் யார், எப்படிப் பொருட்கள் வாங்குகிறீர்கள், சுற்றுச்சூழலுக்காக ஏதாவது செய்கிறீர்களா.',
          fr: 'Parlez de vous, de vos habitudes de consommation et de vos gestes pour l’environnement.'
        },
        model: [
          { fr: 'Je m’appelle Nirmala, je travaille comme aide-soignante dans une maison de retraite.', ta: 'என் பெயர் நிர்மலா, ஒரு முதியோர் இல்லத்தில் உதவிச் செவிலியராக வேலை செய்கிறேன்.' },
          { fr: 'Je fais mes courses au marché le dimanche, parce que les légumes sont plus frais et moins chers.', ta: 'ஞாயிறன்று சந்தையில் பொருட்கள் வாங்குகிறேன், ஏனெனில் காய்கறிகள் புதியவை, விலையும் குறைவு.' },
          { fr: 'Depuis l’année dernière, j’essaie de moins utiliser la voiture et je prends le vélo quand il fait beau.', ta: 'கடந்த ஆண்டு முதல், காரைக் குறைவாகப் பயன்படுத்த முயல்கிறேன், நல்ல வானிலையில் மிதிவண்டியில் போகிறேன்.' },
          { fr: 'J’aimerais aussi apprendre à réparer moi-même mes appareils.', ta: 'என் சாதனங்களை நானே பழுதுபார்க்கவும் கற்றுக்கொள்ள விரும்புகிறேன்.' }
        ]
      },
      {
        title: { fr: 'Exercice en interaction', ta: 'உரையாடல் பயிற்சி' },
        task: {
          ta: 'நீங்கள் இணையத்தில் ஒரு சலவை இயந்திரம் வாங்கினீர்கள். ஒரு வாரத்தில் அது பழுதாகிவிட்டது. தேர்வாளர் கடையின் விற்பனையாளர். பிரச்சினையை விளக்கி, பழுதுபார்த்தல், மாற்றுதல் அல்லது பணத்தைத் திரும்பப் பெறுதல் ஆகியவற்றில் ஒரு தீர்வைப் பேசிப் பெறுங்கள். விற்பனையாளர் முதலில் தயங்குவார்.',
          fr: 'La machine à laver que vous avez achetée ne fonctionne plus. Vous négociez une solution avec le vendeur.'
        },
        dialogue: [
          { who: 'examiner', fr: 'Bonjour, service client, je vous écoute.', ta: 'வணக்கம், வாடிக்கையாளர் சேவை, சொல்லுங்கள்.' },
          { who: 'learner', ta: 'நீங்கள் யார், எப்போது என்ன வாங்கினீர்கள் என்று சொல்லுங்கள்.', example: { fr: 'Bonjour, j’ai acheté une machine à laver chez vous il y a dix jours, commande numéro 4521.', ta: 'வணக்கம், பத்து நாட்களுக்கு முன் உங்களிடம் ஒரு சலவை இயந்திரம் வாங்கினேன், ஆர்டர் எண் 4521.' } },
          { who: 'examiner', fr: 'Oui, je vois. Quel est le problème ?', ta: 'ஆம், பார்க்கிறேன். என்ன பிரச்சினை?' },
          { who: 'learner', ta: 'பிரச்சினையை விளக்குங்கள்.', example: { fr: 'Elle ne vidange plus l’eau, et hier, il y avait de l’eau partout dans la salle de bains.', ta: 'அது தண்ணீரை வெளியேற்றுவதில்லை, நேற்று குளியலறை முழுவதும் தண்ணீர்.' } },
          { who: 'examiner', fr: 'Vous l’avez bien installée ? Souvent, c’est un problème de tuyau.', ta: 'அதைச் சரியாகப் பொருத்தினீர்களா? பெரும்பாலும் அது குழாய்ப் பிரச்சினைதான்.' },
          { who: 'learner', ta: 'அமைதியாக மறுத்து, உங்கள் கோரிக்கையைச் சொல்லுங்கள்.', example: { fr: 'Oui, c’est un technicien qui l’a installée. Je voudrais qu’on me l’échange contre une machine neuve.', ta: 'ஆம், ஒரு தொழில்நுட்பர்தான் பொருத்தினார். அதைப் புதிய இயந்திரமாக மாற்றித் தர வேண்டும்.' } },
          { who: 'examiner', fr: 'Je peux vous envoyer un réparateur, mais pas avant deux semaines.', ta: 'ஒரு பழுதுபார்ப்பவரை அனுப்பலாம், ஆனால் இரண்டு வாரத்துக்கு முன் முடியாது.' },
          { who: 'learner', ta: 'ஏன் இது ஏற்கத்தக்கதல்ல என்று விளக்கி, ஒரு சமரசத்தை முன்மொழியுங்கள்.', example: { fr: 'Deux semaines, c’est trop long : j’ai trois enfants. Si vous ne pouvez pas l’échanger, je souhaite être remboursé.', ta: 'இரண்டு வாரம் மிக நீண்டது: எனக்கு மூன்று பிள்ளைகள். மாற்ற முடியாவிட்டால், பணம் திரும்ப வேண்டும்.' } },
          { who: 'examiner', fr: 'Bon… Je peux vous proposer un échange avec une livraison jeudi.', ta: 'சரி… வியாழன் விநியோகத்துடன் மாற்றித் தர முடியும்.' },
          { who: 'learner', ta: 'தீர்வை ஏற்று, உறுதிப்படுத்தலைக் கேளுங்கள்.', example: { fr: 'Très bien, jeudi me convient. Vous pouvez me confirmer cela par courriel ?', ta: 'சரி, வியாழன் எனக்குப் பொருந்தும். அதை மின்னஞ்சலில் உறுதிப்படுத்த முடியுமா?' } }
        ],
        model: [
          { fr: 'J’ai acheté une machine à laver il y a dix jours et elle ne fonctionne plus.', ta: 'பத்து நாட்களுக்கு முன் ஒரு சலவை இயந்திரம் வாங்கினேன், அது வேலை செய்யவில்லை.' },
          { fr: 'C’est un technicien qui l’a installée, ce n’est donc pas un problème d’installation.', ta: 'ஒரு தொழில்நுட்பர் பொருத்தினார், எனவே இது பொருத்துதல் பிரச்சினை அல்ல.' },
          { fr: 'Je souhaiterais un échange rapide, sinon un remboursement.', ta: 'விரைவான மாற்றம் வேண்டும், இல்லையெனில் பணம் திரும்ப வேண்டும்.' },
          { fr: 'Deux semaines sans machine, ce n’est pas possible pour une famille de cinq personnes.', ta: 'ஐந்து பேர் கொண்ட குடும்பத்துக்கு இயந்திரம் இல்லாமல் இரண்டு வாரம் முடியாது.' },
          { fr: 'D’accord pour jeudi. Pouvez-vous me le confirmer par écrit ?', ta: 'வியாழனுக்குச் சம்மதம். அதை எழுத்தில் உறுதிப்படுத்த முடியுமா?' }
        ]
      },
      {
        title: { fr: 'Expression d’un point de vue', ta: 'ஒரு கருத்தை முன்வைத்தல்' },
        task: {
          ta: 'கீழே உள்ள சிறு ஆவணத்தைப் படியுங்கள் (பத்து நிமிடத் தயாரிப்பு). அதன் தலைப்பை அறிமுகப்படுத்தி, உங்கள் கருத்தை வாதங்களுடனும் எடுத்துக்காட்டுகளுடனும் சுமார் மூன்று நிமிடம் முன்வையுங்கள். பிறகு தேர்வாளர் சில கேள்விகள் கேட்பார்.',
          fr: 'Lisez le document, dégagez le thème et présentez votre opinion de manière argumentée.'
        },
        cues: ['« Dans certaines villes, les supermarchés doivent donner leurs invendus alimentaires à des associations au lieu de les jeter. Pour certains, c’est une mesure de bon sens. Pour d’autres, elle ne règle pas le vrai problème : nous produisons et achetons trop. »'],
        model: [
          { fr: 'Ce document parle du gaspillage alimentaire et d’une loi qui oblige les supermarchés à donner leurs invendus.', ta: 'இந்த ஆவணம் உணவு வீணாக்கல் பற்றியும், விற்காத உணவைக் கொடுக்கப் பல்பொருள் அங்காடிகளைக் கட்டாயப்படுத்தும் சட்டம் பற்றியும் பேசுகிறது.' },
          { fr: 'Je trouve que c’est une très bonne mesure, parce qu’il est choquant de jeter de la nourriture alors que des familles ont faim.', ta: 'இது மிக நல்ல நடவடிக்கை என்று நினைக்கிறேன், ஏனெனில் குடும்பங்கள் பசியில் இருக்கும்போது உணவைத் தூக்கி எறிவது அதிர்ச்சியானது.' },
          { fr: 'Par exemple, l’association de mon quartier distribue chaque semaine des fruits et des légumes qui viennent du supermarché.', ta: 'எடுத்துக்காட்டாக, என் பகுதியின் சங்கம் ஒவ்வொரு வாரமும் பல்பொருள் அங்காடியிலிருந்து வரும் பழங்களையும் காய்கறிகளையும் விநியோகிக்கிறது.' },
          { fr: 'Cependant, je suis d’accord avec la deuxième opinion : nous devons aussi changer nos habitudes à la maison.', ta: 'இருப்பினும், இரண்டாவது கருத்துடன் உடன்படுகிறேன்: வீட்டிலும் நம் பழக்கங்களை மாற்ற வேண்டும்.' },
          { fr: 'Moi, par exemple, je fais une liste avant de faire les courses et je cuisine les restes.', ta: 'நான், எடுத்துக்காட்டாக, பொருட்கள் வாங்கும் முன் ஒரு பட்டியல் தயாரிக்கிறேன், மீதமானதைச் சமைக்கிறேன்.' },
          { fr: 'En conclusion, la loi est utile, mais chacun doit aussi faire des efforts.', ta: 'முடிவாக, சட்டம் பயனுள்ளது, ஆனால் ஒவ்வொருவரும் முயற்சி செய்ய வேண்டும்.' }
        ]
      }
    ],
    grid: [
      { ta: 'நேர்காணலில் என் பழக்கங்களையும் திட்டங்களையும் விவரங்களுடன் பேசினேன்.', points: 3 },
      { ta: 'உரையாடல் பயிற்சியில் பிரச்சினையை விளக்கி, மரியாதையாகப் பேசி ஒரு தீர்வுக்கு வந்தேன்.', points: 5 },
      { ta: 'ஆவணத்தின் தலைப்பைத் தெளிவாக அறிமுகப்படுத்தினேன்.', points: 4 },
      { ta: 'என் கருத்தை வாதங்கள், எடுத்துக்காட்டுகள், ஒரு எதிர்வாதத்துடன் ஒழுங்காக முன்வைத்தேன்.', points: 5 },
      { ta: 'தலைப்புகளுக்கு ஏற்ற பல்வேறு சொற்களைப் பயன்படுத்தினேன்.', points: 3 },
      { ta: 'இலக்கணமும் உச்சரிப்பும் போதுமான அளவு சரி, பேச்சு தடையின்றி ஓடியது.', points: 5 }
    ]
  }
};

// Unités de compréhension des écrits A2. BROUILLON : à faire relire par un enseignant de FLE tamoulophone.
// Documents originaux rédigés pour l'application (pas de sujets officiels). Format : voir ../../skill-catalog.js.
export default [
  {
    id: 1,
    title: { fr: 'Un courriel d’un collègue', ta: 'சக ஊழியரின் மின்னஞ்சல்' },
    intro: 'வேலையிடத்தில் வரும் ஒரு மின்னஞ்சலைப் படித்து, மாற்றங்களையும் நீங்கள் செய்ய வேண்டியதையும் புரிந்துகொள்ளுங்கள்.',
    situation: 'உங்கள் சக ஊழியர் தோமா குழுவில் உள்ள அனைவருக்கும் ஒரு மின்னஞ்சல் அனுப்புகிறான். கூட்டம் பற்றி என்ன மாறியுள்ளது, நீங்கள் என்ன செய்ய வேண்டும் என்று படியுங்கள்.',
    document: {
      kind: 'Courriel',
      title: 'Objet : réunion déplacée',
      paragraphs: [
        'Bonjour à tous,',
        'La réunion d’équipe de jeudi 10 h est déplacée à vendredi 14 h, parce que la directrice est en déplacement jeudi. Elle aura lieu dans la salle 3, au deuxième étage, et non dans la salle habituelle.',
        'Merci d’apporter vos idées pour le planning de janvier. Si vous ne pouvez pas venir, prévenez-moi avant mercredi soir.',
        'Bonne journée, Thomas'
      ]
    },
    glossary: [
      { fr: 'déplacé(e)', ta: 'வேறு நேரத்துக்கு / இடத்துக்கு மாற்றப்பட்ட' },
      { fr: 'en déplacement', ta: 'வேலை நிமித்தம் வெளியூரில்' },
      { fr: 'avoir lieu', ta: 'நடைபெறுதல்' },
      { fr: 'habituel(le)', ta: 'வழக்கமான' },
      { fr: 'le planning', ta: 'வேலை அட்டவணை' },
      { fr: 'prévenir', ta: 'முன்கூட்டியே தெரிவித்தல்' }
    ],
    questions: [
      { fr: 'Quand a lieu la réunion maintenant ?', ta: 'கூட்டம் இப்போது எப்போது நடைபெறும்?', options: ['Jeudi à 10 h', 'Vendredi à 14 h', 'Mercredi soir'], answer: 1, explanation: '"déplacée à vendredi 14 h" = வெள்ளி மதியம் 2 மணிக்கு மாற்றப்பட்டது.' },
      { fr: 'Pourquoi la réunion change-t-elle de jour ?', ta: 'கூட்டத்தின் நாள் ஏன் மாறுகிறது?', options: ['La salle est occupée', 'La directrice n’est pas là jeudi', 'Thomas est malade'], answer: 1, explanation: '"la directrice est en déplacement jeudi" = வியாழன் இயக்குநர் வெளியூரில்.' },
      { fr: 'Où aura lieu la réunion ?', ta: 'கூட்டம் எங்கே நடைபெறும்?', options: ['Dans la salle habituelle', 'Dans la salle 3', 'Au rez-de-chaussée'], answer: 1, explanation: '"dans la salle 3, au deuxième étage" = மூன்றாம் அறை, இரண்டாம் மாடி.' },
      { fr: 'Que faut-il apporter ?', ta: 'என்ன கொண்டு வர வேண்டும்?', options: ['Des idées pour le planning', 'Un ordinateur', 'Le rapport de décembre'], answer: 0, explanation: '"apporter vos idées pour le planning de janvier" = ஜனவரி அட்டவணைக்கான யோசனைகள்.' },
      { fr: 'Que faire si on ne peut pas venir ?', ta: 'வர முடியாவிட்டால் என்ன செய்ய வேண்டும்?', options: ['Rien', 'Prévenir Thomas avant mercredi soir', 'Appeler la directrice'], answer: 1, explanation: '"prévenez-moi avant mercredi soir" = புதன் மாலைக்கு முன் தோமாவுக்குத் தெரிவிக்க வேண்டும்.' }
    ]
  },
  {
    id: 2,
    title: { fr: 'Avis aux habitants de l’immeuble', ta: 'குடியிருப்பாளர்களுக்கு அறிவிப்பு' },
    intro: 'குடியிருப்புக் கட்டடத்தில் ஒட்டப்பட்ட அறிவிப்பைப் படித்து, பணிகள், தேதிகள், கட்டுப்பாடுகள் ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'உங்கள் கட்டடத்தின் நுழைவாயிலில் நிர்வாகம் இந்த அறிவிப்பை ஒட்டியுள்ளது. என்ன பணிகள், எப்போது, அதனால் உங்களுக்கு என்ன மாற்றம் என்று படியுங்கள்.',
    document: {
      kind: 'Avis',
      title: 'Travaux dans l’ascenseur',
      paragraphs: [
        'Madame, Monsieur,',
        'Des travaux de réparation de l’ascenseur auront lieu du lundi 8 au vendredi 12 décembre. Pendant cette période, l’ascenseur ne fonctionnera pas. Merci d’utiliser l’escalier.',
        'Les personnes âgées ou handicapées qui ont besoin d’aide pour leurs courses peuvent contacter le gardien au 01 23 45 67 89, de 8 h à 17 h.',
        'Nous nous excusons pour la gêne occasionnée. La gestion de l’immeuble'
      ]
    },
    glossary: [
      { fr: 'les travaux', ta: 'கட்டுமான / பழுதுபார்ப்புப் பணிகள்' },
      { fr: 'fonctionner', ta: 'இயங்குதல்' },
      { fr: 'l’escalier', ta: 'படிக்கட்டு' },
      { fr: 'les courses', ta: 'கடைப் பொருட்கள் வாங்குதல்' },
      { fr: 'le gardien', ta: 'கட்டடப் பாதுகாவலர்' },
      { fr: 'la gêne', ta: 'சிரமம், தொந்தரவு' }
    ],
    questions: [
      { fr: 'Combien de jours dureront les travaux ?', ta: 'பணிகள் எத்தனை நாட்கள் நடக்கும்?', options: ['Deux jours', 'Cinq jours', 'Huit jours'], answer: 1, explanation: 'திங்கள் 8 முதல் வெள்ளி 12 வரை: ஐந்து நாட்கள்.' },
      { fr: 'Que faut-il faire pendant les travaux ?', ta: 'பணிகள் நடக்கும்போது என்ன செய்ய வேண்டும்?', options: ['Prendre l’escalier', 'Rester chez soi', 'Payer une somme'], answer: 0, explanation: '"Merci d’utiliser l’escalier" = படிக்கட்டைப் பயன்படுத்துங்கள்.' },
      { fr: 'Qui peut aider les personnes âgées ?', ta: 'முதியோருக்கு யார் உதவலாம்?', options: ['Le gardien', 'Les voisins', 'Le médecin'], answer: 0, explanation: '"peuvent contacter le gardien" = பாதுகாவலரைத் தொடர்புகொள்ளலாம்.' },
      { fr: 'Jusqu’à quelle heure peut-on appeler le gardien ?', ta: 'பாதுகாவலரை எத்தனை மணி வரை அழைக்கலாம்?', options: ['Jusqu’à 12 h', 'Jusqu’à 17 h', 'Jusqu’à 20 h'], answer: 1, explanation: '"de 8 h à 17 h" = மாலை 5 மணி வரை.' }
    ]
  },
  {
    id: 3,
    title: { fr: 'La fête du quartier', ta: 'பகுதித் திருவிழா' },
    intro: 'உள்ளூர் இணையதளத்தில் வந்த ஒரு சிறிய செய்திக் கட்டுரையைப் படித்து, நிகழ்வின் விவரங்களைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'உங்கள் நகராட்சியின் இணையதளத்தில் இந்தச் சிறிய கட்டுரை வெளியாகியுள்ளது. என்ன நிகழ்வு, எப்போது, எங்கே, என்ன செயல்பாடுகள் என்று படியுங்கள்.',
    document: {
      kind: 'Article',
      title: 'Le quartier des Tilleuls fait la fête !',
      paragraphs: [
        'Samedi 14 juin, de 11 h à 22 h, le quartier des Tilleuls organise sa grande fête annuelle sur la place du marché.',
        'Au programme : des jeux pour les enfants, un concours de cuisine du monde et un concert gratuit à 20 h. Les familles du quartier sont invitées à préparer un plat de leur pays.',
        'L’an dernier, plus de cinq cents personnes sont venues. Les organisateurs cherchent encore des bénévoles : inscriptions à la mairie avant le 1er juin.'
      ]
    },
    glossary: [
      { fr: 'annuel(le)', ta: 'ஆண்டுதோறும் நடக்கும்' },
      { fr: 'au programme', ta: 'நிகழ்ச்சி நிரலில்' },
      { fr: 'un concours', ta: 'ஒரு போட்டி' },
      { fr: 'un plat', ta: 'ஓர் உணவு வகை' },
      { fr: 'un(e) bénévole', ta: 'தன்னார்வலர்' },
      { fr: 'la mairie', ta: 'நகராட்சி அலுவலகம்' }
    ],
    questions: [
      { fr: 'Où a lieu la fête ?', ta: 'திருவிழா எங்கே நடக்கிறது?', options: ['À la mairie', 'Sur la place du marché', 'Dans un parc'], answer: 1, explanation: '"sur la place du marché" = சந்தைச் சதுக்கத்தில்.' },
      { fr: 'Que peuvent faire les familles ?', ta: 'குடும்பங்கள் என்ன செய்யலாம்?', options: ['Chanter au concert', 'Préparer un plat de leur pays', 'Vendre des vêtements'], answer: 1, explanation: '"préparer un plat de leur pays" = தங்கள் நாட்டு உணவைத் தயாரித்தல்.' },
      { fr: 'Combien coûte le concert ?', ta: 'இசை நிகழ்ச்சி என்ன விலை?', options: ['C’est gratuit', '5 €', '20 €'], answer: 0, explanation: '"un concert gratuit" = இலவச இசை நிகழ்ச்சி; 20 என்பது நேரம்.' },
      { fr: 'Combien de personnes sont venues l’année dernière ?', ta: 'கடந்த ஆண்டு எத்தனை பேர் வந்தனர்?', options: ['Environ 50', 'Plus de 500', 'Plus de 5 000'], answer: 1, explanation: '"plus de cinq cents personnes" = ஐநூறுக்கும் மேற்பட்டோர்.' },
      { fr: 'Comment devenir bénévole ?', ta: 'தன்னார்வலராக எப்படி ஆவது?', options: ['S’inscrire à la mairie avant le 1er juin', 'Venir le jour de la fête', 'Envoyer un courriel'], answer: 0, explanation: '"inscriptions à la mairie avant le 1er juin" = ஜூன் 1க்கு முன் நகராட்சியில் பதிவு.' }
    ]
  },
  {
    id: 4,
    title: { fr: 'Une offre d’emploi', ta: 'ஒரு வேலை விளம்பரம்' },
    intro: 'ஒரு சிறிய வேலை விளம்பரத்தைப் படித்து, பணி, நேரம், சம்பளம், தேவைகள், விண்ணப்பிக்கும் முறை ஆகியவற்றைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'வேலை தேடும் இணையதளத்தில் இந்த விளம்பரத்தைப் பார்க்கிறீர்கள். அதைப் படித்துக் கேள்விகளுக்குப் பதிலளியுங்கள்.',
    document: {
      kind: 'Offre d’emploi',
      title: 'Hôtel du Parc recrute un(e) agent d’accueil',
      paragraphs: [
        'Missions : accueillir les clients, répondre au téléphone, gérer les réservations.',
        'Contrat de six mois, à temps partiel : 25 heures par semaine, le soir et le week-end. Salaire : 1 100 € net par mois.',
        'Profil : vous parlez bien français et une autre langue. Une première expérience est un plus, mais nous formons les débutants.',
        'Envoyez votre CV et une courte lettre à recrutement@hotelduparc.fr avant le 15 janvier.'
      ]
    },
    glossary: [
      { fr: 'recruter', ta: 'பணியமர்த்துதல்' },
      { fr: 'accueillir', ta: 'வரவேற்றல்' },
      { fr: 'à temps partiel', ta: 'பகுதி நேர' },
      { fr: 'le salaire', ta: 'சம்பளம்' },
      { fr: 'un plus', ta: 'கூடுதல் நன்மை' },
      { fr: 'un(e) débutant(e)', ta: 'புதிதாகத் தொடங்குபவர்' }
    ],
    questions: [
      { fr: 'Quel est le travail proposé ?', ta: 'எந்த வேலை வழங்கப்படுகிறது?', options: ['Cuisinier', 'Agent d’accueil', 'Femme de chambre'], answer: 1, explanation: 'தலைப்பில்: "agent d’accueil" = வரவேற்புப் பணியாளர்.' },
      { fr: 'Combien d’heures par semaine ?', ta: 'வாரத்துக்கு எத்தனை மணி நேரம்?', options: ['15 heures', '25 heures', '35 heures'], answer: 1, explanation: '"25 heures par semaine" = வாரம் 25 மணி நேரம்.' },
      { fr: 'Quand faut-il travailler ?', ta: 'எப்போது வேலை செய்ய வேண்டும்?', options: ['Le matin en semaine', 'Le soir et le week-end', 'La nuit seulement'], answer: 1, explanation: '"le soir et le week-end" = மாலையிலும் வார இறுதியிலும்.' },
      { fr: 'Faut-il avoir de l’expérience ?', ta: 'அனுபவம் கட்டாயமா?', options: ['Oui, obligatoirement', 'Non, l’hôtel forme les débutants', 'Oui, cinq ans minimum'], answer: 1, explanation: '"un plus, mais nous formons les débutants" = அனுபவம் கூடுதல் நன்மை மட்டும்; புதியவர்களுக்குப் பயிற்சி தருகிறார்கள்.' },
      { fr: 'Comment postuler ?', ta: 'எப்படி விண்ணப்பிப்பது?', options: ['Par téléphone', 'En envoyant un CV et une lettre par courriel', 'En venant à l’hôtel'], answer: 1, explanation: '"Envoyez votre CV et une courte lettre" = மின்னஞ்சலில் CV, கடிதம் அனுப்புதல்.' }
    ]
  },
  {
    id: 5,
    title: { fr: 'Un message de l’école', ta: 'பள்ளியிலிருந்து ஒரு செய்தி' },
    intro: 'பள்ளியிலிருந்து பெற்றோருக்கு வரும் செய்தியைப் படித்து, சுற்றுலா பற்றிய தகவல்களையும் செய்ய வேண்டியவற்றையும் புரிந்துகொள்ளுங்கள்.',
    situation: 'உங்கள் குழந்தையின் ஆசிரியை பெற்றோருக்கு இந்தச் செய்தியை அனுப்புகிறார். பள்ளிச் சுற்றுலா எப்போது, எங்கே, என்ன கொண்டு வர வேண்டும், நீங்கள் என்ன செய்ய வேண்டும் என்று படியுங்கள்.',
    document: {
      kind: 'Message aux parents',
      title: 'Sortie scolaire au zoo',
      paragraphs: [
        'Chers parents,',
        'Le mardi 22 mai, la classe de CE1 ira au zoo de Vincennes. Le départ en car est prévu à 8 h 30 devant l’école et le retour vers 16 h 30.',
        'Votre enfant doit apporter un pique-nique, une bouteille d’eau et une casquette. La sortie est gratuite.',
        'Merci de signer l’autorisation et de la rendre avant le 15 mai. Nous cherchons aussi deux parents pour accompagner la classe.',
        'Mme Leroy, maîtresse de CE1'
      ]
    },
    glossary: [
      { fr: 'une sortie scolaire', ta: 'பள்ளிச் சுற்றுலா' },
      { fr: 'un car', ta: 'பேருந்து (பயணத்துக்கான)' },
      { fr: 'le retour', ta: 'திரும்புதல்' },
      { fr: 'une casquette', ta: 'தொப்பி' },
      { fr: 'une autorisation', ta: 'அனுமதிச் சீட்டு' },
      { fr: 'accompagner', ta: 'உடன் செல்லுதல்' }
    ],
    questions: [
      { fr: 'Où va la classe ?', ta: 'வகுப்பு எங்கே போகிறது?', options: ['Au musée', 'Au zoo', 'À la piscine'], answer: 1, explanation: '"ira au zoo de Vincennes" = வேன்சேன் விலங்குக் காட்சிசாலைக்கு.' },
      { fr: 'À quelle heure part le car ?', ta: 'பேருந்து எத்தனை மணிக்குப் புறப்படுகிறது?', options: ['À 8 h 30', 'À 16 h 30', 'À 9 h'], answer: 0, explanation: '"Le départ en car est prévu à 8 h 30" = காலை 8.30 மணி.' },
      { fr: 'Que doit apporter l’enfant ?', ta: 'குழந்தை என்ன கொண்டு வர வேண்டும்?', options: ['De l’argent', 'Un pique-nique, de l’eau et une casquette', 'Un livre'], answer: 1, explanation: 'மதிய உணவு, தண்ணீர் புட்டி, தொப்பி; சுற்றுலா இலவசம், பணம் தேவையில்லை.' },
      { fr: 'Que doivent faire les parents avant le 15 mai ?', ta: 'மே 15க்கு முன் பெற்றோர் என்ன செய்ய வேண்டும்?', options: ['Payer la sortie', 'Rendre l’autorisation signée', 'Acheter un billet'], answer: 1, explanation: '"signer l’autorisation et la rendre avant le 15 mai" = கையொப்பமிட்ட அனுமதிச் சீட்டைத் திருப்பித் தருதல்.' },
      { fr: 'Combien de parents la maîtresse cherche-t-elle ?', ta: 'ஆசிரியை எத்தனை பெற்றோரைத் தேடுகிறார்?', options: ['Un', 'Deux', 'Trois'], answer: 1, explanation: '"deux parents pour accompagner" = உடன் வர இரண்டு பெற்றோர்.' }
    ]
  },
  {
    id: 6,
    title: { fr: 'Des messages entre amis', ta: 'நண்பர்களுக்கு இடையிலான குறுஞ்செய்திகள்' },
    intro: 'இரண்டு நண்பர்கள் அனுப்பிக்கொள்ளும் குறுஞ்செய்திகளைப் படித்து, அவர்கள் என்ன திட்டமிடுகிறார்கள் என்பதைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'பிரியாவும் அவளுடைய தோழி லூசியும் சனிக்கிழமைக்கு ஒரு வெளியூர்ப் பயணம் திட்டமிடுகிறார்கள். அவர்களின் குறுஞ்செய்திகளைப் படியுங்கள்.',
    document: {
      kind: 'Messages',
      title: 'Priya et Lucie',
      paragraphs: [
        'Lucie (18 h 02) : Salut Priya ! Tu es libre samedi ? Il va faire beau, on pourrait aller à la mer.',
        'Priya (18 h 10) : Bonne idée ! Mais je travaille jusqu’à midi. On peut partir à 13 heures ?',
        'Lucie (18 h 12) : Pas de problème. Je prends la voiture de mon frère. Je passe te chercher devant chez toi.',
        'Priya (18 h 15) : Super ! J’apporte des sandwichs et des boissons. N’oublie pas ton maillot de bain 😉',
        'Lucie (18 h 16) : Ha ha, promis ! À samedi !'
      ],
      ta: [
        'லூசி (மாலை 6:02): வணக்கம் பிரியா! சனிக்கிழமை உனக்கு நேரம் இருக்கிறதா? நல்ல வானிலை இருக்கும், கடலுக்குப் போகலாமே.',
        'பிரியா (6:10): நல்ல யோசனை! ஆனால் நண்பகல் வரை எனக்கு வேலை. மதியம் ஒரு மணிக்குப் புறப்படலாமா?',
        'லூசி (6:12): பிரச்சினை இல்லை. என் சகோதரனின் காரை எடுத்துக்கொள்கிறேன். உன் வீட்டு வாசலுக்கு வந்து உன்னை அழைத்துக்கொள்கிறேன்.',
        'பிரியா (6:15): அருமை! நான் சாண்ட்விச்சுகளும் பானங்களும் கொண்டு வருகிறேன். உன் நீச்சல் உடையை மறக்காதே 😉',
        'லூசி (6:16): ஹா ஹா, சத்தியமாக! சனிக்கிழமை சந்திப்போம்!'
      ]
    },
    glossary: [
      { fr: 'être libre', ta: 'நேரம் இருத்தல் (வேலை இல்லாமல் இருத்தல்)' },
      { fr: 'on pourrait…', ta: 'நாம் … செய்யலாமே (யோசனை சொல்லுதல்)' },
      { fr: 'passer chercher quelqu’un', ta: 'ஒருவரை வந்து அழைத்துக்கொண்டு போதல்' },
      { fr: 'le maillot de bain', ta: 'நீச்சல் உடை' },
      { fr: 'promis', ta: 'சத்தியமாக, வாக்குக் கொடுக்கிறேன்' }
    ],
    expressions: [
      { fr: 'Pas de problème.', ta: 'பிரச்சினை இல்லை, சரி.' },
      { fr: 'À samedi !', ta: 'சனிக்கிழமை சந்திப்போம்!' }
    ],
    grammar: [
      { fr: 'on pourrait + infinitif', ta: 'conditionnel-இல் ஒரு யோசனையை மென்மையாகச் சொல்லும் வழி: on pourrait aller à la mer = கடலுக்குப் போகலாமே.' }
    ],
    questions: [
      { kind: 'idee', fr: 'Les deux amies organisent…', ta: 'இரண்டு தோழிகளும் எதைத் திட்டமிடுகிறார்கள்?', options: ['une sortie à la mer', 'un repas au restaurant', 'un voyage en avion'], answer: 0, explanation: '« on pourrait aller à la mer » = கடலுக்குப் போகலாம்; அவர்கள் சனிக்கிழமைப் பயணத்தைத் திட்டமிடுகிறார்கள்.' },
      { kind: 'nombre', fr: 'À quelle heure partent-elles ?', ta: 'அவர்கள் எத்தனை மணிக்குப் புறப்படுகிறார்கள்?', options: ['À midi', 'À 13 heures', 'À 18 heures'], answer: 1, explanation: 'பிரியா நண்பகல் வரை வேலை செய்கிறாள்; « On peut partir à 13 heures ? » — லூசி சரி என்கிறாள்.' },
      { kind: 'info', fr: 'Comment vont-elles voyager ?', ta: 'அவர்கள் எப்படிப் பயணம் செய்வார்கள்?', options: ['En train', 'En bus', 'En voiture'], answer: 2, explanation: '« Je prends la voiture de mon frère » = சகோதரனின் காரில்.' },
      { kind: 'vf', fr: 'Lucie apporte les sandwichs.', ta: 'லூசி சாண்ட்விச்சுகள் கொண்டு வருகிறாள். சரியா தவறா?', options: ['Vrai', 'Faux', 'Le texte ne le dit pas'], answer: 1, explanation: 'தவறு: « J’apporte des sandwichs » என்று சொல்வது பிரியா.' },
      { kind: 'expression', fr: '« Je passe te chercher » veut dire…', ta: '« Je passe te chercher » என்பதன் பொருள்…', options: ['Je viens te prendre chez toi.', 'Je te cherche partout.', 'Je passe devant ta maison sans m’arrêter.'], answer: 0, explanation: '« passer chercher quelqu’un » = ஒருவரை வந்து அழைத்துக்கொண்டு போதல்.' },
      { kind: 'intention', fr: 'Pourquoi Priya parle du maillot de bain ?', ta: 'பிரியா ஏன் நீச்சல் உடையைப் பற்றிச் சொல்கிறாள்?', options: ['Pour faire une blague et rappeler qu’on va nager', 'Parce qu’elle veut en acheter un', 'Parce que Lucie l’a perdu'], answer: 0, explanation: 'கடலுக்குப் போவதால் நீச்சல் உடை தேவை; 😉 என்ற குறி அது ஒரு நகைச்சுவை நினைவூட்டல் என்று காட்டுகிறது.' }
    ]
  },
  {
    id: 7,
    title: { fr: 'Une recette de cuisine', ta: 'ஒரு சமையல் குறிப்பு' },
    intro: 'ஒரு சமையல் குறிப்பைப் படித்து, தேவையான பொருள்களையும் செய்முறையின் வரிசையையும் புரிந்துகொள்ளுங்கள்.',
    situation: 'ஒரு பிரெஞ்சு சமையல் இணையதளத்தில் எளிய பருப்புச் சூப்பின் குறிப்பைக் கண்டீர்கள். அதைப் படியுங்கள்.',
    document: {
      kind: 'Recette',
      title: 'Soupe de lentilles corail (4 personnes, 30 minutes)',
      paragraphs: [
        'Ingrédients : 200 g de lentilles corail, 1 oignon, 2 carottes, 1 cuillère de curry, 1 litre d’eau, du sel.',
        'D’abord, coupez l’oignon et les carottes en petits morceaux. Faites-les cuire cinq minutes dans une casserole avec un peu d’huile.',
        'Ensuite, ajoutez les lentilles, le curry et l’eau. Laissez cuire vingt minutes à feu doux.',
        'Enfin, mixez la soupe et ajoutez du sel. Servez chaud, avec du pain ou du riz. Bon appétit !'
      ],
      ta: [
        'தேவையான பொருள்கள்: 200 கிராம் சிவப்புப் பருப்பு, 1 வெங்காயம், 2 கேரட், 1 கரண்டி கறித்தூள், 1 லிட்டர் தண்ணீர், உப்பு.',
        'முதலில் வெங்காயத்தையும் கேரட்டையும் சிறு துண்டுகளாக வெட்டுங்கள். ஒரு பாத்திரத்தில் சிறிது எண்ணெயுடன் ஐந்து நிமிடம் வதக்குங்கள்.',
        'அதன்பின் பருப்பு, கறித்தூள், தண்ணீர் சேருங்கள். குறைந்த தீயில் இருபது நிமிடம் வேக விடுங்கள்.',
        'இறுதியாகச் சூப்பை அரைத்து உப்பு சேருங்கள். ரொட்டி அல்லது சோற்றுடன் சூடாகப் பரிமாறுங்கள். நன்றாகச் சாப்பிடுங்கள்!'
      ]
    },
    glossary: [
      { fr: 'les lentilles corail', ta: 'சிவப்புப் பருப்பு (மைசூர் பருப்பு)' },
      { fr: 'une casserole', ta: 'கைப்பிடிச் சட்டி' },
      { fr: 'à feu doux', ta: 'குறைந்த தீயில்' },
      { fr: 'mixer', ta: 'மிக்சியில் அரைத்தல்' },
      { fr: 'servir chaud', ta: 'சூடாகப் பரிமாறுதல்' }
    ],
    expressions: [
      { fr: 'Bon appétit !', ta: 'நன்றாகச் சாப்பிடுங்கள்! (உணவுக்கு முன் சொல்லும் வாழ்த்து)' }
    ],
    grammar: [
      { fr: 'l’impératif dans les recettes', ta: 'சமையல் குறிப்புகளில் vous-க்கான கட்டளை வடிவம் (impératif): coupez, ajoutez, servez.' },
      { fr: 'd’abord, ensuite, enfin', ta: 'செயல்களின் வரிசை: முதலில் (d’abord), அதன்பின் (ensuite), இறுதியாக (enfin).' }
    ],
    questions: [
      { kind: 'nombre', fr: 'La recette est pour combien de personnes ?', ta: 'இந்தக் குறிப்பு எத்தனை பேருக்கு?', options: ['Deux', 'Quatre', 'Six'], answer: 1, explanation: 'தலைப்பில் « 4 personnes » என்று உள்ளது.' },
      { kind: 'info', fr: 'Qu’est-ce qu’on fait en premier ?', ta: 'முதலில் என்ன செய்ய வேண்டும்?', options: ['On ajoute l’eau.', 'On coupe l’oignon et les carottes.', 'On mixe la soupe.'], answer: 1, explanation: '« D’abord, coupez l’oignon et les carottes » = முதலில் வெட்டுங்கள்.' },
      { kind: 'nombre', fr: 'Combien de temps cuisent les lentilles ?', ta: 'பருப்பு எவ்வளவு நேரம் வேக வேண்டும்?', options: ['Cinq minutes', 'Vingt minutes', 'Trente minutes'], answer: 1, explanation: '« Laissez cuire vingt minutes » = இருபது நிமிடம். (முப்பது நிமிடம் என்பது மொத்தத் தயாரிப்பு நேரம்.)' },
      { kind: 'mot', fr: '« À feu doux » veut dire…', ta: '« à feu doux » என்பதன் பொருள்…', options: ['avec un petit feu', 'très vite', 'sans feu'], answer: 0, explanation: '« feu doux » = குறைந்த தீ.' },
      { kind: 'vf', fr: 'On met le sel au début.', ta: 'தொடக்கத்திலேயே உப்பு சேர்க்க வேண்டும். சரியா தவறா?', options: ['Vrai', 'Faux', 'Le texte ne le dit pas'], answer: 1, explanation: 'தவறு: « Enfin, … ajoutez du sel » — உப்பு இறுதியில்.' },
      { kind: 'info', fr: 'Avec quoi peut-on servir la soupe ?', ta: 'சூப்பை எதனுடன் பரிமாறலாம்?', options: ['Avec du fromage', 'Avec du pain ou du riz', 'Avec des frites'], answer: 1, explanation: '« Servez chaud, avec du pain ou du riz. » = ரொட்டி அல்லது சோற்றுடன் பரிமாறுங்கள்.' }
    ]
  },
  {
    id: 8,
    title: { fr: 'Un blog de voyage', ta: 'ஒரு பயண வலைப்பதிவு' },
    intro: 'ஒரு பயண வலைப்பதிவைப் படித்து, எழுதியவர் எங்கே சென்றார், என்ன செய்தார், அவருக்கு என்ன பிடித்தது என்பதைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'கார்த்திக் தன் பயணங்களைப் பற்றி ஒரு வலைப்பதிவு எழுதுகிறான். அவனுடைய கடைசிப் பதிவைப் படியுங்கள்.',
    document: {
      kind: 'Blog',
      title: 'Trois jours à Strasbourg',
      paragraphs: [
        'Le mois dernier, je suis parti trois jours à Strasbourg avec ma femme. Nous avons pris le train à Paris : le voyage a duré seulement deux heures.',
        'Le premier jour, nous avons visité la cathédrale. Elle est immense ! Ensuite, nous nous sommes promenés dans la Petite France, un vieux quartier avec des maisons colorées au bord de l’eau.',
        'Le deuxième jour, il a plu toute la journée, alors nous sommes allés au musée. Le soir, nous avons goûté la choucroute, le plat typique de la région. Ma femme n’a pas aimé, mais moi, j’ai adoré !',
        'Mon conseil : allez-y en décembre pour le marché de Noël. Mais réservez votre hôtel très tôt, c’est souvent complet.'
      ],
      ta: [
        'கடந்த மாதம் நான் என் மனைவியுடன் ஸ்ட்ராஸ்பர்க்குக்கு மூன்று நாள் சென்றேன். பாரிஸில் ரயில் எடுத்தோம்: பயணம் இரண்டு மணி நேரம்தான்.',
        'முதல் நாள் தேவாலயத்தைப் பார்வையிட்டோம். அது மிகப் பெரியது! அதன்பின் « பெட்டிட் ஃபிரான்ஸ் » பகுதியில் உலாவினோம்; அது நீர்க்கரையில் வண்ண வீடுகள் உள்ள பழைய பகுதி.',
        'இரண்டாம் நாள் நாள் முழுவதும் மழை பெய்தது, அதனால் அருங்காட்சியகத்துக்குச் சென்றோம். மாலையில் அந்தப் பகுதியின் பாரம்பரிய உணவான « ஷூக்ரூட் »-ஐச் சுவைத்தோம். என் மனைவிக்குப் பிடிக்கவில்லை, ஆனால் எனக்கு மிகவும் பிடித்தது!',
        'என் அறிவுரை: கிறிஸ்துமஸ் சந்தைக்காக டிசம்பரில் போங்கள். ஆனால் உங்கள் விடுதியை மிக முன்கூட்டியே முன்பதிவு செய்யுங்கள், அது அடிக்கடி நிரம்பிவிடும்.'
      ]
    },
    glossary: [
      { fr: 'la cathédrale', ta: 'பெரிய தேவாலயம்' },
      { fr: 'se promener', ta: 'உலாவுதல்' },
      { fr: 'au bord de l’eau', ta: 'நீர்க்கரையில்' },
      { fr: 'le plat typique', ta: 'பாரம்பரிய உணவு' },
      { fr: 'complet', ta: 'நிரம்பிய (இடம் இல்லை)' }
    ],
    expressions: [
      { fr: 'Allez-y en décembre.', ta: 'டிசம்பரில் அங்கே போங்கள் (y = அந்த இடம்).' },
      { fr: 'Mon conseil : …', ta: 'என் அறிவுரை: …' }
    ],
    grammar: [
      { fr: 'passé composé et imparfait', ta: 'நடந்த நிகழ்வுகள் passé composé-இல் (nous avons visité); விவரணம் présent / imparfait-இல் (elle est immense).' }
    ],
    questions: [
      { kind: 'nombre', fr: 'Combien de temps dure le voyage en train ?', ta: 'ரயில் பயணம் எவ்வளவு நேரம்?', options: ['Deux heures', 'Trois heures', 'Trois jours'], answer: 0, explanation: '« le voyage a duré seulement deux heures » = இரண்டு மணி நேரம். (மூன்று நாள் என்பது தங்கிய காலம்.)' },
      { kind: 'info', fr: 'Pourquoi sont-ils allés au musée ?', ta: 'அவர்கள் ஏன் அருங்காட்சியகத்துக்குச் சென்றார்கள்?', options: ['Parce qu’il pleuvait', 'Parce que c’était gratuit', 'Parce que la cathédrale était fermée'], answer: 0, explanation: '« il a plu toute la journée, alors nous sommes allés au musée » = மழையால்.' },
      { kind: 'mot', fr: 'La Petite France est…', ta: '« la Petite France » என்பது…', options: ['un vieux quartier', 'un restaurant', 'un petit pays'], answer: 0, explanation: '« un vieux quartier avec des maisons colorées » = ஒரு பழைய பகுதி.' },
      { kind: 'vf', fr: 'Sa femme a adoré la choucroute.', ta: 'அவன் மனைவிக்கு ஷூக்ரூட் மிகவும் பிடித்தது. சரியா தவறா?', options: ['Vrai', 'Faux', 'Le texte ne le dit pas'], answer: 1, explanation: 'தவறு: « Ma femme n’a pas aimé » — அவளுக்குப் பிடிக்கவில்லை; கார்த்திக்குக்குத்தான் பிடித்தது.' },
      { kind: 'intention', fr: 'Dans le dernier paragraphe, Karthik…', ta: 'கடைசிப் பத்தியில் கார்த்திக் என்ன செய்கிறான்?', options: ['donne un conseil aux lecteurs', 'raconte un problème', 'demande des informations'], answer: 0, explanation: '« Mon conseil : allez-y en décembre » — வாசகர்களுக்கு அறிவுரை கூறுகிறான்.' },
      { kind: 'resume', fr: 'Quel titre résume bien le texte ?', ta: 'எந்தத் தலைப்பு உரையைச் சிறப்பாகச் சுருக்குகிறது?', options: ['Un court séjour réussi en Alsace', 'Un voyage en avion raté', 'Comment cuisiner la choucroute'], answer: 0, explanation: 'மூன்று நாள் பயணம், பார்த்த இடங்கள், உணவு, அறிவுரை — மொத்தத்தில் ஒரு வெற்றிகரமான குறுகிய பயணம்.' }
    ]
  },
  {
    id: 9,
    title: { fr: 'Le règlement de la médiathèque', ta: 'ஊடக நூலகத்தின் விதிமுறைகள்' },
    intro: 'ஒரு பொது நூலகத்தின் விதிமுறைகளைப் படித்து, என்ன செய்யலாம், என்ன செய்யக் கூடாது என்பதைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'உங்கள் நகரின் ஊடக நூலகத்தில் சேர விரும்புகிறீர்கள். நுழைவாயிலில் உள்ள அறிவிப்பைப் படியுங்கள்.',
    document: {
      kind: 'Affiche',
      title: 'Médiathèque Louise-Michel : mode d’emploi',
      paragraphs: [
        'Horaires : du mardi au samedi, de 10 h à 18 h. Le mercredi, ouverture jusqu’à 20 h. Fermé le dimanche et le lundi.',
        'Inscription : gratuite pour les habitants de la ville. Apportez une pièce d’identité et un justificatif de domicile.',
        'Prêt : vous pouvez emprunter 10 documents (livres, DVD, CD) pendant trois semaines. Vous pouvez prolonger une fois, sur place ou en ligne.',
        'Dans les salles : merci de parler à voix basse et de mettre votre téléphone en silencieux. Il est interdit de manger, mais les boissons fermées sont acceptées.'
      ],
      ta: [
        'நேரம்: செவ்வாய் முதல் சனி வரை, காலை 10 முதல் மாலை 6 வரை. புதன்கிழமை இரவு 8 வரை திறந்திருக்கும். ஞாயிறு, திங்கள் மூடப்பட்டிருக்கும்.',
        'பதிவு: நகரவாசிகளுக்கு இலவசம். அடையாள அட்டையும் வசிப்பிடச் சான்றும் கொண்டு வாருங்கள்.',
        'இரவல்: 10 பொருள்களை (புத்தகங்கள், டிவிடி, சிடி) மூன்று வாரங்களுக்கு இரவல் வாங்கலாம். ஒருமுறை நேரில் அல்லது இணையத்தில் நீட்டிக்கலாம்.',
        'அறைகளில்: மெதுவாகப் பேசுங்கள், தொலைபேசியை அமைதி நிலையில் வையுங்கள். சாப்பிடத் தடை, ஆனால் மூடிய பானங்களுக்கு அனுமதி உண்டு.'
      ]
    },
    glossary: [
      { fr: 'l’inscription', ta: 'பதிவு, உறுப்பினராகச் சேர்தல்' },
      { fr: 'le justificatif de domicile', ta: 'வசிப்பிடச் சான்று' },
      { fr: 'emprunter', ta: 'இரவல் வாங்குதல்' },
      { fr: 'prolonger', ta: 'நீட்டித்தல் (காலத்தை)' },
      { fr: 'à voix basse', ta: 'மெதுவான குரலில்' }
    ],
    expressions: [
      { fr: 'mode d’emploi', ta: 'பயன்படுத்தும் முறை, வழிகாட்டி' },
      { fr: 'mettre son téléphone en silencieux', ta: 'தொலைபேசியை ஒலியில்லா நிலையில் வைத்தல்' }
    ],
    grammar: [
      { fr: 'il est interdit de + infinitif', ta: '« Il est interdit de manger » = சாப்பிடத் தடை. தடையைச் சொல்லும் அலுவல் வடிவம்.' }
    ],
    questions: [
      { kind: 'nombre', fr: 'Le mercredi, la médiathèque ferme à…', ta: 'புதன்கிழமை நூலகம் எத்தனை மணிக்கு மூடும்?', options: ['18 h', '20 h', '10 h'], answer: 1, explanation: '« Le mercredi, ouverture jusqu’à 20 h » = இரவு 8 வரை.' },
      { kind: 'vf', fr: 'La médiathèque est ouverte le lundi.', ta: 'திங்கள் அன்று நூலகம் திறந்திருக்கும். சரியா தவறா?', options: ['Vrai', 'Faux', 'Le texte ne le dit pas'], answer: 1, explanation: 'தவறு: « Fermé le dimanche et le lundi. »' },
      { kind: 'info', fr: 'Que faut-il apporter pour s’inscrire ?', ta: 'பதிவு செய்ய என்ன கொண்டு வர வேண்டும்?', options: ['Une photo et de l’argent', 'Une pièce d’identité et un justificatif de domicile', 'Un livre'], answer: 1, explanation: 'அடையாள அட்டையும் வசிப்பிடச் சான்றும்; பதிவு இலவசம்.' },
      { kind: 'nombre', fr: 'Combien de documents peut-on emprunter ?', ta: 'எத்தனை பொருள்களை இரவல் வாங்கலாம்?', options: ['Trois', 'Dix', 'Vingt'], answer: 1, explanation: '« vous pouvez emprunter 10 documents » — மூன்று என்பது வாரங்களின் எண்ணிக்கை.' },
      { kind: 'mot', fr: '« Prolonger » un prêt, c’est…', ta: 'இரவலை « prolonger » செய்வது என்றால்…', options: ['le garder plus longtemps', 'le rendre plus tôt', 'le payer'], answer: 0, explanation: '« prolonger » = காலத்தை நீட்டித்தல், அதிக நாள் வைத்திருத்தல்.' },
      { kind: 'vf', fr: 'On peut boire de l’eau dans une bouteille fermée.', ta: 'மூடிய போத்தலில் தண்ணீர் குடிக்கலாம். சரியா தவறா?', options: ['Vrai', 'Faux', 'Le texte ne le dit pas'], answer: 0, explanation: 'சரி: « les boissons fermées sont acceptées »; சாப்பிடுவது மட்டுமே தடை.' }
    ]
  },
  {
    id: 10,
    title: { fr: 'Une lettre de la CAF', ta: 'குடும்ப உதவி அலுவலகத்தின் கடிதம்' },
    intro: 'ஓர் அலுவலகக் கடிதத்தைப் படித்து, அது ஏன் அனுப்பப்பட்டது, நீங்கள் என்ன செய்ய வேண்டும், எப்போதுக்குள் என்பதைப் புரிந்துகொள்ளுங்கள்.',
    situation: 'குடும்ப உதவித் தொகை அலுவலகத்திலிருந்து (CAF) உங்களுக்கு ஒரு கடிதம் வந்திருக்கிறது. கவனமாகப் படியுங்கள்.',
    document: {
      kind: 'Lettre administrative',
      title: 'Objet : votre aide au logement',
      paragraphs: [
        'Madame, Monsieur,',
        'Nous avons bien reçu votre demande d’aide au logement du 3 octobre. Pour étudier votre dossier, il nous manque un document : votre dernière quittance de loyer.',
        'Merci de nous envoyer ce document avant le 15 novembre. Vous pouvez le déposer sur votre espace personnel, sur le site de la CAF, ou l’envoyer par courrier.',
        'Sans ce document, nous ne pourrons pas calculer votre aide. Pour toute question, appelez-nous du lundi au vendredi, de 9 h à 16 h.',
        'Veuillez agréer, Madame, Monsieur, nos salutations distinguées.'
      ],
      ta: [
        'அம்மையீர், ஐயா,',
        'அக்டோபர் 3 அன்று நீங்கள் அனுப்பிய வீட்டு உதவித் தொகை விண்ணப்பம் எங்களுக்குக் கிடைத்தது. உங்கள் கோப்பை ஆய்வு செய்ய ஓர் ஆவணம் குறைகிறது: உங்கள் கடைசி வாடகை ரசீது.',
        'இந்த ஆவணத்தை நவம்பர் 15க்கு முன் அனுப்புங்கள். CAF இணையதளத்தில் உங்கள் தனிப்பட்ட பக்கத்தில் பதிவேற்றலாம், அல்லது அஞ்சலில் அனுப்பலாம்.',
        'இந்த ஆவணம் இல்லாமல் உங்கள் உதவித் தொகையைக் கணக்கிட முடியாது. கேள்விகளுக்கு, திங்கள் முதல் வெள்ளி வரை காலை 9 முதல் மாலை 4 வரை எங்களை அழையுங்கள்.',
        'எங்கள் மரியாதைக்குரிய வணக்கங்கள்.'
      ]
    },
    glossary: [
      { fr: 'l’aide au logement', ta: 'வீட்டு வாடகை உதவித் தொகை' },
      { fr: 'le dossier', ta: 'கோப்பு (விண்ணப்பத்தின் எல்லா ஆவணங்களும்)' },
      { fr: 'la quittance de loyer', ta: 'வாடகை செலுத்திய ரசீது' },
      { fr: 'déposer', ta: 'சமர்ப்பித்தல், பதிவேற்றுதல்' },
      { fr: 'l’espace personnel', ta: 'இணையதளத்தில் உங்கள் தனிப்பட்ட பக்கம்' }
    ],
    expressions: [
      { fr: 'Nous avons bien reçu…', ta: '… எங்களுக்குக் கிடைத்தது (அலுவல் கடிதங்களின் வழக்கமான தொடக்கம்).' },
      { fr: 'Veuillez agréer…', ta: 'அலுவல் கடிதத்தின் மரியாதையான முடிவு வாக்கியம்.' }
    ],
    grammar: [
      { fr: 'il nous manque + nom', ta: '« il nous manque un document » = எங்களுக்கு ஓர் ஆவணம் குறைகிறது (தேவையானது இல்லை).' }
    ],
    questions: [
      { kind: 'intention', fr: 'Pourquoi la CAF écrit cette lettre ?', ta: 'CAF ஏன் இந்தக் கடிதத்தை எழுதுகிறது?', options: ['Pour demander un document manquant', 'Pour annoncer le montant de l’aide', 'Pour refuser la demande'], answer: 0, explanation: '« il nous manque un document » — குறைந்த ஓர் ஆவணத்தைக் கேட்க.' },
      { kind: 'info', fr: 'Quel document faut-il envoyer ?', ta: 'எந்த ஆவணத்தை அனுப்ப வேண்டும்?', options: ['Une pièce d’identité', 'La dernière quittance de loyer', 'Un bulletin de salaire'], answer: 1, explanation: '« votre dernière quittance de loyer » = கடைசி வாடகை ரசீது.' },
      { kind: 'nombre', fr: 'Quelle est la date limite ?', ta: 'கடைசித் தேதி எது?', options: ['Le 3 octobre', 'Le 15 novembre', 'Le 16 novembre'], answer: 1, explanation: '« avant le 15 novembre »; அக்டோபர் 3 என்பது விண்ணப்பம் அனுப்பிய தேதி.' },
      { kind: 'info', fr: 'Comment peut-on envoyer le document ?', ta: 'ஆவணத்தை எப்படி அனுப்பலாம்?', options: ['Seulement par courrier', 'En ligne ou par courrier', 'Seulement au guichet'], answer: 1, explanation: 'இணையதளத்தில் உங்கள் பக்கத்தில் பதிவேற்றலாம், அல்லது அஞ்சலில் அனுப்பலாம்.' },
      { kind: 'vf', fr: 'Sans ce document, l’aide ne peut pas être calculée.', ta: 'இந்த ஆவணம் இல்லாமல் உதவித் தொகையைக் கணக்கிட முடியாது. சரியா தவறா?', options: ['Vrai', 'Faux', 'Le texte ne le dit pas'], answer: 0, explanation: 'சரி: « Sans ce document, nous ne pourrons pas calculer votre aide. »' },
      { kind: 'vf', fr: 'On peut téléphoner à la CAF le samedi.', ta: 'சனிக்கிழமை CAF-ஐத் தொலைபேசியில் அழைக்கலாம். சரியா தவறா?', options: ['Vrai', 'Faux', 'Le texte ne le dit pas'], answer: 1, explanation: 'தவறு: « du lundi au vendredi » — திங்கள் முதல் வெள்ளி வரை மட்டும்.' }
    ]
  }
];

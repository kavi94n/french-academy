// Histoires graduées A1 : textes originaux, phrases courtes, présent, vie quotidienne et nature.
// Chaque phrase : fr + ta. Questions : prompt tamoul, options françaises, options[0] = bonne réponse
// (l'ordre est mélangé à l'affichage). Lues par scripts/generate-audio.mjs (--level A1).
export default [
  {
    id: 'marche-du-samedi',
    level: 'A1',
    emoji: '🧺',
    title: { fr: 'Le marché du samedi', ta: 'சனிக்கிழமைச் சந்தை' },
    sentences: [
      { fr: 'C’est samedi matin.', ta: 'இன்று சனிக்கிழமை காலை.' },
      { fr: 'Priya va au marché avec sa fille, Meena.', ta: 'பிரியா தன் மகள் மீனாவுடன் சந்தைக்குச் செல்கிறாள்.' },
      { fr: 'Il fait beau et le ciel est bleu.', ta: 'வானிலை நன்றாக இருக்கிறது; வானம் நீலமாக இருக்கிறது.' },
      { fr: 'Au marché, il y a beaucoup de fruits et de légumes.', ta: 'சந்தையில் நிறைய பழங்களும் காய்கறிகளும் இருக்கின்றன.' },
      { fr: 'Priya achète des tomates, des oignons et des bananes.', ta: 'பிரியா தக்காளி, வெங்காயம், வாழைப்பழம் வாங்குகிறாள்.' },
      { fr: 'Meena aime les mangues, mais elles sont chères aujourd’hui.', ta: 'மீனாவுக்கு மாம்பழம் பிடிக்கும், ஆனால் இன்று அவை விலை அதிகம்.' },
      { fr: '« Combien coûtent les mangues ? » demande Priya.', ta: '«மாம்பழம் எவ்வளவு?» என்று பிரியா கேட்கிறாள்.' },
      { fr: '« Trois euros le kilo », répond le vendeur.', ta: '«கிலோ மூன்று யூரோ» என்று விற்பனையாளர் பதில் சொல்கிறார்.' },
      { fr: 'Priya achète deux mangues pour Meena.', ta: 'பிரியா மீனாவுக்காக இரண்டு மாம்பழங்கள் வாங்குகிறாள்.' },
      { fr: 'À la maison, elles préparent un curry de légumes ensemble.', ta: 'வீட்டில், இருவரும் சேர்ந்து காய்கறிக் கறி சமைக்கிறார்கள்.' }
    ],
    note: '«il y a» = …இருக்கிறது / இருக்கின்றன. ஒருமைக்கும் பன்மைக்கும் ஒரே வடிவம்: il y a un marché, il y a des fruits.',
    questions: [
      { fr: 'Avec qui Priya va-t-elle au marché ?', prompt: 'பிரியா யாருடன் சந்தைக்குச் செல்கிறாள்?', options: ['Avec sa fille.', 'Avec son mari.', 'Avec une amie.', 'Seule.'] },
      { fr: 'Combien coûte le kilo de mangues ?', prompt: 'மாம்பழம் கிலோ என்ன விலை?', options: ['Trois euros.', 'Deux euros.', 'Dix euros.', 'Un euro.'] },
      { fr: 'Que font-elles à la maison ?', prompt: 'வீட்டில் அவர்கள் என்ன செய்கிறார்கள்?', options: ['Elles préparent un curry.', 'Elles regardent la télé.', 'Elles dorment.', 'Elles vont à l’école.'] }
    ]
  },
  {
    id: 'la-pluie',
    level: 'A1',
    emoji: '🌧️',
    title: { fr: 'La pluie', ta: 'மழை' },
    sentences: [
      { fr: 'Arun habite à Paris.', ta: 'அருண் பாரிஸில் வசிக்கிறார்.' },
      { fr: 'Ce matin, il pleut beaucoup.', ta: 'இன்று காலை நிறைய மழை பெய்கிறது.' },
      { fr: 'Arun prend son parapluie et son manteau.', ta: 'அருண் தன் குடையையும் மேலங்கியையும் எடுத்துக்கொள்கிறார்.' },
      { fr: 'Dans la rue, les gens marchent vite.', ta: 'தெருவில் மக்கள் வேகமாக நடக்கிறார்கள்.' },
      { fr: 'Arun pense à Jaffna.', ta: 'அருண் யாழ்ப்பாணத்தை நினைக்கிறார்.' },
      { fr: 'Là-bas, la pluie est chaude et les arbres sont très verts.', ta: 'அங்கே மழை வெதுவெதுப்பானது; மரங்கள் மிகவும் பச்சையாக இருக்கும்.' },
      { fr: 'Ici, la pluie est froide.', ta: 'இங்கே மழை குளிராக இருக்கிறது.' },
      { fr: 'Mais Arun sourit : la pluie aide les fleurs du parc.', ta: 'ஆனால் அருண் புன்னகைக்கிறார்: மழை பூங்காவின் பூக்களுக்கு உதவுகிறது.' },
      { fr: 'Le soir, le soleil revient.', ta: 'மாலையில் சூரியன் மீண்டும் வருகிறது.' }
    ],
    note: 'வானிலை சொல்ல «il» பயன்படும், அது யாரையும் குறிக்காது: il pleut (மழை பெய்கிறது), il fait beau (வானிலை நன்றாக இருக்கிறது), il fait froid (குளிராக இருக்கிறது).',
    questions: [
      { fr: 'Quel temps fait-il ce matin ?', prompt: 'இன்று காலை வானிலை எப்படி?', options: ['Il pleut.', 'Il fait chaud.', 'Il neige.', 'Il fait beau.'] },
      { fr: 'À quelle ville Arun pense-t-il ?', prompt: 'அருண் எந்த ஊரை நினைக்கிறார்?', options: ['Jaffna.', 'Lyon.', 'Chennai.', 'Marseille.'] },
      { fr: 'Que se passe-t-il le soir ?', prompt: 'மாலையில் என்ன நடக்கிறது?', options: ['Le soleil revient.', 'Il neige.', 'Arun dort au parc.', 'Le parc ferme.'] }
    ]
  },
  {
    id: 'premier-jour',
    level: 'A1',
    emoji: '🛒',
    title: { fr: 'Le premier jour au travail', ta: 'வேலையின் முதல் நாள்' },
    sentences: [
      { fr: 'Aujourd’hui, c’est le premier jour de Karthik au travail.', ta: 'இன்று கார்த்திக்கின் வேலையின் முதல் நாள்.' },
      { fr: 'Il travaille dans un supermarché.', ta: 'அவர் ஒரு பல்பொருள் அங்காடியில் வேலை செய்கிறார்.' },
      { fr: 'Il arrive à huit heures.', ta: 'அவர் எட்டு மணிக்கு வருகிறார்.' },
      { fr: 'Sa collègue s’appelle Julie.', ta: 'அவருடன் வேலை செய்பவரின் பெயர் ஜூலி.' },
      { fr: '« Bonjour, je m’appelle Karthik. Je suis nouveau. »', ta: '«வணக்கம், என் பெயர் கார்த்திக். நான் புதிதாகச் சேர்ந்தவன்.»' },
      { fr: '« Bienvenue ! Tu peux ranger les bouteilles d’eau ? »', ta: '«வருக! தண்ணீர்ப் பாட்டில்களை அடுக்கி வைக்க முடியுமா?»' },
      { fr: 'Karthik travaille bien et il pose des questions.', ta: 'கார்த்திக் நன்றாக வேலை செய்கிறார், கேள்விகளும் கேட்கிறார்.' },
      { fr: 'À midi, ils mangent ensemble.', ta: 'மதியம் அவர்கள் சேர்ந்து சாப்பிடுகிறார்கள்.' },
      { fr: 'Le soir, Karthik est fatigué, mais content.', ta: 'மாலையில் கார்த்திக் களைப்பாக இருக்கிறார், ஆனால் மகிழ்ச்சியாக இருக்கிறார்.' }
    ],
    note: '-er வினைகள் நிகழ்காலத்தில்: il travaille, il arrive, ils mangent. -e, -ent முடிவுகள் ஒலிக்காது: il mange, ils mangent ஒரே மாதிரி ஒலிக்கும்.',
    questions: [
      { fr: 'Où Karthik travaille-t-il ?', prompt: 'கார்த்திக் எங்கே வேலை செய்கிறார்?', options: ['Dans un supermarché.', 'Dans une école.', 'Dans un hôpital.', 'Dans un restaurant.'] },
      { fr: 'À quelle heure arrive-t-il ?', prompt: 'அவர் எத்தனை மணிக்கு வருகிறார்?', options: ['À huit heures.', 'À midi.', 'À dix heures.', 'À six heures.'] },
      { fr: 'Comment est Karthik le soir ?', prompt: 'மாலையில் கார்த்திக் எப்படி இருக்கிறார்?', options: ['Fatigué, mais content.', 'Triste.', 'Malade.', 'En colère.'] }
    ]
  },
  {
    id: 'jardin-de-mamie',
    level: 'A1',
    emoji: '🌳',
    title: { fr: 'Le jardin de Mamie', ta: 'பாட்டியின் தோட்டம்' },
    sentences: [
      { fr: 'La grand-mère de Meena a un petit jardin.', ta: 'மீனாவின் பாட்டிக்கு ஒரு சிறிய தோட்டம் இருக்கிறது.' },
      { fr: 'Dans le jardin, il y a un manguier, des fleurs et des tomates.', ta: 'தோட்டத்தில் ஒரு மாமரமும், பூக்களும், தக்காளிச் செடிகளும் இருக்கின்றன.' },
      { fr: 'Chaque matin, la grand-mère arrose les plantes.', ta: 'ஒவ்வொரு காலையும் பாட்டி செடிகளுக்குத் தண்ணீர் ஊற்றுகிறார்.' },
      { fr: 'Meena regarde les oiseaux sur l’arbre.', ta: 'மீனா மரத்தின் மேல் இருக்கும் பறவைகளைப் பார்க்கிறாள்.' },
      { fr: '« Mamie, pourquoi tu parles aux plantes ? »', ta: '«பாட்டி, நீங்கள் ஏன் செடிகளுடன் பேசுகிறீர்கள்?»' },
      { fr: '« Parce que les plantes aiment la musique et l’amour ! »', ta: '«ஏனென்றால் செடிகளுக்கு இசையும் அன்பும் பிடிக்கும்!»' },
      { fr: 'Meena rit.', ta: 'மீனா சிரிக்கிறாள்.' },
      { fr: 'Elle prend un arrosoir et elle aide sa grand-mère.', ta: 'அவள் ஒரு பூவாளியை எடுத்து, பாட்டிக்கு உதவுகிறாள்.' }
    ],
    note: '«pourquoi ?» = ஏன்? அதற்குப் பதில் «parce que…» = ஏனென்றால்… பிரெஞ்சில் பாட்டியிடமும் «tu» சொல்லலாம்: குடும்பத்துக்குள் நெருக்கத்தைக் காட்டும்.',
    questions: [
      { fr: 'Qu’est-ce qu’il y a dans le jardin ?', prompt: 'தோட்டத்தில் என்ன இருக்கிறது?', options: ['Un manguier, des fleurs et des tomates.', 'Une voiture et un vélo.', 'Une piscine.', 'Des vaches.'] },
      { fr: 'Que fait la grand-mère chaque matin ?', prompt: 'பாட்டி ஒவ்வொரு காலையும் என்ன செய்கிறார்?', options: ['Elle arrose les plantes.', 'Elle dort.', 'Elle va au marché.', 'Elle regarde la télé.'] },
      { fr: 'Que fait Meena à la fin ?', prompt: 'கடைசியில் மீனா என்ன செய்கிறாள்?', options: ['Elle aide sa grand-mère.', 'Elle pleure.', 'Elle part à l’école.', 'Elle mange une mangue.'] }
    ]
  },
  {
    id: 'bus-du-matin',
    level: 'A1',
    emoji: '🚌',
    title: { fr: 'Le bus du matin', ta: 'காலைப் பேருந்து' },
    sentences: [
      { fr: 'Selvi prend le bus tous les matins.', ta: 'செல்வி தினமும் காலையில் பேருந்தில் செல்கிறாள்.' },
      { fr: 'Le bus arrive à sept heures et quart.', ta: 'பேருந்து ஏழே கால் மணிக்கு வருகிறது.' },
      { fr: 'Aujourd’hui, il y a beaucoup de monde.', ta: 'இன்று நிறைய மக்கள் இருக்கிறார்கள்.' },
      { fr: 'Une vieille dame monte avec un gros sac.', ta: 'ஒரு வயதான பெண்மணி ஒரு பெரிய பையுடன் ஏறுகிறார்.' },
      { fr: 'Selvi se lève et dit : « Asseyez-vous, madame. »', ta: 'செல்வி எழுந்து, «உட்காருங்கள், அம்மா» என்கிறாள்.' },
      { fr: '« Merci, vous êtes très gentille ! »', ta: '«நன்றி, நீங்கள் மிகவும் அன்பானவர்!»' },
      { fr: 'Par la fenêtre, Selvi regarde les arbres du parc.', ta: 'ஜன்னல் வழியாக செல்வி பூங்காவின் மரங்களைப் பார்க்கிறாள்.' },
      { fr: 'Les feuilles sont jaunes et rouges : c’est l’automne.', ta: 'இலைகள் மஞ்சளாகவும் சிவப்பாகவும் இருக்கின்றன: இது இலையுதிர்காலம்.' },
      { fr: 'À huit heures, Selvi arrive à l’école.', ta: 'எட்டு மணிக்கு செல்வி பள்ளிக்கு வந்து சேர்கிறாள்.' }
    ],
    note: 'நேரம் சொல்ல: sept heures (7:00), sept heures et quart (7:15), sept heures et demie (7:30), huit heures moins le quart (7:45 — எட்டுக்குக் கால் குறைவு).',
    questions: [
      { fr: 'À quelle heure arrive le bus ?', prompt: 'பேருந்து எத்தனை மணிக்கு வருகிறது?', options: ['À sept heures et quart.', 'À huit heures.', 'À midi.', 'À six heures.'] },
      { fr: 'Que fait Selvi dans le bus ?', prompt: 'பேருந்தில் செல்வி என்ன செய்கிறாள்?', options: ['Elle donne sa place à une dame.', 'Elle dort.', 'Elle mange.', 'Elle téléphone.'] },
      { fr: 'C’est quelle saison ?', prompt: 'இது எந்தக் காலம்?', options: ['L’automne.', 'L’été.', 'L’hiver.', 'Le printemps.'] }
    ]
  },
  {
    id: 'soiree-en-famille',
    level: 'A1',
    emoji: '🏠',
    title: { fr: 'Une soirée en famille', ta: 'குடும்பத்துடன் ஒரு மாலை' },
    sentences: [
      { fr: 'Ce soir, toute la famille est à la maison.', ta: 'இன்று மாலை குடும்பம் முழுவதும் வீட்டில் இருக்கிறது.' },
      { fr: 'Le père prépare du riz et un curry de poisson.', ta: 'அப்பா சோறும் மீன் கறியும் சமைக்கிறார்.' },
      { fr: 'La mère aide Meena à faire ses devoirs.', ta: 'அம்மா மீனாவுக்கு வீட்டுப்பாடம் செய்ய உதவுகிறார்.' },
      { fr: 'Le petit frère joue avec le chat.', ta: 'தம்பி பூனையுடன் விளையாடுகிறான்.' },
      { fr: 'Dehors, il fait froid et il fait nuit.', ta: 'வெளியே குளிராக இருக்கிறது; இருட்டாகவும் இருக்கிறது.' },
      { fr: 'À huit heures, ils mangent ensemble.', ta: 'எட்டு மணிக்கு அவர்கள் சேர்ந்து சாப்பிடுகிறார்கள்.' },
      { fr: 'Ils parlent de leur journée en tamoul et en français.', ta: 'அவர்கள் தங்கள் நாளைப் பற்றித் தமிழிலும் பிரெஞ்சிலும் பேசுகிறார்கள்.' },
      { fr: 'Après le dîner, la grand-mère raconte une histoire.', ta: 'இரவு உணவுக்குப் பிறகு பாட்டி ஒரு கதை சொல்கிறார்.' }
    ],
    note: 'உடைமை (possession): le père de Meena = மீனாவின் அப்பா; ses devoirs = அவளுடைய வீட்டுப்பாடம்; leur journée = அவர்களுடைய நாள் (பலருக்கு ஒரு பொருள்).',
    questions: [
      { fr: 'Qu’est-ce que le père cuisine ?', prompt: 'அப்பா என்ன சமைக்கிறார்?', options: ['Du riz et un curry de poisson.', 'Une pizza.', 'Des pâtes.', 'Une soupe.'] },
      { fr: 'Que fait le petit frère ?', prompt: 'தம்பி என்ன செய்கிறான்?', options: ['Il joue avec le chat.', 'Il fait ses devoirs.', 'Il dort.', 'Il regarde la télé.'] },
      { fr: 'Qui raconte une histoire après le dîner ?', prompt: 'இரவு உணவுக்குப் பிறகு யார் கதை சொல்கிறார்?', options: ['La grand-mère.', 'Le père.', 'Meena.', 'Le petit frère.'] }
    ]
  }
];

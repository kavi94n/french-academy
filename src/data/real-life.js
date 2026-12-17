// Parcours « vie réelle » : situations pratiques ORIGINALES, à faire relire (français et tamoul).
// Chaque scène : un objectif (ta), un dialogue entre l'élève (learner) et une autre personne
// (partner), des phrases clés, un conseil pratique et le thème culture associé.
// Une réplique de l'élève avec `wrong` devient une étape du jeu de rôle : la bonne réponse est la
// réplique elle-même, `wrong` contient deux réponses fausses, `why` explique en tamoul.
// Les noms sont inventés. Les règles administratives changent : le conseil renvoie au site officiel.
export default [
  {
    id: 'boulangerie',
    level: 'A1',
    emoji: '🥖',
    title: { fr: 'À la boulangerie', ta: 'பேக்கரியில்' },
    goal: 'பேக்கரியில் மரியாதையாக ரொட்டி கேட்கவும், விலையைப் புரிந்துகொள்ளவும், அட்டையால் பணம் செலுத்தவும் கற்றுக்கொள்வீர்கள்.',
    learner: { fr: 'Priya', ta: 'பிரியா' },
    partner: { fr: 'la boulangère', ta: 'பேக்கரி ஊழியர்' },
    culture: 'repas',
    lines: [
      { who: 'partner', fr: 'Bonjour madame, qu’est-ce que je vous sers ?', ta: 'வணக்கம் அம்மா, உங்களுக்கு என்ன வேண்டும்?' },
      {
        who: 'learner', fr: 'Bonjour, je voudrais une baguette, s’il vous plaît.', ta: 'வணக்கம், தயவுசெய்து எனக்கு ஒரு பகெட் ரொட்டி வேண்டும்.',
        wrong: ['Donne-moi une baguette.', 'Je suis une baguette, s’il vous plaît.'],
        why: '«Je voudrais» என்பது மரியாதையாகக் கேட்கும் முறை. «Donne-moi» நெருங்கியவர்களிடம் சொல்லும் கட்டளை வடிவம். «Je suis» = நான் …ஆக இருக்கிறேன்.'
      },
      { who: 'partner', fr: 'Bien cuite ou pas trop cuite ?', ta: 'நன்றாக வெந்ததா, அதிகம் வேகாததா?' },
      {
        who: 'learner', fr: 'Pas trop cuite, merci.', ta: 'அதிகம் வேகாதது, நன்றி.',
        wrong: ['Oui, merci.', 'Une heure, merci.'],
        why: 'இது «இதுவா அதுவா?» என்ற கேள்வி; «oui» பொருந்தாது. இரண்டில் ஒன்றைத் தேர்ந்தெடுத்துச் சொல்ல வேண்டும்.'
      },
      { who: 'partner', fr: 'Avec ceci ?', ta: 'இதோடு வேறு ஏதாவது?' },
      {
        who: 'learner', fr: 'Deux croissants, s’il vous plaît.', ta: 'தயவுசெய்து இரண்டு குரோசான்.',
        wrong: ['Deux croissants, s’il te plaît.', 'C’est tout, deux croissants ?'],
        why: 'கடையில் தெரியாதவரிடம் «s’il vous plaît» சொல்லுங்கள். «s’il te plaît» நண்பர்களிடமும் குடும்பத்தினரிடமும் மட்டும்.'
      },
      { who: 'partner', fr: 'Ça fait trois euros vingt.', ta: 'மொத்தம் மூன்று யூரோ இருபது சென்ட்.' },
      {
        who: 'learner', fr: 'Je peux payer par carte ?', ta: 'நான் அட்டையால் பணம் செலுத்தலாமா?',
        wrong: ['Vous payez par carte ?', 'Je peux manger par carte ?'],
        why: '«Je peux payer…?» = நான் பணம் செலுத்தலாமா? «Vous payez ?» என்றால் ஊழியர் பணம் செலுத்துகிறாரா என்று கேட்பதாகிவிடும்.'
      },
      { who: 'partner', fr: 'Bien sûr. Merci, bonne journée !', ta: 'நிச்சயமாக. நன்றி, நல்ல நாளாக அமையட்டும்!' },
      { who: 'learner', fr: 'Merci, vous aussi. Au revoir !', ta: 'நன்றி, உங்களுக்கும். போய் வருகிறேன்!' }
    ],
    phrases: [
      { fr: 'Je voudrais une baguette, s’il vous plaît.', ta: 'தயவுசெய்து எனக்கு ஒரு பகெட் ரொட்டி வேண்டும்.' },
      { fr: 'Avec ceci ?', ta: 'இதோடு வேறு ஏதாவது?' },
      { fr: 'C’est tout, merci.', ta: 'அவ்வளவுதான், நன்றி.' },
      { fr: 'Ça fait combien ?', ta: 'மொத்தம் எவ்வளவு?' },
      { fr: 'Je peux payer par carte ?', ta: 'நான் அட்டையால் பணம் செலுத்தலாமா?' }
    ],
    tip: 'பேக்கரியில் நுழைந்ததும் முதலில் «Bonjour» சொல்லுங்கள். «Avec ceci ?» என்று கேட்டால், வேறு எதுவும் வேண்டாம் என்றால் «C’est tout, merci» (அவ்வளவுதான், நன்றி) என்று சொல்லலாம்.'
  },
  {
    id: 'demander-chemin',
    level: 'A1',
    emoji: '🧭',
    title: { fr: 'Demander son chemin', ta: 'வழி கேட்டல்' },
    goal: 'தெருவில் ஒருவரிடம் மரியாதையாக வழி கேட்கவும், «நேராக, இடது, வலது» போன்ற வழிகாட்டல்களைப் புரிந்துகொள்ளவும் கற்றுக்கொள்வீர்கள்.',
    learner: { fr: 'Arun', ta: 'அருண்' },
    partner: { fr: 'un passant', ta: 'வழிப்போக்கர்' },
    culture: 'transports',
    lines: [
      {
        who: 'learner', fr: 'Excusez-moi, monsieur. La gare, c’est où, s’il vous plaît ?', ta: 'மன்னிக்கவும் ஐயா. தயவுசெய்து, ரயில் நிலையம் எங்கே இருக்கிறது?',
        wrong: ['Où est la gare, toi ?', 'Excusez-moi, monsieur. La gare est fermée ?'],
        why: 'தெரியாதவரிடம் முதலில் «Excusez-moi» சொல்லிவிட்டுக் கேளுங்கள். «toi» மரியாதைக் குறைவு. «fermée ?» = மூடியிருக்கிறதா என்று கேட்பது, இடத்தைக் கேட்பது அல்ல.'
      },
      { who: 'partner', fr: 'Allez tout droit, puis tournez à gauche au feu.', ta: 'நேராகச் செல்லுங்கள், பிறகு போக்குவரத்து விளக்கில் இடப்பக்கம் திரும்புங்கள்.' },
      {
        who: 'learner', fr: 'Tout droit, puis à gauche au feu. C’est loin ?', ta: 'நேராக, பிறகு விளக்கில் இடப்பக்கம். தூரமா?',
        wrong: ['Tout droit, puis à droite au feu. C’est loin ?', 'Tournez à gauche, monsieur !'],
        why: 'கேட்டதைத் திரும்பச் சொல்லிச் சரிபார்ப்பது நல்ல பழக்கம். gauche = இடது, droite = வலது — கவனமாகக் கேளுங்கள்.'
      },
      { who: 'partner', fr: 'Non, c’est à cinq minutes à pied.', ta: 'இல்லை, நடந்தால் ஐந்து நிமிடம்.' },
      {
        who: 'learner', fr: 'Et pour aller à l’hôpital, il y a un bus ?', ta: 'மருத்துவமனைக்குப் போகப் பேருந்து இருக்கிறதா?',
        wrong: ['Et pour aller à l’hôpital, il est un bus ?', 'Et pour aller à l’hôpital, j’ai un bus ?'],
        why: '«…இருக்கிறதா?» என்று கேட்க «il y a». «il est» = அவன் / அது …ஆக இருக்கிறது. «j’ai» = என்னிடம் இருக்கிறது.'
      },
      { who: 'partner', fr: 'Oui, le bus 12 part devant la gare.', ta: 'ஆம், 12-ஆம் எண் பேருந்து ரயில் நிலையத்தின் முன்னால் புறப்படுகிறது.' },
      {
        who: 'learner', fr: 'Merci beaucoup, monsieur. Bonne journée !', ta: 'மிக்க நன்றி ஐயா. நல்ல நாளாக அமையட்டும்!',
        wrong: ['De rien, monsieur. Bonne journée !', 'Merci beaucoup, monsieur. Bonne nuit !'],
        why: '«De rien» (பரவாயில்லை) என்பது ஒருவர் நன்றி சொல்லும்போது தரும் பதில். பகலில் «Bonne journée»; «Bonne nuit» இரவில் தூங்கப் போகும்போது மட்டும்.'
      },
      { who: 'partner', fr: 'De rien, bonne journée !', ta: 'பரவாயில்லை, நல்ல நாளாக அமையட்டும்!' }
    ],
    phrases: [
      { fr: 'Excusez-moi, la gare, c’est où ?', ta: 'மன்னிக்கவும், ரயில் நிலையம் எங்கே?' },
      { fr: 'tout droit, à gauche, à droite', ta: 'நேராக, இடப்பக்கம், வலப்பக்கம்' },
      { fr: 'C’est loin ?', ta: 'தூரமா?' },
      { fr: 'C’est à cinq minutes à pied.', ta: 'நடந்தால் ஐந்து நிமிடம்.' },
      { fr: 'Vous pouvez répéter plus lentement, s’il vous plaît ?', ta: 'தயவுசெய்து மெதுவாக மீண்டும் சொல்ல முடியுமா?' }
    ],
    tip: 'வழி கேட்டதும், கேட்டதைத் திரும்பச் சொல்லுங்கள் («Tout droit, puis à gauche ?»). தவறாகப் புரிந்திருந்தால் அவர் உடனே திருத்துவார். வேகமாகப் பேசினால் «Vous pouvez répéter plus lentement ?» என்று கேட்கத் தயங்காதீர்கள்.'
  },
  {
    id: 'pharmacie',
    level: 'A1',
    emoji: '💊',
    title: { fr: 'À la pharmacie', ta: 'மருந்தகத்தில்' },
    goal: 'மருந்தகத்தில் எங்கே வலிக்கிறது, எத்தனை நாளாக என்று சொல்லவும், மருந்தை எப்படி எடுப்பது என்று கேட்கவும் கற்றுக்கொள்வீர்கள்.',
    learner: { fr: 'Meena', ta: 'மீனா' },
    partner: { fr: 'la pharmacienne', ta: 'மருந்தாளர்' },
    culture: 'sante',
    lines: [
      { who: 'partner', fr: 'Bonjour madame, je vous écoute.', ta: 'வணக்கம் அம்மா, சொல்லுங்கள்.' },
      {
        who: 'learner', fr: 'Bonjour, j’ai mal à la gorge depuis deux jours.', ta: 'வணக்கம், இரண்டு நாட்களாக எனக்குத் தொண்டை வலிக்கிறது.',
        wrong: ['Bonjour, je suis mal à la gorge depuis deux jours.', 'Bonjour, j’ai mal au gorge depuis deux jours.'],
        why: 'வலியைச் சொல்ல «avoir mal à»: «j’ai mal», «je suis mal» அல்ல. «la gorge» பெண்பால், எனவே «à la gorge». «au» ஆண்பால் சொற்களுக்கு: au dos, au ventre.'
      },
      { who: 'partner', fr: 'Vous avez de la fièvre ?', ta: 'உங்களுக்குக் காய்ச்சல் இருக்கிறதா?' },
      {
        who: 'learner', fr: 'Non, je n’ai pas de fièvre.', ta: 'இல்லை, எனக்குக் காய்ச்சல் இல்லை.',
        wrong: ['Non, je n’ai pas de la fièvre.', 'Non, je ne suis pas de fièvre.'],
        why: 'எதிர்மறையில் (négation) «de la» என்பது «de» ஆக மாறும்: j’ai de la fièvre → je n’ai pas de fièvre. காய்ச்சலுக்கும் «avoir».'
      },
      { who: 'partner', fr: 'Prenez ces pastilles trois fois par jour. Si ça ne va pas mieux, allez voir un médecin.', ta: 'இந்த மாத்திரைகளை நாளுக்கு மூன்று முறை எடுங்கள். சரியாகவில்லை என்றால், மருத்துவரிடம் செல்லுங்கள்.' },
      {
        who: 'learner', fr: 'D’accord. Je les prends avant ou après le repas ?', ta: 'சரி. இவற்றைச் சாப்பாட்டுக்கு முன்பா பின்பா எடுக்க வேண்டும்?',
        wrong: ['D’accord. Vous les prenez avant ou après le repas ?', 'D’accord. Je les prends avant ou après la nuit ?'],
        why: '«Je les prends» = நான் அவற்றை எடுக்கிறேன். «Vous les prenez» என்றால் மருந்தாளர் எடுப்பதாகப் பொருள் ஆகிவிடும்.'
      },
      { who: 'partner', fr: 'Après le repas. Ça fait six euros.', ta: 'சாப்பாட்டுக்குப் பின். ஆறு யூரோ.' },
      {
        who: 'learner', fr: 'Voilà. Merci, au revoir !', ta: 'இதோ. நன்றி, போய் வருகிறேன்!',
        wrong: ['Voilà. De rien, au revoir !', 'Voilà. Pardon, au revoir !'],
        why: 'உதவி பெற்றது நீங்கள், எனவே «Merci». «De rien» என்பது நன்றிக்குத் தரும் பதில்; «Pardon» = மன்னிக்கவும்.'
      }
    ],
    phrases: [
      { fr: 'J’ai mal à la tête.', ta: 'எனக்குத் தலை வலிக்கிறது.' },
      { fr: 'J’ai mal au ventre.', ta: 'எனக்கு வயிறு வலிக்கிறது.' },
      { fr: 'depuis deux jours', ta: 'இரண்டு நாட்களாக' },
      { fr: 'Je n’ai pas de fièvre.', ta: 'எனக்குக் காய்ச்சல் இல்லை.' },
      { fr: 'avant ou après le repas', ta: 'சாப்பாட்டுக்கு முன்பா பின்பா' }
    ],
    tip: 'மருந்தகத்தை (la pharmacie) பச்சைச் சிலுவை அடையாளத்தால் அறியலாம். சிறிய உடல்நலப் பிரச்சினைகளுக்கு அங்கே ஆலோசனை கேட்கலாம். அவசர நிலையில் 15 (SAMU) அல்லது 112 அழையுங்கள். இந்த உரையாடல் மொழிப் பயிற்சி மட்டுமே, மருத்துவ ஆலோசனை அல்ல.'
  },
  {
    id: 'rendez-vous-medecin',
    level: 'A2',
    emoji: '📞',
    title: { fr: 'Prendre rendez-vous chez le médecin', ta: 'மருத்துவரிடம் சந்திப்பு நேரம் பதிவு செய்தல்' },
    goal: 'தொலைபேசியில் மருத்துவரிடம் சந்திப்பு நேரம் கேட்கவும், குழந்தையின் உடல்நிலையை விளக்கவும், உங்கள் பெயரை எழுத்துக்கூட்டிச் சொல்லவும் கற்றுக்கொள்வீர்கள்.',
    learner: { fr: 'Karthik', ta: 'கார்த்திக்' },
    partner: { fr: 'la secrétaire médicale', ta: 'மருத்துவ அலுவலகச் செயலர்' },
    culture: 'sante',
    lines: [
      { who: 'partner', fr: 'Cabinet du docteur Martin, bonjour.', ta: 'டாக்டர் மார்த்தன் மருத்துவ அலுவலகம், வணக்கம்.' },
      {
        who: 'learner', fr: 'Bonjour madame, je voudrais prendre rendez-vous pour mon fils, s’il vous plaît.', ta: 'வணக்கம் அம்மா, என் மகனுக்கு ஒரு சந்திப்பு நேரம் பதிவு செய்ய விரும்புகிறேன்.',
        wrong: ['Bonjour madame, je voudrais rendre visite à mon fils, s’il vous plaît.', 'Bonjour madame, je veux le docteur maintenant !'],
        why: '«prendre rendez-vous» = சந்திப்பு நேரம் பதிவு செய்தல். «rendre visite à» = ஒருவரைப் பார்க்கச் செல்லுதல். «Je veux … maintenant !» கடுமையாக ஒலிக்கும்.'
      },
      { who: 'partner', fr: 'Qu’est-ce qu’il a ?', ta: 'அவனுக்கு என்ன ஆச்சு?' },
      {
        who: 'learner', fr: 'Il a de la fièvre depuis hier soir et il tousse.', ta: 'நேற்று இரவு முதல் அவனுக்குக் காய்ச்சல், இருமலும் இருக்கிறது.',
        wrong: ['Il est de la fièvre depuis hier soir et il tousse.', 'Il a de la fièvre pendant hier soir et il tousse.'],
        why: 'காய்ச்சலுக்கு «avoir»: il a de la fièvre. தொடங்கி இன்னும் தொடர்வதற்கு «depuis» (…முதல்). «pendant» = …நேரத்தின்போது.'
      },
      { who: 'partner', fr: 'Le docteur peut le voir demain à neuf heures et quart. Ça vous va ?', ta: 'டாக்டர் நாளை ஒன்பதே கால் மணிக்கு அவனைப் பார்க்கலாம். உங்களுக்குச் சரியா?' },
      {
        who: 'learner', fr: 'Oui, ça me va. Merci beaucoup.', ta: 'ஆம், எனக்குச் சரி. மிக்க நன்றி.',
        wrong: ['Oui, ça vous va. Merci beaucoup.', 'Oui, je vais. Merci beaucoup.'],
        why: '«Ça vous va ?» = உங்களுக்குச் சரியா? பதிலில் «vous» என்பது «me» ஆக மாறும்: «Ça me va» = எனக்குச் சரி.'
      },
      { who: 'partner', fr: 'C’est à quel nom ?', ta: 'எந்தப் பெயரில்?' },
      {
        who: 'learner', fr: 'Au nom de Karthik Kumar. Je l’épelle : K-A-R-T-H-I-K.', ta: 'கார்த்திக் குமார் என்ற பெயரில். எழுத்துக்கூட்டிச் சொல்கிறேன்: K-A-R-T-H-I-K.',
        wrong: ['C’est à neuf heures et quart.', 'Je suis le nom de Karthik Kumar.'],
        why: '«C’est à quel nom ?» என்று கேட்டால் «Au nom de …» என்று பதில் சொல்லுங்கள். தமிழ்ப் பெயர்கள் பிரெஞ்சுக்காரர்களுக்குப் புதியவை; எழுத்துக்கூட்டிச் சொல்வது (épeler) மிகவும் உதவும்.'
      },
      { who: 'partner', fr: 'Très bien, c’est noté. À demain, monsieur.', ta: 'சரி, குறித்துக்கொண்டேன். நாளை சந்திப்போம், ஐயா.' }
    ],
    phrases: [
      { fr: 'Je voudrais prendre rendez-vous.', ta: 'சந்திப்பு நேரம் பதிவு செய்ய விரும்புகிறேன்.' },
      { fr: 'Il a de la fièvre depuis hier.', ta: 'நேற்று முதல் அவனுக்குக் காய்ச்சல்.' },
      { fr: 'Ça me va.', ta: 'எனக்குச் சரி.' },
      { fr: 'C’est à quel nom ? — Au nom de…', ta: 'எந்தப் பெயரில்? — …என்ற பெயரில்.' },
      { fr: 'Je l’épelle.', ta: 'எழுத்துக்கூட்டிச் சொல்கிறேன்.' }
    ],
    tip: 'பல மருத்துவர்களிடம் இணையத்திலும் சந்திப்பு நேரம் பதிவு செய்யலாம்; ஆனாலும் தொலைபேசியில் பேசப் பழகுவது முக்கியம். உங்கள் பெயரை எழுத்துக்கூட்டிச் சொல்லப் பிரெஞ்சு எழுத்துகளின் ஒலிப்பைப் பயிற்சி செய்யுங்கள். குழந்தைக்குக் கடுமையான உடல்நலக் குறைவு என்றால் 15 அல்லது 112 அழையுங்கள்.'
  },
  {
    id: 'la-poste',
    level: 'A1',
    emoji: '📦',
    title: { fr: 'Envoyer un colis à la poste', ta: 'தபால் அலுவலகத்தில் பொதி அனுப்புதல்' },
    goal: 'வெளிநாட்டுக்குப் பொதி அனுப்பவும், உள்ளே என்ன இருக்கிறது என்று சொல்லவும், எத்தனை நாளில் சேரும் என்று கேட்கவும் கற்றுக்கொள்வீர்கள்.',
    learner: { fr: 'Selvi', ta: 'செல்வி' },
    partner: { fr: 'l’employé de la poste', ta: 'தபால் அலுவலக ஊழியர்' },
    culture: 'demarches',
    lines: [
      { who: 'partner', fr: 'Bonjour madame, c’est pour quoi ?', ta: 'வணக்கம் அம்மா, என்ன வேண்டும்?' },
      {
        who: 'learner', fr: 'Bonjour, je voudrais envoyer ce colis au Sri Lanka.', ta: 'வணக்கம், இந்தப் பொதியை இலங்கைக்கு அனுப்ப விரும்புகிறேன்.',
        wrong: ['Bonjour, je voudrais envoyer ce colis en Sri Lanka.', 'Bonjour, je voudrais recevoir ce colis au Sri Lanka.'],
        why: 'நாட்டின் பெயர் ஆண்பால் என்றால் «au»: au Sri Lanka, au Canada. பெண்பால் என்றால் «en»: en France, en Inde. «envoyer» = அனுப்புதல், «recevoir» = பெறுதல்.'
      },
      { who: 'partner', fr: 'Qu’est-ce qu’il y a dans le colis ?', ta: 'பொதியில் என்ன இருக்கிறது?' },
      {
        who: 'learner', fr: 'Il y a des vêtements et des livres pour ma famille.', ta: 'என் குடும்பத்துக்கான உடைகளும் புத்தகங்களும் இருக்கின்றன.',
        wrong: ['Il y a des vêtements et des livres pour mon famille.', 'Ils sont des vêtements et des livres pour ma famille.'],
        why: '«famille» பெண்பால், எனவே «ma famille». «…இருக்கின்றன» என்று சொல்ல «il y a».'
      },
      { who: 'partner', fr: 'D’accord. Vous remplissez ce formulaire, s’il vous plaît.', ta: 'சரி. தயவுசெய்து இந்தப் படிவத்தை நிரப்புங்கள்.' },
      {
        who: 'learner', fr: 'Excusez-moi, vous avez un stylo, s’il vous plaît ?', ta: 'மன்னிக்கவும், உங்களிடம் ஒரு பேனா இருக்கிறதா?',
        wrong: ['Excusez-moi, vous êtes un stylo, s’il vous plaît ?', 'Excusez-moi, tu as un stylo ?'],
        why: '«vous avez» = உங்களிடம் இருக்கிறது; «vous êtes» = நீங்கள் …ஆக இருக்கிறீர்கள். ஊழியரிடம் «tu» அல்ல, «vous».'
      },
      { who: 'partner', fr: 'Voilà. Le prix dépend du poids : je pèse le colis.', ta: 'இதோ. விலை எடையைப் பொறுத்தது: பொதியை எடை போடுகிறேன்.' },
      {
        who: 'learner', fr: 'Il arrive dans combien de temps ?', ta: 'இது எத்தனை நாளில் போய்ச் சேரும்?',
        wrong: ['Il arrive combien ?', 'Il arrive quand hier ?'],
        why: '«dans combien de temps ?» = எவ்வளவு நேரத்தில் / எத்தனை நாளில்? விலையைக் கேட்க «Ça coûte combien ?». எதிர்காலத்தைப் பற்றிக் கேட்கும்போது «hier» (நேற்று) பொருந்தாது.'
      },
      { who: 'partner', fr: 'Environ deux semaines. Voici votre reçu, gardez-le bien.', ta: 'சுமார் இரண்டு வாரங்கள். இதோ உங்கள் ரசீது, பத்திரமாக வைத்திருங்கள்.' }
    ],
    phrases: [
      { fr: 'Je voudrais envoyer ce colis.', ta: 'இந்தப் பொதியை அனுப்ப விரும்புகிறேன்.' },
      { fr: 'au Sri Lanka, au Canada, en Inde, en France', ta: 'இலங்கைக்கு, கனடாவுக்கு, இந்தியாவுக்கு, பிரான்சுக்கு' },
      { fr: 'Il y a des vêtements.', ta: 'உடைகள் இருக்கின்றன.' },
      { fr: 'Vous avez un stylo ?', ta: 'உங்களிடம் பேனா இருக்கிறதா?' },
      { fr: 'Il arrive dans combien de temps ?', ta: 'இது எத்தனை நாளில் போய்ச் சேரும்?' }
    ],
    tip: 'வெளிநாட்டுக்குப் பொதி அனுப்பும்போது உள்ளே இருப்பவற்றைப் படிவத்தில் எழுத வேண்டியிருக்கும். சில பொருட்களை அனுப்பத் தடை உண்டு; விலையும் சேரும் நாட்களும் மாறும் — அனுப்பும் முன் கேளுங்கள். ரசீதைப் பத்திரமாக வைத்திருங்கள்: பொதி எங்கே இருக்கிறது என்று அதன் எண்ணைக் கொண்டு பின்னர் பார்க்கலாம்.'
  },
  {
    id: 'ecole',
    level: 'A2',
    emoji: '🏫',
    title: { fr: 'Parler à la maîtresse', ta: 'பள்ளி ஆசிரியையுடன் பேசுதல்' },
    goal: 'குழந்தையின் ஆசிரியையிடம் உங்களை அறிமுகப்படுத்தவும், வராத நாளை விளக்கவும், வீட்டுப்பாடம் பற்றிக் கேட்கவும் கற்றுக்கொள்வீர்கள்.',
    learner: { fr: 'Anita', ta: 'அனிதா' },
    partner: { fr: 'la maîtresse', ta: 'ஆசிரியை' },
    culture: 'saluer',
    lines: [
      {
        who: 'learner', fr: 'Bonjour madame, je suis la maman de Nila. Vous avez deux minutes ?', ta: 'வணக்கம் அம்மா, நான் நிலாவின் அம்மா. உங்களுக்கு இரண்டு நிமிடம் இருக்கிறதா?',
        wrong: ['Bonjour madame, j’ai la maman de Nila. Vous avez deux minutes ?', 'Salut, je suis la maman de Nila. T’as deux minutes ?'],
        why: 'உங்களை அறிமுகப்படுத்த «je suis» (நான் …). «j’ai» = என்னிடம் இருக்கிறது. ஆசிரியரிடம் «Salut» அல்ல, «Bonjour madame»; «tu» அல்ல, «vous».'
      },
      { who: 'partner', fr: 'Bien sûr, madame. Je vous écoute.', ta: 'நிச்சயமாக அம்மா. சொல்லுங்கள்.' },
      {
        who: 'learner', fr: 'Nila était malade hier, elle n’est pas venue à l’école.', ta: 'நேற்று நிலாவுக்கு உடல்நலம் சரியில்லை; அவள் பள்ளிக்கு வரவில்லை.',
        wrong: ['Nila était malade hier, elle n’a pas venue à l’école.', 'Nila était malade demain, elle n’est pas venue à l’école.'],
        why: '«venir» இறந்த காலத்தில் (passé composé) «être» உடன் வரும்: elle est venue → elle n’est pas venue. «hier» = நேற்று, «demain» = நாளை.'
      },
      { who: 'partner', fr: 'Merci de me prévenir. Vous pouvez écrire un petit mot dans le cahier de liaison ?', ta: 'தெரிவித்ததற்கு நன்றி. தொடர்புக் குறிப்பேட்டில் ஒரு சிறு குறிப்பு எழுத முடியுமா?' },
      {
        who: 'learner', fr: 'Oui, je l’écris ce soir. Elle a des devoirs ?', ta: 'ஆம், இன்று மாலை எழுதுகிறேன். அவளுக்கு வீட்டுப்பாடம் இருக்கிறதா?',
        wrong: ['Oui, je l’écris hier soir. Elle a des devoirs ?', 'Oui, je l’écris ce soir. Elle est des devoirs ?'],
        why: 'இனி செய்யப்போவதற்கு «ce soir» (இன்று மாலை); «hier soir» = நேற்று மாலை. வீட்டுப்பாடம் இருப்பதைச் சொல்ல «avoir des devoirs».'
      },
      { who: 'partner', fr: 'Oui, elle doit lire la page douze pour jeudi.', ta: 'ஆம், வியாழக்கிழமைக்குள் அவள் பன்னிரண்டாம் பக்கத்தைப் படிக்க வேண்டும்.' },
      {
        who: 'learner', fr: 'D’accord, je vais l’aider. Merci, madame, bonne soirée !', ta: 'சரி, நான் அவளுக்கு உதவுவேன். நன்றி அம்மா, நல்ல மாலையாக அமையட்டும்!',
        wrong: ['D’accord, je vais lui aider. Merci, madame, bonne soirée !', 'D’accord, je vais l’aider. De rien, madame, bonne soirée !'],
        why: '«aider quelqu’un» — நேரடியாக வரும், எனவே «l’aider». தமிழில் «அவளுக்கு உதவ» என்று சொன்னாலும், பிரெஞ்சில் «lui» அல்ல. நன்றி சொல்ல வேண்டியது நீங்கள்: «Merci».'
      },
      { who: 'partner', fr: 'Bonne soirée, madame. À demain, Nila !', ta: 'நல்ல மாலை, அம்மா. நாளை பார்க்கலாம், நிலா!' }
    ],
    phrases: [
      { fr: 'Je suis la maman de Nila.', ta: 'நான் நிலாவின் அம்மா.' },
      { fr: 'Je suis le papa de Nila.', ta: 'நான் நிலாவின் அப்பா.' },
      { fr: 'Vous avez deux minutes ?', ta: 'உங்களுக்கு இரண்டு நிமிடம் இருக்கிறதா?' },
      { fr: 'Elle n’est pas venue à l’école.', ta: 'அவள் பள்ளிக்கு வரவில்லை.' },
      { fr: 'Elle a des devoirs ?', ta: 'அவளுக்கு வீட்டுப்பாடம் இருக்கிறதா?' }
    ],
    tip: 'பிரான்சின் பல தொடக்கப் பள்ளிகளில் «le cahier de liaison» என்ற குறிப்பேட்டின் வழியாகப் பெற்றோரும் ஆசிரியரும் செய்திகளைப் பரிமாறுகிறார்கள். அதைத் தினமும் பாருங்கள்; ஆசிரியர் எழுதிய குறிப்பின் கீழே கையெழுத்திடுங்கள்.'
  },
  {
    id: 'absence-travail',
    level: 'A2',
    emoji: '🤒',
    title: { fr: 'Prévenir son travail d’une absence', ta: 'வேலைக்கு வர முடியாததைத் தெரிவித்தல்' },
    goal: 'உடல்நலம் சரியில்லாதபோது மேலாளரைத் தொலைபேசியில் அழைத்து மரியாதையாகத் தெரிவிக்கவும், அடுத்து என்ன செய்வீர்கள் என்று சொல்லவும் கற்றுக்கொள்வீர்கள்.',
    learner: { fr: 'Arun', ta: 'அருண்' },
    partner: { fr: 'la responsable', ta: 'மேலாளர்' },
    culture: 'travail',
    lines: [
      { who: 'partner', fr: 'Allô, Claire Dubois, j’écoute.', ta: 'ஹலோ, கிளேர் துபுவா பேசுகிறேன்.' },
      {
        who: 'learner', fr: 'Bonjour Claire, c’est Arun. Je suis désolé, je suis malade aujourd’hui.', ta: 'வணக்கம் கிளேர், நான் அருண். மன்னிக்கவும், இன்று எனக்கு உடல்நலம் சரியில்லை.',
        wrong: ['Bonjour Claire, c’est Arun. Je suis désolé, j’ai malade aujourd’hui.', 'Bonjour Claire, c’est Arun. Je suis désolé, je suis malade demain.'],
        why: '«malade» ஒரு பெயரடை (adjectif), எனவே «je suis malade». «j’ai» வலிக்கு: j’ai mal. «aujourd’hui» = இன்று, «demain» = நாளை.'
      },
      { who: 'partner', fr: 'Oh, j’espère que ce n’est pas grave. Vous allez voir un médecin ?', ta: 'ஓ, பெரிதாக ஒன்றும் இல்லை என்று நம்புகிறேன். மருத்துவரைப் பார்க்கப் போகிறீர்களா?' },
      {
        who: 'learner', fr: 'Oui, j’ai rendez-vous ce matin. Je vous envoie l’arrêt de travail.', ta: 'ஆம், இன்று காலை சந்திப்பு நேரம் இருக்கிறது. மருத்துவ விடுப்புச் சான்றிதழை உங்களுக்கு அனுப்புகிறேன்.',
        wrong: ['Oui, j’ai rendez-vous ce matin. Je vous reçois l’arrêt de travail.', 'Oui, j’ai rendez-vous hier matin. Je vous envoie l’arrêt de travail.'],
        why: '«envoyer» = அனுப்புதல்; «recevoir» = பெறுதல். இனிமேல் நடப்பதற்கு «ce matin» (இன்று காலை), «hier matin» அல்ல.'
      },
      { who: 'partner', fr: 'D’accord. Vous pensez revenir quand ?', ta: 'சரி. எப்போது திரும்ப வருவீர்கள் என்று நினைக்கிறீர்கள்?' },
      {
        who: 'learner', fr: 'Je ne sais pas encore. Je vous rappelle demain, d’accord ?', ta: 'இன்னும் தெரியவில்லை. நாளை மீண்டும் அழைக்கிறேன், சரியா?',
        wrong: ['Je ne connais pas encore. Je vous rappelle demain, d’accord ?', 'Je ne sais pas encore. Je vous rappelle hier, d’accord ?'],
        why: 'ஒரு தகவல் தெரியாது என்று சொல்ல «je ne sais pas». «connaître» ஆட்களுக்கும் இடங்களுக்கும்: je connais Claire, je connais Paris.'
      },
      { who: 'partner', fr: 'Pas de problème. Reposez-vous bien, Arun.', ta: 'பிரச்சினை இல்லை. நன்றாக ஓய்வெடுங்கள், அருண்.' },
      { who: 'learner', fr: 'Merci, Claire. À demain !', ta: 'நன்றி, கிளேர். நாளை பேசுவோம்!' }
    ],
    phrases: [
      { fr: 'Je suis malade aujourd’hui.', ta: 'இன்று எனக்கு உடல்நலம் சரியில்லை.' },
      { fr: 'Je suis désolé. / Je suis désolée.', ta: 'மன்னிக்கவும் (ஆண் / பெண்).' },
      { fr: 'J’ai rendez-vous chez le médecin.', ta: 'எனக்கு மருத்துவரிடம் சந்திப்பு நேரம் இருக்கிறது.' },
      { fr: 'l’arrêt de travail', ta: 'மருத்துவ விடுப்புச் சான்றிதழ்' },
      { fr: 'Je vous rappelle demain.', ta: 'நாளை உங்களை மீண்டும் அழைக்கிறேன்.' }
    ],
    tip: 'வேலைக்குப் போக முடியாவிட்டால் கூடிய விரைவில், முடிந்தால் வேலை தொடங்கும் முன்பே, மேலாளருக்குத் தெரிவியுங்கள். மருத்துவ விடுப்புச் சான்றிதழை (l’arrêt de travail) எப்போது, யாருக்கு அனுப்ப வேண்டும் என்பதற்கு விதிகள் உண்டு; சரியான விவரங்களுக்கு service-public.fr-ஐயும் உங்கள் வேலை ஒப்பந்தத்தையும் பாருங்கள்.'
  },
  {
    id: 'panne-logement',
    level: 'A2',
    emoji: '🔧',
    title: { fr: 'Signaler une panne au propriétaire', ta: 'வீட்டு உரிமையாளரிடம் பழுதைத் தெரிவித்தல்' },
    goal: 'வீட்டில் ஏதாவது வேலை செய்யவில்லை என்று உரிமையாளரிடம் விளக்கவும், தொழில்நுட்பர் வர ஒரு நேரத்தை ஒப்புக்கொள்ளவும் கற்றுக்கொள்வீர்கள்.',
    learner: { fr: 'Priya', ta: 'பிரியா' },
    partner: { fr: 'le propriétaire', ta: 'வீட்டு உரிமையாளர்' },
    culture: 'logement',
    lines: [
      { who: 'partner', fr: 'Allô, oui ?', ta: 'ஹலோ, சொல்லுங்கள்?' },
      {
        who: 'learner', fr: 'Bonjour monsieur Bernard, c’est Priya, votre locataire du deuxième étage.', ta: 'வணக்கம் பெர்னார் ஐயா, நான் பிரியா, இரண்டாம் மாடியில் வாடகைக்கு இருப்பவள்.',
        wrong: ['Bonjour monsieur Bernard, c’est Priya, votre propriétaire du deuxième étage.', 'Bonjour monsieur Bernard, c’est Priya, votre locataire de la deuxième étage.'],
        why: '«le locataire» = வாடகைக்கு இருப்பவர்; «le propriétaire» = வீட்டு உரிமையாளர். «étage» ஆண்பால்: le deuxième étage → du deuxième étage.'
      },
      { who: 'partner', fr: 'Ah, bonjour Priya. Il y a un problème ?', ta: 'ஓ, வணக்கம் பிரியா. ஏதாவது பிரச்சினையா?' },
      {
        who: 'learner', fr: 'Oui, le chauffage ne marche plus depuis samedi.', ta: 'ஆம், சனிக்கிழமை முதல் வெப்பமூட்டி வேலை செய்யவில்லை.',
        wrong: ['Oui, le chauffage ne marche pas plus depuis samedi.', 'Oui, le chauffage marche bien depuis samedi.'],
        why: '«ne … plus» = இனி …இல்லை (முன்பு வேலை செய்தது, இப்போது இல்லை). «pas», «plus» இரண்டையும் சேர்த்துச் சொல்ல வேண்டாம்.'
      },
      { who: 'partner', fr: 'Je suis désolé. Je peux envoyer un technicien jeudi matin. Vous êtes là ?', ta: 'மன்னிக்கவும். வியாழன் காலை ஒரு தொழில்நுட்பரை அனுப்பலாம். நீங்கள் வீட்டில் இருப்பீர்களா?' },
      {
        who: 'learner', fr: 'Jeudi matin, je travaille. C’est possible l’après-midi ?', ta: 'வியாழன் காலை நான் வேலை செய்கிறேன். மதியத்துக்குப் பிறகு முடியுமா?',
        wrong: ['Jeudi matin, je suis travaille. C’est possible l’après-midi ?', 'Jeudi matin, je travaille. C’est possible le matin ?'],
        why: '«je travaille» — வினையுடன் «je suis» சேர்க்க வேண்டாம். காலை முடியாது என்றால் வேறு நேரம் கேளுங்கள்: l’après-midi (மதியத்துக்குப் பின்).'
      },
      { who: 'partner', fr: 'Oui, à quatorze heures, ça va ?', ta: 'சரி, மதியம் இரண்டு மணிக்கு, சரியா?' },
      {
        who: 'learner', fr: 'Parfait. Je vous envoie aussi une photo par message.', ta: 'மிகச் சரி. ஒரு புகைப்படத்தையும் குறுஞ்செய்தியில் அனுப்புகிறேன்.',
        wrong: ['Parfait. Je vous envoie aussi une photo par la message.', 'Parfait. Je vous envoie aussi une photo pour message.'],
        why: 'எதன் வழியாக அனுப்புகிறோம் என்று சொல்ல «par», கட்டுரை (la / le) இல்லாமல்: par message, par e-mail.'
      },
      { who: 'partner', fr: 'Très bien, merci Priya. À jeudi.', ta: 'சரி, நன்றி பிரியா. வியாழன் சந்திப்போம்.' }
    ],
    phrases: [
      { fr: 'Le chauffage ne marche plus.', ta: 'வெப்பமூட்டி இனி வேலை செய்யவில்லை.' },
      { fr: 'Il y a une fuite d’eau.', ta: 'தண்ணீர் கசிகிறது.' },
      { fr: 'depuis samedi', ta: 'சனிக்கிழமை முதல்' },
      { fr: 'C’est possible l’après-midi ?', ta: 'மதியத்துக்குப் பிறகு முடியுமா?' },
      { fr: 'Je vous envoie une photo.', ta: 'உங்களுக்கு ஒரு புகைப்படம் அனுப்புகிறேன்.' }
    ],
    tip: 'வீட்டில் பழுது ஏற்பட்டால், தொலைபேசியில் சொன்ன பிறகு ஒரு குறுஞ்செய்தியோ மின்னஞ்சலோ அனுப்பி எழுத்தில் பதிவு வையுங்கள் (தேதி, புகைப்படம்). எந்தப் பழுதை யார் சரிசெய்ய வேண்டும் என்பதற்கு விதிகள் உண்டு; விவரங்களுக்கு service-public.fr-ஐப் பாருங்கள்.'
  }
];

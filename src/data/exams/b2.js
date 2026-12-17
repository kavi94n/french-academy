// Examen blanc B2 « type DELF ». BROUILLON : à faire relire par un enseignant de FLE tamoulophone.
// Sujet ORIGINAL rédigé pour l'application, pas un sujet officiel. Format : voir ../exam-catalog.js.
import exam2 from './b2/2.js';
import exam3 from './b2/3.js';
import exam4 from './b2/4.js';
import exam5 from './b2/5.js';

export default [
  {
    id: 1,
    title: { fr: 'Société et choix collectifs', ta: 'சமூகமும் கூட்டு முடிவுகளும்' },
    intro: 'இந்த மாதிரித் தேர்வு DELF B2 இன் நான்கு பகுதிகளையும் பின்பற்றுகிறது: நேர்காணல்களையும் அறிக்கைகளையும் கேட்டு நுணுக்கமாகப் புரிந்துகொள்ளுதல், வாதக் கட்டுரைகளைப் படித்தல், ஒரு வாதக் கடிதம் எழுதுதல், ஒரு ஆவணத்திலிருந்து உங்கள் நிலைப்பாட்டை முன்வைத்து விவாதித்தல்.',
    co: {
      exercises: [
        {
          title: { fr: 'Interview : rafraîchir les villes', ta: 'நேர்காணல்: நகரங்களைக் குளிர்வித்தல்' },
          plays: 1, // une seule écoute (interview, bulletin d'informations) : format DELF B2
          sound: 'radio',
          voices: { 'Le journaliste': 'm', 'L’urbaniste': 'f' },
          situation: 'ஒரு வானொலி நிகழ்ச்சியில், நகரத் திட்டமிடல் நிபுணர் ஒருவர் கோடை வெப்ப அலைகளின்போது நகரங்களைக் குளிர்விக்கும் வழிகளைப் பற்றிப் பேசுகிறார். அவருடைய விளக்கங்களையும் நுணுக்கங்களையும் கவனியுங்கள்.',
          lines: [
            { who: 'Le journaliste', fr: 'Pourquoi fait-il souvent plus chaud en ville qu’à la campagne ?', ta: 'கிராமப்புறத்தை விட நகரில் ஏன் அடிக்கடி அதிக வெப்பமாக இருக்கிறது?' },
            { who: 'L’urbaniste', fr: 'Le béton et le goudron absorbent la chaleur pendant la journée et la restituent la nuit. On parle d’îlots de chaleur : la nuit, l’écart avec la campagne peut atteindre plusieurs degrés.', ta: 'கான்கிரீட்டும் தார்ச்சாலையும் பகலில் வெப்பத்தை உறிஞ்சி இரவில் வெளியிடுகின்றன. இதை வெப்பத் தீவுகள் என்கிறோம்: இரவில் கிராமப்புறத்துடனான வேறுபாடு பல டிகிரி வரை இருக்கலாம்.' },
            { who: 'L’urbaniste', fr: 'La solution la plus efficace, c’est l’arbre. Un arbre adulte rafraîchit l’air autour de lui grâce à l’ombre et à l’eau qu’il évapore.', ta: 'மிகச் சிறந்த தீர்வு மரம்தான். முதிர்ந்த மரம் தன் நிழலாலும் ஆவியாக்கும் நீராலும் சுற்றியுள்ள காற்றைக் குளிர்விக்கிறது.' },
            { who: 'Le journaliste', fr: 'Alors il suffit de planter des arbres partout ?', ta: 'அப்படியானால் எங்கும் மரம் நட்டாலே போதுமா?' },
            { who: 'L’urbaniste', fr: 'Ce n’est pas si simple. Un jeune arbre met une quinzaine d’années à donner une ombre réelle, et il faut de la place pour ses racines, ce qui est rare sous nos rues pleines de câbles et de canalisations.', ta: 'அவ்வளவு எளிதல்ல. ஓர் இளம் மரம் உண்மையான நிழல் தர சுமார் பதினைந்து ஆண்டுகள் ஆகும், அதன் வேர்களுக்கு இடம் தேவை; கம்பிகளும் குழாய்களும் நிறைந்த நம் தெருக்களுக்குக் கீழ் அது அரிது.' },
            { who: 'L’urbaniste', fr: 'En attendant, on peut agir vite avec des solutions complémentaires : des cours d’école végétalisées, des toits clairs qui renvoient le soleil, des fontaines. Mais aucune ne remplace à elle seule une vraie politique de long terme.', ta: 'அதுவரை, துணைத் தீர்வுகளுடன் விரைவாகச் செயல்படலாம்: தாவரங்கள் நிறைந்த பள்ளி முற்றங்கள், வெயிலைத் திருப்பி அனுப்பும் வெளிர் நிறக் கூரைகள், நீரூற்றுகள். ஆனால் எதுவும் தனியாக ஒரு உண்மையான நீண்டகாலக் கொள்கையை மாற்ற முடியாது.' }
          ],
          questions: [
            { fr: 'Pourquoi fait-il plus chaud la nuit en ville ?', ta: 'இரவில் நகரில் ஏன் அதிக வெப்பம்?', options: ['À cause de la pollution des voitures', 'Parce que le béton et le goudron restituent la chaleur stockée', 'Parce qu’il y a moins de vent'], answer: 1, explanation: 'கான்கிரீட்டும் தாரும் பகலில் உறிஞ்சிய வெப்பத்தை இரவில் வெளியிடுகின்றன.' },
            { fr: 'Comment un arbre rafraîchit-il l’air ?', ta: 'மரம் காற்றை எப்படிக் குளிர்விக்கிறது?', options: ['Par son ombre et l’eau qu’il évapore', 'En absorbant la pollution', 'En bloquant le vent chaud'], answer: 0, explanation: '"grâce à l’ombre et à l’eau qu’il évapore" = நிழலும் ஆவியாக்கும் நீரும்.' },
            { fr: 'Quelle limite l’urbaniste souligne-t-elle à propos des arbres ?', ta: 'மரங்கள் குறித்து நிபுணர் எந்த வரம்பை வலியுறுத்துகிறார்?', options: ['Ils coûtent trop cher', 'Ils mettent longtemps à pousser et manquent de place pour leurs racines', 'Ils attirent les insectes'], answer: 1, explanation: 'உண்மையான நிழலுக்குப் பதினைந்து ஆண்டுகள், தெருக்களுக்குக் கீழ் வேர்களுக்கு இடமின்மை.' },
            { fr: 'À quoi servent les toits clairs ?', ta: 'வெளிர் நிறக் கூரைகள் எதற்கு உதவுகின்றன?', options: ['À renvoyer le soleil', 'À récupérer l’eau de pluie', 'À produire de l’électricité'], answer: 0, explanation: '"des toits clairs qui renvoient le soleil" = வெயிலைத் திருப்பி அனுப்புகின்றன.' },
            { fr: 'Quelle est la conclusion de l’urbaniste ?', ta: 'நிபுணரின் முடிவு என்ன?', options: ['Les fontaines suffisent', 'Les solutions rapides doivent compléter une politique de long terme', 'Il faut arrêter de construire en ville'], answer: 1, explanation: '"aucune ne remplace à elle seule une vraie politique de long terme" = விரைவுத் தீர்வுகள் துணை மட்டுமே.' }
          ]
        },
        {
          title: { fr: 'Reportage : quand l’administration passe en ligne', ta: 'அறிக்கை: அரசு நடைமுறைகள் இணையத்துக்கு மாறும்போது' },
          sound: 'radio',
          voices: { 'La journaliste': 'f', 'Gérard, 74 ans': 'm', 'Une médiatrice numérique': 'f2' },
          situation: 'ஒரு வானொலி அறிக்கை, அரசு நடைமுறைகள் இணையத்துக்கு மாறுவதால் சிலர் சந்திக்கும் சிரமங்களைப் பற்றியது. அறிக்கை வெவ்வேறு தரப்புகளை முன்வைக்கிறது.',
          lines: [
            { who: 'La journaliste', fr: 'Déclarer ses revenus, demander une aide au logement, prendre rendez-vous en préfecture : presque tout se fait désormais sur internet.', ta: 'வருமானத்தை அறிவித்தல், வீட்டு உதவி கேட்டல், அரசு அலுவலகத்தில் சந்திப்பு பதிவு செய்தல்: இப்போது கிட்டத்தட்ட எல்லாம் இணையத்தில் நடக்கிறது.' },
            { who: 'La journaliste', fr: 'Pour beaucoup, c’est un gain de temps. Mais selon plusieurs associations, une partie importante des adultes se sent en difficulté face à ces démarches.', ta: 'பலருக்கு இது நேரச் சேமிப்பு. ஆனால் பல சங்கங்களின் கருத்தில், கணிசமான பகுதி பெரியவர்கள் இந்த நடைமுறைகளில் சிரமப்படுகிறார்கள்.' },
            { who: 'Gérard, 74 ans', fr: 'Je n’ai jamais eu d’ordinateur. Avant, j’allais au guichet et on m’aidait. Maintenant, on me répond : « Allez sur le site ».', ta: 'என்னிடம் ஒருபோதும் கணினி இருந்ததில்லை. முன்பு சாளரத்துக்குப் போனால் உதவுவார்கள். இப்போது "இணையதளத்துக்குப் போங்கள்" என்கிறார்கள்.' },
            { who: 'La journaliste', fr: 'Les personnes âgées ne sont pas les seules concernées : des jeunes qui maîtrisent leur téléphone peuvent aussi être perdus face à un formulaire administratif complexe.', ta: 'முதியோர் மட்டும் பாதிக்கப்படவில்லை: கைபேசியை நன்கு பயன்படுத்தும் இளைஞர்களும் சிக்கலான அரசுப் படிவத்தின் முன் தடுமாறலாம்.' },
            { who: 'Une médiatrice numérique', fr: 'Notre rôle n’est pas de faire les démarches à la place des gens, mais de les rendre autonomes. Cela prend du temps, et il faudrait garder au moins un accueil physique dans chaque service.', ta: 'மக்களுக்குப் பதிலாக நடைமுறைகளைச் செய்வது எங்கள் பணி அல்ல, அவர்களைத் தன்னிறைவு பெறச் செய்வதே. அதற்கு நேரம் ஆகும், ஒவ்வொரு சேவையிலும் குறைந்தது ஒரு நேரடி வரவேற்பை வைத்திருக்க வேண்டும்.' }
          ],
          questions: [
            { fr: 'Quel avantage des démarches en ligne est mentionné ?', ta: 'இணைய நடைமுறைகளின் எந்த நன்மை குறிப்பிடப்படுகிறது?', options: ['Un gain de temps', 'Des économies d’argent', 'Moins d’erreurs'], answer: 0, explanation: '"Pour beaucoup, c’est un gain de temps" = நேரச் சேமிப்பு.' },
            { fr: 'Que regrette Gérard ?', ta: 'ஜெரார் எதற்காக வருந்துகிறார்?', options: ['Le prix des ordinateurs', 'La disparition de l’aide au guichet', 'La lenteur d’internet'], answer: 1, explanation: 'முன்பு சாளரத்தில் உதவி கிடைத்தது; இப்போது இணையதளத்துக்கு அனுப்புகிறார்கள்.' },
            { fr: 'Que révèle la journaliste au sujet des jeunes ?', ta: 'இளைஞர்கள் பற்றிச் செய்தியாளர் என்ன வெளிப்படுத்துகிறார்?', options: ['Ils n’ont aucune difficulté', 'Savoir utiliser un téléphone ne suffit pas toujours', 'Ils refusent les démarches en ligne'], answer: 1, explanation: 'கைபேசி தெரிந்திருந்தாலும் சிக்கலான படிவம் முன் தடுமாறலாம்: பொதுவான எண்ணத்தை மறுக்கும் நுணுக்கம்.' },
            { fr: 'Quel est l’objectif de la médiatrice numérique ?', ta: 'டிஜிட்டல் உதவியாளரின் நோக்கம் என்ன?', options: ['Faire les démarches à la place des gens', 'Rendre les gens autonomes', 'Vendre des ordinateurs'], answer: 1, explanation: '"les rendre autonomes" = மக்களுக்குப் பதிலாகச் செய்வது அல்ல, அவர்களே செய்யக் கற்றுக்கொடுப்பது.' },
            { fr: 'Que propose-t-elle ?', ta: 'அவர் என்ன முன்மொழிகிறார்?', options: ['Supprimer les sites internet', 'Garder au moins un accueil physique dans chaque service', 'Rendre les ordinateurs gratuits'], answer: 1, explanation: '"garder au moins un accueil physique dans chaque service" = நேரடி வரவேற்பை வைத்திருத்தல்.' }
          ]
        },
        {
          title: { fr: 'Chronique : le retour de la consigne', ta: 'வானொலிப் பகுதி: திருப்பிக் கொடுக்கும் போத்தல் முறையின் மீள்வருகை' },
          sound: 'radio',
          voices: { 'La chroniqueuse': 'f2' },
          situation: 'ஒரு சுற்றுச்சூழல் வானொலிப் பகுதியில், கண்ணாடிப் போத்தல்களைத் திருப்பிக் கொடுக்கும் பழைய முறை (consigne) மீண்டும் வருவது பற்றிப் பேசப்படுகிறது.',
          lines: [
            { who: 'La chroniqueuse', fr: 'Vos grands-parents s’en souviennent peut-être : autrefois, on rapportait ses bouteilles vides au magasin, qui les rendait au producteur pour qu’il les lave et les remplisse à nouveau.', ta: 'உங்கள் தாத்தா பாட்டிக்கு நினைவிருக்கலாம்: முன்பு காலிப் போத்தல்களைக் கடைக்குத் திருப்பிக் கொடுப்பார்கள், கடை அவற்றை உற்பத்தியாளரிடம் கொடுக்கும், அவர் கழுவி மீண்டும் நிரப்புவார்.' },
            { who: 'La chroniqueuse', fr: 'Ce système a presque disparu avec l’arrivée du plastique jetable. Il revient aujourd’hui, porté par de petites entreprises régionales.', ta: 'தூக்கி எறியும் நெகிழியின் வருகையுடன் இந்த முறை கிட்டத்தட்ட மறைந்தது. இன்று சிறு பிராந்திய நிறுவனங்களால் அது மீண்டும் வருகிறது.' },
            { who: 'La chroniqueuse', fr: 'Attention toutefois : réutiliser une bouteille n’est vraiment écologique que si elle ne parcourt pas des centaines de kilomètres en camion pour être lavée.', ta: 'எனினும் கவனம்: ஒரு போத்தலை மீண்டும் பயன்படுத்துவது, அதைக் கழுவ நூற்றுக்கணக்கான கிலோமீட்டர் லாரியில் கொண்டு செல்லாவிட்டால் மட்டுமே உண்மையில் சுற்றுச்சூழலுக்கு நல்லது.' },
            { who: 'La chroniqueuse', fr: 'C’est pourquoi la consigne fonctionne surtout à l’échelle locale. Reste à convaincre les grandes marques, qui hésitent encore à investir.', ta: 'அதனால்தான் இந்த முறை பெரும்பாலும் உள்ளூர் அளவில் வேலை செய்கிறது. இன்னும் முதலீடு செய்யத் தயங்கும் பெரிய நிறுவனங்களை நம்பவைக்க வேண்டியுள்ளது.' }
          ],
          questions: [
            { fr: 'Qu’est-ce que la consigne ?', ta: 'Consigne என்றால் என்ன?', options: ['Un système de recyclage du plastique', 'Le retour des bouteilles pour qu’elles soient lavées et réutilisées', 'Une taxe sur les bouteilles'], answer: 1, explanation: 'காலிப் போத்தல்களைத் திருப்பிக் கொடுத்து, கழுவி, மீண்டும் நிரப்பும் முறை.' },
            { fr: 'Pourquoi ce système avait-il presque disparu ?', ta: 'இந்த முறை ஏன் கிட்டத்தட்ட மறைந்தது?', options: ['À cause du plastique jetable', 'À cause d’une loi', 'Parce que le verre était trop cher'], answer: 0, explanation: '"avec l’arrivée du plastique jetable" = தூக்கி எறியும் நெகிழியின் வருகை.' },
            { fr: 'Dans quelle condition la consigne est-elle vraiment écologique ?', ta: 'எந்த நிபந்தனையில் இந்த முறை உண்மையில் சுற்றுச்சூழலுக்கு நல்லது?', options: ['Si les bouteilles sont en plastique', 'Si les bouteilles ne voyagent pas trop loin', 'Si les grandes marques l’organisent'], answer: 1, explanation: '"n’est vraiment écologique que si elle ne parcourt pas des centaines de kilomètres" = குறைந்த தூரப் பயணம் என்ற நிபந்தனை.' },
            { fr: 'Quel obstacle reste à surmonter ?', ta: 'இன்னும் கடக்க வேண்டிய தடை என்ன?', options: ['Le manque de magasins', 'L’hésitation des grandes marques', 'Le refus des consommateurs'], answer: 1, explanation: '"convaincre les grandes marques, qui hésitent encore à investir" = பெரிய நிறுவனங்களின் தயக்கம்.' }
          ]
        },
        {
          title: { fr: 'Flash info : la semaine de quatre jours', ta: 'செய்திச் சுருக்கம்: நான்கு நாள் வேலை வாரம்' },
          plays: 1, // une seule écoute (interview, bulletin d'informations) : format DELF B2
          situation: 'வானொலியில் ஒரு குறுகிய செய்திச் சுருக்கம். ஒரு சோதனையின் முடிவுகளும் அதைப் பற்றிய வெவ்வேறு கருத்துகளும் கூறப்படுகின்றன.',
          sound: 'radio',
          voices: { 'La présentatrice': 'f2' },
          lines: [
            { who: 'La présentatrice', fr: 'Après un an d’expérimentation, une centaine d’entreprises françaises ont publié le bilan de la semaine de quatre jours. Dans la majorité des cas, les salariés ont travaillé le même nombre d’heures, réparties sur quatre journées plus longues.', ta: 'ஓராண்டுச் சோதனைக்குப் பிறகு, ஏறக்குறைய நூறு பிரெஞ்சு நிறுவனங்கள் நான்கு நாள் வேலை வாரத்தின் மதிப்பீட்டை வெளியிட்டுள்ளன. பெரும்பாலான நிறுவனங்களில், ஊழியர்கள் அதே அளவு மணி நேரத்தை, நீண்ட நான்கு நாட்களில் பிரித்து வேலை செய்தனர்.' },
            { who: 'La présentatrice', fr: 'Résultat : moins d’absences pour maladie et des recrutements plus faciles. En revanche, les syndicats soulignent que ces journées de dix heures sont épuisantes, en particulier pour les parents de jeunes enfants.', ta: 'விளைவு: நோய்க்கான விடுப்புகள் குறைவு, ஆட்சேர்ப்பு எளிது. மாறாக, இந்தப் பத்து மணி நேர நாட்கள், குறிப்பாகச் சிறு குழந்தைகளின் பெற்றோருக்கு, மிகவும் களைப்பூட்டுவன என்று தொழிற்சங்கங்கள் சுட்டிக்காட்டுகின்றன.' },
            { who: 'La présentatrice', fr: 'Le gouvernement, lui, n’envisage pas de loi pour l’instant et préfère laisser chaque entreprise décider avec ses salariés.', ta: 'அரசாங்கமோ, இப்போதைக்கு ஒரு சட்டத்தைக் கருதவில்லை, ஒவ்வொரு நிறுவனமும் தன் ஊழியர்களுடன் முடிவு செய்ய விடுவதையே விரும்புகிறது.' }
          ],
          questions: [
            { fr: 'Comment la semaine de quatre jours a-t-elle été organisée dans la plupart des entreprises ?', ta: 'பெரும்பாலான நிறுவனங்களில் நான்கு நாள் வாரம் எப்படி அமைக்கப்பட்டது?', options: ['Avec moins d’heures de travail au total', 'Avec le même nombre d’heures sur quatre jours plus longs', 'Avec un jour de télétravail obligatoire'], answer: 1, explanation: '"le même nombre d’heures, réparties sur quatre journées plus longues" = அதே மணி நேரம், நீண்ட நான்கு நாட்களில்.' },
            { fr: 'Quels effets positifs sont mentionnés ?', ta: 'என்ன நல்ல விளைவுகள் குறிப்பிடப்படுகின்றன?', options: ['Des salaires plus élevés', 'Moins d’absences pour maladie et des recrutements plus faciles', 'Une production doublée'], answer: 1, explanation: 'நோய் விடுப்புகள் குறைவு, ஆட்சேர்ப்பு எளிது.' },
            { fr: 'Quelle critique font les syndicats ?', ta: 'தொழிற்சங்கங்கள் என்ன விமர்சனம் செய்கின்றன?', options: ['Les journées de dix heures sont épuisantes', 'Les entreprises gagnent trop d’argent', 'Les salariés travaillent moins'], answer: 0, explanation: 'பத்து மணி நேர நாட்கள் களைப்பூட்டுவன, குறிப்பாகப் பெற்றோருக்கு.' },
            { fr: 'Quelle est la position du gouvernement ?', ta: 'அரசாங்கத்தின் நிலைப்பாடு என்ன?', options: ['Il prépare une loi', 'Il laisse chaque entreprise décider', 'Il interdit l’expérience'], answer: 1, explanation: 'இப்போதைக்குச் சட்டம் இல்லை; ஒவ்வொரு நிறுவனமும் ஊழியர்களுடன் முடிவு செய்யட்டும்.' }
          ]
        }
      ]
    },
    ce: {
      exercises: [
        {
          title: { fr: 'Les déserts médicaux', ta: 'மருத்துவர் பற்றாக்குறைப் பகுதிகள்' },
          situation: 'ஒரு தேசிய நாளிதழின் சமூகப் பகுதியில் வெளியான இந்தக் கட்டுரையைப் படியுங்கள். பிரச்சினை, அதன் காரணங்கள், முன்மொழியப்பட்ட தீர்வுகள், அவற்றின் வரம்புகள் ஆகியவற்றைக் கவனியுங்கள்.',
          document: {
            kind: 'Article',
            title: 'Trouver un médecin : le parcours du combattant',
            paragraphs: [
              'Dans de nombreuses régions, obtenir un rendez-vous chez un médecin généraliste relève désormais de l’exploit. Certains habitants doivent parcourir plus de trente kilomètres, tandis que d’autres renoncent tout simplement à se soigner. On appelle ces territoires des « déserts médicaux ».',
              'Le phénomène ne s’explique pas seulement par un manque de médecins. Les jeunes praticiens hésitent à s’installer loin des villes, où ils trouvent plus facilement un emploi pour leur conjoint, des écoles et des services. Par ailleurs, beaucoup préfèrent aujourd’hui travailler à plusieurs plutôt que seuls, afin de mieux concilier vie professionnelle et vie familiale.',
              'Pour attirer les médecins, des communes ont créé des maisons de santé, où généralistes, infirmiers et kinésithérapeutes partagent les mêmes locaux. Les résultats sont encourageants, mais ces structures coûtent cher et ne suffisent pas toujours.',
              'D’autres proposent d’obliger les jeunes médecins à exercer quelques années dans les zones les moins bien dotées. L’idée divise : ses partisans y voient une question d’égalité entre citoyens, ses opposants craignent qu’elle ne décourage les étudiants de choisir la médecine générale.'
            ]
          },
          questions: [
            { fr: 'Qu’est-ce qu’un « désert médical » ?', ta: '"மருத்துவப் பாலைவனம்" என்றால் என்ன?', options: ['Une région où il fait très chaud', 'Un territoire où il est très difficile de consulter un médecin', 'Un hôpital fermé'], answer: 1, explanation: 'மருத்துவரைச் சந்திப்பது மிகக் கடினமான பகுதி; சிலர் சிகிச்சையையே கைவிடுகிறார்கள்.' },
            { fr: 'Selon l’article, pourquoi les jeunes médecins évitent-ils certaines régions ?', ta: 'கட்டுரையின்படி, இளம் மருத்துவர்கள் ஏன் சில பகுதிகளைத் தவிர்க்கிறார்கள்?', options: ['Les salaires y sont trop bas', 'Ils y trouvent moins de services et d’emplois pour leur famille', 'Les patients y sont moins nombreux'], answer: 1, explanation: 'துணைவருக்கு வேலை, பள்ளிகள், சேவைகள் நகரங்களில் எளிதாகக் கிடைக்கின்றன.' },
            { fr: 'Que préfèrent beaucoup de médecins aujourd’hui ?', ta: 'இன்று பல மருத்துவர்கள் எதை விரும்புகிறார்கள்?', options: ['Travailler seuls', 'Travailler à plusieurs', 'Travailler uniquement à l’hôpital'], answer: 1, explanation: '"beaucoup préfèrent aujourd’hui travailler à plusieurs plutôt que seuls" = குழுவாகப் பணிபுரிதல்.' },
            { fr: 'Comment l’article juge-t-il les maisons de santé ?', ta: 'சுகாதார மையங்களைக் கட்டுரை எப்படி மதிப்பிடுகிறது?', options: ['Comme un échec total', 'Comme une solution encourageante mais insuffisante et coûteuse', 'Comme la solution définitive'], answer: 1, explanation: '"Les résultats sont encourageants, mais ces structures coûtent cher et ne suffisent pas toujours" = நுணுக்கமான மதிப்பீடு.' },
            { fr: 'Que craignent les opposants à l’obligation d’installation ?', ta: 'கட்டாயப் பணியமர்த்தலை எதிர்ப்பவர்கள் எதற்குப் பயப்படுகிறார்கள்?', options: ['Une hausse des impôts', 'Que moins d’étudiants choisissent la médecine générale', 'La fermeture des hôpitaux'], answer: 1, explanation: '"craignent qu’elle ne décourage les étudiants de choisir la médecine générale" = மாணவர்கள் பொது மருத்துவத்தைத் தேர்வு செய்யாமல் போவார்கள்.' }
          ]
        },
        {
          title: { fr: 'Tribune : un service civique obligatoire ?', ta: 'கருத்துரை: கட்டாயக் குடிமைச் சேவை?' },
          situation: 'ஒரு கல்வியாளர் எழுதிய இந்தக் கருத்துரை, இளைஞர்களுக்குக் கட்டாயக் குடிமைச் சேவை வேண்டுமா என்ற விவாதத்தில் நிலைப்பாடு எடுக்கிறது. அவருடைய நிலைப்பாட்டையும் அவர் ஒப்புக்கொள்வதையும் வேறுபடுத்துங்கள்.',
          document: {
            kind: 'Tribune',
            title: 'Engager les jeunes, oui ; les contraindre, non',
            paragraphs: [
              'Régulièrement, des responsables politiques proposent de rendre obligatoire, pour tous les jeunes, quelques mois d’engagement au service de la collectivité : aider dans une association, une école, un hôpital. L’objectif affiché est louable : renforcer la cohésion d’une société qui semble se fragmenter.',
              'Je partage ce constat. Les occasions de rencontrer des personnes d’un autre milieu sont devenues rares, et l’engagement transforme souvent ceux qui le vivent. Les volontaires du service civique actuel, qui repose sur le volontariat, le disent presque tous : cette expérience leur a donné confiance en eux.',
              'Mais c’est précisément parce qu’il est choisi que cet engagement fonctionne. Imposé, il risque de devenir une formalité que l’on subit en attendant la fin. Sans compter le coût : encadrer chaque année plus de huit cent mille jeunes exigerait des moyens considérables, que l’État aurait sans doute du mal à réunir.',
              'Plutôt que d’obliger, mieux vaudrait donner envie : mieux faire connaître le dispositif existant, mieux l’indemniser, et le valoriser dans les études comme dans la recherche d’emploi.'
            ]
          },
          questions: [
            { fr: 'Quel objectif les partisans du service obligatoire mettent-ils en avant ?', ta: 'கட்டாயச் சேவையை ஆதரிப்பவர்கள் எந்த நோக்கத்தை முன்வைக்கிறார்கள்?', options: ['Réduire le chômage', 'Renforcer la cohésion de la société', 'Remplacer l’armée'], answer: 1, explanation: '"renforcer la cohésion d’une société qui semble se fragmenter" = சமூக ஒற்றுமையை வலுப்படுத்துதல்.' },
            { fr: 'Sur quel point l’auteur est-il d’accord avec eux ?', ta: 'எந்தக் கருத்தில் ஆசிரியர் அவர்களுடன் உடன்படுகிறார்?', options: ['Sur la nécessité d’une obligation', 'Sur le constat d’une société fragmentée et la valeur de l’engagement', 'Sur le coût du dispositif'], answer: 1, explanation: '"Je partage ce constat" = சமூகப் பிளவு, ஈடுபாட்டின் மதிப்பு ஆகியவற்றில் உடன்பாடு; கட்டாயத்தில் அல்ல.' },
            { fr: 'Selon l’auteur, pourquoi le service civique actuel fonctionne-t-il ?', ta: 'ஆசிரியரின் கருத்தில், தற்போதைய குடிமைச் சேவை ஏன் வெற்றிகரமாக உள்ளது?', options: ['Parce qu’il est bien payé', 'Parce qu’il est choisi librement', 'Parce qu’il est court'], answer: 1, explanation: '"c’est précisément parce qu’il est choisi que cet engagement fonctionne" = சுதந்திரமாகத் தேர்ந்தெடுக்கப்படுவதால்.' },
            { fr: 'Quel argument pratique avance-t-il contre l’obligation ?', ta: 'கட்டாயத்துக்கு எதிராக அவர் எந்த நடைமுறை வாதத்தை முன்வைக்கிறார்?', options: ['Le manque d’associations', 'Le coût très élevé de l’encadrement', 'Le refus des parents'], answer: 1, explanation: 'ஆண்டுக்கு எட்டு லட்சத்துக்கும் மேற்பட்ட இளைஞர்களை வழிநடத்தப் பெரும் செலவு.' },
            { fr: 'Que propose l’auteur à la place ?', ta: 'அதற்குப் பதிலாக ஆசிரியர் என்ன முன்மொழிகிறார்?', options: ['Supprimer le service civique', 'Rendre le dispositif existant plus attractif', 'Le réserver aux étudiants'], answer: 1, explanation: '"mieux vaudrait donner envie" = அறியச் செய்தல், சிறந்த உதவித்தொகை, மதிப்புக் கூட்டுதல்.' }
          ]
        },
        {
          title: { fr: 'Grandir avec deux langues', ta: 'இரண்டு மொழிகளுடன் வளர்தல்' },
          situation: 'ஓர் அறிவியல் இதழின் இந்தக் கட்டுரை, இரண்டு மொழிகளுடன் வளரும் குழந்தைகளைப் பற்றியது. ஆசிரியர் உறுதியாகச் சொல்வதையும் எச்சரிக்கையுடன் சொல்வதையும் கவனியுங்கள்.',
          document: {
            kind: 'Article de vulgarisation',
            title: 'Le bilinguisme, un handicap ? Une idée reçue',
            paragraphs: [
              'Pendant longtemps, on a conseillé aux familles immigrées de ne parler que la langue du pays d’accueil à leurs enfants, de peur que deux langues ne les « embrouillent ». Les recherches menées depuis plusieurs décennies ont largement remis en cause cette idée.',
              'Il est vrai que les enfants bilingues mélangent parfois les deux langues dans une même phrase, ou qu’ils connaissent, dans chacune, un peu moins de mots qu’un enfant monolingue du même âge. Mais si l’on additionne les deux vocabulaires, ils n’ont généralement aucun retard. Et ces mélanges, loin d’être une confusion, montrent souvent une grande habileté à passer d’un système à l’autre.',
              'Certaines études suggèrent même des avantages, comme une plus grande facilité à changer de tâche ou à comprendre le point de vue d’autrui, même si les chercheurs débattent encore de l’ampleur de ces effets.',
              'Pour les spécialistes, le message aux parents est clair : parler à son enfant dans la langue que l’on maîtrise le mieux, celle des émotions et des histoires, reste le meilleur cadeau. La langue de l’école viendra aussi, surtout si l’enfant a des occasions régulières de l’entendre.'
            ]
          },
          questions: [
            { fr: 'Quel conseil donnait-on autrefois aux familles immigrées ?', ta: 'முன்பு குடியேறிய குடும்பங்களுக்கு என்ன அறிவுரை கொடுக்கப்பட்டது?', options: ['Parler uniquement la langue du pays d’accueil', 'Parler uniquement leur langue d’origine', 'Inscrire leurs enfants à des cours de langue'], answer: 0, explanation: '"de ne parler que la langue du pays d’accueil" = குடியேறிய நாட்டின் மொழி மட்டும்.' },
            { fr: 'Que disent les recherches sur le vocabulaire des enfants bilingues ?', ta: 'இருமொழிக் குழந்தைகளின் சொல்வளம் பற்றி ஆராய்ச்சிகள் என்ன சொல்கின்றன?', options: ['Ils ont un retard important', 'Les deux vocabulaires additionnés ne montrent généralement pas de retard', 'Ils connaissent plus de mots dans chaque langue'], answer: 1, explanation: 'ஒவ்வொரு மொழியிலும் சற்றுக் குறைவு, ஆனால் இரண்டையும் கூட்டினால் பொதுவாகத் தாமதம் இல்லை.' },
            { fr: 'Comment l’auteur interprète-t-il le mélange des deux langues ?', ta: 'இரண்டு மொழிகளைக் கலப்பதை ஆசிரியர் எப்படிப் புரிந்துகொள்கிறார்?', options: ['Comme un signe de confusion', 'Comme une preuve d’habileté', 'Comme un problème à corriger rapidement'], answer: 1, explanation: '"loin d’être une confusion, montrent souvent une grande habileté" = குழப்பம் அல்ல, திறமை.' },
            { fr: 'Comment l’auteur présente-t-il les avantages cognitifs ?', ta: 'அறிவாற்றல் நன்மைகளை ஆசிரியர் எப்படி முன்வைக்கிறார்?', options: ['Comme un fait certain et prouvé', 'Avec prudence, car leur ampleur est encore débattue', 'Il les rejette'], answer: 1, explanation: '"Certaines études suggèrent… même si les chercheurs débattent encore" = எச்சரிக்கையான முன்வைப்பு.' },
            { fr: 'Quel conseil les spécialistes donnent-ils aux parents ?', ta: 'நிபுணர்கள் பெற்றோருக்கு என்ன அறிவுரை தருகிறார்கள்?', options: ['Parler la langue qu’ils maîtrisent le mieux', 'Parler uniquement français', 'Éviter les histoires'], answer: 0, explanation: '"parler … dans la langue que l’on maîtrise le mieux" = தங்களுக்கு நன்கு தெரிந்த மொழியில் பேசுதல், உதாரணமாகத் தமிழ்.' }
          ]
        }
      ]
    },
    pe: {
      tasks: [
        {
          title: { fr: 'Lettre au courrier des lecteurs', ta: 'வாசகர் கடிதப் பகுதிக்கு ஒரு கடிதம்' },
          task: {
            ta: 'உங்கள் நகர மன்றம், மூன்று சிறிய பகுதி நூலகங்களை மூடி, நகர மையத்தில் ஒரு பெரிய நவீன நூலக மையத்தைக் கட்ட முடிவு செய்துள்ளது. உள்ளூர் நாளிதழின் வாசகர் கடிதப் பகுதிக்கு ஒரு வாதக் கடிதம் எழுதுங்கள்: முடிவை விவரியுங்கள், அதன் நன்மைகளையும் தீமைகளையும் ஆராயுங்கள், உங்கள் நிலைப்பாட்டை நியாயப்படுத்தி, உறுதியான முன்மொழிவுகளைக் கொடுங்கள். குறைந்தது 250 சொற்கள்.',
            fr: 'La mairie veut fermer trois bibliothèques de quartier pour construire une grande médiathèque centrale. Écrivez au courrier des lecteurs du journal local pour donner votre opinion argumentée (250 mots minimum).'
          },
          minWords: 250,
          model: {
            paragraphs: [
              'Madame, Monsieur,',
              'La mairie a récemment annoncé la fermeture des trois bibliothèques de quartier au profit d’une grande médiathèque construite en centre-ville. Si je comprends les intentions de ce projet, je tiens à exprimer ma profonde inquiétude.',
              'Certes, une médiathèque moderne présente de réels atouts. Elle pourrait proposer des horaires plus larges, un choix de livres et de films bien plus riche, ainsi que des salles de travail pour les étudiants. Regrouper les moyens permettrait également de réduire certains frais de fonctionnement.',
              'Néanmoins, cette décision risque de pénaliser ceux qui ont le plus besoin de ces lieux. Pour une personne âgée, une mère avec de jeunes enfants ou un habitant sans voiture, une bibliothèque située à dix minutes à pied n’a rien à voir avec un établissement à quarante minutes de bus. Par ailleurs, ces petites bibliothèques ne sont pas de simples dépôts de livres : on y aide à remplir des formulaires, on y apprend le français, on y rencontre ses voisins. Les fermer, c’est affaiblir le lien social dans des quartiers déjà fragiles.',
              'C’est pourquoi je propose une solution intermédiaire : construire la médiathèque centrale, tout en maintenant dans chaque quartier un point de lecture ouvert quelques jours par semaine, relié au réseau central. Les habitants pourraient ainsi réserver en ligne n’importe quel document et le retirer près de chez eux.',
              'J’espère que la municipalité acceptera d’organiser une consultation des habitants avant de prendre une décision définitive.',
              'Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées. Kavitha Rajan'
            ],
            ta: 'மாதிரியில்: முடிவை விவரிக்கும் அறிமுகம், நன்மைகளை ஒப்புக்கொள்ளுதல் (Certes), எதிர்வாதம் உறுதியான எடுத்துக்காட்டுகளுடன் (Néanmoins, Par ailleurs), நடுவழித் தீர்வு, ஒரு கோரிக்கை, முறையான முடிவு. n’avoir rien à voir avec, au profit de, tout en + participe présent போன்ற B2 வெளிப்பாடுகளைக் கவனியுங்கள்.'
          }
        }
      ],
      grid: [
        { ta: 'பணியை மதித்தேன்: வாசகர் கடித வடிவம், சூழல் விவரிப்பு, குறைந்தது 250 சொற்கள்.', points: 3 },
        { ta: 'நன்மைகளையும் தீமைகளையும் ஆராய்ந்து, என் நிலைப்பாட்டைத் தெளிவாக வாதிட்டேன்.', points: 5 },
        { ta: 'உறுதியான எடுத்துக்காட்டுகளையும் ஒரு நடைமுறை முன்மொழிவையும் கொடுத்தேன்.', points: 3 },
        { ta: 'உரை ஒழுங்காக உள்ளது: பத்திகள், பல்வேறு இணைப்புச் சொற்கள், தர்க்கரீதியான முன்னேற்றம்.', points: 4 },
        { ta: 'துல்லியமான, பல்வேறு சொற்களைப் பயன்படுத்தினேன், ஒரே சொல்லைத் திரும்பத் திரும்பப் பயன்படுத்தவில்லை.', points: 4 },
        { ta: 'சிக்கலான வாக்கிய அமைப்புகளைச் சரியாகப் பயன்படுத்தினேன் (நிபந்தனை, விருப்ப வினை, உறவுப் பெயர்ச்சொற்கள்).', points: 6 }
      ]
    },
    po: {
      parts: [
        {
          title: { fr: 'Présenter et défendre un point de vue', ta: 'ஒரு நிலைப்பாட்டை முன்வைத்து வாதிடுதல்' },
          task: {
            ta: 'கீழே உள்ள சிறு ஆவணத்தைப் படியுங்கள் (முப்பது நிமிடத் தயாரிப்பு). அது எழுப்பும் கேள்வியை அறிமுகப்படுத்தி, ஒழுங்கான திட்டத்துடன், வாதங்களும் எடுத்துக்காட்டுகளும் கொண்டு உங்கள் நிலைப்பாட்டைச் சுமார் ஐந்து முதல் ஏழு நிமிடம் முன்வையுங்கள்.',
            fr: 'Dégagez le problème soulevé par le document, puis présentez et défendez votre point de vue de manière structurée.'
          },
          cues: [
            '« Venise, Barcelone, Amsterdam : face à l’afflux de visiteurs, plusieurs villes européennes limitent désormais le nombre de touristes, augmentent les taxes de séjour ou interdisent les nouvelles locations de courte durée. Les habitants s’en réjouissent, mais les commerçants s’inquiètent. »'
          ],
          model: [
            { fr: 'Ce document évoque une tendance récente : plusieurs grandes villes européennes cherchent à limiter le tourisme.', ta: 'இந்த ஆவணம் ஒரு சமீபத்திய போக்கைக் குறிப்பிடுகிறது: பல பெரிய ஐரோப்பிய நகரங்கள் சுற்றுலாவைக் கட்டுப்படுத்த முயல்கின்றன.' },
            { fr: 'La question qui se pose est donc la suivante : faut-il limiter le tourisme pour protéger la vie des habitants, au risque de nuire à l’économie ?', ta: 'எனவே எழும் கேள்வி: பொருளாதாரத்துக்குத் தீங்கு விளையும் அபாயத்துடன், குடியிருப்பாளர்களின் வாழ்க்கையைப் பாதுகாக்கச் சுற்றுலாவைக் கட்டுப்படுத்த வேண்டுமா?' },
            { fr: 'J’aborderai d’abord les problèmes causés par le tourisme de masse, puis ses bénéfices, avant de proposer quelques pistes.', ta: 'முதலில் பெருந்திரள் சுற்றுலா ஏற்படுத்தும் பிரச்சினைகளையும், பிறகு அதன் நன்மைகளையும் பேசி, சில வழிகளை முன்மொழிவேன்.' },
            { fr: 'D’un côté, quand des logements entiers sont transformés en locations pour touristes, les loyers augmentent et les habitants sont obligés de partir.', ta: 'ஒருபுறம், முழு வீடுகளும் சுற்றுலாப் பயணிகளுக்கான வாடகை இடங்களாக மாற்றப்படும்போது, வாடகை உயர்கிறது, குடியிருப்பாளர்கள் வெளியேற வேண்டியுள்ளது.' },
            { fr: 'D’un autre côté, le tourisme fait vivre des milliers de familles, notamment dans la restauration et l’hôtellerie.', ta: 'மறுபுறம், சுற்றுலா ஆயிரக்கணக்கான குடும்பங்களுக்கு, குறிப்பாக உணவகம் மற்றும் விடுதித் துறையில், வாழ்வாதாரம் தருகிறது.' },
            { fr: 'À mon sens, il ne s’agit pas d’interdire, mais de mieux répartir les visiteurs dans le temps et dans l’espace, par exemple en faisant découvrir d’autres quartiers ou d’autres saisons.', ta: 'என் கருத்தில், இது தடை செய்வது பற்றியது அல்ல, பார்வையாளர்களை நேரத்திலும் இடத்திலும் சிறப்பாகப் பரவச் செய்வது பற்றியது; உதாரணமாக வேறு பகுதிகளையோ வேறு பருவங்களையோ அறிமுகப்படுத்துதல்.' }
          ]
        },
        {
          title: { fr: 'Débat avec l’examinateur', ta: 'தேர்வாளருடன் விவாதம்' },
          task: {
            ta: 'உங்கள் உரைக்குப் பிறகு, தேர்வாளர் உங்கள் கருத்தை எதிர்த்துக் கேள்விகள் கேட்பார். அமைதியாகக் கேட்டு, சரியான கருத்துகளை ஒப்புக்கொண்டு, உங்கள் நிலைப்பாட்டை வாதங்களுடன் பாதுகாத்து, தேவைப்பட்டால் அதை நுணுக்கப்படுத்துங்கள். கீழே உள்ள கேள்விகளுக்குப் பதில் சொல்லிப் பழகுங்கள்.',
            fr: 'Répondez aux objections de l’examinateur : nuancez, concédez si nécessaire et défendez votre position.'
          },
          cues: [
            'Mais si on limite les touristes, beaucoup de commerces vont fermer, non ?',
            'Les taxes ne vont-elles pas réserver les voyages aux plus riches ?',
            'Et vous, quand vous voyagez, vous ne participez pas aussi au problème ?'
          ],
          dialogue: [
            { who: 'examiner', fr: 'Merci pour votre présentation. Mais si on limite les touristes, beaucoup de commerces vont fermer, non ?', ta: 'உங்கள் உரைக்கு நன்றி. ஆனால் சுற்றுலாப் பயணிகளைக் கட்டுப்படுத்தினால், பல கடைகள் மூடப்படும், இல்லையா?' },
            { who: 'learner', ta: 'அந்த அபாயத்தை ஒப்புக்கொண்டு, உங்கள் தீர்வை நுணுக்கப்படுத்துங்கள்.', example: { fr: 'C’est un risque réel, je le reconnais. C’est pourquoi je ne suis pas favorable à une limitation brutale, mais progressive, en concertation avec les commerçants.', ta: 'அது உண்மையான அபாயம், ஒப்புக்கொள்கிறேன். அதனால்தான் திடீர்க் கட்டுப்பாட்டை அல்ல, வணிகர்களுடன் கலந்தாலோசித்துப் படிப்படியான கட்டுப்பாட்டை ஆதரிக்கிறேன்.' } },
            { who: 'examiner', fr: 'Les taxes ne vont-elles pas réserver les voyages aux plus riches ?', ta: 'வரிகள் பயணங்களைப் பணக்காரர்களுக்கு மட்டுமே உரியதாக்கிவிடாதா?' },
            { who: 'learner', ta: 'அவர் சொல்வதில் சரியானதை ஒப்புக்கொண்டு, ஒரு மாற்று வழியைச் சொல்லுங்கள்.', example: { fr: 'Vous avez raison sur ce point : une taxe trop élevée serait injuste. On pourrait plutôt la faire varier selon la saison ou le type d’hébergement.', ta: 'இந்தக் கருத்தில் நீங்கள் சொல்வது சரி: மிக அதிக வரி நியாயமற்றது. அதற்குப் பதிலாகப் பருவம் அல்லது தங்குமிட வகைக்கு ஏற்ப அதை மாற்றலாம்.' } },
            { who: 'examiner', fr: 'Et vous, quand vous voyagez, vous ne participez pas aussi au problème ?', ta: 'நீங்களும் பயணம் செய்யும்போது, இந்தப் பிரச்சினைக்குப் பங்களிக்கவில்லையா?' },
            { who: 'learner', ta: 'தனிப்பட்ட கேள்விக்கு நேர்மையாகப் பதில் சொல்லி, உங்கள் நிலைப்பாட்டைக் காப்பாற்றுங்கள்.', example: { fr: 'Bien sûr, nous sommes tous des touristes à un moment donné. Justement, je pense qu’on peut voyager autrement, en restant plus longtemps et en respectant la vie locale.', ta: 'நிச்சயமாக, நாம் அனைவரும் ஏதோ ஒரு நேரத்தில் சுற்றுலாப் பயணிகளே. அதனால்தான், நீண்ட காலம் தங்கி, உள்ளூர் வாழ்க்கையை மதித்து, வேறுவிதமாகப் பயணிக்கலாம் என்று நினைக்கிறேன்.' } },
            { who: 'examiner', fr: 'Très bien, merci. L’épreuve est terminée.', ta: 'நன்று, நன்றி. தேர்வு முடிந்தது.' }
          ],
          model: [
            { fr: 'C’est un risque réel, je le reconnais. C’est pourquoi je ne suis pas favorable à une limitation brutale, mais progressive, en concertation avec les commerçants.', ta: 'அது உண்மையான அபாயம், ஒப்புக்கொள்கிறேன். அதனால்தான் திடீர்க் கட்டுப்பாட்டை அல்ல, வணிகர்களுடன் கலந்தாலோசித்துப் படிப்படியான கட்டுப்பாட்டை ஆதரிக்கிறேன்.' },
            { fr: 'Vous avez raison sur ce point : une taxe trop élevée serait injuste. On pourrait plutôt la faire varier selon la saison ou le type d’hébergement.', ta: 'இந்தக் கருத்தில் நீங்கள் சொல்வது சரி: மிக அதிக வரி நியாயமற்றது. அதற்குப் பதிலாகப் பருவம் அல்லது தங்குமிட வகைக்கு ஏற்ப அதை மாற்றலாம்.' },
            { fr: 'Bien sûr, nous sommes tous des touristes à un moment donné. Justement, je pense qu’on peut voyager autrement, en restant plus longtemps et en respectant la vie locale.', ta: 'நிச்சயமாக, நாம் அனைவரும் ஏதோ ஒரு நேரத்தில் சுற்றுலாப் பயணிகளே. அதனால்தான், நீண்ட காலம் தங்கி, உள்ளூர் வாழ்க்கையை மதித்து, வேறுவிதமாகப் பயணிக்கலாம் என்று நினைக்கிறேன்.' }
          ]
        }
      ],
      grid: [
        { ta: 'ஆவணம் எழுப்பும் கேள்வியைத் தெளிவாக அறிமுகப்படுத்தினேன்.', points: 3 },
        { ta: 'என் உரைக்கு ஒரு தெளிவான திட்டம் இருந்தது, அதை அறிவித்துப் பின்பற்றினேன்.', points: 4 },
        { ta: 'என் நிலைப்பாட்டை உறுதியான வாதங்களுடனும் எடுத்துக்காட்டுகளுடனும் வாதிட்டேன்.', points: 4 },
        { ta: 'விவாதத்தில் எதிர்வாதங்களுக்குப் பதில் சொல்லி, ஒப்புக்கொண்டு, நுணுக்கப்படுத்தினேன்.', points: 4 },
        { ta: 'துல்லியமான, பல்வேறு சொற்களைப் பயன்படுத்தினேன்.', points: 4 },
        { ta: 'சிக்கலான இலக்கண அமைப்புகளைப் பெரும்பாலும் சரியாகப் பயன்படுத்தினேன்.', points: 4 },
        { ta: 'உச்சரிப்பும் ஒலியோட்டமும் தெளிவாகவும் இயல்பாகவும் இருந்தன.', points: 2 }
      ]
    }
  },
  exam2,
  exam3,
  exam4,
  exam5
];

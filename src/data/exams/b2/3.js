// Examen blanc B2 n° 3 « type DELF ». BROUILLON : à faire relire par un enseignant de FLE tamoulophone.
// Sujet ORIGINAL rédigé pour l'application, pas un sujet officiel. Format : voir ../../exam-catalog.js.
export default {
  id: 3,
  title: { fr: 'Santé, science et société', ta: 'உடல்நலம், அறிவியல், சமூகம்' },
  intro: 'இந்த மூன்றாவது மாதிரித் தேர்வு மருத்துவம், அறிவியல் ஆய்வு, உடல்நலம் தொடர்பான சமூகக் கேள்விகள் ஆகிய தலைப்புகளைச் சுற்றி அமைந்துள்ளது. கேட்டல், படித்தல் பகுதிகளில் நுணுக்கங்களையும் ஆசிரியரின் நிலைப்பாட்டையும் கவனியுங்கள்.',
  co: {
    exercises: [
      {
        title: { fr: 'Interview : la téléconsultation', ta: 'நேர்காணல்: தொலை மருத்துவ ஆலோசனை' },
        plays: 1, // une seule écoute (interview, bulletin d'informations) : format DELF B2
        situation: 'ஒரு வானொலி நிகழ்ச்சியில், ஒரு கிராமப்புற மருத்துவர் காணொளி மூலம் நடத்தப்படும் மருத்துவ ஆலோசனைகள் பற்றிப் பேசுகிறார். அவரது நுணுக்கமான நிலைப்பாட்டைக் கவனியுங்கள்.',
        sound: 'radio',
        voices: { 'La journaliste': 'f', 'Le médecin': 'm' },
        lines: [
          { who: 'La journaliste', fr: 'Docteur, vous exercez dans un village de la Creuse et vous pratiquez la téléconsultation depuis trois ans. Est-ce la solution aux déserts médicaux ?', ta: 'மருத்துவரே, நீங்கள் க்ரூஸ் பகுதியின் ஒரு கிராமத்தில் பணிபுரிகிறீர்கள், மூன்று ஆண்டுகளாகத் தொலை ஆலோசனை செய்கிறீர்கள். மருத்துவர் பற்றாக்குறைப் பகுதிகளுக்கு இதுதான் தீர்வா?' },
          { who: 'Le médecin', fr: 'C’est une partie de la solution, pas la solution. Pour renouveler une ordonnance, montrer un résultat d’analyse ou suivre un patient que je connais bien, c’est formidable : le patient évite une heure de route.', ta: 'இது தீர்வின் ஒரு பகுதி, முழுத் தீர்வல்ல. ஒரு மருந்துச் சீட்டைப் புதுப்பிக்க, ஒரு பரிசோதனை முடிவைக் காட்ட, அல்லது நன்கு அறிந்த ஒரு நோயாளியைத் தொடர்ந்து கண்காணிக்க, இது அற்புதமானது: நோயாளி ஒரு மணி நேரப் பயணத்தைத் தவிர்க்கிறார்.' },
          { who: 'La journaliste', fr: 'Et dans quels cas est-ce insuffisant ?', ta: 'எந்தச் சந்தர்ப்பங்களில் இது போதாது?' },
          { who: 'Le médecin', fr: 'Dès qu’il faut examiner, palper, écouter le cœur. Un écran ne remplacera jamais la main du médecin. Et puis il y a une difficulté qu’on oublie souvent : mes patients les plus âgés n’ont pas toujours une bonne connexion, ni l’habitude de ces outils.', ta: 'பரிசோதிக்க, தொட்டுப் பார்க்க, இதயத்தைக் கேட்க வேண்டியபோதே. ஒரு திரை மருத்துவரின் கையை ஒருபோதும் மாற்றாது. மேலும் அடிக்கடி மறக்கப்படும் ஒரு சிரமம் உண்டு: என் வயதான நோயாளிகளிடம் எப்போதும் நல்ல இணைய இணைப்போ இந்தக் கருவிகளில் பழக்கமோ இல்லை.' },
          { who: 'La journaliste', fr: 'Que faudrait-il alors ?', ta: 'அப்படியானால் என்ன தேவை?' },
          { who: 'Le médecin', fr: 'Des cabines de téléconsultation dans les pharmacies, avec un pharmacien formé pour aider le patient. Et surtout, continuer à inciter les jeunes médecins à s’installer à la campagne. La technologie doit compléter la présence humaine, pas servir d’excuse pour la supprimer.', ta: 'மருந்தகங்களில் தொலை ஆலோசனைக் கூடங்கள், நோயாளிக்கு உதவப் பயிற்சி பெற்ற மருந்தாளருடன். முக்கியமாக, இளம் மருத்துவர்களைக் கிராமங்களில் குடியேற ஊக்குவிப்பதைத் தொடர வேண்டும். தொழில்நுட்பம் மனித இருப்பை நிறைவு செய்ய வேண்டும், அதை நீக்குவதற்கான சாக்காக இருக்கக் கூடாது.' }
        ],
        questions: [
          { fr: 'Comment le médecin juge-t-il la téléconsultation ?', ta: 'மருத்துவர் தொலை ஆலோசனையை எப்படி மதிப்பிடுகிறார்?', options: ['Comme la solution miracle', 'Comme une partie de la solution', 'Comme une mauvaise idée'], answer: 1, explanation: '"C’est une partie de la solution, pas la solution" = தீர்வின் ஒரு பகுதி.' },
          { fr: 'Dans quel cas la téléconsultation est-elle particulièrement utile ?', ta: 'எந்தச் சந்தர்ப்பத்தில் தொலை ஆலோசனை குறிப்பாகப் பயனுள்ளது?', options: ['Pour une urgence grave', 'Pour renouveler une ordonnance ou suivre un patient connu', 'Pour examiner un enfant malade'], answer: 1, explanation: 'மருந்துச் சீட்டைப் புதுப்பித்தல், பரிசோதனை முடிவு, அறிந்த நோயாளியைக் கண்காணித்தல்.' },
          { fr: 'Quelle difficulté concerne les patients âgés ?', ta: 'வயதான நோயாளிகள் தொடர்பான சிரமம் என்ன?', options: ['Ils refusent de voir un médecin', 'Ils manquent de connexion et d’habitude des outils', 'Ils ne paient pas les consultations'], answer: 1, explanation: 'நல்ல இணைப்போ கருவிகளில் பழக்கமோ இல்லை.' },
          { fr: 'Que propose le médecin ?', ta: 'மருத்துவர் என்ன முன்மொழிகிறார்?', options: ['Des cabines dans les pharmacies et inciter les jeunes médecins à s’installer à la campagne', 'Fermer les cabinets ruraux', 'Remplacer les médecins par des infirmiers'], answer: 0, explanation: 'மருந்தகங்களில் ஆலோசனைக் கூடங்கள், இளம் மருத்துவர்களைக் கிராமத்துக்கு ஊக்குவித்தல்.' },
          { fr: 'Quelle est l’idée principale de sa conclusion ?', ta: 'அவரது முடிவின் முக்கியக் கருத்து என்ன?', options: ['La technologie doit compléter la présence humaine', 'La technologie va remplacer les médecins', 'Il faut interdire la téléconsultation'], answer: 0, explanation: 'தொழில்நுட்பம் மனித இருப்பை நிறைவு செய்ய வேண்டும், அதை நீக்குவதற்கான சாக்காக இருக்கக் கூடாது.' }
        ]
      },
      {
        title: { fr: 'Reportage : le don d’organes', ta: 'அறிக்கை: உறுப்பு தானம்' },
        situation: 'ஒரு வானொலி அறிக்கை உறுப்பு தானம் பற்றியது. சட்டம், குடும்பங்களின் அனுபவம், மருத்துவர்களின் கருத்து ஆகியவற்றைக் கவனியுங்கள்.',
        sound: 'radio',
        voices: { 'La reporter': 'f2', 'Le chirurgien': 'm2', Anjali: 'f' },
        lines: [
          { who: 'La reporter', fr: 'En France, la loi considère que chaque personne est donneuse d’organes après sa mort, sauf si elle s’y est opposée de son vivant. Pourtant, dans les faits, un prélèvement sur trois est refusé.', ta: 'பிரான்சில், ஒவ்வொருவரும் இறந்த பின் உறுப்பு தானம் செய்பவராகவே சட்டம் கருதுகிறது, உயிருடன் இருக்கும்போது அவர் எதிர்ப்புத் தெரிவித்திருந்தால் மட்டுமே விதிவிலக்கு. ஆனால் நடைமுறையில், மூன்றில் ஒரு உறுப்பு எடுப்பு மறுக்கப்படுகிறது.' },
          { who: 'Le chirurgien', fr: 'La plupart du temps, c’est la famille qui refuse, parce qu’elle ne connaît pas la volonté du défunt. Dans un moment aussi douloureux, on ne peut pas imposer un prélèvement à des proches bouleversés.', ta: 'பெரும்பாலும், இறந்தவரின் விருப்பம் தெரியாததால் குடும்பமே மறுக்கிறது. இவ்வளவு வலியான தருணத்தில், மனம் உடைந்த உறவினர்கள் மீது உறுப்பு எடுப்பைத் திணிக்க முடியாது.' },
          { who: 'Anjali', fr: 'Mon frère avait toujours dit qu’il voulait donner ses organes. Quand il est mort dans un accident, nous n’avons pas hésité. Savoir que son cœur bat encore chez quelqu’un, ça nous a aidés à traverser le deuil.', ta: 'என் சகோதரன் எப்போதும் தன் உறுப்புகளைத் தானம் செய்ய விரும்புவதாகச் சொல்லிவந்தான். அவன் ஒரு விபத்தில் இறந்தபோது, நாங்கள் தயங்கவில்லை. அவன் இதயம் இன்னும் ஒருவரிடம் துடிக்கிறது என்று அறிவது, துக்கத்தைக் கடக்க எங்களுக்கு உதவியது.' },
          { who: 'La reporter', fr: 'Pour les médecins, le message est donc simple : il ne suffit pas d’être d’accord, il faut en parler à ses proches.', ta: 'எனவே மருத்துவர்களின் செய்தி எளிமையானது: சம்மதித்தால் மட்டும் போதாது, உறவினர்களிடம் அதைப் பற்றிப் பேச வேண்டும்.' }
        ],
        questions: [
          { fr: 'Que prévoit la loi française ?', ta: 'பிரெஞ்சுச் சட்டம் என்ன சொல்கிறது?', options: ['Il faut signer une carte pour être donneur', 'Tout le monde est donneur, sauf opposition exprimée de son vivant', 'Seule la famille peut décider'], answer: 1, explanation: 'உயிருடன் இருக்கும்போது எதிர்ப்புத் தெரிவிக்காவிட்டால் எல்லோரும் தானம் செய்பவர்களே.' },
          { fr: 'Pourquoi un prélèvement sur trois est-il refusé ?', ta: 'மூன்றில் ஒரு உறுப்பு எடுப்பு ஏன் மறுக்கப்படுகிறது?', options: ['Parce que les hôpitaux manquent de chirurgiens', 'Parce que les familles ne connaissent pas la volonté du défunt', 'Parce que la loi l’interdit'], answer: 1, explanation: 'இறந்தவரின் விருப்பம் தெரியாததால் குடும்பம் மறுக்கிறது.' },
          { fr: 'Qu’est-ce qui a aidé la famille d’Anjali ?', ta: 'அஞ்சலியின் குடும்பத்துக்கு எது உதவியது?', options: ['Une aide financière', 'Savoir que le cœur de son frère bat chez quelqu’un', 'Un soutien psychologique de l’hôpital'], answer: 1, explanation: 'சகோதரனின் இதயம் இன்னொருவரிடம் துடிக்கிறது என்று அறிந்தது துக்கத்தைக் கடக்க உதவியது.' },
          { fr: 'Quel est le message des médecins ?', ta: 'மருத்துவர்களின் செய்தி என்ன?', options: ['Il faut changer la loi', 'Il faut parler de sa volonté à ses proches', 'Il faut s’inscrire sur un registre'], answer: 1, explanation: '"il faut en parler à ses proches" = உறவினர்களிடம் பேச வேண்டும்.' }
        ]
      },
      {
        title: { fr: 'Chronique : la mode des compléments alimentaires', ta: 'பத்தி: உணவுப் பிற்சேர்க்கைகளின் மோகம்' },
        situation: 'ஒரு வானொலிப் பத்தியில், ஒரு பத்தியாளர் உணவுப் பிற்சேர்க்கைகள் (vitamines, gélules) பற்றி விமர்சனக் கருத்தைச் சொல்கிறார்.',
        sound: 'radio',
        voices: { 'Le chroniqueur': 'm' },
        lines: [
          { who: 'Le chroniqueur', fr: 'Vitamines pour la fatigue, gélules pour le sommeil, poudres pour la peau : un Français sur deux consomme aujourd’hui des compléments alimentaires. Le marché pèse plusieurs milliards d’euros.', ta: 'களைப்புக்கு வைட்டமின்கள், தூக்கத்துக்குக் குளிகைகள், தோலுக்குப் பொடிகள்: இன்று இரண்டு பிரெஞ்சுக்காரர்களில் ஒருவர் உணவுப் பிற்சேர்க்கைகளை உட்கொள்கிறார். இந்தச் சந்தை பல பில்லியன் யூரோ மதிப்புடையது.' },
          { who: 'Le chroniqueur', fr: 'Le problème, c’est que ces produits ne sont pas des médicaments : ils n’ont pas à prouver leur efficacité avant d’être vendus. Pour une personne qui mange de façon équilibrée, la plupart sont tout simplement inutiles, et certains, pris à forte dose ou avec un traitement, peuvent même être dangereux.', ta: 'பிரச்சினை என்னவென்றால், இவை மருந்துகள் அல்ல: விற்கப்படும் முன் அவற்றின் செயல்திறனை நிரூபிக்க வேண்டியதில்லை. சமச்சீராகச் சாப்பிடும் ஒருவருக்குப் பெரும்பாலானவை வெறுமனே பயனற்றவை, சில, அதிக அளவிலோ ஒரு சிகிச்சையுடனோ எடுத்தால், அபாயகரமானவையாகக் கூட இருக்கலாம்.' },
          { who: 'Le chroniqueur', fr: 'Alors avant d’acheter la dernière gélule miracle vantée sur les réseaux sociaux, un réflexe simple : en parler à son médecin ou à son pharmacien.', ta: 'எனவே சமூக ஊடகங்களில் புகழப்படும் சமீபத்திய அற்புதக் குளிகையை வாங்கும் முன், ஓர் எளிய பழக்கம்: உங்கள் மருத்துவரிடமோ மருந்தாளரிடமோ பேசுங்கள்.' }
        ],
        questions: [
          { fr: 'Quelle proportion de Français consomme des compléments alimentaires ?', ta: 'எத்தனை பிரெஞ்சுக்காரர்கள் உணவுப் பிற்சேர்க்கைகளை உட்கொள்கிறார்கள்?', options: ['Un sur dix', 'Un sur deux', 'Presque tous'], answer: 1, explanation: '"un Français sur deux" = இருவரில் ஒருவர்.' },
          { fr: 'Pourquoi le chroniqueur se méfie-t-il de ces produits ?', ta: 'பத்தியாளர் ஏன் இந்தப் பொருட்கள் மீது சந்தேகப்படுகிறார்?', options: ['Ils sont trop chers', 'Ils n’ont pas à prouver leur efficacité et peuvent être dangereux', 'Ils sont interdits en pharmacie'], answer: 1, explanation: 'செயல்திறனை நிரூபிக்க வேண்டியதில்லை; சில அபாயகரமானவை.' },
          { fr: 'Que conseille-t-il ?', ta: 'அவர் என்ன ஆலோசனை சொல்கிறார்?', options: ['Suivre les conseils des réseaux sociaux', 'En parler à son médecin ou à son pharmacien', 'Arrêter de manger de la viande'], answer: 1, explanation: 'வாங்கும் முன் மருத்துவரிடமோ மருந்தாளரிடமோ பேசுதல்.' }
        ]
      },
      {
        title: { fr: 'Flash info : une avancée contre le paludisme', ta: 'செய்திச் சுருக்கம்: மலேரியாவுக்கு எதிரான முன்னேற்றம்' },
        plays: 1, // une seule écoute (interview, bulletin d'informations) : format DELF B2
        situation: 'வானொலியில் ஓர் அறிவியல் செய்திச் சுருக்கம். அறிவிப்பையும் அதன் வரம்புகளையும் கவனியுங்கள்.',
        sound: 'radio',
        voices: { 'La présentatrice': 'f' },
        lines: [
          { who: 'La présentatrice', fr: 'Une équipe internationale de chercheurs annonce des résultats encourageants pour un nouveau vaccin contre le paludisme : dans les essais menés auprès de huit mille enfants en Afrique, il a réduit les cas graves de près de trois quarts.', ta: 'ஒரு சர்வதேச ஆய்வாளர் குழு மலேரியாவுக்கு எதிரான ஒரு புதிய தடுப்பூசிக்கு ஊக்கமளிக்கும் முடிவுகளை அறிவிக்கிறது: ஆப்பிரிக்காவில் எட்டாயிரம் குழந்தைகளிடம் நடத்திய சோதனைகளில், அது கடுமையான நோயாளிகளை ஏறக்குறைய முக்கால் பங்கு குறைத்தது.' },
          { who: 'La présentatrice', fr: 'Les scientifiques restent toutefois prudents : il faudra plusieurs années pour mesurer la durée de la protection, et le vaccin nécessite quatre injections, ce qui complique son utilisation dans les régions isolées.', ta: 'இருப்பினும் விஞ்ஞானிகள் எச்சரிக்கையாக உள்ளனர்: பாதுகாப்பு எவ்வளவு காலம் நீடிக்கும் என்று அளவிடப் பல ஆண்டுகள் ஆகும், தடுப்பூசிக்கு நான்கு ஊசிகள் தேவை, இது தொலைதூரப் பகுதிகளில் அதன் பயன்பாட்டைச் சிக்கலாக்குகிறது.' },
          { who: 'La présentatrice', fr: 'Son prix, en revanche, devrait rester inférieur à cinq euros par dose.', ta: 'மாறாக, அதன் விலை ஒரு டோஸுக்கு ஐந்து யூரோவுக்குக் குறைவாகவே இருக்கும் என்று எதிர்பார்க்கப்படுகிறது.' }
        ],
        questions: [
          { fr: 'Quel résultat le vaccin a-t-il obtenu ?', ta: 'தடுப்பூசி என்ன முடிவைப் பெற்றது?', options: ['Il a supprimé tous les cas', 'Il a réduit les cas graves de près de trois quarts', 'Il a réduit les cas de moitié chez les adultes'], answer: 1, explanation: '"réduit les cas graves de près de trois quarts" = கடுமையான நோயாளிகளை ஏறக்குறைய முக்கால் பங்கு குறைத்தது.' },
          { fr: 'Pourquoi les scientifiques restent-ils prudents ?', ta: 'விஞ்ஞானிகள் ஏன் எச்சரிக்கையாக உள்ளனர்?', options: ['Le vaccin est trop cher', 'La durée de protection est inconnue et il faut quatre injections', 'Les essais ont été interrompus'], answer: 1, explanation: 'பாதுகாப்பின் கால அளவு தெரியவில்லை, நான்கு ஊசிகள் தேவை.' },
          { fr: 'Que dit-on du prix du vaccin ?', ta: 'தடுப்பூசியின் விலை பற்றி என்ன சொல்லப்படுகிறது?', options: ['Il sera gratuit', 'Il devrait rester inférieur à cinq euros par dose', 'Il n’est pas encore connu'], answer: 1, explanation: '"inférieur à cinq euros par dose" = ஒரு டோஸுக்கு ஐந்து யூரோவுக்குக் குறைவு.' }
        ]
      }
    ]
  },
  ce: {
    exercises: [
      {
        title: { fr: 'Le sommeil des adolescents', ta: 'பதின்ம வயதினரின் தூக்கம்' },
        situation: 'ஓர் அறிவியல் இதழில் இந்தக் கட்டுரையைப் படியுங்கள்.',
        document: {
          kind: 'Article de vulgarisation',
          title: 'Pourquoi les adolescents ne sont pas paresseux',
          paragraphs: [
            'Ils se couchent tard, peinent à se lever et somnolent en cours de mathématiques à huit heures. Les adultes y voient souvent de la paresse ou une mauvaise habitude liée aux écrans. La biologie suggère une explication plus complexe.',
            'À la puberté, l’horloge interne se décale : la mélatonine, l’hormone qui favorise l’endormissement, est sécrétée environ deux heures plus tard que chez l’enfant ou l’adulte. Un adolescent qui se couche à vingt-deux heures n’est donc tout simplement pas fatigué.',
            'Les écrans aggravent ce phénomène, car leur lumière retarde encore la production de mélatonine. Mais ils n’en sont pas la cause première. Résultat : la plupart des lycéens dorment entre six et sept heures par nuit, alors qu’ils auraient besoin de huit à dix heures.',
            'Certains pays en ont tiré les conséquences. Aux États-Unis, plusieurs établissements qui ont retardé le début des cours à huit heures trente ont constaté moins de retards, moins d’absences et de meilleurs résultats. En France, la question n’est pratiquement jamais posée.'
          ]
        },
        questions: [
          { fr: 'Comment les adultes expliquent-ils souvent le comportement des adolescents ?', ta: 'பெரியவர்கள் பதின்ம வயதினரின் நடத்தையை அடிக்கடி எப்படி விளக்குகிறார்கள்?', options: ['Par une maladie', 'Par la paresse ou les écrans', 'Par le stress scolaire'], answer: 1, explanation: 'சோம்பல் அல்லது திரைகள் தொடர்பான மோசமான பழக்கம் என்று நினைக்கிறார்கள்.' },
          { fr: 'Que se passe-t-il à la puberté selon l’article ?', ta: 'கட்டுரையின்படி பருவமடைதலின்போது என்ன நடக்கிறது?', options: ['L’horloge interne se décale d’environ deux heures', 'Le besoin de sommeil diminue', 'La mélatonine disparaît'], answer: 0, explanation: 'மெலடோனின் ஏறக்குறைய இரண்டு மணி நேரம் தாமதமாகச் சுரக்கிறது.' },
          { fr: 'Quel est le rôle des écrans ?', ta: 'திரைகளின் பங்கு என்ன?', options: ['Ils sont la cause principale du problème', 'Ils aggravent le phénomène sans en être la cause première', 'Ils n’ont aucun effet'], answer: 1, explanation: 'திரைகள் இந்த நிலையை மோசமாக்குகின்றன, ஆனால் அவை முதன்மைக் காரணம் அல்ல.' },
          { fr: 'Qu’ont constaté les établissements américains qui ont retardé les cours ?', ta: 'வகுப்புகளைத் தாமதப்படுத்திய அமெரிக்கப் பள்ளிகள் என்ன கண்டன?', options: ['Plus de retards', 'Moins de retards et d’absences, de meilleurs résultats', 'Aucun changement'], answer: 1, explanation: 'குறைவான தாமதங்கள், குறைவான வருகையின்மை, சிறந்த முடிவுகள்.' }
        ]
      },
      {
        title: { fr: 'Tribune : rembourser le sport sur ordonnance', ta: 'கருத்துரை: மருத்துவப் பரிந்துரையில் விளையாட்டுக்குப் பணம் திருப்புதல்' },
        situation: 'ஒரு நாளிதழில் ஒரு மருத்துவர் எழுதிய இந்தக் கருத்துரையைப் படியுங்கள்.',
        document: {
          kind: 'Tribune',
          title: 'Le sport est un médicament : remboursons-le',
          paragraphs: [
            'Depuis plusieurs années, les médecins peuvent prescrire une activité physique adaptée aux patients atteints de maladies chroniques : diabète, hypertension, certains cancers. Les études sont unanimes : trente minutes d’exercice régulier réduisent les complications aussi efficacement que bien des médicaments.',
            'Pourtant, cette ordonnance reste largement symbolique. Contrairement aux médicaments, les séances encadrées par un éducateur sportif ne sont pas remboursées par la Sécurité sociale. Seules quelques mutuelles et collectivités locales en prennent une partie en charge.',
            'Résultat : ce sont les patients les plus modestes, souvent les plus touchés par ces maladies, qui renoncent. Nous créons ainsi une médecine à deux vitesses.',
            'On m’objectera le coût d’une telle mesure. Mais chaque complication évitée représente des hospitalisations et des traitements en moins. Rembourser le sport sur ordonnance n’est pas une dépense, c’est une économie à moyen terme.'
          ]
        },
        questions: [
          { fr: 'Que peuvent faire les médecins depuis plusieurs années ?', ta: 'பல ஆண்டுகளாக மருத்துவர்கள் என்ன செய்யலாம்?', options: ['Prescrire une activité physique adaptée', 'Interdire le sport aux malades', 'Rembourser les salles de sport'], answer: 0, explanation: 'நீண்டகால நோயாளிகளுக்கு ஏற்ற உடல் செயல்பாட்டைப் பரிந்துரைக்கலாம்.' },
          { fr: 'Pourquoi cette ordonnance est-elle « largement symbolique » ?', ta: 'இந்தப் பரிந்துரை ஏன் "பெரும்பாலும் அடையாளமானது"?', options: ['Parce que les patients ne la lisent pas', 'Parce que les séances ne sont pas remboursées', 'Parce que les médecins la prescrivent rarement'], answer: 1, explanation: 'மருந்துகளைப் போல் அல்லாமல், அமர்வுகளுக்குச் சமூகப் பாதுகாப்பு பணம் திருப்புவதில்லை.' },
          { fr: 'Qu’entend l’auteur par « médecine à deux vitesses » ?', ta: '"இரு வேக மருத்துவம்" என்று ஆசிரியர் எதைக் குறிக்கிறார்?', options: ['Les riches et les pauvres n’ont pas le même accès aux soins', 'Il y a des médecins rapides et lents', 'Les hôpitaux publics sont plus lents'], answer: 0, explanation: 'வசதி குறைந்த நோயாளிகள் கைவிடுகிறார்கள்; அணுகல் சமமாக இல்லை.' },
          { fr: 'Comment l’auteur répond-il à l’objection du coût ?', ta: 'செலவு பற்றிய எதிர்வாதத்துக்கு ஆசிரியர் எப்படிப் பதில் சொல்கிறார்?', options: ['Il reconnaît que c’est trop cher', 'Il affirme que c’est une économie à moyen terme', 'Il propose que les patients paient'], answer: 1, explanation: 'தவிர்க்கப்படும் சிக்கல்கள் மருத்துவமனைச் செலவுகளைக் குறைக்கும்: நடுத்தரக் காலச் சேமிப்பு.' }
        ]
      },
      {
        title: { fr: 'Les médecines traditionnelles', ta: 'பாரம்பரிய மருத்துவ முறைகள்' },
        situation: 'ஓர் இதழில் பாரம்பரிய மருத்துவம் பற்றிய இந்தக் கட்டுரையைப் படியுங்கள். ஆசிரியர் சமநிலையான பார்வையை முன்வைக்கிறார்.',
        document: {
          kind: 'Article',
          title: 'Ayurveda, médecine chinoise : entre tradition et preuves',
          paragraphs: [
            'Dans de nombreuses familles originaires d’Asie du Sud, on se soigne encore avec des plantes, des huiles ou des préparations transmises de génération en génération. En Europe aussi, l’ayurveda ou la médecine chinoise attirent un public croissant, souvent déçu par une médecine jugée trop pressée.',
            'Certaines de ces pratiques ont fait leurs preuves : plusieurs médicaments modernes sont d’ailleurs issus de plantes utilisées depuis des siècles. Le curcuma, par exemple, fait l’objet de nombreuses recherches pour ses propriétés anti-inflammatoires.',
            'Mais le mot « naturel » n’est pas synonyme d’« inoffensif ». Certaines préparations importées contiennent des métaux lourds, et d’autres interagissent avec les traitements classiques. Le danger principal reste toutefois de renoncer à un traitement efficace, par exemple contre un cancer, au profit d’une méthode non prouvée.',
            'Pour les spécialistes, la bonne attitude consiste à ne rien cacher à son médecin et à considérer ces pratiques comme un complément, jamais comme un remplacement.'
          ]
        },
        questions: [
          { fr: 'Pourquoi un public européen s’intéresse-t-il à ces médecines ?', ta: 'ஐரோப்பிய மக்கள் ஏன் இந்த மருத்துவ முறைகளில் ஆர்வம் காட்டுகிறார்கள்?', options: ['Parce qu’elles sont remboursées', 'Parce qu’il est souvent déçu par une médecine jugée trop pressée', 'Parce que les médecins les recommandent'], answer: 1, explanation: 'மிகவும் அவசரமானதாகக் கருதப்படும் மருத்துவத்தில் ஏமாற்றம்.' },
          { fr: 'Quel exemple montre que certaines pratiques ont fait leurs preuves ?', ta: 'சில நடைமுறைகள் நிரூபிக்கப்பட்டுள்ளன என்பதை எந்த எடுத்துக்காட்டு காட்டுகிறது?', options: ['Des médicaments modernes issus de plantes', 'Le succès des huiles de massage', 'Les régimes végétariens'], answer: 0, explanation: 'பல நவீன மருந்துகள் பல நூற்றாண்டுகளாகப் பயன்படுத்தப்பட்ட தாவரங்களிலிருந்து வந்தவை; மஞ்சள் ஓர் எடுத்துக்காட்டு.' },
          { fr: 'Selon l’article, quel est le danger principal ?', ta: 'கட்டுரையின்படி முக்கிய அபாயம் என்ன?', options: ['Le prix des préparations', 'Renoncer à un traitement efficace pour une méthode non prouvée', 'Le goût désagréable des plantes'], answer: 1, explanation: 'நிரூபிக்கப்படாத முறைக்காகப் பயனுள்ள சிகிச்சையைக் கைவிடுதல்.' }
        ]
      }
    ]
  },
  pe: {
    tasks: [
      {
        title: { fr: 'Article pour un magazine', ta: 'ஓர் இதழுக்கான கட்டுரை' },
        task: {
          ta: 'ஓர் இணைய உடல்நல இதழ் தன் வாசகர்களிடம் கேட்கிறது: "பொது இடங்களிலும் வேலையிடங்களிலும் அதிக இனிப்புள்ள பானங்களுக்குக் கூடுதல் வரி விதிக்க வேண்டுமா?" ஒரு வாதக் கட்டுரை எழுதுங்கள்: கேள்வியை அறிமுகப்படுத்துங்கள், வெவ்வேறு கருத்துகளை ஆராயுங்கள், உங்கள் நிலைப்பாட்டை எடுத்துக்காட்டுகளுடன் நியாயப்படுத்தி, உறுதியான முன்மொழிவுகளுடன் முடியுங்கள். குறைந்தது 250 சொற்கள்.',
          fr: 'Un magazine santé en ligne demande : « Faut-il taxer davantage les boissons très sucrées ? » Rédigez un article argumenté (250 mots minimum).'
        },
        minWords: 250,
        model: {
          paragraphs: [
            'Taxer les sodas : une mesure de santé publique ou une punition pour les plus modestes ?',
            'Le diabète de type 2 et l’obésité progressent dans la plupart des pays européens, y compris chez les enfants. Parmi les responsables souvent désignés figurent les boissons sucrées, dont une seule canette peut contenir l’équivalent de sept morceaux de sucre. Faut-il pour autant les taxer davantage ?',
            'Les partisans de cette mesure avancent un argument solide : là où elle a été appliquée, les fabricants ont réduit la quantité de sucre de leurs recettes pour éviter la taxe. L’effet sur la santé ne dépend donc pas seulement du comportement des consommateurs, mais aussi de celui des industriels. En outre, les recettes de la taxe peuvent financer des actions de prévention, par exemple l’installation de fontaines à eau dans les écoles.',
            'Ses détracteurs objectent qu’une taxe pèse proportionnellement plus lourd sur les ménages modestes, qui consacrent une plus grande part de leur budget à l’alimentation. Ils soulignent aussi qu’elle risque de culpabiliser les individus sans s’attaquer aux causes profondes, comme le manque de temps pour cuisiner ou le prix élevé des fruits et légumes.',
            'Pour ma part, je suis favorable à cette taxe, à condition qu’elle ne reste pas isolée. Elle devrait s’accompagner d’une baisse de la TVA sur les produits frais et d’une véritable éducation alimentaire dès l’école primaire. Taxer sans proposer d’alternative serait injuste ; ne rien faire serait irresponsable. Il est temps que nos responsables politiques choisissent enfin la santé plutôt que la facilité.'
          ],
          ta: 'மாதிரியில்: கேள்வியாக ஒரு தலைப்பு, சூழலும் சிக்கலும் கொண்ட அறிமுகம், ஆதரவாளர்களின் வாதங்கள் (Les partisans… avancent), எதிர்ப்பாளர்களின் வாதங்கள் (Ses détracteurs objectent…), நிபந்தனையுடன் தனிப்பட்ட நிலைப்பாடு (à condition que), சமச்சீரான இறுதி வாக்கியம்.'
        }
      }
    ],
    grid: [
      { ta: 'பணியை மதித்தேன்: கட்டுரை வடிவம், தலைப்பு, அறிமுகம், குறைந்தது 250 சொற்கள்.', points: 3 },
      { ta: 'வெவ்வேறு கருத்துகளை ஆராய்ந்து, என் நிலைப்பாட்டைத் தெளிவாக வாதிட்டேன்.', points: 5 },
      { ta: 'உறுதியான எடுத்துக்காட்டுகளையும் ஒரு நடைமுறை முன்மொழிவையும் கொடுத்தேன்.', points: 3 },
      { ta: 'உரை ஒழுங்காக உள்ளது: பத்திகள், பல்வேறு இணைப்புச் சொற்கள், தர்க்கரீதியான முன்னேற்றம்.', points: 4 },
      { ta: 'துல்லியமான, பல்வேறு சொற்களைப் பயன்படுத்தினேன், ஒரே சொல்லைத் திரும்பத் திரும்பப் பயன்படுத்தவில்லை.', points: 4 },
      { ta: 'சிக்கலான வாக்கிய அமைப்புகளைச் சரியாகப் பயன்படுத்தினேன்: நிபந்தனை, விருப்ப வினை, உறவுப் பெயர்ச்சொற்கள்.', points: 6 }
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
        cues: ['« Montres connectées, applications de suivi du sommeil ou du rythme cardiaque : des millions de personnes mesurent désormais leur santé en permanence. Certaines assurances proposent même des réductions à ceux qui partagent leurs données. Progrès pour la prévention ou menace pour la vie privée ? »'],
        model: [
          { fr: 'Ce document soulève la question suivante : mesurer en permanence sa santé grâce aux objets connectés est-il un progrès ou un danger ?', ta: 'இந்த ஆவணம் பின்வரும் கேள்வியை எழுப்புகிறது: இணைக்கப்பட்ட கருவிகள் மூலம் உடல்நலத்தைத் தொடர்ந்து அளவிடுவது முன்னேற்றமா அல்லது அபாயமா?' },
          { fr: 'Je montrerai d’abord les avantages de ces outils pour la prévention, puis les risques qu’ils présentent pour nos données personnelles.', ta: 'முதலில் தடுப்புக்கு இந்தக் கருவிகளின் நன்மைகளையும், பிறகு நம் தனிப்பட்ட தரவுகளுக்கு அவை ஏற்படுத்தும் அபாயங்களையும் காட்டுவேன்.' },
          { fr: 'Il est indéniable que ces outils peuvent sauver des vies : certaines montres détectent un rythme cardiaque anormal avant même l’apparition de symptômes.', ta: 'இந்தக் கருவிகள் உயிர்களைக் காப்பாற்றும் என்பதை மறுக்க முடியாது: சில கடிகாரங்கள் அறிகுறிகள் தோன்றும் முன்பே அசாதாரண இதயத் துடிப்பைக் கண்டறிகின்றன.' },
          { fr: 'En revanche, je trouve inquiétant que des assurances récompensent ceux qui partagent leurs données.', ta: 'மாறாக, தரவுகளைப் பகிர்பவர்களுக்குக் காப்பீட்டு நிறுவனங்கள் வெகுமதி கொடுப்பது கவலையளிக்கிறது.' },
          { fr: 'Demain, une personne malade ou qui refuse d’être surveillée pourrait payer plus cher : ce serait la fin du principe de solidarité.', ta: 'நாளை, நோயாளியோ கண்காணிக்கப்பட மறுப்பவரோ அதிகம் செலுத்த நேரலாம்: அது ஒற்றுமைக் கோட்பாட்டின் முடிவாகும்.' },
          { fr: 'En conclusion, ces outils sont utiles tant que les données restent entre les mains du patient et de son médecin.', ta: 'முடிவாக, தரவுகள் நோயாளியிடமும் அவரது மருத்துவரிடமும் இருக்கும் வரை இந்தக் கருவிகள் பயனுள்ளவை.' }
        ]
      },
      {
        title: { fr: 'Débat avec l’examinateur', ta: 'தேர்வாளருடன் விவாதம்' },
        task: {
          ta: 'உங்கள் உரைக்குப் பிறகு, தேர்வாளர் உங்கள் கருத்தை எதிர்த்துக் கேள்விகள் கேட்பார். அமைதியாகக் கேட்டு, சரியான கருத்துகளை ஒப்புக்கொண்டு, உங்கள் நிலைப்பாட்டை வாதங்களுடன் பாதுகாத்து, தேவைப்பட்டால் அதை நுணுக்கப்படுத்துங்கள். கீழே உள்ள கேள்விகளுக்குப் பதில் சொல்லிப் பழகுங்கள்.',
          fr: 'Répondez aux objections de l’examinateur : nuancez, concédez si nécessaire et défendez votre position.'
        },
        cues: ['Si les gens acceptent librement de partager leurs données, où est le problème ?', 'Est-ce que ces montres ne rendent pas les gens anxieux ?', 'Vous-même, utilisez-vous ce genre d’outil ?'],
        dialogue: [
          { who: 'examiner', fr: 'Si les gens acceptent librement de partager leurs données, où est le problème ?', ta: 'மக்கள் சுதந்திரமாகத் தங்கள் தரவுகளைப் பகிர ஒப்புக்கொண்டால், பிரச்சினை எங்கே?' },
          { who: 'learner', ta: 'சுதந்திரம் என்ற கருத்தை ஒப்புக்கொண்டு, ஆனால் அந்தச் சுதந்திரம் உண்மையானதா என்று கேள்வி எழுப்புங்கள்.', example: { fr: 'Je comprends l’argument de la liberté. Mais est-on vraiment libre quand refuser coûte plus cher ? Pour une famille modeste, ce n’est plus un choix, c’est une contrainte.', ta: 'சுதந்திரம் என்ற வாதம் புரிகிறது. ஆனால் மறுப்பது அதிகச் செலவாகும்போது உண்மையில் சுதந்திரமாக இருக்கிறோமா? வசதி குறைந்த குடும்பத்துக்கு அது தேர்வல்ல, கட்டாயம்.' } },
          { who: 'examiner', fr: 'Est-ce que ces montres ne rendent pas les gens anxieux ?', ta: 'இந்தக் கடிகாரங்கள் மக்களைப் பதற்றமடையச் செய்வதில்லையா?' },
          { who: 'learner', ta: 'இந்தக் கருத்தை ஒப்புக்கொண்டு, உங்கள் நிலைப்பாட்டை நுணுக்கப்படுத்துங்கள்.', example: { fr: 'C’est un très bon point. Certaines personnes vérifient leur rythme cardiaque vingt fois par jour. C’est pourquoi ces outils devraient être utilisés avec l’accompagnement d’un médecin.', ta: 'அது மிக நல்ல கருத்து. சிலர் நாளுக்கு இருபது முறை இதயத் துடிப்பைச் சரிபார்க்கிறார்கள். அதனால்தான் இந்தக் கருவிகள் மருத்துவரின் வழிகாட்டுதலுடன் பயன்படுத்தப்பட வேண்டும்.' } }
        ],
        model: [
          { fr: 'Je reconnais que chacun doit rester libre, mais cette liberté doit être réelle.', ta: 'ஒவ்வொருவரும் சுதந்திரமாக இருக்க வேண்டும் என்று ஒப்புக்கொள்கிறேன், ஆனால் அந்தச் சுதந்திரம் உண்மையானதாக இருக்க வேண்டும்.' },
          { fr: 'Vous avez raison de souligner le risque d’anxiété, je n’y avais pas pensé.', ta: 'பதற்ற அபாயத்தைச் சுட்டிக்காட்டியது சரி, நான் அதை யோசிக்கவில்லை.' },
          { fr: 'Personnellement, j’utilise une application pour compter mes pas, mais je ne partage mes données avec personne.', ta: 'தனிப்பட்ட முறையில், என் அடிகளைக் கணக்கிட ஒரு செயலியைப் பயன்படுத்துகிறேன், ஆனால் என் தரவுகளை யாருடனும் பகிர்வதில்லை.' }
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
};

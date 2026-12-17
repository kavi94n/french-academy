// Examen blanc B2 n° 5 « type DELF ». BROUILLON : à faire relire par un enseignant de FLE tamoulophone.
// Sujet ORIGINAL rédigé pour l'application, pas un sujet officiel. Format : voir ../../exam-catalog.js.
export default {
  id: 5,
  title: { fr: 'Environnement et modes de vie', ta: 'சுற்றுச்சூழலும் வாழ்க்கை முறைகளும்' },
  intro: 'இந்த ஐந்தாவது மாதிரித் தேர்வு காலநிலை மாற்றம், உணவு, போக்குவரத்து, நகர வாழ்க்கை ஆகிய தலைப்புகளைச் சுற்றி அமைந்துள்ளது. இது தொடரின் கடைசித் தேர்வு: முழு நேர வரம்புடன், உண்மையான தேர்வு நாளைப் போலவே செய்து பாருங்கள்.',
  co: {
    exercises: [
      {
        title: { fr: 'Interview : manger moins de viande', ta: 'நேர்காணல்: குறைவாக இறைச்சி உண்ணுதல்' },
        plays: 1, // une seule écoute (interview, bulletin d'informations) : format DELF B2
        situation: 'ஒரு வானொலி நிகழ்ச்சியில், ஓர் ஊட்டச்சத்து நிபுணர் இறைச்சி நுகர்வைக் குறைப்பது பற்றிப் பேசுகிறார். அவரது நுணுக்கமான நிலைப்பாட்டைக் கவனியுங்கள்.',
        sound: 'radio',
        voices: { 'Le journaliste': 'm', 'La nutritionniste': 'f' },
        lines: [
          { who: 'Le journaliste', fr: 'On entend de plus en plus qu’il faudrait réduire notre consommation de viande, pour la planète comme pour la santé. Est-ce que vous partagez cet avis ?', ta: 'பூமிக்காகவும் உடல்நலத்துக்காகவும் இறைச்சி நுகர்வைக் குறைக்க வேண்டும் என்று அதிகமாகக் கேட்கிறோம். இந்தக் கருத்தை நீங்கள் பகிர்கிறீர்களா?' },
          { who: 'La nutritionniste', fr: 'Oui, mais il faut être précis. En moyenne, un Français mange environ deux fois plus de viande que ce que recommandent les autorités de santé. Réduire, ce n’est pas supprimer : il s’agit surtout de revenir à des quantités raisonnables.', ta: 'ஆம், ஆனால் துல்லியமாக இருக்க வேண்டும். சராசரியாக, ஒரு பிரெஞ்சுக்காரர் சுகாதார அதிகாரிகள் பரிந்துரைப்பதைவிட ஏறக்குறைய இரண்டு மடங்கு இறைச்சி சாப்பிடுகிறார். குறைப்பது என்பது நீக்குவதல்ல: முக்கியமாக நியாயமான அளவுக்குத் திரும்புவதுதான்.' },
          { who: 'Le journaliste', fr: 'Par quoi remplacer la viande, alors ?', ta: 'அப்படியானால் இறைச்சிக்குப் பதிலாக என்ன?' },
          { who: 'La nutritionniste', fr: 'Par les légumineuses : lentilles, pois chiches, haricots. Elles sont riches en protéines, bon marché et se conservent longtemps. Dans de nombreuses cuisines du monde, en Inde ou au Maghreb par exemple, elles sont la base des repas depuis des siècles. Nous les avons simplement oubliées.', ta: 'பருப்பு வகைகளால்: பருப்பு, கொண்டைக்கடலை, அவரை. அவை புரதச்சத்து நிறைந்தவை, மலிவானவை, நீண்ட நாள் கெடாதவை. இந்தியா அல்லது வட ஆப்பிரிக்கா போன்ற உலகின் பல சமையல்களில், அவை பல நூற்றாண்டுகளாக உணவின் அடிப்படை. நாம் அவற்றை வெறுமனே மறந்துவிட்டோம்.' },
          { who: 'Le journaliste', fr: 'Et les éleveurs, dans tout ça ?', ta: 'இதில் கால்நடை வளர்ப்போர் நிலை என்ன?' },
          { who: 'La nutritionniste', fr: 'C’est une vraie question. Je préfère qu’on mange moins de viande, mais de meilleure qualité, produite localement. C’est la seule façon de soutenir les éleveurs qui travaillent bien, sans encourager l’élevage industriel.', ta: 'அது உண்மையான கேள்வி. குறைவான இறைச்சி, ஆனால் உள்ளூரில் உற்பத்தி செய்யப்பட்ட சிறந்த தரம் கொண்டதையே விரும்புகிறேன். தொழிற்சாலை வளர்ப்பை ஊக்குவிக்காமல், நன்றாக வேலை செய்யும் கால்நடை வளர்ப்போரை ஆதரிக்க இதுவே ஒரே வழி.' }
        ],
        questions: [
          { fr: 'Combien de viande un Français mange-t-il en moyenne par rapport aux recommandations ?', ta: 'பரிந்துரைகளுடன் ஒப்பிடுகையில் ஒரு பிரெஞ்சுக்காரர் சராசரியாக எவ்வளவு இறைச்சி சாப்பிடுகிறார்?', options: ['Autant que recommandé', 'Environ deux fois plus', 'Deux fois moins'], answer: 1, explanation: '"environ deux fois plus de viande que ce que recommandent les autorités" = ஏறக்குறைய இரண்டு மடங்கு.' },
          { fr: 'Que signifie « réduire » pour la nutritionniste ?', ta: 'நிபுணருக்கு "குறைத்தல்" என்றால் என்ன?', options: ['Devenir végétarien', 'Revenir à des quantités raisonnables', 'Ne manger de la viande que le dimanche'], answer: 1, explanation: '"Réduire, ce n’est pas supprimer" = நியாயமான அளவுக்குத் திரும்புதல்.' },
          { fr: 'Quels avantages des légumineuses cite-t-elle ?', ta: 'பருப்பு வகைகளின் எந்த நன்மைகளை அவர் குறிப்பிடுகிறார்?', options: ['Riches en protéines, bon marché et faciles à conserver', 'Rapides à cuire et sucrées', 'Importées et exotiques'], answer: 0, explanation: 'புரதம் நிறைந்தவை, மலிவானவை, நீண்ட நாள் கெடாதவை.' },
          { fr: 'Selon elle, pourquoi avons-nous délaissé les légumineuses ?', ta: 'அவரது கருத்தில், நாம் ஏன் பருப்பு வகைகளைக் கைவிட்டோம்?', options: ['Parce qu’elles sont mauvaises pour la santé', 'Nous les avons simplement oubliées', 'Parce qu’elles sont trop chères'], answer: 1, explanation: '"Nous les avons simplement oubliées" = வெறுமனே மறந்துவிட்டோம்.' },
          { fr: 'Quelle solution propose-t-elle pour les éleveurs ?', ta: 'கால்நடை வளர்ப்போருக்கு அவர் என்ன தீர்வை முன்மொழிகிறார்?', options: ['Développer l’élevage industriel', 'Manger moins de viande mais de meilleure qualité et locale', 'Les aider à changer de métier'], answer: 1, explanation: 'குறைவான, ஆனால் உள்ளூர், சிறந்த தர இறைச்சி.' }
        ]
      },
      {
        title: { fr: 'Reportage : vivre sans voiture à la campagne', ta: 'அறிக்கை: கிராமத்தில் கார் இல்லாமல் வாழ்தல்' },
        situation: 'ஒரு வானொலி அறிக்கை, கிராமப்புறங்களில் போக்குவரத்துச் சிரமங்கள் பற்றியது. வெவ்வேறு கருத்துகளைக் கவனியுங்கள்.',
        sound: 'radio',
        voices: { 'La reporter': 'f2', Damien: 'm', 'La maire': 'f' },
        lines: [
          { who: 'La reporter', fr: 'En ville, on peut renoncer à la voiture. À la campagne, c’est une autre histoire : dans ce village de six cents habitants, le premier supermarché est à dix-huit kilomètres et le bus ne passe que deux fois par jour.', ta: 'நகரத்தில் காரைக் கைவிடலாம். கிராமத்தில் அது வேறு கதை: அறுநூறு பேர் வாழும் இந்தக் கிராமத்தில், முதல் பல்பொருள் அங்காடி பதினெட்டு கிலோமீட்டர் தொலைவில் உள்ளது, பேருந்து நாளுக்கு இரண்டு முறை மட்டுமே வருகிறது.' },
          { who: 'Damien', fr: 'Je travaille de nuit à l’usine. Sans voiture, je ne pourrais tout simplement pas garder mon emploi. Quand on nous explique à la télé qu’il faut prendre les transports en commun, j’ai l’impression qu’on ne nous voit pas.', ta: 'நான் தொழிற்சாலையில் இரவு வேலை செய்கிறேன். கார் இல்லாமல், என் வேலையை வெறுமனே தக்கவைக்க முடியாது. பொதுப் போக்குவரத்தைப் பயன்படுத்த வேண்டும் என்று தொலைக்காட்சியில் விளக்கும்போது, எங்களைப் பார்க்கவில்லை என்று உணர்கிறேன்.' },
          { who: 'La maire', fr: 'Nous avons lancé un service de covoiturage solidaire : des habitants bénévoles conduisent les personnes âgées chez le médecin ou au marché. Cela ne règle pas tout, mais cela crée du lien.', ta: 'நாங்கள் ஒரு கூட்டுப் பயண ஒற்றுமைச் சேவையைத் தொடங்கினோம்: தன்னார்வக் குடியிருப்பாளர்கள் முதியவர்களை மருத்துவரிடமோ சந்தைக்கோ அழைத்துச் செல்கிறார்கள். இது எல்லாவற்றையும் தீர்க்காது, ஆனால் உறவுகளை உருவாக்குகிறது.' },
          { who: 'La reporter', fr: 'Reste que, pour beaucoup d’habitants, la hausse du prix du carburant pèse lourdement sur un budget déjà serré.', ta: 'ஆனால், பல குடியிருப்பாளர்களுக்கு, எரிபொருள் விலை உயர்வு ஏற்கெனவே இறுக்கமான வரவுசெலவுத் திட்டத்தில் கடுமையாக அழுத்துகிறது.' }
        ],
        questions: [
          { fr: 'Pourquoi est-il difficile de vivre sans voiture dans ce village ?', ta: 'இந்தக் கிராமத்தில் கார் இல்லாமல் வாழ்வது ஏன் கடினம்?', options: ['Les routes sont dangereuses', 'Les commerces sont loin et le bus passe rarement', 'Le train est trop cher'], answer: 1, explanation: 'அங்காடி பதினெட்டு கிலோமீட்டர் தொலைவு, பேருந்து நாளுக்கு இரண்டு முறை.' },
          { fr: 'Que ressent Damien face aux discours sur les transports en commun ?', ta: 'பொதுப் போக்குவரத்து பற்றிய பேச்சுகளுக்கு டேமியன் என்ன உணர்கிறார்?', options: ['Il se sent oublié', 'Il est d’accord', 'Il est indifférent'], answer: 0, explanation: '"j’ai l’impression qu’on ne nous voit pas" = தங்களைப் பார்க்கவில்லை என்று உணர்கிறார்.' },
          { fr: 'Quelle initiative la maire a-t-elle lancée ?', ta: 'மேயர் என்ன முயற்சியைத் தொடங்கினார்?', options: ['Une nouvelle ligne de bus', 'Un covoiturage solidaire avec des bénévoles', 'Des vélos électriques gratuits'], answer: 1, explanation: 'தன்னார்வலர்கள் முதியவர்களை அழைத்துச் செல்லும் கூட்டுப் பயணச் சேவை.' },
          { fr: 'Quel problème reste entier selon la reporter ?', ta: 'அறிக்கையாளரின்படி எந்தப் பிரச்சினை தீர்க்கப்படாமல் உள்ளது?', options: ['Le manque de médecins', 'Le coût du carburant pour des budgets serrés', 'La fermeture de l’usine'], answer: 1, explanation: 'எரிபொருள் விலை உயர்வு இறுக்கமான வரவுசெலவில் அழுத்துகிறது.' }
        ]
      },
      {
        title: { fr: 'Chronique : l’éco-anxiété', ta: 'பத்தி: சுற்றுச்சூழல் பதற்றம்' },
        situation: 'ஒரு வானொலிப் பத்தியில், ஒரு பத்தியாளர் காலநிலை மாற்றம் பற்றிய இளைஞர்களின் கவலை பற்றிப் பேசுகிறார்.',
        sound: 'radio',
        voices: { 'Le chroniqueur': 'm2' },
        lines: [
          { who: 'Le chroniqueur', fr: 'Insomnies, sentiment d’impuissance, refus d’avoir des enfants : de plus en plus de jeunes disent souffrir d’éco-anxiété, une inquiétude profonde face au dérèglement climatique.', ta: 'தூக்கமின்மை, இயலாமை உணர்வு, குழந்தைகள் பெற மறுப்பு (négation): காலநிலைச் சீர்குலைவு குறித்த ஆழ்ந்த கவலையான சுற்றுச்சூழல் பதற்றத்தால் பாதிக்கப்படுவதாக அதிகமான இளைஞர்கள் கூறுகிறார்கள்.' },
          { who: 'Le chroniqueur', fr: 'Les psychologues insistent sur un point : il ne s’agit pas d’une maladie. Cette inquiétude est une réaction rationnelle à une menace réelle. Le danger, c’est qu’elle se transforme en paralysie.', ta: 'உளவியலாளர்கள் ஒரு கருத்தை வலியுறுத்துகிறார்கள்: இது ஒரு நோய் அல்ல. இந்தக் கவலை உண்மையான அச்சுறுத்தலுக்கு ஒரு பகுத்தறிவான எதிர்வினை. அபாயம் என்னவென்றால், அது செயலற்ற நிலையாக மாறுவதுதான்.' },
          { who: 'Le chroniqueur', fr: 'Leur remède ? Agir, mais collectivement. Rejoindre une association, participer à un projet local : se sentir utile avec d’autres reste le meilleur antidote au désespoir solitaire.', ta: 'அவர்களின் மருந்து? செயல்படுவது, ஆனால் கூட்டாக. ஒரு சங்கத்தில் சேருவது, ஓர் உள்ளூர்த் திட்டத்தில் பங்கேற்பது: மற்றவர்களுடன் பயனுள்ளவராக உணர்வதே தனிமையான நம்பிக்கையின்மைக்குச் சிறந்த மாற்று மருந்து.' }
        ],
        questions: [
          { fr: 'Comment les psychologues considèrent-ils l’éco-anxiété ?', ta: 'உளவியலாளர்கள் சுற்றுச்சூழல் பதற்றத்தை எப்படிக் கருதுகிறார்கள்?', options: ['Comme une maladie grave', 'Comme une réaction rationnelle à une menace réelle', 'Comme une mode passagère'], answer: 1, explanation: 'நோய் அல்ல; உண்மையான அச்சுறுத்தலுக்குப் பகுத்தறிவான எதிர்வினை.' },
          { fr: 'Quel est le danger de cette inquiétude ?', ta: 'இந்தக் கவலையின் அபாயம் என்ன?', options: ['Qu’elle se transforme en paralysie', 'Qu’elle pousse à trop consommer', 'Qu’elle provoque des conflits familiaux'], answer: 0, explanation: '"qu’elle se transforme en paralysie" = செயலற்ற நிலையாக மாறுதல்.' },
          { fr: 'Quel remède proposent les psychologues ?', ta: 'உளவியலாளர்கள் என்ன தீர்வை முன்மொழிகிறார்கள்?', options: ['Ne plus regarder les informations', 'Agir collectivement', 'Prendre des médicaments'], answer: 1, explanation: 'ஒரு சங்கத்தில் சேர்ந்து அல்லது உள்ளூர்த் திட்டத்தில் கூட்டாகச் செயல்படுதல்.' }
        ]
      },
      {
        title: { fr: 'Flash info : des îlots de fraîcheur dans les cours d’école', ta: 'செய்திச் சுருக்கம்: பள்ளி முற்றங்களில் குளிர்ச்சித் தீவுகள்' },
        plays: 1, // une seule écoute (interview, bulletin d'informations) : format DELF B2
        situation: 'வானொலியில் ஒரு குறுகிய செய்திச் சுருக்கம். திட்டத்தையும் அதன் விமர்சனங்களையும் கவனியுங்கள்.',
        sound: 'radio',
        voices: { 'La présentatrice': 'f' },
        lines: [
          { who: 'La présentatrice', fr: 'La ville a annoncé ce matin qu’elle allait transformer quarante cours d’école d’ici trois ans : le bitume sera remplacé par de la terre, des arbres et des points d’eau, afin de réduire la température pendant les vagues de chaleur.', ta: 'மூன்று ஆண்டுகளுக்குள் நாற்பது பள்ளி முற்றங்களை மாற்றப் போவதாக நகரம் இன்று காலை அறிவித்தது: வெப்ப அலைகளின்போது வெப்பநிலையைக் குறைக்க, தார் சாலைக்குப் பதிலாக மண், மரங்கள், நீர்நிலைகள் அமைக்கப்படும்.' },
          { who: 'La présentatrice', fr: 'Ces cours seront ouvertes au public le week-end. Le coût total est estimé à douze millions d’euros, financés en partie par l’Union européenne.', ta: 'இந்த முற்றங்கள் வார இறுதியில் பொதுமக்களுக்குத் திறக்கப்படும். மொத்தச் செலவு பன்னிரண்டு மில்லியன் யூரோ என்று மதிப்பிடப்படுகிறது, ஒரு பகுதி ஐரோப்பிய ஒன்றியத்தால் நிதியளிக்கப்படுகிறது.' },
          { who: 'La présentatrice', fr: 'L’opposition municipale estime que cette somme aurait été mieux utilisée pour rénover les bâtiments scolaires, dont certains sont très mal isolés.', ta: 'சில பள்ளிக் கட்டடங்கள் மிக மோசமாகக் காப்பிடப்பட்டுள்ளதால், இந்தத் தொகையை அவற்றைப் புதுப்பிக்கப் பயன்படுத்தியிருக்கலாம் என்று நகர மன்ற எதிர்க்கட்சி கருதுகிறது.' }
        ],
        questions: [
          { fr: 'Quel est l’objectif du projet ?', ta: 'திட்டத்தின் நோக்கம் என்ன?', options: ['Agrandir les écoles', 'Réduire la température pendant les vagues de chaleur', 'Créer des parkings'], answer: 1, explanation: 'வெப்ப அலைகளின்போது வெப்பநிலையைக் குறைத்தல்.' },
          { fr: 'Qui pourra profiter de ces cours le week-end ?', ta: 'வார இறுதியில் இந்த முற்றங்களை யார் பயன்படுத்தலாம்?', options: ['Seulement les élèves', 'Le public', 'Les enseignants'], answer: 1, explanation: '"ouvertes au public le week-end" = பொதுமக்களுக்குத் திறக்கப்படும்.' },
          { fr: 'Que reproche l’opposition municipale ?', ta: 'நகர மன்ற எதிர்க்கட்சி என்ன குற்றம் சாட்டுகிறது?', options: ['Le projet est trop lent', 'L’argent aurait été mieux utilisé pour isoler les bâtiments', 'L’Union européenne ne paiera pas'], answer: 1, explanation: 'மோசமாகக் காப்பிடப்பட்ட கட்டடங்களைப் புதுப்பிக்கப் பயன்படுத்தியிருக்கலாம்.' }
        ]
      }
    ]
  },
  ce: {
    exercises: [
      {
        title: { fr: 'La fin de l’avion pour les courts trajets ?', ta: 'குறுகிய பயணங்களுக்கு விமானத்தின் முடிவா?' },
        situation: 'ஒரு வார இதழில் இந்தக் கட்டுரையைப் படியுங்கள்.',
        document: {
          kind: 'Article',
          title: 'Vols courts : une interdiction plus symbolique qu’efficace ?',
          paragraphs: [
            'Depuis 2023, la France interdit les vols intérieurs lorsqu’un trajet en train de moins de deux heures et demie existe. Présentée comme une mesure phare de la lutte contre le changement climatique, cette interdiction ne concerne en réalité que trois liaisons.',
            'Ses défenseurs y voient un signal important : pour la première fois, un État reconnaît que certains déplacements en avion ne sont plus acceptables lorsqu’une alternative existe. Ils rappellent qu’un trajet Paris-Bordeaux en avion émet environ cinquante fois plus de gaz à effet de serre que le même trajet en train.',
            'Ses critiques soulignent que les vols courts ne représentent qu’une infime partie des émissions du secteur aérien, dominées par les vols long-courriers. Ils dénoncent aussi le prix des billets de train, souvent plus élevés que ceux des compagnies à bas coût, ce qui rend le choix écologique difficile pour les familles.',
            'Entre ces deux positions, de nombreux experts plaident pour une approche globale : taxer davantage le kérosène, investir massivement dans le rail et développer les trains de nuit vers les capitales européennes.'
          ]
        },
        questions: [
          { fr: 'Que prévoit la loi française depuis 2023 ?', ta: '2023 முதல் பிரெஞ்சுச் சட்டம் என்ன சொல்கிறது?', options: ['L’interdiction de tous les vols intérieurs', 'L’interdiction des vols quand le train met moins de deux heures et demie', 'Une taxe sur tous les billets d’avion'], answer: 1, explanation: 'இரண்டரை மணி நேரத்துக்குக் குறைவான தொடர்வண்டி இருந்தால் விமானத் தடை.' },
          { fr: 'Pourquoi les défenseurs jugent-ils la mesure importante ?', ta: 'ஆதரவாளர்கள் ஏன் இந்த நடவடிக்கையை முக்கியமாகக் கருதுகிறார்கள்?', options: ['Parce qu’elle réduit fortement les émissions', 'Parce que c’est un signal politique fort', 'Parce qu’elle rapporte de l’argent'], answer: 1, explanation: 'மாற்று இருக்கும்போது சில விமானப் பயணங்கள் ஏற்கத்தக்கவை அல்ல என்று ஓர் அரசு முதன்முறையாக ஒப்புக்கொள்கிறது: ஒரு வலுவான சமிக்ஞை.' },
          { fr: 'Quelle critique concerne le prix des billets ?', ta: 'சீட்டு விலை தொடர்பான விமர்சனம் என்ன?', options: ['Les billets de train sont souvent plus chers que l’avion à bas coût', 'Les billets d’avion sont trop chers', 'Les billets de train sont gratuits pour les enfants'], answer: 0, explanation: 'தொடர்வண்டிச் சீட்டுகள் மலிவு விமானங்களைவிட அடிக்கடி விலை அதிகம்.' },
          { fr: 'Que proposent de nombreux experts ?', ta: 'பல நிபுணர்கள் என்ன முன்மொழிகிறார்கள்?', options: ['Supprimer tous les avions', 'Une approche globale : taxer le kérosène, investir dans le rail, développer les trains de nuit', 'Laisser le marché décider'], answer: 1, explanation: 'எரிபொருள் வரி, தொடர்வண்டியில் முதலீடு, இரவுத் தொடர்வண்டிகள்.' }
        ]
      },
      {
        title: { fr: 'Tribune : le droit à la réparation', ta: 'கருத்துரை: பழுதுபார்க்கும் உரிமை' },
        situation: 'ஒரு நாளிதழில், ஒரு சுயாதீனப் பழுதுபார்ப்பாளர் எழுதிய இந்தக் கருத்துரையைப் படியுங்கள்.',
        document: {
          kind: 'Tribune',
          title: 'Réparer devrait être un droit, pas un luxe',
          paragraphs: [
            'Je répare des appareils électroménagers depuis trente ans. Autrefois, une machine à laver durait facilement quinze ans. Aujourd’hui, je vois arriver des appareils de cinq ans que je ne peux plus réparer : les pièces sont collées au lieu d’être vissées, ou les fabricants refusent tout simplement de les vendre.',
            'Le résultat est absurde : il coûte souvent moins cher de racheter un appareil neuf que de remplacer une pièce. Chaque année, des millions de tonnes de déchets électroniques sont ainsi produits, alors que la plupart de ces objets auraient pu fonctionner encore longtemps.',
            'Des progrès ont été faits. Un indice de réparabilité, affiché en magasin, informe désormais les consommateurs, et un bonus finance une partie de certaines réparations. Mais ces mesures restent timides face à la puissance des fabricants.',
            'Il faut aller plus loin : obliger les marques à fournir les pièces détachées pendant au moins dix ans, à un prix raisonnable, et sanctionner sévèrement l’obsolescence programmée. Réparer, c’est économiser des ressources, mais aussi créer des emplois locaux qui ne peuvent pas être délocalisés.'
          ]
        },
        questions: [
          { fr: 'Quel changement l’auteur a-t-il observé dans sa carrière ?', ta: 'ஆசிரியர் தன் பணிக்காலத்தில் என்ன மாற்றத்தைக் கவனித்தார்?', options: ['Les appareils durent plus longtemps', 'Les appareils récents sont souvent irréparables', 'Les clients ne viennent plus'], answer: 1, explanation: 'ஐந்து வயதுச் சாதனங்களைப் பழுதுபார்க்க முடிவதில்லை: பாகங்கள் ஒட்டப்பட்டுள்ளன அல்லது விற்கப்படுவதில்லை.' },
          { fr: 'Pourquoi la situation est-elle « absurde » ?', ta: 'நிலைமை ஏன் "அபத்தமானது"?', options: ['Parce que réparer coûte souvent plus cher qu’acheter neuf', 'Parce que les réparateurs sont trop nombreux', 'Parce que les appareils sont trop lourds'], answer: 0, explanation: 'ஒரு பாகத்தை மாற்றுவதைவிடப் புதிய சாதனம் வாங்குவது அடிக்கடி மலிவு.' },
          { fr: 'Comment l’auteur juge-t-il les mesures déjà prises ?', ta: 'ஏற்கெனவே எடுக்கப்பட்ட நடவடிக்கைகளை ஆசிரியர் எப்படி மதிப்பிடுகிறார்?', options: ['Suffisantes', 'Timides', 'Inutiles et dangereuses'], answer: 1, explanation: '"ces mesures restent timides" = தயக்கமானவை, போதுமானவை அல்ல.' },
          { fr: 'Quel avantage supplémentaire de la réparation l’auteur souligne-t-il ?', ta: 'பழுதுபார்ப்பின் கூடுதல் நன்மையாக ஆசிரியர் எதைச் சுட்டிக்காட்டுகிறார்?', options: ['Elle crée des emplois locaux non délocalisables', 'Elle augmente les profits des fabricants', 'Elle améliore le design des produits'], answer: 0, explanation: 'வெளிநாட்டுக்கு மாற்ற முடியாத உள்ளூர் வேலைவாய்ப்புகளை உருவாக்குகிறது.' }
        ]
      },
      {
        title: { fr: 'Les jardins sur les toits', ta: 'கூரைத் தோட்டங்கள்' },
        situation: 'ஒரு நகர இதழில் இந்தக் கட்டுரையைப் படியுங்கள்.',
        document: {
          kind: 'Article de vulgarisation',
          title: 'Cultiver la ville par le haut',
          paragraphs: [
            'Tomates sur les toits des supermarchés, ruches au sommet des immeubles de bureaux, potagers sur les parkings : l’agriculture urbaine se développe dans la plupart des grandes villes européennes.',
            'Ses bénéfices sont réels mais souvent mal compris. Les toits végétalisés rafraîchissent les bâtiments en été, retiennent l’eau de pluie et favorisent la biodiversité. Ils permettent aussi de recréer du lien social, quand les habitants cultivent ensemble.',
            'En revanche, il serait illusoire d’imaginer que les villes puissent nourrir leurs habitants grâce à ces jardins : même dans les projets les plus ambitieux, ils ne couvrent qu’une très faible part des besoins alimentaires. L’agriculture urbaine complète l’agriculture rurale ; elle ne la remplace pas.'
          ]
        },
        questions: [
          { fr: 'Quel bénéfice des toits végétalisés n’est pas mentionné ?', ta: 'தாவரக் கூரைகளின் எந்த நன்மை குறிப்பிடப்படவில்லை?', options: ['Ils rafraîchissent les bâtiments', 'Ils retiennent l’eau de pluie', 'Ils réduisent le prix des loyers'], answer: 2, explanation: 'குளிர்ச்சி, மழைநீர் தேக்கம், உயிரியல் பன்முகத்தன்மை, சமூக உறவு — வாடகை குறைப்பு குறிப்பிடப்படவில்லை.' },
          { fr: 'Quelle idée l’auteur juge-t-il « illusoire » ?', ta: 'ஆசிரியர் எந்தக் கருத்தை "மாயை" என்று கருதுகிறார்?', options: ['Que les villes puissent se nourrir grâce à ces jardins', 'Que les habitants aiment jardiner', 'Que les abeilles vivent en ville'], answer: 0, explanation: 'இந்தத் தோட்டங்கள் உணவுத் தேவையின் மிகச் சிறிய பங்கையே பூர்த்தி செய்கின்றன.' },
          { fr: 'Quelle est la conclusion de l’article ?', ta: 'கட்டுரையின் முடிவு என்ன?', options: ['L’agriculture urbaine va remplacer l’agriculture rurale', 'L’agriculture urbaine complète l’agriculture rurale', 'L’agriculture urbaine est inutile'], answer: 1, explanation: 'நகர வேளாண்மை கிராம வேளாண்மையை நிறைவு செய்கிறது; அதை மாற்றுவதில்லை.' }
        ]
      }
    ]
  },
  pe: {
    tasks: [
      {
        title: { fr: 'Lettre à la direction de l’entreprise', ta: 'நிறுவன நிர்வாகத்துக்கு ஒரு கடிதம்' },
        task: {
          ta: 'நீங்கள் வேலை செய்யும் நிறுவனம், செலவுகளைக் குறைக்க, ஊழியர்களுக்கான இலவசப் பேருந்துச் சேவையை நிறுத்தி, அதற்குப் பதிலாக வாகன நிறுத்துமிடத்தை விரிவாக்க முடிவு செய்துள்ளது. ஊழியர் பிரதிநிதியாக, நிர்வாகத்துக்கு ஒரு முறையான வாதக் கடிதம் எழுதுங்கள்: முடிவை விவரியுங்கள், அதன் விளைவுகளை ஆராயுங்கள், உங்கள் நிலைப்பாட்டை நியாயப்படுத்தி, உறுதியான மாற்று முன்மொழிவுகளைக் கொடுங்கள். குறைந்தது 250 சொற்கள்.',
          fr: 'Votre entreprise supprime la navette gratuite des salariés et agrandit le parking. En tant que représentant du personnel, écrivez une lettre formelle et argumentée à la direction (250 mots minimum).'
        },
        minWords: 250,
        model: {
          paragraphs: [
            'Madame la Directrice,',
            'En ma qualité de représentant du personnel, je souhaite vous faire part des inquiétudes suscitées par la décision, annoncée la semaine dernière, de supprimer la navette gratuite qui relie la gare à notre site, et d’utiliser les économies réalisées pour agrandir le parking.',
            'Je comprends parfaitement les contraintes budgétaires auxquelles l’entreprise est confrontée, et je reconnais que la navette, peu utilisée en milieu de journée, représente un coût important. Toutefois, cette décision me paraît contestable à plusieurs égards.',
            'Tout d’abord, elle pénalise directement les salariés qui n’ont pas de voiture, souvent les plus jeunes ou les moins bien rémunérés. Plusieurs collègues des équipes du matin, qui commencent à cinq heures, m’ont déjà fait savoir qu’ils ne voyaient aucune autre solution pour venir travailler. Ensuite, agrandir le parking revient à encourager l’usage de la voiture individuelle, alors même que l’entreprise s’est engagée publiquement à réduire son empreinte carbone. Enfin, la création de nouvelles places entraînera elle aussi des coûts, qui risquent de réduire fortement l’économie espérée.',
            'C’est pourquoi je vous propose d’étudier d’autres solutions : maintenir la navette uniquement aux heures de début et de fin de poste, organiser un service de covoiturage entre collègues, ou encore participer au financement de l’abonnement de transport public au-delà du minimum légal.',
            'Je me tiens à votre disposition pour en discuter lors du prochain comité et vous prie d’agréer, Madame la Directrice, l’expression de ma considération distinguée.',
            'Arun Kanagaraj, représentant du personnel'
          ],
          ta: 'மாதிரியில்: முறையான விளிப்பு, தன் பொறுப்பைக் குறிப்பிடுதல் (En ma qualité de…), எதிர்த்தரப்பைப் புரிந்துகொள்ளுதல் (Je comprends… Toutefois…), மூன்று வரிசை வாதங்கள் (Tout d’abord, Ensuite, Enfin), மாற்று முன்மொழிவுகள், முறையான முடிவு. revenir à, alors même que, au-delà de போன்ற B2 வெளிப்பாடுகளைக் கவனியுங்கள்.'
        }
      }
    ],
    grid: [
      { ta: 'பணியை மதித்தேன்: முறையான கடித வடிவம், சூழல் விவரிப்பு, குறைந்தது 250 சொற்கள்.', points: 3 },
      { ta: 'முடிவின் விளைவுகளை ஆராய்ந்து, என் நிலைப்பாட்டைத் தெளிவாக வாதிட்டேன்.', points: 5 },
      { ta: 'உறுதியான எடுத்துக்காட்டுகளையும் நடைமுறை மாற்று முன்மொழிவுகளையும் கொடுத்தேன்.', points: 3 },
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
        cues: ['« Pour lutter contre le changement climatique, certains proposent de limiter le nombre de vols en avion que chaque personne peut prendre dans sa vie. D’autres jugent cette idée liberticide et estiment que l’innovation technologique suffira à rendre l’aviation propre. »'],
        model: [
          { fr: 'Ce document pose une question délicate : faut-il limiter la liberté de voyager pour protéger le climat, ou compter sur le progrès technique ?', ta: 'இந்த ஆவணம் ஒரு நுணுக்கமான கேள்வியை எழுப்புகிறது: காலநிலையைக் காக்கப் பயணச் சுதந்திரத்தைக் கட்டுப்படுத்த வேண்டுமா, அல்லது தொழில்நுட்ப முன்னேற்றத்தை நம்ப வேண்டுமா?' },
          { fr: 'Dans un premier temps, j’examinerai la proposition de quota ; dans un second temps, l’espoir placé dans la technologie ; enfin, je présenterai ma position.', ta: 'முதலில், ஒதுக்கீட்டு முன்மொழிவை ஆராய்வேன்; இரண்டாவதாக, தொழில்நுட்பத்தின் மீதான நம்பிக்கையை; இறுதியாக, என் நிலைப்பாட்டை முன்வைப்பேன்.' },
          { fr: 'Un quota aurait le mérite de l’égalité : aujourd’hui, une petite partie de la population, très aisée, réalise la majorité des vols.', ta: 'ஒதுக்கீட்டுக்குச் சமத்துவம் என்ற சிறப்பு உண்டு: இன்று, மக்கள்தொகையின் ஒரு சிறிய, மிகவும் வசதியான பகுதியே பெரும்பாலான விமானப் பயணங்களை மேற்கொள்கிறது.' },
          { fr: 'Mais pour les familles immigrées comme la mienne, l’avion est souvent le seul moyen de revoir nos proches à l’autre bout du monde.', ta: 'ஆனால் என்னுடையது போன்ற புலம்பெயர்ந்த குடும்பங்களுக்கு, உலகின் மறுமுனையில் உள்ள உறவினர்களை மீண்டும் பார்க்க விமானமே பெரும்பாலும் ஒரே வழி.' },
          { fr: 'Quant à l’avion propre, les experts estiment qu’il ne sera pas disponible à grande échelle avant plusieurs décennies : nous ne pouvons pas attendre.', ta: 'தூய்மையான விமானத்தைப் பொறுத்தவரை, அது பல பத்தாண்டுகளுக்கு முன் பெரிய அளவில் கிடைக்காது என்று நிபுணர்கள் மதிப்பிடுகிறார்கள்: நாம் காத்திருக்க முடியாது.' },
          { fr: 'Je serais donc favorable à une taxe progressive : le premier vol de l’année serait peu taxé, les suivants de plus en plus.', ta: 'எனவே படிப்படியான வரியை ஆதரிப்பேன்: ஆண்டின் முதல் விமானப் பயணத்துக்குக் குறைந்த வரி, அடுத்தடுத்தவற்றுக்கு மேலும் மேலும் அதிகம்.' }
        ]
      },
      {
        title: { fr: 'Débat avec l’examinateur', ta: 'தேர்வாளருடன் விவாதம்' },
        task: {
          ta: 'உங்கள் உரைக்குப் பிறகு, தேர்வாளர் உங்கள் கருத்தை எதிர்த்துக் கேள்விகள் கேட்பார். அமைதியாகக் கேட்டு, சரியான கருத்துகளை ஒப்புக்கொண்டு, உங்கள் நிலைப்பாட்டை வாதங்களுடன் பாதுகாத்து, தேவைப்பட்டால் அதை நுணுக்கப்படுத்துங்கள். கீழே உள்ள கேள்விகளுக்குப் பதில் சொல்லிப் பழகுங்கள்.',
          fr: 'Répondez aux objections de l’examinateur : nuancez, concédez si nécessaire et défendez votre position.'
        },
        cues: ['Une taxe progressive, ce n’est pas un peu compliqué à mettre en place ?', 'Les riches paieront la taxe et continueront à voyager, non ?', 'Pourquoi ne pas simplement développer le train ?'],
        dialogue: [
          { who: 'examiner', fr: 'Les plus riches paieront la taxe et continueront à voyager autant, non ?', ta: 'பணக்காரர்கள் வரியைச் செலுத்திவிட்டுத் தொடர்ந்து அதே அளவு பயணம் செய்வார்கள், இல்லையா?' },
          { who: 'learner', ta: 'இந்த வரம்பை ஒப்புக்கொண்டு, வரி வருவாயின் பயன்பாட்டைக் கொண்டு பதில் சொல்லுங்கள்.', example: { fr: 'C’est en partie vrai. Mais au moins, ils financeraient la transition : les recettes pourraient servir à développer les trains de nuit ou la recherche sur les carburants propres.', ta: 'ஓரளவு உண்மைதான். ஆனால் குறைந்தபட்சம், அவர்கள் மாற்றத்துக்கு நிதியளிப்பார்கள்: வருவாய் இரவுத் தொடர்வண்டிகளையோ தூய்மையான எரிபொருள் ஆய்வையோ வளர்க்கப் பயன்படலாம்.' } },
          { who: 'examiner', fr: 'Pourquoi ne pas simplement développer le train ?', ta: 'வெறுமனே தொடர்வண்டியை வளர்த்தால் என்ன?' },
          { who: 'learner', ta: 'தொடர்வண்டியை ஆதரித்து, ஆனால் அதன் வரம்பைச் சுட்டிக்காட்டி நுணுக்கப்படுத்துங்கள்.', example: { fr: 'Je suis tout à fait d’accord pour l’Europe. Mais aucun train ne m’emmènera à Colombo : pour les longues distances, il faut d’autres réponses.', ta: 'ஐரோப்பாவுக்கு முழுமையாக உடன்படுகிறேன். ஆனால் எந்தத் தொடர்வண்டியும் என்னைக் கொழும்புக்கு அழைத்துச் செல்லாது: நீண்ட தூரங்களுக்கு வேறு பதில்கள் தேவை.' } }
        ],
        model: [
          { fr: 'Je reconnais qu’aucune mesure n’est parfaite, mais ne rien faire serait pire.', ta: 'எந்த நடவடிக்கையும் முழுமையானதல்ல என்று ஒப்புக்கொள்கிறேன், ஆனால் எதுவும் செய்யாமல் இருப்பது மோசமானது.' },
          { fr: 'Le train est une excellente solution en Europe, mais pas pour les longues distances.', ta: 'ஐரோப்பாவில் தொடர்வண்டி சிறந்த தீர்வு, ஆனால் நீண்ட தூரங்களுக்கு அல்ல.' },
          { fr: 'Ce qui compte, c’est que l’effort soit partagé de manière juste.', ta: 'முக்கியமானது, முயற்சி நியாயமான முறையில் பகிரப்பட வேண்டும் என்பதே.' }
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

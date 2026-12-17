// B2 – Grammaire, part 2 (topics 17–26 not covered by the original lessons).

export default [
  {
    id: 22,
    cover: '⏮️',
    title: 'கடந்த infinitif',
    french: 'Infinitif passé',
    description: 'avoir / être + participe — "... செய்த பிறகு".',
    explanation: [
      'Infinitif passé = avoir / être (infinitif) + participe passé: avoir mangé, être parti(e).',
      'après + infinitif passé (ஒரே எழுவாய் (sujet)): "Après avoir mangé, il est sorti." (சாப்பிட்ட பிறகு வெளியே போனான்). "Après être arrivée, elle a appelé."',
      'முக்கிய வினைக்கு முன் முடிந்த செயல்: "Je regrette de ne pas être venu." "Il pense avoir réussi." "Merci de m’avoir aidé !"'
    ],
    visuals: [
      {
        type: 'formula',
        title: 'Après + infinitif passé',
        parts: [
          { text: 'Après', ta: 'பிறகு' },
          { text: 'avoir / être', ta: 'infinitif' },
          { text: '+', op: true },
          { text: 'participe', ta: 'fini, parti...' }
        ],
        example: { fr: 'Après avoir fini, je me suis reposé.', ta: 'முடித்த பிறகு ஓய்வெடுத்தேன்.' }
      }
    ],
    vocabulary: [
      { fr: 'Merci de m’avoir aidé.', ta: 'எனக்கு உதவியதற்கு நன்றி.' },
      { fr: 'Après avoir lu le texte, répondez aux questions.', ta: 'உரையைப் படித்த பிறகு கேள்விகளுக்குப் பதிலளியுங்கள்.' },
      { fr: 'Je regrette de t’avoir blessé.', ta: 'உன்னைக் காயப்படுத்தியதற்கு வருந்துகிறேன்.' },
      { fr: 'Il dit avoir tout compris.', ta: 'எல்லாம் புரிந்துவிட்டதாக அவன் சொல்கிறான்.' },
      { fr: 'Après s’être levée, elle a pris un café.', ta: 'எழுந்த பிறகு அவள் காபி குடித்தாள்.' }
    ],
    quiz: [
      { question: 'Après ___ dîné, nous avons regardé un film.', options: ['être', 'avoir', 'avons'], answer: 1 },
      { question: 'Après être ___ , elle a téléphoné. (rentrer)', options: ['rentré', 'rentrée', 'rentrer'], answer: 1 },
      { question: 'Merci de ___ venu(e) !', options: ['avoir', 'être', 'êtes'], answer: 1 }
    ]
  },
  {
    id: 23,
    cover: '🔤',
    title: 'பெயர்ச்சொல்லாக்கம்',
    french: 'Nominalisation',
    description: 'வினை / பெயரடை (adjectif) → பெயர்ச்சொல் — தலைப்புகள், முறைசார் எழுத்து.',
    explanation: [
      'வினையிலிருந்து: -tion / -ation (organiser → l’organisation), -ment (lancer → le lancement), -age (nettoyer → le nettoyage), -ure (ouvrir → l’ouverture).',
      'பெயரடையிலிருந்து (adjectif): -té (beau → la beauté), -esse (riche → la richesse), -eur (long → la longueur), -ise (franc → la franchise).',
      'பயன்: செய்தித் தலைப்புகள் ("Hausse des prix"), சுருக்கமான முறைசார் எழுத்து: "Les prix augmentent" → "l’augmentation des prix".'
    ],
    visuals: [
      {
        type: 'table',
        title: 'பெயர்ச்சொல் முடிவுகள்',
        headers: ['வினை / பெயரடை (adjectif)', 'பெயர்ச்சொல்'],
        rows: [
          ['augmenter', 'l’augment|ation|'],
          ['développer', 'le développe|ment|'],
          ['nettoyer', 'le nettoy|age|'],
          ['ouvrir', 'l’ouvert|ure|'],
          ['libre', 'la liber|té|'],
          ['faible', 'la faibl|esse|']
        ]
      }
    ],
    vocabulary: [
      { emoji: '📰', fr: 'Hausse des prix de l’essence', ta: 'பெட்ரோல் விலை உயர்வு (தலைப்பு)' },
      { emoji: '🏗️', fr: 'la construction d’un pont', ta: 'ஒரு பாலத்தின் கட்டுமானம்' },
      { emoji: '🚀', fr: 'le lancement du produit', ta: 'தயாரிப்பின் வெளியீடு' },
      { emoji: '🏪', fr: 'l’ouverture du magasin', ta: 'கடையின் திறப்பு' },
      { emoji: '📉', fr: 'la baisse du chômage', ta: 'வேலையின்மைக் குறைவு' }
    ],
    quiz: [
      { question: 'réduire → la ___', options: ['réduisation', 'réduction', 'réduisement'], answer: 1 },
      { question: 'grand → la ___', options: ['grandesse', 'grandeur', 'grandité'], answer: 1 },
      { fr: '« Le gouvernement réforme le système » → nominalisation', question: '"Le gouvernement réforme le système" → பெயர்ச்சொல்லாக்கம்', options: ['la réforme du système', 'le réformement', 'la réformation'], answer: 0 }
    ]
  },
  {
    id: 24,
    cover: '📢',
    title: 'வலியுறுத்தலும் அழுத்தமும்',
    french: 'Mise en relief et emphase',
    description: 'ce qui... c’est, dislocation, ne... que.',
    explanation: [
      'c’est ... qui / que தவிர: "Ce qui me plaît, c’est sa sincérité." "Ce que je veux, c’est la paix." (Ce qui/que ... c’est ...)',
      'Dislocation (பேச்சில்): ஒரு பகுதியைத் தொடக்கத்தில் அல்லது இறுதியில் தனிப்படுத்தி சுட்டுப்பெயரால் (pronom) மீண்டும் குறிப்பிடுதல்: "Paris, je l’adore !" "Je l’adore, ce film."',
      'ne ... que (மட்டும்): "Je ne bois que de l’eau." வலியுறுத்தும் சொற்கள்: même (கூட), surtout (குறிப்பாக), vraiment, absolument, "Moi, je..."'
    ],
    vocabulary: [
      { fr: 'Ce qui compte, c’est la santé.', ta: 'முக்கியமானது உடல்நலம்தான்.' },
      { fr: 'Ce que j’aime chez lui, c’est son humour.', ta: 'அவனிடம் எனக்குப் பிடித்தது அவன் நகைச்சுவை.' },
      { fr: 'Le chocolat, j’en mange tous les jours.', ta: 'சாக்லேட்டா, தினமும் சாப்பிடுவேன்.' },
      { fr: 'Je n’ai que dix euros.', ta: 'என்னிடம் பத்து யூரோ மட்டுமே உள்ளது.' },
      { fr: 'Même lui ne sait pas.', ta: 'அவனுக்குக் கூடத் தெரியாது.' }
    ],
    quiz: [
      { question: '___ m’énerve, c’est le bruit.', options: ['Ce que', 'Ce qui', 'C’est'], answer: 1 },
      { question: '"Je ne mange que des légumes" —', options: ['நான் காய்கறிகள் சாப்பிடுவதில்லை', 'நான் காய்கறிகள் மட்டுமே சாப்பிடுகிறேன்', 'நான் காய்கறிகளும் சாப்பிடுகிறேன்'], answer: 1 },
      { fr: '« Mon frère, il est génial » — c’est :', question: '"Mon frère, il est génial" — இது:', options: ['பிழை', 'பேச்சுவழக்கு dislocation', 'கேள்வி'], answer: 1 }
    ]
  },
  {
    id: 25,
    cover: '🎯',
    title: 'சிக்கலான காரணமும் விளைவும்',
    french: 'Cause et conséquence complexes',
    description: 'faute de, sous prétexte que, d’où, au point que...',
    explanation: [
      'காரணம்: faute de + பெயர் (... இல்லாததால்: faute de temps), sous prétexte que (சாக்குச் சொல்லி), d’autant plus que (மேலும் ... என்பதால்), du fait de, par manque de.',
      'விளைவு: d’où + பெயர் (d’où son retard — அதனால்தான் தாமதம்), par conséquent, de sorte que, au point que / à tel point que (அளவுக்கு).',
      'உணர்வுடன்: "Il a tellement travaillé qu’il est tombé malade." "Faute d’argent, il a renoncé au voyage."'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'காரணம் ← → விளைவு',
        columns: [
          { title: 'காரணம்', tone: 'blue', items: [{ fr: 'faute de' }, { fr: 'sous prétexte que' }, { fr: 'd’autant plus que' }, { fr: 'du fait de' }] },
          { title: 'விளைவு', tone: 'green', items: [{ fr: 'd’où' }, { fr: 'par conséquent' }, { fr: 'à tel point que' }, { fr: 'de sorte que' }] }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Faute de temps, je n’ai pas pu finir.', ta: 'நேரம் இல்லாததால் முடிக்க முடியவில்லை.' },
      { fr: 'Il est parti sous prétexte qu’il était malade.', ta: 'உடம்பு சரியில்லை என்ற சாக்கில் அவன் கிளம்பினான்.' },
      { fr: 'Il y avait une grève, d’où le retard.', ta: 'வேலைநிறுத்தம் இருந்தது, அதனால்தான் தாமதம்.' },
      { fr: 'Elle a ri à tel point qu’elle a pleuré.', ta: 'அழும் அளவுக்கு அவள் சிரித்தாள்.' },
      { fr: 'Par manque de moyens, le projet a été abandonné.', ta: 'வசதிகள் இல்லாததால் திட்டம் கைவிடப்பட்டது.' }
    ],
    quiz: [
      { question: '___ moyens, le projet a été abandonné.', options: ['Grâce à', 'Faute de', 'D’où'], answer: 1 },
      { question: 'Le train est en panne, ___ notre retard.', options: ['d’où', 'faute de', 'puisque'], answer: 0 },
      { question: '"sous prétexte que" —', options: ['உண்மையான காரணம்', 'சாக்குப்போக்கு', 'நோக்கம்'], answer: 1 }
    ]
  },
  {
    id: 26,
    cover: '🧮',
    title: 'சிக்கலான நிபந்தனையும் கருதுகோளும்',
    french: 'Condition et hypothèse complexes',
    description: 'à moins que, pour peu que, quand bien même, sinon...',
    explanation: [
      '+ subjonctif: à moins que (... ஆனால் தவிர), pourvu que, à condition que, pour peu que (சிறிதளவு ... ஆனாலும்): "Je viendrai, à moins qu’il (ne) pleuve."',
      '+ conditionnel: au cas où, quand bien même (... ஆனாலும் கூட): "Quand bien même il s’excuserait, je ne lui pardonnerais pas."',
      'பிற: sinon / autrement (இல்லையெனில்), en admettant que + subj., à supposer que + subj., avec / sans + பெயர் ("Sans ton aide, j’aurais échoué").'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'எதைத் தொடர்ந்து என்ன?',
        columns: [
          { title: '+ subjonctif', tone: 'pink', items: [{ fr: 'à moins que' }, { fr: 'pour peu que' }, { fr: 'à supposer que' }] },
          { title: '+ conditionnel', tone: 'blue', items: [{ fr: 'au cas où' }, { fr: 'quand bien même' }] },
          { title: '+ nom', tone: 'green', items: [{ fr: 'sans / avec' }, { fr: 'en cas de' }] }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Je partirai demain, à moins que tu aies besoin de moi.', ta: 'உனக்கு நான் தேவைப்பட்டால் தவிர, நாளை கிளம்புவேன்.' },
      { fr: 'Pour peu qu’on l’encourage, il réussira.', ta: 'சிறிது ஊக்கம் கொடுத்தாலே அவன் வெற்றி பெறுவான்.' },
      { fr: 'Quand bien même tu aurais raison, je ne changerai pas d’avis.', ta: 'நீ சரியாக இருந்தாலும் கூட என் கருத்தை மாற்ற மாட்டேன்.' },
      { fr: 'Dépêche-toi, sinon on va rater le train.', ta: 'சீக்கிரம், இல்லையெனில் ரயிலைத் தவறவிடுவோம்.' },
      { fr: 'Sans ton aide, je n’y serais pas arrivé.', ta: 'உன் உதவி இல்லாமல் நான் இதைச் செய்திருக்க முடியாது.' }
    ],
    quiz: [
      { question: 'Je sortirai, à moins qu’il ___ trop froid. (faire)', options: ['fait', 'fasse', 'ferait'], answer: 1 },
      { question: '"sinon" —', options: ['இல்லையெனில்', 'ஏனென்றால்', 'அதனால்'], answer: 0 },
      { question: 'Quand bien même il ___ , je refuserais. (insister)', options: ['insiste', 'insisterait', 'insistait'], answer: 1 }
    ]
  },
  {
    id: 27,
    cover: '🎭',
    title: 'உயர்நிலை மற்றும் அன்றாட மொழி நடை',
    french: 'Registre soutenu et registre courant',
    description: 'familier, courant, soutenu — சூழலுக்கு ஏற்ற மொழி.',
    explanation: [
      'மூன்று நடைகள்: familier (நண்பர்களிடம்: "T’as vu ?"), courant (சாதாரணம்: "Tu as vu ?"), soutenu (முறைசார் / இலக்கியம்: "Avez-vous vu ?").',
      'அடையாளங்கள்: familier — "ne" விடுதல், "on" (nous க்குப் பதில்), சுருக்கங்கள் (le resto, la télé). soutenu — inversion, passé simple, அரிய சொற்கள், subjonctif imparfait (இலக்கியத்தில்).',
      'சொல் தேர்வு: bouquin (fam.) / livre (cour.) / ouvrage (sout.); bosser / travailler / œuvrer; bagnole / voiture / automobile.'
    ],
    visuals: [
      {
        type: 'table',
        title: 'ஒரே பொருள் — மூன்று நடைகள்',
        headers: ['Familier', 'Courant', 'Soutenu'],
        rows: [
          ['un bouquin', 'un livre', 'un ouvrage'],
          ['bosser', 'travailler', 'œuvrer'],
          ['une bagnole', 'une voiture', 'une automobile'],
          ['J’sais pas.', 'Je ne sais pas.', 'Je l’ignore.'],
          ['T’es où ?', 'Où es-tu ?', 'Où vous trouvez-vous ?']
        ]
      }
    ],
    vocabulary: [
      { emoji: '😎', fr: 'C’est trop cool !', ta: 'ரொம்ப அருமை! (familier)' },
      { emoji: '🙂', fr: 'C’est très bien.', ta: 'மிகவும் நல்லது. (courant)' },
      { emoji: '🎩', fr: 'C’est remarquable.', ta: 'இது குறிப்பிடத்தக்கது. (soutenu)' },
      { emoji: '💤', fr: 'Je suis crevé. / Je suis épuisé.', ta: 'களைத்துப்போனேன். (fam. / sout.)' },
      { emoji: '🍽️', fr: 'bouffer / manger / se restaurer', ta: 'சாப்பிடுதல் — மூன்று நடைகள்' }
    ],
    quiz: [
      { fr: '« une bagnole » appartient à quel registre ?', question: '"une bagnole" எந்த நடை?', options: ['familier', 'courant', 'soutenu'], answer: 0 },
      { fr: 'Adapté à un entretien d’embauche —', question: 'வேலை நேர்காணலுக்குப் பொருத்தமானது —', options: ['J’ai bossé chez Renault.', 'J’ai travaillé chez Renault.', 'J’ai taffé chez Renault.'], answer: 1 },
      { question: '"Je l’ignore" =', options: ['நான் அவனைப் புறக்கணிக்கிறேன் மட்டும்', 'எனக்குத் தெரியாது (soutenu)', 'நான் அதை விரும்புகிறேன்'], answer: 1 }
    ]
  },
  {
    id: 28,
    cover: '🎯',
    title: 'பொருள் நுணுக்கமும் சொல் துல்லியமும்',
    french: 'Nuances de sens et précision lexicale',
    description: 'பொதுவான சொற்களுக்குப் பதில் துல்லியமான சொற்கள்.',
    explanation: [
      'B2 நிலையில் "faire, dire, mettre, avoir, il y a, chose" போன்ற பொதுவான சொற்களைத் துல்லியமான சொற்களால் மாற்ற வேண்டும்.',
      'dire → affirmer (உறுதியாகச் சொல்), déclarer, préciser (தெளிவுபடுத்து), suggérer, avouer (ஒப்புக்கொள்); faire un effort → fournir un effort; faire une erreur → commettre une erreur.',
      'தீவிர நுணுக்கம்: content < heureux < ravi < comblé; triste < malheureux < désespéré; intéressant < passionnant < captivant.'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'பொதுவான சொல் → துல்லியமான சொல்',
        columns: [
          { title: 'Verbe vague', tone: 'pink', items: [{ fr: 'faire une erreur' }, { fr: 'dire son avis' }, { fr: 'avoir un problème' }, { fr: 'mettre en place' }] },
          { title: 'Verbe précis', tone: 'green', items: [{ fr: 'commettre une erreur' }, { fr: 'exprimer son avis' }, { fr: 'rencontrer un problème' }, { fr: 'instaurer' }] }
        ]
      }
    ],
    vocabulary: [
      { fr: 'commettre une erreur', ta: 'பிழை செய்தல்' },
      { fr: 'exprimer son opinion', ta: 'கருத்தை வெளிப்படுத்துதல்' },
      { fr: 'rencontrer des difficultés', ta: 'சிரமங்களை எதிர்கொள்ளுதல்' },
      { fr: 'prendre une décision', ta: 'முடிவெடுத்தல்' },
      { fr: 'fournir un effort', ta: 'முயற்சி மேற்கொள்ளுதல்' },
      { fr: 'ravi(e) / comblé(e)', ta: 'மிக்க மகிழ்ச்சி / முழு நிறைவு' }
    ],
    quiz: [
      { fr: 'Une forme plus précise de « faire une erreur » —', question: '"faire une erreur" இன் துல்லியமான வடிவம் —', options: ['commettre une erreur', 'mettre une erreur', 'avoir une erreur'], answer: 0 },
      { question: '"avouer" —', options: ['ஒப்புக்கொள்ளுதல்', 'மறுத்தல்', 'கேட்டல்'], answer: 0 },
      { fr: 'Une très grande joie —', question: 'மிக அதிக மகிழ்ச்சி —', options: ['content', 'heureux', 'comblé'], answer: 2 }
    ]
  }
];

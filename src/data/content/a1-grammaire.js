// A1 – Grammaire (programme topics not covered by the original lessons).
// Shape: see src/data/lessons.js; `cover` + `visuals` as in src/data/visuals.js;
// vocabulary items with `emoji` are shown as picture cards.

export default [
  {
    id: 14,
    cover: '✏️',
    title: 'பிரெஞ்சு உச்சரிப்புக் குறிகள்',
    french: 'Les accents français',
    description: 'é, è, ê, à, ç, ë — ஒவ்வொரு குறியும் என்ன செய்கிறது?',
    explanation: [
      'accent aigu (é) — "ஏ" போன்ற மூடிய ஒலி: été, café. இது "e" மேல் மட்டுமே வரும்.',
      'accent grave (è, à, ù) — è "எ" போன்ற திறந்த ஒலி (mère). à, ù ஒலியை மாற்றாது; பொருளை வேறுபடுத்தும்: a (உள்ளது) / à (இல்), ou (அல்லது) / où (எங்கே).',
      'accent circonflexe (ê, â, î, ô, û), cédille (ç = "ஸ"), tréma (ë, ï — இரண்டு உயிரெழுத்தையும் தனித்தனியாக உச்சரி: Noël).'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'குறி மாறினால் பொருள் மாறும்!',
        columns: [
          { title: 'குறி இல்லாமல்', tone: 'blue', items: [{ fr: 'a', ta: 'உள்ளது (avoir)' }, { fr: 'ou', ta: 'அல்லது' }, { fr: 'sur', ta: 'மேலே' }] },
          { title: 'குறியுடன்', tone: 'orange', items: [{ fr: 'à', ta: 'இல் / க்கு' }, { fr: 'où', ta: 'எங்கே' }, { fr: 'sûr', ta: 'உறுதியான' }] }
        ]
      }
    ],
    vocabulary: [
      { emoji: '☀️', fr: 'l’été', ta: 'கோடைக்காலம் (é)' },
      { emoji: '👨‍👦', fr: 'le père', ta: 'அப்பா (è)' },
      { emoji: '🎉', fr: 'la fête', ta: 'திருவிழா (ê)' },
      { emoji: '🏰', fr: 'le château', ta: 'கோட்டை (â)' },
      { emoji: '👦', fr: 'le garçon', ta: 'சிறுவன் (ç)' },
      { emoji: '🎄', fr: 'Noël', ta: 'கிறிஸ்துமஸ் (ë)' }
    ],
    quiz: [
      { fr: 'Sous quelle lettre se met la cédille (ç) ?', question: '"ç" எந்த எழுத்தின் கீழ் வரும்?', options: ['s', 'c', 'g', 'z'], answer: 1 },
      { fr: '« Où est la gare ? » — que veut dire « où » ?', question: '"Où est la gare ?" — "où" என்பதன் பொருள்?', options: ['அல்லது', 'எங்கே', 'இல்', 'யார்'], answer: 1 },
      { fr: 'Quel accent donne le son fermé « é » ?', question: '"ஏ" போன்ற மூடிய ஒலி தரும் குறி எது?', options: ['è', 'ê', 'é', 'ë'], answer: 2 }
    ]
  },
  {
    id: 15,
    cover: '🎁',
    title: 'நிச்சயமற்ற கட்டுரைகள்',
    french: 'Les articles indéfinis : un, une, des',
    description: '"ஒரு" மற்றும் "சில" — un, une, des.',
    explanation: [
      'புதிதாக, முதல் முறையாக ஒன்றைக் குறிப்பிடும்போது: un (ஆண்பால்), une (பெண்பால்): un stylo, une gomme.',
      'பன்மையில் இரண்டுக்கும் "des" (சில): des stylos, des gommes. ஆங்கிலத்தில் இது இல்லை, ஆனால் பிரெஞ்சில் அவசியம்!',
      'எதிர்மறையில் (négation) un / une / des → de (d’): "J’ai un frère" → "Je n’ai pas de frère".'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'ஒருமை → பன்மை',
        columns: [
          { title: 'un (ஆண்பால்)', tone: 'blue', items: [{ emoji: '✏️', fr: 'un crayon' }, { emoji: '📚', fr: 'des crayons' }] },
          { title: 'une (பெண்பால்)', tone: 'pink', items: [{ emoji: '🌸', fr: 'une fleur' }, { emoji: '💐', fr: 'des fleurs' }] }
        ]
      }
    ],
    vocabulary: [
      { emoji: '✏️', fr: 'un crayon', ta: 'ஒரு பென்சில்' },
      { emoji: '🎒', fr: 'un sac', ta: 'ஒரு பை' },
      { emoji: '🌸', fr: 'une fleur', ta: 'ஒரு பூ' },
      { emoji: '🍊', fr: 'une orange', ta: 'ஒரு ஆரஞ்சு' },
      { emoji: '🍪', fr: 'des biscuits', ta: 'சில பிஸ்கட்டுகள்' },
      { emoji: '🚫', fr: 'Je n’ai pas de stylo.', ta: 'என்னிடம் பேனா இல்லை.' }
    ],
    quiz: [
      { question: '___ fleur', options: ['un', 'une', 'des', 'le'], answer: 1 },
      { question: 'J’ai ___ amis à Paris.', options: ['un', 'une', 'des', 'de'], answer: 2 },
      { question: 'Je n’ai pas ___ voiture.', options: ['une', 'de', 'des', 'la'], answer: 1 }
    ]
  },
  {
    id: 16,
    cover: '🔗',
    title: 'இணைந்த கட்டுரைகள்',
    french: 'Les articles contractés : au, aux, du, des',
    description: 'à + le = au, de + le = du...',
    explanation: [
      '"à" அல்லது "de" க்குப் பிறகு "le" அல்லது "les" வந்தால், அவை ஒரே சொல்லாக இணையும்.',
      'à + le = au (au cinéma), à + les = aux (aux États-Unis). de + le = du (le livre du professeur), de + les = des (la maison des voisins).',
      '"la" மற்றும் "l’" இணையாது: à la plage, à l’école, de la ville, de l’hôtel.'
    ],
    visuals: [
      {
        type: 'table',
        title: 'இணைவு அட்டவணை',
        headers: ['', 'à + ...', 'de + ...'],
        rows: [
          ['le', '|au|', '|du|'],
          ['la', 'à la', 'de la'],
          ['l’', 'à l’', 'de l’'],
          ['les', '|aux|', '|des|']
        ]
      }
    ],
    vocabulary: [
      { emoji: '🎬', fr: 'Je vais au cinéma.', ta: 'நான் சினிமாவுக்குப் போகிறேன்.' },
      { emoji: '🏖️', fr: 'Je vais à la plage.', ta: 'நான் கடற்கரைக்குப் போகிறேன்.' },
      { emoji: '🏫', fr: 'Il est à l’école.', ta: 'அவன் பள்ளியில் இருக்கிறான்.' },
      { emoji: '🏪', fr: 'Je rentre du marché.', ta: 'நான் சந்தையிலிருந்து திரும்புகிறேன்.' },
      { emoji: '👩‍🏫', fr: 'le livre du professeur', ta: 'ஆசிரியரின் புத்தகம்' }
    ],
    quiz: [
      { question: 'Je vais ___ parc. (à + le)', options: ['à le', 'au', 'aux', 'du'], answer: 1 },
      { question: 'Le sac ___ enfants. (de + les)', options: ['de les', 'du', 'des', 'aux'], answer: 2 },
      { question: 'Nous allons ___ piscine.', options: ['au', 'à la', 'aux', 'du'], answer: 1 }
    ]
  },
  {
    id: 17,
    cover: '⚧️',
    title: 'ஆண்பால் மற்றும் பெண்பால்',
    french: 'Le genre masculin et féminin',
    description: 'பெயர்ச்சொல்லின் பாலைக் கண்டுபிடிப்பது எப்படி?',
    explanation: [
      'பிரெஞ்சில் எல்லாப் பெயர்ச்சொற்களுக்கும் பால் உண்டு. எப்போதும் கட்டுரையுடன் சேர்த்தே மனப்பாடம் செய்யுங்கள்: "une table", "un bureau".',
      'பொதுவான அடையாளங்கள்: -tion, -sion, -té, -ette, -ence → பெண்பால் (la nation, la liberté). -ment, -age, -isme, -eau → ஆண்பால் (le moment, le fromage, le gâteau).',
      'நபர்கள்: பெரும்பாலும் "-e" சேர்த்தால் பெண்பால்: un ami → une amie, un étudiant → une étudiante. சில மாறும்: un acteur → une actrice, un chanteur → une chanteuse.'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'சொல்லின் முடிவைப் பாருங்கள்',
        columns: [
          { title: 'Masculin', tone: 'blue', items: [{ fr: '-ment', ta: 'le moment' }, { fr: '-age', ta: 'le voyage' }, { fr: '-eau', ta: 'le bateau' }] },
          { title: 'Féminin', tone: 'pink', items: [{ fr: '-tion', ta: 'la question' }, { fr: '-té', ta: 'la beauté' }, { fr: '-ette', ta: 'la baguette' }] }
        ]
      }
    ],
    vocabulary: [
      { emoji: '🧑‍🤝‍🧑', fr: 'un ami / une amie', ta: 'நண்பன் / நண்பி' },
      { emoji: '🎓', fr: 'un étudiant / une étudiante', ta: 'மாணவன் / மாணவி' },
      { emoji: '🎭', fr: 'un acteur / une actrice', ta: 'நடிகர் / நடிகை' },
      { emoji: '🎤', fr: 'un chanteur / une chanteuse', ta: 'பாடகர் / பாடகி' },
      { emoji: '🥖', fr: 'la baguette', ta: 'பிரெஞ்சு ரொட்டி (பெண்பால்)' },
      { emoji: '🧀', fr: 'le fromage', ta: 'பாலாடைக்கட்டி (ஆண்பால்)' }
    ],
    quiz: [
      { fr: '« nation » est masculin ou féminin ?', question: '"nation" எந்தப் பால்?', options: ['ஆண்பால்', 'பெண்பால்'], answer: 1 },
      { fr: 'Le féminin de « un acteur » ?', question: '"un acteur" இன் பெண்பால்?', options: ['une acteure', 'une actrice', 'une acteuse', 'une acteur'], answer: 1 },
      { fr: '« ___ voyage » — quel est le bon article ?', question: '"___ voyage" — சரியான கட்டுரை?', options: ['la', 'le', 'une', 'des'], answer: 1 }
    ]
  },
  {
    id: 18,
    cover: '🍎',
    title: 'ஒருமையும் பன்மையும்',
    french: 'Le singulier et le pluriel',
    description: 'பெயர்ச்சொற்களைப் பன்மையாக்குவது எப்படி?',
    explanation: [
      'பொதுவான விதி: "-s" சேர்க்கவும்: un livre → des livres. இந்த "s" உச்சரிக்கப்படுவதில்லை — கட்டுரை (le/les) தான் ஒருமை/பன்மையைக் காட்டும்!',
      '"-s, -x, -z" இல் முடிந்தால் மாற்றம் இல்லை: un bus → des bus, un prix → des prix.',
      '"-eau, -eu" → "-x" சேர்க்கவும்: un gâteau → des gâteaux, un jeu → des jeux. "-al" → "-aux": un journal → des journaux. ஒழுங்கற்றது: un œil → des yeux.'
    ],
    visuals: [
      {
        type: 'table',
        title: 'பன்மை விதிகள்',
        headers: ['முடிவு', 'ஒருமை', 'பன்மை'],
        rows: [
          ['பொது', 'un livre', 'des livre|s|'],
          ['-s / -x / -z', 'un bus', 'des bus'],
          ['-eau', 'un gâteau', 'des gâteau|x|'],
          ['-al', 'un journal', 'des journ|aux|'],
          ['ஒழுங்கற்றது', 'un œil', 'des |yeux|']
        ]
      }
    ],
    vocabulary: [
      { emoji: '📚', fr: 'des livres', ta: 'புத்தகங்கள்' },
      { emoji: '🎂', fr: 'des gâteaux', ta: 'கேக்குகள்' },
      { emoji: '🎮', fr: 'des jeux', ta: 'விளையாட்டுகள்' },
      { emoji: '📰', fr: 'des journaux', ta: 'செய்தித்தாள்கள்' },
      { emoji: '👀', fr: 'des yeux', ta: 'கண்கள்' },
      { emoji: '🐴', fr: 'des chevaux', ta: 'குதிரைகள்' }
    ],
    quiz: [
      { question: 'un gâteau → des ___', options: ['gâteaus', 'gâteaux', 'gâteau', 'gâtaux'], answer: 1 },
      { question: 'un animal → des ___', options: ['animals', 'animaux', 'animales', 'animal'], answer: 1 },
      { question: 'un nez → des ___', options: ['nezs', 'nez', 'nezx', 'neaux'], answer: 1 }
    ]
  },
  {
    id: 19,
    cover: '🏷️',
    title: 'பொதுப்பெயரும் இயற்பெயரும்',
    french: 'Les noms communs et les noms propres',
    description: 'பெரிய எழுத்து எப்போது? நாடு, மொழி, மக்கள்.',
    explanation: [
      'பொதுப்பெயர் (nom commun) — ஒரு பொருளின் வகை: une ville, un pays, un garçon. சிறிய எழுத்தில் தொடங்கும்.',
      'இயற்பெயர் (nom propre) — குறிப்பிட்ட நபர், இடம்: Paris, la France, Marie. பெரிய எழுத்தில் தொடங்கும். நாடுகளுக்குக் கட்டுரை உண்டு: la France, l’Inde, le Japon.',
      'கவனம்: மக்களுக்குப் பெரிய எழுத்து, மொழிக்கும் பெயரடைக்கும் (adjectif) சிறிய எழுத்து: "Les Français parlent français." "un film français".'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'பெரிய எழுத்தா, சிறிய எழுத்தா?',
        columns: [
          { title: 'பெரிய எழுத்து', tone: 'blue', items: [{ fr: 'Paris' }, { fr: 'la France' }, { fr: 'les Français', ta: 'மக்கள்' }] },
          { title: 'சிறிய எழுத்து', tone: 'green', items: [{ fr: 'une ville' }, { fr: 'le français', ta: 'மொழி' }, { fr: 'un film français', ta: 'பெயரடை (adjectif)' }] }
        ]
      }
    ],
    vocabulary: [
      { emoji: '🏙️', fr: 'une ville → Lyon', ta: 'நகரம் → லியோன்' },
      { emoji: '🌍', fr: 'un pays → l’Inde', ta: 'நாடு → இந்தியா' },
      { emoji: '🌊', fr: 'un fleuve → la Seine', ta: 'நதி → சென் நதி' },
      { emoji: '🗣️', fr: 'Je parle tamoul.', ta: 'நான் தமிழ் பேசுகிறேன் (மொழி — சிறிய எழுத்து)' },
      { emoji: '👥', fr: 'les Indiens', ta: 'இந்தியர்கள் (மக்கள் — பெரிய எழுத்து)' }
    ],
    quiz: [
      { fr: 'Quelle phrase est correcte ?', question: 'சரியானது எது?', options: ['Je parle Français.', 'Je parle français.', 'je parle français.', 'Je Parle français.'], answer: 1 },
      { fr: '« Paris » est —', question: '"Paris" என்பது —', options: ['பொதுப்பெயர்', 'இயற்பெயர்'], answer: 1 },
      { fr: '« Les Indiens sont gentils » en français —', question: '"இந்தியர்கள் அன்பானவர்கள்" —', options: ['Les indiens sont gentils.', 'Les Indiens sont gentils.', 'les Indiens sont Gentils.'], answer: 1 }
    ]
  },
  {
    id: 20,
    cover: '🌟',
    title: 'பண்புப் பெயரடைகள் (adjectif)',
    french: 'Les adjectifs qualificatifs',
    description: 'விவரிக்கும் சொற்கள் — grand, petit, beau...',
    explanation: [
      'பெயரடைகள் (adjectif) ஒருவரை அல்லது ஒன்றை விவரிக்கின்றன: "une maison blanche", "un homme gentil".',
      'பெரும்பாலான பெயரடைகள் (adjectif) பெயர்ச்சொல்லுக்குப் பின்னால் வரும்: nationalité, couleur, forme (un livre intéressant, une voiture rouge).',
      'சில குறுகிய, அடிக்கடி பயன்படும் பெயரடைகள் (adjectif) முன்னால் வரும்; அவற்றை நான்கு குழுக்களாக நினைவில் வைக்கலாம்: அழகு (beau, joli), வயது (jeune, vieux, nouveau), நன்மை (bon, mauvais), அளவு (grand, petit): "un petit chat", "une jolie fille".'
    ],
    visuals: [
      {
        type: 'formula',
        title: 'பெயர்ச்சொல்லுக்கு முன் வருபவை — நான்கு குழுக்கள்',
        parts: [
          { text: 'அழகு', ta: 'beau, joli' },
          { text: '+', op: true },
          { text: 'வயது', ta: 'jeune, vieux' },
          { text: '+', op: true },
          { text: 'நன்மை', ta: 'bon, mauvais' },
          { text: '+', op: true },
          { text: 'அளவு', ta: 'grand, petit' }
        ],
        example: { fr: 'un petit chat noir', ta: 'ஒரு சின்னக் கறுப்புப் பூனை' }
      }
    ],
    vocabulary: [
      { emoji: '🐘', fr: 'grand / petit', ta: 'பெரிய / சிறிய' },
      { emoji: '🌹', fr: 'beau / joli', ta: 'அழகான' },
      { emoji: '👶', fr: 'jeune / vieux', ta: 'இளம் / வயதான' },
      { emoji: '😋', fr: 'bon / mauvais', ta: 'நல்ல / கெட்ட' },
      { emoji: '😊', fr: 'gentil / sympa', ta: 'அன்பான / நட்பான' },
      { emoji: '📖', fr: 'intéressant', ta: 'சுவாரஸ்யமான' }
    ],
    quiz: [
      { fr: 'Quel est le bon ordre ?', question: 'சரியான வரிசை எது?', options: ['un chat petit', 'un petit chat', 'petit un chat'], answer: 1 },
      { fr: '« Une voiture rouge » — quel est le bon ordre ?', question: '"ஒரு சிவப்புக் கார்" — சரியான வரிசை?', options: ['une rouge voiture', 'une voiture rouge', 'rouge une voiture'], answer: 1 },
      { fr: 'Que veut dire « gentil » ?', question: '"gentil" என்பதன் பொருள்?', options: ['கோபமான', 'அன்பான', 'உயரமான', 'சோம்பலான'], answer: 1 }
    ]
  },
  {
    id: 21,
    cover: '🔀',
    title: 'பெயரடை (adjectif) இணக்கம் (accord)',
    french: 'L’accord des adjectifs',
    description: 'பெயரடை (adjectif) பால் மற்றும் எண்ணுக்கு ஏற்ப மாறுதல்.',
    explanation: [
      'பெண்பால்: "-e" சேர்க்கவும்: grand → grande. ஏற்கனவே "-e" இருந்தால் மாற்றம் இல்லை: rapide → rapide.',
      'சிறப்பு முடிவுகள்: -eux → -euse (heureux → heureuse), -if → -ive (sportif → sportive), -on → -onne (bon → bonne), -er → -ère (cher → chère).',
      'பன்மை: "-s" சேர்க்கவும் (grands, grandes). ஒழுங்கற்றவை: beau → belle, vieux → vieille, nouveau → nouvelle.'
    ],
    visuals: [
      {
        type: 'table',
        title: 'நான்கு வடிவங்கள்',
        headers: ['', 'ஆண் ஒருமை', 'பெண் ஒருமை', 'ஆண் பன்மை', 'பெண் பன்மை'],
        rows: [
          ['grand', 'grand', 'grand|e|', 'grand|s|', 'grand|es|'],
          ['heureux', 'heureux', 'heur|euse|', 'heureux', 'heur|euses|'],
          ['sportif', 'sportif', 'sport|ive|', 'sportif|s|', 'sport|ives|'],
          ['beau', 'beau', '|belle|', 'beau|x|', '|belles|']
        ]
      }
    ],
    vocabulary: [
      { emoji: '😃', fr: 'Il est heureux. / Elle est heureuse.', ta: 'அவன் / அவள் மகிழ்ச்சியாக இருக்கிறாள்.' },
      { emoji: '⚽', fr: 'un garçon sportif / une fille sportive', ta: 'விளையாட்டு ஆர்வமுள்ள சிறுவன் / சிறுமி' },
      { emoji: '🍰', fr: 'un bon gâteau / une bonne tarte', ta: 'நல்ல கேக் / நல்ல டார்ட்' },
      { emoji: '🏡', fr: 'une belle maison', ta: 'ஒரு அழகான வீடு' },
      { emoji: '🚲', fr: 'un vélo neuf / une voiture neuve', ta: 'புதிய சைக்கிள் / புதிய கார்' }
    ],
    quiz: [
      { question: 'Elle est très ___ . (heureux)', options: ['heureux', 'heureuse', 'heureuxe', 'heureuses'], answer: 1 },
      { question: 'une ___ maison (beau)', options: ['beau', 'beaux', 'belle', 'bel'], answer: 2 },
      { question: 'Mes sœurs sont ___ . (sportif)', options: ['sportifs', 'sportive', 'sportives', 'sportif'], answer: 2 }
    ]
  },
  {
    id: 22,
    cover: '🔑',
    title: 'உடைமைப் பெயரடைகள் (adjectif possessif)',
    french: 'Les adjectifs possessifs : mon, ma, mes',
    description: 'என், உன், அவனுடைய, நம், உங்கள், அவர்களுடைய.',
    explanation: [
      'உடைமைச் சொல் (possessif) உடைமையாளருக்கு அல்ல, பொருளுக்கு ஏற்ப மாறும்: "sa voiture" = அவனுடைய கார் அல்லது அவளுடைய கார் (voiture பெண்பால் என்பதால் "sa").',
      'பல உடைமையாளர்கள்: notre / nos (நம்), votre / vos (உங்கள்), leur / leurs (அவர்களுடைய).',
      'உயிரெழுத்தில் தொடங்கும் பெண்பால் சொல்லுக்கு ma/ta/sa → mon/ton/son: mon école, ton amie, son adresse.'
    ],
    visuals: [
      {
        type: 'table',
        title: 'எல்லா உடைமைச் (possession) சொற்களும்',
        headers: ['உடைமையாளர்', 'ஆண்பால்', 'பெண்பால்', 'பன்மை'],
        rows: [
          ['je (என்)', 'mon', 'ma', 'mes'],
          ['tu (உன்)', 'ton', 'ta', 'tes'],
          ['il / elle', 'son', 'sa', 'ses'],
          ['nous (நம்)', 'notre', 'notre', 'nos'],
          ['vous (உங்கள்)', 'votre', 'votre', 'vos'],
          ['ils / elles', 'leur', 'leur', 'leurs']
        ]
      }
    ],
    vocabulary: [
      { emoji: '📱', fr: 'mon téléphone', ta: 'என் கைப்பேசி' },
      { emoji: '🏫', fr: 'mon école', ta: 'என் பள்ளி (école பெண்பால், ஆனால் mon!)' },
      { emoji: '🚗', fr: 'sa voiture', ta: 'அவனுடைய / அவளுடைய கார்' },
      { emoji: '🏠', fr: 'notre maison', ta: 'நம் வீடு' },
      { emoji: '👨‍👩‍👧', fr: 'leurs enfants', ta: 'அவர்களுடைய குழந்தைகள்' }
    ],
    quiz: [
      { question: '___ amie (என்)', options: ['ma', 'mon', 'mes', 'me'], answer: 1 },
      { question: 'Nous aimons ___ professeur.', options: ['nos', 'notre', 'leur', 'votre'], answer: 1 },
      { question: 'Ils ont vendu ___ maison.', options: ['leurs', 'leur', 'ses', 'sa'], answer: 1 }
    ]
  },
  {
    id: 23,
    cover: '👉',
    title: 'சுட்டுப் பெயரடைகள் (adjectif)',
    french: 'Les adjectifs démonstratifs : ce, cet, cette, ces',
    description: '"இந்த / அந்த" — ce livre, cette table.',
    explanation: [
      'ஒன்றைச் சுட்டிக் காட்ட: ce (ஆண்பால்), cette (பெண்பால்), ces (பன்மை): ce livre, cette maison, ces enfants.',
      'உயிரெழுத்து அல்லது ஒலிக்காத "h" உடன் தொடங்கும் ஆண்பால் சொல்லுக்கு "cet": cet homme, cet arbre, cet hôtel.',
      '"இந்த" / "அந்த" வேறுபாடு காட்ட -ci / -là சேர்க்கலாம்: ce livre-ci (இந்தப் புத்தகம்), ce livre-là (அந்தப் புத்தகம்).'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'எதை எப்போது?',
        columns: [
          { title: 'ce', tone: 'blue', items: [{ emoji: '📕', fr: 'ce livre' }, { emoji: '🐶', fr: 'ce chien' }] },
          { title: 'cet (உயிரெழுத்து)', tone: 'green', items: [{ emoji: '👨', fr: 'cet homme' }, { emoji: '🌳', fr: 'cet arbre' }] },
          { title: 'cette', tone: 'pink', items: [{ emoji: '🏠', fr: 'cette maison' }, { emoji: '🍎', fr: 'cette pomme' }] },
          { title: 'ces', tone: 'orange', items: [{ emoji: '👟', fr: 'ces chaussures' }, { emoji: '👧👦', fr: 'ces enfants' }] }
        ]
      }
    ],
    vocabulary: [
      { emoji: '📕', fr: 'Ce livre est intéressant.', ta: 'இந்தப் புத்தகம் சுவாரஸ்யமானது.' },
      { emoji: '👨', fr: 'Cet homme est mon voisin.', ta: 'இந்த மனிதர் என் அண்டை வீட்டுக்காரர்.' },
      { emoji: '👗', fr: 'J’aime cette robe.', ta: 'எனக்கு இந்த உடை பிடிக்கும்.' },
      { emoji: '🍓', fr: 'Ces fraises sont délicieuses.', ta: 'இந்த ஸ்ட்ராபெரிகள் சுவையானவை.' },
      { emoji: '📅', fr: 'ce matin / cette semaine', ta: 'இன்று காலை / இந்த வாரம்' }
    ],
    quiz: [
      { question: '___ hôtel', options: ['ce', 'cet', 'cette', 'ces'], answer: 1 },
      { question: '___ chaise', options: ['ce', 'cet', 'cette', 'ces'], answer: 2 },
      { question: '___ garçons', options: ['ce', 'cet', 'cette', 'ces'], answer: 3 }
    ]
  },
  {
    id: 24,
    cover: '🙋',
    title: 'வலியுறுத்தும் சுட்டுப்பெயர்கள் (pronom)',
    french: 'Les pronoms toniques : moi, toi, lui…',
    description: 'moi, toi, lui, elle, nous, vous, eux, elles.',
    explanation: [
      'வடிவங்கள்: moi, toi, lui, elle, nous, vous, eux (ஆண்/கலப்பு பன்மை), elles.',
      'வலியுறுத்த: "Moi, je suis indien." தனியாகப் பதில் சொல்ல: "Qui veut du thé ? — Moi !" "Et toi ?"',
      'முன்னிடைச் சொல்லுக்குப் பிறகு: avec moi, chez toi, pour lui, sans eux. மற்றும் "c’est" க்குப் பிறகு: "C’est moi."'
    ],
    visuals: [
      {
        type: 'table',
        title: 'எழுவாய் (sujet) → வலியுறுத்தும் வடிவம்',
        headers: ['எழுவாய் (sujet)', 'pronom tonique', 'உதாரணம்'],
        rows: [
          ['je', '|moi|', 'avec moi'],
          ['tu', '|toi|', 'pour toi'],
          ['il', '|lui|', 'chez lui'],
          ['elle', '|elle|', 'sans elle'],
          ['nous', '|nous|', 'chez nous'],
          ['vous', '|vous|', 'avec vous'],
          ['ils', '|eux|', 'pour eux'],
          ['elles', '|elles|', 'avec elles']
        ]
      }
    ],
    vocabulary: [
      { emoji: '🙋', fr: 'Moi, j’aime le cricket.', ta: 'எனக்கோ, கிரிக்கெட் பிடிக்கும்.' },
      { emoji: '🤔', fr: 'Et toi ?', ta: 'நீ எப்படி?' },
      { emoji: '🏠', fr: 'Je rentre chez moi.', ta: 'நான் வீட்டுக்குப் போகிறேன்.' },
      { emoji: '🎁', fr: 'C’est pour lui.', ta: 'இது அவனுக்காக.' },
      { emoji: '🚶‍♂️🚶‍♀️', fr: 'Je viens avec eux.', ta: 'நான் அவர்களுடன் வருகிறேன்.' }
    ],
    quiz: [
      { question: 'Qui parle français ? — ___ !', options: ['Je', 'Moi', 'Me', 'Mon'], answer: 1 },
      { question: 'Je vais au cinéma avec ___ . (அவர்கள், ஆண்கள்)', options: ['ils', 'leur', 'eux', 'les'], answer: 2 },
      { question: 'Ce cadeau est pour ___ . (நீ)', options: ['tu', 'toi', 'te', 'ton'], answer: 1 }
    ]
  },
  {
    id: 25,
    cover: '🕵️',
    title: 'எளிய கேள்விச் சுட்டுப்பெயர்கள் (pronom)',
    french: 'Les pronoms interrogatifs simples',
    description: 'qui ? que ? quoi ? — நபர் அல்லது பொருள்.',
    explanation: [
      '"qui" நபரைப் பற்றிக் கேட்கும் (யார்?): "Qui est-ce ?" (இவர் யார்?), "Qui parle ?"',
      '"que / qu’est-ce que" பொருளைப் பற்றிக் கேட்கும் (என்ன?): "Qu’est-ce que tu manges ?" "Que fais-tu ?"',
      '"quoi" முன்னிடைச் சொல்லுக்குப் பிறகு அல்லது அன்றாடப் பேச்சில் வாக்கியத்தின் இறுதியில்: "Tu fais quoi ?" "De quoi tu parles ?" "Qu’est-ce que c’est ?" = இது என்ன?'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'நபரா, பொருளா?',
        columns: [
          { title: 'நபர் → qui', tone: 'blue', items: [{ emoji: '👤', fr: 'Qui est-ce ?' }, { emoji: '📞', fr: 'Qui appelle ?' }] },
          { title: 'பொருள் → que / quoi', tone: 'green', items: [{ emoji: '📦', fr: 'Qu’est-ce que c’est ?' }, { emoji: '🍽️', fr: 'Tu manges quoi ?' }] }
        ]
      }
    ],
    vocabulary: [
      { emoji: '👤', fr: 'Qui est-ce ?', ta: 'இவர் யார்?' },
      { emoji: '📦', fr: 'Qu’est-ce que c’est ?', ta: 'இது என்ன?' },
      { emoji: '🤷', fr: 'Qu’est-ce que tu fais ?', ta: 'நீ என்ன செய்கிறாய்?' },
      { emoji: '💬', fr: 'Tu parles de quoi ?', ta: 'நீ எதைப் பற்றிப் பேசுகிறாய்?' },
      { emoji: '🎁', fr: 'C’est pour qui ?', ta: 'இது யாருக்காக?' }
    ],
    quiz: [
      { question: '___ est-ce ? — C’est mon frère.', options: ['Que', 'Qui', 'Quoi', 'Quel'], answer: 1 },
      { question: '___ tu regardes ? — Un film.', options: ['Qui est-ce que', 'Qu’est-ce que', 'Quoi que', 'Qui'], answer: 1 },
      { question: 'Tu penses à ___ ? (என்ன)', options: ['que', 'qui', 'quoi', 'quel'], answer: 2 }
    ]
  },
  {
    id: 26,
    cover: '❔',
    title: '"Est-ce que" கேள்விகள்',
    french: 'Les questions avec est-ce que',
    description: 'எந்த வாக்கியத்தையும் கேள்வியாக்கும் எளிய வழி.',
    explanation: [
      'வாக்கியத்தின் முன்னால் "Est-ce que" சேர்த்தால் போதும், சொல் வரிசை மாறாது: "Tu parles français." → "Est-ce que tu parles français ?"',
      'உயிரெழுத்துக்கு முன் "Est-ce qu’": "Est-ce qu’il vient ?" "Est-ce qu’elle travaille ?"',
      'கேள்விச் சொல்லுடன் சேர்த்தும்: "Où est-ce que tu habites ?" "Quand est-ce que le film commence ?" பதில்: Oui / Non / Si (எதிர்மறைக் (négation) கேள்விக்கு "ஆம்").'
    ],
    visuals: [
      {
        type: 'formula',
        title: 'Est-ce que கேள்வி',
        parts: [
          { text: '(Où / Quand…)', ta: 'விருப்பத்தேர்வு' },
          { text: '+', op: true },
          { text: 'est-ce que', ta: 'கேள்விக் குறி' },
          { text: '+', op: true },
          { text: 'sujet + verbe', ta: 'சாதாரண வரிசை' },
          { text: '?', op: true }
        ],
        example: { fr: 'Où est-ce que tu habites ?', ta: 'நீ எங்கே வசிக்கிறாய்?' }
      }
    ],
    vocabulary: [
      { emoji: '☕', fr: 'Est-ce que tu aimes le café ?', ta: 'உனக்கு காபி பிடிக்குமா?' },
      { emoji: '🚶', fr: 'Est-ce qu’il vient ce soir ?', ta: 'அவன் இன்று மாலை வருகிறானா?' },
      { emoji: '🏠', fr: 'Où est-ce que vous habitez ?', ta: 'நீங்கள் எங்கே வசிக்கிறீர்கள்?' },
      { emoji: '🎬', fr: 'Quand est-ce que le film commence ?', ta: 'படம் எப்போது தொடங்கும்?' },
      { emoji: '✅', fr: 'Tu n’as pas faim ? — Si !', ta: 'உனக்குப் பசிக்கவில்லையா? — பசிக்கிறது!' }
    ],
    quiz: [
      { question: '___ elle est française ?', options: ['Est-ce que', 'Est-ce qu’', 'Qu’est-ce', 'Est-ce'], answer: 1 },
      { fr: 'Quelle est la bonne question ?', question: 'சரியான கேள்வி எது?', options: ['Est-ce que tu viens ?', 'Est-ce que viens-tu ?', 'Tu est-ce que viens ?'], answer: 0 },
      { fr: '« Tu ne viens pas ? » — pour répondre « oui, je viens » —', question: '"Tu ne viens pas ?" — ஆம், வருகிறேன் என்று சொல்ல —', options: ['Oui', 'Non', 'Si', 'Ça'], answer: 2 }
    ]
  },
  {
    id: 27,
    cover: '🧭',
    title: 'கேள்விச் சொற்கள்',
    french: 'Les mots interrogatifs : qui, quoi, où, quand, comment',
    description: 'où, quand, comment, pourquoi, combien, quel.',
    explanation: [
      'où (எங்கே), quand (எப்போது), comment (எப்படி), pourquoi (ஏன்), combien (எவ்வளவு / எத்தனை).',
      '"quel" (எந்த) பெயர்ச்சொல்லுக்கு ஏற்ப மாறும்: quel (ஆ), quelle (பெ), quels, quelles: "Quel âge as-tu ?" "Quelle heure est-il ?"',
      'மூன்று வடிவங்கள்: "Tu vas où ?" (அன்றாடம்), "Où est-ce que tu vas ?" (சாதாரணம்), "Où vas-tu ?" (முறைசார்).'
    ],
    vocabulary: [
      { emoji: '📍', fr: 'Où est la banque ?', ta: 'வங்கி எங்கே?' },
      { emoji: '📅', fr: 'Quand est ton anniversaire ?', ta: 'உன் பிறந்தநாள் எப்போது?' },
      { emoji: '🛠️', fr: 'Comment tu t’appelles ?', ta: 'உன் பெயர் என்ன?' },
      { emoji: '🤔', fr: 'Pourquoi tu apprends le français ?', ta: 'நீ ஏன் பிரெஞ்சு கற்கிறாய்?' },
      { emoji: '💰', fr: 'Combien ça coûte ?', ta: 'இதன் விலை எவ்வளவு?' },
      { emoji: '🎂', fr: 'Quel âge as-tu ?', ta: 'உனக்கு என்ன வயது?' }
    ],
    quiz: [
      { question: '___ heure est-il ?', options: ['Quel', 'Quelle', 'Quels', 'Quelles'], answer: 1 },
      { question: '___ tu pleures ? — Parce que je suis triste.', options: ['Comment', 'Pourquoi', 'Quand', 'Où'], answer: 1 },
      { fr: '« Combien de frères as-tu ? » — que demande cette question ?', question: '"Combien de frères as-tu ?" — எதைக் கேட்கிறது?', options: ['பெயர்', 'எண்ணிக்கை', 'இடம்', 'நேரம்'], answer: 1 }
    ]
  },
  {
    id: 28,
    cover: '📦',
    title: 'இடச் சொற்கள்',
    french: 'Les prépositions de lieu',
    description: 'sur, sous, dans, devant, derrière, entre, à côté de, en face de.',
    explanation: [
      'எளிய இடச்சொற்கள்: sur (மேல்), sous (கீழ்), dans (உள்ளே), devant (முன்), derrière (பின்), entre (இடையில்).',
      '"de" உடன் வருபவை: à côté de (அருகில்), en face de (எதிரில்), près de (அருகே), loin de (தொலைவில்), au milieu de (நடுவில்).',
      '"de" + le = du, de + les = des: "à côté du lit", "près des magasins".'
    ],
    visuals: [
      {
        type: 'positions',
        title: 'பூனை எங்கே? (ஒரு பெட்டியுடன்)',
        items: [
          { pos: 'sur', fr: 'sur', ta: 'மேலே' },
          { pos: 'sous', fr: 'sous', ta: 'கீழே' },
          { pos: 'dans', fr: 'dans', ta: 'உள்ளே' },
          { pos: 'devant', fr: 'devant', ta: 'முன்னால்' },
          { pos: 'derriere', fr: 'derrière', ta: 'பின்னால்' },
          { pos: 'cote', fr: 'à côté de', ta: 'அருகில்' }
        ]
      }
    ],
    vocabulary: [
      { emoji: '📚', fr: 'Le livre est sur la table.', ta: 'புத்தகம் மேசை மேல் இருக்கிறது.' },
      { emoji: '🐈', fr: 'Le chat est sous le lit.', ta: 'பூனை கட்டிலுக்குக் கீழே இருக்கிறது.' },
      { emoji: '👜', fr: 'Les clés sont dans le sac.', ta: 'சாவிகள் பையில் உள்ளன.' },
      { emoji: '🏦', fr: 'La banque est en face de la poste.', ta: 'வங்கி அஞ்சலகத்துக்கு எதிரில் உள்ளது.' },
      { emoji: '🏫', fr: 'J’habite près de l’école.', ta: 'நான் பள்ளிக்கு அருகே வசிக்கிறேன்.' }
    ],
    quiz: [
      { question: 'Le chien est ___ la voiture. (பின்னால்)', options: ['devant', 'derrière', 'sur', 'dans'], answer: 1 },
      { question: 'La pharmacie est à côté ___ hôpital.', options: ['de', 'du', 'de l’', 'des'], answer: 2 },
      { fr: 'Que veut dire « entre » ?', question: '"entre" என்பதன் பொருள்?', options: ['உள்ளே', 'இடையில்', 'மேலே', 'தொலைவில்'], answer: 1 }
    ]
  },
  {
    id: 29,
    cover: '↔️',
    title: '"à" மற்றும் "de"',
    french: 'Les prépositions à et de',
    description: 'செல்லுதல், வருதல், உடைமை (possession) மற்றும் பயன்.',
    explanation: [
      '"à" — செல்லும் இடம் / இருக்கும் இடம் (Je vais à Paris, Je suis à la maison), நேரம் (à 8 heures), வழி (à pied).',
      '"de" — தொடக்க இடம் (Je viens de Chennai), உடைமை (le livre de Paul = பாலின் புத்தகம்), உள்ளடக்கம் (une tasse de thé).',
      'பொருளின் நோக்கம் / வகை: "une tasse à café" (காபிக் கோப்பை — காலியாக), ஆனால் "une tasse de café" (ஒரு கோப்பை காபி — நிரம்பியது).'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'à அல்லது de?',
        columns: [
          { title: 'à → நோக்கி / இல்', tone: 'blue', items: [{ emoji: '✈️', fr: 'Je vais à Paris.' }, { emoji: '⏰', fr: 'à 8 heures' }, { emoji: '🍵', fr: 'une tasse à thé', ta: 'காலிக் கோப்பை' }] },
          { title: 'de → இருந்து / உடைய', tone: 'green', items: [{ emoji: '🛬', fr: 'Je viens de Chennai.' }, { emoji: '📗', fr: 'le livre de Paul' }, { emoji: '☕', fr: 'une tasse de thé', ta: 'நிரம்பிய கோப்பை' }] }
        ]
      }
    ],
    vocabulary: [
      { emoji: '🏠', fr: 'Je suis à la maison.', ta: 'நான் வீட்டில் இருக்கிறேன்.' },
      { emoji: '🛬', fr: 'Elle vient de Madurai.', ta: 'அவள் மதுரையிலிருந்து வருகிறாள்.' },
      { emoji: '🚲', fr: 'le vélo de mon frère', ta: 'என் சகோதரனின் சைக்கிள்' },
      { emoji: '⏰', fr: 'Le cours commence à 9 heures.', ta: 'வகுப்பு 9 மணிக்குத் தொடங்கும்.' },
      { emoji: '🥤', fr: 'un verre d’eau', ta: 'ஒரு கிளாஸ் தண்ணீர்' }
    ],
    quiz: [
      { question: 'Je viens ___ Inde.', options: ['à', 'de', 'd’', 'en'], answer: 2 },
      { question: 'C’est la voiture ___ Marie.', options: ['à', 'de', 'du', 'pour'], answer: 1 },
      { question: 'Nous habitons ___ Lyon.', options: ['à', 'de', 'en', 'au'], answer: 0 }
    ]
  },
  {
    id: 30,
    cover: '⚖️',
    title: 'எளிய அளவுச் சொற்கள்',
    french: 'Les expressions de quantité simples',
    description: 'un peu de, beaucoup de, un kilo de, une bouteille de...',
    explanation: [
      'அளவுச் சொற்களுக்குப் பிறகு எப்போதும் "de" (d’) மட்டும் வரும் — du / de la / des அல்ல: "beaucoup de sucre", "un peu d’eau".',
      'பொதுவானவை: un peu de (கொஞ்சம்), beaucoup de (நிறைய), trop de (அளவுக்கு அதிகம்), assez de (போதுமான).',
      'அளவீடுகள்: un kilo de, un litre de, une bouteille de, un paquet de, une tranche de (ஒரு துண்டு), une boîte de (ஒரு டப்பா).'
    ],
    vocabulary: [
      { emoji: '🧂', fr: 'un peu de sel', ta: 'கொஞ்சம் உப்பு' },
      { emoji: '🍬', fr: 'beaucoup de bonbons', ta: 'நிறைய மிட்டாய்கள்' },
      { emoji: '🥛', fr: 'un litre de lait', ta: 'ஒரு லிட்டர் பால்' },
      { emoji: '🍞', fr: 'une tranche de pain', ta: 'ஒரு துண்டு ரொட்டி' },
      { emoji: '🍝', fr: 'un paquet de pâtes', ta: 'ஒரு பாக்கெட் பாஸ்தா' },
      { emoji: '🥫', fr: 'une boîte de tomates', ta: 'ஒரு டப்பா தக்காளி' }
    ],
    quiz: [
      { question: 'Il y a beaucoup ___ monde.', options: ['du', 'de', 'des', 'le'], answer: 1 },
      { question: 'Je voudrais un kilo ___ oranges.', options: ['des', 'de', 'd’', 'les'], answer: 2 },
      { fr: 'Que veut dire « trop de » ?', question: '"trop de" என்பதன் பொருள்?', options: ['கொஞ்சம்', 'போதுமான', 'அளவுக்கு அதிகம்', 'எதுவுமில்லை'], answer: 2 }
    ]
  },
  {
    id: 31,
    cover: '🪪',
    title: 'C’est அல்லது Il est?',
    french: 'C’est / Il est / Elle est',
    description: 'அறிமுகப்படுத்துதலும் விவரித்தலும்.',
    explanation: [
      '"C’est" + கட்டுரை / பெயர்ச்சொல் / இயற்பெயர் / pronom tonique: "C’est un médecin." "C’est Marie." "C’est moi."',
      '"Il est / Elle est" + பெயரடை (adjectif) அல்லது கட்டுரை இல்லாத தொழில், நாட்டினம்: "Il est médecin." "Elle est française." "Il est grand."',
      'பொதுவான கருத்துக்கு "C’est" + ஆண்பால் பெயரடை (adjectif): "C’est beau !" "C’est difficile."'
    ],
    visuals: [
      {
        type: 'compare',
        title: 'எதைத் தொடர்ந்து என்ன?',
        columns: [
          { title: 'C’est + un/une/le...', tone: 'blue', items: [{ fr: 'C’est un professeur.' }, { fr: 'C’est Paul.' }, { fr: 'C’est super !' }] },
          { title: 'Il/Elle est + பெயரடை (adjectif) / தொழில்', tone: 'green', items: [{ fr: 'Il est professeur.' }, { fr: 'Elle est gentille.' }, { fr: 'Il est indien.' }] }
        ]
      }
    ],
    vocabulary: [
      { emoji: '👨‍⚕️', fr: 'C’est un médecin. / Il est médecin.', ta: 'அவர் ஒரு மருத்துவர்.' },
      { emoji: '👩', fr: 'C’est ma sœur. Elle est sympa.', ta: 'அவள் என் சகோதரி. அவள் நட்பானவள்.' },
      { emoji: '🗼', fr: 'C’est la tour Eiffel.', ta: 'இது ஈஃபிள் கோபுரம்.' },
      { emoji: '😍', fr: 'C’est magnifique !', ta: 'அருமையாக இருக்கிறது!' },
      { emoji: '🇫🇷', fr: 'Il est français.', ta: 'அவர் பிரெஞ்சுக்காரர்.' }
    ],
    quiz: [
      { question: '___ un bon livre.', options: ['Il est', 'C’est', 'Elle est'], answer: 1 },
      { question: 'Marie ? ___ très intelligente.', options: ['C’est', 'Elle est', 'Il est'], answer: 1 },
      { question: '___ ingénieur. (அவர் பொறியாளர்)', options: ['C’est', 'Il est', 'C’est un'], answer: 1 }
    ]
  },
  {
    id: 32,
    cover: '🗺️',
    title: 'Il y a — உள்ளது',
    french: 'Il y a',
    description: 'இருப்பதைச் சொல்லுதல்: Il y a un parc.',
    explanation: [
      '"Il y a" = "... உள்ளது / இருக்கின்றன" — ஒருமைக்கும் பன்மைக்கும் ஒரே வடிவம்: "Il y a un chat." "Il y a trois chats."',
      'எதிர்மறை (négation): "Il n’y a pas de ..." (... இல்லை): "Il n’y a pas de lait." கேள்வி: "Est-ce qu’il y a ... ?" / "Qu’est-ce qu’il y a ?" (என்ன ஆச்சு?).',
      'நேரத்துடன் "முன்பு" என்ற பொருள்: "Je suis arrivé il y a deux jours." (இரண்டு நாட்களுக்கு முன்பு வந்தேன்).'
    ],
    vocabulary: [
      { emoji: '🌳', fr: 'Il y a un parc près d’ici.', ta: 'இங்கே அருகில் ஒரு பூங்கா உள்ளது.' },
      { emoji: '👨‍👩‍👧‍👦', fr: 'Il y a quatre personnes dans ma famille.', ta: 'என் குடும்பத்தில் நான்கு பேர் உள்ளனர்.' },
      { emoji: '🥛', fr: 'Il n’y a pas de lait.', ta: 'பால் இல்லை.' },
      { emoji: '❓', fr: 'Qu’est-ce qu’il y a ?', ta: 'என்ன ஆச்சு?' },
      { emoji: '⏳', fr: 'il y a deux ans', ta: 'இரண்டு ஆண்டுகளுக்கு முன்பு' }
    ],
    quiz: [
      { fr: '« Il y a dix étudiants » — est-ce correct ?', question: '"Il y a dix étudiants" — சரியா?', options: ['சரி', 'தவறு — "Il y ont"'], answer: 0 },
      { question: 'Il n’y a pas ___ pain.', options: ['du', 'de', 'le', 'un'], answer: 1 },
      { question: '"Je suis venu il y a trois jours" —', options: ['மூன்று நாட்களில் வருவேன்', 'மூன்று நாட்களுக்கு முன்பு வந்தேன்', 'மூன்று நாட்களாக இருக்கிறேன்'], answer: 1 }
    ]
  },
  {
    id: 33,
    cover: '🔄',
    title: 'வாக்கிய வகைகள்',
    french: 'Les phrases affirmatives, négatives et interrogatives',
    description: 'ஒரே வாக்கியத்தை மூன்று வழிகளில் சொல்லுதல்.',
    explanation: [
      'உறுதி (affirmative): "Tu aimes le thé." — எதிர்மறை (négative): "Tu n’aimes pas le thé." — கேள்வி (interrogative): "Tu aimes le thé ?"',
      'கேள்வி கேட்க மூன்று நிலைகள்: குரல் உயர்த்தல் (Tu aimes le thé ?), Est-ce que (Est-ce que tu aimes le thé ?), இடமாற்றம் (Aimes-tu le thé ?).',
      'எழுதும்போது: புள்ளி (.), கேள்விக்குறி (?), வியப்புக்குறி (!). பிரெஞ்சில் ? ! : ; க்கு முன்னால் ஒரு இடைவெளி விடுவர்: "Ça va ?"'
    ],
    visuals: [
      {
        type: 'formula',
        title: 'ஒரு வாக்கியம் — மூன்று வடிவங்கள்',
        parts: [
          { text: 'Il parle anglais.', ta: 'உறுதி ✅' },
          { text: '→', op: true },
          { text: 'Il ne parle pas anglais.', ta: 'எதிர்மறை (négation) ❌' },
          { text: '→', op: true },
          { text: 'Est-ce qu’il parle anglais ?', ta: 'கேள்வி ❓' }
        ]
      }
    ],
    vocabulary: [
      { emoji: '✅', fr: 'Elle travaille ici.', ta: 'அவள் இங்கே வேலை செய்கிறாள்.' },
      { emoji: '❌', fr: 'Elle ne travaille pas ici.', ta: 'அவள் இங்கே வேலை செய்வதில்லை.' },
      { emoji: '❓', fr: 'Elle travaille ici ?', ta: 'அவள் இங்கே வேலை செய்கிறாளா?' },
      { emoji: '🎩', fr: 'Travaille-t-elle ici ?', ta: 'அவள் இங்கே வேலை செய்கிறாளா? (முறைசார்)' },
      { emoji: '❗', fr: 'Quelle belle journée !', ta: 'என்ன அழகான நாள்!' }
    ],
    quiz: [
      { fr: 'La forme négative de « Nous mangeons. » —', question: '"Nous mangeons." இன் எதிர்மறை (négation) —', options: ['Nous mangeons pas.', 'Nous ne mangeons pas.', 'Ne nous mangeons pas.'], answer: 1 },
      { fr: 'Laquelle est une question ?', question: 'எது கேள்வி?', options: ['Vous êtes prêts.', 'Vous n’êtes pas prêts.', 'Êtes-vous prêts ?'], answer: 2 },
      { fr: 'Pourquoi « -t- » dans « Parle-t-il » ?', question: '"Parle-t-il" இல் "-t-" ஏன்?', options: ['பிழை', 'இரண்டு உயிரெழுத்துகளுக்கு இடையே ஒலி இணைப்பு', 'கடந்த காலம்'], answer: 1 }
    ]
  },
  {
    id: 34,
    cover: '🧱',
    title: 'எளிய வாக்கிய அமைப்பு',
    french: 'La phrase simple : sujet + verbe + complément',
    description: 'பிரெஞ்சு சொல் வரிசை தமிழிலிருந்து வேறுபட்டது!',
    explanation: [
      'தமிழ்: எழுவாய் (sujet) + செயப்படுபொருள் (complément) + வினை (நான் ஆப்பிள் சாப்பிடுகிறேன்). பிரெஞ்சு: எழுவாய் + வினை + செயப்படுபொருள் (Je mange une pomme).',
      'நேரம், இடம் போன்ற கூடுதல் தகவல்கள் பெரும்பாலும் இறுதியில் அல்லது தொடக்கத்தில்: "Je mange une pomme le matin." / "Le matin, je mange une pomme."',
      'எழுவாய் (sujet) எப்போதும் தேவை! தமிழில் "சாப்பிடுகிறேன்" என்று மட்டும் சொல்லலாம்; பிரெஞ்சில் "Je mange" — "je" கட்டாயம்.'
    ],
    visuals: [
      {
        type: 'formula',
        title: 'S + V + C',
        parts: [
          { text: 'Priya', ta: 'sujet — எழுவாய்' },
          { text: '+', op: true },
          { text: 'lit', ta: 'verbe — வினை' },
          { text: '+', op: true },
          { text: 'un livre', ta: 'complément — பொருள்' },
          { text: '+', op: true },
          { text: 'le soir', ta: 'நேரம்' }
        ],
        example: { fr: 'Priya lit un livre le soir.', ta: 'பிரியா மாலையில் ஒரு புத்தகம் படிக்கிறாள்.' }
      }
    ],
    vocabulary: [
      { emoji: '🍎', fr: 'Je mange une pomme.', ta: 'நான் ஒரு ஆப்பிள் சாப்பிடுகிறேன்.' },
      { emoji: '📺', fr: 'Mon père regarde la télé.', ta: 'என் அப்பா டிவி பார்க்கிறார்.' },
      { emoji: '⚽', fr: 'Les enfants jouent au foot.', ta: 'குழந்தைகள் கால்பந்து விளையாடுகிறார்கள்.' },
      { emoji: '🎵', fr: 'Nous écoutons de la musique.', ta: 'நாங்கள் இசை கேட்கிறோம்.' },
      { emoji: '✉️', fr: 'Elle écrit une lettre à sa mère.', ta: 'அவள் தன் அம்மாவுக்கு ஒரு கடிதம் எழுதுகிறாள்.' }
    ],
    quiz: [
      { fr: 'Le bon ordre des mots —', question: 'சரியான சொல் வரிசை —', options: ['Je une pomme mange.', 'Je mange une pomme.', 'Mange je une pomme.'], answer: 1 },
      { fr: '« Je mange » — comment le dire en français ?', question: '"சாப்பிடுகிறேன்" — பிரெஞ்சில்?', options: ['Mange.', 'Je mange.', 'Mangeons.'], answer: 1 },
      { fr: '« Paul aime le chocolat » — quel est le verbe ?', question: '"Paul aime le chocolat" — வினை எது?', options: ['Paul', 'aime', 'le chocolat'], answer: 1 }
    ]
  }
];

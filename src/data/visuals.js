// Illustrations for each lesson, keyed by "LEVEL-id" (same key as progress).
// `cover` is shown on lesson cards; `visuals` are rendered by <LessonVisual>.
//
// Visual types:
//   cards     { title, items: [{ emoji, fr, ta }] }              picture-word cards
//   table     { title, headers, rows }                           text between | marks is highlighted: "parl|e", "|me| lève"
//   formula   { title, parts: [{ text, ta?, op? }], example? }   building-block diagram
//   timeline  { title, points: [{ at: 0-100, fr, ta, span?: [from, to], now? }] }
//   compare   { title, columns: [{ title, tone, items: [{ emoji?, fr, ta? }] }] }
//   clocks    { title, items: [{ h, m, fr, ta }] }               drawn clock faces
//   positions { title, items: [{ pos, fr, ta }] }                ball-and-box diagrams (sur, sous, dans...)
//   letter    { title, lines: [{ label, fr }] }                  annotated letter layout


export const lessonVisuals = {
  // ---------------- A1 ----------------
  'A1-1': {
    cover: '🔤',
    visuals: [
      {
        type: 'cards',
        title: 'உச்சரிப்புக் குறிகள் (accents)',
        items: [
          { emoji: '☕', fr: 'café — é', ta: 'காபி' },
          { emoji: '👩', fr: 'mère — è', ta: 'அம்மா' },
          { emoji: '🌳', fr: 'forêt — ê', ta: 'காடு' },
          { emoji: '🇫🇷', fr: 'français — ç', ta: 'பிரெஞ்சு' },
          { emoji: '📍', fr: 'là — à', ta: 'அங்கே' },
          { emoji: '🎄', fr: 'Noël — ë', ta: 'கிறிஸ்துமஸ்' }
        ]
      }
    ]
  },
  'A1-2': {
    cover: '👋',
    visuals: [
      {
        type: 'cards',
        title: 'எப்போது எந்த வாழ்த்து?',
        items: [
          { emoji: '☀️', fr: 'Bonjour', ta: 'காலை / பகல்' },
          { emoji: '🌆', fr: 'Bonsoir', ta: 'மாலை' },
          { emoji: '😴', fr: 'Bonne nuit', ta: 'தூங்கும் முன்' },
          { emoji: '🤙', fr: 'Salut', ta: 'நண்பர்களுக்கு' },
          { emoji: '🚶', fr: 'Au revoir', ta: 'விடைபெறும்போது' },
          { emoji: '🙏', fr: 'Merci', ta: 'நன்றி' }
        ]
      }
    ]
  },
  'A1-3': {
    cover: '🙋',
    visuals: [
      {
        type: 'cards',
        title: 'உங்களை அறிமுகப்படுத்துங்கள்',
        items: [
          { emoji: '📛', fr: 'Je m’appelle...', ta: 'பெயர்' },
          { emoji: '🎂', fr: 'J’ai ... ans', ta: 'வயது' },
          { emoji: '🇮🇳', fr: 'Je viens d’Inde', ta: 'நாடு' },
          { emoji: '🏙️', fr: 'J’habite à...', ta: 'ஊர்' },
          { emoji: '🎓', fr: 'Je suis étudiant(e)', ta: 'தொழில்' },
          { emoji: '🤝', fr: 'Enchanté(e) !', ta: 'மகிழ்ச்சி!' }
        ]
      }
    ]
  },
  'A1-4': {
    cover: '🔢',
    visuals: [
      {
        type: 'cards',
        title: '1 முதல் 6 வரை',
        items: [
          { emoji: '1️⃣', fr: 'un', ta: 'ஒன்று' },
          { emoji: '2️⃣', fr: 'deux', ta: 'இரண்டு' },
          { emoji: '3️⃣', fr: 'trois', ta: 'மூன்று' },
          { emoji: '4️⃣', fr: 'quatre', ta: 'நான்கு' },
          { emoji: '5️⃣', fr: 'cinq', ta: 'ஐந்து' },
          { emoji: '6️⃣', fr: 'six', ta: 'ஆறு' }
        ]
      },
      {
        type: 'formula',
        title: '80 ஐ பிரெஞ்சுக்காரர்கள் எப்படிக் கணக்கிடுகிறார்கள்?',
        parts: [
          { text: 'quatre', ta: '4' },
          { text: '×', op: true },
          { text: 'vingt', ta: '20' },
          { text: '=', op: true },
          { text: 'quatre-vingts', ta: '80' }
        ]
      }
    ]
  },
  'A1-5': {
    cover: '👥',
    visuals: [
      {
        type: 'cards',
        title: 'யார் யார்?',
        items: [
          { emoji: '🙋', fr: 'je', ta: 'நான்' },
          { emoji: '👉', fr: 'tu', ta: 'நீ' },
          { emoji: '👨', fr: 'il', ta: 'அவன்' },
          { emoji: '👩', fr: 'elle', ta: 'அவள்' },
          { emoji: '🙋‍♂️🙋‍♀️', fr: 'nous', ta: 'நாங்கள்' },
          { emoji: '🫵', fr: 'vous', ta: 'நீங்கள்' },
          { emoji: '👨‍👦', fr: 'ils', ta: 'அவர்கள் (ஆண்/கலப்பு)' },
          { emoji: '👩‍👧', fr: 'elles', ta: 'அவர்கள் (பெண்கள்)' }
        ]
      }
    ]
  },
  'A1-6': {
    cover: '⚖️',
    visuals: [
      {
        type: 'table',
        title: 'être மற்றும் avoir — நிகழ்காலம்',
        headers: ['', 'être (இருத்தல்)', 'avoir (வைத்திருத்தல்)'],
        rows: [
          ['je / j’', 'suis', 'ai'],
          ['tu', 'es', 'as'],
          ['il / elle', 'est', 'a'],
          ['nous', 'sommes', 'avons'],
          ['vous', 'êtes', 'avez'],
          ['ils / elles', 'sont', 'ont']
        ]
      }
    ]
  },
  'A1-7': {
    cover: '📘',
    visuals: [
      {
        type: 'compare',
        title: 'ஆண்பால் அல்லது பெண்பால்?',
        columns: [
          {
            title: 'Masculin — le / un',
            tone: 'blue',
            items: [
              { emoji: '📘', fr: 'un livre', ta: 'புத்தகம்' },
              { emoji: '☀️', fr: 'le soleil', ta: 'சூரியன்' },
              { emoji: '🐱', fr: 'un chat', ta: 'பூனை' },
              { emoji: '🚆', fr: 'le train', ta: 'ரயில்' }
            ]
          },
          {
            title: 'Féminin — la / une',
            tone: 'pink',
            items: [
              { emoji: '🏠', fr: 'une maison', ta: 'வீடு' },
              { emoji: '🌙', fr: 'la lune', ta: 'நிலா' },
              { emoji: '🚗', fr: 'une voiture', ta: 'கார்' },
              { emoji: '🍎', fr: 'la pomme', ta: 'ஆப்பிள்' }
            ]
          }
        ]
      }
    ]
  },
  'A1-8': {
    cover: '🗣️',
    visuals: [
      {
        type: 'table',
        title: 'parler — "-er" வினைச்சொல் முடிவுகள்',
        headers: ['', 'parler', 'aimer'],
        rows: [
          ['je / j’', 'parl|e', 'aim|e'],
          ['tu', 'parl|es', 'aim|es'],
          ['il / elle', 'parl|e', 'aim|e'],
          ['nous', 'parl|ons', 'aim|ons'],
          ['vous', 'parl|ez', 'aim|ez'],
          ['ils / elles', 'parl|ent', 'aim|ent']
        ]
      }
    ]
  },
  'A1-9': {
    cover: '👨‍👩‍👧‍👦',
    visuals: [
      {
        type: 'cards',
        title: 'என் குடும்பம்',
        items: [
          { emoji: '👨', fr: 'le père', ta: 'அப்பா' },
          { emoji: '👩', fr: 'la mère', ta: 'அம்மா' },
          { emoji: '👦', fr: 'le frère', ta: 'சகோதரன்' },
          { emoji: '👧', fr: 'la sœur', ta: 'சகோதரி' },
          { emoji: '👴', fr: 'le grand-père', ta: 'தாத்தா' },
          { emoji: '👵', fr: 'la grand-mère', ta: 'பாட்டி' }
        ]
      },
      {
        type: 'table',
        title: 'உடைமைச் சொற்கள்',
        headers: ['', 'ஆண்பால்', 'பெண்பால்', 'பன்மை'],
        rows: [
          ['என் (my)', 'mon', 'ma', 'mes'],
          ['உன் (your)', 'ton', 'ta', 'tes'],
          ['அவன்/அவள் (his/her)', 'son', 'sa', 'ses']
        ]
      }
    ]
  },
  'A1-10': {
    cover: '🎨',
    visuals: [
      {
        type: 'cards',
        title: 'நிறங்கள்',
        items: [
          { emoji: '🔴', fr: 'rouge', ta: 'சிவப்பு' },
          { emoji: '🔵', fr: 'bleu / bleue', ta: 'நீலம்' },
          { emoji: '🟢', fr: 'vert / verte', ta: 'பச்சை' },
          { emoji: '🟡', fr: 'jaune', ta: 'மஞ்சள்' },
          { emoji: '⚫', fr: 'noir / noire', ta: 'கருப்பு' },
          { emoji: '⚪', fr: 'blanc / blanche', ta: 'வெள்ளை' }
        ]
      },
      {
        type: 'cards',
        title: 'உடைகள்',
        items: [
          { emoji: '👔', fr: 'une chemise', ta: 'சட்டை' },
          { emoji: '👖', fr: 'un pantalon', ta: 'கால்சட்டை' },
          { emoji: '👗', fr: 'une robe', ta: 'உடை' },
          { emoji: '👟', fr: 'des chaussures', ta: 'காலணிகள்' }
        ]
      }
    ]
  },
  'A1-11': {
    cover: '🍽️',
    visuals: [
      {
        type: 'cards',
        title: 'உணவுப் பொருட்கள்',
        items: [
          { emoji: '🥖', fr: 'le pain', ta: 'ரொட்டி' },
          { emoji: '🍚', fr: 'le riz', ta: 'சோறு' },
          { emoji: '🍗', fr: 'le poulet', ta: 'கோழி' },
          { emoji: '🐟', fr: 'le poisson', ta: 'மீன்' },
          { emoji: '🥦', fr: 'les légumes', ta: 'காய்கறிகள்' },
          { emoji: '🍎', fr: 'les fruits', ta: 'பழங்கள்' },
          { emoji: '💧', fr: 'l’eau', ta: 'தண்ணீர்' },
          { emoji: '🍵', fr: 'le thé', ta: 'தேநீர்' }
        ]
      }
    ]
  },
  'A1-12': {
    cover: '🕒',
    visuals: [
      {
        type: 'clocks',
        title: 'Quelle heure est-il ?',
        items: [
          { h: 8, m: 0, fr: 'huit heures', ta: '8:00' },
          { h: 9, m: 15, fr: 'neuf heures et quart', ta: '9:15' },
          { h: 10, m: 30, fr: 'dix heures et demie', ta: '10:30' },
          { h: 11, m: 45, fr: 'midi moins le quart', ta: '11:45' }
        ]
      }
    ]
  },
  'A1-13': {
    cover: '❓',
    visuals: [
      {
        type: 'formula',
        title: 'எதிர்மறை வாக்கியம்',
        parts: [
          { text: 'Je' },
          { text: 'ne', ta: 'எதிர்மறை 1' },
          { text: 'parle', ta: 'வினைச்சொல்' },
          { text: 'pas', ta: 'எதிர்மறை 2' },
          { text: 'anglais.' }
        ],
        example: { fr: 'Je ne parle pas anglais.', ta: 'நான் ஆங்கிலம் பேசுவதில்லை.' }
      },
      {
        type: 'cards',
        title: 'கேள்விச் சொற்கள்',
        items: [
          { emoji: '👤', fr: 'qui ?', ta: 'யார்?' },
          { emoji: '📦', fr: 'quoi ?', ta: 'என்ன?' },
          { emoji: '📍', fr: 'où ?', ta: 'எங்கே?' },
          { emoji: '📅', fr: 'quand ?', ta: 'எப்போது?' },
          { emoji: '🛠️', fr: 'comment ?', ta: 'எப்படி?' },
          { emoji: '🤔', fr: 'pourquoi ?', ta: 'ஏன்?' },
          { emoji: '💰', fr: 'combien ?', ta: 'எவ்வளவு?' }
        ]
      }
    ]
  },

  // ---------------- A2 ----------------
  'A2-1': {
    cover: '⏪',
    visuals: [
      {
        type: 'formula',
        title: 'Passé composé அமைப்பு',
        parts: [
          { text: 'sujet', ta: 'எழுவாய்' },
          { text: '+', op: true },
          { text: 'avoir / être', ta: 'நிகழ்காலம்' },
          { text: '+', op: true },
          { text: 'participe passé', ta: 'mangé, allé...' }
        ],
        example: { fr: 'Hier, j’ai mangé une pizza.', ta: 'நேற்று நான் பீட்சா சாப்பிட்டேன்.' }
      },
      {
        type: 'timeline',
        title: 'முடிந்த செயல்',
        points: [
          { at: 30, fr: 'J’ai mangé', ta: 'நேற்று (முடிந்தது)' },
          { at: 80, fr: 'maintenant', ta: 'இப்போது', now: true }
        ]
      }
    ]
  },
  'A2-2': {
    cover: '🍴',
    visuals: [
      {
        type: 'cards',
        title: 'உணவகத்தில்',
        items: [
          { emoji: '📋', fr: 'la carte', ta: 'மெனு' },
          { emoji: '☕', fr: 'un café', ta: 'காபி' },
          { emoji: '🥐', fr: 'un croissant', ta: 'குரோசான்' },
          { emoji: '🧃', fr: 'un jus d’orange', ta: 'ஆரஞ்சுச் சாறு' },
          { emoji: '💧', fr: 'une carafe d’eau', ta: 'தண்ணீர்க் குடுவை' },
          { emoji: '🧾', fr: 'l’addition', ta: 'பில்' }
        ]
      },
      {
        type: 'compare',
        title: 'பகுதிக் கட்டுரைகள் (partitif)',
        columns: [
          { title: 'du (ஆண்பால்)', tone: 'blue', items: [{ emoji: '🥖', fr: 'du pain' }, { emoji: '🍚', fr: 'du riz' }] },
          { title: 'de la (பெண்பால்)', tone: 'pink', items: [{ emoji: '🍰', fr: 'de la tarte' }, { emoji: '🥩', fr: 'de la viande' }] },
          { title: 'de l’ (உயிரெழுத்து)', tone: 'green', items: [{ emoji: '💧', fr: 'de l’eau' }, { emoji: '🫒', fr: 'de l’huile' }] }
        ]
      }
    ]
  },
  'A2-3': {
    cover: '🧭',
    visuals: [
      {
        type: 'cards',
        title: 'திசைகள்',
        items: [
          { emoji: '⬅️', fr: 'à gauche', ta: 'இடது' },
          { emoji: '➡️', fr: 'à droite', ta: 'வலது' },
          { emoji: '⬆️', fr: 'tout droit', ta: 'நேராக' },
          { emoji: '↩️', fr: 'faire demi-tour', ta: 'திரும்பி வருதல்' },
          { emoji: '🚦', fr: 'au feu', ta: 'சிக்னலில்' },
          { emoji: '🔄', fr: 'au rond-point', ta: 'ரவுண்டானாவில்' }
        ]
      }
    ]
  },
  'A2-4': {
    cover: '⏰',
    visuals: [
      {
        type: 'timeline',
        title: 'என் நாள்',
        points: [
          { at: 8, fr: '6h — je me réveille', ta: 'விழித்தல்' },
          { at: 32, fr: '7h — je me douche', ta: 'குளித்தல்' },
          { at: 56, fr: '8h — je m’habille', ta: 'உடை அணிதல்' },
          { at: 90, fr: '22h — je me couche', ta: 'தூங்குதல்' }
        ]
      },
      {
        type: 'table',
        title: 'se lever — பிரதிபலிப்புச் சுட்டுப்பெயர்கள்',
        headers: ['', 'se lever'],
        rows: [
          ['je', '|me| lève'],
          ['tu', '|te| lèves'],
          ['il / elle', '|se| lève'],
          ['nous', '|nous| levons'],
          ['vous', '|vous| levez'],
          ['ils / elles', '|se| lèvent']
        ]
      }
    ]
  },
  'A2-5': {
    cover: '🔜',
    visuals: [
      {
        type: 'formula',
        title: 'Futur proche',
        parts: [
          { text: 'aller', ta: 'je vais, tu vas...' },
          { text: '+', op: true },
          { text: 'infinitif', ta: 'partir, manger...' }
        ],
        example: { fr: 'Demain, je vais partir.', ta: 'நாளை நான் கிளம்பப் போகிறேன்.' }
      },
      {
        type: 'timeline',
        title: 'விரைவில் நடக்கப்போவது',
        points: [
          { at: 25, fr: 'maintenant', ta: 'இப்போது', now: true },
          { at: 70, fr: 'Je vais partir', ta: 'நாளை' }
        ]
      }
    ]
  },
  'A2-6': {
    cover: '🛒',
    visuals: [
      {
        type: 'cards',
        title: 'அளவுகள் + de',
        items: [
          { emoji: '🍎', fr: 'un kilo de pommes', ta: 'ஒரு கிலோ ஆப்பிள்' },
          { emoji: '🥛', fr: 'une bouteille de lait', ta: 'ஒரு பாட்டில் பால்' },
          { emoji: '🥚', fr: 'une douzaine d’œufs', ta: 'ஒரு டஜன் முட்டை' },
          { emoji: '🧀', fr: 'un morceau de fromage', ta: 'ஒரு துண்டு பாலாடைக்கட்டி' },
          { emoji: '🏷️', fr: 'le prix', ta: 'விலை' },
          { emoji: '💳', fr: 'payer par carte', ta: 'கார்டில் செலுத்துதல்' }
        ]
      }
    ]
  },
  'A2-7': {
    cover: '🩺',
    visuals: [
      {
        type: 'cards',
        title: 'J’ai mal...',
        items: [
          { emoji: '🤕', fr: 'à la tête', ta: 'தலைவலி' },
          { emoji: '🤢', fr: 'au ventre', ta: 'வயிற்றுவலி' },
          { emoji: '🦷', fr: 'aux dents', ta: 'பல்வலி' },
          { emoji: '🗣️', fr: 'à la gorge', ta: 'தொண்டைவலி' },
          { emoji: '👂', fr: 'à l’oreille', ta: 'காதுவலி' },
          { emoji: '🦵', fr: 'à la jambe', ta: 'கால்வலி' }
        ]
      },
      {
        type: 'formula',
        title: 'à + கட்டுரை இணைவு',
        parts: [
          { text: 'à + le', ta: 'ஆண்பால்' },
          { text: '=', op: true },
          { text: 'au' },
          { text: '·', op: true },
          { text: 'à + les', ta: 'பன்மை' },
          { text: '=', op: true },
          { text: 'aux' }
        ]
      }
    ]
  },
  'A2-8': {
    cover: '🏠',
    visuals: [
      {
        type: 'cards',
        title: 'வீட்டின் அறைகள்',
        items: [
          { emoji: '🍳', fr: 'la cuisine', ta: 'சமையலறை' },
          { emoji: '🛏️', fr: 'la chambre', ta: 'படுக்கையறை' },
          { emoji: '🛋️', fr: 'le salon', ta: 'வரவேற்பறை' },
          { emoji: '🛁', fr: 'la salle de bains', ta: 'குளியலறை' },
          { emoji: '🚪', fr: 'la porte', ta: 'கதவு' },
          { emoji: '🪟', fr: 'la fenêtre', ta: 'ஜன்னல்' }
        ]
      },
      {
        type: 'positions',
        title: 'பந்து எங்கே இருக்கிறது?',
        items: [
          { pos: 'sur', fr: 'sur la boîte', ta: 'மேலே' },
          { pos: 'sous', fr: 'sous la boîte', ta: 'கீழே' },
          { pos: 'dans', fr: 'dans la boîte', ta: 'உள்ளே' },
          { pos: 'devant', fr: 'devant la boîte', ta: 'முன்னால்' },
          { pos: 'derriere', fr: 'derrière la boîte', ta: 'பின்னால்' },
          { pos: 'cote', fr: 'à côté de la boîte', ta: 'அருகில்' }
        ]
      }
    ]
  },
  'A2-9': {
    cover: '🎯',
    visuals: [
      {
        type: 'formula',
        title: 'பெயர்ச்சொல் → சுட்டுப்பெயர் (வினைக்கு முன்)',
        parts: [
          { text: 'Je regarde la télé', ta: 'நான் டிவி பார்க்கிறேன்' },
          { text: '→', op: true },
          { text: 'Je la regarde', ta: 'நான் அதைப் பார்க்கிறேன்' }
        ]
      },
      {
        type: 'compare',
        title: 'COD அல்லது COI?',
        columns: [
          {
            title: 'COD (நேரடி)',
            tone: 'blue',
            items: [
              { fr: 'le', ta: 'அவனை / அதை (ஆண்)' },
              { fr: 'la', ta: 'அவளை / அதை (பெண்)' },
              { fr: 'les', ta: 'அவர்களை' }
            ]
          },
          {
            title: 'COI (à + நபர்)',
            tone: 'green',
            items: [
              { fr: 'lui', ta: 'அவனுக்கு / அவளுக்கு' },
              { fr: 'leur', ta: 'அவர்களுக்கு' }
            ]
          }
        ]
      }
    ]
  },
  'A2-10': {
    cover: '📊',
    visuals: [
      {
        type: 'cards',
        title: 'ஒப்பீட்டு வகைகள்',
        items: [
          { emoji: '📈', fr: 'plus ... que', ta: 'அதிகம் (+)' },
          { emoji: '📉', fr: 'moins ... que', ta: 'குறைவு (−)' },
          { emoji: '🟰', fr: 'aussi ... que', ta: 'சமம் (=)' },
          { emoji: '🏆', fr: 'le meilleur', ta: 'மிகச் சிறந்தது' }
        ]
      },
      {
        type: 'compare',
        title: 'bon அல்லது bien?',
        columns: [
          { title: 'bon → meilleur', tone: 'blue', items: [{ emoji: '🍰', fr: 'un meilleur gâteau', ta: 'சிறந்த கேக் (பெயரடை)' }] },
          { title: 'bien → mieux', tone: 'green', items: [{ emoji: '🎤', fr: 'elle chante mieux', ta: 'சிறப்பாகப் பாடுகிறாள் (வினையடை)' }] }
        ]
      }
    ]
  },
  'A2-11': {
    cover: '✈️',
    visuals: [
      {
        type: 'compare',
        title: 'en அல்லது à?',
        columns: [
          {
            title: 'en (உள்ளே அமர்ந்து)',
            tone: 'blue',
            items: [
              { emoji: '🚆', fr: 'en train' },
              { emoji: '🚗', fr: 'en voiture' },
              { emoji: '✈️', fr: 'en avion' },
              { emoji: '🚌', fr: 'en bus' }
            ]
          },
          {
            title: 'à (மேலே / நடந்து)',
            tone: 'green',
            items: [
              { emoji: '🚲', fr: 'à vélo' },
              { emoji: '🏍️', fr: 'à moto' },
              { emoji: '🚶', fr: 'à pied' }
            ]
          }
        ]
      },
      {
        type: 'compare',
        title: 'நாடுகளும் நகரங்களும்',
        columns: [
          { title: 'en (பெண்பால்)', tone: 'pink', items: [{ emoji: '🇫🇷', fr: 'en France' }, { emoji: '🇮🇳', fr: 'en Inde' }] },
          { title: 'au (ஆண்பால்)', tone: 'blue', items: [{ emoji: '🇨🇦', fr: 'au Canada' }, { emoji: '🇱🇰', fr: 'au Sri Lanka' }] },
          { title: 'aux (பன்மை)', tone: 'green', items: [{ emoji: '🇺🇸', fr: 'aux États-Unis' }] },
          { title: 'à (நகரம்)', tone: 'orange', items: [{ emoji: '🗼', fr: 'à Paris' }, { emoji: '🏙️', fr: 'à Chennai' }] }
        ]
      }
    ]
  },

  // ---------------- B1 ----------------
  'B1-1': {
    cover: '⏳',
    visuals: [
      {
        type: 'timeline',
        title: 'பின்னணி (imparfait) + நிகழ்வு (passé composé)',
        points: [
          { at: 50, span: [10, 85], fr: 'Je lisais...', ta: 'நீண்ட செயல் — imparfait' },
          { at: 55, fr: 'le téléphone a sonné', ta: 'ஒரு நிகழ்வு — passé composé' },
          { at: 95, fr: 'maintenant', ta: 'இப்போது', now: true }
        ]
      }
    ]
  },
  'B1-2': {
    cover: '💬',
    visuals: [
      {
        type: 'cards',
        title: 'உங்கள் கருத்து என்ன?',
        items: [
          { emoji: '👍', fr: 'Je suis d’accord', ta: 'உடன்படுகிறேன்' },
          { emoji: '👎', fr: 'Je ne suis pas d’accord', ta: 'உடன்படவில்லை' },
          { emoji: '🤔', fr: 'À mon avis...', ta: 'என் கருத்தில்' },
          { emoji: '🤷', fr: 'Ça dépend', ta: 'பொறுத்தது' },
          { emoji: '💯', fr: 'Absolument !', ta: 'நிச்சயமாக!' },
          { emoji: '⚖️', fr: 'D’un côté... de l’autre...', ta: 'ஒரு பக்கம்... மறு பக்கம்' }
        ]
      }
    ]
  },
  'B1-3': {
    cover: '🔮',
    visuals: [
      {
        type: 'table',
        title: 'Futur simple முடிவுகள்',
        headers: ['', 'parler', 'être', 'aller'],
        rows: [
          ['je / j’', 'parler|ai', 'ser|ai', 'ir|ai'],
          ['tu', 'parler|as', 'ser|as', 'ir|as'],
          ['il / elle', 'parler|a', 'ser|a', 'ir|a'],
          ['nous', 'parler|ons', 'ser|ons', 'ir|ons'],
          ['vous', 'parler|ez', 'ser|ez', 'ir|ez'],
          ['ils / elles', 'parler|ont', 'ser|ont', 'ir|ont']
        ]
      }
    ]
  },
  'B1-4': {
    cover: '🔗',
    visuals: [
      {
        type: 'cards',
        title: 'எந்தச் சுட்டுப்பெயர்?',
        items: [
          { emoji: '👤', fr: 'qui', ta: 'எழுவாய் — l’homme qui parle' },
          { emoji: '📦', fr: 'que', ta: 'பொருள் — le livre que je lis' },
          { emoji: '📍', fr: 'où', ta: 'இடம்/நேரம் — la ville où j’habite' },
          { emoji: '🗨️', fr: 'dont', ta: 'de + ... — le film dont je parle' }
        ]
      }
    ]
  },
  'B1-5': {
    cover: '💼',
    visuals: [
      {
        type: 'cards',
        title: 'வேலை உலகம்',
        items: [
          { emoji: '📄', fr: 'un CV', ta: 'சுயவிவரம்' },
          { emoji: '✉️', fr: 'une lettre de motivation', ta: 'விண்ணப்பக் கடிதம்' },
          { emoji: '🤝', fr: 'un entretien', ta: 'நேர்காணல்' },
          { emoji: '🏢', fr: 'l’entreprise', ta: 'நிறுவனம்' },
          { emoji: '🎯', fr: 'les compétences', ta: 'திறமைகள்' },
          { emoji: '💰', fr: 'le salaire', ta: 'சம்பளம்' }
        ]
      }
    ]
  },
  'B1-6': {
    cover: '🙏',
    visuals: [
      {
        type: 'table',
        title: 'Conditionnel = futur அடிப்படை + imparfait முடிவுகள்',
        headers: ['', 'vouloir', 'pouvoir', 'devoir'],
        rows: [
          ['je', 'voudr|ais', 'pourr|ais', 'devr|ais'],
          ['tu', 'voudr|ais', 'pourr|ais', 'devr|ais'],
          ['il / elle', 'voudr|ait', 'pourr|ait', 'devr|ait'],
          ['nous', 'voudr|ions', 'pourr|ions', 'devr|ions'],
          ['vous', 'voudr|iez', 'pourr|iez', 'devr|iez'],
          ['ils / elles', 'voudr|aient', 'pourr|aient', 'devr|aient']
        ]
      }
    ]
  },
  'B1-7': {
    cover: '⏮️',
    visuals: [
      {
        type: 'timeline',
        title: 'முதலில் நடந்தது எது?',
        points: [
          { at: 20, fr: 'le film avait commencé', ta: '① plus-que-parfait' },
          { at: 55, fr: 'je suis arrivé', ta: '② passé composé' },
          { at: 92, fr: 'maintenant', ta: 'இப்போது', now: true }
        ]
      }
    ]
  },
  'B1-8': {
    cover: '📍',
    visuals: [
      {
        type: 'compare',
        title: 'y அல்லது en?',
        columns: [
          {
            title: 'y = இடம் / à + பொருள்',
            tone: 'blue',
            items: [
              { emoji: '🗼', fr: 'Je vais à Paris → J’y vais' },
              { emoji: '📝', fr: 'Je pense à l’examen → J’y pense' }
            ]
          },
          {
            title: 'en = de + பெயர் / அளவு',
            tone: 'green',
            items: [
              { emoji: '🍚', fr: 'Je mange du riz → J’en mange' },
              { emoji: '👦👦', fr: 'J’ai deux frères → J’en ai deux' }
            ]
          }
        ]
      }
    ]
  },
  'B1-9': {
    cover: '😊',
    visuals: [
      {
        type: 'cards',
        title: 'உணர்வுகள்',
        items: [
          { emoji: '😊', fr: 'heureux / heureuse', ta: 'மகிழ்ச்சி' },
          { emoji: '🤩', fr: 'ravi(e)', ta: 'மிக்க மகிழ்ச்சி' },
          { emoji: '😢', fr: 'triste', ta: 'சோகம்' },
          { emoji: '😠', fr: 'en colère', ta: 'கோபம்' },
          { emoji: '😨', fr: 'avoir peur', ta: 'பயம்' },
          { emoji: '😞', fr: 'déçu(e)', ta: 'ஏமாற்றம்' },
          { emoji: '😟', fr: 'inquiet / inquiète', ta: 'கவலை' },
          { emoji: '😒', fr: 'en avoir marre', ta: 'சலிப்பு' }
        ]
      }
    ]
  },
  'B1-10': {
    cover: '📰',
    visuals: [
      {
        type: 'cards',
        title: 'ஊடகங்கள்',
        items: [
          { emoji: '📰', fr: 'un journal', ta: 'செய்தித்தாள்' },
          { emoji: '📺', fr: 'le journal télévisé', ta: 'தொலைக்காட்சிச் செய்தி' },
          { emoji: '📱', fr: 'les réseaux sociaux', ta: 'சமூக ஊடகங்கள்' },
          { emoji: '🎙️', fr: 'un(e) journaliste', ta: 'பத்திரிகையாளர்' },
          { emoji: '🔍', fr: 'vérifier ses sources', ta: 'ஆதாரம் சரிபார்த்தல்' },
          { emoji: '⚠️', fr: 'une fausse information', ta: 'பொய்ச் செய்தி' }
        ]
      }
    ]
  },

  // ---------------- B2 ----------------
  'B2-1': {
    cover: '🌈',
    visuals: [
      {
        type: 'formula',
        title: 'Subjonctif எப்போது?',
        parts: [
          { text: 'Il faut / Je veux / Je suis content', ta: 'கட்டாயம் / விருப்பம் / உணர்வு' },
          { text: '+', op: true },
          { text: 'que', ta: 'என்று' },
          { text: '+', op: true },
          { text: 'subjonctif', ta: 'tu viennes, il soit...' }
        ],
        example: { fr: 'Il faut que tu viennes.', ta: 'நீ வர வேண்டும்.' }
      },
      {
        type: 'table',
        title: 'ஒழுங்கற்ற subjonctif',
        headers: ['', 'être', 'avoir', 'faire'],
        rows: [
          ['que je / j’', 'sois', 'aie', 'fasse'],
          ['que tu', 'sois', 'aies', 'fasses'],
          ['qu’il / elle', 'soit', 'ait', 'fasse'],
          ['que nous', 'soyons', 'ayons', 'fassions'],
          ['que vous', 'soyez', 'ayez', 'fassiez'],
          ['qu’ils / elles', 'soient', 'aient', 'fassent']
        ]
      }
    ]
  },
  'B2-2': {
    cover: '🤔',
    visuals: [
      {
        type: 'compare',
        title: '"si" வாக்கியங்களின் மூன்று வகைகள்',
        columns: [
          { title: 'உண்மை', tone: 'green', items: [{ fr: 'si + présent → futur', ta: 'Si tu viens, on ira.' }] },
          { title: 'கற்பனை (இப்போது)', tone: 'blue', items: [{ fr: 'si + imparfait → conditionnel', ta: 'Si j’étais riche, je voyagerais.' }] },
          { title: 'கற்பனை (கடந்தது)', tone: 'pink', items: [{ fr: 'si + plus-que-parfait → cond. passé', ta: 'Si j’avais su, je serais venu.' }] }
        ]
      }
    ]
  },
  'B2-3': {
    cover: '🔁',
    visuals: [
      {
        type: 'formula',
        title: 'செய்வினை → செயப்பாட்டு வினை',
        parts: [
          { text: 'Le chef prépare le repas', ta: 'செய்வினை' },
          { text: '→', op: true },
          { text: 'Le repas est préparé par le chef', ta: 'செயப்பாட்டு வினை' }
        ]
      },
      {
        type: 'formula',
        title: 'அமைப்பு',
        parts: [
          { text: 'être', ta: 'எந்தக் காலத்திலும்' },
          { text: '+', op: true },
          { text: 'participe passé', ta: 'பால்/எண் இணக்கம்' },
          { text: '+', op: true },
          { text: 'par + செய்பவர்', ta: 'விருப்பத்தேர்வு' }
        ]
      }
    ]
  },
  'B2-4': {
    cover: '🧩',
    visuals: [
      {
        type: 'compare',
        title: 'இணைப்புச் சொற்களின் வகைகள்',
        columns: [
          { title: 'காரணம்', tone: 'blue', items: [{ fr: 'parce que' }, { fr: 'car' }, { fr: 'grâce à' }, { fr: 'à cause de' }] },
          { title: 'விளைவு', tone: 'green', items: [{ fr: 'donc' }, { fr: 'c’est pourquoi' }, { fr: 'par conséquent' }] },
          { title: 'எதிர்மறை', tone: 'pink', items: [{ fr: 'mais' }, { fr: 'cependant' }, { fr: 'en revanche' }, { fr: 'alors que' }] }
        ]
      }
    ]
  },
  'B2-5': {
    cover: '📢',
    visuals: [
      {
        type: 'formula',
        title: 'நேர் பேச்சு → அறிவிப்புப் பேச்சு',
        parts: [
          { text: 'Il a dit : « Je suis fatigué. »', ta: 'நேர் பேச்சு' },
          { text: '→', op: true },
          { text: 'Il a dit qu’il était fatigué.', ta: 'அறிவிப்புப் பேச்சு' }
        ]
      },
      {
        type: 'table',
        title: 'காலங்கள் எப்படி மாறுகின்றன',
        headers: ['நேர் பேச்சு', 'அறிவிப்புப் பேச்சு'],
        rows: [
          ['présent — je suis', 'imparfait — il était'],
          ['passé composé — j’ai fini', 'plus-que-parfait — il avait fini'],
          ['futur — je partirai', 'conditionnel — il partirait']
        ]
      }
    ]
  },
  'B2-6': {
    cover: '🎧',
    visuals: [
      {
        type: 'formula',
        title: 'Gérondif உருவாக்கம்',
        parts: [
          { text: 'nous parlons', ta: 'nous வடிவம்' },
          { text: '→', op: true },
          { text: 'parl-', ta: '-ons நீக்கு' },
          { text: '→', op: true },
          { text: 'en parlant', ta: 'en + -ant' }
        ]
      },
      {
        type: 'cards',
        title: 'ஒரே நேரத்தில் இரண்டு செயல்கள்',
        items: [
          { emoji: '🎧', fr: 'en écoutant', ta: 'கேட்டுக்கொண்டே' },
          { emoji: '🚶', fr: 'en marchant', ta: 'நடந்துகொண்டே' },
          { emoji: '🍽️', fr: 'en mangeant', ta: 'சாப்பிட்டுக்கொண்டே' },
          { emoji: '⏳', fr: 'en attendant', ta: 'காத்திருக்கும்போது' }
        ]
      }
    ]
  },
  'B2-7': {
    cover: '🏛️',
    visuals: [
      {
        type: 'formula',
        title: 'வாதக் கட்டுரையின் அமைப்பு',
        parts: [
          { text: 'Introduction', ta: 'Tout d’abord...' },
          { text: '→', op: true },
          { text: 'Arguments', ta: 'De plus, En outre...' },
          { text: '→', op: true },
          { text: 'Contre-arguments', ta: 'Néanmoins...' },
          { text: '→', op: true },
          { text: 'Conclusion', ta: 'En conclusion...' }
        ]
      }
    ]
  },
  'B2-8': {
    cover: '🐰',
    visuals: [
      {
        type: 'cards',
        title: 'படத்துடன் மரபுத்தொடர்கள்',
        items: [
          { emoji: '🐰', fr: 'poser un lapin', ta: 'வராமல் ஏமாற்றுதல்' },
          { emoji: '👀', fr: 'coûter les yeux de la tête', ta: 'மிக அதிக விலை' },
          { emoji: '🌧️', fr: 'il pleut des cordes', ta: 'கனமழை' },
          { emoji: '😔', fr: 'avoir le cafard', ta: 'மனச்சோர்வு' },
          { emoji: '✋', fr: 'avoir un poil dans la main', ta: 'சோம்பேறித்தனம்' },
          { emoji: '🌊', fr: 'ce n’est pas la mer à boire', ta: 'அவ்வளவு கடினமல்ல' }
        ]
      }
    ]
  },
  'B2-9': {
    cover: '🌂',
    visuals: [
      {
        type: 'compare',
        title: 'எதைத் தொடர்ந்து என்ன வரும்?',
        columns: [
          { title: '+ subjonctif', tone: 'pink', items: [{ fr: 'bien que' }, { fr: 'quoique' }] },
          { title: '+ nom', tone: 'blue', items: [{ fr: 'malgré' }] },
          { title: '+ indicatif', tone: 'green', items: [{ fr: 'même si' }] },
          { title: '+ infinitif', tone: 'orange', items: [{ fr: 'avoir beau' }] }
        ]
      }
    ]
  },
  'B2-10': {
    cover: '✉️',
    visuals: [
      {
        type: 'letter',
        title: 'முறைசார் கடிதத்தின் அமைப்பு',
        lines: [
          { label: 'அனுப்புநர்', fr: 'Priya Kumar — 12 rue de la Paix, 75002 Paris' },
          { label: 'இடம், தேதி', fr: 'Paris, le 19 novembre 2026' },
          { label: 'பொருள்', fr: 'Objet : Demande d’inscription' },
          { label: 'தொடக்கம்', fr: 'Madame, Monsieur,' },
          { label: 'நோக்கம்', fr: 'Je vous écris afin de m’inscrire au cours de français.' },
          { label: 'வேண்டுகோள்', fr: 'Je vous serais reconnaissante de m’envoyer le formulaire.' },
          { label: 'முடிவு', fr: 'Dans l’attente de votre réponse, veuillez agréer, Madame, Monsieur, mes salutations distinguées.' },
          { label: 'கையொப்பம்', fr: 'Priya Kumar' }
        ]
      }
    ]
  }
};

// Programme lessons (src/data/content/) carry their own `cover` and `visuals`;
// the original 44 lessons use the map above. `lesson` is the lesson object itself, so this file
// does not import the lesson data (which would pull every level into the same bundle).
export function getLessonVisuals(level, lesson) {
  const mapped = lesson ? lessonVisuals[`${level}-${lesson.id}`] : undefined;
  if (mapped) return mapped;
  return { cover: lesson?.cover ?? '📖', visuals: lesson?.visuals ?? [] };
}

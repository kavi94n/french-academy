// Lesson content for every level.
// Each lesson: explanation (Tamil), vocabulary (French → Tamil), quiz (answer = index of the correct option).

const A1 = [
  {
    id: 1,
    title: 'பிரெஞ்சு எழுத்துக்கள்',
    french: "L'alphabet français",
    description: 'பிரெஞ்சு எழுத்துக்கள் மற்றும் அவற்றின் உச்சரிப்பு.',
    explanation: [
      'பிரெஞ்சு மொழியில் ஆங்கிலத்தைப் போலவே 26 எழுத்துக்கள் உள்ளன, ஆனால் உச்சரிப்பு வேறுபடும்.',
      'சொல்லின் கடைசியில் வரும் மெய்யெழுத்துக்கள் (s, t, d, x) பெரும்பாலும் உச்சரிக்கப்படுவதில்லை. உதாரணம்: "petit" → "பெத்தி".',
      'é, è, ê, à, ç போன்ற உச்சரிப்புக் குறிகள் (accents) ஒலியை மாற்றுகின்றன. "ç" என்பது "ஸ" ஒலி.'
    ],
    vocabulary: [
      { fr: 'A, B, C, D, E', ta: 'ஆ, பே, செ, தே, ஏ (உச்சரிப்பு)' },
      { fr: 'é (e accent aigu)', ta: '"ஏ" போன்ற ஒலி — café' },
      { fr: 'è (e accent grave)', ta: '"எ" போன்ற திறந்த ஒலி — mère' },
      { fr: 'ç (c cédille)', ta: '"ஸ" ஒலி — français' },
      { fr: 'Comment ça s’écrit ?', ta: 'இது எப்படி எழுதப்படுகிறது?' }
    ],
    quiz: [
      {
        question: '"ç" எந்த ஒலியைக் குறிக்கிறது?',
        options: ['க', 'ஸ', 'ச', 'ஷ'],
        answer: 1
      },
      {
        question: '"petit" என்ற சொல்லில் எந்த எழுத்து உச்சரிக்கப்படுவதில்லை?',
        options: ['p', 'e', 'கடைசி t', 'i'],
        answer: 2
      },
      {
        question: 'பிரெஞ்சு எழுத்துக்களில் எத்தனை எழுத்துக்கள் உள்ளன?',
        options: ['24', '26', '28', '30'],
        answer: 1
      }
    ]
  },
  {
    id: 2,
    title: 'வாழ்த்துகள்',
    french: 'Les salutations',
    description: 'Bonjour, Bonsoir, Salut, Au revoir...',
    explanation: [
      '"Bonjour" (வணக்கம்) பகலில் எல்லோருக்கும் பயன்படுத்தலாம். மாலையில் "Bonsoir" சொல்லுங்கள்.',
      '"Salut" நண்பர்களுக்கு மட்டும் — இது முறைசாரா (informal) வாழ்த்து.',
      'விடைபெறும்போது "Au revoir" அல்லது "À bientôt" (விரைவில் சந்திப்போம்) சொல்லுங்கள்.'
    ],
    vocabulary: [
      { fr: 'Bonjour', ta: 'வணக்கம் (காலை/பகல்)' },
      { fr: 'Bonsoir', ta: 'மாலை வணக்கம்' },
      { fr: 'Salut', ta: 'ஹாய் (நண்பர்களுக்கு)' },
      { fr: 'Au revoir', ta: 'போய் வருகிறேன்' },
      { fr: 'Merci', ta: 'நன்றி' },
      { fr: 'Comment allez-vous ?', ta: 'நீங்கள் எப்படி இருக்கிறீர்கள்? (மரியாதை)' },
      { fr: 'Ça va bien, merci.', ta: 'நன்றாக இருக்கிறேன், நன்றி.' }
    ],
    quiz: [
      {
        question: 'மாலையில் ஒருவரைச் சந்திக்கும்போது என்ன சொல்வீர்கள்?',
        options: ['Bonjour', 'Bonsoir', 'Bonne nuit', 'Merci'],
        answer: 1
      },
      {
        question: 'நண்பருக்கு மட்டும் பயன்படுத்தும் வாழ்த்து எது?',
        options: ['Salut', 'Bonsoir', 'Au revoir', 'Comment allez-vous ?'],
        answer: 0
      },
      {
        question: '"நன்றி" என்பதற்கான பிரெஞ்சுச் சொல் எது?',
        options: ['Pardon', 'Merci', 'Salut', 'Bienvenue'],
        answer: 1
      }
    ]
  },
  {
    id: 3,
    title: 'சுய அறிமுகம்',
    french: 'Se présenter',
    description: 'உங்கள் பெயர், வயது, நாடு மற்றும் தொழிலை அறிமுகப்படுத்துதல்.',
    explanation: [
      'பெயரைச் சொல்ல: "Je m’appelle ..." (என் பெயர் ...).',
      'வயதைச் சொல்ல "avoir" வினைச்சொல்லைப் பயன்படுத்துங்கள்: "J’ai 25 ans" (எனக்கு 25 வயது). "Je suis 25 ans" என்பது தவறு!',
      'நாட்டைச் சொல்ல: "Je viens d’Inde" / "Je viens du Sri Lanka" (நான் இந்தியாவிலிருந்து / இலங்கையிலிருந்து வருகிறேன்).'
    ],
    vocabulary: [
      { fr: 'Je m’appelle Priya.', ta: 'என் பெயர் பிரியா.' },
      { fr: 'J’ai vingt ans.', ta: 'எனக்கு இருபது வயது.' },
      { fr: 'Je suis indien / indienne.', ta: 'நான் இந்தியன் / இந்தியப் பெண்.' },
      { fr: 'J’habite à Chennai.', ta: 'நான் சென்னையில் வசிக்கிறேன்.' },
      { fr: 'Je suis étudiant(e).', ta: 'நான் மாணவன் / மாணவி.' },
      { fr: 'Enchanté(e) !', ta: 'உங்களைச் சந்தித்ததில் மகிழ்ச்சி!' }
    ],
    quiz: [
      {
        question: '"எனக்கு 30 வயது" என்பதன் சரியான பிரெஞ்சு வடிவம் எது?',
        options: ['Je suis 30 ans.', 'J’ai 30 ans.', 'Je 30 ans.', 'J’ai 30 années.'],
        answer: 1
      },
      {
        question: '"Je m’appelle Kumar" என்பதன் பொருள் என்ன?',
        options: ['நான் குமாரை அழைக்கிறேன்', 'என் பெயர் குமார்', 'குமார் என் நண்பர்', 'நான் குமாருடன் இருக்கிறேன்'],
        answer: 1
      },
      {
        question: '"நான் சென்னையில் வசிக்கிறேன்" — சரியான வாக்கியம்?',
        options: ['J’habite à Chennai.', 'Je suis Chennai.', 'J’ai Chennai.', 'Je viens Chennai.'],
        answer: 0
      }
    ]
  },
  {
    id: 4,
    title: 'எண்கள் மற்றும் தேதிகள்',
    french: 'Les nombres et les dates',
    description: 'எண்கள், நாட்கள், மாதங்கள் மற்றும் தேதிகள்.',
    explanation: [
      '1 முதல் 10 வரை: un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix.',
      'பிரெஞ்சில் 70 = soixante-dix (60+10), 80 = quatre-vingts (4×20), 90 = quatre-vingt-dix (4×20+10).',
      'தேதி சொல்லும் முறை: "le 15 août" (ஆகஸ்ட் 15). மாதத்தின் முதல் நாளுக்கு மட்டும் "le premier" என்று சொல்லுங்கள்.'
    ],
    vocabulary: [
      { fr: 'un, deux, trois', ta: 'ஒன்று, இரண்டு, மூன்று' },
      { fr: 'vingt', ta: 'இருபது' },
      { fr: 'soixante-dix', ta: 'எழுபது' },
      { fr: 'quatre-vingts', ta: 'எண்பது' },
      { fr: 'lundi, mardi, mercredi', ta: 'திங்கள், செவ்வாய், புதன்' },
      { fr: 'janvier, février, mars', ta: 'ஜனவரி, பிப்ரவரி, மார்ச்' },
      { fr: 'Quelle est la date aujourd’hui ?', ta: 'இன்று என்ன தேதி?' }
    ],
    quiz: [
      {
        question: '"quatre-vingts" எந்த எண்?',
        options: ['40', '24', '80', '90'],
        answer: 2
      },
      {
        question: '"mardi" எந்த நாள்?',
        options: ['திங்கள்', 'செவ்வாய்', 'புதன்', 'வியாழன்'],
        answer: 1
      },
      {
        question: 'மே 1 ஐ பிரெஞ்சில் எப்படிச் சொல்வது?',
        options: ['le un mai', 'le premier mai', 'le première mai', 'mai un'],
        answer: 1
      }
    ]
  },
  {
    id: 5,
    title: 'தனிப்பட்ட சுட்டுப்பெயர்கள்',
    french: 'Les pronoms personnels',
    description: 'Je, Tu, Il, Elle, Nous, Vous, Ils, Elles.',
    explanation: [
      'Je = நான், Tu = நீ, Il = அவன்/அது (ஆண்பால்), Elle = அவள்/அது (பெண்பால்).',
      'Nous = நாங்கள்/நாம், Vous = நீங்கள் (பன்மை அல்லது மரியாதை), Ils = அவர்கள் (ஆண் அல்லது கலப்பு), Elles = அவர்கள் (பெண்கள் மட்டும்).',
      'அறிமுகமில்லாதவர்கள், பெரியவர்களிடம் "vous" பயன்படுத்துங்கள் — தமிழில் "நீங்கள்" போல.'
    ],
    vocabulary: [
      { fr: 'je / j’', ta: 'நான்' },
      { fr: 'tu', ta: 'நீ' },
      { fr: 'il / elle', ta: 'அவன் / அவள்' },
      { fr: 'nous', ta: 'நாங்கள்' },
      { fr: 'vous', ta: 'நீங்கள்' },
      { fr: 'ils / elles', ta: 'அவர்கள் (ஆண்/கலப்பு) / அவர்கள் (பெண்கள்)' }
    ],
    quiz: [
      {
        question: 'ஆசிரியரிடம் பேசும்போது எந்தச் சுட்டுப்பெயர் பொருத்தமானது?',
        options: ['tu', 'vous', 'il', 'nous'],
        answer: 1
      },
      {
        question: 'இரண்டு பெண்களையும் ஒரு ஆணையும் குறிக்க எது?',
        options: ['elles', 'ils', 'nous', 'elle'],
        answer: 1
      },
      {
        question: '"Nous" என்பதன் பொருள்?',
        options: ['நீங்கள்', 'அவர்கள்', 'நாங்கள்', 'நான்'],
        answer: 2
      }
    ]
  },
  {
    id: 6,
    title: 'Être மற்றும் Avoir வினைச்சொற்கள்',
    french: 'Les verbes être et avoir',
    description: 'இரண்டு முக்கியமான பிரெஞ்சு வினைச்சொற்களைக் கற்றுக்கொள்ளுங்கள்.',
    explanation: [
      'Être (இருத்தல்): je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont.',
      'Avoir (வைத்திருத்தல்): j’ai, tu as, il/elle a, nous avons, vous avez, ils/elles ont.',
      'வயது, பசி, தாகம் ஆகியவற்றுக்கு "avoir" பயன்படும்: "J’ai faim" (எனக்குப் பசிக்கிறது).'
    ],
    vocabulary: [
      { fr: 'Je suis content(e).', ta: 'நான் மகிழ்ச்சியாக இருக்கிறேன்.' },
      { fr: 'Nous sommes amis.', ta: 'நாங்கள் நண்பர்கள்.' },
      { fr: 'Vous êtes prêts ?', ta: 'நீங்கள் தயாரா?' },
      { fr: 'J’ai un frère.', ta: 'எனக்கு ஒரு சகோதரன் இருக்கிறான்.' },
      { fr: 'Elle a faim.', ta: 'அவளுக்குப் பசிக்கிறது.' },
      { fr: 'Ils ont une voiture.', ta: 'அவர்களிடம் ஒரு கார் உள்ளது.' }
    ],
    quiz: [
      {
        question: 'Nous ___ étudiants.',
        options: ['sommes', 'êtes', 'sont', 'avons'],
        answer: 0
      },
      {
        question: 'Tu ___ un chat ? (உன்னிடம் பூனை இருக்கிறதா?)',
        options: ['es', 'as', 'a', 'ai'],
        answer: 1
      },
      {
        question: '"எனக்குத் தாகமாக இருக்கிறது" —',
        options: ['Je suis soif.', 'J’ai soif.', 'Je soif.', 'J’ai faim.'],
        answer: 1
      },
      {
        question: 'Ils ___ français.',
        options: ['ont', 'sont', 'est', 'êtes'],
        answer: 1
      }
    ]
  },
  {
    id: 7,
    title: 'பெயர்ச்சொற்கள் மற்றும் கட்டுரைகள்',
    french: 'Les noms et les articles',
    description: 'Un, Une, Le, La, Les மற்றும் பெயர்ச்சொற்கள்.',
    explanation: [
      'பிரெஞ்சில் ஒவ்வொரு பெயர்ச்சொல்லும் ஆண்பால் (masculin) அல்லது பெண்பால் (féminin) ஆகும் — பொருட்களுக்கும் கூட!',
      'நிச்சயமற்ற கட்டுரை: un (ஆண்பால்), une (பெண்பால்), des (பன்மை) — "ஒரு".',
      'நிச்சயமான கட்டுரை: le (ஆண்பால்), la (பெண்பால்), les (பன்மை) — "அந்த". உயிரெழுத்துக்கு முன் le/la → l’ (l’école).'
    ],
    vocabulary: [
      { fr: 'un livre', ta: 'ஒரு புத்தகம் (ஆண்பால்)' },
      { fr: 'une table', ta: 'ஒரு மேசை (பெண்பால்)' },
      { fr: 'le soleil', ta: 'சூரியன்' },
      { fr: 'la maison', ta: 'அந்த வீடு' },
      { fr: 'l’école', ta: 'பள்ளி' },
      { fr: 'les enfants', ta: 'குழந்தைகள்' }
    ],
    quiz: [
      {
        question: '___ maison (பெண்பால்) — சரியான நிச்சயமான கட்டுரை?',
        options: ['le', 'la', 'un', 'les'],
        answer: 1
      },
      {
        question: '"école" முன் வரும் சரியான வடிவம்?',
        options: ['le école', 'la école', 'l’école', 'les école'],
        answer: 2
      },
      {
        question: '"ஒரு புத்தகம்" —',
        options: ['une livre', 'un livre', 'le livres', 'des livre'],
        answer: 1
      }
    ]
  },
  {
    id: 8,
    title: 'நிகழ்காலம்',
    french: 'Le présent',
    description: 'பிரெஞ்சு நிகழ்காலத்தில் வாக்கியங்களை அமைத்தல்.',
    explanation: [
      '"-er" இல் முடியும் வினைச்சொற்கள் (parler, manger, aimer) ஒரே விதியைப் பின்பற்றுகின்றன.',
      'Parler: je parle, tu parles, il/elle parle, nous parlons, vous parlez, ils/elles parlent.',
      '"-e, -es, -e, -ent" முடிவுகள் ஒரே மாதிரி உச்சரிக்கப்படுகின்றன — "parlent" என்பதில் "ent" ஒலிக்காது.'
    ],
    vocabulary: [
      { fr: 'Je parle tamoul.', ta: 'நான் தமிழ் பேசுகிறேன்.' },
      { fr: 'Tu aimes le café ?', ta: 'உனக்கு காபி பிடிக்குமா?' },
      { fr: 'Nous mangeons du riz.', ta: 'நாங்கள் சோறு சாப்பிடுகிறோம்.' },
      { fr: 'Vous travaillez ici ?', ta: 'நீங்கள் இங்கே வேலை செய்கிறீர்களா?' },
      { fr: 'Ils regardent la télé.', ta: 'அவர்கள் தொலைக்காட்சி பார்க்கிறார்கள்.' }
    ],
    quiz: [
      {
        question: 'Nous ___ français. (parler)',
        options: ['parle', 'parlez', 'parlons', 'parlent'],
        answer: 2
      },
      {
        question: 'Vous ___ ici ? (habiter)',
        options: ['habitez', 'habitons', 'habite', 'habitent'],
        answer: 0
      },
      {
        question: 'Elles ___ la musique. (aimer)',
        options: ['aime', 'aimes', 'aimons', 'aiment'],
        answer: 3
      }
    ]
  },
  {
    id: 9,
    title: 'குடும்பம்',
    french: 'La famille',
    description: 'குடும்ப உறுப்பினர்கள் மற்றும் உடைமைச் சொற்கள் (mon, ma, mes).',
    explanation: [
      'குடும்பச் சொற்கள்: le père (அப்பா), la mère (அம்மா), le frère (சகோதரன்), la sœur (சகோதரி).',
      'உடைமைச் சொற்கள் (adjectifs possessifs) உடைமையாளரின் பாலுக்கு அல்ல, பொருளின் பாலுக்கு ஏற்ப மாறும்: mon père, ma mère, mes parents.',
      'அதனால் "son frère" என்பது "அவனுடைய சகோதரன்" அல்லது "அவளுடைய சகோதரன்" — இரண்டுமே ஆகும்! உயிரெழுத்தில் தொடங்கும் பெண்பால் சொல்லுக்கு "ma" பதிலாக "mon": mon amie.'
    ],
    vocabulary: [
      { fr: 'Voici ma famille.', ta: 'இது என் குடும்பம்.' },
      { fr: 'mon père / ma mère', ta: 'என் அப்பா / என் அம்மா' },
      { fr: 'mes grands-parents', ta: 'என் தாத்தா பாட்டி' },
      { fr: 'mon oncle / ma tante', ta: 'என் மாமா / என் அத்தை' },
      { fr: 'J’ai deux sœurs.', ta: 'எனக்கு இரண்டு சகோதரிகள் உள்ளனர்.' },
      { fr: 'Elle est mariée, elle a un fils.', ta: 'அவளுக்குத் திருமணமாகிவிட்டது, அவளுக்கு ஒரு மகன் இருக்கிறான்.' }
    ],
    quiz: [
      {
        question: '"என் அம்மா" —',
        options: ['mon mère', 'ma mère', 'mes mère', 'me mère'],
        answer: 1
      },
      {
        question: '"என் பெற்றோர்" —',
        options: ['mon parents', 'ma parents', 'mes parents', 'mon parent'],
        answer: 2
      },
      {
        question: 'பிரியா சொல்கிறாள்: "C’est son frère." இதன் பொருள்?',
        options: ['அது அவளுடைய சகோதரி', 'அது அவனுடைய/அவளுடைய சகோதரன்', 'அது என் சகோதரன்', 'அது உன் சகோதரன்'],
        answer: 1
      }
    ]
  },
  {
    id: 10,
    title: 'நிறங்களும் உடைகளும்',
    french: 'Les couleurs et les vêtements',
    description: 'நிறங்கள், உடைகள் மற்றும் பெயரடைகளின் இணக்கம்.',
    explanation: [
      'பிரெஞ்சில் நிறம் பெரும்பாலும் பெயர்ச்சொல்லுக்குப் பின்னால் வரும்: "une robe rouge" (ஒரு சிவப்பு உடை).',
      'பெயரடை பெயர்ச்சொல்லின் பால், எண்ணுக்கு ஏற்ப மாறும்: பெண்பாலுக்கு "-e", பன்மைக்கு "-s" சேர்க்கவும்: un pantalon vert → une chemise verte → des chaussures vertes.',
      '"-e" இல் முடியும் நிறங்கள் (rouge, jaune, rose) பெண்பாலில் மாறாது. "blanc" → "blanche" என்பது ஒழுங்கற்றது. "marron", "orange" ஒருபோதும் மாறாது.'
    ],
    vocabulary: [
      { fr: 'rouge, bleu(e), vert(e)', ta: 'சிவப்பு, நீலம், பச்சை' },
      { fr: 'noir(e), blanc / blanche', ta: 'கருப்பு, வெள்ளை' },
      { fr: 'une chemise', ta: 'ஒரு சட்டை' },
      { fr: 'un pantalon', ta: 'ஒரு கால்சட்டை' },
      { fr: 'une robe', ta: 'ஒரு பெண்கள் உடை (frock)' },
      { fr: 'des chaussures', ta: 'காலணிகள்' },
      { fr: 'Je porte une chemise bleue.', ta: 'நான் ஒரு நீலச் சட்டை அணிந்திருக்கிறேன்.' }
    ],
    quiz: [
      {
        question: 'une voiture ___ (vert)',
        options: ['vert', 'verte', 'verts', 'vertes'],
        answer: 1
      },
      {
        question: 'des chaussures ___ (noir)',
        options: ['noir', 'noire', 'noirs', 'noires'],
        answer: 3
      },
      {
        question: 'சரியான வாக்கியம் எது?',
        options: ['un bleu pantalon', 'un pantalon bleu', 'une pantalon bleue', 'un pantalon bleus'],
        answer: 1
      }
    ]
  },
  {
    id: 11,
    title: 'உணவு',
    french: 'La nourriture',
    description: 'உணவுச் சொற்கள், விருப்பங்கள் மற்றும் "pas de".',
    explanation: [
      'பொதுவான விருப்பு வெறுப்புகளுக்கு aimer / adorer / détester + le, la, les: "J’aime le thé", "Je déteste les oignons".',
      'எதிர்மறையில் du, de la, des எல்லாம் "de" ஆக மாறும்: "Je mange du poulet" → "Je ne mange pas de poulet".',
      'பசி, தாகம்: "J’ai faim" (எனக்குப் பசிக்கிறது), "J’ai soif" (எனக்குத் தாகம்).'
    ],
    vocabulary: [
      { fr: 'le pain', ta: 'ரொட்டி' },
      { fr: 'le riz', ta: 'அரிசி / சோறு' },
      { fr: 'le poulet / le poisson', ta: 'கோழிக்கறி / மீன்' },
      { fr: 'les légumes', ta: 'காய்கறிகள்' },
      { fr: 'les fruits', ta: 'பழங்கள்' },
      { fr: 'J’adore la cuisine indienne.', ta: 'எனக்கு இந்திய உணவு மிகவும் பிடிக்கும்.' },
      { fr: 'Je ne mange pas de viande.', ta: 'நான் இறைச்சி சாப்பிடுவதில்லை.' }
    ],
    quiz: [
      {
        question: 'J’aime ___ thé.',
        options: ['le', 'du', 'de', 'un'],
        answer: 0
      },
      {
        question: 'Je ne mange pas ___ viande.',
        options: ['la', 'de la', 'de', 'une'],
        answer: 2
      },
      {
        question: '"les légumes" என்றால்?',
        options: ['பழங்கள்', 'காய்கறிகள்', 'இனிப்புகள்', 'பானங்கள்'],
        answer: 1
      }
    ]
  },
  {
    id: 12,
    title: 'நேரம் சொல்லுதல்',
    french: 'L’heure',
    description: 'Quelle heure est-il ? — மணி கேட்பதும் சொல்வதும்.',
    explanation: [
      'மணி கேட்க: "Quelle heure est-il ?" — பதில் எப்போதும் "Il est ... heure(s)" என்று தொடங்கும்.',
      'கால் மணி = "et quart" (9:15), அரை மணி = "et demie" (9:30), முக்கால் = அடுத்த மணி "moins le quart" (9:45 = dix heures moins le quart).',
      'நண்பகல் 12 = "midi", நள்ளிரவு 12 = "minuit". ரயில், அலுவலக நேரங்களுக்கு 24 மணி நேர முறை: "15 h 30" = quinze heures trente.'
    ],
    vocabulary: [
      { fr: 'Quelle heure est-il ?', ta: 'மணி என்ன?' },
      { fr: 'Il est huit heures.', ta: 'மணி எட்டு.' },
      { fr: 'Il est neuf heures et quart.', ta: 'மணி ஒன்பதே கால்.' },
      { fr: 'Il est dix heures et demie.', ta: 'மணி பத்தரை.' },
      { fr: 'Il est midi moins le quart.', ta: 'மணி பதினொன்றே முக்கால் (11:45).' },
      { fr: 'À quelle heure ?', ta: 'எத்தனை மணிக்கு?' }
    ],
    quiz: [
      {
        question: '7:30 —',
        options: ['sept heures et quart', 'sept heures et demie', 'huit heures moins le quart', 'sept heures moins demie'],
        answer: 1
      },
      {
        question: '"Il est quatre heures moins le quart" — மணி என்ன?',
        options: ['4:15', '4:45', '3:45', '3:15'],
        answer: 2
      },
      {
        question: 'நண்பகல் 12 மணி —',
        options: ['minuit', 'midi', 'douze', 'le soir'],
        answer: 1
      }
    ]
  },
  {
    id: 13,
    title: 'எதிர்மறை மற்றும் கேள்விகள்',
    french: 'La négation et les questions',
    description: 'ne ... pas, Est-ce que, மற்றும் கேள்விச் சொற்கள்.',
    explanation: [
      'எதிர்மறை: வினைச்சொல்லை "ne ... pas" இரண்டு பக்கமும் சூழ்ந்து வரும்: "Je parle" → "Je ne parle pas". உயிரெழுத்துக்கு முன் "ne" → "n’": "Je n’aime pas".',
      'கேள்வி கேட்க மூன்று வழிகள்: குரல் உயர்த்தி (Tu parles français ?), "Est-ce que" (Est-ce que tu parles français ?), அல்லது இடம் மாற்றி (Parles-tu français ?).',
      'கேள்விச் சொற்கள்: qui (யார்), quoi / que (என்ன), où (எங்கே), quand (எப்போது), comment (எப்படி), pourquoi (ஏன்), combien (எவ்வளவு).'
    ],
    vocabulary: [
      { fr: 'Je ne comprends pas.', ta: 'எனக்குப் புரியவில்லை.' },
      { fr: 'Je n’ai pas de voiture.', ta: 'என்னிடம் கார் இல்லை.' },
      { fr: 'Est-ce que tu viens ?', ta: 'நீ வருகிறாயா?' },
      { fr: 'Où habites-tu ?', ta: 'நீ எங்கே வசிக்கிறாய்?' },
      { fr: 'Pourquoi ? — Parce que...', ta: 'ஏன்? — ஏனென்றால்...' },
      { fr: 'Comment ça va ?', ta: 'எப்படி இருக்கிறாய்?' }
    ],
    quiz: [
      {
        question: '"எனக்குப் புரியவில்லை" —',
        options: ['Je comprends pas ne.', 'Je ne comprends pas.', 'Je pas comprends.', 'Ne je comprends pas.'],
        answer: 1
      },
      {
        question: 'Je ___ aime pas le café.',
        options: ['ne', 'n’', 'pas', 'non'],
        answer: 1
      },
      {
        question: '"où" என்பதன் பொருள்?',
        options: ['எப்போது', 'யார்', 'எங்கே', 'ஏன்'],
        answer: 2
      },
      {
        question: '"ஏன்?" என்று கேட்க —',
        options: ['Comment ?', 'Pourquoi ?', 'Combien ?', 'Quand ?'],
        answer: 1
      }
    ]
  }
];

const A2 = [
  {
    id: 1,
    title: 'கடந்த காலம் (Passé composé)',
    french: 'Le passé composé',
    description: 'முடிந்த செயல்களைப் பற்றிப் பேசுதல்.',
    explanation: [
      'Passé composé = avoir/être (நிகழ்காலம்) + past participle. உதாரணம்: "J’ai mangé" (நான் சாப்பிட்டேன்).',
      '-er வினைச்சொற்களின் participle "-é" இல் முடியும்: parler → parlé, manger → mangé.',
      'இயக்க வினைச்சொற்கள் (aller, venir, partir, arriver...) "être" உடன் வரும்: "Je suis allé(e)". அப்போது participle பால்/எண்ணுக்கு ஏற்ப மாறும்.'
    ],
    vocabulary: [
      { fr: 'J’ai mangé.', ta: 'நான் சாப்பிட்டேன்.' },
      { fr: 'Tu as fini ?', ta: 'நீ முடித்துவிட்டாயா?' },
      { fr: 'Elle est partie.', ta: 'அவள் கிளம்பிவிட்டாள்.' },
      { fr: 'Nous sommes arrivés hier.', ta: 'நாங்கள் நேற்று வந்தோம்.' },
      { fr: 'Ils ont vu un film.', ta: 'அவர்கள் ஒரு படம் பார்த்தார்கள்.' },
      { fr: 'hier / la semaine dernière', ta: 'நேற்று / கடந்த வாரம்' }
    ],
    quiz: [
      {
        question: 'Je ___ allé au marché.',
        options: ['ai', 'suis', 'as', 'est'],
        answer: 1
      },
      {
        question: 'Nous ___ regardé la télé.',
        options: ['sommes', 'avons', 'ont', 'êtes'],
        answer: 1
      },
      {
        question: 'Elle est ___ à 8 heures. (arriver)',
        options: ['arrivé', 'arrivée', 'arriver', 'arrive'],
        answer: 1
      }
    ]
  },
  {
    id: 2,
    title: 'உணவகத்தில்',
    french: 'Au restaurant',
    description: 'உணவு ஆர்டர் செய்தல், பில் கேட்டல்.',
    explanation: [
      'மரியாதையாகக் கேட்க "Je voudrais ..." (எனக்கு ... வேண்டும்) பயன்படுத்துங்கள் — "Je veux" கொஞ்சம் கடுமையாக ஒலிக்கும்.',
      'பகுதிக் கட்டுரைகள்: du (ஆண்பால்), de la (பெண்பால்), de l’ (உயிரெழுத்துக்கு முன்) — "கொஞ்சம்" என்ற பொருளில். உதாரணம்: "du pain", "de l’eau".',
      'பில் கேட்க: "L’addition, s’il vous plaît."'
    ],
    vocabulary: [
      { fr: 'Je voudrais un café, s’il vous plaît.', ta: 'எனக்கு ஒரு காபி வேண்டும், தயவுசெய்து.' },
      { fr: 'La carte, s’il vous plaît.', ta: 'மெனு கொடுங்கள், தயவுசெய்து.' },
      { fr: 'Je suis végétarien(ne).', ta: 'நான் சைவம்.' },
      { fr: 'de l’eau', ta: 'கொஞ்சம் தண்ணீர்' },
      { fr: 'C’est délicieux !', ta: 'இது மிகவும் சுவையாக இருக்கிறது!' },
      { fr: 'L’addition, s’il vous plaît.', ta: 'பில் கொடுங்கள், தயவுசெய்து.' }
    ],
    quiz: [
      {
        question: 'மரியாதையாக ஆர்டர் செய்ய சிறந்த வழி?',
        options: ['Je veux un thé.', 'Je voudrais un thé.', 'Donne un thé.', 'Un thé, vite.'],
        answer: 1
      },
      {
        question: 'Je voudrais ___ eau.',
        options: ['du', 'de la', 'de l’', 'des'],
        answer: 2
      },
      {
        question: '"L’addition" என்றால் என்ன?',
        options: ['மெனு', 'பில்', 'தண்ணீர்', 'மேசை'],
        answer: 1
      }
    ]
  },
  {
    id: 3,
    title: 'திசைகள் கேட்டல்',
    french: 'Demander son chemin',
    description: 'நகரத்தில் வழி கேட்பதும் சொல்வதும்.',
    explanation: [
      'வழி கேட்க: "Excusez-moi, où est la gare ?" (மன்னிக்கவும், ரயில் நிலையம் எங்கே?).',
      'திசைகள்: à droite (வலது), à gauche (இடது), tout droit (நேராக).',
      'கட்டளை வடிவம் (impératif): "Tournez à gauche" (இடது பக்கம் திரும்புங்கள்), "Prenez la deuxième rue" (இரண்டாவது தெருவில் செல்லுங்கள்).'
    ],
    vocabulary: [
      { fr: 'Où est la gare ?', ta: 'ரயில் நிலையம் எங்கே?' },
      { fr: 'à droite', ta: 'வலது பக்கம்' },
      { fr: 'à gauche', ta: 'இடது பக்கம்' },
      { fr: 'tout droit', ta: 'நேராக' },
      { fr: 'Tournez à droite.', ta: 'வலது பக்கம் திரும்புங்கள்.' },
      { fr: 'C’est loin ? — Non, c’est près d’ici.', ta: 'தூரமா? — இல்லை, இங்கே அருகில்தான்.' }
    ],
    quiz: [
      {
        question: '"tout droit" என்றால்?',
        options: ['வலது', 'இடது', 'நேராக', 'பின்னால்'],
        answer: 2
      },
      {
        question: '"இடது பக்கம் திரும்புங்கள்" —',
        options: ['Tournez à droite.', 'Tournez à gauche.', 'Allez tout droit.', 'Prenez à droite.'],
        answer: 1
      },
      {
        question: '"C’est près d’ici" என்பதன் பொருள்?',
        options: ['இது தூரம்', 'இது இங்கே அருகில்', 'இது மூடியுள்ளது', 'இது இலவசம்'],
        answer: 1
      }
    ]
  },
  {
    id: 4,
    title: 'அன்றாட வழக்கம்',
    french: 'La routine quotidienne',
    description: 'Se réveiller, se lever... பிரதிபலிப்பு வினைச்சொற்கள்.',
    explanation: [
      'பிரதிபலிப்பு வினைச்சொற்கள் (verbes pronominaux) "se" உடன் வரும்: se lever (எழுதல்), se laver (குளித்தல்).',
      'சுட்டுப்பெயர்கள்: je me, tu te, il/elle se, nous nous, vous vous, ils/elles se.',
      'உதாரணம்: "Je me lève à 6 heures" (நான் 6 மணிக்கு எழுகிறேன்).'
    ],
    vocabulary: [
      { fr: 'Je me réveille à six heures.', ta: 'நான் ஆறு மணிக்கு விழிக்கிறேன்.' },
      { fr: 'Tu te douches le matin ?', ta: 'நீ காலையில் குளிக்கிறாயா?' },
      { fr: 'Il s’habille.', ta: 'அவன் உடை அணிகிறான்.' },
      { fr: 'Nous nous couchons tard.', ta: 'நாங்கள் தாமதமாகத் தூங்குகிறோம்.' },
      { fr: 'le matin / le soir', ta: 'காலை / மாலை' }
    ],
    quiz: [
      {
        question: 'Je ___ lève à 7 heures.',
        options: ['se', 'me', 'te', 'nous'],
        answer: 1
      },
      {
        question: 'Vous ___ couchez tard ?',
        options: ['vous', 'se', 'nous', 'te'],
        answer: 0
      },
      {
        question: '"Il s’habille" என்பதன் பொருள்?',
        options: ['அவன் குளிக்கிறான்', 'அவன் உடை அணிகிறான்', 'அவன் தூங்குகிறான்', 'அவன் சாப்பிடுகிறான்'],
        answer: 1
      }
    ]
  },
  {
    id: 5,
    title: 'எதிர்காலத் திட்டங்கள்',
    french: 'Le futur proche',
    description: 'Aller + வினைச்சொல் — விரைவில் நடக்கப்போவது.',
    explanation: [
      'Futur proche = aller (நிகழ்காலம்) + வினைச்சொல்லின் அடிப்படை வடிவம் (infinitif).',
      'Aller: je vais, tu vas, il/elle va, nous allons, vous allez, ils/elles vont.',
      'உதாரணம்: "Je vais voyager en France" (நான் பிரான்ஸுக்குப் பயணம் செய்யப் போகிறேன்).'
    ],
    vocabulary: [
      { fr: 'Je vais étudier ce soir.', ta: 'நான் இன்று மாலை படிக்கப் போகிறேன்.' },
      { fr: 'Tu vas venir ?', ta: 'நீ வரப் போகிறாயா?' },
      { fr: 'Il va pleuvoir.', ta: 'மழை பெய்யப் போகிறது.' },
      { fr: 'Nous allons partir demain.', ta: 'நாங்கள் நாளை கிளம்பப் போகிறோம்.' },
      { fr: 'demain / la semaine prochaine', ta: 'நாளை / அடுத்த வாரம்' }
    ],
    quiz: [
      {
        question: 'Nous ___ manger au restaurant.',
        options: ['allons', 'allez', 'vont', 'vais'],
        answer: 0
      },
      {
        question: '"மழை பெய்யப் போகிறது" —',
        options: ['Il pleut.', 'Il va pleuvoir.', 'Il a plu.', 'Il pleuvait.'],
        answer: 1
      },
      {
        question: 'Ils ___ visiter Paris.',
        options: ['va', 'vas', 'vont', 'allons'],
        answer: 2
      }
    ]
  },
  {
    id: 6,
    title: 'ஷாப்பிங்',
    french: 'Faire les courses',
    description: 'விலை கேட்டல், அளவுகள், வாங்குதல்.',
    explanation: [
      'விலை கேட்க: "Combien ça coûte ?" அல்லது "C’est combien ?".',
      'அளவுக்குப் பிறகு "de" மட்டும் வரும்: un kilo de tomates, une bouteille d’eau, beaucoup de pain.',
      'உடைகளுக்கு அளவு கேட்க: "Vous avez la taille M ?" — முயற்சிக்க: "Je peux l’essayer ?"'
    ],
    vocabulary: [
      { fr: 'Combien ça coûte ?', ta: 'இதன் விலை எவ்வளவு?' },
      { fr: 'un kilo de pommes', ta: 'ஒரு கிலோ ஆப்பிள்' },
      { fr: 'une bouteille de lait', ta: 'ஒரு பாட்டில் பால்' },
      { fr: 'C’est trop cher.', ta: 'இது மிகவும் விலை அதிகம்.' },
      { fr: 'Je peux payer par carte ?', ta: 'கார்டில் பணம் செலுத்தலாமா?' },
      { fr: 'Je peux l’essayer ?', ta: 'இதைப் போட்டுப் பார்க்கலாமா?' }
    ],
    quiz: [
      {
        question: 'un kilo ___ tomates',
        options: ['des', 'de', 'du', 'les'],
        answer: 1
      },
      {
        question: '"இது மிகவும் விலை அதிகம்" —',
        options: ['C’est pas cher.', 'C’est trop cher.', 'C’est gratuit.', 'C’est combien ?'],
        answer: 1
      },
      {
        question: '"Combien ça coûte ?" என்பதன் பொருள்?',
        options: ['இது என்ன?', 'இது எங்கே?', 'இதன் விலை எவ்வளவு?', 'இது யாருடையது?'],
        answer: 2
      }
    ]
  },
  {
    id: 7,
    title: 'மருத்துவரிடம்',
    french: 'Chez le médecin',
    description: 'உடல் உறுப்புகள், உடல்நலம் மற்றும் "avoir mal à".',
    explanation: [
      'வலியைச் சொல்ல: "avoir mal à" + உடல் உறுப்பு: "J’ai mal à la tête" (எனக்குத் தலைவலி).',
      '"à" + "le" = "au", "à" + "les" = "aux": "J’ai mal au ventre" (வயிற்றுவலி), "J’ai mal aux dents" (பல்வலி).',
      'மருத்துவர் அறிவுரை சொல்ல "Il faut" + infinitif: "Il faut boire beaucoup d’eau" (நிறைய தண்ணீர் குடிக்க வேண்டும்).'
    ],
    vocabulary: [
      { fr: 'la tête / le ventre / le dos', ta: 'தலை / வயிறு / முதுகு' },
      { fr: 'la gorge / les dents', ta: 'தொண்டை / பற்கள்' },
      { fr: 'Je suis malade.', ta: 'எனக்கு உடம்பு சரியில்லை.' },
      { fr: 'J’ai de la fièvre.', ta: 'எனக்குக் காய்ச்சல்.' },
      { fr: 'Je tousse.', ta: 'எனக்கு இருமல்.' },
      { fr: 'un médicament / une ordonnance', ta: 'மருந்து / மருந்துச் சீட்டு' },
      { fr: 'la pharmacie', ta: 'மருந்தகம்' }
    ],
    quiz: [
      {
        question: 'J’ai mal ___ ventre.',
        options: ['à la', 'au', 'aux', 'à le'],
        answer: 1
      },
      {
        question: 'J’ai mal ___ dents.',
        options: ['au', 'à la', 'aux', 'des'],
        answer: 2
      },
      {
        question: '"J’ai de la fièvre" என்பதன் பொருள்?',
        options: ['எனக்குப் பசிக்கிறது', 'எனக்குக் காய்ச்சல்', 'எனக்குக் குளிர்கிறது', 'நான் சோர்வாக இருக்கிறேன்'],
        answer: 1
      }
    ]
  },
  {
    id: 8,
    title: 'வீடும் இடச்சொற்களும்',
    french: 'Le logement et les prépositions de lieu',
    description: 'வீட்டின் அறைகள், "il y a" மற்றும் sur, sous, dans...',
    explanation: [
      '"Il y a" = "... உள்ளது / இருக்கிறது" (ஒருமை, பன்மை இரண்டுக்கும்): "Il y a deux chambres dans mon appartement."',
      'இடச்சொற்கள்: sur (மேலே), sous (கீழே), dans (உள்ளே), devant (முன்னால்), derrière (பின்னால்), à côté de (அருகில்), entre (இடையில்), en face de (எதிரில்).',
      '"de" + "le" = "du": "à côté du lit" (கட்டிலுக்கு அருகில்), "en face de la gare" (ரயில் நிலையத்துக்கு எதிரில்).'
    ],
    vocabulary: [
      { fr: 'la cuisine', ta: 'சமையலறை' },
      { fr: 'la chambre', ta: 'படுக்கையறை' },
      { fr: 'le salon', ta: 'வரவேற்பறை' },
      { fr: 'la salle de bains', ta: 'குளியலறை' },
      { fr: 'Il y a un lit dans la chambre.', ta: 'படுக்கையறையில் ஒரு கட்டில் உள்ளது.' },
      { fr: 'Le chat est sous la table.', ta: 'பூனை மேசைக்குக் கீழே இருக்கிறது.' },
      { fr: 'à côté de / en face de', ta: 'அருகில் / எதிரில்' }
    ],
    quiz: [
      {
        question: 'Le livre est ___ la table. (மேசையின் மேல்)',
        options: ['sous', 'sur', 'dans', 'derrière'],
        answer: 1
      },
      {
        question: 'La pharmacie est à côté ___ supermarché.',
        options: ['de', 'du', 'de la', 'des'],
        answer: 1
      },
      {
        question: '"la cuisine" என்றால்?',
        options: ['படுக்கையறை', 'குளியலறை', 'சமையலறை', 'தோட்டம்'],
        answer: 2
      }
    ]
  },
  {
    id: 9,
    title: 'பொருள் சுட்டுப்பெயர்கள்',
    french: 'Les pronoms COD et COI',
    description: 'le, la, les, lui, leur — பெயர்ச்சொல்லை மீண்டும் சொல்லாமல் இருக்க.',
    explanation: [
      'நேரடிப் பொருள் (COD) — le, la, l’, les: "Je regarde la télé" → "Je la regarde".',
      'மறைமுகப் பொருள் (COI) — "à + நபர்" க்குப் பதிலாக lui (ஒருமை), leur (பன்மை): "Je parle à Marie" → "Je lui parle".',
      'பிரெஞ்சில் இந்தச் சுட்டுப்பெயர் வினைச்சொல்லுக்கு முன்னால் வரும் — தமிழைப் போலவே! எதிர்மறையில்: "Je ne la regarde pas".'
    ],
    vocabulary: [
      { fr: 'Je le connais.', ta: 'எனக்கு அவனைத் தெரியும்.' },
      { fr: 'Tu la vois ?', ta: 'நீ அவளைப் பார்க்கிறாயா?' },
      { fr: 'Je les aime.', ta: 'நான் அவர்களை நேசிக்கிறேன்.' },
      { fr: 'Je lui téléphone ce soir.', ta: 'நான் இன்று மாலை அவருக்குப் போன் செய்வேன்.' },
      { fr: 'Nous leur écrivons.', ta: 'நாங்கள் அவர்களுக்கு எழுதுகிறோம்.' }
    ],
    quiz: [
      {
        question: 'Je mange la pomme. → Je ___ mange.',
        options: ['le', 'la', 'lui', 'les'],
        answer: 1
      },
      {
        question: 'Je parle à mes parents. → Je ___ parle.',
        options: ['les', 'lui', 'leur', 'leurs'],
        answer: 2
      },
      {
        question: 'Tu vois les enfants ? — Oui, je ___ vois.',
        options: ['les', 'leur', 'la', 'lui'],
        answer: 0
      }
    ]
  },
  {
    id: 10,
    title: 'ஒப்பீடுகள்',
    french: 'Le comparatif et le superlatif',
    description: 'plus ... que, moins ... que, aussi ... que, le meilleur.',
    explanation: [
      'ஒப்பீடு: plus ... que (அதிகம்), moins ... que (குறைவு), aussi ... que (சமம்). "Chennai est plus grande que Madurai."',
      'ஒழுங்கற்றவை: bon → meilleur (சிறந்த — பெயரடை), bien → mieux (சிறப்பாக — வினையடை). "plus bon" என்று சொல்லக் கூடாது!',
      'மிக உயர்ந்தது (superlatif): le / la / les + plus / moins + பெயரடை: "C’est la plus belle ville", "C’est le meilleur restaurant".'
    ],
    vocabulary: [
      { fr: 'Le train est plus rapide que le bus.', ta: 'ரயில் பேருந்தை விட வேகமானது.' },
      { fr: 'Le thé est moins cher que le café.', ta: 'தேநீர் காபியை விட விலை குறைவு.' },
      { fr: 'Il est aussi grand que son frère.', ta: 'அவன் தன் சகோதரனைப் போலவே உயரம்.' },
      { fr: 'C’est le meilleur film de l’année.', ta: 'இது இந்த ஆண்டின் சிறந்த படம்.' },
      { fr: 'Elle chante mieux que moi.', ta: 'அவள் என்னை விட நன்றாகப் பாடுகிறாள்.' }
    ],
    quiz: [
      {
        question: 'Ce gâteau est ___ que l’autre. (சிறந்தது)',
        options: ['plus bon', 'meilleur', 'mieux', 'bonne'],
        answer: 1
      },
      {
        question: 'Il parle français ___ que moi. (சிறப்பாக)',
        options: ['meilleur', 'plus bien', 'mieux', 'bon'],
        answer: 2
      },
      {
        question: '"aussi ... que" எதைக் குறிக்கிறது?',
        options: ['அதிகம்', 'குறைவு', 'சமம்', 'மிக அதிகம்'],
        answer: 2
      }
    ]
  },
  {
    id: 11,
    title: 'பயணமும் போக்குவரத்தும்',
    french: 'Les transports et les voyages',
    description: 'en train, à pied, en France, au Canada...',
    explanation: [
      'உள்ளே அமர்ந்து செல்லும் வாகனங்களுக்கு "en": en train, en voiture, en avion, en bus. மேலே அமர்ந்து அல்லது நடந்து: à vélo, à moto, à pied.',
      'நாடுகளுக்கு: பெண்பால் நாடு → en (en France, en Inde), ஆண்பால் நாடு → au (au Canada, au Sri Lanka), பன்மை → aux (aux États-Unis). நகரங்களுக்கு → à (à Paris).',
      'டிக்கெட்: un aller simple (ஒருவழி), un aller-retour (போய் வர).'
    ],
    vocabulary: [
      { fr: 'la gare / l’aéroport', ta: 'ரயில் நிலையம் / விமான நிலையம்' },
      { fr: 'un billet aller-retour', ta: 'போய் வர டிக்கெட்' },
      { fr: 'Le train part à quelle heure ?', ta: 'ரயில் எத்தனை மணிக்குப் புறப்படும்?' },
      { fr: 'Je voyage en avion.', ta: 'நான் விமானத்தில் பயணம் செய்கிறேன்.' },
      { fr: 'Je vais au travail à pied.', ta: 'நான் நடந்தே வேலைக்குச் செல்கிறேன்.' },
      { fr: 'réserver une chambre d’hôtel', ta: 'ஹோட்டல் அறை முன்பதிவு செய்தல்' }
    ],
    quiz: [
      {
        question: 'Je vais ___ Canada.',
        options: ['en', 'au', 'à', 'aux'],
        answer: 1
      },
      {
        question: 'Elle va à l’école ___ pied.',
        options: ['en', 'à', 'par', 'avec'],
        answer: 1
      },
      {
        question: 'Nous habitons ___ Inde.',
        options: ['au', 'à', 'en', 'aux'],
        answer: 2
      }
    ]
  }
];

const B1 = [
  {
    id: 1,
    title: 'Imparfait vs Passé composé',
    french: 'L’imparfait et le passé composé',
    description: 'கடந்த காலத்தின் இரண்டு வடிவங்களை வேறுபடுத்துதல்.',
    explanation: [
      'Imparfait: பின்னணி, விவரணை, பழக்கம் — "Quand j’étais petit, je jouais au cricket" (சிறுவயதில் கிரிக்கெட் விளையாடுவேன்).',
      'Passé composé: ஒரு குறிப்பிட்ட, முடிந்த நிகழ்வு — "Hier, j’ai joué au cricket".',
      'Imparfait முடிவுகள்: -ais, -ais, -ait, -ions, -iez, -aient (nous வடிவத்திலிருந்து: nous parlons → je parlais).'
    ],
    vocabulary: [
      { fr: 'Quand j’étais enfant...', ta: 'நான் குழந்தையாக இருந்தபோது...' },
      { fr: 'Il faisait beau.', ta: 'வானிலை நன்றாக இருந்தது.' },
      { fr: 'Je lisais quand le téléphone a sonné.', ta: 'தொலைபேசி ஒலித்தபோது நான் படித்துக்கொண்டிருந்தேன்.' },
      { fr: 'Tous les dimanches, nous allions au temple.', ta: 'ஒவ்வொரு ஞாயிறும் நாங்கள் கோயிலுக்குச் செல்வோம்.' },
      { fr: 'soudain', ta: 'திடீரென்று' }
    ],
    quiz: [
      {
        question: 'Quand j’___ petit, j’habitais à Madurai.',
        options: ['ai été', 'étais', 'suis', 'serai'],
        answer: 1
      },
      {
        question: 'Je dormais quand tu ___.',
        options: ['appelais', 'as appelé', 'appelles', 'appelleras'],
        answer: 1
      },
      {
        question: 'பழக்கத்தைக் குறிக்க எந்த வடிவம்?',
        options: ['Passé composé', 'Imparfait', 'Futur proche', 'Impératif'],
        answer: 1
      }
    ]
  },
  {
    id: 2,
    title: 'கருத்துத் தெரிவித்தல்',
    french: 'Exprimer son opinion',
    description: 'உடன்படுதல், மறுத்தல், கருத்துச் சொல்லுதல்.',
    explanation: [
      'கருத்துச் சொல்ல: "Je pense que...", "Je trouve que...", "À mon avis, ..." (என் கருத்தில்).',
      'உடன்பட: "Je suis d’accord" — மறுக்க: "Je ne suis pas d’accord".',
      'கவனம்: "Je ne pense pas que..." க்குப் பிறகு subjonctif வரும் (பின்னர் கற்போம்).'
    ],
    vocabulary: [
      { fr: 'À mon avis, ...', ta: 'என் கருத்தில், ...' },
      { fr: 'Je pense que c’est une bonne idée.', ta: 'இது நல்ல யோசனை என்று நினைக்கிறேன்.' },
      { fr: 'Je suis d’accord avec toi.', ta: 'நான் உன்னுடன் உடன்படுகிறேன்.' },
      { fr: 'Pas du tout !', ta: 'இல்லவே இல்லை!' },
      { fr: 'D’un côté... de l’autre...', ta: 'ஒரு பக்கம்... மறு பக்கம்...' },
      { fr: 'Ça dépend.', ta: 'அது சூழ்நிலையைப் பொறுத்தது.' }
    ],
    quiz: [
      {
        question: '"என் கருத்தில்" —',
        options: ['À mon avis', 'À ma place', 'Mon idée', 'Par moi'],
        answer: 0
      },
      {
        question: '"நான் உடன்படவில்லை" —',
        options: ['Je suis d’accord.', 'Je ne suis pas d’accord.', 'Ça dépend.', 'Bien sûr.'],
        answer: 1
      },
      {
        question: '"Ça dépend" என்பதன் பொருள்?',
        options: ['அது தவறு', 'அது பொறுத்தது', 'அது சரி', 'அது முடிந்தது'],
        answer: 1
      }
    ]
  },
  {
    id: 3,
    title: 'எதிர்காலம் (Futur simple)',
    french: 'Le futur simple',
    description: 'தொலைவான எதிர்காலத் திட்டங்கள் மற்றும் கணிப்புகள்.',
    explanation: [
      'Futur simple = infinitif + முடிவுகள்: -ai, -as, -a, -ons, -ez, -ont. உதாரணம்: parler → je parlerai.',
      'சில முக்கிய ஒழுங்கற்ற வடிவங்கள்: être → je serai, avoir → j’aurai, aller → j’irai, faire → je ferai.',
      '"Quand" க்குப் பிறகு பிரெஞ்சில் எதிர்காலம் வரும்: "Quand je serai en France, je visiterai Paris."'
    ],
    vocabulary: [
      { fr: 'Je parlerai couramment.', ta: 'நான் சரளமாகப் பேசுவேன்.' },
      { fr: 'Nous serons prêts.', ta: 'நாங்கள் தயாராக இருப்போம்.' },
      { fr: 'Tu auras le temps ?', ta: 'உனக்கு நேரம் இருக்குமா?' },
      { fr: 'Ils iront en France.', ta: 'அவர்கள் பிரான்ஸுக்குச் செல்வார்கள்.' },
      { fr: 'dans cinq ans', ta: 'ஐந்து ஆண்டுகளில்' }
    ],
    quiz: [
      {
        question: 'Demain, je ___ au bureau. (aller)',
        options: ['vais', 'irai', 'allerai', 'allais'],
        answer: 1
      },
      {
        question: 'Nous ___ contents. (être)',
        options: ['serons', 'sommes', 'étions', 'serez'],
        answer: 0
      },
      {
        question: 'Quand tu ___ à Paris, appelle-moi.',
        options: ['arrives', 'arriveras', 'arrivais', 'es arrivé'],
        answer: 1
      }
    ]
  },
  {
    id: 4,
    title: 'தொடர்புச் சுட்டுப்பெயர்கள்',
    french: 'Les pronoms relatifs : qui, que, où, dont',
    description: 'வாக்கியங்களை இணைத்தல்.',
    explanation: [
      '"qui" எழுவாயை (subject) மாற்றும்: "L’homme qui parle est mon père."',
      '"que" செயப்படுபொருளை (object) மாற்றும்: "Le livre que je lis est intéressant."',
      '"où" இடம் அல்லது நேரம்: "La ville où j’habite". "dont" = "de + ..." : "Le film dont je parle".'
    ],
    vocabulary: [
      { fr: 'la femme qui chante', ta: 'பாடும் பெண்' },
      { fr: 'le film que j’aime', ta: 'நான் விரும்பும் படம்' },
      { fr: 'le pays où je suis né', ta: 'நான் பிறந்த நாடு' },
      { fr: 'l’ami dont je t’ai parlé', ta: 'நான் உன்னிடம் சொன்ன நண்பன்' },
      { fr: 'le jour où...', ta: '... அந்த நாள்' }
    ],
    quiz: [
      {
        question: 'C’est le professeur ___ enseigne le français.',
        options: ['que', 'qui', 'où', 'dont'],
        answer: 1
      },
      {
        question: 'La maison ___ j’habite est grande.',
        options: ['qui', 'que', 'où', 'dont'],
        answer: 2
      },
      {
        question: 'Le livre ___ tu lis est à moi.',
        options: ['qui', 'que', 'où', 'dont'],
        answer: 1
      },
      {
        question: 'Voici le film ___ je t’ai parlé.',
        options: ['que', 'qui', 'où', 'dont'],
        answer: 3
      }
    ]
  },
  {
    id: 5,
    title: 'வேலை மற்றும் நேர்காணல்',
    french: 'Le travail et l’entretien d’embauche',
    description: 'பணி, நேர்காணல் மற்றும் தொழில்முறை உரையாடல்.',
    explanation: [
      'நேர்காணலில் எப்போதும் "vous" பயன்படுத்துங்கள்.',
      'அனுபவத்தைச் சொல்ல: "J’ai trois ans d’expérience dans..." / "J’ai travaillé chez ..." (... நிறுவனத்தில் வேலை செய்தேன்).',
      'Conditionnel மரியாதையாக ஒலிக்கும்: "Je voudrais savoir...", "Pourriez-vous...?"'
    ],
    vocabulary: [
      { fr: 'un entretien d’embauche', ta: 'வேலை நேர்காணல்' },
      { fr: 'un CV', ta: 'சுயவிவரம் (Resume)' },
      { fr: 'J’ai trois ans d’expérience.', ta: 'எனக்கு மூன்று ஆண்டு அனுபவம் உள்ளது.' },
      { fr: 'Quelles sont vos qualités ?', ta: 'உங்கள் பலங்கள் என்ன?' },
      { fr: 'le salaire', ta: 'சம்பளம்' },
      { fr: 'Pourriez-vous répéter ?', ta: 'மீண்டும் சொல்ல முடியுமா?' }
    ],
    quiz: [
      {
        question: '"வேலை நேர்காணல்" —',
        options: ['un entretien d’embauche', 'un rendez-vous médical', 'une réunion', 'un congé'],
        answer: 0
      },
      {
        question: 'மிகவும் மரியாதையான கேள்வி எது?',
        options: ['Répète !', 'Tu peux répéter ?', 'Pourriez-vous répéter ?', 'Quoi ?'],
        answer: 2
      },
      {
        question: 'J’ai travaillé ___ Infosys.',
        options: ['à', 'chez', 'en', 'dans'],
        answer: 1
      }
    ]
  },
  {
    id: 6,
    title: 'நிபந்தனை வினை (Conditionnel)',
    french: 'Le conditionnel présent',
    description: 'மரியாதை, விருப்பம், அறிவுரை — je voudrais, tu devrais...',
    explanation: [
      'உருவாக்கம்: futur simple இன் அடிப்படை + imparfait முடிவுகள் (-ais, -ais, -ait, -ions, -iez, -aient): parler → je parlerais.',
      'ஒழுங்கற்றவை futur போலவே: être → je serais, avoir → j’aurais, vouloir → je voudrais, pouvoir → je pourrais, devoir → je devrais.',
      'பயன்கள்: மரியாதையான வேண்டுகோள் (Pourriez-vous m’aider ?), விருப்பம் (J’aimerais voyager), அறிவுரை (Tu devrais te reposer).'
    ],
    vocabulary: [
      { fr: 'Je voudrais un renseignement.', ta: 'எனக்கு ஒரு தகவல் வேண்டும்.' },
      { fr: 'Pourriez-vous m’aider ?', ta: 'எனக்கு உதவ முடியுமா?' },
      { fr: 'Tu devrais te reposer.', ta: 'நீ ஓய்வெடுக்க வேண்டும் (அறிவுரை).' },
      { fr: 'J’aimerais visiter Paris.', ta: 'நான் பாரிஸ் செல்ல விரும்புகிறேன்.' },
      { fr: 'Ce serait génial !', ta: 'அது அருமையாக இருக்கும்!' }
    ],
    quiz: [
      {
        question: 'Tu ___ dormir plus. (devoir — அறிவுரை)',
        options: ['dois', 'devrais', 'devras', 'devais'],
        answer: 1
      },
      {
        question: 'Nous ___ venir avec vous. (aimer)',
        options: ['aimerions', 'aimons', 'aimerons', 'aimions'],
        answer: 0
      },
      {
        question: '"Pourriez-vous..." எதற்குப் பயன்படுகிறது?',
        options: ['கட்டளை', 'மரியாதையான வேண்டுகோள்', 'கடந்த காலம்', 'எதிர்மறை'],
        answer: 1
      }
    ]
  },
  {
    id: 7,
    title: 'முற்றிய கடந்த காலம்',
    french: 'Le plus-que-parfait',
    description: 'கடந்த காலத்தில் இன்னொரு செயலுக்கு முன் நடந்தது.',
    explanation: [
      'Plus-que-parfait = avoir / être (imparfait) + past participle: j’avais mangé, j’étais parti(e).',
      'இரண்டு கடந்தகாலச் செயல்களில் முதலில் நடந்ததைக் காட்ட: "Quand je suis arrivé, le film avait déjà commencé" (நான் வந்தபோது படம் ஏற்கனவே தொடங்கியிருந்தது).',
      'passé composé போலவே "être" உடன் வரும் வினைச்சொற்களில் participle மாறும்: "Elle était déjà partie."'
    ],
    vocabulary: [
      { fr: 'J’avais oublié mes clés.', ta: 'நான் என் சாவிகளை மறந்திருந்தேன்.' },
      { fr: 'Elle était déjà partie.', ta: 'அவள் ஏற்கனவே கிளம்பியிருந்தாள்.' },
      { fr: 'Nous n’avions jamais vu la mer.', ta: 'நாங்கள் அதுவரை கடலைப் பார்த்ததே இல்லை.' },
      { fr: 'Il m’a dit qu’il avait fini.', ta: 'தான் முடித்துவிட்டதாக அவன் என்னிடம் சொன்னான்.' },
      { fr: 'déjà / avant / jamais', ta: 'ஏற்கனவே / முன்பு / ஒருபோதும்' }
    ],
    quiz: [
      {
        question: 'Quand il est arrivé, nous ___ le repas. (finir)',
        options: ['avons fini', 'avions fini', 'finissons', 'finirons'],
        answer: 1
      },
      {
        question: 'Elle ___ partie avant moi.',
        options: ['avait', 'était', 'a', 'est'],
        answer: 1
      },
      {
        question: 'Plus-que-parfait எதைக் காட்டுகிறது?',
        options: ['எதிர்காலம்', 'நிகழ்காலம்', 'இன்னொரு கடந்த செயலுக்கு முன் நடந்தது', 'கட்டளை'],
        answer: 2
      }
    ]
  },
  {
    id: 8,
    title: 'Y மற்றும் En',
    french: 'Les pronoms y et en',
    description: 'இடம் மற்றும் அளவைக் குறிக்கும் சிறு சுட்டுப்பெயர்கள்.',
    explanation: [
      '"y" இடத்தை அல்லது "à + பொருள்" ஐக் குறிக்கும்: "Je vais à Paris" → "J’y vais". "Je pense à mon examen" → "J’y pense".',
      '"en" "de + பெயர்ச்சொல்" அல்லது அளவைக் குறிக்கும்: "Je mange du riz" → "J’en mange". "J’ai deux frères" → "J’en ai deux".',
      'இரண்டும் வினைச்சொல்லுக்கு முன் வரும். பிரபலமான சொற்றொடர்கள்: "On y va !" (போகலாம்!), "Il n’y en a plus" (இனி இல்லை).'
    ],
    vocabulary: [
      { fr: 'J’y vais demain.', ta: 'நான் நாளை அங்கே போகிறேன்.' },
      { fr: 'On y va !', ta: 'போகலாம்!' },
      { fr: 'Tu en veux ?', ta: 'உனக்குக் கொஞ்சம் வேண்டுமா?' },
      { fr: 'J’en ai trois.', ta: 'என்னிடம் மூன்று உள்ளன.' },
      { fr: 'Il n’y en a plus.', ta: 'இனி ஒன்றும் இல்லை.' }
    ],
    quiz: [
      {
        question: 'Tu vas au marché ? — Oui, j’___ vais.',
        options: ['en', 'y', 'le', 'lui'],
        answer: 1
      },
      {
        question: 'Tu as des enfants ? — Oui, j’___ ai deux.',
        options: ['y', 'les', 'en', 'leur'],
        answer: 2
      },
      {
        question: 'Je pense à mon voyage. → J’___ pense.',
        options: ['y', 'en', 'le', 'lui'],
        answer: 0
      }
    ]
  },
  {
    id: 9,
    title: 'உணர்வுகளை வெளிப்படுத்துதல்',
    french: 'Exprimer ses sentiments',
    description: 'மகிழ்ச்சி, பயம், ஏமாற்றம் — உணர்வுகளைச் சொல்லுதல்.',
    explanation: [
      'être + உணர்வுப் பெயரடை + de + infinitif: "Je suis content(e) de te voir" (உன்னைப் பார்த்ததில் மகிழ்ச்சி).',
      '"avoir" உடன் வரும் உணர்வுகள்: avoir peur de (பயம்), avoir envie de (விருப்பம்), avoir honte de (வெட்கம்).',
      'அன்றாடப் பேச்சு (informal): "J’en ai marre !" (எனக்குச் சலித்துவிட்டது!), "Ça m’énerve !" (இது எரிச்சலூட்டுகிறது!) — நண்பர்களிடம் மட்டும்.'
    ],
    vocabulary: [
      { fr: 'Je suis ravi(e) de vous rencontrer.', ta: 'உங்களைச் சந்தித்ததில் மிக்க மகிழ்ச்சி.' },
      { fr: 'J’ai peur des chiens.', ta: 'எனக்கு நாய்களைக் கண்டால் பயம்.' },
      { fr: 'J’ai envie de dormir.', ta: 'எனக்குத் தூங்க வேண்டும் போல் இருக்கிறது.' },
      { fr: 'Je suis déçu(e).', ta: 'நான் ஏமாற்றமடைந்தேன்.' },
      { fr: 'Je suis inquiet / inquiète.', ta: 'நான் கவலையாக இருக்கிறேன்.' },
      { fr: 'J’en ai marre !', ta: 'எனக்குச் சலித்துவிட்டது! (informal)' }
    ],
    quiz: [
      {
        question: 'J’ai ___ de sortir ce soir. (விருப்பம்)',
        options: ['peur', 'envie', 'honte', 'mal'],
        answer: 1
      },
      {
        question: '"Je suis déçu" என்பதன் பொருள்?',
        options: ['நான் மகிழ்ச்சியாக இருக்கிறேன்', 'நான் ஏமாற்றமடைந்தேன்', 'நான் பயப்படுகிறேன்', 'நான் சோர்வாக இருக்கிறேன்'],
        answer: 1
      },
      {
        question: 'Je suis content ___ te voir.',
        options: ['à', 'que', 'de', 'pour'],
        answer: 2
      }
    ]
  },
  {
    id: 10,
    title: 'ஊடகங்களும் செய்திகளும்',
    french: 'Les médias et l’actualité',
    description: 'செய்திகளைப் புரிந்துகொள்ளுதல் மற்றும் விவாதித்தல்.',
    explanation: [
      'தகவலின் ஆதாரத்தைச் சொல்ல: "selon" / "d’après" (... படி): "Selon les experts, ..." (நிபுணர்களின் கூற்றுப்படி).',
      'பத்திரிகை நிபந்தனை வினை: உறுதிப்படுத்தப்படாத செய்திக்கு conditionnel பயன்படும்: "Il y aurait dix blessés" (பத்துப் பேர் காயமடைந்திருக்கலாம்).',
      'பொய்ச் செய்திகளைப் பற்றிப் பேச: "une fausse information" / "les fake news", "vérifier ses sources" (ஆதாரங்களைச் சரிபார்த்தல்).'
    ],
    vocabulary: [
      { fr: 'les informations / les infos', ta: 'செய்திகள்' },
      { fr: 'un article de journal', ta: 'செய்தித்தாள் கட்டுரை' },
      { fr: 'les réseaux sociaux', ta: 'சமூக ஊடகங்கள்' },
      { fr: 'selon / d’après', ta: '... படி / ... கூற்றுப்படி' },
      { fr: 'une fausse information', ta: 'பொய்ச் செய்தி' },
      { fr: 'vérifier ses sources', ta: 'ஆதாரங்களைச் சரிபார்த்தல்' }
    ],
    quiz: [
      {
        question: '"Selon le journal..." என்பதன் பொருள்?',
        options: ['செய்தித்தாளுக்கு எதிராக', 'செய்தித்தாளின்படி', 'செய்தித்தாள் இல்லாமல்', 'செய்தித்தாளுக்காக'],
        answer: 1
      },
      {
        question: '"Il y aurait dix blessés" — இந்தச் செய்தி:',
        options: ['உறுதியானது', 'உறுதிப்படுத்தப்படவில்லை', 'கடந்த காலம்', 'பொய்'],
        answer: 1
      },
      {
        question: '"les réseaux sociaux" —',
        options: ['செய்தித்தாள்கள்', 'தொலைக்காட்சி', 'சமூக ஊடகங்கள்', 'வானொலி'],
        answer: 2
      }
    ]
  }
];

const B2 = [
  {
    id: 1,
    title: 'Subjonctif',
    french: 'Le subjonctif présent',
    description: 'விருப்பம், தேவை, உணர்வு ஆகியவற்றை வெளிப்படுத்துதல்.',
    explanation: [
      '"que" க்குப் பிறகு விருப்பம், கட்டாயம், உணர்வு, சந்தேகம் வந்தால் subjonctif பயன்படும்: "Il faut que tu viennes."',
      'உருவாக்கம்: ils வடிவம் (ils parlent) → "-ent" நீக்கி -e, -es, -e, -ions, -iez, -ent சேர்க்கவும்.',
      'ஒழுங்கற்றவை: être → que je sois, avoir → que j’aie, faire → que je fasse, aller → que j’aille.'
    ],
    vocabulary: [
      { fr: 'Il faut que je parte.', ta: 'நான் கிளம்ப வேண்டும்.' },
      { fr: 'Je veux que tu sois heureux.', ta: 'நீ மகிழ்ச்சியாக இருக்க வேண்டும் என விரும்புகிறேன்.' },
      { fr: 'Je suis content que vous soyez là.', ta: 'நீங்கள் இங்கே இருப்பதில் மகிழ்ச்சி.' },
      { fr: 'bien que + subjonctif', ta: '... இருந்தபோதிலும்' },
      { fr: 'pour que + subjonctif', ta: '... என்பதற்காக' }
    ],
    quiz: [
      {
        question: 'Il faut que tu ___ tes devoirs. (faire)',
        options: ['fais', 'fasses', 'feras', 'faisais'],
        answer: 1
      },
      {
        question: 'Je veux qu’il ___ là. (être)',
        options: ['est', 'soit', 'sera', 'était'],
        answer: 1
      },
      {
        question: 'Bien qu’elle ___ fatiguée, elle travaille.',
        options: ['est', 'soit', 'était', 'sera'],
        answer: 1
      }
    ]
  },
  {
    id: 2,
    title: 'நிபந்தனை வாக்கியங்கள்',
    french: 'Les phrases hypothétiques avec « si »',
    description: 'Si + imparfait, conditionnel — கற்பனைச் சூழ்நிலைகள்.',
    explanation: [
      'உண்மையான நிபந்தனை: si + présent → futur. "Si tu étudies, tu réussiras."',
      'கற்பனை (நிகழ்காலம்): si + imparfait → conditionnel présent. "Si j’avais de l’argent, je voyagerais."',
      'கடந்த காலக் கற்பனை: si + plus-que-parfait → conditionnel passé. "Si j’avais su, je serais venu." "si" க்குப் பிறகு conditionnel ஒருபோதும் வராது!'
    ],
    vocabulary: [
      { fr: 'Si j’étais riche, j’achèterais une maison.', ta: 'நான் பணக்காரனாக இருந்தால், ஒரு வீடு வாங்குவேன்.' },
      { fr: 'Si tu viens, on ira au cinéma.', ta: 'நீ வந்தால், நாம் சினிமாவுக்குப் போவோம்.' },
      { fr: 'Si j’avais su...', ta: 'எனக்குத் தெரிந்திருந்தால்...' },
      { fr: 'À ta place, je...', ta: 'உன் இடத்தில் நான் இருந்தால்...' },
      { fr: 'au cas où', ta: 'ஒருவேளை ... என்றால்' }
    ],
    quiz: [
      {
        question: 'Si j’___ le temps, je lirais plus.',
        options: ['ai', 'aurais', 'avais', 'aurai'],
        answer: 2
      },
      {
        question: 'Si tu travailles bien, tu ___.',
        options: ['réussiras', 'réussirais', 'réussissais', 'aies réussi'],
        answer: 0
      },
      {
        question: 'Si nous avions su, nous ___ plus tôt.',
        options: ['partirions', 'serions partis', 'partons', 'partirons'],
        answer: 1
      }
    ]
  },
  {
    id: 3,
    title: 'செயப்பாட்டு வினை',
    french: 'La voix passive',
    description: 'Être + participe passé — செயலை முன்னிலைப்படுத்துதல்.',
    explanation: [
      'செயப்பாட்டு வினை = être (தேவையான காலத்தில்) + past participle. செய்பவர் "par" மூலம் சொல்லப்படுவார்.',
      'செய்வினை: "Le chef prépare le repas." → செயப்பாட்டு வினை: "Le repas est préparé par le chef."',
      'Participle எழுவாயின் பால்/எண்ணுக்கு ஏற்ப மாறும்: "La lettre a été écrite."'
    ],
    vocabulary: [
      { fr: 'Le pont a été construit en 1900.', ta: 'அந்தப் பாலம் 1900 இல் கட்டப்பட்டது.' },
      { fr: 'La décision sera prise demain.', ta: 'முடிவு நாளை எடுக்கப்படும்.' },
      { fr: 'Ce livre est lu par des millions de gens.', ta: 'இந்தப் புத்தகம் கோடிக்கணக்கானோரால் படிக்கப்படுகிறது.' },
      { fr: 'être apprécié(e) de tous', ta: 'எல்லோராலும் விரும்பப்படுதல்' }
    ],
    quiz: [
      {
        question: 'La maison ___ par mon grand-père. (construire, passé composé)',
        options: ['a construit', 'a été construite', 'est construit', 'était construire'],
        answer: 1
      },
      {
        question: 'செயப்பாட்டு வினையில் செய்பவரை அறிமுகப்படுத்தும் சொல்?',
        options: ['pour', 'par', 'avec', 'sur'],
        answer: 1
      },
      {
        question: 'Les résultats ___ demain. (annoncer, futur)',
        options: ['seront annoncés', 'sont annoncé', 'annonceront', 'ont annoncés'],
        answer: 0
      }
    ]
  },
  {
    id: 4,
    title: 'இணைப்புச் சொற்கள்',
    french: 'Les connecteurs logiques',
    description: 'கட்டுரை மற்றும் விவாதங்களில் கருத்துக்களை இணைத்தல்.',
    explanation: [
      'காரணம்: parce que, car, puisque, grâce à (நல்ல காரணம்), à cause de (கெட்ட காரணம்).',
      'விளைவு: donc, alors, c’est pourquoi, par conséquent.',
      'எதிர்மறை: mais, pourtant, cependant, en revanche, alors que.'
    ],
    vocabulary: [
      { fr: 'cependant', ta: 'இருப்பினும்' },
      { fr: 'par conséquent', ta: 'அதன் விளைவாக' },
      { fr: 'grâce à', ta: '... காரணமாக (நன்மையாக)' },
      { fr: 'à cause de', ta: '... காரணமாக (தீமையாக)' },
      { fr: 'en revanche', ta: 'மாறாக' },
      { fr: 'd’ailleurs', ta: 'மேலும் / அதோடு' }
    ],
    quiz: [
      {
        question: 'J’ai réussi ___ ton aide. (நேர்மறைக் காரணம்)',
        options: ['à cause de', 'grâce à', 'pourtant', 'donc'],
        answer: 1
      },
      {
        question: 'Il pleuvait, ___ nous sommes restés à la maison.',
        options: ['cependant', 'donc', 'bien que', 'alors que'],
        answer: 1
      },
      {
        question: '"இருப்பினும்" —',
        options: ['cependant', 'car', 'ensuite', 'puisque'],
        answer: 0
      }
    ]
  },
  {
    id: 5,
    title: 'அறிவிப்புப் பேச்சு',
    french: 'Le discours indirect',
    description: 'மற்றவர்கள் சொன்னதை அறிவித்தல்.',
    explanation: [
      'நேர் பேச்சு: Il dit : « Je suis fatigué. » → அறிவிப்புப் பேச்சு: Il dit qu’il est fatigué.',
      'கடந்த காலத்தில் அறிவிக்கும்போது காலம் மாறும்: présent → imparfait, passé composé → plus-que-parfait, futur → conditionnel.',
      'கேள்விகள்: « Tu viens ? » → Il demande si je viens. « Où vas-tu ? » → Il demande où je vais.'
    ],
    vocabulary: [
      { fr: 'Elle a dit qu’elle viendrait.', ta: 'அவள் வருவேன் என்று சொன்னாள்.' },
      { fr: 'Il m’a demandé si j’étais libre.', ta: 'நான் சும்மா இருக்கிறேனா என்று அவன் கேட்டான்.' },
      { fr: 'Ils ont expliqué qu’ils avaient raté le train.', ta: 'ரயிலைத் தவறவிட்டதாக அவர்கள் விளக்கினர்.' },
      { fr: 'affirmer / répondre / ajouter', ta: 'உறுதிப்படுத்துதல் / பதிலளித்தல் / சேர்த்தல்' }
    ],
    quiz: [
      {
        question: 'Il a dit : « Je suis malade. » → Il a dit qu’il ___ malade.',
        options: ['est', 'était', 'sera', 'soit'],
        answer: 1
      },
      {
        question: 'Elle m’a demandé : « Tu viens ? » → Elle m’a demandé ___ je venais.',
        options: ['que', 'si', 'qu’', 'quoi'],
        answer: 1
      },
      {
        question: 'Il a dit : « Je partirai. » → Il a dit qu’il ___.',
        options: ['partira', 'partirait', 'part', 'est parti'],
        answer: 1
      }
    ]
  },
  {
    id: 6,
    title: 'Gérondif',
    french: 'Le gérondif',
    description: 'en + participe présent — ஒரே நேரத்தில் நடக்கும் செயல்கள்.',
    explanation: [
      'உருவாக்கம்: nous வடிவத்திலிருந்து "-ons" நீக்கி "-ant" சேர்த்து முன்னால் "en": nous parlons → en parlant, nous faisons → en faisant.',
      'மூன்று ஒழுங்கற்றவை: être → en étant, avoir → en ayant, savoir → en sachant.',
      'பயன்கள்: ஒரே நேரம் (Il travaille en écoutant de la musique), வழிமுறை (C’est en forgeant qu’on devient forgeron — பழகப் பழகத்தான் கைவரும்), நிபந்தனை (En travaillant dur, tu réussiras).'
    ],
    vocabulary: [
      { fr: 'en marchant', ta: 'நடந்துகொண்டே' },
      { fr: 'en attendant', ta: 'காத்திருக்கும்போது / அதுவரை' },
      { fr: 'Il lit en mangeant.', ta: 'அவன் சாப்பிட்டுக்கொண்டே படிக்கிறான்.' },
      { fr: 'Il s’est blessé en tombant.', ta: 'விழுந்ததில் அவன் காயமடைந்தான்.' },
      { fr: 'En travaillant dur, tu réussiras.', ta: 'கடினமாக உழைத்தால், நீ வெற்றி பெறுவாய்.' }
    ],
    quiz: [
      {
        question: '"faire" இன் gérondif —',
        options: ['en fairant', 'en faisant', 'en fait', 'en faisons'],
        answer: 1
      },
      {
        question: '"savoir" இன் gérondif —',
        options: ['en savant', 'en sachant', 'en sait', 'en savoir'],
        answer: 1
      },
      {
        question: '"Elle chante en cuisinant" என்பதன் பொருள்?',
        options: ['அவள் சமைத்த பிறகு பாடுகிறாள்', 'அவள் சமைத்துக்கொண்டே பாடுகிறாள்', 'அவள் பாடிய பின் சமைக்கிறாள்', 'அவள் சமைக்க விரும்புகிறாள்'],
        answer: 1
      }
    ]
  },
  {
    id: 7,
    title: 'வாதக் கட்டுரை அமைத்தல்',
    french: 'Organiser une argumentation',
    description: 'DELF B2 கட்டுரைக்கான அமைப்பு மற்றும் சொற்கள்.',
    explanation: [
      'வாதக் கட்டுரையின் அமைப்பு: அறிமுகம் (introduction) → வாதங்கள் (arguments) → எதிர்வாதங்கள் (contre-arguments) → முடிவுரை (conclusion).',
      'தொடங்க: "Tout d’abord", "Premièrement". சேர்க்க: "De plus", "En outre". எதிர்க்க: "Néanmoins", "Toutefois".',
      'முடிக்க: "En conclusion", "Pour conclure", "En définitive". எதிர் கருத்தை ஏற்றுக்கொண்டு மறுக்க: "Il est vrai que..., mais..."'
    ],
    vocabulary: [
      { fr: 'Tout d’abord, ...', ta: 'முதலாவதாக, ...' },
      { fr: 'De plus / En outre', ta: 'மேலும் / அதோடு' },
      { fr: 'Néanmoins / Toutefois', ta: 'இருப்பினும் / ஆயினும்' },
      { fr: 'Il est vrai que..., mais...', ta: '... என்பது உண்மைதான், ஆனால்...' },
      { fr: 'Il convient de noter que...', ta: '... என்பதைக் கவனிக்க வேண்டும்' },
      { fr: 'En conclusion, ...', ta: 'முடிவாக, ...' }
    ],
    quiz: [
      {
        question: 'கட்டுரையை முடிக்கப் பொருத்தமானது —',
        options: ['Tout d’abord', 'En conclusion', 'De plus', 'Premièrement'],
        answer: 1
      },
      {
        question: 'இன்னொரு வாதத்தைச் சேர்க்க —',
        options: ['Néanmoins', 'En outre', 'Pour conclure', 'Bien que'],
        answer: 1
      },
      {
        question: '"Néanmoins" என்பதன் பொருள்?',
        options: ['ஆகவே', 'இருப்பினும்', 'முதலில்', 'உதாரணமாக'],
        answer: 1
      }
    ]
  },
  {
    id: 8,
    title: 'மரபுத்தொடர்கள்',
    french: 'Les expressions idiomatiques',
    description: 'நேரடிப் பொருள் இல்லாத பிரபலமான பிரெஞ்சு மரபுத்தொடர்கள்.',
    explanation: [
      'மரபுத்தொடர்களை (expressions idiomatiques) சொல்லுக்குச் சொல் மொழிபெயர்க்க முடியாது — தமிழில் "கை கொடுத்தல்" போல.',
      'பிரெஞ்சுக்காரர்கள் அன்றாடப் பேச்சில் இவற்றை அடிக்கடி பயன்படுத்துவர். இவற்றைப் புரிந்துகொள்வது B2 நிலைக்கு முக்கியம்.',
      'கவனம்: சில மரபுத்தொடர்கள் informal — நேர்காணல், கடிதங்களில் தவிர்க்கவும்.'
    ],
    vocabulary: [
      { fr: 'poser un lapin à quelqu’un', ta: 'சந்திப்புக்கு வராமல் ஏமாற்றுதல் (நேரடி: முயல் வைத்தல்)' },
      { fr: 'coûter les yeux de la tête', ta: 'மிக அதிக விலை (நேரடி: தலையின் கண்கள் அளவு விலை)' },
      { fr: 'Il pleut des cordes.', ta: 'கனமழை பெய்கிறது (நேரடி: கயிறுகள் பெய்கின்றன)' },
      { fr: 'avoir le cafard', ta: 'மனச்சோர்வாக இருத்தல்' },
      { fr: 'avoir un poil dans la main', ta: 'மிகவும் சோம்பேறியாக இருத்தல்' },
      { fr: 'Ce n’est pas la mer à boire.', ta: 'அது அவ்வளவு கடினமல்ல.' }
    ],
    quiz: [
      {
        question: '"Il m’a posé un lapin" — என்ன நடந்தது?',
        options: ['அவன் எனக்கு முயல் கொடுத்தான்', 'அவன் சந்திப்புக்கு வரவில்லை', 'அவன் என்னை அழைத்தான்', 'அவன் தாமதமாக வந்தான்'],
        answer: 1
      },
      {
        question: '"Ce téléphone coûte les yeux de la tête" —',
        options: ['இது மலிவானது', 'இது மிக விலை அதிகம்', 'இது உடைந்துவிட்டது', 'இது புதியது'],
        answer: 1
      },
      {
        question: '"Ce n’est pas la mer à boire" —',
        options: ['அது மிகக் கடினம்', 'அது அவ்வளவு கடினமல்ல', 'எனக்குத் தாகம்', 'கடல் தொலைவில் உள்ளது'],
        answer: 1
      }
    ]
  },
  {
    id: 9,
    title: 'விட்டுக்கொடுப்பு வாக்கியங்கள்',
    french: 'Exprimer la concession',
    description: 'bien que, malgré, même si, avoir beau.',
    explanation: [
      'bien que / quoique + subjonctif: "Bien qu’il soit riche, il n’est pas heureux" (அவன் பணக்காரனாக இருந்தாலும், மகிழ்ச்சியாக இல்லை).',
      'malgré + பெயர்ச்சொல்: "Malgré la pluie, nous sommes sortis". même si + indicatif: "Même si tu insistes, je ne viendrai pas".',
      'avoir beau + infinitif (எவ்வளவு ... செய்தாலும்): "J’ai beau étudier, je ne comprends pas" (எவ்வளவு படித்தாலும் புரியவில்லை).'
    ],
    vocabulary: [
      { fr: 'Bien qu’il soit fatigué, il travaille.', ta: 'சோர்வாக இருந்தாலும், அவன் வேலை செய்கிறான்.' },
      { fr: 'Malgré la pluie, ...', ta: 'மழை பெய்தாலும், ...' },
      { fr: 'Même si c’est difficile, ...', ta: 'கடினமாக இருந்தாலும், ...' },
      { fr: 'J’ai beau essayer, ...', ta: 'எவ்வளவு முயன்றாலும், ...' },
      { fr: 'quand même', ta: 'அப்படியிருந்தும்' }
    ],
    quiz: [
      {
        question: '___ la pluie, le match a continué.',
        options: ['Bien que', 'Malgré', 'Même si', 'Avoir beau'],
        answer: 1
      },
      {
        question: 'Même si tu ___ raison, je ne changerai pas d’avis. (avoir)',
        options: ['aies', 'as', 'aurais', 'ayant'],
        answer: 1
      },
      {
        question: 'Bien qu’il ___ tard, nous continuons. (être)',
        options: ['est', 'soit', 'sera', 'était'],
        answer: 1
      }
    ]
  },
  {
    id: 10,
    title: 'முறைசார் கடிதம்',
    french: 'La lettre formelle',
    description: 'அலுவல் கடிதம் மற்றும் மின்னஞ்சல் எழுதும் முறை.',
    explanation: [
      'தொடக்கம்: பெயர் தெரியாவிட்டால் "Madame, Monsieur," — தெரிந்தால் "Madame Dupont,". எப்போதும் "vous" பயன்படுத்துங்கள்.',
      'நோக்கத்தைச் சொல்ல: "Je vous écris afin de..." (... க்காக எழுதுகிறேன்), "Suite à notre conversation téléphonique, ..." (நமது தொலைபேசி உரையாடலைத் தொடர்ந்து).',
      'முடிவு: "Dans l’attente de votre réponse," + மரியாதைச் சொற்றொடர்: "Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées."'
    ],
    vocabulary: [
      { fr: 'Madame, Monsieur,', ta: 'மதிப்பிற்குரிய ஐயா / அம்மையீர்,' },
      { fr: 'Je vous écris afin de...', ta: '... க்காக உங்களுக்கு எழுதுகிறேன்' },
      { fr: 'Suite à notre entretien, ...', ta: 'நமது சந்திப்பைத் தொடர்ந்து, ...' },
      { fr: 'Je vous serais reconnaissant(e) de...', ta: '... செய்தால் நன்றியுடையவனாக இருப்பேன்' },
      { fr: 'Dans l’attente de votre réponse, ...', ta: 'உங்கள் பதிலை எதிர்பார்த்து, ...' },
      { fr: 'Veuillez agréer mes salutations distinguées.', ta: 'என் மரியாதையான வணக்கங்களை ஏற்றுக்கொள்ளுங்கள்.' }
    ],
    quiz: [
      {
        question: 'பெயர் தெரியாத நபருக்குக் கடிதம் தொடங்க —',
        options: ['Salut,', 'Cher ami,', 'Madame, Monsieur,', 'Coucou,'],
        answer: 2
      },
      {
        question: '"afin de" என்பதன் பொருள்?',
        options: ['இருந்தாலும்', '... க்காக (நோக்கம்)', 'பின்னர்', 'ஏனென்றால்'],
        answer: 1
      },
      {
        question: 'முறைசார் கடிதத்தின் பொருத்தமான முடிவு —',
        options: ['Bisous !', 'À plus !', 'Veuillez agréer mes salutations distinguées.', 'Salut !'],
        answer: 2
      }
    ]
  }
];

// Programme lessons live in ./content/<level>-<section>.js (e.g. a1-grammaire.js),
// each exporting `default` an array of lessons. They are merged here by level.
const contentModules = import.meta.glob('./content/*.js', { eager: true });

function mergeContent() {
  const merged = { A1: [...A1], A2: [...A2], B1: [...B1], B2: [...B2] };
  for (const [path, module] of Object.entries(contentModules)) {
    const level = path.split('/').pop().split('-')[0].toUpperCase();
    if (merged[level]) merged[level].push(...module.default);
  }
  for (const level of Object.keys(merged)) merged[level].sort((a, b) => a.id - b.id);
  return merged;
}

export const lessonsByLevel = mergeContent();

export function getLessons(level) {
  return lessonsByLevel[level] ?? [];
}

export function getLesson(level, lessonId) {
  return getLessons(level).find((lesson) => lesson.id === Number(lessonId)) ?? null;
}

export const totalLessonCount = Object.values(lessonsByLevel).reduce(
  (sum, list) => sum + list.length,
  0
);

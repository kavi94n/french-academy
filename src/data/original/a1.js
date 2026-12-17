// Leçons d'origine du niveau A1 (les 44 premières leçons du site, avant le programme officiel).
// Chaque leçon : explanation (tamoul), vocabulary (français → tamoul), quiz (answer = index de la bonne option).
// Leurs illustrations sont dans ../visuals.js, sous la clé "A1-<id>".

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
        fr: 'Quel son représente « ç » ?', question: '"ç" எந்த ஒலியைக் குறிக்கிறது?',
        options: ['க', 'ஸ', 'ச', 'ஷ'],
        answer: 1
      },
      {
        fr: 'Dans « petit », quelle lettre ne se prononce pas ?', question: '"petit" என்ற சொல்லில் எந்த எழுத்து உச்சரிக்கப்படுவதில்லை?',
        options: ['p', 'e', 'கடைசி t', 'i'],
        answer: 2
      },
      {
        fr: 'Combien de lettres y a-t-il dans l’alphabet français ?', question: 'பிரெஞ்சு எழுத்துக்களில் எத்தனை எழுத்துக்கள் உள்ளன?',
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
      '"Salut" நண்பர்களுக்கு மட்டும் — இது முறைசாரா வாழ்த்து.',
      'விடைபெறும்போது "Au revoir" அல்லது "À bientôt" (விரைவில் சந்திப்போம்) சொல்லுங்கள்.'
    ],
    vocabulary: [
      { fr: 'Bonjour', ta: 'வணக்கம் (காலை/பகல்)' },
      { fr: 'Bonsoir', ta: 'மாலை வணக்கம்' },
      { fr: 'Salut', ta: 'வணக்கம் (நண்பர்களுக்கு, எளிய நடை)' },
      { fr: 'Au revoir', ta: 'போய் வருகிறேன்' },
      { fr: 'Merci', ta: 'நன்றி' },
      { fr: 'Comment allez-vous ?', ta: 'நீங்கள் எப்படி இருக்கிறீர்கள்? (மரியாதை)' },
      { fr: 'Ça va bien, merci.', ta: 'நன்றாக இருக்கிறேன், நன்றி.' }
    ],
    quiz: [
      {
        fr: 'Que dites-vous quand vous rencontrez quelqu’un le soir ?', question: 'மாலையில் ஒருவரைச் சந்திக்கும்போது என்ன சொல்வீர்கள்?',
        options: ['Bonjour', 'Bonsoir', 'Bonne nuit', 'Merci'],
        answer: 1
      },
      {
        fr: 'Quelle salutation utilise-t-on seulement avec un ami ?', question: 'நண்பருக்கு மட்டும் பயன்படுத்தும் வாழ்த்து எது?',
        options: ['Salut', 'Bonsoir', 'Au revoir', 'Comment allez-vous ?'],
        answer: 0
      },
      {
        fr: 'Quel mot dit-on pour remercier quelqu’un ?', question: '"நன்றி" என்பதற்கான பிரெஞ்சுச் சொல் எது?',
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
        fr: 'Comment dit-on correctement « J’ai 30 ans » ?', question: '"எனக்கு 30 வயது" என்பதன் சரியான பிரெஞ்சு வடிவம் எது?',
        options: ['Je suis 30 ans.', 'J’ai 30 ans.', 'Je 30 ans.', 'J’ai 30 années.'],
        answer: 1
      },
      {
        fr: 'Que veut dire « Je m’appelle Kumar » ?', question: '"Je m’appelle Kumar" என்பதன் பொருள் என்ன?',
        options: ['நான் குமாரை அழைக்கிறேன்', 'என் பெயர் குமார்', 'குமார் என் நண்பர்', 'நான் குமாருடன் இருக்கிறேன்'],
        answer: 1
      },
      {
        fr: '« J’habite à Chennai » — quelle est la bonne phrase ?', question: '"நான் சென்னையில் வசிக்கிறேன்" — சரியான வாக்கியம்?',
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
        fr: '« quatre-vingts », c’est quel nombre ?', question: '"quatre-vingts" எந்த எண்?',
        options: ['40', '24', '80', '90'],
        answer: 2
      },
      {
        fr: '« mardi », c’est quel jour ?', question: '"mardi" எந்த நாள்?',
        options: ['திங்கள்', 'செவ்வாய்', 'புதன்', 'வியாழன்'],
        answer: 1
      },
      {
        fr: 'Comment dit-on « le 1er mai » en français ?', question: 'மே 1 ஐ பிரெஞ்சில் எப்படிச் சொல்வது?',
        options: ['le un mai', 'le premier mai', 'le première mai', 'mai un'],
        answer: 1
      }
    ]
  },
  {
    id: 5,
    title: 'தனிப்பட்ட சுட்டுப்பெயர்கள் (pronom)',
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
        fr: 'Quel pronom utilise-t-on pour parler à un professeur ?', question: 'ஆசிரியரிடம் பேசும்போது எந்தச் சுட்டுப்பெயர் (pronom) பொருத்தமானது?',
        options: ['tu', 'vous', 'il', 'nous'],
        answer: 1
      },
      {
        fr: 'Quel pronom pour deux femmes et un homme ?', question: 'இரண்டு பெண்களையும் ஒரு ஆணையும் குறிக்க எது?',
        options: ['elles', 'ils', 'nous', 'elle'],
        answer: 1
      },
      {
        fr: 'Que veut dire « Nous » ?', question: '"Nous" என்பதன் பொருள்?',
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
        fr: '« J’ai soif » — la bonne phrase —', question: '"எனக்குத் தாகமாக இருக்கிறது" —',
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
        fr: 'Quelle est la bonne forme devant « école » ?', question: '"école" முன் வரும் சரியான வடிவம்?',
        options: ['le école', 'la école', 'l’école', 'les école'],
        answer: 2
      },
      {
        fr: '« Un livre » — la bonne forme —', question: '"ஒரு புத்தகம்" —',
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
    description: 'குடும்ப உறுப்பினர்கள் மற்றும் உடைமைச் (possession) சொற்கள் (mon, ma, mes).',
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
        fr: '« Ma mère » — la bonne forme —', question: '"என் அம்மா" —',
        options: ['mon mère', 'ma mère', 'mes mère', 'me mère'],
        answer: 1
      },
      {
        fr: '« Mes parents » — la bonne forme —', question: '"என் பெற்றோர்" —',
        options: ['mon parents', 'ma parents', 'mes parents', 'mon parent'],
        answer: 2
      },
      {
        fr: 'Priya dit : « C’est son frère. » Que veut dire cette phrase ?', question: 'பிரியா சொல்கிறாள்: "C’est son frère." இதன் பொருள்?',
        options: ['அது அவளுடைய சகோதரி', 'அது அவனுடைய/அவளுடைய சகோதரன்', 'அது என் சகோதரன்', 'அது உன் சகோதரன்'],
        answer: 1
      }
    ]
  },
  {
    id: 10,
    title: 'நிறங்களும் உடைகளும்',
    french: 'Les couleurs et les vêtements',
    description: 'நிறங்கள், உடைகள் மற்றும் பெயரடைகளின் (adjectif) இணக்கம் (accord).',
    explanation: [
      'பிரெஞ்சில் நிறம் பெரும்பாலும் பெயர்ச்சொல்லுக்குப் பின்னால் வரும்: "une robe rouge" (ஒரு சிவப்பு உடை).',
      'பெயரடை (adjectif) பெயர்ச்சொல்லின் பால், எண்ணுக்கு ஏற்ப மாறும்: பெண்பாலுக்கு "-e", பன்மைக்கு "-s" சேர்க்கவும்: un pantalon vert → une chemise verte → des chaussures vertes.',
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
        fr: 'Quelle est la phrase correcte ?', question: 'சரியான வாக்கியம் எது?',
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
      'எதிர்மறையில் (négation) du, de la, des எல்லாம் "de" ஆக மாறும்: "Je mange du poulet" → "Je ne mange pas de poulet".',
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
        fr: 'Que sont « les légumes » ?', question: '"les légumes" என்றால்?',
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
        fr: '« Il est quatre heures moins le quart » — quelle heure est-il ?', question: '"Il est quatre heures moins le quart" — மணி என்ன?',
        options: ['4:15', '4:45', '3:45', '3:15'],
        answer: 2
      },
      {
        fr: 'Douze heures en milieu de journée —', question: 'நண்பகல் 12 மணி —',
        options: ['minuit', 'midi', 'douze', 'le soir'],
        answer: 1
      }
    ]
  },
  {
    id: 13,
    title: 'எதிர்மறை (négation) மற்றும் கேள்விகள்',
    french: 'La négation et les questions',
    description: 'ne ... pas, Est-ce que, மற்றும் கேள்விச் சொற்கள்.',
    explanation: [
      'எதிர்மறை (négation): வினைச்சொல்லை "ne ... pas" இரண்டு பக்கமும் சூழ்ந்து வரும்: "Je parle" → "Je ne parle pas". உயிரெழுத்துக்கு முன் "ne" → "n’": "Je n’aime pas".',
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
        fr: '« Je ne comprends pas » — la bonne phrase —', question: '"எனக்குப் புரியவில்லை" —',
        options: ['Je comprends pas ne.', 'Je ne comprends pas.', 'Je pas comprends.', 'Ne je comprends pas.'],
        answer: 1
      },
      {
        question: 'Je ___ aime pas le café.',
        options: ['ne', 'n’', 'pas', 'non'],
        answer: 1
      },
      {
        fr: 'Que veut dire « où » ?', question: '"où" என்பதன் பொருள்?',
        options: ['எப்போது', 'யார்', 'எங்கே', 'ஏன்'],
        answer: 2
      },
      {
        fr: 'Pour demander « pourquoi ? » —', question: '"ஏன்?" என்று கேட்க —',
        options: ['Comment ?', 'Pourquoi ?', 'Combien ?', 'Quand ?'],
        answer: 1
      }
    ]
  }
];

export default A1;

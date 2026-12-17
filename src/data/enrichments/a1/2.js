// Leçon A1-2 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "வணக்கம்" நாள் முழுவதும் பொருந்தும். பிரெஞ்சில் நேரத்தையும் நபரையும் பொறுத்து வணக்கம் மாறுகிறது: பகலில் Bonjour, மாலையில் Bonsoir, நண்பர்களிடம் Salut. "நீ, நீங்கள்" போலவே tu, vous என்ற மரியாதை வேறுபாடும் உண்டு.',
    mistakes: [
      { wrong: 'Bonne nuit ! (le soir, en arrivant)', right: 'Bonsoir !', why: 'Bonne nuit தூங்கப் போகும்போது மட்டும்; மாலையில் சந்திக்கும்போது Bonsoir.' },
      { wrong: 'Salut, Monsieur !', right: 'Bonjour, Monsieur !', why: 'Salut நெருக்கமானவர்களுக்கு மட்டும்; தெரியாதவர்களுக்கு Bonjour.' }
    ],
    tip: 'கடை, பேருந்து, அலுவலகம் எங்கும் முதலில் "Bonjour" சொல்லுங்கள்; பிரான்ஸில் இது மிக முக்கியமான மரியாதை.'
  },
  objectives: [
    'நேரத்துக்கும் நபருக்கும் ஏற்ப வணக்கம் சொல்லுதல் (Bonjour, Bonsoir, Salut).',
    'நலம் விசாரித்தல், அதற்குப் பதில் சொல்லுதல் (Comment allez-vous ? Ça va ?).',
    'மரியாதையாக விடைபெறுதல், நன்றி சொல்லுதல்.'
  ],
  details: [
    {
      title: 'Bonjour, Bonsoir, Salut',
      ta: 'Bonjour = பகல் முழுவதும் எல்லோருக்கும் சொல்லும் வணக்கம். கடைக்குள் நுழையும்போதும் பேருந்தில் ஏறும்போதும் "Bonjour" சொல்வது பிரான்ஸில் மிக முக்கியமான மரியாதை; சொல்லாவிட்டால் மரியாதைக் குறைவாகத் தோன்றும். மாலையில் (ஏறக்குறைய ஆறு மணிக்குப் பின்) Bonsoir. Salut நண்பர்கள், குடும்பத்தினர், சக மாணவர்களிடம் மட்டும்; வணக்கம் சொல்லவும் விடைபெறவும் இதையே பயன்படுத்தலாம்.'
    },
    {
      title: 'tu அல்லது vous?',
      ta: 'தமிழில் "நீ, நீங்கள்" இருப்பது போலவே பிரெஞ்சில் tu, vous. தெரியாதவர்கள், பெரியவர்கள், கடை, அலுவலகம் → vous: "Comment allez-vous ?". நண்பர்கள், குழந்தைகள், குடும்பம் → tu: "Comment vas-tu ?" அல்லது எளிதாக "Ça va ?". சந்தேகம் இருந்தால் vous சொல்லுங்கள்; மற்றவர் "On se tutoie ?" என்று கேட்டால் tu-க்கு மாறலாம்.'
    },
    {
      title: 'விடைபெறுதல்',
      ta: 'Au revoir எல்லோருக்கும் பொருந்தும். À bientôt (விரைவில் சந்திப்போம்), À demain (நாளை சந்திப்போம்), Bonne journée (நல்ல நாளாக அமையட்டும்), Bonne soirée (நல்ல மாலையாக அமையட்டும்). Bonne nuit (இனிய இரவு) தூங்கப் போகும்போது மட்டும்; மாலையில் ஒருவரைச் சந்திக்கும்போது "Bonne nuit" சொல்லக் கூடாது.'
    }
  ],
  rules: [
    { fr: 'Bonjour : la journée, pour tout le monde', ta: 'பகலில், எல்லோருக்கும்' },
    { fr: 'Bonsoir : le soir (vers 18 h)', ta: 'மாலையில்' },
    { fr: 'Salut : amis et famille seulement', ta: 'நெருக்கமானவர்களுக்கு மட்டும்' },
    { fr: 'vous : poli, personnes inconnues · tu : amis, famille', ta: 'மரியாதைக்கு vous, நெருக்கத்துக்கு tu' }
  ],
  formation: [
    { pattern: 'Bonjour + Monsieur / Madame (+ nom)', ta: 'மரியாதையான வணக்கம் → Bonjour Madame.' },
    { pattern: 'Comment allez-vous ? → Je vais bien, merci. Et vous ?', ta: 'மரியாதையான நலம் விசாரிப்பு, பதில், திருப்பிக் கேட்டல்' },
    { pattern: 'Ça va ? → Ça va (bien), et toi ?', ta: 'நண்பர்களிடம் எளிய நடை' }
  ],
  examples: [
    { fr: 'Bonjour Madame !', ta: 'வணக்கம் அம்மா!' },
    { fr: 'Bonsoir, Monsieur Martin.', ta: 'மாலை வணக்கம், மார்ட்டின் அவர்களே.' },
    { fr: 'Salut Kavi, ça va ?', ta: 'கவி, எப்படி இருக்கிறாய்?' },
    { fr: 'Comment allez-vous ?', ta: 'நீங்கள் எப்படி இருக்கிறீர்கள்?' },
    { fr: 'Très bien, merci. Et vous ?', ta: 'மிக நன்றாக இருக்கிறேன், நன்றி. நீங்கள்?' },
    { fr: 'Ça va, et toi ?', ta: 'நன்றாக இருக்கிறேன், நீ?' },
    { fr: 'Merci beaucoup ! — De rien.', ta: 'மிக்க நன்றி! — பரவாயில்லை.' },
    { fr: 'Au revoir, bonne journée !', ta: 'போய் வருகிறேன், நல்ல நாளாக அமையட்டும்!' }
  ],
  comparison: {
    ta: 'ஒரே பொருள், வேறு நடை: யாரிடம் பேசுகிறோம் என்பதைப் பொறுத்துச் சொல் மாறும்.',
    items: [
      { fr: 'Bonjour, comment allez-vous ?', ta: 'மரியாதை (vous) — கடை, அலுவலகம், பெரியவர்கள்' },
      { fr: 'Salut, ça va ?', ta: 'நெருக்கம் (tu) — நண்பர்கள்' },
      { fr: 'Bonne nuit !', ta: 'தூங்கப் போகும்போது மட்டும் (வணக்கம் அல்ல)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Il est 20 heures. Vous entrez dans un restaurant : « ___ ! »', options: ['Bonjour', 'Bonsoir', 'Bonne nuit'], answer: 1, explanation: 'இரவு எட்டு மணி → Bonsoir ; Bonne nuit தூங்கும்போது மட்டும்.' },
      { type: 'choice', prompt: 'À votre ami : « ___, ça va ? »', options: ['Salut', 'Bonsoir Madame', 'Au revoir'], answer: 0, explanation: 'நண்பருக்கு → Salut.' },
      { type: 'choice', prompt: 'Merci ! — ___', options: ['De rien.', 'Pardon.', 'Salut.'], answer: 0, explanation: 'நன்றிக்குப் பதில் → De rien (பரவாயில்லை).' },
      { type: 'choice', prompt: 'Au directeur : « Comment ___ ? »', options: ['vas-tu', 'allez-vous', 'ça va toi'], answer: 1, explanation: 'மேலதிகாரியிடம் மரியாதை → vous : Comment allez-vous ?' }
    ],
    medium: [
      { type: 'fill', prompt: 'Comment allez-vous ? — Je vais ___, merci.', answer: 'bien', explanation: 'நன்றாக = bien.' },
      { type: 'fill', prompt: 'Ça va ? — Ça va, et ___ ?', answer: 'toi', explanation: 'நண்பரிடம் திருப்பிக் கேட்க: et toi ? (tu நடை)' },
      { type: 'fill', prompt: 'Bonne ___ ! (le soir, en partant)', answer: 'soirée', explanation: 'மாலையில் விடைபெறும்போது → Bonne soirée.' },
      { type: 'fill', prompt: 'À ___ ! (on se revoit demain)', answer: 'demain', explanation: 'நாளை சந்திப்போம் → À demain.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Salut Monsieur le directeur !', answer: 'Bonjour Monsieur le directeur !', accept: ['Bonjour Monsieur !'], explanation: 'மேலதிகாரியிடம் Salut சொல்லக் கூடாது → Bonjour.' },
      { type: 'fix', prompt: 'Bonne nuit, Madame ! (en arrivant le soir)', answer: 'Bonsoir, Madame !', accept: ['Bonsoir Madame !'], explanation: 'மாலையில் சந்திக்கும்போது Bonsoir ; Bonne nuit தூங்கும்போது மட்டும்.' },
      { type: 'translate', prompt: 'நீங்கள் எப்படி இருக்கிறீர்கள்?', answer: 'Comment allez-vous ?', accept: ['Vous allez bien ?'], explanation: 'மரியாதை → vous ; aller வினை: vous allez.' },
      { type: 'translate', prompt: 'மிக்க நன்றி, நல்ல நாளாக அமையட்டும்!', answer: 'Merci beaucoup, bonne journée !', explanation: 'மிக்க நன்றி = merci beaucoup ; பகலில் விடைபெற → bonne journée.' }
    ]
  },
  summary: [
    'பகலில் Bonjour, மாலையில் Bonsoir, நண்பர்களிடம் Salut.',
    'தெரியாதவர்களிடம் vous (Comment allez-vous ?), நண்பர்களிடம் tu (Ça va ?).',
    'Au revoir எப்போதும் சரி; Bonne nuit தூங்கும்போது மட்டும்.'
  ],
  conversationTips: [
    { fr: 'Bonjour ! Une baguette, s’il vous plaît.', ta: 'கடையில் முதலில் Bonjour; இல்லையென்றால் மரியாதைக் குறைவாகத் தோன்றும்.' },
    { fr: 'Bonjour Madame, excusez-moi…', ta: 'தெரியாதவரிடம் உதவி கேட்க: Bonjour + Madame / Monsieur + excusez-moi.' },
    { fr: 'Merci, au revoir, bonne journée !', ta: 'கடையிலிருந்து வெளியேறும்போது இந்த மூன்றையும் சேர்த்துச் சொல்வது வழக்கம்.' }
  ]
};

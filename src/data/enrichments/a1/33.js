// Leçon A1-33 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் எதிர்மறை (négation) வினையின் முடிவில் வருகிறது ("செய்வதில்லை"), கேள்வி "-ஆ" விகுதியால். பிரெஞ்சில் எதிர்மறை இரண்டு சொற்களால் வினையைச் சுற்றுகிறது (ne … pas), கேள்விக்கு மூன்று வழிகள். எழுத்தில் ? ! : ; குறிகளுக்கு முன் ஓர் இடைவெளி விடப்படுகிறது.',
    mistakes: [
      { wrong: 'Je ne travaille.', right: 'Je ne travaille pas.', why: 'எழுத்தில் ne, pas இரண்டும் தேவை.' },
      { wrong: 'Travaille elle ici ?', right: 'Travaille-t-elle ici ?', why: 'இட மாற்றத்தில் இணைப்புக்கோடு ; உயிரெழுத்துகளுக்கு இடையில் -t-.' },
      { wrong: 'Ça va?', right: 'Ça va ?', why: 'பிரெஞ்சு எழுத்தில் ? குறிக்கு முன் இடைவெளி.' }
    ],
    tip: 'ஒரு வாக்கியத்தை எடுத்து மூன்று வகைகளிலும் மாற்றிச் சொல்லுங்கள்: Il pleut. / Il ne pleut pas. / Il pleut ?'
  },
  objectives: [
    'ஒரு வாக்கியத்தை உறுதி, எதிர்மறை (négation), கேள்வி வடிவங்களில் மாற்றுதல்.',
    'கேள்வியின் மூன்று நிலைகளை அறிதல்: குரல், est-ce que, இட மாற்றம்.',
    'பிரெஞ்சு நிறுத்தக்குறிகளைச் சரியாக எழுதுதல்.'
  ],
  details: [
    {
      title: 'மூன்று வாக்கிய வகைகள்',
      ta: 'ஒவ்வொரு வாக்கியமும் உறுதி, எதிர்மறை (négation), கேள்வி என்ற மூன்று வடிவங்களில் இருக்கலாம். உறுதி வாக்கியம் ஒன்றைக் கூறுகிறது. எதிர்மறை வாக்கியத்தில் ne வினைக்கு முன், pas வினைக்குப் பின் (பாடம் A1-13); உயிரெழுத்துக்கு முன் ne என்பது n’ ஆகிறது. கேள்வி வாக்கியம் தகவல் கேட்கிறது. இந்த மூன்றையும் ஒரே வாக்கியத்தில் மாற்றிப் பழகுவது சிறந்த பயிற்சி.'
    },
    {
      title: 'கேள்வியின் மூன்று நிலைகள்',
      ta: 'அன்றாடப் பேச்சில் வாக்கியத்தை மாற்றாமல் குரலை மட்டும் உயர்த்துகிறோம். பொதுவான நடையில் முன்னால் est-ce que (பாடம் A1-26). எழுத்திலும் மரியாதையான நடையிலும் வினையும் எழுவாய்ப் (sujet) பிரதிப்பெயரும் (pronom) இடம் மாறி, இணைப்புக்கோட்டால் இணைகின்றன: "Parlez-vous français ?". வினை உயிரெழுத்தில் முடிந்து, பின்னால் il அல்லது elle வந்தால் இடையில் -t- சேர்க்கப்படுகிறது: "Travaille-t-elle ?".'
    },
    {
      title: 'நிறுத்தக்குறிகள்',
      ta: 'உறுதி, எதிர்மறை (négation) வாக்கியங்கள் புள்ளியுடன் முடிகின்றன; கேள்வி கேள்விக்குறியுடன்; வியப்பு, கட்டளை வியப்புக்குறியுடன். பிரெஞ்சு எழுத்தின் ஒரு சிறப்பு: கேள்விக்குறி, வியப்புக்குறி, முக்காற்புள்ளி, அரைப்புள்ளி ஆகியவற்றுக்கு முன் ஓர் இடைவெளி விடப்படுகிறது. மேற்கோள் குறிகள் « » வடிவில், உள்ளே இடைவெளியுடன் எழுதப்படுகின்றன.'
    }
  ],
  rules: [
    { fr: 'affirmative : Il travaille. · négative : Il ne travaille pas.', ta: 'உறுதி · எதிர்மறை (négation)' },
    { fr: 'Il travaille ? · Est-ce qu’il travaille ? · Travaille-t-il ?', ta: 'கேள்வியின் மூன்று நிலைகள்' },
    { fr: 'verbe-voyelle + t + il / elle : Parle-t-il ?', ta: 'இடையில் -t-' },
    { fr: 'espace avant ? ! : ; — guillemets « »', ta: 'நிறுத்தக்குறிகள்' }
  ],
  formation: [
    { pattern: 'sujet + ne + verbe + pas + complément.', ta: 'Nous ne mangeons pas de viande.' },
    { pattern: 'verbe-sujet + complément ?', ta: 'Aimez-vous le thé ?' }
  ],
  examples: [
    { fr: 'Elle travaille ici.', ta: 'அவள் இங்கே வேலை செய்கிறாள்.' },
    { fr: 'Elle ne travaille pas ici.', ta: 'அவள் இங்கே வேலை செய்வதில்லை.' },
    { fr: 'Elle travaille ici ?', ta: 'அவள் இங்கே வேலை செய்கிறாளா? (பேச்சு)' },
    { fr: 'Est-ce qu’elle travaille ici ?', ta: 'அவள் இங்கே வேலை செய்கிறாளா? (பொது)' },
    { fr: 'Travaille-t-elle ici ?', ta: 'அவள் இங்கே வேலை செய்கிறாளா? (எழுத்து)' },
    { fr: 'Je n’habite pas à Paris.', ta: 'நான் பாரிஸில் வசிக்கவில்லை.' },
    { fr: 'Quelle belle journée !', ta: 'எவ்வளவு அழகான நாள்!' },
    { fr: 'Parlez-vous tamoul ?', ta: 'நீங்கள் தமிழ் பேசுகிறீர்களா?' }
  ],
  comparison: {
    ta: 'ஒரே கருத்து, மூன்று வடிவங்கள்.',
    items: [
      { fr: 'Tu as faim.', ta: 'உனக்குப் பசிக்கிறது (உறுதி)' },
      { fr: 'Tu n’as pas faim.', ta: 'உனக்குப் பசிக்கவில்லை (எதிர்மறை — négation)' },
      { fr: 'As-tu faim ?', ta: 'உனக்குப் பசிக்கிறதா? (கேள்வி, இட மாற்றம்)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Négatif de « Je parle anglais. »', options: ['Je ne parle pas anglais.', 'Je parle pas ne anglais.', 'Je ne parle anglais.'], answer: 0, explanation: 'ne வினைக்கு முன், pas பின்.' },
      { type: 'choice', prompt: 'Question avec inversion de « Vous aimez le thé. »', options: ['Aimez-vous le thé ?', 'Vous-aimez le thé ?', 'Aimez vous le thé ?'], answer: 0, explanation: 'வினை-எழுவாய் (sujet), இணைப்புக்கோட்டுடன்.' },
      { type: 'choice', prompt: 'Écriture correcte :', options: ['Ça va?', 'Ça va ?', 'Ça va ? ?'], answer: 1, explanation: 'கேள்விக்குறிக்கு முன் இடைவெளி.' },
      { type: 'choice', prompt: '___ -t-il ? (parler)', options: ['Parle', 'Parles', 'Parlent'], answer: 0, explanation: 'Parle-t-il ? — உயிரெழுத்துகளுக்கு இடையில் t.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Il ___ mange pas de viande.', answer: 'ne', explanation: 'எதிர்மறை (négation): ne … pas.' },
      { type: 'fill', prompt: 'J’___ pas de voiture. (avoir)', answer: 'ai', explanation: 'நான் → j’ai ; எதிர்மறை (négation) je n’ai pas.' },
      { type: 'fill', prompt: '___ -vous à Paris ? (habiter)', answer: 'Habitez', explanation: 'இட மாற்றம்: Habitez-vous.' },
      { type: 'fill', prompt: 'Va-___ -elle au marché ?', answer: 't', explanation: 'உயிரெழுத்துகளுக்கு இடையில் -t-.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je ne comprends.', answer: 'Je ne comprends pas.', explanation: 'எழுத்தில் pas தேவை.' },
      { type: 'fix', prompt: 'Aime-elle le café ?', answer: 'Aime-t-elle le café ?', explanation: 'உயிரெழுத்துகளுக்கு இடையில் -t-.' },
      { type: 'translate', prompt: 'நான் இங்கே வசிக்கவில்லை.', answer: 'Je n’habite pas ici.', accept: ["Je n'habite pas ici."], explanation: 'உயிரெழுத்துக்கு முன் n’.' },
      { type: 'translate', prompt: 'நீங்கள் தமிழ் பேசுகிறீர்களா?', answer: 'Parlez-vous tamoul ?', accept: ['Vous parlez tamoul ?', 'Est-ce que vous parlez tamoul ?'], explanation: 'மூன்று வடிவங்களும் சரி.' }
    ]
  },
  summary: [
    'உறுதி, எதிர்மறை (ne … pas), கேள்வி.',
    'கேள்வி: குரல், est-ce que, இட மாற்றம் (Parlez-vous ?) ; -t- இணைப்பு.',
    'பிரெஞ்சு எழுத்தில் ? ! : ; முன் இடைவெளி.'
  ],
  conversationTips: [
    { fr: 'Pouvez-vous répéter ?', ta: 'இட மாற்றக் கேள்வி: மரியாதையாக மீண்டும் கேட்க.' },
    { fr: 'Je ne sais pas encore.', ta: 'எனக்கு இன்னும் தெரியாது.' },
    { fr: 'Quelle bonne idée !', ta: 'எவ்வளவு நல்ல யோசனை!' }
  ]
};

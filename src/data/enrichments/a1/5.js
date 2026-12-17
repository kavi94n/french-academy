// Leçon A1-5 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  objectives: [
    'எட்டுப் பிரதிப்பெயர்களையும் (je, tu, il, elle, nous, vous, ils, elles) அறிதல்.',
    'tu, vous இடையே மரியாதைக்கு ஏற்பத் தேர்ந்தெடுத்தல்.',
    'on என்ற பேச்சுவழக்குப் பிரதிப்பெயரைப் (pronom) புரிந்துகொள்ளுதல்.'
  ],
  details: [
    {
      title: 'பிரதிப்பெயர் (pronom) எப்போதும் கட்டாயம்',
      ta: 'தமிழில் வினைச்சொல்லின் முடிவே செய்பவரைக் காட்டுவதால் "நான்", "நீ" என்பவற்றை விட்டுவிடலாம். பிரெஞ்சில் பல வினை வடிவங்கள் ஒரே மாதிரி ஒலிப்பதால், பிரதிப்பெயர் (pronom) வினைக்கு முன் எப்போதும் வர வேண்டும். je என்பது உயிரெழுத்துக்கு முன் j’ ஆகிறது: j’aime, j’habite. எழுவாயாக (sujet) ஒரு பெயர்ச்சொல் இருந்தால் பிரதிப்பெயர் தேவையில்லை: "Marie parle tamoul".'
    },
    {
      title: 'tu அல்லது vous?',
      ta: 'tu என்பது நெருக்கமானவர்களிடம்: நண்பர்கள், குடும்பத்தினர், குழந்தைகள். vous என்பது இரண்டு பொருள்களில் வருகிறது: ஒருவரிடம் மரியாதையாகப் பேசும்போது (தமிழின் "நீங்கள்" போல), அல்லது பலரிடம் பேசும்போது. அறிமுகமில்லாதவர், ஆசிரியர், மருத்துவர், அலுவலக ஊழியர், வேலையில் மேலாளர் ஆகியோரிடம் vous பயன்படுத்துங்கள். அவர்களே tu பயன்படுத்தச் சொன்னால் மட்டும் மாறலாம்.'
    },
    {
      title: 'il, elle, ils, elles, on',
      ta: 'il, elle மனிதர்களுக்கு மட்டுமல்ல, பொருட்களுக்கும் பயன்படுகின்றன; பெயர்ச்சொல்லின் பாலைப் பின்பற்றுகின்றன: la table → elle. பன்மையில் ஒரு ஆண் இருந்தாலும் கலப்புக் குழுவுக்கு ils; பெண்கள் மட்டுமே என்றால் elles. பேச்சில் "நாம்" என்பதற்கு nous-க்குப் பதிலாக on அடிக்கடி கேட்கும்; on உடன் வினை il வடிவத்தில் வருகிறது: "On mange ?" (சாப்பிடலாமா?).'
    }
  ],
  rules: [
    { fr: 'je (j’), tu, il, elle, on · nous, vous, ils, elles', ta: 'எழுவாய்ப் (sujet) பிரதிப்பெயர்கள் (pronom)' },
    { fr: 'vous = politesse ou pluriel', ta: 'மரியாதை அல்லது பலர்' },
    { fr: 'ils = masculin ou groupe mixte · elles = seulement féminin', ta: 'கலப்புக் குழு → ils' },
    { fr: 'on + verbe comme il : on parle', ta: 'பேச்சில் "நாம்"' }
  ],
  formation: [
    { pattern: 'pronom sujet + verbe', ta: 'Je parle. Vous parlez.' },
    { pattern: 'je + voyelle → j’', ta: 'J’habite à Paris.' }
  ],
  examples: [
    { fr: 'Je m’appelle Kavitha.', ta: 'என் பெயர் கவிதா.' },
    { fr: 'Tu es libre ce soir ?', ta: 'நீ இன்று மாலை ஓய்வாக இருக்கிறாயா?' },
    { fr: 'Vous êtes le docteur Martin ?', ta: 'நீங்கள்தான் மருத்துவர் மார்த்தானா?' },
    { fr: 'La voiture est neuve ; elle est rouge.', ta: 'கார் புதியது; அது சிவப்பு.' },
    { fr: 'Nous habitons à Bondy.', ta: 'நாங்கள் போந்தியில் வசிக்கிறோம்.' },
    { fr: 'Ravi et Priya ? Ils sont au travail.', ta: 'ரவியும் பிரியாவுமா? அவர்கள் வேலையில் இருக்கிறார்கள்.' },
    { fr: 'Mes sœurs ? Elles sont à Jaffna.', ta: 'என் சகோதரிகளா? அவர்கள் யாழ்ப்பாணத்தில் இருக்கிறார்கள்.' },
    { fr: 'On va au marché ?', ta: 'நாம் சந்தைக்குப் போகலாமா?' }
  ],
  comparison: {
    ta: 'தமிழில் "அது" அஃறிணை; பிரெஞ்சில் பொருளுக்கும் il அல்லது elle, பெயர்ச்சொல்லின் பாலுக்கு ஏற்ப.',
    items: [
      { fr: 'Le bus ? Il arrive.', ta: 'பேருந்தா? அது வருகிறது (le bus ஆண்பால்)' },
      { fr: 'La gare ? Elle est loin.', ta: 'ரயில் நிலையமா? அது தொலைவில் (la gare பெண்பால்)' },
      { fr: 'tu / vous', ta: 'நீ / நீங்கள்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Avec un médecin, on dit…', options: ['tu', 'vous', 'il'], answer: 1, explanation: 'மரியாதைக்கு vous.' },
      { type: 'choice', prompt: 'Marie et Paul → ___', options: ['ils', 'elles', 'nous'], answer: 0, explanation: 'கலப்புக் குழு → ils.' },
      { type: 'choice', prompt: '___ aime le thé.', options: ['Je', 'J’', 'Tu'], answer: 1, explanation: 'உயிரெழுத்துக்கு முன் je → j’.' },
      { type: 'choice', prompt: 'La maison ? ___ est grande.', options: ['Il', 'Elle', 'Ils'], answer: 1, explanation: 'maison பெண்பால் → elle.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Anita et Lucie → ___', answer: 'elles', explanation: 'பெண்கள் மட்டும் → elles.' },
      { type: 'fill', prompt: '___ sommes étudiants. (நாங்கள்)', answer: 'Nous', explanation: 'நாங்கள் = nous.' },
      { type: 'fill', prompt: 'Le train ? ___ part à huit heures.', answer: 'Il', explanation: 'train ஆண்பால் → il.' },
      { type: 'fill', prompt: '___ es mon ami. (நீ)', answer: 'Tu', explanation: 'நெருக்கமானவர் → tu.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Suis indien.', answer: 'Je suis indien.', explanation: 'பிரதிப்பெயர் (pronom) கட்டாயம்.' },
      { type: 'fix', prompt: 'Je habite à Paris.', answer: 'J’habite à Paris.', explanation: 'உயிரெழுத்துக்கு முன் j’.' },
      { type: 'translate', prompt: 'நீங்கள் பிரெஞ்சு பேசுகிறீர்களா?', answer: 'Vous parlez français ?', accept: ['Parlez-vous français ?'], explanation: 'மரியாதைக்கு vous.' },
      { type: 'translate', prompt: 'அவர்கள் (பெண்கள்) பள்ளியில் இருக்கிறார்கள்.', answer: 'Elles sont à l’école.', explanation: 'பெண்கள் மட்டும் → elles.' }
    ]
  },
  summary: [
    'பிரெஞ்சில் பிரதிப்பெயர் (pronom) எப்போதும் வினைக்கு முன் வருகிறது.',
    'tu = நெருக்கம் ; vous = மரியாதை அல்லது பலர்.',
    'பொருளுக்கும் il / elle ; கலப்புக் குழுவுக்கு ils ; பேச்சில் on = நாம்.'
  ],
  conversationTips: [
    { fr: 'On peut se tutoyer ?', ta: 'tu பயன்படுத்தலாமா என்று நட்பாகக் கேட்க.' },
    { fr: 'Excusez-moi, vous parlez tamoul ?', ta: 'அறிமுகமில்லாதவரிடம் மரியாதையாகக் கேட்க.' },
    { fr: 'Et vous ? / Et toi ?', ta: 'அதே கேள்வியைத் திருப்பிக் கேட்க.' }
  ]
};

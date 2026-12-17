// Leçon A1-30 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "நிறைய சர்க்கரை", "ஒரு லிட்டர் பால்" என்று அளவுச் சொல் நேரடியாகப் பெயர்ச்சொல்லுடன் சேர்கிறது. பிரெஞ்சில் அளவுச் சொல்லுக்கும் பெயர்ச்சொல்லுக்கும் இடையில் de வருகிறது; article இல்லாமல் de மட்டும்: beaucoup de sucre, un litre de lait.',
    mistakes: [
      { wrong: 'beaucoup du sucre', right: 'beaucoup de sucre', why: 'அளவுச் சொல்லுக்குப் பின் de மட்டும்.' },
      { wrong: 'un peu de eau', right: 'un peu d’eau', why: 'உயிரெழுத்துக்கு முன் d’.' },
      { wrong: 'un kilo des tomates', right: 'un kilo de tomates', why: 'பன்மையிலும் de மட்டும்.' }
    ],
    tip: 'சந்தைக்குப் போகும் முன் உங்கள் பட்டியலை அளவுடன் பிரெஞ்சில் எழுதுங்கள்: un kilo de riz, deux litres de lait.'
  },
  objectives: [
    'un peu de, beaucoup de, trop de, assez de ஆகிய அளவுச் சொற்களைப் பயன்படுத்துதல்.',
    'அளவீடுகளையும் கொள்கலன்களையும் சொல்லுதல் (un kilo de, une bouteille de).',
    'அளவுச் சொல்லுக்குப் பின் de (d’) மட்டும் வரும் விதியைப் பின்பற்றுதல்.'
  ],
  details: [
    {
      title: 'அளவுச் சொற்கள்',
      ta: 'அளவைத் துல்லியமாகச் சொல்லாமல் "கொஞ்சம்", "நிறைய" என்று சொல்ல நான்கு முக்கியச் சொற்றொடர்கள் உள்ளன: கொஞ்சம், நிறைய, அளவுக்கு அதிகம், போதுமான அளவு (பிரெஞ்சு வடிவங்கள் விதிகள் பகுதியில்). இவை அனைத்தும் de-இல் முடிகின்றன; அதன் பின் பெயர்ச்சொல் article இல்லாமல் வருகிறது. எண்ணக்கூடியவை பன்மையில் வருகின்றன: beaucoup de tomates ; எண்ண முடியாதவை ஒருமையில்: beaucoup de sel.'
    },
    {
      title: 'அளவீடுகளும் கொள்கலன்களும்',
      ta: 'கடையில் துல்லியமான அளவைச் சொல்ல எடை, கொள்ளளவு, கொள்கலன் ஆகியவற்றின் பெயருக்குப் பின் de வருகிறது: ஒரு கிலோ, அரை கிலோ, ஒரு லிட்டர், ஒரு போத்தல், ஒரு பொட்டலம், ஒரு டப்பா, ஒரு துண்டு. இங்கேயும் de-வுக்குப் பின் article இல்லை, உயிரெழுத்துக்கு முன் d’. எண்ணால் சொல்லும்போது de இல்லை: "deux pommes", "trois œufs".'
    },
    {
      title: 'ஏன் de மட்டும்?',
      ta: 'பாடம் A1-11-இல் du, de la, des என்று ஒரு பகுதியைக் குறித்தோம். அளவு சொல்லப்பட்டவுடன் "எவ்வளவு" என்பது ஏற்கெனவே தெரிந்துவிடுவதால், article-இன் வேலை முடிந்துவிடுகிறது; de மட்டும் மீதி இருக்கிறது. எதிர்மறையில் (négation) de வருவதும் இதே காரணத்தால்தான் (pas de = பூஜ்ஜிய அளவு). இந்த விதியை நினைவில் வைக்க: "அளவு வந்தால் article போகும்".'
    }
  ],
  rules: [
    { fr: 'un peu de · beaucoup de · trop de · assez de + nom', ta: 'கொஞ்சம் · நிறைய · அதிகம் · போதுமான' },
    { fr: 'un kilo de · un litre de · une bouteille de · un paquet de · une boîte de · une tranche de', ta: 'அளவீடுகள்' },
    { fr: 'de + voyelle → d’ : un peu d’eau', ta: 'உயிரெழுத்துக்கு முன்' },
    { fr: 'nombre + nom (sans de) : trois œufs', ta: 'எண்ணுடன் de இல்லை' }
  ],
  formation: [
    { pattern: 'quantité + de + nom (sans article)', ta: 'un paquet de riz, beaucoup de travail' },
    { pattern: 'Je voudrais + quantité + de + nom, s’il vous plaît.', ta: 'கடையில் கேட்க' }
  ],
  examples: [
    { fr: 'Je voudrais un kilo de tomates, s’il vous plaît.', ta: 'எனக்கு ஒரு கிலோ தக்காளி வேண்டும், தயவுசெய்து.' },
    { fr: 'Il y a beaucoup de monde au marché.', ta: 'சந்தையில் நிறைய கூட்டம் இருக்கிறது.' },
    { fr: 'Je mets un peu de sel dans le riz.', ta: 'சோற்றில் கொஞ்சம் உப்பு போடுகிறேன்.' },
    { fr: 'Tu bois trop de café !', ta: 'நீ அளவுக்கு அதிகமாகக் காபி குடிக்கிறாய்!' },
    { fr: 'On a assez de temps ?', ta: 'நமக்குப் போதுமான நேரம் இருக்கிறதா?' },
    { fr: 'Achète une bouteille d’huile.', ta: 'ஒரு போத்தல் எண்ணெய் வாங்கு.' },
    { fr: 'Elle prend une tranche de pain.', ta: 'அவள் ஒரு துண்டு ரொட்டி எடுக்கிறாள்.' },
    { fr: 'Nous avons deux enfants et beaucoup d’amis.', ta: 'எங்களுக்கு இரண்டு குழந்தைகளும் நிறைய நண்பர்களும் இருக்கிறார்கள்.' }
  ],
  comparison: {
    ta: 'article-உடன் / அளவுடன்: அளவு வந்தால் article மறைகிறது.',
    items: [
      { fr: 'du riz → un kilo de riz', ta: 'அரிசி → ஒரு கிலோ அரிசி' },
      { fr: 'de l’eau → un verre d’eau', ta: 'தண்ணீர் → ஒரு கிளாஸ் தண்ணீர்' },
      { fr: 'des amis → beaucoup d’amis', ta: 'நண்பர்கள் → நிறைய நண்பர்கள்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je voudrais un litre ___ lait.', options: ['du', 'de', 'des'], answer: 1, explanation: 'அளவுக்குப் பின் de மட்டும்.' },
      { type: 'choice', prompt: 'Il y a beaucoup ___ voitures.', options: ['des', 'de', 'les'], answer: 1, explanation: 'அளவுச் சொல்லுக்குப் பின் பன்மையிலும் de.' },
      { type: 'choice', prompt: 'Un peu ___ eau, s’il vous plaît.', options: ['de', 'd’', 'de l’'], answer: 1, explanation: 'உயிரெழுத்துக்கு முன் d’.' },
      { type: 'choice', prompt: 'J’achète ___ œufs.', options: ['six', 'six de', 'six des'], answer: 0, explanation: 'எண்ணுடன் de இல்லை.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Une boîte ___ tomates.', answer: 'de', explanation: 'கொள்கலன் + de.' },
      { type: 'fill', prompt: 'Il travaille ___ . Il est fatigué. (அளவுக்கு அதிகம்)', answer: 'trop', explanation: 'அளவுக்கு அதிகம் = trop.' },
      { type: 'fill', prompt: 'Nous avons ___ de pain pour ce soir ? (போதுமான)', answer: 'assez', explanation: 'போதுமான = assez de.' },
      { type: 'fill', prompt: 'Un paquet ___ riz.', answer: 'de', explanation: 'பொட்டலம் + de.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je voudrais un kilo des pommes.', answer: 'Je voudrais un kilo de pommes.', explanation: 'அளவுக்குப் பின் de மட்டும்.' },
      { type: 'fix', prompt: 'Il y a beaucoup du travail.', answer: 'Il y a beaucoup de travail.', explanation: 'beaucoup de ; article இல்லை.' },
      { type: 'translate', prompt: 'எனக்கு ஒரு போத்தல் தண்ணீர் வேண்டும்.', answer: 'Je voudrais une bouteille d’eau.', accept: ["Je voudrais une bouteille d'eau."], explanation: 'ஒரு போத்தல் தண்ணீர் = une bouteille d’eau.' },
      { type: 'translate', prompt: 'சந்தையில் நிறைய கூட்டம் இருக்கிறது.', answer: 'Il y a beaucoup de monde au marché.', explanation: 'நிறைய கூட்டம் = beaucoup de monde.' }
    ]
  },
  summary: [
    'un peu de, beaucoup de, trop de, assez de + பெயர்ச்சொல்.',
    'un kilo de, un litre de, une bouteille de, un paquet de.',
    'அளவுக்குப் பின் de (d’) மட்டும்; எண்ணுடன் de இல்லை.'
  ],
  conversationTips: [
    { fr: 'Un peu plus, s’il vous plaît.', ta: 'இன்னும் கொஞ்சம் வேண்டும் என்று கேட்க.' },
    { fr: 'Ça suffit, merci.', ta: 'போதும், நன்றி.' },
    { fr: 'Vous avez des sacs ?', ta: 'கடையில் பை கேட்க.' }
  ]
};

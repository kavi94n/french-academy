// Leçon B2-27 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் பேச்சுத் தமிழ், பொதுத் தமிழ், இலக்கியத் தமிழ் என்று தெளிவான நடை வேறுபாடுகள் உள்ளன ("வந்துட்டான்" / "வந்துவிட்டான்" / "வந்தனன்"). பிரெஞ்சிலும் மூன்று நடைகள்: familier, courant, soutenu. சூழலுக்கு ஏற்ப நடையைத் தேர்ந்தெடுப்பது B2 நிலையின் முக்கியத் திறன்.',
    mistakes: [
      { wrong: 'Madame, je suis crevé, je peux partir ?', right: 'Madame, je suis épuisé, puis-je partir ?', why: 'முறையான சூழலில் familier சொற்களைத் தவிர்க்கவும்.' },
      { wrong: 'Salut Monsieur le Directeur,', right: 'Bonjour Monsieur le Directeur,', why: 'salut = நண்பர்களுக்கு மட்டும்.' },
      { wrong: 'J’ai pas compris. (கடிதத்தில்)', right: 'Je n’ai pas compris.', why: 'எழுத்தில் ne கட்டாயம்.' }
    ],
    tip: 'சந்தேகம் இருந்தால் courant நடையைப் பயன்படுத்துங்கள்: அது எல்லாச் சூழலிலும் ஏற்கப்படுகிறது.'
  },
  objectives: [
    'மூன்று நடைகளையும் (familier, courant, soutenu) அவற்றின் அடையாளங்களுடன் வேறுபடுத்துதல்.',
    'ஒரே பொருளுக்கு மூன்று நடைகளிலும் சொற்களைத் தேர்ந்தெடுத்தல் (bouquin / livre / ouvrage; bosser / travailler / œuvrer).',
    'சூழலுக்கு ஏற்ப நடையை மாற்றுதல் (நண்பர், சக ஊழியர், நிர்வாகம், தேர்வு).'
  ],
  details: [
    {
      title: 'மூன்று நடைகள்',
      ta: 'பிரெஞ்சில் மூன்று முக்கிய நடைகள் உள்ளன. பேச்சு நடை (familier): நண்பர்கள், குடும்பம், நெருங்கியவர்களுடன். பொது நடை (courant): அன்றாட வாழ்க்கை, கடைகள், சக ஊழியர்கள், பெரும்பாலான சூழல்கள். உயர் நடை (soutenu): முறையான கடிதங்கள், உரைகள், இலக்கியம், நிர்வாகம். ஒரே கேள்வியை மூன்று விதமாகக் கேட்கலாம் (உதாரணங்கள் பகுதியைப் பாருங்கள்). தவறான நடையைப் பயன்படுத்துவது இலக்கணப் பிழை அல்ல, ஆனால் மரியாதையின்மையாக அல்லது விசித்திரமாகத் தோன்றலாம்.'
    },
    {
      title: 'அடையாளங்கள்',
      ta: 'பேச்சு நடையின் அடையாளங்கள்: எதிர்மறையில் (négation) "ne" விடப்படுதல், "nous" க்குப் பதில் "on", சுருக்கப்பட்ட சொற்கள் (உணவகம், தொலைக்காட்சி, காலை உணவு ஆகியவற்றுக்கான குறுஞ்சொற்கள்), "tu" க்கு "t’" என்று சுருக்குதல், கொச்சைச் சொற்கள். உயர் நடையின் அடையாளங்கள்: கேள்வியில் எழுவாய் (sujet)-வினை இடமாற்றம், passé simple, அரிய சொற்கள், நீண்ட வாக்கியங்கள், இலக்கியத்தில் subjonctif imparfait. பொது நடை இவ்விரண்டுக்கும் இடையில், எல்லா இடத்திலும் பாதுகாப்பானது.'
    },
    {
      title: 'சொல் தேர்வு',
      ta: 'பல அன்றாடச் சொற்களுக்கு மூன்று நடைகளிலும் வடிவங்கள் உள்ளன: புத்தகம், வேலை செய்தல், கார், சாப்பிடுதல், களைப்பு (விதிகள் பகுதியில் அட்டவணை). பேச்சு நடைச் சொற்களைப் புரிந்துகொள்வது திரைப்படங்கள், பாடல்கள், அன்றாட உரையாடல்களுக்கு அவசியம்; ஆனால் அவற்றை எப்போது பயன்படுத்துவது என்று தெரிந்திருக்க வேண்டும். DELF B2 எழுத்துத் தேர்வில் பொது அல்லது உயர் நடை எதிர்பார்க்கப்படுகிறது; வாய்மொழித் தேர்விலும் பொது நடையே பாதுகாப்பானது.'
    }
  ],
  rules: [
    { fr: 'familier : T’as vu ? · On y va ? · J’sais pas. · le resto, la télé, le p’tit déj', ta: 'பேச்சு நடை' },
    { fr: 'courant : Tu as vu ? · Nous y allons ? / On y va ? · Je ne sais pas.', ta: 'பொது நடை' },
    { fr: 'soutenu : Avez-vous vu ? · Je l’ignore. · inversion, passé simple, vocabulaire rare', ta: 'உயர் நடை' },
    { fr: 'bouquin / livre / ouvrage · bosser / travailler / œuvrer · bagnole / voiture / automobile · bouffer / manger / se restaurer', ta: 'மூன்று நடைச் சொற்கள்' }
  ],
  formation: [
    { pattern: 'familier → courant : ajouter « ne », remplacer les mots familiers', ta: 'J’ai pas de bagnole. → Je n’ai pas de voiture.' },
    { pattern: 'courant → soutenu : inversion + vocabulaire choisi', ta: 'Tu sais où il est ? → Savez-vous où il se trouve ?' }
  ],
  examples: [
    { fr: 'T’as vu le match hier ?', ta: 'நேற்று போட்டி பார்த்தியா? (பேச்சு நடை)' },
    { fr: 'Tu as vu le match hier ?', ta: 'நேற்று போட்டியைப் பார்த்தாயா? (பொது நடை)' },
    { fr: 'Avez-vous vu le match hier ?', ta: 'நேற்று போட்டியைப் பார்த்தீர்களா? (உயர் நடை)' },
    { fr: 'Je suis crevé, je vais me coucher.', ta: 'செம களைப்பு, தூங்கப் போறேன். (பேச்சு நடை)' },
    { fr: 'Je suis épuisé après cette longue journée.', ta: 'இந்த நீண்ட நாளுக்குப் பின் களைத்துப்போனேன். (பொது / உயர்)' },
    { fr: 'Il bosse dans un resto.', ta: 'அவன் ஓர் உணவகத்தில் வேலை பார்க்கிறான். (பேச்சு நடை)' },
    { fr: 'Cet ouvrage est remarquable.', ta: 'இந்த நூல் குறிப்பிடத்தக்கது. (உயர் நடை)' },
    { fr: 'Je l’ignore, Madame.', ta: 'எனக்குத் தெரியாது, அம்மையீர். (உயர் நடை)' }
  ],
  comparison: {
    ta: 'ஒரே பொருள், மூன்று நடைகள்.',
    items: [
      { fr: 'un bouquin / un livre / un ouvrage', ta: 'புத்தகம்' },
      { fr: 'bosser / travailler / œuvrer', ta: 'வேலை செய்தல்' },
      { fr: 'J’sais pas. / Je ne sais pas. / Je l’ignore.', ta: 'எனக்குத் தெரியாது' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '« bouquin » est un mot…', options: ['familier', 'courant', 'soutenu'], answer: 0, explanation: 'பேச்சு நடை.' },
      { type: 'choice', prompt: '« Avez-vous vu ? » est…', options: ['soutenu', 'familier', 'incorrect'], answer: 0, explanation: 'இடமாற்றம் → உயர் நடை.' },
      { type: 'choice', prompt: 'Dans une lettre formelle, on écrit…', options: ['Je n’ai pas compris.', 'J’ai pas compris.', 'J’comprends pas.'], answer: 0, explanation: 'எழுத்தில் ne.' },
      { type: 'choice', prompt: 'Le mot courant pour « bagnole » : ___', options: ['voiture', 'automobile', 'caisse'], answer: 0, explanation: 'பொது நடை → voiture.' }
    ],
    medium: [
      { type: 'fill', prompt: 'bosser (fam.) → ___ (courant)', answer: 'travailler', explanation: 'சரியான வடிவம்: travailler.' },
      { type: 'fill', prompt: 'Je ne sais pas. → Je l’___ . (soutenu)', answer: 'ignore', explanation: 'சரியான வடிவம்: je l’ignore.' },
      { type: 'fill', prompt: 'le resto (fam.) → le ___ (courant)', answer: 'restaurant', explanation: 'சரியான வடிவம்: restaurant.' },
      { type: 'fill', prompt: 'Je suis crevé. → Je suis ___ . (soutenu / courant)', answer: 'épuisé', accept: ['épuisée', 'fatigué', 'fatiguée'], explanation: 'சரியான வடிவம்: épuisé.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Monsieur, j’ai pas reçu votre mail.', answer: 'Monsieur, je n’ai pas reçu votre courriel.', accept: ["Monsieur, je n'ai pas reçu votre courriel.", 'Monsieur, je n’ai pas reçu votre message.', "Monsieur, je n'ai pas reçu votre message."], explanation: 'ne சேர்த்து, courriel / message.' },
      { type: 'fix', prompt: 'Salut Madame la Directrice,', answer: 'Bonjour Madame la Directrice,', accept: ['Madame la Directrice,'], explanation: 'சரியான வடிவம்: salut → bonjour.' },
      { type: 'translate', prompt: 'நேற்று போட்டியைப் பார்த்தீர்களா? (உயர் நடை)', answer: 'Avez-vous vu le match hier ?', explanation: 'இடமாற்றம்.' },
      { type: 'translate', prompt: 'இந்த நூல் குறிப்பிடத்தக்கது. (உயர் நடை)', answer: 'Cet ouvrage est remarquable.', explanation: 'சரியான வடிவம்: ouvrage, remarquable.' }
    ]
  },
  summary: [
    'familier (நண்பர்கள்), courant (எல்லா இடமும்), soutenu (முறையான எழுத்து, இலக்கியம்).',
    'familier: ne விடுதல், on, சுருக்கங்கள்; soutenu: இடமாற்றம், passé simple, அரிய சொற்கள்.',
    'bouquin / livre / ouvrage; bosser / travailler / œuvrer; சந்தேகம் → courant.'
  ],
  conversationTips: [
    { fr: 'On se tutoie ?', ta: 'நாம் "tu" என்று பேசிக்கொள்ளலாமா?' },
    { fr: 'Ça veut dire quoi, « bosser » ?', ta: '"bosser" என்றால் என்ன?' },
    { fr: 'C’est un peu familier, non ?', ta: 'இது கொஞ்சம் பேச்சு நடை, இல்லையா?' }
  ]
};

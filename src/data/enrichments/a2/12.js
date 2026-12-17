// Leçon A2-12 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  objectives: [
    'du, de la, de l’, des ஆகியவற்றை எண்ண முடியாத பொருட்களுக்குச் சரியாகப் பயன்படுத்துதல்.',
    'விருப்பம் (le, la, les), உண்ணும் அளவு (du, de la), எதிர்மறை (de) ஆகியவற்றை வேறுபடுத்துதல்.',
    'ne … plus de, c’est du … போன்ற A2 நிலை அமைப்புகளைப் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'A1-இலிருந்து A2-க்கு',
      ta: 'A1 நிலையில் (பாடம் A1-11) du, de la, des என்பவை "ஒரு பகுதி" என்ற பொருள் தருவதைக் கற்றோம். A2 நிலையில் இதை எல்லா அன்றாடச் சூழல்களிலும் தானாகப் பயன்படுத்துவதே இலக்கு: சமையல் குறிப்பு, கடை, உணவகம், மருத்துவர் அறிவுரை. எண்ண முடியாதவை (தண்ணீர், அரிசி, பணம், நேரம், பொறுமை) பெரும்பாலும் du அல்லது de la உடன் வருகின்றன; பண்புகளுக்கும் இது பொருந்தும்: du courage (தைரியம்), de la chance (அதிர்ஷ்டம்).'
    },
    {
      title: 'de மட்டும் வரும் இடங்கள்',
      ta: 'எதிர்மறையில் (négation) du, de la, des எல்லாம் de ஆகின்றன: "Je ne bois pas de café". "இனி இல்லை" என்ற பொருளில் ne … plus de: "Il n’y a plus de sucre" (சர்க்கரை தீர்ந்துவிட்டது). அளவுச் சொல்லுக்குப் பின்னும் de மட்டும் (அடுத்த பாடம் A2-13). ஆனால் être-உடன் எதிர்மறையில் article மாறுவதில்லை: "Ce n’est pas du thé, c’est du café" (இது தேநீர் அல்ல, காபி).'
    },
    {
      title: 'சரியான article-ஐத் தேர்ந்தெடுத்தல்',
      ta: 'தேர்வு செய்ய மூன்று கேள்விகளைக் கேளுங்கள். பொதுவான விருப்பு வெறுப்பா? அப்படியென்றால் le, la, les. ஒரு பகுதியைச் சாப்பிடுவதா, வாங்குவதா? அப்படியென்றால் du, de la, des. எதிர்மறையா (négation) அல்லது அளவு சொல்லப்பட்டதா? அப்படியென்றால் de மட்டும். உதாரணம்: "J’aime le poisson, alors j’achète du poisson, mais aujourd’hui il n’y a pas de poisson."'
    }
  ],
  rules: [
    { fr: 'du (masc.) · de la (fém.) · de l’ (voyelle) · des (pluriel)', ta: 'ஒரு பகுதி' },
    { fr: 'aimer / adorer / détester + le, la, les', ta: 'பொதுவான விருப்பம்' },
    { fr: 'ne … pas de · ne … plus de', ta: 'எதிர்மறை (négation) → de' },
    { fr: 'Ce n’est pas du… (avec être, l’article reste)', ta: 'être-உடன் விதிவிலக்கு' }
  ],
  formation: [
    { pattern: 'manger / boire / acheter / prendre + du / de la / des + nom', ta: 'Je prends de l’eau.' },
    { pattern: 'Il n’y a plus de + nom.', ta: 'Il n’y a plus de lait. பால் தீர்ந்துவிட்டது.' },
    { pattern: 'avoir + du / de la + qualité', ta: 'Tu as de la chance ! உனக்கு அதிர்ஷ்டம்!' }
  ],
  examples: [
    { fr: 'Le matin, je bois du thé avec du lait.', ta: 'காலையில் நான் பாலுடன் தேநீர் குடிக்கிறேன்.' },
    { fr: 'Pour le sambar, il faut des lentilles et de la tomate.', ta: 'சாம்பாருக்குப் பருப்பும் தக்காளியும் தேவை.' },
    { fr: 'Il n’y a plus de riz, je vais en acheter.', ta: 'அரிசி தீர்ந்துவிட்டது, நான் வாங்கப் போகிறேன்.' },
    { fr: 'Je ne mange pas de porc.', ta: 'நான் பன்றி இறைச்சி சாப்பிடுவதில்லை.' },
    { fr: 'Ce n’est pas du sucre, c’est du sel !', ta: 'இது சர்க்கரை அல்ல, உப்பு!' },
    { fr: 'Tu as du courage de travailler la nuit.', ta: 'இரவில் வேலை செய்ய உனக்குத் தைரியம் இருக்கிறது.' },
    { fr: 'Le médecin dit : « Buvez de l’eau et prenez du repos. »', ta: 'மருத்துவர் சொல்கிறார்: "தண்ணீர் குடியுங்கள், ஓய்வெடுங்கள்."' },
    { fr: 'J’adore le fromage, mais je n’achète pas de fromage cher.', ta: 'எனக்குப் பாலாடைக்கட்டி மிகவும் பிடிக்கும், ஆனால் விலை அதிகமானதை வாங்குவதில்லை.' }
  ],
  comparison: {
    ta: 'ஒரே பொருள், நான்கு சூழல்கள்.',
    items: [
      { fr: 'J’aime le café.', ta: 'பொதுவான விருப்பம் → le' },
      { fr: 'Je bois du café.', ta: 'ஒரு பகுதி → du' },
      { fr: 'Je ne bois plus de café.', ta: 'இனி குடிப்பதில்லை → de' },
      { fr: 'Ce n’est pas du café.', ta: 'être-உடன் → du மாறாது' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je mange ___ soupe.', options: ['du', 'de la', 'des'], answer: 1, explanation: 'soupe பெண்பால், ஒரு பகுதி → de la.' },
      { type: 'choice', prompt: 'Il n’y a plus ___ pain.', options: ['du', 'de', 'le'], answer: 1, explanation: 'ne … plus-க்குப் பின் de.' },
      { type: 'choice', prompt: 'J’adore ___ chocolat.', options: ['le', 'du', 'de'], answer: 0, explanation: 'பொதுவான விருப்பம் → le.' },
      { type: 'choice', prompt: 'Tu as ___ chance !', options: ['de la', 'la', 'de'], answer: 0, explanation: 'chance பெண்பால், ஒரு பண்பு → de la.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Je bois ___ eau minérale.', answer: 'de l’', accept: ["de l'"], explanation: 'உயிரெழுத்துக்கு முன் de l’.' },
      { type: 'fill', prompt: 'Nous ne mangeons pas ___ viande.', answer: 'de', explanation: 'எதிர்மறையில் (négation) de.' },
      { type: 'fill', prompt: 'Ce n’est pas ___ beurre, c’est de la margarine.', answer: 'du', explanation: 'être-உடன் எதிர்மறையில் (négation) article மாறாது.' },
      { type: 'fill', prompt: 'Il faut ___ patience avec les enfants.', answer: 'de la', explanation: 'patience பெண்பால், பண்பு → de la.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je n’ai plus du lait.', answer: 'Je n’ai plus de lait.', explanation: 'ne … plus-க்குப் பின் de.' },
      { type: 'fix', prompt: 'J’aime du thé au gingembre.', answer: 'J’aime le thé au gingembre.', explanation: 'aimer + le (பொதுவான விருப்பம்).' },
      { type: 'translate', prompt: 'சர்க்கரை தீர்ந்துவிட்டது.', answer: 'Il n’y a plus de sucre.', accept: ["Il n'y a plus de sucre."], explanation: 'இனி இல்லை = il n’y a plus de.' },
      { type: 'translate', prompt: 'நான் காலையில் தேநீர் குடிக்கிறேன், காபி குடிப்பதில்லை.', answer: 'Le matin, je bois du thé, je ne bois pas de café.', accept: ['Je bois du thé le matin, je ne bois pas de café.'], explanation: 'du thé ; எதிர்மறை (négation) → de café.' }
    ]
  },
  summary: [
    'du, de la, de l’, des = ஒரு பகுதி ; le, la, les = பொதுவான விருப்பம்.',
    'ne … pas de, ne … plus de ; அளவுக்குப் பின் de.',
    'être-உடன் எதிர்மறையில் (négation) article மாறாது: ce n’est pas du thé.'
  ],
  conversationTips: [
    { fr: 'Vous voulez du thé ou du café ?', ta: 'விருந்தினருக்குக் குடிக்க வழங்க.' },
    { fr: 'Encore un peu de riz ?', ta: 'இன்னும் கொஞ்சம் சோறு வேண்டுமா?' },
    { fr: 'Bon courage !', ta: 'வேலை, தேர்வுக்கு முன் வாழ்த்த: தைரியமாக இரு!' }
  ]
};

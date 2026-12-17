// Leçon B2-45 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழிலும் ஒத்த சொற்கள் முழுமையாகச் சமமானவை அல்ல: "பயம்", "அச்சம்", "திகில்" தீவிரத்தில் வேறுபடுகின்றன. பிரெஞ்சில் எதிர்ச் சொற்கள் பெரும்பாலும் முன்னொட்டுகளால் உருவாகின்றன (in-, dé-, mal-), தமிழில் "-அற்ற", "இல்லாத" போல. முன்னொட்டு அடுத்த எழுத்துக்கு ஏற்ப மாறுகிறது: im- (p, b, m முன்), il- (l முன்), ir- (r முன்).',
    mistakes: [
      { wrong: 'inlégal', right: 'illégal', why: 'l முன் → il-.' },
      { wrong: 'inpossible', right: 'impossible', why: 'p முன் → im-.' },
      { wrong: 'un sac lourd ↔ un vin lourd (= léger)', right: 'un vin léger ↔ un vin corsé', why: 'எதிர்ச் சொல் சூழலைப் பொறுத்தது.' }
    ],
    tip: 'ஒரே சொல்லை எழுத்தில் திரும்பத் திரும்பப் பயன்படுத்துவதைத் தவிர்க்க ஒத்த சொற்களைப் பயன்படுத்துங்கள், ஆனால் தீவிரமும் நடையும் பொருந்துகின்றனவா என்று சரிபாருங்கள்.'
  },
  objectives: [
    'ஒத்த சொற்களைத் தீவிரம், நடை, சூழலைப் பொறுத்து வேறுபடுத்துதல் (peur < crainte < angoisse < terreur).',
    'முன்னொட்டுகளைக் கொண்டு எதிர்ச் சொற்களை உருவாக்குதல் (in- / im- / il- / ir-, dé- / dés-, mal-, mé-).',
    'சூழலைப் பொறுத்து மாறும் எதிர்ச் சொற்களைச் சரியாகத் தேர்ந்தெடுத்தல்.'
  ],
  details: [
    {
      title: 'ஒத்த சொற்களின் நுணுக்கம்',
      ta: 'ஒத்த சொற்கள் ஒரே பொருளைச் சுற்றி வருகின்றன, ஆனால் மூன்று விதங்களில் வேறுபடலாம். தீவிரம்: பயம், அச்சம், பதற்றம், திகில் (குறைவிலிருந்து அதிகம் வரை). நடை: ஒன்று பேச்சு நடை, மற்றொன்று உயர் நடை (பாடம் B2-27). சூழல்: சில சொற்கள் குறிப்பிட்ட சொற்களுடன் மட்டுமே இயல்பாக வருகின்றன. விரும்புதல், மதித்தல், மிகவும் விரும்புதல் ஆகியவையும் தீவிரத்தில் வேறுபடுகின்றன. பிரச்சினை, நெருக்கடி, பேரழிவு: ஒவ்வொன்றும் வேறு அளவு.'
    },
    {
      title: 'முன்னொட்டுகளுடன் எதிர்ச் சொற்கள்',
      ta: 'பல எதிர்ச் சொற்கள் முன்னொட்டு சேர்த்து உருவாகின்றன. "in-": சாத்தியம் → சாத்தியமற்றது; இது அடுத்த எழுத்துக்கு ஏற்ப மாறுகிறது: p, b, m முன் "im-", l முன் "il-", r முன் "ir-" (உதாரணங்கள் விதிகள் பகுதியில்). "dé-" அல்லது "dés-": செய்தல் → அவிழ்த்தல், உடன்பாடு → முரண்பாடு. "mal-": நேர்மையான → நேர்மையற்ற. "mé-": திருப்தி → அதிருப்தி. இந்த முன்னொட்டுகளை அறிந்திருப்பது புதிய சொற்களின் பொருளை ஊகிக்க உதவுகிறது.'
    },
    {
      title: 'சூழல் சார்ந்த எதிர்ச் சொற்கள்',
      ta: 'ஒரு சொல்லின் எதிர்ச் சொல் அது எந்தப் பெயர்ச்சொல்லுடன் வருகிறது என்பதைப் பொறுத்து மாறலாம். "léger" என்ற சொல்: ஒரு பைக்கு எதிர் "கனமான", ஆனால் ஒரு மதுவுக்கு எதிர் "வலுவான", ஓர் உணவுக்கு எதிர் "செரிக்கக் கடினமான". அதுபோல "doux": ஒரு குரலுக்கு எதிர் "கடுமையான", ஒரு காலநிலைக்கு எதிர் "கடுமையான குளிர்", ஒரு பானத்துக்கு எதிர் "கசப்பான". இவற்றை அகராதியில் சூழலுடன் சேர்த்துக் கற்பது பயனுள்ளது.'
    }
  ],
  rules: [
    { fr: 'peur < crainte < angoisse < terreur · aimer < apprécier < adorer · un problème < une crise < une catastrophe', ta: 'தீவிரம்' },
    { fr: 'in- : inutile · im- (p, b, m) : impossible, imbuvable · il- (l) : illégal · ir- (r) : irréel', ta: 'in- இன் மாற்றங்கள்' },
    { fr: 'dé- / dés- : défaire, désaccord · mal- : malhonnête · mé- : mécontent', ta: 'பிற முன்னொட்டுகள்' },
    { fr: 'un sac léger ↔ lourd · un vin léger ↔ corsé · un repas léger ↔ copieux', ta: 'சூழல் சார்ந்தவை' }
  ],
  formation: [
    { pattern: 'préfixe négatif + adjectif', ta: 'honnête → malhonnête · lisible → illisible' },
    { pattern: 'non seulement + mot faible, mais + mot fort', ta: 'Ce n’est pas seulement un problème, c’est une véritable crise.' }
  ],
  examples: [
    { fr: 'Il est impossible de tout finir aujourd’hui.', ta: 'இன்று எல்லாவற்றையும் முடிப்பது சாத்தியமில்லை.' },
    { fr: 'Travailler sans contrat est illégal.', ta: 'ஒப்பந்தம் இல்லாமல் வேலை செய்வது சட்டவிரோதம்.' },
    { fr: 'Ce vendeur est malhonnête.', ta: 'இந்த விற்பனையாளர் நேர்மையற்றவர்.' },
    { fr: 'Il y a un désaccord entre les deux parties.', ta: 'இரு தரப்புக்கும் இடையில் முரண்பாடு உள்ளது.' },
    { fr: 'Les clients sont mécontents du service.', ta: 'வாடிக்கையாளர்கள் சேவையில் அதிருப்தியாக உள்ளனர்.' },
    { fr: 'J’apprécie ce collègue, mais j’adore ma sœur.', ta: 'இந்தச் சக ஊழியரை மதிக்கிறேன், ஆனால் என் சகோதரியை மிகவும் நேசிக்கிறேன்.' },
    { fr: 'Ce n’est plus un problème, c’est une crise.', ta: 'இது இனி ஒரு பிரச்சினை அல்ல, ஒரு நெருக்கடி.' },
    { fr: 'Son écriture est illisible.', ta: 'அவனுடைய கையெழுத்தைப் படிக்க முடியவில்லை.' }
  ],
  comparison: {
    ta: 'பயத்தின் நான்கு நிலைகள்.',
    items: [
      { fr: 'la peur', ta: 'பயம் (பொதுவானது)' },
      { fr: 'la crainte / l’angoisse', ta: 'அச்சம் / ஆழ்ந்த பதற்றம்' },
      { fr: 'la terreur', ta: 'திகில் (மிகத் தீவிரம்)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Le contraire de « légal » : ___', options: ['illégal', 'inlégal', 'délégal'], answer: 0, explanation: 'l முன் → il-.' },
      { type: 'choice', prompt: 'Le contraire de « possible » : ___', options: ['impossible', 'inpossible', 'dépossible'], answer: 0, explanation: 'p முன் → im-.' },
      { type: 'choice', prompt: 'Le contraire de « honnête » : ___', options: ['malhonnête', 'déhonnête', 'inhonnête'], answer: 0, explanation: 'சரியான வடிவம்: mal-.' },
      { type: 'choice', prompt: 'Le plus fort : ___', options: ['la terreur', 'la peur', 'la crainte'], answer: 0, explanation: 'terreur = மிகத் தீவிரம்.' }
    ],
    medium: [
      { type: 'fill', prompt: 'accord ↔ ___ (முரண்பாடு)', answer: 'désaccord', explanation: 'சரியான வடிவம்: dés- + accord.' },
      { type: 'fill', prompt: 'content ↔ ___ (அதிருப்தி)', answer: 'mécontent', explanation: 'சரியான வடிவம்: mé-.' },
      { type: 'fill', prompt: 'lisible ↔ ___', answer: 'illisible', explanation: 'சரியான வடிவம்: il-.' },
      { type: 'fill', prompt: 'un repas léger ↔ un repas ___ (ஏராளமான)', answer: 'copieux', explanation: 'சரியான வடிவம்: copieux.' }
    ],
    hard: [
      { type: 'fix', prompt: 'C’est inlogique.', answer: 'C’est illogique.', accept: ["C'est illogique."], explanation: 'l முன் → il-.' },
      { type: 'fix', prompt: 'Ce sac est trop corsé, je ne peux pas le porter.', answer: 'Ce sac est trop lourd, je ne peux pas le porter.', explanation: 'பைக்கு → lourd.' },
      { type: 'translate', prompt: 'ஒப்பந்தம் இல்லாமல் வேலை செய்வது சட்டவிரோதம்.', answer: 'Travailler sans contrat est illégal.', accept: ['Travailler sans contrat, c’est illégal.', "Travailler sans contrat, c'est illégal."], explanation: 'சரியான வடிவம்: illégal.' },
      { type: 'translate', prompt: 'இது இனி ஒரு பிரச்சினை அல்ல, ஒரு நெருக்கடி.', answer: 'Ce n’est plus un problème, c’est une crise.', accept: ["Ce n'est plus un problème, c'est une crise."], explanation: 'சரியான வடிவம்: problème < crise.' }
    ]
  },
  summary: [
    'ஒத்த சொற்கள்: தீவிரம், நடை, சூழல் வேறுபடும் (peur < crainte < angoisse < terreur).',
    'in- / im- / il- / ir-, dé- / dés-, mal-, mé-: எதிர்ச் சொற்கள்.',
    'சூழல் சார்ந்த எதிர்ச் சொற்கள்: léger ↔ lourd / corsé / copieux.'
  ],
  conversationTips: [
    { fr: 'C’est pas juste inquiétant, c’est alarmant !', ta: 'இது கவலைக்குரியது மட்டுமல்ல, அபாயகரமானது!' },
    { fr: 'Tu veux dire quoi exactement ?', ta: 'நீ சரியாக என்ன சொல்ல வருகிறாய்?' },
    { fr: 'C’est le mot juste.', ta: 'அதுதான் சரியான சொல்.' }
  ]
};

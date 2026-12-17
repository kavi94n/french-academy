// Notes contrastives pour les tamoulophones, niveau A1 (clé : id de la leçon).
// Forme : { contrast: string, mistakes: [{ wrong, right, why }], examples: [{ fr, ta }], tip? }
// À FAIRE RELIRE par un enseignant de FLE tamoulophone avant la publication.
export default {
  5: {
    contrast:
      'தமிழில் வினைச்சொல்லின் முடிவே யார் என்று சொல்லிவிடும் (வருகிறேன், வருகிறாய்). அதனால் "நான்" என்பதைப் பல நேரம் விட்டுவிடுவோம். பிரெஞ்சில் அப்படி முடியாது: je, tu, il, elle, nous, vous, ils, elles ஆகிய பிரதிப்பெயர்களில் (pronom) ஒன்று எப்போதும் வினைச்சொல்லுக்கு முன் வர வேண்டும்.',
    mistakes: [
      { wrong: 'Suis étudiant.', right: 'Je suis étudiant.', why: 'பிரதிப்பெயர் (pronom) கட்டாயம்.' },
      { wrong: 'Tu es mon professeur ? (ஆசிரியரிடம்)', right: 'Vous êtes mon professeur ?', why: 'மரியாதைக்கு "vous" — தமிழின் "நீங்கள்" போல.' }
    ],
    examples: [
      { fr: 'Je parle tamoul.', ta: 'நான் தமிழ் பேசுகிறேன்.' },
      { fr: 'Vous parlez français ?', ta: 'நீங்கள் பிரெஞ்சு பேசுகிறீர்களா?' }
    ],
    tip: 'tu = நீ (நண்பர், குடும்பம்); vous = நீங்கள் (மரியாதை அல்லது பலர்).'
  },
  6: {
    contrast:
      'தமிழில் "நான் மாணவன்" என்று "இரு" வினையில்லாமலே சொல்லலாம். பிரெஞ்சில் être (இரு) கட்டாயம்: Je suis étudiant. வயது சொல்ல தமிழில் "எனக்கு இருபது வயது"; பிரெஞ்சில் avoir (வைத்திரு) பயன்படும்: J’ai vingt ans — "நான் இருபது ஆண்டுகளை வைத்திருக்கிறேன்" என்பது போல.',
    mistakes: [
      { wrong: 'Je étudiant.', right: 'Je suis étudiant.', why: 'être விடுபடக் கூடாது.' },
      { wrong: 'Je suis vingt ans.', right: 'J’ai vingt ans.', why: 'வயதுக்கு avoir.' },
      { wrong: 'Je ai faim.', right: 'J’ai faim.', why: 'உயிரெழுத்துக்கு முன் je → j’.' }
    ],
    examples: [
      { fr: 'Je suis fatigué.', ta: 'நான் களைப்பாக இருக்கிறேன்.' },
      { fr: 'J’ai froid.', ta: 'எனக்குக் குளிர்கிறது.' }
    ],
    tip: 'பசி, தாகம், குளிர், வயது → avoir: avoir faim, avoir soif, avoir froid, avoir 20 ans.'
  },
  7: {
    contrast:
      'தமிழில் பெயர்ச்சொல்லுக்கு முன் "ஒரு", "அந்த" போன்ற சொல் கட்டாயமில்லை. பிரெஞ்சில் ஏறக்குறைய எல்லாப் பெயர்ச்சொல்லுக்கும் முன் ஒரு article (le, la, les, un, une, des) வேண்டும். மேலும் ஒவ்வொரு பெயர்ச்சொல்லுக்கும் ஆண்பால் அல்லது பெண்பால் உண்டு — உயிரற்ற பொருளுக்கும் கூட.',
    mistakes: [
      { wrong: 'J’aime café.', right: 'J’aime le café.', why: 'article கட்டாயம்.' },
      { wrong: 'le table', right: 'la table', why: 'table பெண்பால் — பாலைச் சொல்லோடு சேர்த்தே மனப்பாடம் செய்யுங்கள்.' }
    ],
    examples: [
      { fr: 'le livre, la maison, les enfants', ta: 'புத்தகம், வீடு, குழந்தைகள்' },
      { fr: 'un stylo, une voiture', ta: 'ஒரு பேனா, ஒரு கார்' }
    ],
    tip: 'புதிய சொல்லை எப்போதும் article-உடன் கற்றுக்கொள்ளுங்கள்: "table" அல்ல, "la table".'
  },
  13: {
    contrast:
      'தமிழில் மறுப்பு (négation) வினையின் முடிவில் வரும் (வருவதில்லை, இல்லை). பிரெஞ்சில் மறுப்பு வினையைச் சுற்றி இரண்டு பகுதிகளாக வரும்: ne + வினை + pas. கேள்விக்கு, தமிழில் "-ஆ" சேர்ப்போம் (வருகிறாயா?); பிரெஞ்சில் குரலை உயர்த்தலாம், அல்லது "Est-ce que" முன்னால் சேர்க்கலாம்.',
    mistakes: [
      { wrong: 'Je pas parle anglais.', right: 'Je ne parle pas anglais.', why: 'ne … pas வினையைச் சுற்றி.' },
      { wrong: 'Je ne aime pas.', right: 'Je n’aime pas.', why: 'உயிரெழுத்துக்கு முன் ne → n’.' }
    ],
    examples: [
      { fr: 'Il ne mange pas de viande.', ta: 'அவன் இறைச்சி சாப்பிடுவதில்லை.' },
      { fr: 'Est-ce que tu viens ?', ta: 'நீ வருகிறாயா?' }
    ],
    tip: 'பேச்சில் பிரெஞ்சுக்காரர்கள் "ne"-வை விடுவார்கள் (Je sais pas), ஆனால் எழுத்தில் இரண்டும் வேண்டும்.'
  },
  17: {
    contrast:
      'தமிழில் உயிரற்ற பொருட்களுக்குப் பால் இல்லை (அது). பிரெஞ்சில் எல்லாப் பெயர்ச்சொல்லுக்கும் இலக்கணப் பால் உண்டு: le soleil (ஆண்பால்), la lune (பெண்பால்). இது பொருளின் இயல்பைப் பொறுத்ததல்ல; மனப்பாடம் செய்ய வேண்டும்.',
    mistakes: [
      { wrong: 'la problème', right: 'le problème', why: '-e முடிவு எப்போதும் பெண்பால் அல்ல.' },
      { wrong: 'un étudiante', right: 'une étudiante', why: 'பெண்ணுக்கு une; ஆணுக்கு un étudiant.' }
    ],
    examples: [
      { fr: 'un ami / une amie', ta: 'நண்பன் / தோழி' },
      { fr: 'le soleil, la lune', ta: 'சூரியன், நிலா' }
    ],
    tip: 'பொதுவாக -tion, -té, -ette முடிவுகள் பெண்பால்; -ment, -age பெரும்பாலும் ஆண்பால்.'
  },
  21: {
    contrast:
      'தமிழில் பெயரடை (adjectif) மாறாது: "பெரிய வீடு", "பெரிய வீடுகள்". பிரெஞ்சில் பெயரடை பெயர்ச்சொல்லின் பாலுக்கும் எண்ணுக்கும் ஏற்ப மாறும்: un grand garçon, une grande fille, des grands garçons. பெரும்பாலான பெயரடைகள் பெயர்ச்சொல்லுக்குப் பின் வரும் (une voiture rouge) — தமிழுக்கு எதிர்மாறாக.',
    mistakes: [
      { wrong: 'une rouge voiture', right: 'une voiture rouge', why: 'நிறம் பெயர்ச்சொல்லுக்குப் பின்.' },
      { wrong: 'Elle est content.', right: 'Elle est contente.', why: 'பெண்பாலுக்கு -e.' }
    ],
    examples: [
      { fr: 'Les maisons sont grandes.', ta: 'வீடுகள் பெரியவை.' },
      { fr: 'un petit chat noir', ta: 'ஒரு சிறிய கருப்புப் பூனை' }
    ],
    tip: 'beau, bon, grand, petit, jeune, vieux போன்ற சில குறுகிய பெயரடைகள் (adjectif) மட்டுமே முன்னால் வரும்.'
  },
  42: {
    contrast:
      'தமிழில் இறந்த காலம் வினையின் ஒரே வடிவம் (சாப்பிட்டேன்). பிரெஞ்சின் passé composé இரண்டு சொற்கள்: avoir அல்லது être + participe passé (J’ai mangé). இயக்கம், நிலை மாற்றம் காட்டும் சில வினைகள் (aller, venir, partir, arriver, naître…) être எடுக்கும்.',
    mistakes: [
      { wrong: 'J’ai allé au marché.', right: 'Je suis allé au marché.', why: 'aller → être.' },
      { wrong: 'Je mangé.', right: 'J’ai mangé.', why: 'துணை வினை (avoir) கட்டாயம்.' }
    ],
    examples: [
      { fr: 'Hier, j’ai regardé un film.', ta: 'நேற்று நான் ஒரு படம் பார்த்தேன்.' },
      { fr: 'Elle est arrivée à Paris.', ta: 'அவள் பாரிஸ் வந்து சேர்ந்தாள்.' }
    ],
    tip: 'être எடுக்கும்போது participe பால், எண்ணுக்கு ஏற்ப மாறும்: elle est allée, ils sont partis.'
  }
};

// Leçon B1-17 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "எனக்குப் பிடித்தது", "நீ சொல்வது", "எனக்குத் தேவையானது" என்று வினையெச்சம் பெயர்ச்சொல்லாகச் செயல்படுகிறது, தனிச் சுட்டுச் சொல் தேவையில்லை. பிரெஞ்சில் குறிப்பிட்ட பெயர்ச்சொல் இல்லாதபோது "ce" முன்னால் சேர்க்கப்பட்டு ce qui, ce que, ce dont என்று வருகிறது. முன்னிடைச்சொல்லுடன் (préposition) மனிதருக்கு qui, பொருளுக்கு lequel.',
    mistakes: [
      { wrong: 'Je ne comprends pas qu’est-ce que tu dis.', right: 'Je ne comprends pas ce que tu dis.', why: 'உள் வாக்கியத்தில் ce que.' },
      { wrong: 'Ce que m’intéresse, c’est la musique.', right: 'Ce qui m’intéresse, c’est la musique.', why: 'எழுவாய் (sujet) → ce qui.' },
      { wrong: 'la collègue avec que je travaille', right: 'la collègue avec qui je travaille', why: 'முன்னிடைச்சொல் (préposition) + மனிதர் → qui.' }
    ],
    tip: 'வலியுறுத்தும் அமைப்பு: "Ce qui …, c’est …" — "நான் விரும்புவது, அமைதி" போன்ற வாக்கியங்களுக்கு இதுவே இயல்பு.'
  },
  objectives: [
    'ce qui (எழுவாய் — sujet), ce que (செயப்படுபொருள் — complément), ce dont (de + …) ஆகியவற்றைப் பயன்படுத்துதல்.',
    '"Ce qui / Ce que …, c’est …" என்ற வலியுறுத்தும் அமைப்பைப் பயன்படுத்துதல்.',
    'முன்னிடைச்சொல் (préposition) + qui (மனிதர்) அல்லது + lequel (பொருள்) கொண்டு தொடர்பு உட்பிரிவு அமைத்தல்.'
  ],
  details: [
    {
      title: 'பெயர்ச்சொல் இல்லாதபோது ce',
      ta: 'பாடம் B1-4-இல் qui, que, dont ஒரு பெயர்ச்சொல்லுக்குப் பின் வருவதைப் பார்த்தோம். சில நேரம் குறிப்பிட்ட பெயர்ச்சொல் இல்லை; "அந்த விஷயம்", "அது" என்ற பொதுப் பொருள் மட்டும். அப்போது "ce" முன்னால் சேர்க்கப்படுகிறது. தேர்வு விதி அதேதான்: எழுவாய் (sujet) என்றால் ce qui, செயப்படுபொருள் (complément) என்றால் ce que, de எடுக்கும் வினை என்றால் ce dont. "Dis-moi ce que tu veux" (உனக்கு என்ன வேண்டும் என்று சொல்). உள் கேள்விகளில் "qu’est-ce que" இங்கே "ce que" ஆகிறது.'
    },
    {
      title: 'வலியுறுத்தும் அமைப்பு',
      ta: 'ஒரு கருத்தை முன்னிலைப்படுத்த பிரெஞ்சுக்காரர்கள் இந்த அமைப்பை அடிக்கடி பயன்படுத்துகிறார்கள்: முதலில் ce qui / ce que / ce dont கொண்ட பகுதி, பிறகு காற்புள்ளி, பிறகு "c’est" + முக்கியத் தகவல். "Ce qui m’intéresse, c’est la musique" (எனக்கு ஆர்வமூட்டுவது இசை). "Ce dont j’ai besoin, c’est de repos" — இங்கே de மீண்டும் வருகிறது. வாய்மொழித் தேர்வில் உங்கள் கருத்தை வலியுறுத்த இது மிகவும் பயனுள்ளது.'
    },
    {
      title: 'முன்னிடைச்சொல்லுடன் (préposition)',
      ta: 'வினை ஒரு முன்னிடைச்சொல் (préposition) எடுத்தால் (avec, pour, chez, sur…), அது தொடர்புப் பிரதிப்பெயருக்கு (pronom) முன் வருகிறது. மனிதரைக் குறிக்க qui: "la collègue avec qui je déjeune" (நான் மதிய உணவு சாப்பிடும் சக ஊழியர்). பொருளைக் குறிக்க lequel-இன் வடிவங்கள் (பாடம் B1-16): "la table sur laquelle", "le projet pour lequel". தமிழில் இந்த முன்னிடைச்சொல் பெரும்பாலும் வாக்கியத்தின் வேறு இடத்தில் வருவதால், பிரெஞ்சு வரிசையைக் கவனமாகப் பயிற்சி செய்யுங்கள்.'
    }
  ],
  rules: [
    { fr: 'ce qui (sujet) · ce que / ce qu’ (COD) · ce dont (de + …)', ta: 'பெயர்ச்சொல் இல்லாமல்' },
    { fr: 'Ce qui / Ce que / Ce dont …, c’est …', ta: 'வலியுறுத்தல்' },
    { fr: 'qu’est-ce que (question directe) → ce que (question indirecte)', ta: 'உள் கேள்வி' },
    { fr: 'préposition + qui (personne) · préposition + lequel / laquelle … (chose)', ta: 'முன்னிடைச்சொல்லுடன் (préposition)' }
  ],
  formation: [
    { pattern: 'Ce qui + verbe …, c’est + nom / infinitif', ta: 'Ce qui me plaît, c’est voyager.' },
    { pattern: 'nom + préposition + qui / lequel + sujet + verbe', ta: 'Le projet sur lequel je travaille est passionnant.' }
  ],
  examples: [
    { fr: 'Ce qui me plaît, c’est ton sourire.', ta: 'எனக்குப் பிடித்தது உன் புன்னகை.' },
    { fr: 'Je ne comprends pas ce que tu dis.', ta: 'நீ சொல்வது எனக்குப் புரியவில்லை.' },
    { fr: 'Fais ce que tu veux.', ta: 'உனக்கு விருப்பமானதைச் செய்.' },
    { fr: 'Ce dont j’ai besoin, c’est de repos.', ta: 'எனக்குத் தேவையானது ஓய்வு.' },
    { fr: 'Dis-moi ce qui ne va pas.', ta: 'என்ன பிரச்சினை என்று சொல்.' },
    { fr: 'La collègue avec qui je déjeune est italienne.', ta: 'நான் மதிய உணவு சாப்பிடும் சக ஊழியர் இத்தாலியர்.' },
    { fr: 'Le projet sur lequel je travaille est passionnant.', ta: 'நான் வேலை செய்யும் திட்டம் மிகவும் சுவாரஸ்யமானது.' },
    { fr: 'C’est exactement ce dont je rêvais.', ta: 'நான் கனவு கண்டது சரியாக இதுதான்.' }
  ],
  comparison: {
    ta: 'பெயர்ச்சொல்லுடன் ↔ பெயர்ச்சொல் இல்லாமல்.',
    items: [
      { fr: 'le livre que je lis → ce que je lis', ta: 'நான் படிப்பது' },
      { fr: 'la chose qui m’intéresse → ce qui m’intéresse', ta: 'எனக்கு ஆர்வமூட்டுவது' },
      { fr: 'l’outil dont j’ai besoin → ce dont j’ai besoin', ta: 'எனக்குத் தேவையானது' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Dis-moi ___ tu veux.', options: ['ce que', 'ce qui', 'qu’est-ce que'], answer: 0, explanation: 'vouloir-இன் பொருள், உள் கேள்வி → ce que.' },
      { type: 'choice', prompt: '___ m’intéresse, c’est la musique.', options: ['Ce que', 'Ce qui', 'Ce dont'], answer: 1, explanation: 'பின்னால் வினை → ce qui.' },
      { type: 'choice', prompt: '___ j’ai besoin, c’est de temps.', options: ['Ce que', 'Ce qui', 'Ce dont'], answer: 2, explanation: 'சரியான வடிவம்: avoir besoin de → ce dont.' },
      { type: 'choice', prompt: 'L’ami avec ___ je joue au foot.', options: ['qui', 'que', 'lequel'], answer: 0, explanation: 'முன்னிடைச்சொல் (préposition) + மனிதர் → qui.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Je ne sais pas ___ s’est passé.', answer: 'ce qui', explanation: 'பின்னால் வினை → ce qui.' },
      { type: 'fill', prompt: 'C’est ___ je pensais. (ce + que)', answer: 'ce que', explanation: 'பின்னால் எழுவாய் (sujet) je → ce que.' },
      { type: 'fill', prompt: 'La chaise sur ___ tu es assis est cassée.', answer: 'laquelle', explanation: 'பொருள், பெண்பால் → sur laquelle.' },
      { type: 'fill', prompt: 'Raconte-moi ___ tu as peur.', answer: 'ce dont', explanation: 'சரியான வடிவம்: avoir peur de → ce dont.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je ne comprends pas qu’est-ce que tu veux.', answer: 'Je ne comprends pas ce que tu veux.', explanation: 'உள் கேள்வி → ce que.' },
      { type: 'fix', prompt: 'La personne avec que je travaille.', answer: 'La personne avec qui je travaille.', explanation: 'முன்னிடைச்சொல் (préposition) + மனிதர் → qui.' },
      { type: 'translate', prompt: 'எனக்குத் தேவையானது ஓய்வு.', answer: 'Ce dont j’ai besoin, c’est de repos.', accept: ["Ce dont j'ai besoin, c'est de repos.", 'Ce dont j’ai besoin, c’est du repos.', "Ce dont j'ai besoin, c'est du repos."], explanation: 'சரியான வடிவம்: avoir besoin de → ce dont.' },
      { type: 'translate', prompt: 'நீ சொல்வது எனக்குப் புரியவில்லை.', answer: 'Je ne comprends pas ce que tu dis.', explanation: 'ce que + எழுவாய் (sujet) + வினை.' }
    ]
  },
  summary: [
    'ce qui (எழுவாய் — sujet), ce que (செயப்படுபொருள் — complément), ce dont (de + …) — பெயர்ச்சொல் இல்லாதபோது.',
    'வலியுறுத்தல்: Ce qui …, c’est … ; உள் கேள்வியில் ce que.',
    'முன்னிடைச்சொல் (préposition) + qui (மனிதர்) / lequel, laquelle (பொருள்).'
  ],
  conversationTips: [
    { fr: 'Qu’est-ce qui ne va pas ?', ta: 'என்ன பிரச்சினை?' },
    { fr: 'C’est tout ce que je sais.', ta: 'எனக்குத் தெரிந்தது இவ்வளவுதான்.' },
    { fr: 'Ce qui compte, c’est la santé.', ta: 'முக்கியமானது உடல் நலம்.' }
  ]
};

// Leçon B2-24 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "-தான்" விகுதி வலியுறுத்தலைக் காட்டுகிறது: "அவன்தான் வந்தான்", "உடல்நலம்தான் முக்கியம்". பிரெஞ்சில் சொல் வரிசையை மாற்றி அமைப்புகள் மூலம் வலியுறுத்துகிறோம்: c’est… qui / que, ce qui… c’est…, அல்லது பேச்சில் ஒரு பகுதியைத் தனிப்படுத்துதல்: "Paris, je l’adore".',
    mistakes: [
      { wrong: 'Ce que me plaît, c’est…', right: 'Ce qui me plaît, c’est…', why: 'எழுவாய் (sujet) → ce qui.' },
      { wrong: 'Je bois que de l’eau.', right: 'Je ne bois que de l’eau.', why: 'எழுத்தில் ne… que முழுமையாக.' },
      { wrong: 'C’est moi qui a raison.', right: 'C’est moi qui ai raison.', why: 'c’est moi qui → je வடிவம் (ai).' }
    ],
    tip: '"C’est moi qui ai…", "C’est toi qui as…" — qui-க்குப் பின் வினை சுட்டுப்பெயருடன் (pronom) இணங்குகிறது.'
  },
  objectives: [
    'c’est… qui / que மற்றும் ce qui / ce que…, c’est… கொண்டு ஒரு பகுதியை வலியுறுத்துதல்.',
    'பேச்சில் ஒரு பகுதியைத் தனிப்படுத்திச் சுட்டுப்பெயரால் (pronom) மீண்டும் குறித்தல் (Paris, je l’adore ; Je l’adore, ce film).',
    'ne… que, même, surtout, moi, je… போன்ற வலியுறுத்தும் சொற்களைப் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'வலியுறுத்தும் அமைப்புகள்',
      ta: 'ஒரு வாக்கியத்தின் ஒரு பகுதியை முன்னிறுத்த "c’est … qui" (எழுவாய்க்கு — sujet) அல்லது "c’est … que" (மற்றவைக்கு) பயன்படுகிறது: "அவன்தான் வந்தான்". "qui" க்குப் பின் வினை முன்னிறுத்தப்பட்ட சுட்டுப்பெயருடன் (pronom) இணங்குகிறது: "நான்தான் சரி" என்பதில் வினை "நான்" வடிவத்தில். மற்றொரு அமைப்பு: "ce qui … , c’est …" அல்லது "ce que … , c’est …": "எனக்குப் பிடித்தது அவருடைய நேர்மைதான்". இது கருத்தை வெளிப்படுத்தவும் விவாதிக்கவும் மிகவும் பயனுள்ளது.'
    },
    {
      title: 'பேச்சில் தனிப்படுத்துதல்',
      ta: 'அன்றாடப் பேச்சில் பிரெஞ்சு மக்கள் ஒரு பகுதியை வாக்கியத்தின் தொடக்கத்தில் அல்லது இறுதியில் தனியாக வைத்து, உள்ளே ஒரு சுட்டுப்பெயரால் (pronom) மீண்டும் குறிப்பிடுகிறார்கள்: "பாரிஸ், எனக்கு அதை மிகவும் பிடிக்கும்", "எனக்கு அது பிடிக்கும், இந்தப் படம்". அளவுக்கு "en", இடத்துக்கு "y" பயன்படுகிறது. இது இயல்பான, உயிரோட்டமான பேச்சு நடை; ஆனால் முறைசார் எழுத்தில் இதைத் தவிர்க்க வேண்டும். தமிழ்ப் பேச்சிலும் இதே போன்ற அமைப்பு உள்ளது: "அந்தப் படம், எனக்குப் பிடிச்சிருக்கு".'
    },
    {
      title: 'வலியுறுத்தும் சொற்கள்',
      ta: '"ne … que" என்பது "மட்டும்" என்ற பொருளைத் தருகிறது: "நான் தண்ணீர் மட்டுமே குடிக்கிறேன்"; பேச்சில் "ne" பெரும்பாலும் விடப்படுகிறது, எழுத்தில் கட்டாயம். "même" (கூட), "surtout" (குறிப்பாக), "vraiment", "absolument" ஆகியவை உணர்வை வலுப்படுத்துகின்றன. தனிச் சுட்டுப்பெயர்கள் (pronom) "moi, je…", "lui, il…" தனிப்பட்ட கருத்தை வேறுபடுத்திக் காட்டுகின்றன: "என்னைப் பொறுத்தவரை, நான்…". இவை விவாதத்தில் உங்கள் நிலைப்பாட்டைத் தெளிவாக்குகின்றன.'
    }
  ],
  rules: [
    { fr: 'C’est + sujet + qui… · C’est + complément + que… (C’est moi qui ai…)', ta: 'c’est… qui / que' },
    { fr: 'Ce qui + verbe, c’est… · Ce que + sujet + verbe, c’est…', ta: 'ce qui / ce que…, c’est' },
    { fr: 'Paris, je l’adore. · Je l’adore, ce film. · Du café, j’en bois trop.', ta: 'தனிப்படுத்துதல் (பேச்சு)' },
    { fr: 'ne… que · même · surtout · vraiment · Moi, je… · Lui, il…', ta: 'வலியுறுத்தும் சொற்கள்' }
  ],
  formation: [
    { pattern: 'Ce qui / Ce que + …, c’est + nom / de + infinitif', ta: 'Ce que je veux, c’est réussir.' },
    { pattern: 'C’est + pronom tonique + qui + verbe accordé', ta: 'C’est nous qui avons gagné.' }
  ],
  examples: [
    { fr: 'Ce qui compte, c’est la santé.', ta: 'முக்கியமானது உடல்நலம்தான்.' },
    { fr: 'Ce que j’aime chez lui, c’est son humour.', ta: 'அவனிடம் எனக்குப் பிடித்தது அவன் நகைச்சுவைதான்.' },
    { fr: 'C’est elle qui a trouvé la solution.', ta: 'அவள்தான் தீர்வைக் கண்டுபிடித்தாள்.' },
    { fr: 'C’est à Lyon que je l’ai rencontré.', ta: 'லியோனில்தான் அவனைச் சந்தித்தேன்.' },
    { fr: 'Le chocolat, j’en mange tous les jours.', ta: 'சாக்லேட்டா, தினமும் சாப்பிடுவேன்.' },
    { fr: 'Je n’ai que dix euros.', ta: 'என்னிடம் பத்து யூரோ மட்டுமே உள்ளது.' },
    { fr: 'Même lui ne sait pas.', ta: 'அவனுக்குக் கூடத் தெரியாது.' },
    { fr: 'Moi, je pense que c’est une erreur.', ta: 'என்னைப் பொறுத்தவரை, இது ஒரு தவறு என்று நினைக்கிறேன்.' }
  ],
  comparison: {
    ta: 'ஒரே கருத்து, மூன்று அழுத்த நிலைகள்.',
    items: [
      { fr: 'J’aime ton sourire.', ta: 'சாதாரணம்' },
      { fr: 'Ce que j’aime, c’est ton sourire.', ta: 'வலியுறுத்தல் (எழுத்து, பேச்சு)' },
      { fr: 'Ton sourire, je l’adore.', ta: 'தனிப்படுத்துதல் (பேச்சு)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '___ me plaît, c’est sa sincérité.', options: ['Ce qui', 'Ce que', 'Ce dont'], answer: 0, explanation: 'எழுவாய் (sujet) → ce qui.' },
      { type: 'choice', prompt: 'C’est moi qui ___ raison.', options: ['ai', 'a', 'as'], answer: 0, explanation: 'சரியான வடிவம்: moi → ai.' },
      { type: 'choice', prompt: 'Je ___ bois que de l’eau.', options: ['ne', 'n’en', 'pas'], answer: 0, explanation: 'சரியான வடிவம்: ne… que.' },
      { type: 'choice', prompt: 'Paris, je ___ adore.', options: ['l’', 'y', 'en'], answer: 0, explanation: 'சரியான வடிவம்: Paris → l’.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Ce ___ je veux, c’est la paix.', answer: 'que', explanation: 'செயப்படுபொருள் (complément) → ce que.' },
      { type: 'fill', prompt: 'C’est à Lyon ___ je l’ai rencontré.', answer: 'que', explanation: 'இடம் → c’est… que.' },
      { type: 'fill', prompt: '___ lui ne sait pas. (கூட)', answer: 'Même', explanation: 'சரியான வடிவம்: même.' },
      { type: 'fill', prompt: 'Le café, j’___ bois trop.', answer: 'en', explanation: 'அளவு → en.' }
    ],
    hard: [
      { type: 'fix', prompt: 'C’est nous qui ont gagné.', answer: 'C’est nous qui avons gagné.', accept: ["C'est nous qui avons gagné."], explanation: 'சரியான வடிவம்: nous → avons.' },
      { type: 'fix', prompt: 'Ce que compte, c’est la santé.', answer: 'Ce qui compte, c’est la santé.', accept: ["Ce qui compte, c'est la santé."], explanation: 'எழுவாய் (sujet) → ce qui.' },
      { type: 'translate', prompt: 'அவள்தான் தீர்வைக் கண்டுபிடித்தாள்.', answer: 'C’est elle qui a trouvé la solution.', accept: ["C'est elle qui a trouvé la solution."], explanation: 'சரியான வடிவம்: c’est… qui.' },
      { type: 'translate', prompt: 'என்னிடம் பத்து யூரோ மட்டுமே உள்ளது.', answer: 'Je n’ai que dix euros.', accept: ["Je n'ai que dix euros."], explanation: 'சரியான வடிவம்: ne… que.' }
    ]
  },
  summary: [
    'C’est… qui (எழுவாய் (sujet), வினை இணக்கம் (accord)) / C’est… que (மற்றவை).',
    'Ce qui…, c’est… / Ce que…, c’est…; பேச்சில் தனிப்படுத்துதல்: Paris, je l’adore.',
    'ne… que, même, surtout, Moi, je….'
  ],
  conversationTips: [
    { fr: 'C’est toi qui le dis !', ta: 'அது நீ சொல்வது!' },
    { fr: 'Ce qui m’énerve, c’est le bruit.', ta: 'என்னை எரிச்சலூட்டுவது சத்தம்தான்.' },
    { fr: 'Moi, ça me va.', ta: 'என்னைப் பொறுத்தவரை, எனக்குச் சரி.' }
  ]
};

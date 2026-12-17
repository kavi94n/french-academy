// Leçon B1-36 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "நீ வர வேண்டும்", "அவன் வருவது நல்லது" என்று விருப்பமும் கட்டாயமும் வினையின் "-அ" வடிவத்தால் காட்டப்படுகின்றன. பிரெஞ்சில் இவற்றுக்கு subjonctif என்ற தனி வடிவம் உள்ளது; அது எப்போதும் que-க்குப் பின் வருகிறது. அமைப்பு: ils வடிவத்திலிருந்து -ent நீக்கி -e, -es, -e, -ions, -iez, -ent சேர்த்தல்.',
    mistakes: [
      { wrong: 'Il faut que tu viens.', right: 'Il faut que tu viennes.', why: 'il faut que → subjonctif.' },
      { wrong: 'que j’aille → que nous aillions', right: 'que nous allions', why: 'nous, vous வடிவங்கள் imparfait போல.' },
      { wrong: 'Je veux que je parte.', right: 'Je veux partir.', why: 'ஒரே எழுவாய் (sujet) → அடிப்படை வினை.' }
    ],
    tip: 'பல -er வினைகளுக்கு subjonctif-உம் நிகழ்காலமும் (je, tu, il, ils) ஒரே மாதிரி ஒலிக்கின்றன: que je parle. கடினமானவை ஒழுங்கற்ற வினைகள் மட்டுமே.'
  },
  objectives: [
    'ஒழுங்கான வினைகளின் subjonctif présent-ஐ ils வடிவத்திலிருந்து அமைத்தல்.',
    'இரண்டு அடிப்பகுதி கொண்ட வினைகளையும் (venir, prendre, boire) முக்கிய ஒழுங்கற்ற வினைகளையும் (être, avoir, aller, faire, pouvoir, savoir, vouloir) பயன்படுத்துதல்.',
    'விருப்பம், கட்டாயம், உணர்வு, சந்தேகம், சில இணைப்புச் சொற்களுக்குப் பின் subjonctif பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'அமைப்பு',
      ta: 'subjonctif-இன் அடிப்பகுதி நிகழ்காலத்தின் "அவர்கள்" வடிவத்திலிருந்து வருகிறது: அதன் இறுதிப் பகுதி நீக்கப்பட்டு, ஆறு முடிவுகள் சேர்க்கப்படுகின்றன (அட்டவணை விதிகள் பகுதியில்). எடுத்துக்காட்டு: "ils parlent" என்பதிலிருந்து "que je parle". "நாங்கள்", "நீங்கள்" வடிவங்கள் கடந்தகாலத் தொடர் வடிவம் போலவே இருக்கின்றன. இந்த வடிவம் எப்போதும் "que" கொண்ட ஒரு உட்பிரிவில் வருகிறது; அதனால்தான் அட்டவணைகளில் "que" சேர்த்தே எழுதப்படுகிறது. பல வினைகளுக்கு இந்த வடிவம் நிகழ்காலம் போலவே ஒலிக்கிறது; எனவே கற்பது தோன்றுவதைவிட எளிது.'
    },
    {
      title: 'இரண்டு அடிப்பகுதிகளும் ஒழுங்கற்றவையும்',
      ta: 'சில வினைகள் இரண்டு அடிப்பகுதிகள் எடுக்கின்றன: je, tu, il, ils-க்கு ils வடிவத்திலிருந்து, nous, vous-க்கு nous வடிவத்திலிருந்து: "que je vienne" ↔ "que nous venions", "que je prenne" ↔ "que nous prenions". ஏழு முக்கிய வினைகள் முழுமையாக ஒழுங்கற்றவை: இருத்தல், வைத்திருத்தல், போதல், செய்தல், முடிதல், அறிதல், விரும்புதல் (வடிவங்கள் விதிகள் பகுதியில்). இவற்றை ஒரு பாடல் போல மனப்பாடம் செய்வது பயனுள்ளது.'
    },
    {
      title: 'எப்போது subjonctif?',
      ta: 'subjonctif ஒரு செயலை நடந்த உண்மையாக அல்லாமல், விரும்பப்படும், அஞ்சப்படும், அல்லது சந்தேகிக்கப்படும் ஒன்றாகக் காட்டுகிறது (பாடம் B1-18). அது வரும் சூழல்கள் ஐந்து: விருப்பம், கட்டாயம், உணர்வு, சந்தேகம், மற்றும் சில இணைப்புச் சொற்கள் (பட்டியல் விதிகள் பகுதியில்). இரண்டு முக்கிய விதிவிலக்குகள்: "après que" மற்றும் "espérer que" சாதாரண வடிவம் எடுக்கின்றன. ஒரு எளிய சோதனை: முதன்மை வினை ஓர் உண்மையைச் சொல்கிறதா, அல்லது ஒரு மனநிலையைச் சொல்கிறதா? மனநிலை என்றால் பெரும்பாலும் subjonctif.'
    }
  ],
  rules: [
    { fr: 'radical de « ils » (présent) − ent + -e, -es, -e, -ions, -iez, -ent', ta: 'அமைப்பு' },
    { fr: 'que je vienne / que nous venions · que je prenne / que nous prenions · que je boive / que nous buvions', ta: 'இரண்டு அடிப்பகுதிகள்' },
    { fr: 'être : que je sois · avoir : que j’aie · aller : que j’aille · faire : que je fasse · pouvoir : que je puisse · savoir : que je sache · vouloir : que je veuille', ta: 'ஒழுங்கற்றவை' },
    { fr: 'vouloir que · il faut que · être content que · douter que · bien que · pour que · avant que · à condition que', ta: 'பயன்கள்' }
  ],
  formation: [
    { pattern: 'Il faut que + sujet + subjonctif', ta: 'Il faut que vous remplissiez ce formulaire.' },
    { pattern: 'avant que + sujet + subjonctif', ta: 'Rentre avant qu’il fasse nuit.' }
  ],
  examples: [
    { fr: 'Il faut que je parte.', ta: 'நான் கிளம்ப வேண்டும்.' },
    { fr: 'Je veux que tu viennes à la fête.', ta: 'நீ விழாவுக்கு வர வேண்டும் என்று விரும்புகிறேன்.' },
    { fr: 'Je suis content que tu sois là.', ta: 'நீ இங்கே இருப்பதில் மகிழ்ச்சி.' },
    { fr: 'Il est important que vous ayez vos papiers.', ta: 'உங்கள் ஆவணங்கள் உங்களிடம் இருப்பது முக்கியம்.' },
    { fr: 'Rentre avant qu’il fasse nuit.', ta: 'இருட்டுவதற்கு முன் வீடு திரும்பு.' },
    { fr: 'Je doute qu’il puisse venir.', ta: 'அவனால் வர முடியுமா என்று சந்தேகிக்கிறேன்.' },
    { fr: 'Il faut que nous prenions une décision.', ta: 'நாம் ஒரு முடிவு எடுக்க வேண்டும்.' },
    { fr: 'Je te prête ma voiture à condition que tu fasses attention.', ta: 'நீ கவனமாக இருப்பாய் என்ற நிபந்தனையில் என் காரை இரவல் தருகிறேன்.' }
  ],
  comparison: {
    ta: 'நிகழ்காலம் ↔ subjonctif.',
    items: [
      { fr: 'Tu viens. → Il faut que tu viennes.', ta: 'venir: viens → viennes' },
      { fr: 'Il fait beau. → Je veux qu’il fasse beau.', ta: 'faire: fait → fasse' },
      { fr: 'Tu parles. → Il faut que tu parles.', ta: 'parler: ஒரே ஒலி' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Il faut que tu ___ . (venir)', options: ['viens', 'viennes', 'venir'], answer: 1, explanation: 'சரியான வடிவம்: il faut que → subjonctif → viennes.' },
      { type: 'choice', prompt: 'Je suis content que tu ___ là. (être)', options: ['es', 'sois', 'seras'], answer: 1, explanation: 'சரியான வடிவம்: être → sois.' },
      { type: 'choice', prompt: 'Il faut que nous ___ . (partir)', options: ['partons', 'partions', 'partirons'], answer: 1, explanation: 'சரியான வடிவம்: nous → partions.' },
      { type: 'choice', prompt: 'Je veux qu’il ___ ses devoirs. (faire)', options: ['fait', 'fasse', 'fera'], answer: 1, explanation: 'சரியான வடிவம்: faire → fasse.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Il est important que vous ___ vos papiers. (avoir)', answer: 'ayez', explanation: 'சரியான வடிவம்: avoir, vous → ayez.' },
      { type: 'fill', prompt: 'Je doute qu’il ___ venir. (pouvoir)', answer: 'puisse', explanation: 'சரியான வடிவம்: pouvoir → puisse.' },
      { type: 'fill', prompt: 'Il faut que j’ ___ à la banque. (aller)', answer: 'aille', explanation: 'சரியான வடிவம்: aller → aille.' },
      { type: 'fill', prompt: 'Il faut que nous ___ une décision. (prendre)', answer: 'prenions', explanation: 'சரியான வடிவம்: nous → prenions.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Il faut que tu fais attention.', answer: 'Il faut que tu fasses attention.', explanation: 'சரியான வடிவம்: faire → fasses.' },
      { type: 'fix', prompt: 'Je veux que je réussisse.', answer: 'Je veux réussir.', explanation: 'ஒரே எழுவாய் (sujet) → அடிப்படை வினை.' },
      { type: 'translate', prompt: 'நீ இங்கே இருப்பதில் மகிழ்ச்சி.', answer: 'Je suis content que tu sois là.', accept: ['Je suis contente que tu sois là.', 'Je suis content que tu sois ici.'], explanation: 'சரியான வடிவம்: être content que + subjonctif.' },
      { type: 'translate', prompt: 'இருட்டுவதற்கு முன் வீடு திரும்பு.', answer: 'Rentre avant qu’il fasse nuit.', accept: ["Rentre avant qu'il fasse nuit.", 'Rentre avant la nuit.'], explanation: 'சரியான வடிவம்: avant que + subjonctif.' }
    ]
  },
  summary: [
    'ils வடிவம் − ent + -e, -es, -e, -ions, -iez, -ent ; nous / vous = imparfait போல.',
    'sois, aie, aille, fasse, puisse, sache, veuille ; vienne / venions.',
    'விருப்பம், கட்டாயம், உணர்வு, சந்தேகம், bien que, pour que, avant que.'
  ],
  conversationTips: [
    { fr: 'Il faut que j’y aille.', ta: 'நான் கிளம்ப வேண்டும்.' },
    { fr: 'Pourvu qu’il fasse beau !', ta: 'வானிலை நன்றாக இருக்கட்டும்!' },
    { fr: 'Je ne pense pas que ce soit une bonne idée.', ta: 'இது நல்ல யோசனை என்று நான் நினைக்கவில்லை.' }
  ]
};

// Leçon B1-18 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "அவன் வருவான் என்று நினைக்கிறேன்", "அவன் வர வேண்டும் என்று விரும்புகிறேன்" — இரண்டிலும் "என்று" ஒரே இணைப்பு, வினை வடிவம் மட்டும் மாறுகிறது. பிரெஞ்சில் இரண்டிலும் que வருகிறது; ஆனால் முதன்மை வினை உண்மை / நம்பிக்கையைச் சொன்னால் indicatif, விருப்பம் / கட்டாயம் / உணர்வு / சந்தேகத்தைச் சொன்னால் subjonctif. que-ஐ ஒருபோதும் விட முடியாது.',
    mistakes: [
      { wrong: 'Je pense il vient.', right: 'Je pense qu’il vient.', why: 'que கட்டாயம்; il-க்கு முன் qu’.' },
      { wrong: 'Je veux que tu viens.', right: 'Je veux que tu viennes.', why: 'vouloir que → subjonctif.' },
      { wrong: 'Je ne pense pas qu’il est là.', right: 'Je ne pense pas qu’il soit là.', why: 'எதிர்மறை (négation) நம்பிக்கை → சந்தேகம் → subjonctif.' }
    ],
    tip: 'எழுவாய் (sujet) ஒன்றாக இருந்தால் que இல்லாமல் அடிப்படை வினை: "Je veux partir" (நான் போக விரும்புகிறேன்), "Je veux que tu partes" அல்ல.'
  },
  objectives: [
    'que கொண்டு ஒரு முழு வாக்கியத்தை முதன்மை வினையின் பொருளாக இணைத்தல் (Je sais que…).',
    'நம்பிக்கை, கூற்று, உறுதி கொண்ட வினைகளுக்குப் பின் indicatif பயன்படுத்துதல் (penser que, dire que, être sûr que).',
    'விருப்பம், கட்டாயம், உணர்வு, சந்தேகம் கொண்ட வினைகளுக்குப் பின் subjonctif-ஐ அடையாளம் காணுதலும் அடிப்படையாகப் பயன்படுத்துதலும்.'
  ],
  details: [
    {
      title: 'que: கட்டாய இணைப்பு',
      ta: 'ஒரு வினையின் பொருளாக ஒரு முழு வாக்கியம் வரும்போது, அதை "que" இணைக்கிறது: "Je sais que tu es là" (நீ இங்கே இருக்கிறாய் என்று எனக்குத் தெரியும்). தமிழின் "என்று" போல, ஆனால் வாக்கியத்தின் நடுவில், உட்பிரிவுக்கு முன். அதை ஒருபோதும் விட முடியாது; பேச்சிலும் கட்டாயம். உயிரெழுத்துக்கு முன் qu’: "Il dit qu’il est fatigué". இதைச் "complétive" (நிரப்பும் உட்பிரிவு) என்கிறோம்.'
    },
    {
      title: 'indicatif: உண்மையாகக் கருதப்படுவது',
      ta: 'முதன்மை வினை ஒரு தகவலை, நம்பிக்கையை, அல்லது உறுதியைச் சொன்னால், உட்பிரிவு சாதாரண வடிவில் (indicatif) இருக்கிறது, எந்தக் காலத்திலும்: நினைத்தல், நம்புதல், சொல்லுதல், அறிதல், உறுதியாக இருத்தல், கவனித்தல் (பிரெஞ்சு வினைகள் விதிகள் பகுதியில்). "Je pense qu’il viendra" (அவன் வருவான் என்று நினைக்கிறேன்). பேசுபவர் உட்பிரிவில் உள்ளதை உண்மையாகவோ நடக்கக்கூடியதாகவோ முன்வைக்கிறார். இதுவே பெரும்பாலான அன்றாட வாக்கியங்கள்.'
    },
    {
      title: 'subjonctif: விருப்பம், கட்டாயம், உணர்வு, சந்தேகம்',
      ta: 'முதன்மை வினை ஒரு விருப்பத்தை, கட்டாயத்தை, உணர்வை, அல்லது சந்தேகத்தைச் சொன்னால், உட்பிரிவு subjonctif-இல் வருகிறது: "Je veux qu’il vienne", "Il faut que nous partions". நினைத்தல், நம்புதல் போன்ற வினைகள் எதிர்மறையிலோ (négation) கேள்வியிலோ வந்தால் சந்தேகம் உருவாகிறது, எனவே subjonctif: "Je ne pense pas qu’il soit là". subjonctif வடிவங்களை இந்த நிலையின் தனிப் பாடத்தில் விரிவாகக் கற்போம்; இங்கே அதை அடையாளம் காணக் கற்றுக்கொள்வதே நோக்கம்.'
    }
  ],
  rules: [
    { fr: 'verbe + que / qu’ + proposition complète (que obligatoire)', ta: 'அமைப்பு' },
    { fr: 'indicatif : penser, croire, dire, savoir, être sûr, espérer, trouver, remarquer que', ta: 'உண்மை, நம்பிக்கை' },
    { fr: 'subjonctif : vouloir, il faut, aimer, préférer, avoir peur, douter, être content que', ta: 'விருப்பம், கட்டாயம், உணர்வு, சந்தேகம்' },
    { fr: 'ne pas penser / ne pas croire que + subjonctif · même sujet → infinitif (Je veux partir)', ta: 'எதிர்மறை (négation), ஒரே எழுவாய் (sujet)' }
  ],
  formation: [
    { pattern: 'sujet + penser / dire / savoir + que + sujet + indicatif', ta: 'Elle dit qu’elle est fatiguée.' },
    { pattern: 'sujet + vouloir / il faut + que + sujet + subjonctif', ta: 'Il faut que tu sois à l’heure.' }
  ],
  examples: [
    { fr: 'Je crois qu’il a raison.', ta: 'அவன் சொல்வது சரி என்று நம்புகிறேன்.' },
    { fr: 'Elle dit qu’elle est fatiguée.', ta: 'தான் சோர்வாக இருப்பதாக அவள் சொல்கிறாள்.' },
    { fr: 'Je suis sûr que tu vas réussir.', ta: 'நீ வெற்றி பெறுவாய் என்று உறுதியாக நம்புகிறேன்.' },
    { fr: 'J’espère que vous allez bien.', ta: 'நீங்கள் நலமாக இருப்பீர்கள் என்று நம்புகிறேன்.' },
    { fr: 'Je veux que tu sois heureux.', ta: 'நீ மகிழ்ச்சியாக இருக்க வேண்டும் என்று விரும்புகிறேன்.' },
    { fr: 'Il faut que nous partions tôt.', ta: 'நாங்கள் சீக்கிரம் கிளம்ப வேண்டும்.' },
    { fr: 'Je ne pense pas qu’il soit là.', ta: 'அவன் இங்கே இருப்பான் என்று நான் நினைக்கவில்லை.' },
    { fr: 'Je suis content que tu viennes.', ta: 'நீ வருவதில் எனக்கு மகிழ்ச்சி.' }
  ],
  comparison: {
    ta: 'ஒரே உட்பிரிவு, இரண்டு வடிவங்கள்.',
    items: [
      { fr: 'Je pense qu’il vient.', ta: 'நம்பிக்கை → indicatif (vient)' },
      { fr: 'Je ne pense pas qu’il vienne.', ta: 'சந்தேகம் → subjonctif (vienne)' },
      { fr: 'Je veux qu’il vienne.', ta: 'விருப்பம் → subjonctif (vienne)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je sais ___ tu es fatigué.', options: ['que', 'qui', '—'], answer: 0, explanation: 'உட்பிரிவை இணைக்க que கட்டாயம்.' },
      { type: 'choice', prompt: 'Je pense qu’il ___ raison.', options: ['a', 'ait', 'avoir'], answer: 0, explanation: 'சரியான வடிவம்: penser que → indicatif.' },
      { type: 'choice', prompt: 'Je veux que tu ___ là.', options: ['es', 'sois', 'être'], answer: 1, explanation: 'சரியான வடிவம்: vouloir que → subjonctif.' },
      { type: 'choice', prompt: 'Il dit ___ il viendra.', options: ['que', 'qu’', 'qui'], answer: 1, explanation: 'உயிரெழுத்துக்கு முன் qu’.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Je suis sûr qu’elle ___ demain. (venir, futur)', answer: 'viendra', explanation: 'உறுதி → indicatif, எதிர்காலம்.' },
      { type: 'fill', prompt: 'Il faut que nous ___ . (partir, subjonctif)', answer: 'partions', explanation: 'சரியான வடிவம்: il faut que → subjonctif.' },
      { type: 'fill', prompt: 'Je ne crois pas qu’il ___ malade. (être)', answer: 'soit', explanation: 'எதிர்மறை (négation) நம்பிக்கை → subjonctif.' },
      { type: 'fill', prompt: 'J’espère que vous ___ bien. (aller)', answer: 'allez', explanation: 'சரியான வடிவம்: espérer que → indicatif.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je pense il est malade.', answer: 'Je pense qu’il est malade.', accept: ["Je pense qu'il est malade."], explanation: 'que கட்டாயம்.' },
      { type: 'fix', prompt: 'Je veux que tu viens.', answer: 'Je veux que tu viennes.', explanation: 'சரியான வடிவம்: vouloir que → subjonctif.' },
      { type: 'translate', prompt: 'நீங்கள் நலமாக இருப்பீர்கள் என்று நம்புகிறேன்.', answer: 'J’espère que vous allez bien.', accept: ["J'espère que vous allez bien.", 'J’espère que tu vas bien.', "J'espère que tu vas bien."], explanation: 'சரியான வடிவம்: espérer que + indicatif.' },
      { type: 'translate', prompt: 'நாங்கள் சீக்கிரம் கிளம்ப வேண்டும்.', answer: 'Il faut que nous partions tôt.', accept: ['Nous devons partir tôt.'], explanation: 'சரியான வடிவம்: il faut que + subjonctif.' }
    ]
  },
  summary: [
    'que (qu’) கட்டாயம்: Je sais que…, Il dit qu’….',
    'நம்பிக்கை, கூற்று, உறுதி → indicatif (penser, dire, savoir, espérer que).',
    'விருப்பம், கட்டாயம், உணர்வு, சந்தேகம் → subjonctif; ஒரே எழுவாய் (sujet) → அடிப்படை வினை.'
  ],
  conversationTips: [
    { fr: 'J’espère que tout va bien.', ta: 'எல்லாம் நலமாக இருக்கும் என்று நம்புகிறேன்.' },
    { fr: 'Je trouve que c’est une bonne idée.', ta: 'இது நல்ல யோசனை என்று எனக்குத் தோன்றுகிறது.' },
    { fr: 'Je ne suis pas sûr que ce soit possible.', ta: 'இது சாத்தியமா என்று எனக்கு உறுதியில்லை.' }
  ]
};

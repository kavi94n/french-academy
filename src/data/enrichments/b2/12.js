// Leçon B2-12 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "அவன் வருவான் என்று நம்புகிறேன்", "அவன் வரலாம்" என்று உறுதி, சாத்தியம் இரண்டும் "என்று" கொண்டு அமைகின்றன; வினை வடிவம் மட்டும் சற்று மாறுகிறது. பிரெஞ்சில் que-க்குப் பின் indicatif அல்லது subjonctif என்ற தேர்வு பேசுபவர் உட்பிரிவை உண்மையாகப் பார்க்கிறாரா, சாத்தியமாக மட்டும் பார்க்கிறாரா என்பதைக் காட்டுகிறது. சில இணைகள் மிக நுணுக்கமானவை: il semble que (subj.) ↔ il me semble que (ind.).',
    mistakes: [
      { wrong: 'J’espère qu’il vienne.', right: 'J’espère qu’il viendra.', why: 'espérer → indicatif.' },
      { wrong: 'Il est possible qu’il viendra.', right: 'Il est possible qu’il vienne.', why: 'சாத்தியம் → subjonctif.' },
      { wrong: 'Il est probable qu’il soit en retard.', right: 'Il est probable qu’il sera en retard.', why: 'probable (அதிக வாய்ப்பு) → indicatif.' }
    ],
    tip: 'probable → indicatif ; possible → subjonctif. "Il me semble que" → indicatif ; "Il semble que" → பெரும்பாலும் subjonctif.'
  },
  objectives: [
    'உண்மை, உறுதி, நம்பிக்கை (penser, croire, espérer, il est certain / probable que) → indicatif.',
    'விருப்பம், உணர்வு, சந்தேகம், சாத்தியம் (il est possible que, douter que, il semble que) → subjonctif.',
    'எதிர்மறை (négation), கேள்வி வடிவங்களிலும் நுணுக்கமான இணைகளிலும் (il semble / il me semble) சரியான வடிவத்தைத் தேர்ந்தெடுத்தல்.'
  ],
  details: [
    {
      title: 'உண்மையாகக் கருதப்படுவது: indicatif',
      ta: 'பேசுபவர் உட்பிரிவில் உள்ளதை உண்மையாகவோ, மிக அதிக வாய்ப்புள்ளதாகவோ, நம்பிக்கையாகவோ முன்வைக்கும்போது சாதாரண வடிவம் (indicatif): நினைத்தல், நம்புதல், அறிதல், நம்பிக்கை வைத்தல் (espérer), உறுதி, வெளிப்படை, அதிக வாய்ப்பு (பிரெஞ்சு அமைப்புகள் விதிகள் பகுதியில்). "espérer" பற்றிய விதி முக்கியமானது: தமிழில் "நம்பிக்கை" ஒரு விருப்பம் போல் தோன்றினாலும், பிரெஞ்சில் அது எப்போதும் indicatif: "J’espère qu’il viendra". இது B2 தேர்வுகளில் அடிக்கடி சோதிக்கப்படுகிறது.'
    },
    {
      title: 'உண்மையாகக் கருதப்படாதது: subjonctif',
      ta: 'பேசுபவர் உட்பிரிவை விருப்பமாக, உணர்வாக, சந்தேகமாக, அல்லது வெறும் சாத்தியமாக மட்டும் பார்க்கும்போது subjonctif. வாய்ப்பின் அளவு முக்கியம்: அதிக வாய்ப்பு (probable) → indicatif; வெறும் சாத்தியம் (possible) அல்லது குறைந்த வாய்ப்பு (peu probable) → subjonctif. "il est rare que", "il arrive que" (சில நேரம் நடக்கிறது) ஆகியவையும் subjonctif எடுக்கின்றன. இந்த அளவுகோலைப் புரிந்துகொண்டால், புதிய அமைப்புகளையும் சரியாக ஊகிக்க முடியும்.'
    },
    {
      title: 'எதிர்மறை (négation), கேள்வி, நுணுக்கமான இணைகள்',
      ta: 'நம்பிக்கை வினைகள் எதிர்மறையிலோ (négation) தலைகீழ்க் கேள்வியிலோ வந்தால் சந்தேகம் உருவாகிறது, எனவே subjonctif: "Je ne pense pas qu’il ait raison", "Penses-tu qu’il ait raison ?". சில இணைகள் மிக நுணுக்கமானவை: "Il semble que" (தோன்றுகிறது, உறுதியில்லை) → subjonctif; "Il me semble que" (எனக்குத் தோன்றுகிறது, தனிப்பட்ட நம்பிக்கை) → indicatif. "Je souhaite que" (விருப்பம்) → subjonctif, ஆனால் "J’espère que" → indicatif. இவற்றைத் தனிப் பட்டியலாக மனப்பாடம் செய்யுங்கள்.'
    }
  ],
  rules: [
    { fr: 'indicatif : penser, croire, savoir, espérer, il est certain / évident / sûr / probable que, il me semble que', ta: 'உண்மை, நம்பிக்கை' },
    { fr: 'subjonctif : vouloir, souhaiter, douter, avoir peur, il est possible / peu probable / rare que, il semble que, il arrive que', ta: 'விருப்பம், சந்தேகம், சாத்தியம்' },
    { fr: 'Je ne pense pas que + subj. · Penses-tu que + subj. ?', ta: 'எதிர்மறை (négation), தலைகீழ்க் கேள்வி' },
    { fr: 'espérer (ind.) ≠ souhaiter (subj.) · il me semble (ind.) ≠ il semble (subj.) · probable (ind.) ≠ possible (subj.)', ta: 'நுணுக்கமான இணைகள்' }
  ],
  formation: [
    { pattern: 'Il est probable que + indicatif ↔ Il est possible que + subjonctif', ta: 'Il est probable qu’il pleuvra. / Il est possible qu’il pleuve.' },
    { pattern: 'Je pense que + indicatif ↔ Je ne pense pas que + subjonctif', ta: 'Je pense qu’il a raison. / Je ne pense pas qu’il ait raison.' }
  ],
  examples: [
    { fr: 'J’espère que tu vas bien.', ta: 'நீ நலமாக இருப்பாய் என்று நம்புகிறேன் (indicatif).' },
    { fr: 'Je souhaite que tu ailles bien.', ta: 'நீ நலமாக இருக்க வேண்டும் என்று விரும்புகிறேன் (subjonctif).' },
    { fr: 'Il est certain qu’il viendra.', ta: 'அவன் வருவான் என்பது உறுதி.' },
    { fr: 'Il est possible qu’il vienne.', ta: 'அவன் வரக்கூடும்.' },
    { fr: 'Il me semble que tu as maigri.', ta: 'நீ மெலிந்திருக்கிறாய் போல எனக்குத் தோன்றுகிறது.' },
    { fr: 'Il semble que le projet soit abandonné.', ta: 'திட்டம் கைவிடப்பட்டதாகத் தோன்றுகிறது.' },
    { fr: 'Je ne pense pas qu’il ait raison.', ta: 'அவன் சொல்வது சரி என்று நான் நினைக்கவில்லை.' },
    { fr: 'Il arrive que le train soit en retard.', ta: 'சில நேரம் ரயில் தாமதமாக வருகிறது.' }
  ],
  comparison: {
    ta: 'நுணுக்கமான இணைகள்.',
    items: [
      { fr: 'J’espère qu’il vient. / Je souhaite qu’il vienne.', ta: 'நம்பிக்கை (ind.) / விருப்பம் (subj.)' },
      { fr: 'Il est probable qu’il pleuvra. / Il est possible qu’il pleuve.', ta: 'அதிக வாய்ப்பு / சாத்தியம்' },
      { fr: 'Il me semble qu’il a tort. / Il semble qu’il ait tort.', ta: 'எனக்குத் தோன்றுகிறது / தோன்றுகிறது (பொது)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'J’espère qu’il ___ .', options: ['viendra', 'vienne', 'venait'], answer: 0, explanation: 'சரியான வடிவம்: espérer → indicatif.' },
      { type: 'choice', prompt: 'Il est possible qu’il ___ .', options: ['pleuve', 'pleut', 'pleuvra'], answer: 0, explanation: 'சாத்தியம் → subjonctif.' },
      { type: 'choice', prompt: 'Je ne pense pas qu’il ___ raison.', options: ['ait', 'a', 'aura'], answer: 0, explanation: 'எதிர்மறை (négation) → subjonctif.' },
      { type: 'choice', prompt: 'Il est certain qu’elle ___ .', options: ['réussira', 'réussisse', 'réussirait'], answer: 0, explanation: 'உறுதி → indicatif.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Il me semble que tu ___ fatigué. (être)', answer: 'es', explanation: 'சரியான வடிவம்: il me semble que → indicatif.' },
      { type: 'fill', prompt: 'Il semble que le magasin ___ fermé. (être)', answer: 'soit', explanation: 'சரியான வடிவம்: il semble que → subjonctif.' },
      { type: 'fill', prompt: 'Je souhaite que vous ___ un bon voyage. (faire)', answer: 'fassiez', explanation: 'சரியான வடிவம்: souhaiter → subjonctif.' },
      { type: 'fill', prompt: 'Il est probable qu’il ___ en retard. (être, futur)', answer: 'sera', explanation: 'சரியான வடிவம்: probable → indicatif.' }
    ],
    hard: [
      { type: 'fix', prompt: 'J’espère que tu sois en bonne santé.', answer: 'J’espère que tu es en bonne santé.', accept: ["J'espère que tu es en bonne santé."], explanation: 'சரியான வடிவம்: espérer → indicatif.' },
      { type: 'fix', prompt: 'Il est peu probable qu’il viendra.', answer: 'Il est peu probable qu’il vienne.', accept: ["Il est peu probable qu'il vienne."], explanation: 'சரியான வடிவம்: peu probable → subjonctif.' },
      { type: 'translate', prompt: 'அவன் வரக்கூடும்.', answer: 'Il est possible qu’il vienne.', accept: ["Il est possible qu'il vienne.", 'Il se peut qu’il vienne.', "Il se peut qu'il vienne."], explanation: 'சாத்தியம் → subjonctif.' },
      { type: 'translate', prompt: 'நீ நலமாக இருப்பாய் என்று நம்புகிறேன்.', answer: 'J’espère que tu vas bien.', accept: ["J'espère que tu vas bien.", 'J’espère que vous allez bien.', "J'espère que vous allez bien."], explanation: 'சரியான வடிவம்: espérer → indicatif.' }
    ]
  },
  summary: [
    'உண்மை, நம்பிக்கை, உறுதி, அதிக வாய்ப்பு → indicatif (espérer, probable, il me semble).',
    'விருப்பம், சந்தேகம், சாத்தியம் → subjonctif (souhaiter, possible, il semble).',
    'எதிர்மறை (négation) / தலைகீழ்க் கேள்வி → subjonctif.'
  ],
  conversationTips: [
    { fr: 'J’espère que tout ira bien.', ta: 'எல்லாம் நன்றாக நடக்கும் என்று நம்புகிறேன்.' },
    { fr: 'Il se peut que je sois en retard.', ta: 'நான் தாமதமாக வரக்கூடும்.' },
    { fr: 'Il me semble que oui.', ta: 'ஆம் என்று எனக்குத் தோன்றுகிறது.' }
  ]
};

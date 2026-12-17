// Leçon B2-1 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  objectives: [
    'subjonctif présent-இன் எல்லா வடிவங்களையும் (ஒழுங்கானவை, இரண்டு அடிப்பகுதி, ஒழுங்கற்றவை) உறுதியாகப் பயன்படுத்துதல்.',
    'உணர்வு, தீர்ப்பு, வாய்ப்பு, அவசியம் கொண்ட ஆள்சாரா அமைப்புகளுக்குப் பின் subjonctif பயன்படுத்துதல் (il est dommage que, il est essentiel que).',
    'subjonctif-ஐ அடிப்படை வினையால் மாற்ற வேண்டிய சூழல்களை (ஒரே எழுவாய் (sujet)) அடையாளம் காணுதல்.'
  ],
  details: [
    {
      title: 'B2 நிலையில் subjonctif',
      ta: 'B1 நிலையில் subjonctif-இன் அமைப்பையும் அடிப்படைப் பயன்களையும் கற்றோம் (பாடம் B1-36). B2 நிலையில் அதை எல்லாச் சூழல்களிலும் தயக்கமின்றிப் பயன்படுத்த வேண்டும்: கட்டுரைகள், முறைசார் கடிதங்கள், விவாதங்கள். ஒழுங்கற்ற வடிவங்கள் தானாக வர வேண்டும்: இருத்தல், வைத்திருத்தல், போதல், செய்தல், முடிதல், அறிதல், விரும்புதல், மதிப்பாக இருத்தல் (valoir → que cela vaille). இவற்றை எழுத்திலும் பேச்சிலும் பிழையின்றிப் பயன்படுத்துவது B2 தேர்வின் அளவுகோல்களில் ஒன்று.'
    },
    {
      title: 'ஆள்சாரா அமைப்புகள்',
      ta: 'கட்டுரைகளில் மிகவும் பயனுள்ளவை ஆள்சாரா அமைப்புகள்: "il est", ஒரு பெயரடை (adjectif), பிறகு "que". அவை மூன்று குழுக்களாகப் பிரிகின்றன: அவசியத்தைக் காட்டுபவை, உணர்வையோ தீர்ப்பையோ காட்டுபவை, சாத்தியத்தைக் காட்டுபவை (முழுப் பட்டியல் விதிகள் பகுதியில்). இந்த மூன்று குழுக்களும் subjonctif எடுக்கின்றன: "Il est essentiel que chacun puisse s’exprimer". ஆனால் உறுதியையோ வெளிப்படையான உண்மையையோ காட்டும் அமைப்புகள் சாதாரண வடிவம் எடுக்கின்றன (பாடம் B2-12). இந்த வேறுபாட்டைக் கவனமாகப் பயிற்சி செய்யுங்கள்.'
    },
    {
      title: 'subjonctif அல்லது அடிப்படை வினை?',
      ta: 'முதன்மை வினையின் எழுவாயும் (sujet) உட்பிரிவின் எழுவாயும் ஒன்றாக இருந்தால், subjonctif-க்குப் பதில் அடிப்படை வினை வருகிறது: "Je veux partir" என்று சொல்கிறோம்; "Je veux que je parte" தவறு. இணைப்புச் சொற்களிலும் இதே விதி பொருந்துகிறது; ஒவ்வொரு "que" இணைப்புக்கும் ஓர் அடிப்படை வினை இணை உண்டு (இணைகள் விதிகள் பகுதியில்). ஆள்சாரா அமைப்புகளில், குறிப்பிட்ட நபர் இல்லாத பொதுவான பொருளுக்கு "de" + அடிப்படை வினை: "Il est important de dormir". இந்தத் தேர்வைச் சரியாகச் செய்வது B2 நடையின் நுணுக்கம்.'
    }
  ],
  rules: [
    { fr: 'radical de « ils » − ent + -e, -es, -e, -ions, -iez, -ent', ta: 'அமைப்பு' },
    { fr: 'sois · aie · aille · fasse · puisse · sache · veuille · vaille · faille', ta: 'ஒழுங்கற்றவை' },
    { fr: 'il est essentiel / nécessaire / dommage / normal / possible que + subjonctif', ta: 'ஆள்சாரா அமைப்புகள்' },
    { fr: 'même sujet : vouloir + infinitif · pour / avant de / sans / à condition de + infinitif · il est important de + infinitif', ta: 'அடிப்படை வினை' }
  ],
  formation: [
    { pattern: 'Il est + adjectif + que + sujet + subjonctif', ta: 'Il est dommage que tu ne puisses pas venir.' },
    { pattern: 'sujet + verbe + avant que + sujet 2 + subjonctif ↔ avant de + infinitif', ta: 'Pars avant qu’il fasse nuit. / Mange avant de partir.' }
  ],
  examples: [
    { fr: 'Il faut que je parte avant midi.', ta: 'நான் மதியத்துக்கு முன் கிளம்ப வேண்டும்.' },
    { fr: 'Je veux que tu sois heureux.', ta: 'நீ மகிழ்ச்சியாக இருக்க வேண்டும் என்று விரும்புகிறேன்.' },
    { fr: 'Il est essentiel que chacun puisse s’exprimer.', ta: 'ஒவ்வொருவரும் தன் கருத்தைச் சொல்ல முடிவது அவசியம்.' },
    { fr: 'Il est dommage que vous ne sachiez pas nager.', ta: 'உங்களுக்கு நீந்தத் தெரியாதது வருத்தம்.' },
    { fr: 'Il est peu probable qu’il fasse beau demain.', ta: 'நாளை வானிலை நன்றாக இருக்கும் வாய்ப்பு குறைவு.' },
    { fr: 'Bien que ce soit difficile, je ne renonce pas.', ta: 'கடினமாக இருந்தாலும் நான் கைவிடவில்லை.' },
    { fr: 'Je ne crois pas que cela en vaille la peine.', ta: 'அது முயற்சிக்கு மதிப்புள்ளது என்று நான் நினைக்கவில்லை.' },
    { fr: 'Il est important de dormir suffisamment.', ta: 'போதுமான அளவு தூங்குவது முக்கியம் (பொதுவான பொருள்).' }
  ],
  comparison: {
    ta: 'subjonctif ↔ அடிப்படை வினை.',
    items: [
      { fr: 'Je veux que tu partes. / Je veux partir.', ta: 'வேறு எழுவாய் (sujet) / ஒரே எழுவாய்' },
      { fr: 'avant qu’il parte / avant de partir', ta: 'அவன் கிளம்பும் முன் / (நான்) கிளம்பும் முன்' },
      { fr: 'Il est important que tu dormes. / Il est important de dormir.', ta: 'குறிப்பிட்ட நபர் / பொதுவாக' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Il est essentiel que tu ___ là.', options: ['sois', 'es', 'seras'], answer: 0, explanation: 'சரியான வடிவம்: il est essentiel que → subjonctif.' },
      { type: 'choice', prompt: 'Je veux ___ . (moi, partir)', options: ['partir', 'que je parte', 'que je pars'], answer: 0, explanation: 'ஒரே எழுவாய் (sujet) → அடிப்படை வினை.' },
      { type: 'choice', prompt: 'Il est dommage qu’il ne ___ pas venir. (pouvoir)', options: ['puisse', 'peut', 'pourra'], answer: 0, explanation: 'உணர்வு → subjonctif.' },
      { type: 'choice', prompt: 'Mange ___ partir.', options: ['avant de', 'avant que', 'avant'], answer: 0, explanation: 'ஒரே எழுவாய் (sujet) → avant de + அடிப்படை வினை.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Il est nécessaire que vous ___ ce formulaire. (remplir)', answer: 'remplissiez', explanation: 'சரியான வடிவம்: vous → remplissiez.' },
      { type: 'fill', prompt: 'Je doute qu’il ___ la vérité. (savoir)', answer: 'sache', explanation: 'சரியான வடிவம்: savoir → sache.' },
      { type: 'fill', prompt: 'Il faut que nous ___ attention. (faire)', answer: 'fassions', explanation: 'சரியான வடிவம்: faire, nous → fassions.' },
      { type: 'fill', prompt: 'Je ne crois pas que cela en ___ la peine. (valoir)', answer: 'vaille', explanation: 'சரியான வடிவம்: valoir → vaille.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Il est important que tu viens à l’heure.', answer: 'Il est important que tu viennes à l’heure.', accept: ["Il est important que tu viennes à l'heure."], explanation: 'சரியான வடிவம்: il est important que → subjonctif.' },
      { type: 'fix', prompt: 'Je téléphone avant que je parte.', answer: 'Je téléphone avant de partir.', explanation: 'ஒரே எழுவாய் (sujet) → avant de + அடிப்படை வினை.' },
      { type: 'translate', prompt: 'ஒவ்வொருவரும் தன் கருத்தைச் சொல்ல முடிவது அவசியம்.', answer: 'Il est essentiel que chacun puisse s’exprimer.', accept: ["Il est essentiel que chacun puisse s'exprimer.", 'Il est essentiel que chacun puisse donner son avis.'], explanation: 'சரியான வடிவம்: il est essentiel que + subjonctif.' },
      { type: 'translate', prompt: 'உங்களுக்கு நீந்தத் தெரியாதது வருத்தம்.', answer: 'Il est dommage que vous ne sachiez pas nager.', accept: ['C’est dommage que vous ne sachiez pas nager.', "C'est dommage que vous ne sachiez pas nager."], explanation: 'சரியான வடிவம்: il est dommage que + subjonctif.' }
    ]
  },
  summary: [
    'ஒழுங்கற்றவை: sois, aie, aille, fasse, puisse, sache, veuille, vaille.',
    'il est essentiel / dommage / possible que + subjonctif (உறுதி → indicatif).',
    'ஒரே எழுவாய் (sujet) → அடிப்படை வினை: vouloir partir, avant de, pour, sans, il est important de.'
  ],
  conversationTips: [
    { fr: 'Il faut que j’y aille.', ta: 'நான் கிளம்ப வேண்டும்.' },
    { fr: 'C’est dommage que tu ne sois pas venu.', ta: 'நீ வராதது வருத்தம்.' },
    { fr: 'Pourvu que ça dure !', ta: 'இது நீடிக்கட்டும்!' }
  ]
};

// Leçon B1-7 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "நான் வந்தபோது படம் ஏற்கெனவே தொடங்கியிருந்தது" என்று "-இருந்தது" சேர்த்து முந்தைய செயல் காட்டப்படுகிறது. பிரெஞ்சில் இதற்குத் தனிக் காலம்: plus-que-parfait = avoir / être-இன் imparfait + participe passé. இது ஒரு கடந்த காலக் குறிப்பு நேரத்துக்கு முன் நடந்ததைச் சொல்கிறது.',
    mistakes: [
      { wrong: 'Quand je suis arrivé, le film a déjà commencé.', right: 'Quand je suis arrivé, le film avait déjà commencé.', why: 'முந்தைய செயல் → plus-que-parfait.' },
      { wrong: 'Elle avait parti.', right: 'Elle était partie.', why: 'partir → être, இணக்கம் (accord).' },
      { wrong: 'Il m’a dit qu’il a fini.', right: 'Il m’a dit qu’il avait fini.', why: 'கடந்த காலக் கூற்று → plus-que-parfait.' }
    ],
    tip: 'déjà (ஏற்கெனவே), jamais … avant (அதுவரை ஒருபோதும்), parce que (ஏனென்றால் முன்பு…) — இந்தச் சொற்கள் பெரும்பாலும் இந்தக் காலத்துடன் வருகின்றன.'
  },
  objectives: [
    'plus-que-parfait வடிவத்தை avoir / être-இன் imparfait கொண்டு அமைத்தல்.',
    'இரண்டு கடந்த காலச் செயல்களில் முதலில் நடந்ததை அதனால் குறித்தல்.',
    'ஒருவர் கடந்த காலத்தில் சொன்னதைத் தெரிவிக்கவும் (il m’a dit qu’il avait…), வருத்தம் சொல்லவும் (si j’avais su) பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'அமைப்பு',
      ta: 'இந்தக் காலம் இரண்டு பகுதிகளால் ஆனது: துணை வினையின் (auxiliaire) கடந்தகாலத் தொடர் வடிவம் (பாடம் A2-20), அதன் பின் participe passé. எந்தத் துணை வினை என்பதை passé composé-இல் உள்ளது போலவே தீர்மானிக்கிறோம் (பாடம் A2-26). இயக்க வினைகளும் தற்சுட்டு வினைகளும் être எடுக்கின்றன; அப்போது participe எழுவாயின் (sujet) பாலுடனும் எண்ணுடனும் இணக்கம் (accord) பெறுகிறது: "Elle était partie". மற்ற வினைகள் avoir எடுக்கின்றன: "J’avais oublié". எனவே புதிதாக மனப்பாடம் செய்ய எதுவும் இல்லை; ஏற்கெனவே கற்ற இரண்டு வடிவங்களை இணைத்தால் போதும்.'
    },
    {
      title: 'கடந்த காலத்துக்கு முந்தைய கடந்த காலம்',
      ta: 'ஒரு கடந்த காலக் கதையில் ஒரு குறிப்பு நேரம் இருக்கிறது. அந்த நேரத்துக்கு முன்பே நடந்து முடிந்த செயலை இந்தக் காலம் சொல்கிறது: "Le film avait déjà commencé" (படம் ஏற்கெனவே தொடங்கியிருந்தது), நான் வந்த நேரத்துடன் ஒப்பிடும்போது. ஒரு கடந்த கால நிலைக்கான காரணத்தை விளக்கவும் இது உதவுகிறது: அவன் சோர்வாக இருந்தான், ஏனென்றால் முந்தைய இரவு சரியாகத் தூங்கவில்லை. "jamais" உடன் முதல் அனுபவத்தைச் சொல்லலாம்: அதுவரை ஒருபோதும் பார்த்ததில்லை. தமிழின் "-இருந்தது" வடிவம் இதற்கு நெருக்கமானது.'
    },
    {
      title: 'பிறர் கூற்றும் வருத்தமும்',
      ta: 'ஒருவர் கடந்த காலத்தில் சொன்னதைத் தெரிவிக்கும்போது, அவர் தனக்கு முன் நடந்ததாகச் சொன்னது plus-que-parfait ஆகிறது: "Il m’a dit qu’il avait fini" (தான் முடித்துவிட்டதாக அவன் சொன்னான்). இது இந்த நிலையில் பின்னர் வரும் பிறர் கூற்று (discours indirect) பாடத்துக்கு அடிப்படை. "si" உடன் நடக்காத கடந்த காலத்தைப் பற்றிய வருத்தம்: "Si j’avais su !" (தெரிந்திருந்தால்!). இந்தத் தொடரை அப்படியே நினைவில் வையுங்கள்.'
    }
  ],
  rules: [
    { fr: 'avoir à l’imparfait + participe : j’avais mangé, tu avais fini, nous avions vu', ta: 'avoir உடன்' },
    { fr: 'être à l’imparfait + participe accordé : j’étais parti(e), elles étaient arrivées', ta: 'être உடன்' },
    { fr: 'action antérieure à un moment passé : Quand je suis arrivé, il était déjà parti.', ta: 'முந்தைய செயல்' },
    { fr: 'Il m’a dit qu’il avait … · Si j’avais su !', ta: 'கூற்று, வருத்தம்' }
  ],
  formation: [
    { pattern: 'Quand + sujet + passé composé, sujet + plus-que-parfait (+ déjà)', ta: 'Quand nous sommes arrivés, le train était déjà parti.' },
    { pattern: 'sujet + a dit que + sujet + plus-que-parfait', ta: 'Elle m’a dit qu’elle avait réussi son examen.' }
  ],
  examples: [
    { fr: 'J’avais oublié mes clés, alors j’ai attendu dehors.', ta: 'சாவிகளை மறந்திருந்தேன், அதனால் வெளியே காத்திருந்தேன்.' },
    { fr: 'Quand je suis arrivé, le film avait déjà commencé.', ta: 'நான் வந்தபோது படம் ஏற்கெனவே தொடங்கியிருந்தது.' },
    { fr: 'Elle était déjà partie quand j’ai appelé.', ta: 'நான் அழைத்தபோது அவள் ஏற்கெனவே கிளம்பியிருந்தாள்.' },
    { fr: 'Nous n’avions jamais vu la neige avant.', ta: 'அதுவரை நாங்கள் பனியைப் பார்த்ததே இல்லை.' },
    { fr: 'Il était fatigué parce qu’il avait mal dormi.', ta: 'சரியாகத் தூங்காததால் அவன் சோர்வாக இருந்தான்.' },
    { fr: 'Il m’a dit qu’il avait fini le rapport.', ta: 'அறிக்கையை முடித்துவிட்டதாக அவன் என்னிடம் சொன்னான்.' },
    { fr: 'Les invités étaient arrivés avant nous.', ta: 'விருந்தினர்கள் எங்களுக்கு முன்பே வந்திருந்தார்கள்.' },
    { fr: 'Si j’avais su, je serais venu plus tôt.', ta: 'தெரிந்திருந்தால் சீக்கிரம் வந்திருப்பேன்.' }
  ],
  comparison: {
    ta: 'மூன்று கடந்த காலங்கள், ஒரு கதை.',
    items: [
      { fr: 'Le film avait commencé.', ta: 'plus-que-parfait — முதலில் நடந்தது' },
      { fr: 'Je suis arrivé.', ta: 'passé composé — குறிப்பு நிகழ்வு' },
      { fr: 'Il pleuvait.', ta: 'imparfait — பின்னணி' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Quand je suis arrivé, il ___ déjà parti.', options: ['était', 'avait', 'est'], answer: 0, explanation: 'சரியான வடிவம்: partir → être, imparfait → était.' },
      { type: 'choice', prompt: 'J’ ___ oublié mon sac.', options: ['avais', 'étais', 'ai eu'], answer: 0, explanation: 'சரியான வடிவம்: oublier → avoir → avais.' },
      { type: 'choice', prompt: 'Nous n’avions jamais ___ la mer.', options: ['vu', 'vue', 'voir'], answer: 0, explanation: 'avoir, பொருள் பின்னால் → vu.' },
      { type: 'choice', prompt: 'Il m’a dit qu’il ___ fini.', options: ['a', 'avait', 'aura'], answer: 1, explanation: 'கடந்த காலக் கூற்று → plus-que-parfait.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Elles ___ arrivées avant nous. (être)', answer: 'étaient', explanation: 'சரியான வடிவம்: elles + être imparfait → étaient.' },
      { type: 'fill', prompt: 'Elle était déjà ___ . (partir)', answer: 'partie', explanation: 'être → இணக்கம் (accord) → partie.' },
      { type: 'fill', prompt: 'Il était fatigué parce qu’il ___ mal dormi.', answer: 'avait', explanation: 'முந்தைய காரணம் → avait.' },
      { type: 'fill', prompt: 'Si j’ ___ su !', answer: 'avais', explanation: 'நிலையான தொடர் → Si j’avais su.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Quand je suis arrivé, le cours a déjà commencé.', answer: 'Quand je suis arrivé, le cours avait déjà commencé.', explanation: 'முந்தைய செயல் → plus-que-parfait.' },
      { type: 'fix', prompt: 'Elle avait parti.', answer: 'Elle était partie.', explanation: 'partir → être, இணக்கம் (accord).' },
      { type: 'translate', prompt: 'நான் வந்தபோது படம் ஏற்கெனவே தொடங்கியிருந்தது.', answer: 'Quand je suis arrivé, le film avait déjà commencé.', accept: ['Quand je suis arrivée, le film avait déjà commencé.'], explanation: 'சரியான வடிவம்: passé composé + plus-que-parfait.' },
      { type: 'translate', prompt: 'அதுவரை நாங்கள் பனியைப் பார்த்ததே இல்லை.', answer: 'Nous n’avions jamais vu la neige.', accept: ["Nous n'avions jamais vu la neige.", 'Nous n’avions jamais vu la neige avant.', "Nous n'avions jamais vu la neige avant."], explanation: 'சரியான வடிவம்: n’avions jamais + vu.' }
    ]
  },
  summary: [
    'plus-que-parfait = avoir / être (imparfait) + participe passé.',
    'கடந்த காலக் குறிப்பு நேரத்துக்கு முன் நடந்தது: avait déjà commencé.',
    'கூற்று: il m’a dit qu’il avait… ; வருத்தம்: Si j’avais su !'
  ],
  conversationTips: [
    { fr: 'Si j’avais su !', ta: 'தெரிந்திருந்தால்!' },
    { fr: 'Je n’avais jamais vu ça.', ta: 'இப்படி ஒன்றை இதுவரை பார்த்ததே இல்லை.' },
    { fr: 'Tu m’avais promis !', ta: 'நீ எனக்கு உறுதியளித்திருந்தாய்!' }
  ]
};

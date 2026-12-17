// Leçon B1-19 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "-ஆல்", "-ஆனதால்", "ஏனென்றால்" என்று காரணம் சொல்லப்படுகிறது; கேட்பவருக்கு ஏற்கெனவே தெரிந்ததா இல்லையா என்ற வேறுபாடு இல்லை. பிரெஞ்சில் புதிய காரணத்துக்கு parce que, இருவருக்கும் தெரிந்த காரணத்துக்கு puisque, வாக்கியத் தொடக்கத்தில் comme, முறைசார் உண்மைச் சூழலுக்கு étant donné que. A2-இல் கற்ற அடிப்படைகளை (பாடம் A2-30) இங்கே நுணுக்கமாக்குகிறோம்.',
    mistakes: [
      { wrong: 'Pourquoi tu pars ? — Puisque je suis fatigué.', right: '— Parce que je suis fatigué.', why: 'Pourquoi-க்குப் பதில் → parce que.' },
      { wrong: 'Je reste, comme il pleut.', right: 'Comme il pleut, je reste.', why: 'comme தொடக்கத்தில் மட்டும்.' },
      { wrong: 'en raison du les travaux', right: 'en raison des travaux', why: 'de + les → des.' }
    ],
    tip: 'அறிவிப்புகளில் அடிக்கடி: "Fermé en raison des travaux" (பணிகள் காரணமாக மூடப்பட்டுள்ளது).'
  },
  objectives: [
    'parce que (புதிய காரணம்), puisque (தெரிந்த காரணம்), comme (தொடக்கத்தில்) ஆகியவற்றை வேறுபடுத்துதல்.',
    'étant donné que, vu que ஆகிய முறைசார் இணைப்புகளைப் பயன்படுத்துதல்.',
    'பெயர்ச்சொல்லுடன் à cause de, grâce à, en raison de ஆகியவற்றைப் பொருத்தமாகத் தேர்ந்தெடுத்தல்.'
  ],
  details: [
    {
      title: 'parce que அல்லது puisque?',
      ta: 'இரண்டும் "ஏனென்றால்" என்று மொழிபெயர்க்கப்பட்டாலும், பிரெஞ்சுக்காரர்களுக்கு அவை வேறுபட்டவை. "parce que" கேட்பவருக்குத் தெரியாத புதிய காரணத்தைத் தருகிறது; "Pourquoi ?" என்ற கேள்விக்கு இதுவே பதில். "puisque" இருவருக்கும் ஏற்கெனவே தெரிந்த, மறுக்க முடியாத காரணத்தைக் குறிக்கிறது: "Puisque tu es là, aide-moi !" (நீ இங்கேதான் இருக்கிறாயே, உதவு!). puisque சில நேரம் சற்று எரிச்சலையோ வலியுறுத்தலையோ காட்டுகிறது.'
    },
    {
      title: 'comme, étant donné que, vu que',
      ta: '"comme" எப்போதும் வாக்கியத்தின் தொடக்கத்தில் வருகிறது; முதலில் காரணம், பிறகு விளைவு: "Comme il pleuvait, nous sommes restés". இது கதை சொல்லலில் இயல்பாகப் பொருந்துகிறது. "étant donné que" மற்றும் "vu que" ஒரு உண்மையான, சரிபார்க்கக்கூடிய சூழலைக் காரணமாகச் சொல்கின்றன; முதலாவது முறைசார், இரண்டாவது பேச்சில் அதிகம். அலுவலக மின்னஞ்சல்களிலும் அறிக்கைகளிலும் "étant donné que" நல்ல தேர்வு.'
    },
    {
      title: 'பெயர்ச்சொல்லுடன் காரணம்',
      ta: 'காரணம் ஒரு பெயர்ச்சொல்லாக இருந்தால் மூன்று தேர்வுகள். விளைவு கெட்டதாக இருந்தால் "à cause de"; நல்லதாக இருந்தால் "grâce à" (பாடம் A2-30). நடுநிலையான, முறைசார் அறிவிப்புகளுக்கு "en raison de": ரயில் நிலையம், அரசு அலுவலகம், கடைகளின் அறிவிப்புகளில் இது அடிக்கடி காணப்படுகிறது. மூன்றிலும் சுட்டிடைச்சொல்லுடன் சுருக்கம் நடக்கிறது: du, des, au, aux. சரியான தேர்வு உங்கள் எழுத்தின் நடையை உயர்த்துகிறது.'
    }
  ],
  rules: [
    { fr: 'parce que + cause nouvelle (réponse à Pourquoi ?)', ta: 'புதிய காரணம்' },
    { fr: 'puisque + cause connue / évidente', ta: 'தெரிந்த காரணம்' },
    { fr: 'Comme + cause, conséquence (toujours en début de phrase)', ta: 'தொடக்கத்தில்' },
    { fr: 'étant donné que / vu que + indicatif · à cause de / grâce à / en raison de + nom', ta: 'முறைசார், பெயர்ச்சொல்' }
  ],
  formation: [
    { pattern: 'Étant donné que + fait, + décision', ta: 'Étant donné que le train est annulé, prenons le bus.' },
    { pattern: 'action + en raison de + nom (annonce)', ta: 'Le magasin est fermé en raison d’une grève.' }
  ],
  examples: [
    { fr: 'Pourquoi tu es en retard ? — Parce que le métro était en panne.', ta: 'ஏன் தாமதம்? — மெட்ரோ பழுதாகியிருந்தது.' },
    { fr: 'Puisque tu insistes, je viens.', ta: 'நீ வற்புறுத்துவதால், நான் வருகிறேன்.' },
    { fr: 'Comme j’étais malade, je ne suis pas venu.', ta: 'உடம்பு சரியில்லாததால் நான் வரவில்லை.' },
    { fr: 'Étant donné que le train est annulé, prenons le bus.', ta: 'ரயில் ரத்தானதால், பேருந்தில் போவோம்.' },
    { fr: 'Vu qu’il fait beau, on mange dehors ?', ta: 'வானிலை நன்றாக இருப்பதால், வெளியே சாப்பிடலாமா?' },
    { fr: 'La route est fermée en raison des travaux.', ta: 'பணிகள் காரணமாகச் சாலை மூடப்பட்டுள்ளது.' },
    { fr: 'Grâce à ton aide, j’ai fini à temps.', ta: 'உன் உதவியால் நேரத்துக்கு முடித்தேன்.' },
    { fr: 'Le vol est retardé à cause du brouillard.', ta: 'மூடுபனியால் விமானம் தாமதமாகிறது.' }
  ],
  comparison: {
    ta: 'ஒரே காரணம், நான்கு நடைகள்.',
    items: [
      { fr: 'Je reste parce qu’il pleut.', ta: 'புதிய தகவல்' },
      { fr: 'Puisqu’il pleut, je reste !', ta: 'தெரிந்த காரணம்' },
      { fr: 'Comme il pleut, je reste.', ta: 'காரணம் முதலில்' },
      { fr: 'En raison de la pluie, le match est annulé.', ta: 'முறைசார் அறிவிப்பு' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Pourquoi tu ris ? — ___ c’est drôle !', options: ['Parce que', 'Puisque', 'Comme'], answer: 0, explanation: 'Pourquoi-க்குப் பதில் → parce que.' },
      { type: 'choice', prompt: '___ il pleuvait, nous sommes restés.', options: ['Comme', 'Parce que', 'Car'], answer: 0, explanation: 'தொடக்கத்தில் → comme.' },
      { type: 'choice', prompt: 'Fermé ___ travaux.', options: ['en raison des', 'grâce aux', 'parce que'], answer: 0, explanation: 'முறைசார் அறிவிப்பு + பெயர்ச்சொல் → en raison de.' },
      { type: 'choice', prompt: '___ tu es là, aide-moi !', options: ['Puisque', 'Parce que', 'Grâce à'], answer: 0, explanation: 'தெரிந்த காரணம் → puisque.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Étant ___ que le bureau est fermé, revenez demain.', answer: 'donné', explanation: 'சரியான வடிவம்: étant donné que.' },
      { type: 'fill', prompt: 'J’ai réussi grâce ___ mon professeur.', answer: 'à', explanation: 'சரியான வடிவம்: grâce à.' },
      { type: 'fill', prompt: 'Le match est annulé à cause ___ orage.', answer: 'de l’', accept: ["de l'"], explanation: 'சரியான வடிவம்: à cause de + l’orage.' },
      { type: 'fill', prompt: '___ qu’il fait beau, on sort ? (பேச்சு, முறைசார் இல்லை)', answer: 'Vu', explanation: 'vu que (பேச்சு).' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je suis resté, comme j’étais fatigué.', answer: 'Comme j’étais fatigué, je suis resté.', accept: ["Comme j'étais fatigué, je suis resté.", 'Je suis resté parce que j’étais fatigué.', "Je suis resté parce que j'étais fatigué."], explanation: 'comme தொடக்கத்தில் மட்டும்.' },
      { type: 'fix', prompt: 'Le train est en retard en raison du les grèves.', answer: 'Le train est en retard en raison des grèves.', explanation: 'சரியான வடிவம்: de + les → des.' },
      { type: 'translate', prompt: 'உடம்பு சரியில்லாததால் நான் வரவில்லை. (comme)', answer: 'Comme j’étais malade, je ne suis pas venu.', accept: ["Comme j'étais malade, je ne suis pas venu.", 'Comme j’étais malade, je ne suis pas venue.', "Comme j'étais malade, je ne suis pas venue."], explanation: 'Comme + காரணம், விளைவு.' },
      { type: 'translate', prompt: 'பணிகள் காரணமாகச் சாலை மூடப்பட்டுள்ளது.', answer: 'La route est fermée en raison des travaux.', explanation: 'en raison de + பெயர்ச்சொல்.' }
    ]
  },
  summary: [
    'parce que (புதிய காரணம்), puisque (தெரிந்த காரணம்), comme (தொடக்கத்தில்).',
    'étant donné que (முறைசார்), vu que (பேச்சு) + indicatif.',
    'à cause de (கெட்டது), grâce à (நல்லது), en raison de (முறைசார் அறிவிப்பு).'
  ],
  conversationTips: [
    { fr: 'Puisque c’est comme ça, je m’en vais !', ta: 'அப்படியென்றால், நான் கிளம்புகிறேன்!' },
    { fr: 'C’est à cause de moi ?', ta: 'என்னால்தானா?' },
    { fr: 'Merci, c’est grâce à toi.', ta: 'நன்றி, உன்னால்தான்.' }
  ]
};

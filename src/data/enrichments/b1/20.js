// Leçon B1-20 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் விளைவு "ஆகவே", "அதனால்", "-ததால்" என்று சொல்லப்படுகிறது; அளவையும் விளைவையும் இணைக்க "அவ்வளவு … என்பதால்" என்கிறோம். பிரெஞ்சில் எளிய இணைப்புகள் (donc, alors), முறைசார் இணைப்புகள் (si bien que, c’est pourquoi), அளவு + விளைவுக்கு si / tellement … que என்ற அமைப்பு உள்ளன. இவை அனைத்தும் indicatif எடுக்கின்றன.',
    mistakes: [
      { wrong: 'Il était tellement fatigué qu’il s’endorme.', right: 'Il était tellement fatigué qu’il s’est endormi.', why: 'விளைவு → indicatif.' },
      { wrong: 'J’ai si de travail que…', right: 'J’ai tellement de travail que… / J’ai tant de travail que…', why: 'பெயர்ச்சொல்லுடன் tellement de / tant de.' },
      { wrong: 'Donc, alors je suis parti.', right: 'Donc je suis parti.', why: 'ஒரு இணைப்பு போதும்.' }
    ],
    tip: 'பேச்சில் "du coup" (அதனால்) மிக அதிகம் கேட்கப்படுகிறது; எழுத்தில் "donc" அல்லது "c’est pourquoi" பயன்படுத்துங்கள்.'
  },
  objectives: [
    'donc, alors, c’est pourquoi ஆகிய எளிய இணைப்புகளால் விளைவைச் சொல்லுதல்.',
    'si bien que, de sorte que + indicatif கொண்டு முறைசார் விளைவைச் சொல்லுதல்.',
    'si / tellement + பெயரடை (adjectif) + que, tant de / tellement de + பெயர்ச்சொல் + que கொண்டு அளவையும் விளைவையும் இணைத்தல்.'
  ],
  details: [
    {
      title: 'எளிய விளைவு இணைப்புகள்',
      ta: 'காரணத்திலிருந்து விளைவுக்குச் செல்ல எளிய இணைப்புகள்: "donc" (ஆகவே), "alors" (அதனால், பேச்சில் அதிகம்), "c’est pourquoi" (அதனால்தான், எழுத்தில் நல்லது). "Il pleut, donc je prends un parapluie". பேச்சில் "du coup" மிக அதிகம் கேட்கப்படுகிறது; அதைப் புரிந்துகொள்ளுங்கள், ஆனால் தேர்வு எழுத்தில் தவிர்ப்பது நல்லது. காரண இணைப்புகளுக்கு (பாடம் B1-19) நேர்மாறாக, இவை வாக்கியத்தின் இரண்டாம் பகுதியை அறிமுகப்படுத்துகின்றன.'
    },
    {
      title: 'si bien que, de sorte que',
      ta: '"si bien que" மற்றும் "de sorte que" ஒரு செயலின் இயல்பான விளைவை முறைசார் நடையில் இணைக்கின்றன. இவற்றுக்குப் பின் சாதாரண வடிவம் (indicatif) வருகிறது, ஏனெனில் விளைவு உண்மையில் நடந்தது: "Il a beaucoup travaillé, si bien qu’il a réussi". கவனம்: "de sorte que" நோக்கத்தைக் குறிக்கும்போது subjonctif எடுக்கலாம் (பாடம் B1-21); இங்கே விளைவைக் குறிப்பதால் indicatif. எழுத்துத் தேர்வில் "donc"-ஐ மீண்டும் மீண்டும் எழுதாமல் இவற்றைக் கலந்து பயன்படுத்துங்கள்.'
    },
    {
      title: 'அளவும் விளைவும்',
      ta: 'ஓர் அளவு மிக அதிகமாக இருந்ததால் ஒரு விளைவு ஏற்பட்டது என்று சொல்ல இரண்டு அமைப்புகள். பெயரடை (adjectif) அல்லது வினையடையுடன்: "si" அல்லது "tellement", பிறகு "que": "Il était si fatigué qu’il s’est endormi" (அவ்வளவு சோர்வாக இருந்ததால் தூங்கிவிட்டான்). பெயர்ச்சொல்லுடன்: "tant de" அல்லது "tellement de", பிறகு "que": "J’ai tellement de travail que je ne dors pas". வினையுடன்: "Il a tellement mangé qu’il est malade". தமிழின் "அவ்வளவு … என்பதால்" அமைப்புக்கு இது நேரடியாகப் பொருந்துகிறது.'
    }
  ],
  rules: [
    { fr: 'donc · alors · c’est pourquoi · du coup (oral)', ta: 'எளிய விளைவு' },
    { fr: 'si bien que / de sorte que + indicatif', ta: 'முறைசார் விளைவு' },
    { fr: 'si / tellement + adjectif / adverbe + que', ta: 'பெயரடையுடன் (adjectif) அளவு' },
    { fr: 'tant de / tellement de + nom + que · verbe + tellement / tant + que', ta: 'பெயர்ச்சொல், வினையுடன் அளவு' }
  ],
  formation: [
    { pattern: 'sujet + être + si / tellement + adjectif + que + conséquence', ta: 'Le film était si long que je me suis endormi.' },
    { pattern: 'sujet + avoir + tellement de + nom + que + conséquence', ta: 'Il y avait tellement de monde qu’on n’a pas pu entrer.' }
  ],
  examples: [
    { fr: 'J’ai raté le bus, donc je suis en retard.', ta: 'பேருந்தைத் தவறவிட்டேன், ஆகவே தாமதம்.' },
    { fr: 'Il n’y avait plus de place, alors on est partis.', ta: 'இடம் இல்லை, அதனால் கிளம்பினோம்.' },
    { fr: 'Elle a bien révisé, si bien qu’elle a eu 18 sur 20.', ta: 'நன்றாகப் படித்ததால் அவள் 20-க்கு 18 பெற்றாள்.' },
    { fr: 'Le magasin était fermé, c’est pourquoi je suis rentré.', ta: 'கடை மூடியிருந்தது, அதனால்தான் வீடு திரும்பினேன்.' },
    { fr: 'C’était tellement drôle que j’ai pleuré.', ta: 'அவ்வளவு வேடிக்கையாக இருந்ததால் அழுதேன்.' },
    { fr: 'Il était si fatigué qu’il s’est endormi au cinéma.', ta: 'அவ்வளவு சோர்வாக இருந்ததால் சினிமாவில் தூங்கிவிட்டான்.' },
    { fr: 'J’ai tant de travail que je ne dors plus.', ta: 'அவ்வளவு வேலை இருப்பதால் இனி தூங்குவதில்லை.' },
    { fr: 'Il a tellement mangé qu’il a mal au ventre.', ta: 'அவ்வளவு சாப்பிட்டதால் அவனுக்கு வயிற்று வலி.' }
  ],
  comparison: {
    ta: 'si / tellement / tant.',
    items: [
      { fr: 'si / tellement + fatigué + que', ta: 'பெயரடையுடன் (adjectif)' },
      { fr: 'tant de / tellement de + travail + que', ta: 'பெயர்ச்சொல்லுடன்' },
      { fr: 'Il a tellement mangé que…', ta: 'வினையுடன்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Il pleut, ___ je prends un parapluie.', options: ['donc', 'parce que', 'puisque'], answer: 0, explanation: 'விளைவு → donc.' },
      { type: 'choice', prompt: 'Il était ___ fatigué qu’il s’est endormi.', options: ['si', 'tant de', 'donc'], answer: 0, explanation: 'பெயரடையுடன் (adjectif) → si.' },
      { type: 'choice', prompt: 'J’ai ___ travail que je ne sors plus.', options: ['tellement de', 'si', 'tellement'], answer: 0, explanation: 'பெயர்ச்சொல்லுடன் → tellement de.' },
      { type: 'choice', prompt: 'Il a beaucoup travaillé, si bien qu’il ___ réussi.', options: ['a', 'ait', 'aurait'], answer: 0, explanation: 'சரியான வடிவம்: si bien que → indicatif.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Le magasin était fermé, c’est ___ je suis rentré.', answer: 'pourquoi', explanation: 'சரியான வடிவம்: c’est pourquoi.' },
      { type: 'fill', prompt: 'Il y avait ___ de monde qu’on n’a pas pu entrer. (tant)', answer: 'tant', explanation: 'tant de + பெயர்ச்சொல்.' },
      { type: 'fill', prompt: 'C’était tellement drôle ___ j’ai pleuré.', answer: 'que', explanation: 'சரியான வடிவம்: tellement … que.' },
      { type: 'fill', prompt: 'Elle a raté le train, si bien ___ elle est arrivée en retard.', answer: 'qu’', accept: ["qu'"], explanation: 'si bien qu’ + உயிரெழுத்து.' }
    ],
    hard: [
      { type: 'fix', prompt: 'J’ai si de travail que je suis épuisé.', answer: 'J’ai tellement de travail que je suis épuisé.', accept: ["J'ai tellement de travail que je suis épuisé.", 'J’ai tant de travail que je suis épuisé.', "J'ai tant de travail que je suis épuisé."], explanation: 'பெயர்ச்சொல்லுடன் tellement de / tant de.' },
      { type: 'fix', prompt: 'Il était tellement fatigué qu’il s’endorme.', answer: 'Il était tellement fatigué qu’il s’est endormi.', accept: ["Il était tellement fatigué qu'il s'est endormi."], explanation: 'விளைவு → indicatif.' },
      { type: 'translate', prompt: 'அவ்வளவு வேடிக்கையாக இருந்ததால் அழுதேன்.', answer: 'C’était tellement drôle que j’ai pleuré.', accept: ["C'était tellement drôle que j'ai pleuré.", 'C’était si drôle que j’ai pleuré.', "C'était si drôle que j'ai pleuré."], explanation: 'tellement / si + பெயரடை (adjectif) + que.' },
      { type: 'translate', prompt: 'பேருந்தைத் தவறவிட்டேன், ஆகவே தாமதம்.', answer: 'J’ai raté le bus, donc je suis en retard.', accept: ["J'ai raté le bus, donc je suis en retard."], explanation: 'சரியான வடிவம்: donc.' }
    ]
  },
  summary: [
    'donc, alors, c’est pourquoi (எழுத்து), du coup (பேச்சு).',
    'si bien que / de sorte que + indicatif.',
    'si / tellement + பெயரடை (adjectif) + que ; tant de / tellement de + பெயர்ச்சொல் + que.'
  ],
  conversationTips: [
    { fr: 'Du coup, on fait quoi ?', ta: 'அப்படியென்றால், இப்போது என்ன செய்வது?' },
    { fr: 'J’étais tellement content !', ta: 'எனக்கு அவ்வளவு மகிழ்ச்சி!' },
    { fr: 'Donc, si je comprends bien…', ta: 'அப்படியென்றால், நான் சரியாகப் புரிந்துகொண்டால்…' }
  ]
};

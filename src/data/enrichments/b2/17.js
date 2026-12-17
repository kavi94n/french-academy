// Leçon B2-17 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் எழுத்துத் தமிழுக்கும் பேச்சுத் தமிழுக்கும் வேறுபாடு உள்ளது ("சென்றான்" / "போனான்"). பிரெஞ்சில் passé simple எழுத்து நடைக்கு மட்டுமான கடந்த காலம்: நாவல்கள், விசித்திரக் கதைகள், வரலாறு. பேசும்போது அதைப் பயன்படுத்த வேண்டியதில்லை, ஆனால் படிக்கும்போது அடையாளம் காணத் தெரிய வேண்டும்.',
    mistakes: [
      { wrong: 'Hier, je mangeai au restaurant. (பேச்சில்)', right: 'Hier, j’ai mangé au restaurant.', why: 'பேச்சில் passé composé; passé simple எழுத்து நடைக்கு மட்டும்.' },
      { wrong: 'il fit = il fut', right: 'il fit (faire) ≠ il fut (être)', why: 'இரண்டு வெவ்வேறு வினைகள்.' },
      { wrong: 'ils parlérent', right: 'ils parlèrent', why: '-èrent: grave accent.' }
    ],
    tip: 'il / elle மற்றும் ils / elles வடிவங்களை அடையாளம் காண்பதே போதும்; முதல், இரண்டாம் நபர் வடிவங்கள் மிக அரிதானவை.'
  },
  objectives: [
    'இலக்கிய, வரலாற்று உரைகளில் passé simple வடிவங்களை அடையாளம் காணுதல் (il / ils வடிவங்கள்).',
    'அடிக்கடி வரும் ஒழுங்கற்ற வடிவங்களை அவற்றின் அடிப்படை வினையுடன் இணைத்தல் (fut, eut, fit, vint, vit, prit).',
    'கதையில் passé simple (நிகழ்வுகள்) மற்றும் imparfait (பின்னணி) ஆகியவற்றின் பங்கைப் புரிந்துகொள்ளுதல்.'
  ],
  details: [
    {
      title: 'எப்போது பயன்படுகிறது?',
      ta: 'இந்தக் காலம் பேச்சில் கிட்டத்தட்ட மறைந்துவிட்டது; அன்றாட உரையாடலில் அதன் இடத்தை முடிந்த கடந்த காலம் எடுத்துக்கொண்டது. ஆனால் நாவல்கள், விசித்திரக் கதைகள், வரலாற்று நூல்கள், சில செய்தித்தாள் கட்டுரைகளில் இது இன்றும் முக்கியமானது. ஒரு நாவலைப் படிக்க, குழந்தைகளுக்குக் கதை சொல்ல, வரலாற்றைப் புரிந்துகொள்ள இதை அடையாளம் காணத் தெரிய வேண்டும். B2 வாசிப்புத் தேர்வில் இலக்கியப் பகுதிகள் வரலாம். பெரும்பாலும் மூன்றாம் நபர் வடிவங்கள் மட்டுமே வருகின்றன.'
    },
    {
      title: 'வடிவங்கள்',
      ta: 'மூன்று முக்கிய முடிவு வகைகள் உள்ளன. "-er" வினைகள்: ஒருமையில் "-a", பன்மையில் "-èrent". "-ir" வினைகளும் பல "-re" வினைகளும்: ஒருமையில் "-it", பன்மையில் "-irent". சில ஒழுங்கற்ற வினைகள்: ஒருமையில் "-ut", பன்மையில் "-urent". முக்கியமான ஒழுங்கற்றவை: இருத்தல், உடைமை (possession), செய்தல், வருதல், பார்த்தல், எடுத்தல் (வடிவங்கள் விதிகள் பகுதியில்). கவனம்: செய்தல் வினையின் வடிவமும் இருத்தல் வினையின் வடிவமும் ஒன்றுபோல் தோன்றலாம்; ஒரு எழுத்தே வேறுபடுகிறது.'
    },
    {
      title: 'கதையில் இரண்டு காலங்கள்',
      ta: 'எழுத்துக் கதையில் இரண்டு காலங்கள் சேர்ந்து வேலை செய்கின்றன. passé simple கதையை முன்னோக்கி நகர்த்தும் முக்கிய நிகழ்வுகளைச் சொல்கிறது: அவன் ஒரு சத்தம் கேட்டான், கதவைத் திறந்தான். imparfait பின்னணியை விவரிக்கிறது: இரவாக இருந்தது, மழை பெய்துகொண்டிருந்தது. பேச்சில் முடிந்த கடந்த காலமும் imparfait-உம் இதே பங்கைச் செய்கின்றன. விசித்திரக் கதைகள் "ஒரு காலத்தில்…" என்று தொடங்கி "அவர்கள் மகிழ்ச்சியாக வாழ்ந்தார்கள்" என்று முடிகின்றன.'
    }
  ],
  rules: [
    { fr: '-er : il parla, ils parlèrent · -ir / -re : il finit, ils finirent ; il prit, ils prirent', ta: 'வழக்கமான வடிவங்கள்' },
    { fr: 'être → il fut, ils furent · avoir → il eut, ils eurent', ta: 'இருத்தல், உடைமை (possession)' },
    { fr: 'faire → il fit · venir → il vint · voir → il vit · prendre → il prit · vivre → ils vécurent', ta: 'பிற ஒழுங்கற்றவை' },
    { fr: 'passé simple = événements · imparfait = décor / arrière-plan', ta: 'கதையில் பங்கு' }
  ],
  formation: [
    { pattern: 'imparfait (décor). Soudain, + passé simple (événement)', ta: 'Il faisait nuit. Soudain, il entendit un bruit.' },
    { pattern: 'passé simple (écrit) = passé composé (oral)', ta: 'Il ouvrit la porte. = Il a ouvert la porte.' }
  ],
  examples: [
    { fr: 'Il était une fois un roi qui eut trois filles.', ta: 'ஒரு காலத்தில் மூன்று மகள்களைப் பெற்ற ஓர் அரசன் இருந்தான்.' },
    { fr: 'Napoléon fut couronné en 1804.', ta: 'நெப்போலியன் 1804 இல் முடிசூட்டப்பட்டார்.' },
    { fr: 'Elle ouvrit la lettre et pleura.', ta: 'அவள் கடிதத்தைத் திறந்து அழுதாள்.' },
    { fr: 'Il faisait nuit. Soudain, il entendit un bruit.', ta: 'இரவாக இருந்தது. திடீரென்று அவன் ஒரு சத்தம் கேட்டான்.' },
    { fr: 'Ils se marièrent et vécurent heureux.', ta: 'அவர்கள் திருமணம் செய்து மகிழ்ச்சியாக வாழ்ந்தார்கள்.' },
    { fr: 'Le jeune homme prit son sac et partit.', ta: 'அந்த இளைஞன் தன் பையை எடுத்துக்கொண்டு கிளம்பினான்.' },
    { fr: 'Elle vint le voir le lendemain.', ta: 'மறுநாள் அவள் அவனைப் பார்க்க வந்தாள்.' },
    { fr: 'Ils firent un long voyage vers le sud.', ta: 'அவர்கள் தெற்கு நோக்கி ஒரு நீண்ட பயணம் மேற்கொண்டார்கள்.' }
  ],
  comparison: {
    ta: 'எழுத்து நடை ↔ பேச்சு நடை.',
    items: [
      { fr: 'il fut → il a été', ta: 'இருந்தான்' },
      { fr: 'il fit → il a fait', ta: 'செய்தான்' },
      { fr: 'ils vinrent → ils sont venus', ta: 'வந்தார்கள்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '« il fut » vient du verbe…', options: ['être', 'faire', 'fuir'], answer: 0, explanation: 'சரியான வடிவம்: fut → être.' },
      { type: 'choice', prompt: '« il fit » vient du verbe…', options: ['faire', 'être', 'finir'], answer: 0, explanation: 'சரியான வடிவம்: fit → faire.' },
      { type: 'choice', prompt: '« ils vinrent » vient du verbe…', options: ['venir', 'voir', 'vendre'], answer: 0, explanation: 'சரியான வடிவம்: vinrent → venir.' },
      { type: 'choice', prompt: 'Le passé simple s’utilise surtout…', options: ['à l’écrit littéraire', 'dans la conversation', 'dans les SMS'], answer: 0, explanation: 'இலக்கிய எழுத்து நடை.' }
    ],
    medium: [
      { type: 'fill', prompt: 'parler → il ___ (passé simple)', answer: 'parla', explanation: 'சரியான வடிவம்: -er → -a.' },
      { type: 'fill', prompt: 'parler → ils ___ (passé simple)', answer: 'parlèrent', explanation: 'சரியான வடிவம்: -er → -èrent.' },
      { type: 'fill', prompt: 'avoir → il ___ (passé simple)', answer: 'eut', explanation: 'சரியான வடிவம்: avoir → eut.' },
      { type: 'fill', prompt: 'voir → il ___ (passé simple)', answer: 'vit', explanation: 'சரியான வடிவம்: voir → vit.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Ils parlérent longtemps.', answer: 'Ils parlèrent longtemps.', explanation: 'சரியான வடிவம்: -èrent.' },
      { type: 'fix', prompt: 'Hier soir, je regardai un film avec mes amis. (à l’oral)', answer: 'Hier soir, j’ai regardé un film avec mes amis.', accept: ["Hier soir, j'ai regardé un film avec mes amis."], explanation: 'பேச்சில் passé composé.' },
      { type: 'translate', prompt: 'அவள் கடிதத்தைத் திறந்து அழுதாள். (passé simple)', answer: 'Elle ouvrit la lettre et pleura.', explanation: 'சரியான வடிவம்: ouvrit, pleura.' },
      { type: 'translate', prompt: 'இரவாக இருந்தது. திடீரென்று அவன் ஒரு சத்தம் கேட்டான். (passé simple)', answer: 'Il faisait nuit. Soudain, il entendit un bruit.', explanation: 'imparfait (பின்னணி) + passé simple (நிகழ்வு).' }
    ]
  },
  summary: [
    'passé simple = இலக்கிய, வரலாற்று எழுத்து நடை; பேச்சில் passé composé.',
    '-a / -èrent, -it / -irent, -ut / -urent; fut, eut, fit, vint, vit, prit.',
    'கதையில்: passé simple = நிகழ்வுகள், imparfait = பின்னணி.'
  ],
  conversationTips: [
    { fr: 'Ce roman est écrit au passé simple.', ta: 'இந்த நாவல் passé simple-இல் எழுதப்பட்டுள்ளது.' },
    { fr: 'Tu me lis une histoire ?', ta: 'எனக்கு ஒரு கதை படித்துக் காட்டுவாயா?' },
    { fr: 'Et ils vécurent heureux…', ta: 'அதன் பின் அவர்கள் மகிழ்ச்சியாக வாழ்ந்தார்கள்…' }
  ]
};

// Leçon A2-25 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் கேள்வி விகுதியால் அமைகிறது; சொல் வரிசை மாறுவதில்லை. பிரெஞ்சின் முறைசார் கேள்வியில் வினையும் எழுவாய்ப் (sujet) பிரதிப்பெயரும் (pronom) இடம் மாறி இணைப்புக்கோட்டால் இணைகின்றன: Vous parlez → Parlez-vous ? இது எழுத்தில், அலுவலகக் கடிதங்களில், மரியாதையான உரையாடலில் வருகிறது.',
    mistakes: [
      { wrong: 'Parle-il français ?', right: 'Parle-t-il français ?', why: 'உயிரெழுத்து + il → -t-.' },
      { wrong: 'Vient Marie ?', right: 'Marie vient-elle ?', why: 'எழுவாய் (sujet) பெயர்ச்சொல் → பெயர் + வினை-பிரதிப்பெயர் (pronom).' },
      { wrong: 'Où vous habitez-vous ?', right: 'Où habitez-vous ?', why: 'பிரதிப்பெயர் (pronom) ஒரு முறை மட்டும்.' }
    ],
    tip: 'je உடன் இட மாற்றம் அரிது; "Puis-je … ?" (நான் … செய்யலாமா?) என்ற மரியாதை வடிவம் மட்டும் பொதுவானது.'
  },
  objectives: [
    'வினை-எழுவாய் (sujet) இட மாற்றம் கொண்டு முறைசார் கேள்விகள் அமைத்தல்.',
    'il, elle, on உடன் -t- இணைப்பைச் சேர்த்தல் (Parle-t-il ?).',
    'எழுவாய் (sujet) பெயர்ச்சொல்லாக இருக்கும்போதும் கேள்விச் சொல்லுடனும் இட மாற்றம் செய்தல்.'
  ],
  details: [
    {
      title: 'அடிப்படை இட மாற்றம்',
      ta: 'பிரெஞ்சுக் கேள்வியின் மூன்று நடைகளில் (பாடம் A1-33) இட மாற்றம் மிக முறைசார்ந்தது. எழுவாய்ப் (sujet) பிரதிப்பெயர் (pronom) வினைக்குப் பின் வந்து, இணைப்புக்கோட்டால் இணைகிறது: "Vous parlez" → "Parlez-vous ?", "Tu viens" → "Viens-tu ?". இது எழுத்தில், அலுவலகக் கடிதங்களில், மரியாதையான பேச்சில் வருகிறது. நண்பர்களிடம் பேசும்போது இதைப் பயன்படுத்தினால் சற்று விசித்திரமாக ஒலிக்கும்; ஆனால் புரிந்துகொள்ளுதல் அவசியம்.'
    },
    {
      title: 'இணைப்பு -t-',
      ta: 'வினை ஒரு உயிரெழுத்தில் முடிந்து, பின்னால் il, elle அல்லது on வந்தால், இரண்டு உயிரொலிகள் மோதாமல் இருக்க இடையில் -t- சேர்க்கப்படுகிறது: "Parle-t-il ?", "A-t-elle ?", "Va-t-on ?". இந்த t-க்குத் தனிப் பொருள் இல்லை; ஒலியை எளிதாக்க மட்டுமே. வினை ஏற்கெனவே t அல்லது d-இல் முடிந்தால் தேவையில்லை: "Vient-il ?", "Prend-elle ?" (d இங்கே t போல ஒலிக்கிறது).'
    },
    {
      title: 'பெயர்ச்சொல் எழுவாய் (sujet), கேள்விச் சொல்',
      ta: 'எழுவாய் (sujet) ஒரு பெயர்ச்சொல்லாக இருந்தால் அது முன்னால் இருக்கிறது, வினைக்குப் பின் அதைக் குறிக்கும் பிரதிப்பெயர் (pronom) சேர்க்கப்படுகிறது: "Marie vient-elle ?", "Tes parents habitent-ils ici ?". கேள்விச் சொல்லுடன் அது முதலில், பிறகு இட மாற்றம்: "Où habitez-vous ?", "Quand partez-vous ?", "Comment allez-vous ?". எதிர்மறையில் (négation) ne, pas வினை-பிரதிப்பெயர் குழுவைச் சுற்றி: "Ne viens-tu pas ?".'
    }
  ],
  rules: [
    { fr: 'verbe-pronom ? : Parlez-vous ? Viens-tu ?', ta: 'இட மாற்றம்' },
    { fr: 'verbe en voyelle + -t- + il / elle / on : Parle-t-il ? A-t-elle ?', ta: 'இணைப்பு -t-' },
    { fr: 'Nom + verbe-pronom ? : Marie vient-elle ?', ta: 'பெயர்ச்சொல் எழுவாய் (sujet)' },
    { fr: 'Mot interrogatif + verbe-pronom ? : Où habitez-vous ? · Puis-je… ?', ta: 'கேள்விச் சொல்லுடன்' }
  ],
  formation: [
    { pattern: 'Mot interrogatif + verbe-pronom + complément ?', ta: 'Quand commencez-vous le travail ?' },
    { pattern: 'Sujet nominal + verbe-(t)-pronom + complément ?', ta: 'Le bus passe-t-il par la gare ?' }
  ],
  examples: [
    { fr: 'Parlez-vous tamoul ?', ta: 'நீங்கள் தமிழ் பேசுவீர்களா?' },
    { fr: 'Où habitez-vous ?', ta: 'நீங்கள் எங்கே வசிக்கிறீர்கள்?' },
    { fr: 'Comment allez-vous ?', ta: 'எப்படி இருக்கிறீர்கள்?' },
    { fr: 'Parle-t-il français ?', ta: 'அவன் பிரெஞ்சு பேசுவானா?' },
    { fr: 'A-t-elle reçu ma lettre ?', ta: 'அவளுக்கு என் கடிதம் கிடைத்ததா?' },
    { fr: 'Votre fils va-t-il à l’école près d’ici ?', ta: 'உங்கள் மகன் இங்கே அருகில் உள்ள பள்ளிக்குப் போகிறானா?' },
    { fr: 'Puis-je vous poser une question ?', ta: 'உங்களிடம் ஒரு கேள்வி கேட்கலாமா?' },
    { fr: 'Pourquoi ne viens-tu pas avec nous ?', ta: 'ஏன் எங்களுடன் வரவில்லை?' }
  ],
  comparison: {
    ta: 'ஒரே கேள்வி, மூன்று நடைகள்.',
    items: [
      { fr: 'Tu pars quand ?', ta: 'பேச்சு' },
      { fr: 'Quand est-ce que tu pars ?', ta: 'பொது' },
      { fr: 'Quand pars-tu ?', ta: 'முறைசார் (இட மாற்றம்)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Vous aimez le thé → ___', options: ['Aimez-vous le thé ?', 'Vous-aimez le thé ?', 'Aimez vous-le thé ?'], answer: 0, explanation: 'வினை-பிரதிப்பெயர் (pronom), இணைப்புக்கோட்டுடன்.' },
      { type: 'choice', prompt: '___ -il ? (parler)', options: ['Parle-t', 'Parle', 'Parlet'], answer: 0, explanation: 'உயிரெழுத்து + il → Parle-t-il.' },
      { type: 'choice', prompt: 'Marie vient → ___', options: ['Vient Marie ?', 'Marie vient-elle ?', 'Vient-elle Marie ?'], answer: 1, explanation: 'பெயர் + வினை-பிரதிப்பெயர் (pronom).' },
      { type: 'choice', prompt: '___ -je entrer ? (மரியாதை)', options: ['Puis', 'Peux', 'Pouvez'], answer: 0, explanation: 'je உடன் மரியாதை வடிவம் Puis-je.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Où ___ -vous ? (habiter)', answer: 'habitez', explanation: 'கேள்விச் சொல் + வினை-பிரதிப்பெயர் (pronom).' },
      { type: 'fill', prompt: 'A-___ -elle fini ?', answer: 't', explanation: 'உயிரெழுத்துகளுக்கு இடையில் -t-.' },
      { type: 'fill', prompt: 'Tes parents habitent-___ ici ?', answer: 'ils', explanation: 'பெயர்ச்சொல் எழுவாய் (sujet) → பிரதிப்பெயர் (pronom) ils.' },
      { type: 'fill', prompt: 'Quand ___ -tu ? (partir)', answer: 'pars', explanation: 'partir; நீ → pars.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Va-il au marché ?', answer: 'Va-t-il au marché ?', explanation: 'உயிரெழுத்து + il → -t-.' },
      { type: 'fix', prompt: 'Où vous habitez-vous ?', answer: 'Où habitez-vous ?', explanation: 'பிரதிப்பெயர் (pronom) ஒரு முறை மட்டும்.' },
      { type: 'translate', prompt: 'நீங்கள் எத்தனை மணிக்கு வேலை தொடங்குகிறீர்கள்? (முறைசார்)', answer: 'À quelle heure commencez-vous le travail ?', accept: ['À quelle heure commencez-vous ?'], explanation: 'கேள்விச் சொல் + இட மாற்றம்.' },
      { type: 'translate', prompt: 'அவள் பிரெஞ்சு பேசுவாளா? (முறைசார்)', answer: 'Parle-t-elle français ?', explanation: '-t- இணைப்பு.' }
    ]
  },
  summary: [
    'இட மாற்றம்: Parlez-vous ? Viens-tu ? — முறைசார், எழுத்து.',
    'உயிரெழுத்து + il / elle / on → -t- : Parle-t-il ? A-t-elle ?',
    'Marie vient-elle ? ; Où habitez-vous ? ; Puis-je… ?'
  ],
  conversationTips: [
    { fr: 'Puis-je vous aider ?', ta: 'நான் உதவலாமா? (கடை, அலுவலகம்)' },
    { fr: 'Pourriez-vous répéter ?', ta: 'மீண்டும் சொல்ல முடியுமா? (மிக மரியாதை)' },
    { fr: 'Avez-vous une pièce d’identité ?', ta: 'அடையாள ஆவணம் இருக்கிறதா? (அலுவலகக் கேள்வி)' }
  ]
};

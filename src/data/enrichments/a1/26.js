// Leçon A1-26 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் வினையின் இறுதியில் "-ஆ" சேர்த்துக் கேள்வி கேட்கிறோம் (வருகிறாயா?). பிரெஞ்சில் மூன்று வழிகள்: குரலை உயர்த்துதல் (Tu viens ?), வாக்கியத்தின் முன்னால் est-ce que சேர்த்தல் (Est-ce que tu viens ?), வினையையும் எழுவாயையும் (sujet) இடம் மாற்றுதல் (Viens-tu ?). est-ce que சொல் வரிசையை மாற்றாததால் தொடக்கநிலையில் எளிது.',
    mistakes: [
      { wrong: 'Est-ce que il vient ?', right: 'Est-ce qu’il vient ?', why: 'உயிரெழுத்துக்கு முன் est-ce qu’.' },
      { wrong: 'Est-ce que parles-tu français ?', right: 'Est-ce que tu parles français ?', why: 'est-ce que-க்குப் பின் இயல்பான வரிசை.' },
      { wrong: 'Tu n’as pas faim ? — Oui !', right: 'Tu n’as pas faim ? — Si !', why: 'எதிர்மறைக் (négation) கேள்விக்கு "ஆம்" = si.' }
    ],
    tip: 'est-ce que என்பதை "எஸ்கு" என்று ஒரே சொல்லாக வேகமாக உச்சரியுங்கள்; பிரெஞ்சுக்காரர்கள் அப்படித்தான் பேசுகிறார்கள்.'
  },
  objectives: [
    'est-ce que கொண்டு ஆம் / இல்லை கேள்விகளை அமைத்தல்.',
    'கேள்விச் சொல்லுடன் est-ce que சேர்த்தல் (Où est-ce que… ?).',
    'oui, non, si ஆகிய பதில்களைச் சரியாகப் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'est-ce que: எளிய கேள்வி',
      ta: 'ஒரு சாதாரண வாக்கியத்தைக் கேள்வியாக மாற்ற அதன் முன்னால் est-ce que சேர்த்தால் போதும்; சொல் வரிசை மாறுவதில்லை, இறுதியில் கேள்விக்குறி வருகிறது. இந்தச் சொற்றொடருக்குத் தனிப் பொருள் இல்லை; தமிழின் "-ஆ" விகுதி போல "இது கேள்வி" என்று மட்டும் காட்டுகிறது. அடுத்த சொல் உயிரெழுத்தில் தொடங்கினால் இறுதி e விடப்படுகிறது: est-ce qu’il, est-ce qu’elle, est-ce qu’on.'
    },
    {
      title: 'கேள்விச் சொல்லுடன்',
      ta: 'எங்கே, எப்போது, எப்படி, ஏன் போன்ற கேள்விச் சொற்களுடனும் est-ce que சேர்க்கலாம்; கேள்விச் சொல் முதலில், பிறகு est-ce que, பிறகு இயல்பான வாக்கியம்: "Où est-ce que tu habites ?" (நீ எங்கே வசிக்கிறாய்?). இந்த வடிவம் அன்றாடப் பேச்சிலும் எழுத்திலும் ஏற்கப்படுகிறது; மரியாதைக் குறைவும் இல்லை. கேள்விச் சொற்கள் அடுத்த பாடத்தில் (A1-27) விரிவாக வரும்.'
    },
    {
      title: 'oui, non, si',
      ta: 'நேர்மறைக் கேள்விக்குப் பதில் oui (ஆம்) அல்லது non (இல்லை). ஆனால் எதிர்மறைக் (négation) கேள்விக்கு "ஆம்" என்று மறுத்துச் சொல்ல si பயன்படுகிறது: "Tu n’aimes pas le thé ? — Si, j’aime le thé !" (உனக்குத் தேநீர் பிடிக்காதா? — பிடிக்கும்!). இங்கே oui சொன்னால் குழப்பம் ஏற்படும். தமிழிலும் இது போன்ற குழப்பம் உண்டு; முழு வாக்கியத்துடன் பதில் சொல்வது பாதுகாப்பானது.'
    }
  ],
  rules: [
    { fr: 'Est-ce que + sujet + verbe … ?', ta: 'ஆம் / இல்லை கேள்வி' },
    { fr: 'Est-ce qu’ + voyelle : est-ce qu’il, est-ce qu’elle', ta: 'உயிரெழுத்துக்கு முன்' },
    { fr: 'mot interrogatif + est-ce que + sujet + verbe ?', ta: 'கேள்விச் சொல்லுடன்' },
    { fr: 'question négative → si = oui', ta: 'எதிர்மறைக் (négation) கேள்விக்கு "ஆம்"' }
  ],
  formation: [
    { pattern: 'Est-ce que vous parlez tamoul ?', ta: 'நீங்கள் தமிழ் பேசுகிறீர்களா?' },
    { pattern: 'Quand est-ce que + sujet + verbe ?', ta: 'Quand est-ce que tu pars ?' }
  ],
  examples: [
    { fr: 'Est-ce que tu as faim ?', ta: 'உனக்குப் பசிக்கிறதா?' },
    { fr: 'Est-ce que vous habitez ici ?', ta: 'நீங்கள் இங்கே வசிக்கிறீர்களா?' },
    { fr: 'Est-ce qu’elle travaille le samedi ?', ta: 'அவள் சனிக்கிழமை வேலை செய்கிறாளா?' },
    { fr: 'Est-ce qu’il y a une pharmacie près d’ici ?', ta: 'இங்கே அருகில் மருந்தகம் இருக்கிறதா?' },
    { fr: 'Où est-ce que vous travaillez ?', ta: 'நீங்கள் எங்கே வேலை செய்கிறீர்கள்?' },
    { fr: 'À quelle heure est-ce que le magasin ouvre ?', ta: 'கடை எத்தனை மணிக்குத் திறக்கும்?' },
    { fr: 'Tu ne viens pas ? — Si, j’arrive !', ta: 'நீ வரவில்லையா? — வருகிறேன்!' },
    { fr: 'Est-ce que je peux payer par carte ?', ta: 'நான் அட்டை மூலம் பணம் செலுத்தலாமா?' }
  ],
  comparison: {
    ta: 'ஒரே கேள்வி, மூன்று வடிவங்கள்: பேச்சு, பொது, மரியாதை.',
    items: [
      { fr: 'Tu viens ?', ta: 'குரல் உயர்த்துதல் — பேச்சு' },
      { fr: 'Est-ce que tu viens ?', ta: 'est-ce que — பொது, எளிது' },
      { fr: 'Viens-tu ?', ta: 'இட மாற்றம் — எழுத்து, மரியாதை' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '___ tu parles anglais ?', options: ['Est-ce que', 'Est-ce qu’', 'Qu’est-ce que'], answer: 0, explanation: 'ஆம் / இல்லை கேள்வி → est-ce que.' },
      { type: 'choice', prompt: '___ il pleut ?', options: ['Est-ce que', 'Est-ce qu’', 'Est-ce'], answer: 1, explanation: 'உயிரெழுத்துக்கு முன் est-ce qu’.' },
      { type: 'choice', prompt: 'Tu n’aimes pas le riz ? — ___, j’adore !', options: ['Oui', 'Si', 'Non'], answer: 1, explanation: 'எதிர்மறைக் (négation) கேள்விக்கு மறுத்து "ஆம்" = si.' },
      { type: 'choice', prompt: 'Laquelle est une question correcte ?', options: ['Est-ce que tu viens ?', 'Est-ce que viens-tu ?', 'Est-ce tu viens ?'], answer: 0, explanation: 'est-ce que-க்குப் பின் இயல்பான வரிசை.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Où ___ tu habites ?', answer: 'est-ce que', explanation: 'கேள்விச் சொல் + est-ce que.' },
      { type: 'fill', prompt: 'Est-ce ___ elle est malade ?', answer: 'qu’', accept: ["qu'"], explanation: 'elle உயிரெழுத்து → qu’.' },
      { type: 'fill', prompt: 'Est-ce que vous ___ du thé ? (vouloir)', answer: 'voulez', explanation: 'vouloir; நீங்கள் → voulez.' },
      { type: 'fill', prompt: 'Tu ne travailles pas ? — ___, je travaille.', answer: 'Si', explanation: 'எதிர்மறைக் (négation) கேள்விக்கு "ஆம்" = si.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Est-ce que il est là ?', answer: 'Est-ce qu’il est là ?', accept: ["Est-ce qu'il est là ?"], explanation: 'உயிரெழுத்துக்கு முன் qu’.' },
      { type: 'fix', prompt: 'Est-ce que aimes-tu le cinéma ?', answer: 'Est-ce que tu aimes le cinéma ?', explanation: 'est-ce que-உடன் இட மாற்றம் இல்லை.' },
      { type: 'translate', prompt: 'நீங்கள் இங்கே வேலை செய்கிறீர்களா?', answer: 'Est-ce que vous travaillez ici ?', accept: ['Vous travaillez ici ?', 'Travaillez-vous ici ?'], explanation: 'நீங்கள் → vous travaillez ; முன்னால் est-ce que.' },
      { type: 'translate', prompt: 'இங்கே அருகில் வங்கி இருக்கிறதா?', answer: 'Est-ce qu’il y a une banque près d’ici ?', accept: ["Est-ce qu'il y a une banque près d'ici ?", 'Il y a une banque près d’ici ?'], explanation: 'இருக்கிறதா = est-ce qu’il y a.' }
    ]
  },
  summary: [
    'est-ce que + இயல்பான வாக்கியம் = ஆம் / இல்லை கேள்வி.',
    'உயிரெழுத்துக்கு முன் est-ce qu’ ; கேள்விச் சொல் + est-ce que.',
    'எதிர்மறைக் (négation) கேள்விக்கு "ஆம்" = si.'
  ],
  conversationTips: [
    { fr: 'Est-ce que vous pouvez m’aider ?', ta: 'உதவி கேட்க மரியாதையான வழி.' },
    { fr: 'Est-ce que c’est loin ?', ta: 'இடம் தொலைவில் இருக்கிறதா என்று கேட்க.' },
    { fr: 'Est-ce que c’est libre ?', ta: 'இருக்கை காலியா என்று கேட்க.' }
  ]
};

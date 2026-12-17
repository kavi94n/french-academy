// Leçon A1-27 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் கேள்விச் சொல் பெரும்பாலும் வினைக்கு அருகில் வருகிறது ("நீ எங்கே போகிறாய்?"). பிரெஞ்சில் கேள்விச் சொல் வாக்கியத்தின் தொடக்கத்தில் (Où vas-tu ?) அல்லது பேச்சில் இறுதியில் (Tu vas où ?) வருகிறது. quel (எந்த) பெயர்ச்சொல்லுடன் பால், எண் இணக்கம் (accord) பெறுகிறது.',
    mistakes: [
      { wrong: 'Quel heure est-il ?', right: 'Quelle heure est-il ?', why: 'heure பெண்பால் → quelle.' },
      { wrong: 'Combien enfants avez-vous ?', right: 'Combien d’enfants avez-vous ?', why: 'எண்ணக்கூடிய பெயர்ச்சொல்லுக்கு combien de (d’).' },
      { wrong: 'Pourquoi tu apprends le français ? — Parce que je habite en France.', right: '… — Parce que j’habite en France.', why: 'உயிரெழுத்துக்கு முன் j’.' }
    ],
    tip: 'pourquoi (ஏன்) கேள்விக்குப் பதில் parce que (ஏனென்றால்) கொண்டு தொடங்குகிறது.'
  },
  objectives: [
    'où, quand, comment, pourquoi, combien ஆகிய கேள்விச் சொற்களைப் பயன்படுத்துதல்.',
    'quel, quelle, quels, quelles ஆகியவற்றை இணக்கத்துடன் (accord) பயன்படுத்துதல்.',
    'ஒரே கேள்வியை மூன்று நடைகளில் அமைத்தல்.'
  ],
  details: [
    {
      title: 'முக்கியக் கேள்விச் சொற்கள்',
      ta: 'அன்றாடம் அதிகம் பயன்படும் கேள்விச் சொற்கள்: où = எங்கே, quand = எப்போது, comment = எப்படி, pourquoi = ஏன், combien = எவ்வளவு அல்லது எத்தனை. யார், என்ன என்பவை முந்தைய பாடத்தில் (A1-25) வந்தன. எண்ணக்கூடிய பொருட்களுக்கு combien de: "Combien d’enfants avez-vous ?" (உங்களுக்கு எத்தனை குழந்தைகள்?). ஏன் என்ற கேள்விக்குப் பதில் parce que (ஏனென்றால்) கொண்டு தொடங்குகிறது.'
    },
    {
      title: 'quel: எந்த',
      ta: '"எந்த" அல்லது "என்ன" என்று ஒரு பெயர்ச்சொல்லைப் பற்றிக் கேட்க quel பயன்படுகிறது; அது பெயர்ச்சொல்லின் பால், எண்ணுக்கு ஏற்ப நான்கு வடிவங்களில் எழுதப்படுகிறது, ஆனால் நான்கும் ஒரே மாதிரி ஒலிக்கின்றன: quel, quelle, quels, quelles. "Quel âge as-tu ?" (உனக்கு என்ன வயது?), "Quelle est votre adresse ?" (உங்கள் முகவரி என்ன?). படிவங்களிலும் அலுவலகங்களிலும் இந்தக் கேள்விகள் அடிக்கடி வருகின்றன.'
    },
    {
      title: 'மூன்று நடைகள்',
      ta: 'ஒரே கேள்வியை மூன்று வழிகளில் கேட்கலாம். நண்பர்களிடம் கேள்விச் சொல்லை இறுதியில் வைக்கலாம்: "Tu vas où ?". பொதுவான நடையில் கேள்விச் சொல், பிறகு est-ce que: "Où est-ce que tu vas ?". மரியாதையான அல்லது எழுத்து நடையில் வினையும் எழுவாயும் (sujet) இடம் மாறுகின்றன: "Où allez-vous ?". மூன்றையும் புரிந்துகொள்ள வேண்டும்; பேசும்போது இரண்டாவது வடிவம் பாதுகாப்பானது.'
    }
  ],
  rules: [
    { fr: 'où · quand · comment · pourquoi · combien', ta: 'எங்கே · எப்போது · எப்படி · ஏன் · எவ்வளவு' },
    { fr: 'combien de + nom : combien de personnes', ta: 'எத்தனை' },
    { fr: 'quel / quelle / quels / quelles + nom', ta: 'எந்த — இணக்கம் (accord)' },
    { fr: 'Pourquoi… ? — Parce que…', ta: 'ஏன்? — ஏனென்றால்' }
  ],
  formation: [
    { pattern: 'Tu + verbe + mot interrogatif ?', ta: 'பேச்சு: Tu pars quand ?' },
    { pattern: 'Mot interrogatif + est-ce que + sujet + verbe ?', ta: 'பொது: Quand est-ce que tu pars ?' },
    { pattern: 'Mot interrogatif + verbe-sujet ?', ta: 'மரியாதை: Quand partez-vous ?' }
  ],
  examples: [
    { fr: 'Où est la gare, s’il vous plaît ?', ta: 'ரயில் நிலையம் எங்கே, தயவுசெய்து?' },
    { fr: 'Quand est-ce que tu commences le travail ?', ta: 'நீ எப்போது வேலை தொடங்குகிறாய்?' },
    { fr: 'Comment allez-vous ?', ta: 'நீங்கள் எப்படி இருக்கிறீர்கள்?' },
    { fr: 'Pourquoi tu apprends le français ? — Parce que j’habite en France.', ta: 'நீ ஏன் பிரெஞ்சு கற்கிறாய்? — ஏனென்றால் நான் பிரான்ஸில் வசிக்கிறேன்.' },
    { fr: 'Combien ça coûte ?', ta: 'இதன் விலை எவ்வளவு?' },
    { fr: 'Combien d’enfants avez-vous ?', ta: 'உங்களுக்கு எத்தனை குழந்தைகள்?' },
    { fr: 'Quelle est votre nationalité ?', ta: 'உங்கள் நாட்டினம் என்ன?' },
    { fr: 'Quel bus va à la mairie ?', ta: 'எந்தப் பேருந்து நகராட்சி அலுவலகத்துக்குப் போகும்?' }
  ],
  comparison: {
    ta: 'quel-இன் நான்கு வடிவங்கள் ஒரே ஒலி; எழுத்தில் மட்டும் வேறுபாடு.',
    items: [
      { fr: 'Quel jour ?', ta: 'எந்த நாள்? (ஆண்பால்)' },
      { fr: 'Quelle heure ?', ta: 'எத்தனை மணி? (பெண்பால்)' },
      { fr: 'Quelles langues ?', ta: 'எந்த மொழிகள்? (பெண்பால் பன்மை)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '___ habitez-vous ? — À Bondy.', options: ['Où', 'Quand', 'Comment'], answer: 0, explanation: 'பதில் ஓர் இடம் → où.' },
      { type: 'choice', prompt: '___ tu pars ? — Demain.', options: ['Quand', 'Où', 'Combien'], answer: 0, explanation: 'பதில் ஒரு நேரம் → quand.' },
      { type: 'choice', prompt: '___ âge avez-vous ?', options: ['Quel', 'Quelle', 'Quels'], answer: 0, explanation: 'âge ஆண்பால் ஒருமை → quel.' },
      { type: 'choice', prompt: '___ ça coûte ? — Dix euros.', options: ['Pourquoi', 'Combien', 'Comment'], answer: 1, explanation: 'விலை → combien.' }
    ],
    medium: [
      { type: 'fill', prompt: '___ est votre adresse ?', answer: 'Quelle', explanation: 'adresse பெண்பால் → quelle.' },
      { type: 'fill', prompt: '___ tu es triste ? — Parce que je suis fatigué.', answer: 'Pourquoi', explanation: 'parce que பதில் → pourquoi.' },
      { type: 'fill', prompt: '___ vous appelez-vous ?', answer: 'Comment', explanation: 'பெயர் கேட்க → comment.' },
      { type: 'fill', prompt: 'Combien ___ frères as-tu ?', answer: 'de', explanation: 'எண்ணிக்கை → combien de.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Quel heure est-il ?', answer: 'Quelle heure est-il ?', explanation: 'heure பெண்பால் → quelle.' },
      { type: 'fix', prompt: 'Où est-ce que habites-tu ?', answer: 'Où est-ce que tu habites ?', explanation: 'est-ce que-உடன் இயல்பான வரிசை.' },
      { type: 'translate', prompt: 'நீ எங்கே வேலை செய்கிறாய்?', answer: 'Où est-ce que tu travailles ?', accept: ['Tu travailles où ?', 'Où travailles-tu ?'], explanation: 'மூன்று நடைகளும் ஏற்கப்படும்.' },
      { type: 'translate', prompt: 'உங்களுக்கு எத்தனை குழந்தைகள்?', answer: 'Combien d’enfants avez-vous ?', accept: ["Combien d'enfants avez-vous ?", 'Vous avez combien d’enfants ?'], explanation: 'combien de → d’ உயிரெழுத்துக்கு முன்.' }
    ]
  },
  summary: [
    'où, quand, comment, pourquoi (parce que), combien (de).',
    'quel, quelle, quels, quelles — பெயர்ச்சொல்லுடன் இணக்கம் (accord).',
    'பேச்சு (Tu vas où ?), பொது (Où est-ce que… ?), மரியாதை (Où allez-vous ?).'
  ],
  conversationTips: [
    { fr: 'C’est où, la sortie ?', ta: 'வெளியேறும் வழி எங்கே என்று கேட்க.' },
    { fr: 'Ça s’écrit comment ?', ta: 'எழுத்துக்கூட்டலைக் கேட்க.' },
    { fr: 'Vous fermez à quelle heure ?', ta: 'கடை எத்தனை மணிக்கு மூடும் என்று கேட்க.' }
  ]
};

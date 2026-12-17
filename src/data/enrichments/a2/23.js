// Leçon A2-23 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "யாரோ", "ஏதோ", "யாரும் இல்லை", "எதுவும் இல்லை" என்று வினாச் சொல்லுடன் "-ஓ", "-உம்" சேர்த்து அமைக்கிறோம். பிரெஞ்சில் இவை தனிச் சொற்கள்: quelqu’un, quelque chose, personne, rien. எதிர்மறைச் (négation) சொற்களுடன் ne கட்டாயம்; பெயரடை (adjectif) சேர்க்கும்போது de தேவை: quelque chose de bon.',
    mistakes: [
      { wrong: 'quelque chose bon', right: 'quelque chose de bon', why: 'பெயரடைக்கு (adjectif) முன் de.' },
      { wrong: 'Personne est venu.', right: 'Personne n’est venu.', why: 'எழுவாயாக (sujet) வந்தாலும் ne தேவை.' },
      { wrong: 'Tout le monde sont là.', right: 'Tout le monde est là.', why: 'tout le monde ஒருமை வினை எடுக்கிறது.' }
    ],
    tip: '"Quelque chose à boire ?" (குடிக்க ஏதாவது?) போன்ற அமைப்பில் à + அடிப்படை வினை வருகிறது.'
  },
  objectives: [
    'quelqu’un, quelque chose, tout le monde, tout ஆகிய நேர்மறைப் பொதுப் பிரதிப்பெயர்களைப் (pronom) பயன்படுத்துதல்.',
    'ne … personne, ne … rien ஆகிய எதிர்மறை (négation) வடிவங்களை எழுவாயாகவும் (sujet) செயப்படுபொருளாகவும் (complément) பயன்படுத்துதல்.',
    'பெயரடையுடன் (adjectif) de (quelque chose de bon), அடிப்படை வினையுடன் à (quelque chose à manger) சேர்த்தல்.'
  ],
  details: [
    {
      title: 'நேர்மறைப் பொதுப் பிரதிப்பெயர்கள் (pronom)',
      ta: 'குறிப்பிட்ட ஒருவரைச் சொல்லாமல் "யாரோ ஒருவர்" என்பதற்கு quelqu’un; "ஏதோ ஒன்று" என்பதற்கு quelque chose; "எல்லோரும்" என்பதற்கு tout le monde; "எல்லாம்" என்பதற்கு tout. கேள்வியில் இவை "யாராவது", "ஏதாவது" என்ற பொருள் தருகின்றன: "Il y a quelqu’un ?" (யாராவது இருக்கிறீர்களா?). tout le monde பன்மைப் பொருள் கொண்டாலும் ஒருமை வினையுடன் வருகிறது; இது தமிழ் பேசுபவர்களுக்கு அடிக்கடி தவறாகிறது.'
    },
    {
      title: 'யாரும் இல்லை, எதுவும் இல்லை',
      ta: 'எதிர்மறையில் (négation) personne (யாரும் இல்லை), rien (எதுவும் இல்லை) ஆகியவை ne உடன் வருகின்றன; pas சேர்க்கக் கூடாது. செயப்படுபொருளாக (complément): "Je ne vois personne", "Il ne mange rien". எழுவாயாக (sujet) இருந்தால் வாக்கியத்தின் தொடக்கத்தில், பின்னால் ne: "Personne n’est venu" (யாரும் வரவில்லை), "Rien n’est impossible". குறுகிய பதிலாக தனியாகவும் வரலாம்: "Qui est là ? — Personne."'
    },
    {
      title: 'de, à சேர்த்தல்',
      ta: 'இந்தப் பிரதிப்பெயர்களுக்கு (pronom) ஒரு பெயரடை (adjectif) சேர்க்க வேண்டுமென்றால் இடையில் de வருகிறது, பெயரடை ஆண்பால் ஒருமையில்: "quelque chose de bon" (சுவையான ஏதோ), "quelqu’un de gentil", "rien de spécial" (சிறப்பாக ஒன்றும் இல்லை). ஒரு செயலின் நோக்கத்தைச் சொல்ல à + அடிப்படை வினை: "quelque chose à boire" (குடிக்க ஏதாவது), "rien à faire" (செய்ய ஒன்றும் இல்லை). இரண்டும் அன்றாடப் பேச்சில் மிகவும் அதிகம்.'
    }
  ],
  rules: [
    { fr: 'quelqu’un · quelque chose · tout le monde (+ verbe au singulier) · tout', ta: 'நேர்மறை' },
    { fr: 'ne … personne · ne … rien (sans pas)', ta: 'எதிர்மறை (செயப்படுபொருள் — complément)' },
    { fr: 'Personne ne… · Rien ne… (sujet)', ta: 'எதிர்மறை (எழுவாய் — sujet)' },
    { fr: 'quelque chose / rien / quelqu’un + de + adjectif · + à + infinitif', ta: 'de, à சேர்த்தல்' }
  ],
  formation: [
    { pattern: 'Il y a + quelqu’un / quelque chose + de + adjectif.', ta: 'Il y a quelque chose de bizarre.' },
    { pattern: 'Personne / Rien + ne + verbe.', ta: 'Personne ne répond.' }
  ],
  examples: [
    { fr: 'Quelqu’un a appelé pour toi.', ta: 'யாரோ உனக்காக அழைத்தார்கள்.' },
    { fr: 'Tu veux quelque chose à boire ?', ta: 'குடிக்க ஏதாவது வேண்டுமா?' },
    { fr: 'Tout le monde est arrivé ?', ta: 'எல்லோரும் வந்துவிட்டார்களா?' },
    { fr: 'Je ne connais personne dans ce quartier.', ta: 'இந்தப் பகுதியில் எனக்கு யாரையும் தெரியாது.' },
    { fr: 'Il n’y a rien dans le frigo.', ta: 'குளிர்சாதனப் பெட்டியில் எதுவும் இல்லை.' },
    { fr: 'Personne ne répond au téléphone.', ta: 'தொலைபேசியில் யாரும் பதில் சொல்லவில்லை.' },
    { fr: 'J’ai mangé quelque chose de très bon.', ta: 'மிகவும் சுவையான ஒன்றைச் சாப்பிட்டேன்.' },
    { fr: 'Quoi de neuf ? — Rien de spécial.', ta: 'என்ன புதிது? — சிறப்பாக ஒன்றும் இல்லை.' }
  ],
  comparison: {
    ta: 'நேர்மறை ↔ எதிர்மறை (négation) இணைகள்.',
    items: [
      { fr: 'quelqu’un ↔ ne … personne', ta: 'யாரோ ↔ யாரும் இல்லை' },
      { fr: 'quelque chose ↔ ne … rien', ta: 'ஏதோ ↔ எதுவும் இல்லை' },
      { fr: 'tout le monde est là', ta: 'எல்லோரும் இருக்கிறார்கள் (ஒருமை வினை)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Il y a ___ à la porte. (யாரோ)', options: ['quelqu’un', 'quelque chose', 'personne'], answer: 0, explanation: 'ஒரு நபர் → quelqu’un.' },
      { type: 'choice', prompt: 'Je ne vois ___ . (யாரும் இல்லை)', options: ['rien', 'personne', 'pas personne'], answer: 1, explanation: 'நபர், எதிர்மறை (négation) → ne … personne.' },
      { type: 'choice', prompt: 'Tout le monde ___ content.', options: ['sont', 'est', 'êtes'], answer: 1, explanation: 'tout le monde → ஒருமை வினை.' },
      { type: 'choice', prompt: 'quelque chose ___ intéressant', options: ['de', 'à', '—'], answer: 0, explanation: 'பெயரடைக்கு (adjectif) முன் de.' }
    ],
    medium: [
      { type: 'fill', prompt: '___ n’est venu à la réunion. (யாரும்)', answer: 'Personne', explanation: 'எழுவாய் (sujet) → Personne ne….' },
      { type: 'fill', prompt: 'Il n’y a ___ à manger. (எதுவும்)', answer: 'rien', explanation: 'பொருள், எதிர்மறை (négation) → rien.' },
      { type: 'fill', prompt: 'Tu as quelque chose ___ faire ce soir ?', answer: 'à', explanation: 'நோக்கம் → à + அடிப்படை வினை.' },
      { type: 'fill', prompt: 'C’est quelqu’un ___ très gentil.', answer: 'de', explanation: 'பெயரடைக்கு (adjectif) முன் de.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je ne vois pas personne.', answer: 'Je ne vois personne.', explanation: 'personne உடன் pas இல்லை.' },
      { type: 'fix', prompt: 'Rien est impossible.', answer: 'Rien n’est impossible.', explanation: 'எழுவாயாக (sujet) வந்தாலும் ne தேவை.' },
      { type: 'translate', prompt: 'எனக்கு இங்கே யாரையும் தெரியாது.', answer: 'Je ne connais personne ici.', explanation: 'சரியான வடிவம்: ne … personne.' },
      { type: 'translate', prompt: 'குடிக்க ஏதாவது வேண்டுமா?', answer: 'Tu veux quelque chose à boire ?', accept: ['Vous voulez quelque chose à boire ?'], explanation: 'quelque chose à + அடிப்படை வினை.' }
    ]
  },
  summary: [
    'quelqu’un, quelque chose, tout le monde (ஒருமை), tout.',
    'ne … personne, ne … rien ; Personne ne…, Rien ne….',
    'quelque chose de + பெயரடை (adjectif) ; quelque chose à + அடிப்படை வினை.'
  ],
  conversationTips: [
    { fr: 'Il y a quelqu’un ?', ta: 'யாராவது இருக்கிறீர்களா?' },
    { fr: 'Ce n’est rien, ne t’inquiète pas.', ta: 'ஒன்றுமில்லை, கவலைப்படாதே.' },
    { fr: 'De rien !', ta: 'பரவாயில்லை! (நன்றிக்குப் பதில்)' }
  ]
};

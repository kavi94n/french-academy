// Leçon A2-31 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் நோக்கம் "-க்க", "-வதற்காக" என்று வினையோடு சேர்கிறது: "வேலை செய்யப் பிரெஞ்சு கற்கிறேன்". பிரெஞ்சில் pour அல்லது afin de, அதன் பின் அடிப்படை வினை: pour travailler. pour-க்குப் பின் வினை எப்போதும் அடிப்படை வடிவில், இரண்டு வாக்கியங்களுக்கும் ஒரே எழுவாய் (sujet) இருக்கும்போது.',
    mistakes: [
      { wrong: 'J’apprends le français pour je travaille.', right: 'J’apprends le français pour travailler.', why: 'pour + அடிப்படை வினை.' },
      { wrong: 'afin travailler', right: 'afin de travailler', why: 'afin de, de கட்டாயம்.' },
      { wrong: 'Je vais à la pharmacie pour acheter de médicaments.', right: 'Je vais à la pharmacie pour acheter des médicaments.', why: 'பன்மைப் பொருள் → des.' }
    ],
    tip: 'எதிர்மறை (négation) நோக்கம்: pour ne pas + அடிப்படை வினை: "Je pars tôt pour ne pas être en retard."'
  },
  objectives: [
    'pour + அடிப்படை வினை கொண்டு நோக்கத்தைச் சொல்லுதல்.',
    'pour + பெயர்ச்சொல், afin de (முறைசார்) ஆகியவற்றைப் பயன்படுத்துதல்.',
    'pour ne pas கொண்டு எதிர்மறை (négation) நோக்கத்தைச் சொல்லுதல்.'
  ],
  details: [
    {
      title: 'pour + அடிப்படை வினை',
      ta: 'ஒரு செயலை ஏன் செய்கிறோம் என்ற நோக்கத்தைச் சொல்ல "pour", அதன் பின் அடிப்படை வினை: "J’apprends le français pour travailler en France". இரண்டு செயல்களையும் செய்பவர் ஒருவராகவே இருக்க வேண்டும். இது "Pourquoi ?" என்ற கேள்விக்கு நோக்கத்தைச் சொல்லும் பதிலாகவும் வரலாம்: "Pourquoi tu cours ? — Pour rester en forme". முந்தைய பாடத்தின் காரணச் சொற்களுடன் (பாடம் A2-30) இதை வேறுபடுத்துங்கள்: காரணம் பின்னோக்கி, நோக்கம் முன்னோக்கி.'
    },
    {
      title: 'pour + பெயர்ச்சொல், afin de',
      ta: 'pour ஒரு பெயர்ச்சொல்லுடனும் வரலாம்; அப்போது "யாருக்காக" அல்லது "எதற்காக" என்ற பொருள்: "C’est pour toi" (இது உனக்காக), "un rendez-vous pour un vaccin". "afin de" அதே பொருள் தருகிறது, ஆனால் மிக முறைசார்ந்தது: அலுவலகக் கடிதங்கள், மின்னஞ்சல்கள், படிவங்களில் வருகிறது: "Je vous écris afin de réserver une chambre". இதில் de கட்டாயம்; உயிரெழுத்துக்கு முன் d’ ஆகிறது.'
    },
    {
      title: 'எதிர்மறை (négation) நோக்கம்',
      ta: 'ஒரு விளைவைத் தவிர்க்கும் நோக்கத்தைச் சொல்ல ne, pas இரண்டும் அடிப்படை வினைக்கு முன், ஒன்றாக வருகின்றன: "pour ne pas", "afin de ne pas": "Je pars tôt pour ne pas être en retard" (தாமதம் ஆகாமல் இருக்கச் சீக்கிரம் கிளம்புகிறேன்). இந்த வரிசை பாடம் A2-24-இல் கற்ற அடிப்படை வினையின் எதிர்மறை (négation) விதியைப் பின்பற்றுகிறது. அன்றாட அறிவுரைகளில் இது மிகவும் அதிகம்.'
    }
  ],
  rules: [
    { fr: 'pour + infinitif (même sujet)', ta: 'நோக்கம்' },
    { fr: 'pour + nom / pronom : C’est pour toi.', ta: 'யாருக்காக, எதற்காக' },
    { fr: 'afin de / d’ + infinitif (formel)', ta: 'முறைசார்' },
    { fr: 'pour ne pas / afin de ne pas + infinitif', ta: 'எதிர்மறை (négation) நோக்கம்' }
  ],
  formation: [
    { pattern: 'action + pour + infinitif + complément', ta: 'Je cours pour rester en forme.' },
    { pattern: 'Je vous écris afin de + infinitif', ta: 'Je vous écris afin de prendre rendez-vous.' }
  ],
  examples: [
    { fr: 'J’apprends le français pour trouver un meilleur travail.', ta: 'நல்ல வேலை கிடைக்கப் பிரெஞ்சு கற்கிறேன்.' },
    { fr: 'Je vais à la pharmacie pour acheter des médicaments.', ta: 'மருந்து வாங்க மருந்தகத்துக்குப் போகிறேன்.' },
    { fr: 'Pourquoi tu économises ? — Pour aller au Sri Lanka.', ta: 'ஏன் பணம் சேமிக்கிறாய்? — இலங்கைக்குப் போவதற்காக.' },
    { fr: 'Ce cadeau, c’est pour ma mère.', ta: 'இந்தப் பரிசு என் அம்மாவுக்காக.' },
    { fr: 'Je vous écris afin de réserver une chambre.', ta: 'ஓர் அறையை முன்பதிவு செய்வதற்காக உங்களுக்கு எழுதுகிறேன்.' },
    { fr: 'Je pars tôt pour ne pas être en retard.', ta: 'தாமதம் ஆகாமல் இருக்கச் சீக்கிரம் கிளம்புகிறேன்.' },
    { fr: 'Il travaille la nuit pour gagner plus.', ta: 'அதிகம் சம்பாதிக்க அவன் இரவில் வேலை செய்கிறான்.' },
    { fr: 'J’ai pris rendez-vous pour un vaccin.', ta: 'தடுப்பூசிக்காக நேரம் பதிவு செய்தேன்.' }
  ],
  comparison: {
    ta: 'காரணம் ↔ நோக்கம்.',
    items: [
      { fr: 'Je travaille parce que j’ai besoin d’argent.', ta: 'காரணம் (இப்போதைய நிலை)' },
      { fr: 'Je travaille pour gagner de l’argent.', ta: 'நோக்கம் (எதிர்பார்க்கும் விளைவு)' },
      { fr: 'Je travaille afin de payer mes études.', ta: 'நோக்கம், முறைசார்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je cours ___ rester en forme.', options: ['pour', 'parce que', 'car'], answer: 0, explanation: 'நோக்கம் + அடிப்படை வினை → pour.' },
      { type: 'choice', prompt: 'C’est ___ toi.', options: ['pour', 'afin de', 'à cause'], answer: 0, explanation: 'யாருக்காக → pour.' },
      { type: 'choice', prompt: 'J’apprends le français pour ___ en France.', options: ['travaille', 'travailler', 'travaillé'], answer: 1, explanation: 'pour + அடிப்படை வினை.' },
      { type: 'choice', prompt: 'Je vous écris ___ réserver. (முறைசார்)', options: ['afin', 'afin de', 'pour de'], answer: 1, explanation: 'afin de, de கட்டாயம்.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Je pars tôt pour ne ___ être en retard.', answer: 'pas', explanation: 'pour ne pas + அடிப்படை வினை.' },
      { type: 'fill', prompt: 'Je vous contacte afin ___ obtenir un rendez-vous.', answer: 'd’', accept: ["d'"], explanation: 'உயிரெழுத்துக்கு முன் d’.' },
      { type: 'fill', prompt: 'Il économise ___ acheter une voiture.', answer: 'pour', explanation: 'நோக்கம் → pour.' },
      { type: 'fill', prompt: 'Je mets un manteau pour ne pas avoir ___ . (குளிர்)', answer: 'froid', explanation: 'சரியான வடிவம்: avoir froid.' }
    ],
    hard: [
      { type: 'fix', prompt: 'J’étudie pour je réussis.', answer: 'J’étudie pour réussir.', accept: ["J'étudie pour réussir."], explanation: 'pour + அடிப்படை வினை.' },
      { type: 'fix', prompt: 'Je pars tôt pour pas être en retard.', answer: 'Je pars tôt pour ne pas être en retard.', explanation: 'எழுத்தில் ne கட்டாயம்.' },
      { type: 'translate', prompt: 'மருந்து வாங்க மருந்தகத்துக்குப் போகிறேன்.', answer: 'Je vais à la pharmacie pour acheter des médicaments.', explanation: 'சரியான வடிவம்: pour + acheter.' },
      { type: 'translate', prompt: 'தாமதம் ஆகாமல் இருக்கச் சீக்கிரம் கிளம்புகிறேன்.', answer: 'Je pars tôt pour ne pas être en retard.', explanation: 'சரியான வடிவம்: pour ne pas + être.' }
    ]
  },
  summary: [
    'pour + அடிப்படை வினை (ஒரே எழுவாய் (sujet)).',
    'pour + பெயர்ச்சொல்; afin de + அடிப்படை வினை (முறைசார்).',
    'pour ne pas + அடிப்படை வினை.'
  ],
  conversationTips: [
    { fr: 'C’est pour quoi ? — C’est pour un renseignement.', ta: 'எதற்காக? — ஒரு தகவலுக்காக. (அலுவலகத்தில்)' },
    { fr: 'C’est pour offrir ?', ta: 'பரிசாகக் கொடுக்கவா? (கடையில்)' },
    { fr: 'Je suis là pour vous aider.', ta: 'உங்களுக்கு உதவவே இங்கே இருக்கிறேன்.' }
  ]
};

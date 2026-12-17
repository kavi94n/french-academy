// Leçon A1-53 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "மழை பெய்கிறது", "வெயில் அடிக்கிறது" என்று வானிலைக்குத் தனி எழுவாய் (sujet) உண்டு. பிரெஞ்சில் வானிலைக்கு யாரையும் குறிக்காத il என்ற வெற்று எழுவாய்: il pleut, il fait chaud, il y a du vent. இலங்கை, இந்தியாவை விடப் பிரான்ஸில் நான்கு பருவங்கள் தெளிவாக வேறுபடுகின்றன.',
    mistakes: [
      { wrong: 'C’est chaud aujourd’hui.', right: 'Il fait chaud aujourd’hui.', why: 'வானிலைக்கு il fait.' },
      { wrong: 'Il est pleut.', right: 'Il pleut.', why: 'pleuvoir தனி வினை; être தேவையில்லை.' },
      { wrong: 'en printemps', right: 'au printemps', why: 'வசந்த காலத்துக்கு மட்டும் au ; மற்றவற்றுக்கு en.' }
    ],
    tip: 'ஒவ்வொரு காலையும் சன்னலைப் பார்த்து வானிலையை ஒரு பிரெஞ்சு வாக்கியத்தில் சொல்லுங்கள்.'
  },
  objectives: [
    'வானிலையைக் கேட்டல், விவரித்தல் (Quel temps fait-il ? Il fait beau).',
    'il fait, il pleut / il neige, il y a du … ஆகிய மூன்று அமைப்புகளைப் பயன்படுத்துதல்.',
    'நான்கு பருவங்களையும் வெப்பநிலையையும் சொல்லுதல்.'
  ],
  details: [
    {
      title: 'il fait + பெயரடை (adjectif)',
      ta: 'வானிலையைக் கேட்க "Quel temps fait-il ?" அல்லது பேச்சில் "Il fait quel temps ?". பதிலில் பெரும்பாலும் il fait + பெயரடை (adjectif): நல்ல வானிலை, மோசமான வானிலை, வெப்பம், குளிர், மிதமான வெப்பம் (பிரெஞ்சு வடிவங்கள் விதிகள் பகுதியில்). இங்கே il யாரையும் குறிப்பதில்லை; faire என்ற வினை இங்கே "செய்தல்" என்ற பொருளில் இல்லை. வெப்பநிலைக்கும் இதே வடிவம்: "Il fait 25 degrés".'
    },
    {
      title: 'தனி வினைகளும் il y a-வும்',
      ta: 'மழை, பனி ஆகியவற்றுக்குத் தனி வினைகள் உள்ளன; அவை il உடன் மட்டுமே வருகின்றன: "Il pleut" (மழை பெய்கிறது), "Il neige" (பனி பெய்கிறது). காற்று, மேகம், வெயில், மூடுபனி, இடியுடன் கூடிய மழை ஆகியவற்றுக்கு il y a + du / des: "Il y a du vent", "Il y a des nuages". அண்மை எதிர்காலத்துடன்: "Il va pleuvoir" (மழை பெய்யப் போகிறது).'
    },
    {
      title: 'நான்கு பருவங்கள்',
      ta: 'பிரான்ஸில் நான்கு பருவங்கள்: வசந்தம் (மார்ச் முதல் ஜூன்), கோடை (ஜூன் முதல் செப்டம்பர்), இலையுதிர் காலம் (செப்டம்பர் முதல் டிசம்பர்), குளிர்காலம் (டிசம்பர் முதல் மார்ச்). "பருவத்தில்" என்று சொல்ல கோடை, இலையுதிர், குளிர் காலங்களுக்கு en, வசந்தத்துக்கு மட்டும் au. குளிர்காலத்தில் வெப்பநிலை பூஜ்ஜியத்துக்குக் கீழே போகலாம்: "Il fait moins deux".'
    }
  ],
  rules: [
    { fr: 'Il fait beau / mauvais / chaud / froid / doux.', ta: 'il fait + பெயரடை (adjectif)' },
    { fr: 'Il pleut. Il neige.', ta: 'மழை, பனி — தனி வினைகள்' },
    { fr: 'Il y a du vent / du soleil / du brouillard / des nuages / un orage.', ta: 'il y a + பெயர்ச்சொல்' },
    { fr: 'au printemps · en été · en automne · en hiver', ta: 'பருவங்கள்' }
  ],
  formation: [
    { pattern: 'Aujourd’hui, il fait + adjectif + et il y a + nom.', ta: 'Aujourd’hui, il fait froid et il y a du vent.' },
    { pattern: 'Il fait + nombre + degrés.', ta: 'Il fait dix degrés.' }
  ],
  examples: [
    { fr: 'Quel temps fait-il aujourd’hui ?', ta: 'இன்று வானிலை எப்படி இருக்கிறது?' },
    { fr: 'Il fait beau, il y a du soleil.', ta: 'வானிலை நன்றாக இருக்கிறது, வெயில் இருக்கிறது.' },
    { fr: 'Il fait très froid en hiver.', ta: 'குளிர்காலத்தில் மிகவும் குளிராக இருக்கும்.' },
    { fr: 'Il pleut, prends ton parapluie !', ta: 'மழை பெய்கிறது, குடையை எடுத்துக்கொள்!' },
    { fr: 'Il y a du vent et des nuages.', ta: 'காற்றும் மேகமும் இருக்கின்றன.' },
    { fr: 'Au Sri Lanka, il fait chaud toute l’année.', ta: 'இலங்கையில் ஆண்டு முழுவதும் வெப்பமாக இருக்கும்.' },
    { fr: 'Demain, il va neiger.', ta: 'நாளை பனி பெய்யப் போகிறது.' },
    { fr: 'Il fait trente degrés à Chennai.', ta: 'சென்னையில் முப்பது டிகிரி வெப்பம்.' }
  ],
  comparison: {
    ta: 'வானிலைக்கு மூன்று அமைப்புகள்.',
    items: [
      { fr: 'Il fait chaud.', ta: 'வெப்பமாக இருக்கிறது (il fait)' },
      { fr: 'Il pleut.', ta: 'மழை பெய்கிறது (தனி வினை)' },
      { fr: 'Il y a du vent.', ta: 'காற்று வீசுகிறது (il y a)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Il ___ beau.', options: ['est', 'fait', 'a'], answer: 1, explanation: 'வானிலை → il fait.' },
      { type: 'choice', prompt: 'Il ___ . Prends ton parapluie.', options: ['pleut', 'fait pluie', 'est pluie'], answer: 0, explanation: 'மழை = il pleut.' },
      { type: 'choice', prompt: 'Il y a ___ vent.', options: ['du', 'de la', 'le'], answer: 0, explanation: 'vent ஆண்பால் → du.' },
      { type: 'choice', prompt: '___ printemps, il fait doux.', options: ['En', 'Au', 'À la'], answer: 1, explanation: 'வசந்தம் → au printemps.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Quel temps ___ -il ?', answer: 'fait', explanation: 'வானிலை கேட்க: Quel temps fait-il ?' },
      { type: 'fill', prompt: '___ hiver, il neige parfois.', answer: 'En', explanation: 'குளிர்காலம் → en hiver.' },
      { type: 'fill', prompt: 'Il y a ___ nuages.', answer: 'des', explanation: 'பன்மை → des.' },
      { type: 'fill', prompt: 'Demain, il va ___ . (பனி)', answer: 'neiger', explanation: 'aller + அடிப்படை வினை neiger.' }
    ],
    hard: [
      { type: 'fix', prompt: 'C’est froid aujourd’hui.', answer: 'Il fait froid aujourd’hui.', explanation: 'வானிலைக்கு il fait.' },
      { type: 'fix', prompt: 'Il est pleut.', answer: 'Il pleut.', explanation: 'pleuvoir தனி வினை.' },
      { type: 'translate', prompt: 'இன்று வெப்பமாக இருக்கிறது.', answer: 'Aujourd’hui, il fait chaud.', accept: ['Il fait chaud aujourd’hui.', "Il fait chaud aujourd'hui."], explanation: 'வெப்பம் = il fait chaud.' },
      { type: 'translate', prompt: 'கோடையில் வெயில் இருக்கும்.', answer: 'En été, il y a du soleil.', accept: ['Il y a du soleil en été.'], explanation: 'கோடையில் = en été ; வெயில் = il y a du soleil.' }
    ]
  },
  summary: [
    'Quel temps fait-il ? — Il fait beau / chaud / froid.',
    'Il pleut, il neige ; il y a du vent, du soleil, des nuages.',
    'au printemps, en été, en automne, en hiver.'
  ],
  conversationTips: [
    { fr: 'Quel beau temps !', ta: 'எவ்வளவு அழகான வானிலை!' },
    { fr: 'Il fait un froid de canard !', ta: 'கடும் குளிர்! (பேச்சு வழக்கு)' },
    { fr: 'Couvre-toi bien, il fait froid.', ta: 'குளிராக இருக்கிறது, நன்றாகப் போர்த்திக்கொள்.' }
  ]
};

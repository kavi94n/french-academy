// Leçon A1-23 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "இந்த", "அந்த" எப்போதும் ஒரே வடிவம். பிரெஞ்சில் சுட்டுச் சொல் பெயர்ச்சொல்லின் பால், எண்ணுக்கு ஏற்ப மாறுகிறது: ce, cet, cette, ces. "இந்த", "அந்த" வேறுபாடு பொதுவாகச் சொல்லப்படுவதில்லை; தேவைப்பட்டால் -ci, -là சேர்க்கப்படுகிறது.',
    mistakes: [
      { wrong: 'ce homme', right: 'cet homme', why: 'உயிரெழுத்து அல்லது ஒலிக்காத h-க்கு முன் ஆண்பாலில் cet.' },
      { wrong: 'cette livre', right: 'ce livre', why: 'livre ஆண்பால் → ce.' },
      { wrong: 'cettes maisons', right: 'ces maisons', why: 'பன்மைக்கு ஒரே வடிவம்: ces.' }
    ],
    tip: 'cet, cette இரண்டும் ஒரே மாதிரி ஒலிக்கின்றன; எழுதும்போது மட்டும் பாலைக் கவனியுங்கள்.'
  },
  objectives: [
    'சுட்டுப் பெயரடைகளை (ce, cet, cette, ces) சரியாகப் பயன்படுத்துதல்.',
    'உயிரெழுத்துக்கு முன் cet பயன்படுத்துதல்.',
    'நேரத்தைக் குறிக்கும் தொடர்களைச் சொல்லுதல் (ce matin, cette semaine).'
  ],
  details: [
    {
      title: 'நான்கு வடிவங்கள்',
      ta: 'ஒரு பொருளைச் சுட்டிக் காட்ட பிரெஞ்சில் நான்கு வடிவங்கள் உள்ளன. ஆண்பால் ஒருமைக்கு ce, பெண்பால் ஒருமைக்கு cette, பன்மைக்கு (ஆண்பால், பெண்பால் இரண்டுக்கும்) ces. ஆண்பால் சொல் உயிரெழுத்தில் அல்லது ஒலிக்காத h-இல் தொடங்கினால் cet: cet ami, cet hôtel. கடையில் பொருளைக் காட்டி வாங்கும்போது இந்தச் சொற்கள் மிகவும் பயனுள்ளவை.'
    },
    {
      title: 'இந்த அல்லது அந்த?',
      ta: 'பிரெஞ்சில் ce என்பது "இந்த" என்றும் "அந்த" என்றும் பொருள் தரலாம்; சூழல் பொருளைத் தெளிவாக்குகிறது. இரண்டு பொருட்களை வேறுபடுத்திக் காட்ட வேண்டுமென்றால் பெயர்ச்சொல்லுக்குப் பின் -ci (அருகில் உள்ளது) அல்லது -là (தொலைவில் உள்ளது) சேர்க்கலாம்: ce livre-ci (இந்தப் புத்தகம்), ce livre-là (அந்தப் புத்தகம்). அன்றாடப் பேச்சில் -là அதிகம் கேட்கும்.'
    },
    {
      title: 'நேரத்தைக் குறிக்கும் தொடர்கள்',
      ta: 'சுட்டுச் சொற்கள் நேரத்தைக் குறிக்கவும் பயன்படுகின்றன; அப்போது "இன்று" அல்லது "இந்த" என்ற பொருள் வருகிறது: ce matin (இன்று காலை), cet après-midi (இன்று பிற்பகல்), ce soir (இன்று மாலை), cette semaine (இந்த வாரம்), cette année (இந்த ஆண்டு). இவற்றுடன் முன்னிடைச்சொல் (préposition) தேவையில்லை: "Je travaille ce soir".'
    }
  ],
  rules: [
    { fr: 'ce + nom masculin : ce livre', ta: 'ஆண்பால் ஒருமை' },
    { fr: 'cet + nom masculin (voyelle ou h muet) : cet homme', ta: 'உயிரெழுத்துக்கு முன் ஆண்பால்' },
    { fr: 'cette + nom féminin : cette maison', ta: 'பெண்பால் ஒருமை' },
    { fr: 'ces + nom pluriel : ces enfants', ta: 'பன்மை' }
  ],
  formation: [
    { pattern: 'démonstratif + nom', ta: 'cette robe, ces chaussures' },
    { pattern: 'démonstratif + nom + -ci / -là', ta: 'ce pull-ci ou ce pull-là ?' }
  ],
  examples: [
    { fr: 'Ce livre est très intéressant.', ta: 'இந்தப் புத்தகம் மிகவும் சுவாரஸ்யமானது.' },
    { fr: 'Cet homme est mon voisin.', ta: 'இந்த மனிதர் என் அண்டை வீட்டுக்காரர்.' },
    { fr: 'J’aime beaucoup cette chanson.', ta: 'எனக்கு இந்தப் பாடல் மிகவும் பிடிக்கும்.' },
    { fr: 'Ces enfants jouent dans le parc.', ta: 'இந்தக் குழந்தைகள் பூங்காவில் விளையாடுகிறார்கள்.' },
    { fr: 'Je voudrais ce gâteau-là, s’il vous plaît.', ta: 'எனக்கு அந்தக் கேக் வேண்டும், தயவுசெய்து.' },
    { fr: 'Cet hôtel est près de la gare.', ta: 'இந்த விடுதி ரயில் நிலையத்துக்கு அருகில் இருக்கிறது.' },
    { fr: 'Il fait froid ce matin.', ta: 'இன்று காலை குளிராக இருக்கிறது.' },
    { fr: 'Cette année, je passe le DELF.', ta: 'இந்த ஆண்டு நான் DELF தேர்வு எழுதுகிறேன்.' }
  ],
  comparison: {
    ta: 'தமிழ்: "இந்த" மாறுவதில்லை. பிரெஞ்சு: பெயர்ச்சொல்லுக்கு ஏற்ப நான்கு வடிவங்கள்.',
    items: [
      { fr: 'ce stylo', ta: 'இந்தப் பேனா (ஆண்பால்)' },
      { fr: 'cette table', ta: 'இந்த மேசை (பெண்பால்)' },
      { fr: 'ces chaises', ta: 'இந்த நாற்காலிகள் (பன்மை)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '___ maison', options: ['ce', 'cet', 'cette'], answer: 2, explanation: 'maison பெண்பால் → cette.' },
      { type: 'choice', prompt: '___ arbre', options: ['ce', 'cet', 'cette'], answer: 1, explanation: 'ஆண்பால், உயிரெழுத்து → cet.' },
      { type: 'choice', prompt: '___ chaussures', options: ['ces', 'cette', 'ce'], answer: 0, explanation: 'பன்மை → ces.' },
      { type: 'choice', prompt: '___ stylo', options: ['ce', 'cette', 'ces'], answer: 0, explanation: 'stylo ஆண்பால் → ce.' }
    ],
    medium: [
      { type: 'fill', prompt: '___ homme est grand.', answer: 'Cet', explanation: 'ஒலிக்காத h → cet.' },
      { type: 'fill', prompt: 'Je travaille ___ soir.', answer: 'ce', explanation: 'soir ஆண்பால் → ce soir (இன்று மாலை).' },
      { type: 'fill', prompt: '___ semaine, je suis en vacances.', answer: 'Cette', explanation: 'semaine பெண்பால் → cette.' },
      { type: 'fill', prompt: 'Tu aimes ___ fleurs ?', answer: 'ces', explanation: 'பன்மை → ces.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Ce école est grande.', answer: 'Cette école est grande.', explanation: 'école பெண்பால் → cette.' },
      { type: 'fix', prompt: 'Ce ami est gentil.', answer: 'Cet ami est gentil.', explanation: 'உயிரெழுத்துக்கு முன் ஆண்பால் → cet.' },
      { type: 'translate', prompt: 'இந்த உடை அழகாக இருக்கிறது.', answer: 'Cette robe est belle.', explanation: 'robe பெண்பால் → cette ; belle.' },
      { type: 'translate', prompt: 'இன்று காலை நான் வேலை செய்கிறேன்.', answer: 'Je travaille ce matin.', accept: ['Ce matin, je travaille.'], explanation: 'இன்று காலை = ce matin.' }
    ]
  },
  summary: [
    'ce (ஆண்பால்), cet (ஆண்பால், உயிரெழுத்துக்கு முன்), cette (பெண்பால்), ces (பன்மை).',
    'தேவைப்பட்டால் -ci (இந்த), -là (அந்த).',
    'ce matin, ce soir, cette semaine, cette année = இன்று / இந்த.'
  ],
  conversationTips: [
    { fr: 'Combien coûte ce pull ?', ta: 'கடையில் விலை கேட்க.' },
    { fr: 'Je préfère ce sac-là.', ta: 'இரண்டு பொருட்களில் ஒன்றைத் தேர்ந்தெடுக்க.' },
    { fr: 'Tu es libre ce week-end ?', ta: 'இந்த வார இறுதியில் நேரம் இருக்கிறதா என்று கேட்க.' }
  ]
};

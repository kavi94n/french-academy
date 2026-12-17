// Leçon A2-15 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  objectives: [
    'qui, que (qu’), où ஆகிய தொடர்புப் பிரதிப்பெயர்களைக் (pronom) கொண்டு இரண்டு வாக்கியங்களை இணைத்தல்.',
    'qui (எழுவாய் — sujet), que (செயப்படுபொருள் — complément) வேறுபாட்டை அடையாளம் காணுதல்.',
    'où கொண்டு இடத்தையும் காலத்தையும் குறித்தல் (la ville où…, le jour où…).'
  ],
  details: [
    {
      title: 'இரண்டு வாக்கியங்களை இணைத்தல்',
      ta: 'ஒரே பெயர்ச்சொல்லைப் பற்றி இரண்டு தகவல்கள் சொல்லும்போது, இரண்டாவது வாக்கியத்தை ஒரு தொடர்புப் பிரதிப்பெயரால் (pronom) இணைக்கலாம். தமிழில் "நான் படித்த புத்தகம்" என்று விவரிக்கும் பகுதி பெயர்ச்சொல்லுக்கு முன் வருகிறது; பிரெஞ்சில் பெயர்ச்சொல் முதலில், பிறகு qui, que அல்லது où, பிறகு விவரிக்கும் பகுதி: "le livre que j’ai lu". இது தமிழ் வரிசைக்கு நேர்மாறு; தொடக்கத்தில் கவனம் தேவை.'
    },
    {
      title: 'qui அல்லது que?',
      ta: 'தேர்வு செய்ய, தொடர்புப் பிரதிப்பெயருக்குப் (pronom) பின் என்ன வருகிறது என்று பாருங்கள். உடனே ஒரு வினை வந்தால் qui; அப்போது பெயர்ச்சொல்லே அந்த வினையைச் செய்கிறது: "un ami qui parle tamoul" (தமிழ் பேசும் நண்பர்). ஓர் எழுவாயும் (sujet) வினையும் வந்தால் que; அப்போது பெயர்ச்சொல் அந்தச் செயலைப் பெறுகிறது: "le plat que ma mère prépare" (என் அம்மா சமைக்கும் உணவு). que உயிரெழுத்துக்கு முன் qu’ ஆகிறது; qui ஒருபோதும் சுருங்குவதில்லை.'
    },
    {
      title: 'où: இடமும் காலமும்',
      ta: 'ஓர் இடத்தை விவரிக்க où: "la ville où je suis né" (நான் பிறந்த ஊர்), "le magasin où je travaille". பிரெஞ்சில் où காலத்தையும் குறிக்கிறது, இது தமிழ் பேசுபவர்களுக்கு வியப்பாக இருக்கலாம்: "le jour où je suis arrivé en France" (நான் பிரான்ஸுக்கு வந்த நாள்), "l’année où mon fils est né". இந்தச் சூழல்களில் quand பயன்படுத்தக் கூடாது.'
    }
  ],
  rules: [
    { fr: 'nom + qui + verbe : le bus qui va à Paris', ta: 'qui = எழுவாய் (sujet)' },
    { fr: 'nom + que / qu’ + sujet + verbe : le film que j’aime', ta: 'que = செயப்படுபொருள் (complément)' },
    { fr: 'nom de lieu ou de temps + où : la rue où j’habite, le jour où…', ta: 'où = இடம், காலம்' },
    { fr: 'que → qu’ devant voyelle ; qui ne s’élide jamais', ta: 'சுருக்கம்' }
  ],
  formation: [
    { pattern: 'J’ai un ami. Il habite à Lyon. → J’ai un ami qui habite à Lyon.', ta: 'qui கொண்டு இணைத்தல்' },
    { pattern: 'C’est la voiture. Je l’ai achetée. → C’est la voiture que j’ai achetée.', ta: 'que கொண்டு இணைத்தல்' }
  ],
  examples: [
    { fr: 'J’ai une collègue qui parle cinq langues.', ta: 'ஐந்து மொழிகள் பேசும் ஒரு சக ஊழியர் எனக்கு இருக்கிறார்.' },
    { fr: 'Le bus qui va à la gare passe toutes les dix minutes.', ta: 'ரயில் நிலையத்துக்குப் போகும் பேருந்து பத்து நிமிடத்துக்கு ஒருமுறை வருகிறது.' },
    { fr: 'Le sari que ma mère porte est très beau.', ta: 'என் அம்மா அணிந்திருக்கும் புடவை மிக அழகானது.' },
    { fr: 'C’est le film qu’on a vu hier.', ta: 'நேற்று நாம் பார்த்த படம் இதுதான்.' },
    { fr: 'Jaffna est la ville où je suis né.', ta: 'யாழ்ப்பாணம் நான் பிறந்த ஊர்.' },
    { fr: 'Je me souviens du jour où je suis arrivé à Paris.', ta: 'நான் பாரிஸுக்கு வந்த நாள் எனக்கு நினைவிருக்கிறது.' },
    { fr: 'Le restaurant où nous mangeons est près de la gare.', ta: 'நாங்கள் சாப்பிடும் உணவகம் ரயில் நிலையத்துக்கு அருகில் இருக்கிறது.' },
    { fr: 'Les documents que vous demandez sont dans ce dossier.', ta: 'நீங்கள் கேட்கும் ஆவணங்கள் இந்தக் கோப்பில் இருக்கின்றன.' }
  ],
  comparison: {
    ta: 'தமிழ்: விவரிப்பு + பெயர்ச்சொல். பிரெஞ்சு: பெயர்ச்சொல் + qui / que / où + விவரிப்பு.',
    items: [
      { fr: 'l’homme qui travaille ici', ta: 'இங்கே வேலை செய்யும் மனிதர்' },
      { fr: 'le livre que je lis', ta: 'நான் படிக்கும் புத்தகம்' },
      { fr: 'la maison où j’habite', ta: 'நான் வசிக்கும் வீடு' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'J’ai un voisin ___ joue du violon.', options: ['qui', 'que', 'où'], answer: 0, explanation: 'பின்னால் வினை → qui.' },
      { type: 'choice', prompt: 'Le gâteau ___ tu as fait est délicieux.', options: ['qui', 'que', 'où'], answer: 1, explanation: 'பின்னால் எழுவாய் (sujet) + வினை → que.' },
      { type: 'choice', prompt: 'La ville ___ j’habite est petite.', options: ['qui', 'que', 'où'], answer: 2, explanation: 'இடம் → où.' },
      { type: 'choice', prompt: 'Le jour ___ je suis arrivé, il pleuvait.', options: ['quand', 'où', 'que'], answer: 1, explanation: 'காலத்துக்கும் où.' }
    ],
    medium: [
      { type: 'fill', prompt: 'C’est le film ___ on a regardé hier.', answer: 'qu’', accept: ["qu'", 'que'], explanation: 'que, உயிரெழுத்துக்கு முன் qu’.' },
      { type: 'fill', prompt: 'La femme ___ parle est ma tante.', answer: 'qui', explanation: 'பின்னால் வினை → qui.' },
      { type: 'fill', prompt: 'Le magasin ___ je travaille ferme à 20 h.', answer: 'où', explanation: 'இடம் → où.' },
      { type: 'fill', prompt: 'Les fruits ___ j’achète sont frais.', answer: 'que', explanation: 'பின்னால் எழுவாய் (sujet) + வினை → que.' }
    ],
    hard: [
      { type: 'fix', prompt: 'C’est la voiture qui j’ai achetée.', answer: 'C’est la voiture que j’ai achetée.', explanation: 'பின்னால் எழுவாய் (sujet) → que.' },
      { type: 'fix', prompt: 'L’année quand je suis né, il y avait la guerre.', answer: 'L’année où je suis né, il y avait la guerre.', explanation: 'காலத்துக்கு où.' },
      { type: 'translate', prompt: 'தமிழ் பேசும் ஒரு மருத்துவரை எனக்குத் தெரியும்.', answer: 'Je connais un médecin qui parle tamoul.', explanation: 'பின்னால் வினை → qui.' },
      { type: 'translate', prompt: 'நான் வசிக்கும் வீடு பெரியது.', answer: 'La maison où j’habite est grande.', accept: ["La maison où j'habite est grande."], explanation: 'இடம் → où.' }
    ]
  },
  summary: [
    'qui + வினை (பெயர்ச்சொல் செய்கிறது) ; que + எழுவாய் (sujet) + வினை (பெயர்ச்சொல் பெறுகிறது).',
    'où = இடம் அல்லது காலம் (le jour où…).',
    'பிரெஞ்சு வரிசை: பெயர்ச்சொல் + qui / que / où + விவரிப்பு.'
  ],
  conversationTips: [
    { fr: 'C’est la personne qui m’a aidé.', ta: 'எனக்கு உதவியவர் இவர்தான்.' },
    { fr: 'Vous avez le document que je vous ai envoyé ?', ta: 'நான் அனுப்பிய ஆவணம் கிடைத்ததா?' },
    { fr: 'Tu connais un endroit où on peut manger tamoul ?', ta: 'தமிழ் உணவு கிடைக்கும் இடம் தெரியுமா?' }
  ]
};

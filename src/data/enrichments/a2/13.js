// Leçon A2-13 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "கொஞ்சம் நேரம்", "கொஞ்சமே நேரம்" என்ற நுணுக்கம் தொனியால் வருகிறது. பிரெஞ்சில் un peu de (கொஞ்சம் இருக்கிறது, நேர்மறை) / peu de (மிகக் குறைவு, போதாது) என்று சொல் வேறுபாட்டால் வருகிறது. அளவுச் சொற்கள் வினையுடன் நேரடியாகவும் வரலாம்: Il travaille beaucoup.',
    mistakes: [
      { wrong: 'J’ai beaucoup des amis.', right: 'J’ai beaucoup d’amis.', why: 'அளவுக்குப் பின் de (d’) மட்டும்.' },
      { wrong: 'J’ai peu de temps, on peut prendre un café. (கொஞ்சம் நேரம் இருக்கிறது என்ற பொருளில்)', right: 'J’ai un peu de temps, on peut prendre un café.', why: 'கொஞ்சம் இருக்கிறது = un peu de ; peu de = போதாது.' },
      { wrong: 'Il travaille beaucoup de.', right: 'Il travaille beaucoup.', why: 'வினையுடன் de இல்லை.' }
    ],
    tip: 'peu de, un peu de வேறுபாட்டை நினைவில் வைக்க: un இருந்தால் "ஒரு சிறிய அளவு இருக்கிறது", un இல்லாவிட்டால் "போதவில்லை".'
  },
  objectives: [
    'beaucoup de, peu de, un peu de, assez de, trop de, plus de ஆகியவற்றைப் பயன்படுத்துதல்.',
    'peu de (போதாது), un peu de (கொஞ்சம் இருக்கிறது) வேறுபாட்டைப் புரிந்துகொள்ளுதல்.',
    'அளவுச் சொற்களை வினையுடன் பயன்படுத்துதல் (Il mange trop).'
  ],
  details: [
    {
      title: 'அளவுச் சொல் + de + பெயர்ச்சொல்',
      ta: 'A1 நிலையில் (பாடம் A1-30) அளவுச் சொல்லுக்குப் பின் de மட்டும் வருவதைக் கற்றோம். A2 நிலையில் அளவுச் சொற்கள் விரிவடைகின்றன: நிறைய, குறைவாக, கொஞ்சம், போதுமான, அளவுக்கு அதிகம், மேலும் அதிகம், குறைவாக (பிரெஞ்சு வடிவங்கள் விதிகள் பகுதியில்). எல்லாவற்றுக்கும் பின் de, உயிரெழுத்துக்கு முன் d’, article இல்லாமல்: "beaucoup d’argent", "trop de bruit". எண்ணக்கூடியவை பன்மையில்.'
    },
    {
      title: 'peu de அல்லது un peu de?',
      ta: 'இந்த இரண்டும் ஒலியில் நெருக்கமானவை, ஆனால் பொருளில் எதிரானவை. un peu de = ஒரு சிறிய அளவு இருக்கிறது, நேர்மறைத் தொனி: "J’ai un peu de temps" (கொஞ்சம் நேரம் இருக்கிறது, உதவ முடியும்). peu de = மிகக் குறைவு, போதாது, எதிர்மறைத் தொனி: "J’ai peu de temps" (நேரமே இல்லை). எண்ணக்கூடியவற்றுக்கு un peu de பதிலாக quelques: "quelques amis" (சில நண்பர்கள்).'
    },
    {
      title: 'வினையுடன் அளவுச் சொற்கள்',
      ta: 'அளவுச் சொற்கள் பெயர்ச்சொல் இல்லாமல் வினையுடனும் வருகின்றன; அப்போது de இல்லை, வினைக்கு உடனே பின்னால் வருகின்றன: "Il travaille beaucoup" (அவன் நிறைய வேலை செய்கிறான்), "Tu manges trop !" (நீ அளவுக்கு அதிகமாகச் சாப்பிடுகிறாய்!), "Je ne dors pas assez" (நான் போதுமான அளவு தூங்குவதில்லை). மருத்துவர் அறிவுரைகளில் இவை அடிக்கடி வருகின்றன.'
    }
  ],
  rules: [
    { fr: 'beaucoup de · peu de · un peu de · assez de · trop de · plus de · moins de', ta: 'அளவுச் சொற்கள்' },
    { fr: 'un peu de (positif) ≠ peu de (insuffisant)', ta: 'கொஞ்சம் இருக்கிறது ≠ போதாது' },
    { fr: 'quelques + nom pluriel : quelques amis', ta: 'எண்ணக்கூடியவை: சில' },
    { fr: 'verbe + beaucoup / trop / assez / peu', ta: 'வினையுடன், de இல்லாமல்' }
  ],
  formation: [
    { pattern: 'sujet + avoir + quantité + de + nom', ta: 'J’ai trop de travail.' },
    { pattern: 'sujet + verbe + quantité', ta: 'Elle parle beaucoup.' }
  ],
  examples: [
    { fr: 'J’ai beaucoup de travail cette semaine.', ta: 'இந்த வாரம் எனக்கு நிறைய வேலை இருக்கிறது.' },
    { fr: 'Il y a peu de gens dans le métro le dimanche.', ta: 'ஞாயிறன்று மெட்ரோவில் மிகக் குறைவான மக்களே இருக்கிறார்கள்.' },
    { fr: 'Tu as un peu de temps ? Je voudrais te parler.', ta: 'உனக்குக் கொஞ்சம் நேரம் இருக்கிறதா? உன்னிடம் பேச வேண்டும்.' },
    { fr: 'On a assez d’argent pour les vacances ?', ta: 'விடுமுறைக்குப் போதுமான பணம் இருக்கிறதா?' },
    { fr: 'Il y a trop de bruit dans ce café.', ta: 'இந்த உணவகத்தில் அளவுக்கு அதிகமாகச் சத்தம் இருக்கிறது.' },
    { fr: 'Le médecin dit : mangez moins de sucre.', ta: 'மருத்துவர் சொல்கிறார்: சர்க்கரையைக் குறைவாகச் சாப்பிடுங்கள்.' },
    { fr: 'J’ai invité quelques amis samedi.', ta: 'சனிக்கிழமை சில நண்பர்களை அழைத்திருக்கிறேன்.' },
    { fr: 'Mon fils dort trop et ne travaille pas assez.', ta: 'என் மகன் அளவுக்கு அதிகமாகத் தூங்குகிறான், போதுமான அளவு படிப்பதில்லை.' }
  ],
  comparison: {
    ta: 'ஒரு சிறிய சொல் (un), பெரிய வேறுபாடு.',
    items: [
      { fr: 'J’ai un peu d’argent.', ta: 'என்னிடம் கொஞ்சம் பணம் இருக்கிறது (போதும்)' },
      { fr: 'J’ai peu d’argent.', ta: 'என்னிடம் பணமே இல்லை (போதாது)' },
      { fr: 'J’ai quelques euros.', ta: 'என்னிடம் சில யூரோக்கள் இருக்கின்றன' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Il y a beaucoup ___ voitures.', options: ['des', 'de', 'les'], answer: 1, explanation: 'அளவுக்குப் பின் de.' },
      { type: 'choice', prompt: 'J’ai ___ temps, je peux t’aider.', options: ['peu de', 'un peu de', 'trop de'], answer: 1, explanation: 'கொஞ்சம் இருக்கிறது, உதவ முடியும் → un peu de.' },
      { type: 'choice', prompt: 'Tu manges ___ !', options: ['trop', 'trop de', 'de trop de'], answer: 0, explanation: 'வினையுடன் de இல்லை.' },
      { type: 'choice', prompt: 'J’ai ___ amis à Paris. (சில)', options: ['quelques', 'un peu de', 'peu des'], answer: 0, explanation: 'எண்ணக்கூடியவை → quelques.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Il y a trop ___ bruit.', answer: 'de', explanation: 'சரியான வடிவம்: trop de.' },
      { type: 'fill', prompt: 'Nous avons assez ___ argent.', answer: 'd’', accept: ["d'"], explanation: 'உயிரெழுத்துக்கு முன் d’.' },
      { type: 'fill', prompt: 'Mangez ___ de sel ! (குறைவாக)', answer: 'moins', explanation: 'குறைவாக = moins de.' },
      { type: 'fill', prompt: 'Elle travaille ___ . (நிறைய)', answer: 'beaucoup', explanation: 'வினையுடன் beaucoup.' }
    ],
    hard: [
      { type: 'fix', prompt: 'J’ai beaucoup des problèmes.', answer: 'J’ai beaucoup de problèmes.', explanation: 'அளவுக்குப் பின் de.' },
      { type: 'fix', prompt: 'Il dort beaucoup de.', answer: 'Il dort beaucoup.', explanation: 'வினையுடன் de இல்லை.' },
      { type: 'translate', prompt: 'எனக்கு நேரமே இல்லை.', answer: 'J’ai peu de temps.', accept: ["J'ai peu de temps.", 'Je n’ai pas de temps.', 'Je n’ai pas le temps.'], explanation: 'போதாது → peu de.' },
      { type: 'translate', prompt: 'இங்கே அளவுக்கு அதிகமாகக் கூட்டம் இருக்கிறது.', answer: 'Il y a trop de monde ici.', explanation: 'சரியான வடிவம்: trop de monde.' }
    ]
  },
  summary: [
    'beaucoup de, peu de, un peu de, assez de, trop de, plus de, moins de + பெயர்ச்சொல்.',
    'un peu de = கொஞ்சம் இருக்கிறது ; peu de = போதாது ; quelques = சில.',
    'வினையுடன் de இல்லாமல்: il travaille beaucoup.'
  ],
  conversationTips: [
    { fr: 'Ça fait trop !', ta: 'இது அளவுக்கு அதிகம் (விலை, அளவு).' },
    { fr: 'Vous avez un peu de temps ?', ta: 'கொஞ்சம் நேரம் இருக்கிறதா என்று மரியாதையாகக் கேட்க.' },
    { fr: 'Merci beaucoup !', ta: 'மிக்க நன்றி!' }
  ]
};

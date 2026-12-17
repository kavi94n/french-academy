// Leçon A2-30 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் காரணம் "-ஆல்", "-ஆனதால்", "ஏனென்றால்" என்று காட்டப்படுகிறது. பிரெஞ்சில் காரணம் ஒரு வாக்கியமா பெயர்ச்சொல்லா என்பதைப் பொறுத்துச் சொல் மாறுகிறது: parce que + வாக்கியம், à cause de + பெயர்ச்சொல். பெயர்ச்சொல்லுடன் நல்ல விளைவுக்கு grâce à, கெட்ட விளைவுக்கு à cause de.',
    mistakes: [
      { wrong: 'parce que la pluie', right: 'à cause de la pluie', why: 'பெயர்ச்சொல் → à cause de.' },
      { wrong: 'J’ai réussi à cause de toi.', right: 'J’ai réussi grâce à toi.', why: 'நல்ல விளைவு → grâce à.' },
      { wrong: 'Car je suis malade, je reste ici.', right: 'Comme je suis malade, je reste ici.', why: 'car தொடக்கத்தில் வராது; comme வரலாம்.' }
    ],
    tip: 'à cause de + le → à cause du; grâce à + le → grâce au: "à cause du bruit", "grâce au médecin".'
  },
  objectives: [
    'parce que, car, comme கொண்டு ஒரு வாக்கியத்தால் காரணம் சொல்லுதல்.',
    'à cause de (கெட்ட விளைவு), grâce à (நல்ல விளைவு) கொண்டு பெயர்ச்சொல்லால் காரணம் சொல்லுதல்.',
    'Pourquoi ? என்ற கேள்விக்குப் பதில் சொல்லுதல்.'
  ],
  details: [
    {
      title: 'வாக்கியத்தால் காரணம்',
      ta: '"Pourquoi ?" (ஏன்?) என்ற கேள்விக்கு மிகப் பொதுவான பதில் "parce que", அதன் பின் ஒரு முழு வாக்கியம்: "Parce que j’ai raté le bus". உயிரெழுத்துக்கு முன் parce qu’ ஆகிறது. "car" அதே பொருள் தருகிறது, ஆனால் எழுத்தில் அதிகம்; அது வாக்கியத்தின் நடுவில் மட்டுமே வருகிறது. காரணத்தை வாக்கியத்தின் தொடக்கத்தில் வைக்க விரும்பினால் "comme" பயன்படுத்துங்கள்: "Comme il pleut, je reste à la maison".'
    },
    {
      title: 'பெயர்ச்சொல்லால் காரணம்',
      ta: 'காரணம் ஒரு பெயர்ச்சொல்லாக இருந்தால் வினை இல்லாத இரண்டு அமைப்புகள் உள்ளன. விளைவு கெட்டதாக இருந்தால் "à cause de": "à cause de la pluie" (மழையால்). விளைவு நல்லதாக இருந்தால் "grâce à": "grâce à mon professeur" (என் ஆசிரியரால்). இவற்றுக்குப் பின் le, les வந்தால் சுருங்குகின்றன (பாடம் A1-21). தமிழ் "-ஆல்" இரண்டுக்கும் பொருந்துவதால், விளைவைப் பார்த்துத் தேர்ந்தெடுக்க வேண்டும்.'
    },
    {
      title: 'அன்றாடச் சூழல்கள்',
      ta: 'தாமதம், வராமை, ரத்து ஆகியவற்றை விளக்கும்போது காரணச் சொற்கள் மிகவும் தேவைப்படுகின்றன: வேலையிடத்தில், பள்ளியில், மருத்துவரிடம். ஒரு மின்னஞ்சலில் நீங்கள் வர முடியாததற்கு மன்னிப்புக் கேட்கும்போது "car" இயல்பாகப் பொருந்துகிறது: "Je ne peux pas venir car mon fils est malade". பேச்சில் "parce que" போதும். தேர்வின் எழுத்துப் பகுதியில் உங்கள் கருத்தை நியாயப்படுத்த இவை மதிப்பெண் தருகின்றன.'
    }
  ],
  rules: [
    { fr: 'parce que / parce qu’ + phrase (réponse à Pourquoi ?)', ta: 'பொது' },
    { fr: 'car + phrase (écrit, jamais en début de phrase) · Comme + phrase, … (en début)', ta: 'car, comme' },
    { fr: 'à cause de / du / des + nom', ta: 'கெட்ட விளைவு' },
    { fr: 'grâce à / au / aux + nom', ta: 'நல்ல விளைவு' }
  ],
  formation: [
    { pattern: 'conséquence + parce que + cause', ta: 'Je suis en retard parce que le métro est en panne.' },
    { pattern: 'Comme + cause, + conséquence', ta: 'Comme il fait beau, on va au parc.' }
  ],
  examples: [
    { fr: 'Pourquoi tu es fatigué ? — Parce que j’ai mal dormi.', ta: 'ஏன் சோர்வாக இருக்கிறாய்? — சரியாகத் தூங்கவில்லை.' },
    { fr: 'Je reste à la maison parce qu’il pleut.', ta: 'மழை பெய்வதால் வீட்டில் இருக்கிறேன்.' },
    { fr: 'Je ne peux pas venir car mon fils est malade.', ta: 'என் மகனுக்கு உடம்பு சரியில்லாததால் வர முடியாது.' },
    { fr: 'Comme il fait beau, nous allons au parc.', ta: 'வானிலை நன்றாக இருப்பதால் பூங்காவுக்குப் போகிறோம்.' },
    { fr: 'Le train est en retard à cause de la neige.', ta: 'பனியால் ரயில் தாமதமாக வருகிறது.' },
    { fr: 'Je n’ai pas dormi à cause du bruit.', ta: 'சத்தத்தால் தூங்கவில்லை.' },
    { fr: 'J’ai trouvé ce travail grâce à un ami.', ta: 'ஒரு நண்பரால் இந்த வேலை கிடைத்தது.' },
    { fr: 'Grâce au médecin, il va mieux.', ta: 'மருத்துவரால் அவன் நலமாகிவருகிறான்.' }
  ],
  comparison: {
    ta: 'வாக்கியம் அல்லது பெயர்ச்சொல்?',
    items: [
      { fr: 'parce qu’il pleut', ta: 'வாக்கியம் (வினை உண்டு)' },
      { fr: 'à cause de la pluie', ta: 'பெயர்ச்சொல், கெட்ட விளைவு' },
      { fr: 'grâce au soleil', ta: 'பெயர்ச்சொல், நல்ல விளைவு' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je suis en retard ___ j’ai raté le bus.', options: ['parce que', 'à cause de', 'grâce à'], answer: 0, explanation: 'பின்னால் வாக்கியம் → parce que.' },
      { type: 'choice', prompt: 'Le match est annulé ___ la pluie.', options: ['grâce à', 'à cause de', 'parce que'], answer: 1, explanation: 'பெயர்ச்சொல், கெட்ட விளைவு → à cause de.' },
      { type: 'choice', prompt: 'J’ai réussi ___ toi.', options: ['à cause de', 'grâce à', 'car'], answer: 1, explanation: 'நல்ல விளைவு → grâce à.' },
      { type: 'choice', prompt: '___ il fait froid, je mets un manteau.', options: ['Car', 'Comme', 'Grâce à'], answer: 1, explanation: 'தொடக்கத்தில் → Comme.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Je n’ai pas dormi à cause ___ bruit.', answer: 'du', explanation: 'சரியான வடிவம்: de + le → du.' },
      { type: 'fill', prompt: 'Il va mieux grâce ___ médicaments.', answer: 'aux', explanation: 'சரியான வடிவம்: à + les → aux.' },
      { type: 'fill', prompt: 'Je reste ici parce ___ il pleut.', answer: 'qu’', accept: ["qu'"], explanation: 'உயிரெழுத்துக்கு முன் parce qu’.' },
      { type: 'fill', prompt: 'Je ne viens pas ___ je travaille. (எழுத்து நடை)', answer: 'car', explanation: 'எழுத்தில், நடுவில் → car.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je suis en retard parce que la grève.', answer: 'Je suis en retard à cause de la grève.', explanation: 'பெயர்ச்சொல் → à cause de.' },
      { type: 'fix', prompt: 'Car il est malade, il ne travaille pas.', answer: 'Comme il est malade, il ne travaille pas.', explanation: 'car தொடக்கத்தில் வராது.' },
      { type: 'translate', prompt: 'மழை பெய்வதால் வீட்டில் இருக்கிறேன்.', answer: 'Je reste à la maison parce qu’il pleut.', accept: ["Je reste à la maison parce qu'il pleut.", 'Je reste à la maison car il pleut.', 'Comme il pleut, je reste à la maison.'], explanation: 'parce que + வாக்கியம்.' },
      { type: 'translate', prompt: 'ஒரு நண்பரால் இந்த வேலை கிடைத்தது.', answer: 'J’ai trouvé ce travail grâce à un ami.', accept: ["J'ai trouvé ce travail grâce à un ami."], explanation: 'நல்ல விளைவு → grâce à.' }
    ]
  },
  summary: [
    'parce que + வாக்கியம்; car (எழுத்து, நடுவில்); comme (தொடக்கத்தில்).',
    'à cause de + பெயர்ச்சொல் (கெட்ட விளைவு).',
    'grâce à + பெயர்ச்சொல் (நல்ல விளைவு).'
  ],
  conversationTips: [
    { fr: 'Pourquoi ? — Parce que !', ta: 'ஏன்? — அப்படித்தான்! (பேச்சு, சற்று கடுமை)' },
    { fr: 'Désolé, je suis en retard à cause des transports.', ta: 'மன்னிக்கவும், போக்குவரத்தால் தாமதம்.' },
    { fr: 'Merci, c’est grâce à vous !', ta: 'நன்றி, உங்களால்தான்!' }
  ]
};

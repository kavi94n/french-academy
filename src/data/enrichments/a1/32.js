// Leçon A1-32 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "இருக்கிறது", "இருக்கின்றன" என்று எண்ணுக்கு ஏற்ப வினை மாறுகிறது. பிரெஞ்சின் il y a ஒருமைக்கும் பன்மைக்கும் மாறாத தொடர். அதே தொடர் நேரத்துடன் வந்தால் "… முன்பு" என்ற பொருள் தருகிறது: il y a deux ans = இரண்டு ஆண்டுகளுக்கு முன்பு.',
    mistakes: [
      { wrong: 'Il y ont trois chambres.', right: 'Il y a trois chambres.', why: 'பன்மையிலும் il y a.' },
      { wrong: 'Il n’y a pas du lait.', right: 'Il n’y a pas de lait.', why: 'எதிர்மறையில் (négation) de.' },
      { wrong: 'Il a un parc près d’ici.', right: 'Il y a un parc près d’ici.', why: 'il a = அவனிடம் இருக்கிறது ; இருப்புக்கு il y a.' }
    ],
    tip: '"Qu’est-ce qu’il y a ?" (என்ன ஆச்சு?) என்ற கேள்வியை அன்றாடம் அடிக்கடி கேட்பீர்கள்.'
  },
  objectives: [
    'il y a கொண்டு ஓர் இடத்தில் இருப்பதைச் சொல்லுதல்.',
    'il n’y a pas de, est-ce qu’il y a, qu’est-ce qu’il y a பயன்படுத்துதல்.',
    'il y a + காலம் = "… முன்பு" என்ற பொருளைப் புரிந்துகொள்ளுதல்.'
  ],
  details: [
    {
      title: 'il y a: இருக்கிறது',
      ta: 'ஓர் இடத்தில் ஒன்று இருப்பதைச் சொல்ல il y a என்ற நிலையான தொடர் பயன்படுகிறது. இதில் il என்பது யாரையும் குறிப்பதில்லை; அது ஒரு வெற்று எழுவாய் (sujet). ஒருமைக்கும் பன்மைக்கும் வடிவம் ஒன்றே: "Il y a un parc", "Il y a trois parcs". பாடம் A1-47-இல் வீட்டை விவரிக்க இதைப் பயன்படுத்தினோம்; இங்கே அதன் எல்லாப் பயன்பாடுகளையும் பார்க்கிறோம்.'
    },
    {
      title: 'எதிர்மறையும் (négation) கேள்வியும்',
      ta: 'எதிர்மறையில் (négation) ne … pas, y-ஐயும் a-வையும் சுற்றி வருகிறது; அதன் பின் un, une, des எல்லாம் de ஆகின்றன: "Il n’y a pas de pain" (ரொட்டி இல்லை). கேள்விக்கு est-ce qu’il y a அல்லது குரலை உயர்த்துதல். "Qu’est-ce qu’il y a ?" என்பதற்கு இரண்டு பொருள்: "அங்கே என்ன இருக்கிறது?" அல்லது "என்ன ஆச்சு?" (கவலையுடன்). பேச்சில் ne விடப்பட்டு "Y a pas de pain" என்றும் கேட்கும்.'
    },
    {
      title: 'il y a + காலம் = முன்பு',
      ta: 'il y a-வுக்குப் பின் ஒரு கால அளவு வந்தால் அது "… முன்பு" என்ற பொருள் தருகிறது: il y a deux jours (இரண்டு நாட்களுக்கு முன்பு), il y a cinq ans (ஐந்து ஆண்டுகளுக்கு முன்பு). இது பெரும்பாலும் கடந்த கால வாக்கியங்களுடன் வருகிறது (பாடம் A1-42): "Je suis arrivé en France il y a trois ans". அலுவலகங்களில் "எப்போது வந்தீர்கள்?" என்ற கேள்விக்கு இது பயன்படும்.'
    }
  ],
  rules: [
    { fr: 'il y a + un / une / des + nom (singulier et pluriel)', ta: 'இருக்கிறது, இருக்கின்றன' },
    { fr: 'il n’y a pas de (d’) + nom', ta: 'இல்லை' },
    { fr: 'Est-ce qu’il y a… ? · Qu’est-ce qu’il y a ?', ta: 'கேள்விகள்' },
    { fr: 'il y a + durée = … முன்பு', ta: 'காலத்துடன்' }
  ],
  formation: [
    { pattern: 'Dans + lieu, il y a + nom.', ta: 'Dans mon quartier, il y a deux écoles.' },
    { pattern: 'verbe au passé + il y a + durée', ta: 'Je suis arrivé il y a deux ans.' }
  ],
  examples: [
    { fr: 'Il y a un parc près de chez moi.', ta: 'என் வீட்டுக்கு அருகில் ஒரு பூங்கா இருக்கிறது.' },
    { fr: 'Il y a quatre personnes dans ma famille.', ta: 'என் குடும்பத்தில் நான்கு பேர் இருக்கிறார்கள்.' },
    { fr: 'Il n’y a pas de lait dans le frigo.', ta: 'குளிர்சாதனப் பெட்டியில் பால் இல்லை.' },
    { fr: 'Est-ce qu’il y a un bus pour Bobigny ?', ta: 'பொபினிக்குப் பேருந்து இருக்கிறதா?' },
    { fr: 'Qu’est-ce qu’il y a ? Tu es triste ?', ta: 'என்ன ஆச்சு? நீ கவலையாக இருக்கிறாயா?' },
    { fr: 'Il y a beaucoup de monde aujourd’hui.', ta: 'இன்று நிறைய கூட்டம் இருக்கிறது.' },
    { fr: 'Il y a du soleil ce matin.', ta: 'இன்று காலை வெயில் இருக்கிறது.' },
    { fr: 'Je suis en France depuis 2023 : je suis arrivé il y a trois ans.', ta: '2023 முதல் பிரான்ஸில் இருக்கிறேன்: மூன்று ஆண்டுகளுக்கு முன்பு வந்தேன்.' }
  ],
  comparison: {
    ta: 'il a / il y a: ஒரு சிறு சொல், பெரிய வேறுபாடு.',
    items: [
      { fr: 'Il a une voiture.', ta: 'அவனிடம் ஒரு கார் இருக்கிறது (உடைமை — possession)' },
      { fr: 'Il y a une voiture.', ta: 'ஒரு கார் இருக்கிறது (இருப்பு)' },
      { fr: 'il y a deux jours', ta: 'இரண்டு நாட்களுக்கு முன்பு' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '___ trois écoles dans le quartier.', options: ['Il y a', 'Il y ont', 'Ils sont'], answer: 0, explanation: 'பன்மையிலும் il y a.' },
      { type: 'choice', prompt: 'Il n’y a pas ___ sucre.', options: ['du', 'de', 'le'], answer: 1, explanation: 'எதிர்மறையில் (négation) de.' },
      { type: 'choice', prompt: '« il y a deux ans » veut dire…', options: ['இரண்டு ஆண்டுகளுக்கு முன்பு', 'இரண்டு ஆண்டுகளில்', 'இரண்டு ஆண்டுகளாக'], answer: 0, explanation: 'il y a + காலம் = முன்பு.' },
      { type: 'choice', prompt: 'Tu pleures ? ___ ?', options: ['Qu’est-ce qu’il y a', 'Qui est-ce', 'Il y a qui'], answer: 0, explanation: 'என்ன ஆச்சு? = Qu’est-ce qu’il y a ?' }
    ],
    medium: [
      { type: 'fill', prompt: 'Il n’y a pas ___ eau.', answer: 'd’', accept: ["d'"], explanation: 'எதிர்மறை (négation), உயிரெழுத்து → d’.' },
      { type: 'fill', prompt: 'Est-ce qu’il y ___ une pharmacie ici ?', answer: 'a', explanation: 'நிலையான தொடர் il y a.' },
      { type: 'fill', prompt: 'Je suis arrivé ___ deux semaines. (முன்பு)', answer: 'il y a', explanation: 'முன்பு = il y a + காலம்.' },
      { type: 'fill', prompt: 'Dans ma rue, il y a ___ boulangerie.', answer: 'une', explanation: 'boulangerie பெண்பால் → une.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Il n’y a pas des chaises.', answer: 'Il n’y a pas de chaises.', explanation: 'எதிர்மறையில் (négation) des → de.' },
      { type: 'fix', prompt: 'Il y ont beaucoup de voitures.', answer: 'Il y a beaucoup de voitures.', explanation: 'il y a மாறுவதில்லை.' },
      { type: 'translate', prompt: 'இங்கே அருகில் ஒரு மருந்தகம் இருக்கிறது.', answer: 'Il y a une pharmacie près d’ici.', accept: ["Il y a une pharmacie près d'ici."], explanation: 'இருக்கிறது = il y a.' },
      { type: 'translate', prompt: 'ரொட்டி இல்லை.', answer: 'Il n’y a pas de pain.', accept: ["Il n'y a pas de pain."], explanation: 'எதிர்மறை (négation) + de.' }
    ]
  },
  summary: [
    'il y a = இருக்கிறது / இருக்கின்றன (மாறாது).',
    'il n’y a pas de ; est-ce qu’il y a ; qu’est-ce qu’il y a ?',
    'il y a + காலம் = … முன்பு.'
  ],
  conversationTips: [
    { fr: 'Il y a quelqu’un ?', ta: 'யாராவது இருக்கிறார்களா? (கதவைத் தட்டும்போது)' },
    { fr: 'Il n’y a pas de problème.', ta: 'பிரச்சனை இல்லை.' },
    { fr: 'Il y a combien de personnes ?', ta: 'எத்தனை பேர் இருக்கிறார்கள்?' }
  ]
};

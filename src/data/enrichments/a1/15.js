// Leçon A1-15 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "ஒரு" பெரும்பாலும் விடப்படுகிறது ("எனக்குச் சகோதரி இருக்கிறாள்"), பன்மைக்குத் தனிச் சொல் இல்லை. பிரெஞ்சில் ஒருமைக்கு un அல்லது une, பன்மைக்கு des கட்டாயம். எதிர்மறையில் (négation) இவை de ஆக மாறுவது தமிழில் இல்லாத விதி.',
    mistakes: [
      { wrong: 'J’ai voiture.', right: 'J’ai une voiture.', why: 'article கட்டாயம்.' },
      { wrong: 'Je n’ai pas des amis.', right: 'Je n’ai pas d’amis.', why: 'எதிர்மறைக்குப் (négation) பின் des → de (உயிரெழுத்துக்கு முன் d’).' }
    ],
    tip: '"pas de" என்பதை ஒரே தொகுப்பாக மனப்பாடம் செய்யுங்கள்: pas de sucre, pas de temps, pas d’argent.'
  },
  objectives: [
    'புதிதாகக் குறிப்பிடும் ஒன்றுக்கு un அல்லது une தேர்ந்தெடுத்தல்.',
    'பன்மையில் des ("சில") பயன்படுத்துதல்.',
    'எதிர்மறையில் (négation) un, une, des → de (d’) என்று மாற்றுதல்.'
  ],
  details: [
    {
      title: 'un, une = "ஒரு"',
      ta: 'ஒன்றை முதல் முறையாகக் குறிப்பிடும்போது, அல்லது பலவற்றில் ஏதோ ஒன்றைச் சொல்லும்போது un (ஆண்பால்), une (பெண்பால்): "J’ai un stylo" (என்னிடம் ஒரு பேனா இருக்கிறது), "C’est une fleur" (இது ஒரு பூ). தமிழில் "ஒரு" பெரும்பாலும் விடப்படலாம் ("என்னிடம் பேனா இருக்கிறது"); பிரெஞ்சில் article-ஐ விடக் கூடாது.'
    },
    {
      title: 'des = "சில"',
      ta: 'பன்மையில், எண்ணிக்கை சொல்லப்படாதபோது des: "J’ai des amis à Paris" (பாரிஸில் எனக்குச் சில நண்பர்கள் இருக்கிறார்கள்). தமிழில் "நண்பர்கள் இருக்கிறார்கள்" என்று மட்டும் சொல்வோம்; பிரெஞ்சில் des கட்டாயம். des-க்குப் பின் உயிரெழுத்து வந்தால் s ஒலியை z போல இணைத்துச் சொல்லுங்கள்: des amis.'
    },
    {
      title: 'எதிர்மறையில் (négation) de',
      ta: 'ne … pas-க்குப் பின் un, une, des மூன்றும் de ஆகின்றன; உயிரெழுத்துக்கு முன் d’: "J’ai une voiture" → "Je n’ai pas de voiture", "J’ai des amis" → "Je n’ai pas d’amis". ஆனால் être வினையுடன் இந்த மாற்றம் இல்லை: "Ce n’est pas un chat." le, la, les-உம் மாறாது: "Je n’aime pas le café."'
    }
  ],
  rules: [
    { fr: 'un + nom masculin singulier : un sac', ta: 'ஆண்பால் ஒருமை' },
    { fr: 'une + nom féminin singulier : une fleur', ta: 'பெண்பால் ஒருமை' },
    { fr: 'des + nom pluriel : des sacs, des fleurs', ta: 'பன்மை ("சில")' },
    { fr: 'ne … pas + de (d’) + nom : je n’ai pas de sac', ta: 'எதிர்மறையில் (négation) un, une, des → de' }
  ],
  formation: [
    { pattern: 'C’est + un / une + nom', ta: 'ஒன்றை அடையாளம் காட்ட → C’est un livre.' },
    { pattern: 'Sujet + avoir + un / une / des + nom', ta: 'வைத்திருப்பதைச் சொல்ல → J’ai des frères.' },
    { pattern: 'Sujet + ne + verbe + pas + de + nom', ta: 'எதிர்மறை (négation) → Je n’ai pas de frère.' }
  ],
  examples: [
    { fr: 'C’est un crayon.', ta: 'இது ஒரு பென்சில்.' },
    { fr: 'J’ai une sœur et un frère.', ta: 'எனக்கு ஒரு சகோதரியும் ஒரு சகோதரனும் இருக்கிறார்கள்.' },
    { fr: 'Il mange une orange.', ta: 'அவன் ஒரு ஆரஞ்சுப் பழம் சாப்பிடுகிறான்.' },
    { fr: 'Nous avons des voisins sympas.', ta: 'எங்களுக்கு நல்ல அண்டை வீட்டார் இருக்கிறார்கள்.' },
    { fr: 'Elle achète des fleurs.', ta: 'அவள் பூக்கள் வாங்குகிறாள்.' },
    { fr: 'Je n’ai pas de voiture.', ta: 'என்னிடம் கார் இல்லை.' },
    { fr: 'Tu n’as pas d’enfants ?', ta: 'உனக்குக் குழந்தைகள் இல்லையா?' },
    { fr: 'Ce n’est pas une pomme, c’est une orange.', ta: 'இது ஆப்பிள் இல்லை, ஆரஞ்சு.' }
  ],
  comparison: {
    ta: 'un, une, des = புதிது அல்லது ஏதோ ஒன்று; le, la, les = தெரிந்தது (பாடம் A1-7). எதிர்மறையில் (négation) un, une, des → de; ஆனால் le, la, les மாறாது.',
    items: [
      { fr: 'Je n’ai pas de stylo.', ta: 'un stylo → pas de stylo' },
      { fr: 'Je n’aime pas le café.', ta: 'le மாறாது: pas le café' },
      { fr: 'Ce n’est pas un problème.', ta: 'être வினையுடன் un மாறாது' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'C’est ___ livre.', options: ['un', 'une', 'des'], answer: 0, explanation: 'livre ஆண்பால் ஒருமை → un.' },
      { type: 'choice', prompt: 'Il y a ___ chaise dans la cuisine.', options: ['un', 'une', 'des'], answer: 1, explanation: 'chaise பெண்பால் ஒருமை → une.' },
      { type: 'choice', prompt: 'J’ai ___ cousins à Toronto.', options: ['un', 'une', 'des'], answer: 2, explanation: 'cousins பன்மை, எண்ணிக்கை சொல்லப்படவில்லை → des.' },
      { type: 'choice', prompt: 'Je n’ai pas ___ sac.', options: ['un', 'de', 'des'], answer: 1, explanation: 'எதிர்மறைக்குப் (négation) பின் un → de.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Elle a ___ chat noir.', answer: 'un', explanation: 'chat ஆண்பால் ஒருமை → un.' },
      { type: 'fill', prompt: 'Nous achetons ___ tomates.', answer: 'des', explanation: 'tomates பன்மை → des.' },
      { type: 'fill', prompt: 'Tu n’as pas ___ amis ici ?', answer: 'd’', explanation: 'எதிர்மறை (négation) + உயிரெழுத்து → d’amis.' },
      { type: 'fill', prompt: 'C’est ___ école.', answer: 'une', explanation: 'école பெண்பால் → une école; un, une சுருங்காது (l’ போல அல்ல).' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je n’ai pas une voiture.', answer: 'Je n’ai pas de voiture.', explanation: 'எதிர்மறைக்குப் (négation) பின் une → de.' },
      { type: 'fix', prompt: 'J’ai amis à Paris.', answer: 'J’ai des amis à Paris.', explanation: 'பன்மையில் des கட்டாயம்.' },
      { type: 'translate', prompt: 'என்னிடம் ஒரு பை இருக்கிறது.', answer: 'J’ai un sac.', explanation: 'sac ஆண்பால் → un sac ; avoir → j’ai.' },
      { type: 'translate', prompt: 'எனக்குச் சகோதரர்கள் இல்லை.', answer: 'Je n’ai pas de frères.', accept: ['Je n’ai pas de frère.'], explanation: 'எதிர்மறை (négation) → pas de (des அல்ல).' }
    ]
  },
  summary: [
    'un (ஆண்பால்), une (பெண்பால்) = "ஒரு" ; des = "சில" (பன்மை).',
    'எதிர்மறையில் (négation) un, une, des → de (d’) : je n’ai pas de voiture.',
    'être வினையுடனும் le, la, les-உடனும் இந்த மாற்றம் இல்லை.'
  ],
  conversationTips: [
    { fr: 'Il y a une pharmacie près d’ici ?', ta: 'அருகில் ஏதாவது ஒரு மருந்தகம் தேடும்போது une (குறிப்பிட்ட ஒன்று அல்ல).' },
    { fr: 'Je voudrais un café, s’il vous plaît.', ta: 'கடையில் கேட்க: un café, une baguette.' },
    { fr: 'Désolé, je n’ai pas de monnaie.', ta: 'சில்லறை இல்லை என்று சொல்ல: pas de monnaie.' }
  ]
};

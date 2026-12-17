// Leçon A1-31 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "அவர் மருத்துவர்", "இது என் சகோதரி", "அழகாக இருக்கிறது" எல்லாம் எளிதாகச் சொல்லப்படுகின்றன. பிரெஞ்சில் c’est, il est / elle est என்ற இரண்டு வடிவங்களுக்கு இடையே தேர்வு செய்ய வேண்டும்: பின்னால் article அல்லது பெயர் வந்தால் c’est, பெயரடை (adjectif) மட்டும் வந்தால் il est / elle est.',
    mistakes: [
      { wrong: 'Il est un médecin.', right: 'C’est un médecin. / Il est médecin.', why: 'article இருந்தால் c’est.' },
      { wrong: 'Elle est ma sœur.', right: 'C’est ma sœur.', why: 'உடைமைச் சொல் (possessif) + பெயர்ச்சொல் → c’est.' },
      { wrong: 'C’est français. (ஒருவரைப் பற்றி)', right: 'Il est français.', why: 'ஒருவரின் நாட்டினம் → il / elle est.' }
    ],
    tip: 'எளிய சோதனை: பின்னால் un, une, le, la, mon, ma அல்லது ஒரு பெயர் வருகிறதா? ஆம் என்றால் c’est.'
  },
  objectives: [
    'c’est + article / பெயர் / பிரதிப்பெயர் (pronom) பயன்படுத்துதல்.',
    'il est / elle est + பெயரடை (adjectif), தொழில், நாட்டினம் பயன்படுத்துதல்.',
    'பொதுவான கருத்துக்கு c’est + ஆண்பால் பெயரடை (adjectif) பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'c’est எப்போது?',
      ta: 'ஒருவரை அல்லது ஒன்றை அடையாளம் காட்டும்போது c’est பயன்படுகிறது. அதன் பின் article கொண்ட பெயர்ச்சொல் (un médecin), உடைமைச் சொல் (possessif) கொண்ட பெயர்ச்சொல் (ma sœur), ஒருவரின் பெயர் (Marie), வலியுறுத்தும் பிரதிப்பெயர் (moi) வரலாம். பன்மையில் ce sont: "Ce sont mes enfants" (இவர்கள் என் குழந்தைகள்); பேச்சில் பலர் பன்மையிலும் c’est என்கிறார்கள்.'
    },
    {
      title: 'il est, elle est எப்போது?',
      ta: 'ஏற்கெனவே குறிப்பிட்ட ஒருவரை விவரிக்கும்போது il est அல்லது elle est பயன்படுகிறது. அதன் பின் பெயரடை (adjectif), article இல்லாத தொழில், நாட்டினம் ஆகியவை வருகின்றன; பெயரடை எழுவாயின் (sujet) பாலுடன் இணக்கம் (accord) பெறுகிறது. அதனால் இரண்டு வாக்கியங்கள் சேர்ந்து வருவது இயல்பு: முதலில் c’est கொண்டு அடையாளம் காட்டுதல், பிறகு il est அல்லது elle est கொண்டு விவரித்தல்: "C’est ma voisine. Elle est très gentille."'
    },
    {
      title: 'பொதுவான கருத்து',
      ta: 'ஒரு சூழல், இடம், செயல் பற்றிப் பொதுவாகக் கருத்துச் சொல்லும்போது c’est + ஆண்பால் ஒருமைப் பெயரடை (adjectif) பயன்படுகிறது; பேசப்படும் பொருள் பெண்பாலாக இருந்தாலும் பெயரடை மாறுவதில்லை: "Paris, c’est beau !". ஆனால் ஒரு குறிப்பிட்ட பொருளை நேரடியாக விவரிக்கும்போது il est அல்லது elle est, பெயரடை இணக்கத்துடன் (accord). இந்த வேறுபாடு நுணுக்கமானது; தொடக்கநிலையில் "c’est bien", "c’est bon" போன்ற குறுகிய கருத்துகளைப் பழகுவது போதும்.'
    }
  ],
  rules: [
    { fr: 'c’est + un / une / le / la / mon / ma + nom', ta: 'அடையாளம் காட்டுதல்' },
    { fr: 'c’est + prénom / pronom tonique : C’est Ravi. C’est moi.', ta: 'பெயர், பிரதிப்பெயர் (pronom)' },
    { fr: 'il / elle est + adjectif, profession, nationalité', ta: 'விவரித்தல்' },
    { fr: 'c’est + adjectif masculin (opinion générale) ; pluriel : ce sont', ta: 'பொதுவான கருத்து ; பன்மை' }
  ],
  formation: [
    { pattern: 'C’est + nom. Il / Elle est + adjectif.', ta: 'C’est mon frère. Il est étudiant.' },
    { pattern: 'Sujet, c’est + adjectif !', ta: 'Le français, c’est difficile !' }
  ],
  examples: [
    { fr: 'Qui est-ce ? — C’est mon mari.', ta: 'இவர் யார்? — என் கணவர்.' },
    { fr: 'Il est ingénieur.', ta: 'அவர் பொறியாளர்.' },
    { fr: 'C’est un ingénieur très sérieux.', ta: 'அவர் மிகவும் பொறுப்பான பொறியாளர்.' },
    { fr: 'C’est ma voisine. Elle est sri-lankaise.', ta: 'இவள் என் அண்டை வீட்டுக்காரி. அவள் இலங்கையைச் சேர்ந்தவள்.' },
    { fr: 'Allô ? — C’est moi, Kumar !', ta: 'ஹலோ? — நான்தான், குமார்!' },
    { fr: 'Ce sont mes parents.', ta: 'இவர்கள் என் பெற்றோர்.' },
    { fr: 'Le métro, c’est pratique.', ta: 'மெட்ரோ வசதியானது.' },
    { fr: 'Cette robe est belle. C’est cher ?', ta: 'இந்த உடை அழகாக இருக்கிறது. விலை அதிகமா?' }
  ],
  comparison: {
    ta: 'ஒரே நபர், இரண்டு வாக்கிய வடிவங்கள்.',
    items: [
      { fr: 'C’est une infirmière.', ta: 'அவள் ஒரு செவிலியர் (article → c’est)' },
      { fr: 'Elle est infirmière.', ta: 'அவள் செவிலியர் (article இல்லை → elle est)' },
      { fr: 'Elle est gentille.', ta: 'அவள் அன்பானவள் (பெயரடை (adjectif) → elle est)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '___ mon frère.', options: ['C’est', 'Il est', 'Elle est'], answer: 0, explanation: 'உடைமைச் சொல் (possessif) + பெயர்ச்சொல் → c’est.' },
      { type: 'choice', prompt: '___ très gentil.', options: ['C’est', 'Il est', 'Ce sont'], answer: 1, explanation: 'ஒருவரை விவரிக்கும் பெயரடை (adjectif) → il est.' },
      { type: 'choice', prompt: '___ mes enfants.', options: ['C’est', 'Ce sont', 'Ils est'], answer: 1, explanation: 'பன்மை → ce sont.' },
      { type: 'choice', prompt: 'Paris, ___ magnifique !', options: ['il est', 'c’est', 'elle est'], answer: 1, explanation: 'பொதுவான கருத்து → c’est.' }
    ],
    medium: [
      { type: 'fill', prompt: '___ est médecin. (அவள்)', answer: 'Elle', explanation: 'article இல்லாத தொழில் → elle est.' },
      { type: 'fill', prompt: 'Qui est là ? — ___ moi !', answer: 'C’est', accept: ["C'est"], explanation: 'பிரதிப்பெயருக்கு (pronom) முன் c’est.' },
      { type: 'fill', prompt: 'C’est ma collègue. Elle est ___ . (indien)', answer: 'indienne', explanation: 'elle → பெண்பால்: indienne.' },
      { type: 'fill', prompt: '___ un bon restaurant.', answer: 'C’est', accept: ["C'est"], explanation: 'article un இருப்பதால் c’est.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Il est un bon professeur.', answer: 'C’est un bon professeur.', explanation: 'article இருந்தால் c’est.' },
      { type: 'fix', prompt: 'Elle est ma femme.', answer: 'C’est ma femme.', explanation: 'உடைமைச் சொல்லுடன் (possessif) c’est.' },
      { type: 'translate', prompt: 'இவள் என் மகள். அவள் மாணவி.', answer: 'C’est ma fille. Elle est étudiante.', explanation: 'அடையாளம் → c’est ; தொழில் → elle est.' },
      { type: 'translate', prompt: 'பிரெஞ்சு கடினமானது!', answer: 'Le français, c’est difficile !', accept: ['C’est difficile, le français !'], explanation: 'பொதுவான கருத்து → c’est + ஆண்பால் பெயரடை (adjectif).' }
    ]
  },
  summary: [
    'c’est + article / உடைமைச் சொல் (possessif) + பெயர், பெயர், moi ; பன்மை ce sont.',
    'il / elle est + பெயரடை (adjectif), article இல்லாத தொழில், நாட்டினம்.',
    'பொதுவான கருத்து: c’est + ஆண்பால் பெயரடை (C’est bon !).'
  ],
  conversationTips: [
    { fr: 'C’est parfait, merci !', ta: 'எல்லாம் சரியாக இருக்கிறது, நன்றி!' },
    { fr: 'C’est qui ?', ta: 'அது யார்? (பேச்சு)' },
    { fr: 'C’est pas grave.', ta: 'பரவாயில்லை (பேச்சில் ne விடப்படுகிறது).' }
  ]
};

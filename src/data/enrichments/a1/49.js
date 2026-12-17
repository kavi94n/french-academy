// Leçon A1-49 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "நான் ஒரு செவிலியர்" என்று சொல்லலாம். பிரெஞ்சில் être-க்குப் பின் தொழிலுக்கு article இல்லை: "Je suis infirmière". ஆனால் c’est-க்குப் பின் article தேவை: "C’est une infirmière". தொழில் பெயர்கள் பெரும்பாலும் ஆண்பால், பெண்பால் வடிவங்களில் வருகின்றன.',
    mistakes: [
      { wrong: 'Je suis un cariste.', right: 'Je suis cariste.', why: 'être + தொழில்: article இல்லை.' },
      { wrong: 'Il est un médecin.', right: 'Il est médecin. / C’est un médecin.', why: 'il est + தொழில், அல்லது c’est + un + தொழில்.' },
      { wrong: 'Elle est infirmier.', right: 'Elle est infirmière.', why: 'பெண்ணுக்குப் பெண்பால் வடிவம்.' }
    ],
    tip: 'வேலை தேடும்போது உங்கள் தொழிலை இரண்டு வாக்கியங்களில் சொல்லத் தயாராக இருங்கள்: "Je suis …. Je travaille dans …".'
  },
  objectives: [
    'அன்றாடத் தொழில்களின் பெயர்களை ஆண்பால், பெண்பால் வடிவங்களில் சொல்லுதல்.',
    'je suis + தொழில் (article இல்லாமல்), c’est un / une + தொழில் வேறுபாட்டைப் பயன்படுத்துதல்.',
    'வேலை பற்றிக் கேட்டல், சொல்லுதல்.'
  ],
  details: [
    {
      title: 'தொழிலைச் சொல்லுதல்',
      ta: 'ஒருவரின் தொழிலைச் சொல்ல être + தொழில் பெயர், இடையில் article இல்லாமல்: "Je suis vendeur", "Elle est médecin". இதுவே மிக முக்கியமான விதி; தமிழில் "ஒரு" சேர்ப்பது போல பிரெஞ்சில் un சேர்க்கக் கூடாது. ஆனால் c’est என்று தொடங்கினால் article தேவை: "C’est un bon médecin" (அவர் ஒரு நல்ல மருத்துவர்). தொழிலுக்குப் பெயரடை (adjectif) சேர்ந்தால் பொதுவாக c’est வடிவம் பயன்படுகிறது.'
    },
    {
      title: 'பெண்பால் வடிவங்கள்',
      ta: 'பல தொழில் பெயர்களுக்குப் பெண்பால் வடிவம் உண்டு; முடிவுகள் பாடம் A1-17-இல் கற்றவை போலவே மாறுகின்றன: -ier முடிவு -ière ஆகிறது, -eur முடிவு -euse ஆகிறது, -teur முடிவு -trice ஆகிறது, -ien முடிவு -ienne ஆகிறது. சில பெயர்கள் இரண்டு பாலுக்கும் ஒன்றே (மருத்துவர், செயலர், காவல் அதிகாரி போன்றவை), article மட்டும் மாறுகிறது. இன்று பல தொழில்களுக்குப் பெண்பால் வடிவங்கள் பரவலாகப் பயன்படுகின்றன.'
    },
    {
      title: 'வேலை பற்றிய உரையாடல்',
      ta: 'ஒருவரின் வேலையைக் கேட்க இரண்டு பொதுவான கேள்விகள் உள்ளன (எடுத்துக்காட்டுகளில்). வேலை செய்யும் இடத்தைச் சொல்ல travailler dans (ஒரு கடை, ஒரு கிடங்கு போன்றவை) அல்லது travailler à (மருத்துவமனை, நகராட்சி அலுவலகம் போன்ற குறிப்பிட்ட இடம்) பயன்படுகிறது. வேலை தேடுகிறேன் என்று சொல்ல "je cherche du travail". வேலை நேர்காணலில் உங்கள் தொழில், அனுபவம், இடம் ஆகியவற்றை எளிய வாக்கியங்களில் சொல்லத் தயாராக இருங்கள்.'
    }
  ],
  rules: [
    { fr: 'être + profession (sans article) : Je suis infirmier.', ta: 'தொழிலைச் சொல்லுதல்' },
    { fr: 'c’est + un / une + profession : C’est une avocate.', ta: 'c’est உடன் article' },
    { fr: '-ier → -ière · -eur → -euse · -teur → -trice · -ien → -ienne', ta: 'பெண்பால் வடிவங்கள்' },
    { fr: 'travailler dans un / une … · travailler à la / au …', ta: 'வேலை செய்யும் இடம்' }
  ],
  formation: [
    { pattern: 'Je suis + profession. Je travaille + dans / à + lieu.', ta: 'Je suis cuisinier. Je travaille dans un restaurant.' },
    { pattern: 'Qu’est-ce que vous faites dans la vie ?', ta: 'வேலையைக் கேட்க' }
  ],
  examples: [
    { fr: 'Je suis cariste, je travaille dans un entrepôt.', ta: 'நான் தூக்கி வாகன ஓட்டுநர்; ஒரு கிடங்கில் வேலை செய்கிறேன்.' },
    { fr: 'Ma femme est infirmière à l’hôpital.', ta: 'என் மனைவி மருத்துவமனையில் செவிலியர்.' },
    { fr: 'Mon frère est informaticien.', ta: 'என் சகோதரன் கணினி நிபுணர்.' },
    { fr: 'C’est un très bon médecin.', ta: 'அவர் ஒரு மிக நல்ல மருத்துவர்.' },
    { fr: 'Elle est vendeuse dans un magasin de vêtements.', ta: 'அவள் ஓர் ஆடைக் கடையில் விற்பனையாளர்.' },
    { fr: 'Qu’est-ce que vous faites dans la vie ? — Je suis chauffeur.', ta: 'நீங்கள் என்ன வேலை செய்கிறீர்கள்? — நான் ஓட்டுநர்.' },
    { fr: 'Je cherche du travail dans la restauration.', ta: 'நான் உணவகத் துறையில் வேலை தேடுகிறேன்.' },
    { fr: 'Mon oncle est agriculteur à Jaffna.', ta: 'என் மாமா யாழ்ப்பாணத்தில் விவசாயி.' }
  ],
  comparison: {
    ta: 'il est / c’est: article இருக்கிறதா என்பதில் வேறுபாடு.',
    items: [
      { fr: 'Il est cuisinier.', ta: 'அவன் சமையல்காரன் (article இல்லை)' },
      { fr: 'C’est un cuisinier.', ta: 'அவன் ஒரு சமையல்காரன் (c’est + un)' },
      { fr: 'C’est un excellent cuisinier.', ta: 'அவன் ஒரு சிறந்த சமையல்காரன்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je suis ___ .', options: ['un professeur', 'professeur', 'le professeur'], answer: 1, explanation: 'être + தொழில்: article இல்லை.' },
      { type: 'choice', prompt: 'Elle est ___ . (infirmier)', options: ['infirmier', 'infirmière', 'infirmiere'], answer: 1, explanation: '-ier → -ière (உச்சரிப்புக் குறியுடன்).' },
      { type: 'choice', prompt: 'C’est ___ bon avocat.', options: ['un', 'le', 'de'], answer: 0, explanation: 'c’est + un + தொழில்.' },
      { type: 'choice', prompt: 'Qui soigne les malades ?', options: ['le boulanger', 'le médecin', 'le facteur'], answer: 1, explanation: 'நோயாளிகளுக்குச் சிகிச்சை → médecin.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Il est vendeur, elle est ___ .', answer: 'vendeuse', explanation: '-eur முடிவு பெண்பாலில் -euse.' },
      { type: 'fill', prompt: 'Il est acteur, elle est ___ .', answer: 'actrice', explanation: '-teur முடிவு பெண்பாலில் -trice.' },
      { type: 'fill', prompt: 'Je travaille ___ un restaurant.', answer: 'dans', explanation: 'un + இடம் → dans.' },
      { type: 'fill', prompt: 'Qu’est-ce que vous ___ dans la vie ?', answer: 'faites', explanation: 'faire; நீங்கள் → faites.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Mon mari est un ingénieur.', answer: 'Mon mari est ingénieur.', explanation: 'être + தொழில்: article இல்லை.' },
      { type: 'fix', prompt: 'Ma sœur est informaticien.', answer: 'Ma sœur est informaticienne.', explanation: '-ien முடிவு பெண்பாலில் -ienne.' },
      { type: 'translate', prompt: 'நான் ஓட்டுநர்.', answer: 'Je suis chauffeur.', explanation: 'article இல்லாமல்.' },
      { type: 'translate', prompt: 'அவள் மருத்துவமனையில் வேலை செய்கிறாள்.', answer: 'Elle travaille à l’hôpital.', explanation: 'மருத்துவமனையில் = à l’hôpital.' }
    ]
  },
  summary: [
    'Je suis + தொழில் (article இல்லை) ; C’est un / une + தொழில்.',
    '-ier → -ière, -eur → -euse, -teur → -trice, -ien → -ienne.',
    'Qu’est-ce que vous faites dans la vie ? Je travaille dans / à …'
  ],
  conversationTips: [
    { fr: 'Je cherche un emploi.', ta: 'வேலை தேடுவதாகச் சொல்ல.' },
    { fr: 'J’ai mon permis de conduire.', ta: 'ஓட்டுநர் உரிமம் இருப்பதைச் சொல்ல.' },
    { fr: 'Vous travaillez ici depuis longtemps ?', ta: 'இங்கே நீண்ட காலமாக வேலை செய்கிறீர்களா?' }
  ]
};

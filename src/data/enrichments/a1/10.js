// Leçon A1-10 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் நிறம் பெயர்ச்சொல்லுக்கு முன் வருகிறது: "சிவப்புச் சட்டை". பிரெஞ்சில் நிறம் பின்னால் வருகிறது, பால், எண்ணுக்கு ஏற்ப மாறுகிறது: une chemise rouge, des chaussures noires. ஆடைகளும் ஆண்பால் அல்லது பெண்பால்; article-உடன் சேர்த்துக் கற்றுக்கொள்ளுங்கள்.',
    mistakes: [
      { wrong: 'une rouge robe', right: 'une robe rouge', why: 'நிறம் பெயர்ச்சொல்லுக்குப் பின்.' },
      { wrong: 'une jupe noir', right: 'une jupe noire', why: 'பெண்பால் → noire.' },
      { wrong: 'des chaussures oranges', right: 'des chaussures orange', why: 'பழம் அல்லது பொருளிலிருந்து வந்த நிறங்கள் (orange, marron) மாறுவதில்லை.' }
    ],
    tip: 'அலமாரியில் உள்ள ஒவ்வோர் ஆடையையும் எடுத்து "un pantalon bleu, une chemise blanche" என்று பிரெஞ்சில் சொல்லுங்கள்.'
  },
  objectives: [
    'அடிப்படை நிறங்களைச் சொல்லுதல் (rouge, bleu, vert, noir, blanc…).',
    'அன்றாட ஆடைகளின் பெயர்களை article-உடன் சொல்லுதல் (un pantalon, une chemise).',
    'நிறத்தைப் பெயர்ச்சொல்லுக்குப் பின் வைத்து, பால், எண்ணுக்கு ஏற்ப இணக்கம் (accord) செய்தல்.'
  ],
  details: [
    {
      title: 'நிறங்கள்',
      ta: 'அடிப்படை நிறங்கள்: rouge (சிவப்பு), bleu (நீலம்), vert (பச்சை), jaune (மஞ்சள்), noir (கருப்பு), blanc (வெள்ளை), gris (சாம்பல்), rose (இளஞ்சிவப்பு), violet (ஊதா), orange (ஆரஞ்சு), marron (பழுப்பு). நிறம் ஒரு பெயரடை (adjectif); பெயர்ச்சொல்லுக்குப் பின் வருகிறது, பால், எண்ணுக்கு ஏற்ப மாறுகிறது: vert → verte, blanc → blanche, violet → violette. orange, marron மட்டும் மாறுவதில்லை.'
    },
    {
      title: 'ஆடைகள்',
      ta: 'ஆடைகளின் பெயர்களும் ஆண்பால் அல்லது பெண்பால்; தமிழில் இது தெரியாது, எனவே ஒவ்வொரு ஆடையையும் un அல்லது une உடன் சேர்த்தே மனப்பாடம் செய்யுங்கள். கால்சட்டை, கம்பளிச் சட்டை, மேலங்கி ஆண்பால்; சட்டை, பெண்கள் உடை, பாவாடை, மேல்சட்டை பெண்பால். காலணிகள், காலுறைகள் போன்றவை பெரும்பாலும் பன்மையில் சொல்லப்படுகின்றன. முழுப் பட்டியல் சொற்களஞ்சியப் பகுதியில் உள்ளது.'
    },
    {
      title: 'நிறத்தைக் கேட்டல், விவரித்தல்',
      ta: 'ஒரு பொருளின் நிறத்தைக் கேட்க "De quelle couleur … ?" என்ற கேள்வி பயன்படுகிறது; பதிலில் நிறம் எழுவாயின் (sujet) பாலுக்கு ஏற்ப மாறுகிறது. ஒருவர் அணிந்திருப்பதை விவரிக்க porter என்ற வினை (அணிதல்) பயன்படுகிறது. கடையில் வேறு நிறம் கேட்க "en" + நிறம் சொல்லலாம். நிறம் வெளிராக இருந்தால் clair, அடர்த்தியாக இருந்தால் foncé சேர்க்கப்படுகிறது; இந்த இரண்டு சொற்களும் சேர்ந்து வரும்போது நிறம் மாறுவதில்லை.'
    }
  ],
  rules: [
    { fr: 'nom + couleur : une robe rouge, un pull vert', ta: 'நிறம் பின்னால்' },
    { fr: 'vert → verte · noir → noire · blanc → blanche · violet → violette', ta: 'பெண்பால் இணக்கம் (accord)' },
    { fr: 'orange, marron : invariables', ta: 'மாறாத நிறங்கள்' },
    { fr: 'De quelle couleur est… ? — Il / Elle est + couleur.', ta: 'நிறம் கேட்டல்' }
  ],
  formation: [
    { pattern: 'article + vêtement + couleur', ta: 'une veste grise, des chaussettes blanches' },
    { pattern: 'sujet + porter + vêtement + couleur', ta: 'Elle porte une jupe bleue.' }
  ],
  examples: [
    { fr: 'J’aime la couleur bleue.', ta: 'எனக்கு நீல நிறம் பிடிக்கும்.' },
    { fr: 'Il porte un pantalon noir.', ta: 'அவன் கருப்புக் கால்சட்டை அணிந்திருக்கிறான்.' },
    { fr: 'Ma sœur a une robe rouge pour la fête.', ta: 'என் சகோதரியிடம் விருந்துக்காக ஒரு சிவப்பு உடை இருக்கிறது.' },
    { fr: 'Les chemises blanches sont à dix euros.', ta: 'வெள்ளைச் சட்டைகள் பத்து யூரோ.' },
    { fr: 'De quelle couleur est ton manteau ? — Il est gris.', ta: 'உன் மேலங்கி என்ன நிறம்? — சாம்பல்.' },
    { fr: 'Je cherche des chaussures marron.', ta: 'நான் பழுப்பு நிறக் காலணிகளைத் தேடுகிறேன்.' },
    { fr: 'En hiver, je porte une écharpe et un pull.', ta: 'குளிர்காலத்தில் நான் கழுத்துத் துணியும் கம்பளிச் சட்டையும் அணிவேன்.' },
    { fr: 'Vous avez cette veste en vert foncé ?', ta: 'இந்த மேல்சட்டை அடர் பச்சையில் இருக்கிறதா?' }
  ],
  comparison: {
    ta: 'தமிழ்: நிறம் + பொருள். பிரெஞ்சு: பொருள் + நிறம், நிறம் இணக்கம் (accord) பெறும்.',
    items: [
      { fr: 'une chemise blanche', ta: 'வெள்ளைச் சட்டை' },
      { fr: 'des pantalons gris', ta: 'சாம்பல் கால்சட்டைகள்' },
      { fr: 'des robes orange', ta: 'ஆரஞ்சு உடைகள் (orange மாறாது)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'une robe ___ (noir)', options: ['noir', 'noire', 'noirs'], answer: 1, explanation: 'robe பெண்பால் → noire.' },
      { type: 'choice', prompt: 'Le ciel est…', options: ['bleu', 'rouge', 'marron'], answer: 0, explanation: 'வானம் நீலம் = bleu.' },
      { type: 'choice', prompt: '___ pantalon', options: ['un', 'une', 'des'], answer: 0, explanation: 'pantalon ஆண்பால் → un.' },
      { type: 'choice', prompt: 'Laquelle est correcte ?', options: ['une verte jupe', 'une jupe verte', 'une jupe vert'], answer: 1, explanation: 'நிறம் பின்னால், பெண்பால் → verte.' }
    ],
    medium: [
      { type: 'fill', prompt: 'une chemise ___ (blanc)', answer: 'blanche', explanation: 'blanc-இன் பெண்பால் blanche.' },
      { type: 'fill', prompt: 'des chaussures ___ (marron)', answer: 'marron', explanation: 'marron மாறாது.' },
      { type: 'fill', prompt: 'Elle ___ une veste grise. (porter)', answer: 'porte', explanation: 'porter (அணிதல்) parler போல இணைகிறது: elle porte.' },
      { type: 'fill', prompt: 'De quelle ___ est ta voiture ?', answer: 'couleur', explanation: 'நிறம் கேட்கும் கேள்வி.' }
    ],
    hard: [
      { type: 'fix', prompt: 'J’ai une rouge robe.', answer: 'J’ai une robe rouge.', explanation: 'நிறம் பெயர்ச்சொல்லுக்குப் பின்.' },
      { type: 'fix', prompt: 'Il porte des chaussettes blanc.', answer: 'Il porte des chaussettes blanches.', explanation: 'பெண்பால் பன்மை → blanches.' },
      { type: 'translate', prompt: 'அவள் ஒரு நீலப் பாவாடை அணிந்திருக்கிறாள்.', answer: 'Elle porte une jupe bleue.', explanation: 'jupe பெண்பால் → bleue.' },
      { type: 'translate', prompt: 'உன் கார் என்ன நிறம்?', answer: 'De quelle couleur est ta voiture ?', accept: ['Ta voiture est de quelle couleur ?'], explanation: 'நிறம் கேட்கும் கேள்வி: De quelle couleur … ?' }
    ]
  },
  summary: [
    'நிறம் பெயர்ச்சொல்லுக்குப் பின் வந்து, பால், எண்ணுக்கு ஏற்ப மாறுகிறது.',
    'orange, marron மாறுவதில்லை ; clair, foncé = வெளிர், அடர்.',
    'ஆடைகளை article-உடன் கற்றுக்கொள்ளுங்கள்: un pantalon, une chemise, des chaussures.'
  ],
  conversationTips: [
    { fr: 'Vous avez la taille M ?', ta: 'கடையில் அளவு கேட்க.' },
    { fr: 'Je peux essayer ?', ta: 'ஆடையை அணிந்து பார்க்கலாமா என்று கேட்க.' },
    { fr: 'Elle te va bien, cette couleur !', ta: 'இந்த நிறம் உனக்கு நன்றாக இருக்கிறது என்று பாராட்ட.' }
  ]
};

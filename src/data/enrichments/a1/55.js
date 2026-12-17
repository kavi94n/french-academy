// Leçon A1-55 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழ்நாட்டில், இலங்கையில் ஒரு சிறு கடையில் பல பொருட்கள் கிடைக்கும். பிரான்ஸில் ஒவ்வொரு வகைப் பொருளுக்கும் தனிக் கடை உண்டு: ரொட்டிக்கு boulangerie, இறைச்சிக்கு boucherie, புத்தகத்துக்கு librairie. கடையில் நுழையும்போது "Bonjour", வெளியேறும்போது "Merci, au revoir" சொல்வது பிரான்ஸில் மிக முக்கியமான மரியாதை.',
    mistakes: [
      { wrong: 'Je vais à la librairie pour emprunter un livre.', right: 'Je vais à la bibliothèque pour emprunter un livre.', why: 'librairie = புத்தகக் கடை ; bibliothèque = நூலகம்.' },
      { wrong: 'Je veux une baguette.', right: 'Je voudrais une baguette, s’il vous plaît.', why: 'கடையில் மரியாதைக்கு je voudrais.' },
      { wrong: 'Combien ça fait le total ?', right: 'Ça fait combien ?', why: 'மொத்தம் கேட்கும் நிலையான வடிவம்.' }
    ],
    tip: 'கடைக்குள் நுழைந்ததும் முதலில் "Bonjour !" சொல்லுங்கள்; பிரான்ஸில் இது இல்லாமல் பேசுவது மரியாதைக் குறைவாகக் கருதப்படும்.'
  },
  objectives: [
    'கடைகளின் பெயர்களையும் அவற்றில் கிடைக்கும் பொருட்களையும் சொல்லுதல்.',
    'கடையில் மரியாதையாகக் கேட்டல், விலை கேட்டல், பணம் செலுத்துதல்.',
    'faire les courses / faire du shopping வேறுபாட்டைப் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'பிரெஞ்சுக் கடைகள்',
      ta: 'பிரான்ஸில் ஒவ்வொரு வகைப் பொருளுக்கும் தனிச் சிறப்புக் கடைகள் அதிகம்: ரொட்டி, இனிப்பு, இறைச்சி, மீன், மளிகை, புத்தகம் ஆகியவற்றுக்குத் தனிக் கடைகள் (பெயர்கள் விதிகள் பகுதியில்). எல்லாம் கிடைக்கும் பெரிய கடை supermarché, திறந்த வெளிச் சந்தை marché. புத்தகக் கடையின் பெயர் நூலகம் என்ற சொல்லைப் போல் தோன்றினாலும் அது நூலகம் அல்ல; இரவல் பெற வேண்டுமென்றால் நூலகத்துக்குப் போக வேண்டும். பாரிஸில் தமிழ்ப் பொருட்கள் விற்கும் கடைகளும் உண்டு.'
    },
    {
      title: 'கடையில் உரையாடல்',
      ta: 'கடையில் உரையாடல் ஒரு நிலையான வரிசையைப் பின்பற்றுகிறது. நுழைந்ததும் வணக்கம் சொல்லுங்கள். விற்பனையாளர் "Vous désirez ?" (என்ன வேண்டும்?) என்று கேட்பார். நீங்கள் "Je voudrais …" என்று கேட்பீர்கள். அவர் "Et avec ceci ?" (வேறு ஏதாவது?) என்று கேட்பார். முடிந்தால் "C’est tout, merci". மொத்தம் கேட்க "Ça fait combien ?"; பதில் "Ça fait huit euros". வெளியேறும்போது நன்றியும் விடைபெறுதலும்.'
    },
    {
      title: 'பணம் செலுத்துதல்',
      ta: 'பணம் செலுத்தும் இடம் la caisse. அட்டை மூலம் செலுத்தலாமா என்று கேட்க: "Je peux payer par carte ?". ரொக்கமாகச் செலுத்த: "en espèces". ரசீது le ticket de caisse; பொருளைத் திருப்பித் தர அல்லது மாற்ற அது தேவைப்படும். அன்றாடப் பொருட்கள் வாங்குவது faire les courses; ஆடைகள் போன்றவற்றை மகிழ்ச்சிக்காக வாங்குவது faire du shopping. பெரிய கடைகளில் சுய சேவைக் கட்டண இயந்திரங்களும் உண்டு.'
    }
  ],
  rules: [
    { fr: 'la boulangerie · la boucherie · l’épicerie · la librairie · le supermarché · le marché', ta: 'கடைகள்' },
    { fr: 'Je voudrais… · Ça fait combien ? · C’est tout, merci.', ta: 'கடையில் உரையாடல்' },
    { fr: 'payer par carte / en espèces · le ticket de caisse', ta: 'பணம் செலுத்துதல்' },
    { fr: 'faire les courses ≠ faire du shopping', ta: 'அன்றாடப் பொருட்கள் / ஆடைகள்' }
  ],
  formation: [
    { pattern: 'Bonjour ! Je voudrais + quantité + produit, s’il vous plaît.', ta: 'Bonjour ! Je voudrais deux baguettes, s’il vous plaît.' },
    { pattern: 'Je vais à la + magasin + pour acheter + produit.', ta: 'Je vais à la boulangerie pour acheter du pain.' }
  ],
  examples: [
    { fr: 'Bonjour ! Je voudrais une baguette, s’il vous plaît.', ta: 'வணக்கம்! எனக்கு ஒரு பக்கெட் ரொட்டி வேண்டும், தயவுசெய்து.' },
    { fr: 'Vous désirez autre chose ? — Non, c’est tout, merci.', ta: 'வேறு ஏதாவது வேண்டுமா? — இல்லை, அவ்வளவுதான், நன்றி.' },
    { fr: 'Ça fait combien ? — Ça fait six euros cinquante.', ta: 'மொத்தம் எவ்வளவு? — ஆறு யூரோ ஐம்பது.' },
    { fr: 'Je peux payer par carte ?', ta: 'அட்டை மூலம் பணம் செலுத்தலாமா?' },
    { fr: 'Le samedi, je fais les courses au marché.', ta: 'சனிக்கிழமைகளில் நான் சந்தையில் பொருட்கள் வாங்குகிறேன்.' },
    { fr: 'J’achète des épices à l’épicerie tamoule.', ta: 'நான் தமிழ்க் கடையில் மசாலாப் பொருட்கள் வாங்குகிறேன்.' },
    { fr: 'Gardez le ticket de caisse.', ta: 'ரசீதை வைத்துக்கொள்ளுங்கள்.' },
    { fr: 'Merci, bonne journée ! — Au revoir !', ta: 'நன்றி, நல்ல நாளாக அமையட்டும்! — போய் வருகிறேன்!' }
  ],
  comparison: {
    ta: 'ஒத்த சொற்கள், வேறு இடங்கள்.',
    items: [
      { fr: 'la librairie', ta: 'புத்தகக் கடை (வாங்க)' },
      { fr: 'la bibliothèque', ta: 'நூலகம் (இரவல் பெற)' },
      { fr: 'faire les courses / faire du shopping', ta: 'அன்றாடப் பொருட்கள் / ஆடைகள் வாங்குதல்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'On achète du pain à…', options: ['la boulangerie', 'la boucherie', 'la librairie'], answer: 0, explanation: 'ரொட்டி → boulangerie.' },
      { type: 'choice', prompt: 'On achète un livre à…', options: ['la bibliothèque', 'la librairie', 'la pharmacie'], answer: 1, explanation: 'புத்தகம் வாங்க → librairie.' },
      { type: 'choice', prompt: 'Poliment, au magasin :', options: ['Je veux…', 'Je voudrais…', 'Donne-moi…'], answer: 1, explanation: 'மரியாதை → je voudrais.' },
      { type: 'choice', prompt: 'Pour demander le prix total :', options: ['Ça fait combien ?', 'C’est qui ?', 'Il y a combien ?'], answer: 0, explanation: 'மொத்தம் = Ça fait combien ?' }
    ],
    medium: [
      { type: 'fill', prompt: 'Je peux payer ___ carte ?', answer: 'par', explanation: 'அட்டை மூலம் = par carte.' },
      { type: 'fill', prompt: 'Le samedi, je fais les ___ .', answer: 'courses', explanation: 'அன்றாடப் பொருட்கள் வாங்குதல் = faire les courses.' },
      { type: 'fill', prompt: 'On achète de la viande à la ___ .', answer: 'boucherie', explanation: 'இறைச்சிக் கடை = boucherie.' },
      { type: 'fill', prompt: 'Non merci, c’est ___ .', answer: 'tout', explanation: 'அவ்வளவுதான் = c’est tout.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je vais à la librairie pour emprunter un livre.', answer: 'Je vais à la bibliothèque pour emprunter un livre.', explanation: 'இரவல் பெற → நூலகம்.' },
      { type: 'fix', prompt: 'Je paie en carte.', answer: 'Je paie par carte.', explanation: 'அட்டை மூலம் = par carte.' },
      { type: 'translate', prompt: 'எனக்கு இரண்டு பக்கெட் ரொட்டி வேண்டும், தயவுசெய்து.', answer: 'Je voudrais deux baguettes, s’il vous plaît.', accept: ["Je voudrais deux baguettes, s'il vous plaît."], explanation: 'je voudrais + எண் + பெயர்ச்சொல்.' },
      { type: 'translate', prompt: 'மொத்தம் எவ்வளவு?', answer: 'Ça fait combien ?', accept: ['C’est combien ?'], explanation: 'நிலையான கேள்வி.' }
    ]
  },
  summary: [
    'boulangerie, boucherie, épicerie, librairie (≠ bibliothèque), supermarché, marché.',
    'Bonjour → Je voudrais… → Ça fait combien ? → Merci, au revoir.',
    'par carte, en espèces ; faire les courses ≠ faire du shopping.'
  ],
  conversationTips: [
    { fr: 'Vous avez des sacs ?', ta: 'பை இருக்கிறதா என்று கேட்க.' },
    { fr: 'C’est en promotion ?', ta: 'இது தள்ளுபடியில் இருக்கிறதா?' },
    { fr: 'Je peux avoir un sac, s’il vous plaît ?', ta: 'ஒரு பை தர முடியுமா?' }
  ]
};

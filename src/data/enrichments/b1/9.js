// Leçon B1-9 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'A2 நிலையில் உணர்வுகளின் அடிப்படை வடிவங்களைக் கற்றோம் (பாடம் A2-48). B1 நிலையில் உணர்வுக்கான காரணத்தை முழு வாக்கியத்தால் சொல்கிறோம்: ஒரே எழுவாய் (sujet) என்றால் de + அடிப்படை வினை (Je suis content de te voir), வேறு எழுவாய் என்றால் que + subjonctif (Je suis content que tu sois là). தமிழில் இந்த வேறுபாடு இல்லை.',
    mistakes: [
      { wrong: 'Je suis content que je te vois.', right: 'Je suis content de te voir.', why: 'ஒரே எழுவாய் (sujet) → de + அடிப்படை வினை.' },
      { wrong: 'Je suis triste que tu pars.', right: 'Je suis triste que tu partes.', why: 'உணர்வு + que → subjonctif.' },
      { wrong: 'J’ai envie que dormir.', right: 'J’ai envie de dormir.', why: 'avoir envie de + அடிப்படை வினை.' }
    ],
    tip: '"J’en ai marre", "Ça m’énerve" — நண்பர்களிடம் மட்டும்; அலுவலகத்தில் "Je suis un peu agacé" அல்லது "Cela me dérange".'
  },
  objectives: [
    'être + உணர்வுப் பெயரடை (adjectif) + de + அடிப்படை வினை கொண்டு உணர்வைக் காரணத்துடன் சொல்லுதல் (Je suis ravi de vous rencontrer).',
    'avoir peur de, avoir envie de, avoir honte de போன்ற avoir அமைப்புகளையும் être … que + subjonctif அமைப்பையும் பயன்படுத்துதல்.',
    'பேச்சு வழக்கையும் முறைசார் வெளிப்பாடுகளையும் சூழலுக்கு ஏற்பத் தேர்ந்தெடுத்தல்.'
  ],
  details: [
    {
      title: 'உணர்வு + காரணம்: de அல்லது que?',
      ta: 'ஒரு உணர்வையும் அதன் காரணத்தையும் ஒரே வாக்கியத்தில் சொல்லலாம். உணர்வை உணர்பவரும் காரணமான செயலைச் செய்பவரும் ஒருவரே என்றால்: பெயரடை (adjectif) + "de" + அடிப்படை வினை: "Je suis ravi de vous rencontrer" (உங்களைச் சந்தித்ததில் மகிழ்ச்சி). இருவர் வேறுபட்டால்: "que" + subjonctif (பாடம் B1-36): "Je suis content que tu sois là" (நீ இங்கே இருப்பதில் மகிழ்ச்சி). இது பாடம் B1-21-இல் கற்ற நோக்க அமைப்பைப் போன்றது.'
    },
    {
      title: 'avoir கொண்ட உணர்வுகள்',
      ta: 'சில உணர்வுகள் avoir + பெயர்ச்சொல் + de அமைப்பில் வருகின்றன: பயம், விருப்பம், வெட்கம், தேவை (பிரெஞ்சு வடிவங்கள் விதிகள் பகுதியில்). "J’ai envie de dormir" (தூங்க வேண்டும் போல் இருக்கிறது), "J’ai peur des chiens" (நாய்களைக் கண்டால் பயம் — de + les → des). வேறு எழுவாயுடன் (sujet) "avoir peur que" + subjonctif. இவற்றுடன் être பயன்படுத்துவது தமிழ் பேசுபவர்களின் அடிக்கடி வரும் தவறு; தமிழின் "எனக்கு … இருக்கிறது" அமைப்பை நினைவில் வைத்தால் avoir எளிதாகிறது.'
    },
    {
      title: 'பேச்சு வழக்கும் முறைசார் நடையும்',
      ta: 'உணர்வுகளைச் சொல்லும் பல தொடர்கள் பேச்சு வழக்கில் மட்டுமே பொருந்துகின்றன: "J’en ai marre !" (சலித்துவிட்டது!), "Ça m’énerve !" (எரிச்சலாக இருக்கிறது!), "Je suis crevé" (மிகவும் களைப்பு). அலுவலகம், மருத்துவர், நிர்வாகம் போன்ற இடங்களில் முறைசார் வடிவங்கள் தேவை: "Je suis très déçu", "Cela me préoccupe" (இது என்னைக் கவலைப்படுத்துகிறது), "Je vous remercie sincèrement". சூழலைப் பார்த்து நடையைத் தேர்ந்தெடுப்பது B1 நிலையின் முக்கியத் திறன்.'
    }
  ],
  rules: [
    { fr: 'être + content / ravi / triste / déçu / surpris + de + infinitif (même sujet)', ta: 'ஒரே எழுவாய் (sujet)' },
    { fr: 'être + adjectif + que + subjonctif (sujets différents)', ta: 'வேறு எழுவாய் (sujet)' },
    { fr: 'avoir peur de · avoir envie de · avoir honte de · avoir besoin de', ta: 'avoir அமைப்புகள்' },
    { fr: 'J’en ai marre · Ça m’énerve (oral) ↔ Cela me préoccupe · Je suis déçu (formel)', ta: 'நடை' }
  ],
  formation: [
    { pattern: 'sujet + être + adjectif + de + infinitif', ta: 'Nous sommes heureux de vous accueillir.' },
    { pattern: 'sujet + être + adjectif + que + sujet 2 + subjonctif', ta: 'Je suis désolé que vous ayez attendu.' }
  ],
  examples: [
    { fr: 'Je suis ravi de vous rencontrer.', ta: 'உங்களைச் சந்தித்ததில் மிக்க மகிழ்ச்சி.' },
    { fr: 'Je suis content que tu sois venu.', ta: 'நீ வந்ததில் மகிழ்ச்சி.' },
    { fr: 'J’ai peur des chiens.', ta: 'எனக்கு நாய்களைக் கண்டால் பயம்.' },
    { fr: 'J’ai envie de dormir.', ta: 'எனக்குத் தூங்க வேண்டும் போல் இருக்கிறது.' },
    { fr: 'Elle a honte de son erreur.', ta: 'அவள் தன் தவறுக்கு வெட்கப்படுகிறாள்.' },
    { fr: 'Je suis désolé que vous ayez attendu.', ta: 'நீங்கள் காத்திருக்க வேண்டியதற்கு வருந்துகிறேன்.' },
    { fr: 'J’en ai marre de ces embouteillages !', ta: 'இந்தப் போக்குவரத்து நெரிசல் எனக்குச் சலித்துவிட்டது!' },
    { fr: 'Cette situation me préoccupe beaucoup.', ta: 'இந்த நிலை என்னை மிகவும் கவலைப்படுத்துகிறது.' }
  ],
  comparison: {
    ta: 'ஒரே எழுவாய் (sujet) ↔ வேறு எழுவாய்.',
    items: [
      { fr: 'Je suis content de partir.', ta: 'நான் கிளம்புவதில் மகிழ்ச்சி' },
      { fr: 'Je suis content que tu partes.', ta: 'நீ கிளம்புவதில் மகிழ்ச்சி' },
      { fr: 'J’ai peur de tomber. / J’ai peur qu’il tombe.', ta: 'நான் விழுவேனோ / அவன் விழுவானோ என்ற பயம்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je suis ravi ___ vous rencontrer.', options: ['de', 'que', 'à'], answer: 0, explanation: 'ஒரே எழுவாய் (sujet) → de + அடிப்படை வினை.' },
      { type: 'choice', prompt: 'J’ ___ envie de voyager.', options: ['ai', 'suis', 'fais'], answer: 0, explanation: 'சரியான வடிவம்: avoir envie de.' },
      { type: 'choice', prompt: 'Je suis content que tu ___ là.', options: ['es', 'sois', 'être'], answer: 1, explanation: 'சரியான வடிவம்: que + subjonctif.' },
      { type: 'choice', prompt: 'J’ai peur ___ chiens.', options: ['des', 'de les', 'les'], answer: 0, explanation: 'சரியான வடிவம்: de + les → des.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Je suis désolé que vous ___ attendu. (avoir)', answer: 'ayez', explanation: 'சரியான வடிவம்: que + subjonctif → ayez.' },
      { type: 'fill', prompt: 'Elle a ___ de son erreur. (வெட்கம்)', answer: 'honte', explanation: 'சரியான வடிவம்: avoir honte de.' },
      { type: 'fill', prompt: 'Nous sommes heureux ___ vous accueillir.', answer: 'de', explanation: 'ஒரே எழுவாய் (sujet) → de.' },
      { type: 'fill', prompt: 'J’ai peur qu’il ___ en retard. (être)', answer: 'soit', explanation: 'சரியான வடிவம்: avoir peur que → subjonctif.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je suis content que je te vois.', answer: 'Je suis content de te voir.', explanation: 'ஒரே எழுவாய் (sujet) → de + அடிப்படை வினை.' },
      { type: 'fix', prompt: 'Je suis triste que tu pars.', answer: 'Je suis triste que tu partes.', explanation: 'சரியான வடிவம்: que + subjonctif.' },
      { type: 'translate', prompt: 'உங்களைச் சந்தித்ததில் மிக்க மகிழ்ச்சி.', answer: 'Je suis ravi de vous rencontrer.', accept: ['Je suis ravie de vous rencontrer.', 'Ravi de vous rencontrer.'], explanation: 'être ravi de + அடிப்படை வினை.' },
      { type: 'translate', prompt: 'நீ வந்ததில் மகிழ்ச்சி.', answer: 'Je suis content que tu sois venu.', accept: ['Je suis contente que tu sois venu.', 'Je suis content que tu sois venue.', 'Je suis contente que tu sois venue.'], explanation: 'சரியான வடிவம்: que + subjonctif passé.' }
    ]
  },
  summary: [
    'ஒரே எழுவாய் (sujet): être + பெயரடை (adjectif) + de + அடிப்படை வினை.',
    'வேறு எழுவாய் (sujet): être + பெயரடை (adjectif) + que + subjonctif.',
    'avoir peur / envie / honte de ; பேச்சு (J’en ai marre) ↔ முறைசார் (Cela me préoccupe).'
  ],
  conversationTips: [
    { fr: 'Ravi de faire votre connaissance.', ta: 'உங்களை அறிமுகம் செய்துகொண்டதில் மகிழ்ச்சி.' },
    { fr: 'Je suis désolé pour le retard.', ta: 'தாமதத்துக்கு மன்னிக்கவும்.' },
    { fr: 'Ça me fait plaisir !', ta: 'எனக்கு மகிழ்ச்சி!' }
  ]
};

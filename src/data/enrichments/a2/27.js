// Leçon A2-27 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் வினையின் வடிவம் செயப்படுபொருளின் பாலைப் பின்பற்றுவதில்லை. பிரெஞ்சில் avoir உடன் participe passé பொதுவாக மாறுவதில்லை; ஆனால் நேரடிச் செயப்படுபொருள் (COD) வினைக்கு முன்னால் வந்தால், participe அதனுடன் இணக்கம் (accord) பெறுகிறது: la lettre → je l’ai lue. இது எழுத்தில் மட்டுமே பெரும்பாலும் தெரிகிறது.',
    mistakes: [
      { wrong: 'Elle a mangée.', right: 'Elle a mangé.', why: 'avoir உடன் எழுவாயுடன் (sujet) இணக்கம் (accord) இல்லை.' },
      { wrong: 'Ta lettre ? Je l’ai lu.', right: 'Ta lettre ? Je l’ai lue.', why: 'COD (la lettre) முன்னால் → e.' },
      { wrong: 'Les fleurs que tu as offert sont belles.', right: 'Les fleurs que tu as offertes sont belles.', why: 'que = les fleurs, முன்னால் → es.' }
    ],
    tip: 'கேள்வி கேளுங்கள்: "என்ன / யாரை?" என்பதற்கான பதில் வினைக்கு முன்னால் இருக்கிறதா? ஆம் என்றால் இணக்கம் (accord), இல்லையென்றால் இல்லை.'
  },
  objectives: [
    'avoir உடன் participe passé எழுவாயுடன் (sujet) இணக்கம் (accord) பெறாது என்பதைப் பயன்படுத்துதல்.',
    'நேரடிப் பொருள் (COD) பிரதிப்பெயர் (le, la, les) வினைக்கு முன் வரும்போது இணக்கம் (accord) செய்தல்.',
    'que கொண்ட வாக்கியங்களில் இணக்கம் (accord) செய்தல் (la robe que j’ai achetée).'
  ],
  details: [
    {
      title: 'அடிப்படை விதி: இணக்கம் (accord) இல்லை',
      ta: 'பாடம் A2-26-இல் être உடன் participe passé எழுவாயுடன் இணக்கம் (accord) பெறுவதைக் கற்றோம். avoir உடன் இதற்கு நேர்மாறு: எழுவாய் (sujet) பெண்ணாக இருந்தாலும், பன்மையாக இருந்தாலும் participe மாறுவதில்லை: "Elle a mangé", "Ils ont mangé", "Nous avons fini". பெரும்பாலான passé composé வாக்கியங்கள் avoir எடுப்பதால், பெரும்பாலும் இணக்கம் இல்லை. இதுவே முதலில் நினைவில் வைக்க வேண்டிய விதி.'
    },
    {
      title: 'விதிவிலக்கு: நேரடிப் பொருள் (COD) முன்னால்',
      ta: 'ஒரே ஒரு சூழலில் avoir உடன் இணக்கம் (accord) வருகிறது: நேரடிச் செயப்படுபொருள் (COD) வினைக்கு முன்னால் இருக்கும்போது. இது பெரும்பாலும் le, la, les பிரதிப்பெயர்களுடன் (pronom) நடக்கிறது (பாடம் A2-9): "J’ai acheté la robe" (பொருள் பின்னால், மாற்றம் இல்லை) → "Je l’ai achetée" (பொருள் முன்னால், e சேர்கிறது). "Les clés ? Je les ai prises." மறைமுகப் பொருளுக்கு (lui, leur) இணக்கம் இல்லை: "Je lui ai parlé".'
    },
    {
      title: 'que உடன்',
      ta: 'தொடர்புப் பிரதிப்பெயர் (pronom) que (பாடம் A2-15) ஒரு பெயர்ச்சொல்லைக் குறிக்கும்போது, அந்தப் பெயர்ச்சொல் வினைக்கு முன்னால் இருக்கிறது; எனவே இணக்கம் (accord) வருகிறது: "La robe que j’ai achetée", "Les fleurs que tu as offertes". பெரும்பாலும் இந்த இணக்கம் ஒலியில் கேட்பதில்லை; ஆனால் சில participe-களில் கேட்கிறது: prise, mise, faite, écrite (இறுதி மெய்யெழுத்து ஒலிக்கிறது). எழுத்துத் தேர்வுகளில் இது முக்கியம்.'
    }
  ],
  rules: [
    { fr: 'avoir + participe passé : pas d’accord avec le sujet', ta: 'அடிப்படை விதி' },
    { fr: 'COD placé avant (le, la, l’, les) → accord : je l’ai lue', ta: 'பொருள் முன்னால்' },
    { fr: 'nom + que + sujet + avoir + participe accordé', ta: 'que உடன்' },
    { fr: 'COI (lui, leur) → pas d’accord : je lui ai parlé', ta: 'மறைமுகப் பொருளுக்கு (COI) இல்லை' }
  ],
  formation: [
    { pattern: 'nom féminin → pronom la / l’ + avoir + participe + e', ta: 'Cette maison ? Nous l’avons vendue.' },
    { pattern: 'nom pluriel + que + sujet + avoir + participe + s / es', ta: 'Les photos que j’ai prises.' }
  ],
  examples: [
    { fr: 'Elles ont fini leurs devoirs.', ta: 'அவர்கள் வீட்டுப்பாடத்தை முடித்தார்கள் (இணக்கம் (accord) இல்லை).' },
    { fr: 'Ta lettre ? Je l’ai lue hier.', ta: 'உன் கடிதமா? நேற்று படித்தேன்.' },
    { fr: 'Les clés ? Je les ai prises.', ta: 'சாவிகளா? நான் எடுத்தேன்.' },
    { fr: 'La robe que j’ai achetée est trop grande.', ta: 'நான் வாங்கிய உடை மிகவும் பெரியது.' },
    { fr: 'Les fleurs que tu m’as offertes sont magnifiques.', ta: 'நீ எனக்குக் கொடுத்த பூக்கள் மிக அழகானவை.' },
    { fr: 'Cette photo, c’est mon frère qui l’a faite.', ta: 'இந்தப் புகைப்படம், என் சகோதரன் எடுத்தது.' },
    { fr: 'Ma mère ? Je lui ai téléphoné ce matin.', ta: 'என் அம்மாவா? இன்று காலை அவருக்குத் தொலைபேசினேன் (இணக்கம் (accord) இல்லை).' },
    { fr: 'Les documents que vous avez envoyés sont arrivés.', ta: 'நீங்கள் அனுப்பிய ஆவணங்கள் வந்துவிட்டன.' }
  ],
  comparison: {
    ta: 'பொருள் பின்னால் / முன்னால்.',
    items: [
      { fr: 'J’ai pris la photo.', ta: 'பொருள் பின்னால் → pris (மாற்றம் இல்லை)' },
      { fr: 'Je l’ai prise.', ta: 'பொருள் முன்னால் (l’) → prise' },
      { fr: 'La photo que j’ai prise.', ta: 'que = la photo, முன்னால் → prise' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Elle a ___ un gâteau. (faire)', options: ['fait', 'faite', 'faits'], answer: 0, explanation: 'பொருள் பின்னால் → மாற்றம் இல்லை.' },
      { type: 'choice', prompt: 'La lettre ? Je l’ai ___ . (lire)', options: ['lu', 'lue', 'lus'], answer: 1, explanation: 'la lettre முன்னால் → lue.' },
      { type: 'choice', prompt: 'Ils ont ___ . (manger)', options: ['mangé', 'mangés', 'mangées'], answer: 0, explanation: 'avoir உடன் எழுவாயுடன் (sujet) இணக்கம் (accord) இல்லை.' },
      { type: 'choice', prompt: 'Les photos que j’ai ___ . (prendre)', options: ['pris', 'prises', 'prise'], answer: 1, explanation: 'les photos (பெண்பால் பன்மை) முன்னால் → prises.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Tes chaussures ? Je les ai ___ . (mettre)', answer: 'mises', explanation: 'les chaussures (பெண்பால் பன்மை) → mises.' },
      { type: 'fill', prompt: 'Nous avons ___ la maison. (vendre)', answer: 'vendu', explanation: 'பொருள் பின்னால் → vendu.' },
      { type: 'fill', prompt: 'Cette maison, nous l’avons ___ . (vendre)', answer: 'vendue', explanation: 'l’ = la maison, முன்னால் → vendue.' },
      { type: 'fill', prompt: 'Ma sœur ? Je lui ai ___ . (parler)', answer: 'parlé', explanation: 'COI → இணக்கம் (accord) இல்லை.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Elle a mangée une pomme.', answer: 'Elle a mangé une pomme.', explanation: 'avoir, பொருள் பின்னால் → மாற்றம் இல்லை.' },
      { type: 'fix', prompt: 'La voiture que j’ai acheté est rouge.', answer: 'La voiture que j’ai achetée est rouge.', explanation: 'சரியான வடிவம்: que = la voiture → achetée.' },
      { type: 'translate', prompt: 'உன் கடிதமா? நான் அதைப் படித்தேன்.', answer: 'Ta lettre ? Je l’ai lue.', accept: ["Ta lettre ? Je l'ai lue."], explanation: 'சரியான வடிவம்: la lettre → lue.' },
      { type: 'translate', prompt: 'நான் எடுத்த புகைப்படங்கள் அழகானவை.', answer: 'Les photos que j’ai prises sont belles.', accept: ["Les photos que j'ai prises sont belles."], explanation: 'சரியான வடிவம்: que = les photos → prises.' }
    ]
  },
  summary: [
    'avoir + participe: எழுவாயுடன் (sujet) இணக்கம் (accord) இல்லை.',
    'நேரடிப் பொருள் (COD) முன்னால் (le, la, les, que) → இணக்கம் (accord): je l’ai lue.',
    'மறைமுகப் பொருள் (lui, leur) → இணக்கம் (accord) இல்லை.'
  ],
  conversationTips: [
    { fr: 'Tu l’as vue, la nouvelle voisine ?', ta: 'புதிய அண்டை வீட்டுக்காரியைப் பார்த்தாயா?' },
    { fr: 'Je les ai déjà faites, les courses.', ta: 'பொருட்களை ஏற்கெனவே வாங்கிவிட்டேன்.' },
    { fr: 'C’est la meilleure décision que j’ai prise.', ta: 'நான் எடுத்த சிறந்த முடிவு இது.' }
  ]
};

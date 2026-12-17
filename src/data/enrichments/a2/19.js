// Leçon A2-19 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் பெயரடையுடன் (adjectif) "-ஆக" சேர்த்து வினையடை அமைக்கிறோம்: மெதுவான → மெதுவாக. பிரெஞ்சில் பெரும்பாலும் பெண்பால் பெயரடையுடன் -ment சேர்க்கப்படுகிறது: lente → lentement. சில முடிவுகளுக்குத் தனி விதிகள், சில வினையடைகள் முழுவதும் ஒழுங்கற்றவை (bien, mal).',
    mistakes: [
      { wrong: 'Il parle lentment.', right: 'Il parle lentement.', why: 'பெண்பால் வடிவம் lente + ment.' },
      { wrong: 'Elle chante bonnement.', right: 'Elle chante bien.', why: 'bon → bien (ஒழுங்கற்றது).' },
      { wrong: 'évidentment', right: 'évidemment', why: '-ent → -emment.' }
    ],
    tip: '-amment, -emment இரண்டும் ஒரே மாதிரி ("அமான்") ஒலிக்கின்றன; எழுத்தில் மட்டும் வேறுபாடு.'
  },
  objectives: [
    'பெண்பால் பெயரடை (adjectif) + -ment கொண்டு வினையடை அமைத்தல்.',
    'உயிரெழுத்து, -ant, -ent முடிவுகளுக்கான சிறப்பு விதிகளைப் பயன்படுத்துதல்.',
    'bien, mal, vite போன்ற ஒழுங்கற்ற வினையடைகளைப் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'பொது விதி',
      ta: 'ஒரு செயல் எப்படி நடக்கிறது என்பதைச் சொல்லும் வினையடைகள் பெரும்பாலும் -ment-இல் முடிகின்றன; தமிழின் "-ஆக" விகுதிக்கு இணையானது. அமைக்க: பெயரடையின் (adjectif) பெண்பால் வடிவத்தை எடுத்து -ment சேர்க்கவும். மெதுவான (lent) → பெண்பால் lente → lentement (மெதுவாக). மகிழ்ச்சியான (heureux) → heureuse → heureusement (நல்லவேளையாக). இந்த வினையடைகள் மாறுவதில்லை; பால், எண் இணக்கம் (accord) இல்லை.'
    },
    {
      title: 'சிறப்பு முடிவுகள்',
      ta: 'பெயரடை (adjectif) ஆண்பாலில் உயிரெழுத்தில் முடிந்தால், ஆண்பால் வடிவத்துடன் நேரடியாக -ment: உண்மையான → vraiment, மரியாதையான → poliment. -ant-இல் முடிந்தால் -amment, -ent-இல் முடிந்தால் -emment: சரளமான → couramment, வெளிப்படையான → évidemment. இந்த இரண்டு முடிவுகளும் ஒரே மாதிரி ஒலிக்கின்றன. "சரளமாகப் பேசுகிறேன்" என்பது வேலை விண்ணப்பங்களில் அடிக்கடி வருகிறது.'
    },
    {
      title: 'ஒழுங்கற்றவையும் இடமும்',
      ta: 'சில அடிப்படை வினையடைகள் இந்த விதியைப் பின்பற்றுவதில்லை: நல்ல → bien (நன்றாக), மோசமான → mal (மோசமாக), வேகம் → vite (வேகமாக). வினையடை பொதுவாக இணைக்கப்பட்ட வினைக்குப் பின் வருகிறது: "Il conduit prudemment". passé composé-இல் நீண்ட -ment வினையடைகள் பெரும்பாலும் participe-க்குப் பின்; bien, mal, vite போன்ற குறுகியவை துணை வினைக்குப் (auxiliaire) பின்: "J’ai bien dormi".'
    }
  ],
  rules: [
    { fr: 'adjectif féminin + -ment : lente → lentement', ta: 'பொது விதி' },
    { fr: 'adjectif en voyelle : masculin + -ment : vrai → vraiment', ta: 'உயிரெழுத்து முடிவு' },
    { fr: '-ant → -amment · -ent → -emment', ta: 'couramment, évidemment' },
    { fr: 'bon → bien · mauvais → mal · rapide → vite / rapidement', ta: 'ஒழுங்கற்றவை' }
  ],
  formation: [
    { pattern: 'sujet + verbe + adverbe', ta: 'Il conduit prudemment.' },
    { pattern: 'Adverbe, + phrase.', ta: 'Heureusement, le bus est arrivé.' }
  ],
  examples: [
    { fr: 'Parlez lentement, s’il vous plaît.', ta: 'தயவுசெய்து மெதுவாகப் பேசுங்கள்.' },
    { fr: 'Elle parle couramment trois langues.', ta: 'அவள் மூன்று மொழிகள் சரளமாகப் பேசுகிறாள்.' },
    { fr: 'Heureusement, il n’y avait pas de retard.', ta: 'நல்லவேளையாக, தாமதம் இல்லை.' },
    { fr: 'Il conduit prudemment avec les enfants.', ta: 'குழந்தைகளுடன் அவன் கவனமாக ஓட்டுகிறான்.' },
    { fr: 'Tu as vraiment fini ?', ta: 'உண்மையிலேயே முடித்துவிட்டாயா?' },
    { fr: 'Évidemment, je viens avec toi !', ta: 'நிச்சயமாக, உன்னுடன் வருகிறேன்!' },
    { fr: 'J’ai bien dormi cette nuit.', ta: 'இந்த இரவு நன்றாகத் தூங்கினேன்.' },
    { fr: 'Répondez poliment au client.', ta: 'வாடிக்கையாளருக்கு மரியாதையாகப் பதில் சொல்லுங்கள்.' }
  ],
  comparison: {
    ta: 'பெயரடை (பெயர்ச்சொல்லை விவரிக்கிறது) / வினையடை (வினையை விவரிக்கிறது).',
    items: [
      { fr: 'un train rapide / il roule rapidement', ta: 'வேகமான ரயில் / வேகமாகச் செல்கிறது' },
      { fr: 'une réponse polie / répondre poliment', ta: 'மரியாதையான பதில் / மரியாதையாகப் பதில் சொல்லுதல்' },
      { fr: 'un bon cuisinier / il cuisine bien', ta: 'நல்ல சமையல்காரர் / நன்றாகச் சமைக்கிறார்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'lent → ___', options: ['lentment', 'lentement', 'lentamment'], answer: 1, explanation: 'பெண்பால் lente + ment.' },
      { type: 'choice', prompt: 'vrai → ___', options: ['vraiment', 'vraiement', 'vraimment'], answer: 0, explanation: 'உயிரெழுத்து முடிவு: ஆண்பால் + ment.' },
      { type: 'choice', prompt: 'Il chante ___ . (நன்றாக)', options: ['bon', 'bien', 'bonnement'], answer: 1, explanation: 'சரியான வடிவம்: bon → bien.' },
      { type: 'choice', prompt: 'courant → ___', options: ['couramment', 'courantment', 'couremment'], answer: 0, explanation: 'சரியான வடிவம்: -ant → -amment.' }
    ],
    medium: [
      { type: 'fill', prompt: 'heureux → ___', answer: 'heureusement', explanation: 'பெண்பால் heureuse + ment.' },
      { type: 'fill', prompt: 'évident → ___', answer: 'évidemment', explanation: 'சரியான வடிவம்: -ent → -emment.' },
      { type: 'fill', prompt: 'Il conduit ___ . (prudent → கவனமாக)', answer: 'prudemment', explanation: 'சரியான வடிவம்: -ent → -emment.' },
      { type: 'fill', prompt: 'Elle a ___ dormi. (மோசமாக)', answer: 'mal', explanation: 'சரியான வடிவம்: mauvais → mal.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Parlez lentment, s’il vous plaît.', answer: 'Parlez lentement, s’il vous plaît.', explanation: 'சரியான வடிவம்: lente + ment.' },
      { type: 'fix', prompt: 'Il travaille bonnement.', answer: 'Il travaille bien.', explanation: 'சரியான வடிவம்: bon → bien.' },
      { type: 'translate', prompt: 'நான் சரளமாகத் தமிழ் பேசுகிறேன்.', answer: 'Je parle couramment tamoul.', accept: ['Je parle tamoul couramment.'], explanation: 'சரியான வடிவம்: courant → couramment.' },
      { type: 'translate', prompt: 'நல்லவேளையாக, பேருந்து வந்தது.', answer: 'Heureusement, le bus est arrivé.', explanation: 'heureusement வாக்கியத் தொடக்கத்தில்.' }
    ]
  },
  summary: [
    'பெண்பால் பெயரடை (adjectif) + -ment = வினையடை (lentement).',
    'உயிரெழுத்து → vraiment ; -ant → -amment ; -ent → -emment.',
    'bien, mal, vite — ஒழுங்கற்றவை.'
  ],
  conversationTips: [
    { fr: 'Vraiment ?', ta: 'உண்மையாகவா?' },
    { fr: 'Absolument !', ta: 'நிச்சயமாக!' },
    { fr: 'Malheureusement, je ne peux pas venir.', ta: 'துரதிருஷ்டவசமாக, என்னால் வர முடியாது.' }
  ]
};

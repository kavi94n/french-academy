// Leçon B2-29 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் கடந்த காலம் பெரும்பாலும் ஒரே வடிவம்; "-கொண்டிருந்தான்", "-இருந்தான்" என்று துணைகளால் நுணுக்கம் தருகிறோம். பிரெஞ்சில் நான்கு கடந்த காலங்கள், ஒவ்வொன்றும் தனிப் பங்கு. சில வினைகளின் பொருள் காலத்தைப் பொறுத்து மாறுகிறது: "je savais" (தெரிந்திருந்தது) ↔ "j’ai su" (தெரிந்துகொண்டேன்). imparfait மரியாதையையும் பரிந்துரையையும் கூடக் காட்டுகிறது.',
    mistakes: [
      { wrong: 'Hier, je voyais un film au cinéma.', right: 'Hier, j’ai vu un film au cinéma.', why: 'முடிந்த நிகழ்வு → passé composé.' },
      { wrong: 'Je veux vous demander un service. (மிகவும் நேரடி)', right: 'Je voulais vous demander un service.', why: 'imparfait → மரியாதை.' },
      { wrong: 'Il devait se tromper. (= அவன் தவறு செய்திருக்க வேண்டும்)', right: 'Il a dû se tromper.', why: 'கடந்தகால அனுமானம் → a dû.' }
    ],
    tip: '"Et si on + imparfait ?" ஒரு பரிந்துரை: "Et si on allait au cinéma ?" (சினிமாவுக்குப் போனால் என்ன?).'
  },
  objectives: [
    'நான்கு கடந்த காலங்களின் பங்கை வேறுபடுத்துதல் (passé composé, passé simple, imparfait, plus-que-parfait).',
    'imparfait-இன் சிறப்புப் பயன்களைப் பயன்படுத்துதல் (மரியாதை, Et si on… ? பரிந்துரை).',
    'காலத்தைப் பொறுத்துப் பொருள் மாறும் வினைகளைப் புரிந்துகொள்ளுதல் (savoir, connaître, devoir, pouvoir, vouloir).'
  ],
  details: [
    {
      title: 'நான்கு காலங்களின் பங்கு',
      ta: 'B2 நிலையில் கடந்த காலங்களின் முழுப் படத்தைப் பார்க்கிறோம். முடிந்த கடந்த காலம்: முடிந்த ஒரு நிகழ்வு, பெரும்பாலும் இன்றுடன் தொடர்புடையது; பேச்சிலும் அன்றாட எழுத்திலும். passé simple: அதே பொருள், ஆனால் இலக்கியம், வரலாறு மட்டும் (பாடம் B2-17). imparfait: பின்னணி, விவரணை, பழக்கம், நீண்ட செயல். plus-que-parfait: மற்றொரு கடந்த செயலுக்கு முந்தையது (பாடம் B2-15). ஒரு கதையில் இவை சேர்ந்து காலத்தின் ஆழத்தை உருவாக்குகின்றன.'
    },
    {
      title: 'imparfait-இன் சிறப்புப் பயன்கள்',
      ta: 'imparfait கடந்த காலத்தைக் குறிக்காமலும் பயன்படுகிறது. மரியாதை: "Je voulais vous demander…" (உங்களிடம் கேட்க விரும்பினேன்) நிகழ்காலத்தை விட மென்மையானது; கடைகளில், அலுவலகங்களில் இது இயல்பானது. பரிந்துரை: "Et si on", அதன் பின் imparfait (… செய்தால் என்ன?). வருத்தம்: "Si seulement j’avais…" (பாடம் B2-15). நடக்காத நிபந்தனை: "si" உடன் imparfait, பின் conditionnel présent. இந்தப் பயன்கள் அன்றாடப் பேச்சில் மிகவும் அதிகம்.'
    },
    {
      title: 'பொருள் மாறும் வினைகள்',
      ta: 'சில வினைகளின் பொருள் காலத்தைப் பொறுத்து மாறுகிறது. அறிதல்: imparfait-இல் "தெரிந்திருந்தது" (நிலை), முடிந்த கடந்த காலத்தில் "தெரிந்துகொண்டேன்" (ஒரு கணம்). கடமை: imparfait-இல் "வர வேண்டியிருந்தது" (திட்டம், ஒருவேளை நடக்கவில்லை), முடிந்த கடந்த காலத்தில் "வர வேண்டியதாயிற்று" அல்லது "தவறு செய்திருக்க வேண்டும்" (அனுமானம்). இயலுதல்: imparfait-இல் வாய்ப்பு இருந்தது; முடிந்த காலத்தில் உண்மையில் செய்ய முடிந்தது. சூழலே பொருளைத் தெளிவாக்குகிறது.'
    }
  ],
  rules: [
    { fr: 'passé composé (oral, événement) · passé simple (écrit littéraire) · imparfait (décor, habitude) · plus-que-parfait (antériorité)', ta: 'நான்கு காலங்கள்' },
    { fr: 'Je voulais vous demander… (politesse) · Et si on + imparfait ? (suggestion)', ta: 'imparfait சிறப்புப் பயன்கள்' },
    { fr: 'je savais (état) ≠ j’ai su (découverte) · je connaissais ≠ j’ai connu (rencontré)', ta: 'savoir, connaître' },
    { fr: 'il devait venir (prévu) ≠ il a dû venir (obligé / supposition) · je pouvais ≠ j’ai pu (réussi)', ta: 'devoir, pouvoir' }
  ],
  formation: [
    { pattern: 'Je voulais / Je venais + infinitif (politesse)', ta: 'Je venais vous demander un renseignement.' },
    { pattern: 'Et si on + imparfait ?', ta: 'Et si on partait en week-end ?' }
  ],
  examples: [
    { fr: 'Je voulais vous demander un service.', ta: 'உங்களிடம் ஒரு உதவி கேட்க விரும்பினேன் (மரியாதை).' },
    { fr: 'Et si on partait en week-end ?', ta: 'வார இறுதியில் எங்காவது போனால் என்ன?' },
    { fr: 'Je savais qu’il viendrait.', ta: 'அவன் வருவான் என்று எனக்குத் தெரிந்திருந்தது.' },
    { fr: 'J’ai su la vérité hier.', ta: 'நேற்றுதான் உண்மை தெரிந்தது.' },
    { fr: 'Il devait venir, mais il a eu un empêchement.', ta: 'அவன் வர வேண்டியிருந்தது, ஆனால் ஒரு தடை ஏற்பட்டது.' },
    { fr: 'Il n’est pas là, il a dû se tromper de jour.', ta: 'அவன் இல்லை, நாளைத் தவறாகப் புரிந்திருக்க வேண்டும்.' },
    { fr: 'J’ai connu mon meilleur ami à l’université.', ta: 'என் நெருங்கிய நண்பனைப் பல்கலைக்கழகத்தில் சந்தித்தேன்.' },
    { fr: 'Le roi mourut en 1715.', ta: 'அரசன் 1715 இல் இறந்தார் (passé simple).' }
  ],
  comparison: {
    ta: 'ஒரே வினை, இரண்டு பொருள்கள்.',
    items: [
      { fr: 'Je savais. / J’ai su.', ta: 'தெரிந்திருந்தது / தெரிந்துகொண்டேன்' },
      { fr: 'Je pouvais. / J’ai pu.', ta: 'முடியும் நிலை இருந்தது / செய்ய முடிந்தது' },
      { fr: 'Il devait venir. / Il a dû venir.', ta: 'வர வேண்டியிருந்தது / வர வேண்டியதாயிற்று' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Politesse : Je ___ vous demander un renseignement.', options: ['voulais', 'veux', 'voudrai'], answer: 0, explanation: 'imparfait → மரியாதை.' },
      { type: 'choice', prompt: 'Suggestion : Et si on ___ au cinéma ?', options: ['allait', 'va', 'est allé'], answer: 0, explanation: 'சரியான வடிவம்: Et si on + imparfait.' },
      { type: 'choice', prompt: 'Découverte soudaine : J’___ la nouvelle ce matin.', options: ['ai su', 'savais', 'sus'], answer: 0, explanation: 'கணம் → ai su.' },
      { type: 'choice', prompt: 'Supposition : Il n’est pas là, il ___ oublier.', options: ['a dû', 'devait', 'doit'], answer: 0, explanation: 'அனுமானம் → a dû.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Quand j’étais petit, je ___ au foot tous les jours. (jouer)', answer: 'jouais', explanation: 'பழக்கம் → imparfait.' },
      { type: 'fill', prompt: 'Il ___ venir, mais il a eu un problème. (devoir, prévu)', answer: 'devait', explanation: 'திட்டம் → devait.' },
      { type: 'fill', prompt: 'Grâce à toi, j’ai ___ finir à temps. (pouvoir, réussi)', answer: 'pu', explanation: 'சரியான வடிவம்: j’ai pu.' },
      { type: 'fill', prompt: 'J’ai ___ cet ami à Paris. (connaître, rencontré)', answer: 'connu', explanation: 'j’ai connu = சந்தித்தேன்.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je veux vous demander si vous êtes libre. (plus poli)', answer: 'Je voulais vous demander si vous étiez libre.', accept: ['Je voulais vous demander si vous êtes libre.'], explanation: 'imparfait → மரியாதை.' },
      { type: 'fix', prompt: 'Il devait se tromper de jour, il n’est pas venu. (supposition)', answer: 'Il a dû se tromper de jour, il n’est pas venu.', accept: ["Il a dû se tromper de jour, il n'est pas venu."], explanation: 'அனுமானம் → a dû.' },
      { type: 'translate', prompt: 'வார இறுதியில் எங்காவது போனால் என்ன?', answer: 'Et si on partait en week-end ?', explanation: 'சரியான வடிவம்: Et si on + imparfait.' },
      { type: 'translate', prompt: 'நேற்றுதான் உண்மை தெரிந்தது.', answer: 'J’ai su la vérité hier.', accept: ["J'ai su la vérité hier.", 'C’est hier que j’ai su la vérité.', "C'est hier que j'ai su la vérité."], explanation: 'சரியான வடிவம்: j’ai su.' }
    ]
  },
  summary: [
    'passé composé (நிகழ்வு, பேச்சு), passé simple (இலக்கியம்), imparfait (பின்னணி, பழக்கம்), plus-que-parfait (முந்தையது).',
    'imparfait: மரியாதை (Je voulais…), பரிந்துரை (Et si on…?).',
    'je savais ≠ j’ai su; il devait ≠ il a dû; je pouvais ≠ j’ai pu.'
  ],
  conversationTips: [
    { fr: 'Je voulais juste savoir si ça allait.', ta: 'எல்லாம் சரியா என்று தெரிந்துகொள்ள விரும்பினேன், அவ்வளவுதான்.' },
    { fr: 'Et si on commandait une pizza ?', ta: 'பீட்சா ஆர்டர் செய்தால் என்ன?' },
    { fr: 'Je ne savais pas !', ta: 'எனக்குத் தெரியாது!' }
  ]
};

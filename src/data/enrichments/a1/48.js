// Leçon A1-48 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'இலங்கை, இந்தியக் கல்வி முறையும் பிரெஞ்சு முறையும் வேறு. பிரான்ஸில்: l’école (தொடக்கப் பள்ளி, 6–11 வயது), le collège (11–15), le lycée (15–18, இறுதியில் le baccalauréat), பிறகு l’université. "collège" என்பது கல்லூரி அல்ல; நடுநிலைப் பள்ளி.',
    mistakes: [
      { wrong: 'Mon fils va au collège à 19 ans. (கல்லூரி என்ற பொருளில்)', right: 'Mon fils va à l’université à 19 ans.', why: 'collège = நடுநிலைப் பள்ளி ; பல்கலைக்கழகம் = université.' },
      { wrong: 'J’étudie à la maths.', right: 'J’étudie les maths.', why: 'பாடத்துக்கு முன் le, la, les.' },
      { wrong: 'Je ne comprends.', right: 'Je ne comprends pas.', why: 'எதிர்மறைக்கு (négation) ne … pas இரண்டும்.' }
    ],
    tip: 'வகுப்பில் தேவையான மூன்று கேள்விகளை மனப்பாடம் செய்யுங்கள்: Vous pouvez répéter ? Comment on dit … en français ? Qu’est-ce que ça veut dire ?'
  },
  objectives: [
    'பிரெஞ்சுக் கல்வி நிலைகளையும் பள்ளிப் பாடங்களையும் சொல்லுதல்.',
    'வகுப்பறைப் பொருட்களின் பெயர்களைச் சொல்லுதல்.',
    'வகுப்பில் உதவி கேட்கும் தொடர்களைப் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'பிரெஞ்சுக் கல்வி நிலைகள்',
      ta: 'பிரான்ஸில் குழந்தைகள் மூன்று வயதில் l’école maternelle (மழலையர் பள்ளி) தொடங்குகிறார்கள். பிறகு l’école élémentaire (தொடக்கப் பள்ளி), le collège (நடுநிலைப் பள்ளி), le lycée (உயர்நிலைப் பள்ளி). உயர்நிலைப் பள்ளியின் இறுதியில் le baccalauréat (பேச்சில் le bac) என்ற தேர்வு. அதன் பின் l’université (பேச்சில் la fac). பெற்றோர் பள்ளி அலுவலகத்துடன் பேசும்போது இந்தச் சொற்கள் அவசியம்.'
    },
    {
      title: 'பாடங்களும் பொருட்களும்',
      ta: 'பள்ளிப் பாடங்களின் பெயர்கள் எப்போதும் article-உடன் வருகின்றன; கணிதம் பிரெஞ்சில் பன்மை: les maths. உங்களுக்குப் பிடித்த பாடத்தைச் சொல்ல "ma matière préférée, c’est" என்ற தொடர் பயன்படுகிறது. வகுப்பறைப் பொருட்களான நோட்டுப் புத்தகம், பேனா, பென்சில், அழிப்பான், பென்சில் பெட்டி, பள்ளிப் பை ஆகியவற்றின் பெயர்கள் சொற்களஞ்சியப் பகுதியில் உள்ளன. குழந்தைகளுடன் பள்ளிப் பையைத் தயார் செய்யும்போது இவற்றைப் பிரெஞ்சில் சொல்லிப் பழகுங்கள்.'
    },
    {
      title: 'வகுப்பில் பேசுதல்',
      ta: 'புரியாதபோது தயங்காமல் கேளுங்கள்; பிரெஞ்சு ஆசிரியர்கள் கேள்விகளை வரவேற்கிறார்கள். "Je ne comprends pas" (எனக்குப் புரியவில்லை), "Vous pouvez répéter, s’il vous plaît ?" (மீண்டும் சொல்ல முடியுமா?), "Comment on dit … en français ?" (… என்பதைப் பிரெஞ்சில் எப்படிச் சொல்வது?), "Comment ça s’écrit ?" (அது எப்படி எழுதப்படுகிறது?). ஆசிரியரிடம் எப்போதும் vous பயன்படுத்துங்கள்.'
    }
  ],
  rules: [
    { fr: 'l’école → le collège → le lycée → l’université', ta: 'கல்வி நிலைகள்' },
    { fr: 'étudier / apprendre + le, la, les + matière', ta: 'பாடத்துக்கு article' },
    { fr: 'aller à l’école / au collège / au lycée / à la fac', ta: 'பள்ளிக்குப் போதல்' },
    { fr: 'Vous pouvez répéter ? · Comment on dit… ?', ta: 'வகுப்பில் உதவி கேட்டல்' }
  ],
  formation: [
    { pattern: 'Ma matière préférée, c’est + le / la / les + matière.', ta: 'Ma matière préférée, c’est le français.' },
    { pattern: 'Comment on dit + mot + en français ?', ta: 'ஒரு சொல்லைக் கேட்க' }
  ],
  examples: [
    { fr: 'Ma fille va au collège en bus.', ta: 'என் மகள் பேருந்தில் நடுநிலைப் பள்ளிக்குப் போகிறாள்.' },
    { fr: 'Mon fils est au lycée, il passe le bac cette année.', ta: 'என் மகன் உயர்நிலைப் பள்ளியில் இருக்கிறான்; இந்த ஆண்டு bac தேர்வு எழுதுகிறான்.' },
    { fr: 'J’étudie l’informatique à la fac.', ta: 'நான் பல்கலைக்கழகத்தில் கணினியியல் படிக்கிறேன்.' },
    { fr: 'Ma matière préférée, c’est les maths.', ta: 'எனக்குப் பிடித்த பாடம் கணிதம்.' },
    { fr: 'N’oublie pas ton cahier et ta trousse !', ta: 'உன் நோட்டுப் புத்தகத்தையும் பென்சில் பெட்டியையும் மறக்காதே!' },
    { fr: 'Pardon, je ne comprends pas.', ta: 'மன்னிக்கவும், எனக்குப் புரியவில்லை.' },
    { fr: 'Comment on dit « பேனா » en français ? — Un stylo.', ta: '"பேனா" என்பதைப் பிரெஞ்சில் எப்படிச் சொல்வது? — Un stylo.' },
    { fr: 'L’examen est lundi prochain.', ta: 'தேர்வு அடுத்த திங்கள்.' }
  ],
  comparison: {
    ta: 'ஒத்த ஒலி, வேறு பொருள்: collège என்பது கல்லூரி அல்ல.',
    items: [
      { fr: 'le collège', ta: 'நடுநிலைப் பள்ளி (11–15 வயது)' },
      { fr: 'le lycée', ta: 'உயர்நிலைப் பள்ளி (15–18 வயது)' },
      { fr: 'l’université / la fac', ta: 'பல்கலைக்கழகம்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'On écrit avec…', options: ['un stylo', 'une gomme', 'un cartable'], answer: 0, explanation: 'பேனாவால் எழுதுகிறோம் = un stylo.' },
      { type: 'choice', prompt: 'Entre 11 et 15 ans, on va…', options: ['au lycée', 'au collège', 'à l’université'], answer: 1, explanation: '11–15 வயது = collège.' },
      { type: 'choice', prompt: 'Pour demander de redire : « Vous pouvez ___ ? »', options: ['répéter', 'écrire', 'partir'], answer: 0, explanation: 'மீண்டும் சொல்ல = répéter.' },
      { type: 'choice', prompt: 'J’étudie ___ histoire.', options: ['l’', 'la', 'le'], answer: 0, explanation: 'உயிரெழுத்துக்கு முன் l’.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Il va ___ lycée à pied.', answer: 'au', explanation: 'à + le இணைந்து au: au lycée.' },
      { type: 'fill', prompt: 'Pour effacer, j’utilise une ___ .', answer: 'gomme', explanation: 'அழிப்பான் = une gomme.' },
      { type: 'fill', prompt: 'Comment on ___ « பேனா » en français ? (dire)', answer: 'dit', explanation: 'on உடன் il வடிவம்: on dit.' },
      { type: 'fill', prompt: 'L’examen de fin de lycée, c’est le ___ .', answer: 'bac', accept: ['baccalauréat'], explanation: 'உயர்நிலைப் பள்ளி இறுதித் தேர்வு = le bac.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je ne comprends.', answer: 'Je ne comprends pas.', explanation: 'ne … pas இரண்டும் தேவை.' },
      { type: 'fix', prompt: 'J’étudie à la maths.', answer: 'J’étudie les maths.', explanation: 'படிக்கும் பாடத்துக்கு à இல்லை: étudier les maths.' },
      { type: 'translate', prompt: 'எனக்குப் பிடித்த பாடம் பிரெஞ்சு.', answer: 'Ma matière préférée, c’est le français.', explanation: 'matière பெண்பால் → ma, préférée.' },
      { type: 'translate', prompt: 'மீண்டும் சொல்ல முடியுமா, தயவுசெய்து?', answer: 'Vous pouvez répéter, s’il vous plaît ?', accept: ['Pouvez-vous répéter, s’il vous plaît ?'], explanation: 'ஆசிரியரிடம் vous.' }
    ]
  },
  summary: [
    'école → collège → lycée (bac) → université ; collège ≠ கல்லூரி.',
    'பாடங்கள் article-உடன்: les maths, le français, l’histoire.',
    'Je ne comprends pas ; Vous pouvez répéter ? ; Comment on dit… ?'
  ],
  conversationTips: [
    { fr: 'Ça s’écrit comment ?', ta: 'ஒரு சொல்லின் எழுத்துக்கூட்டலைக் கேட்க.' },
    { fr: 'Je voudrais parler au professeur de mon fils.', ta: 'மகனின் ஆசிரியரைச் சந்திக்க விரும்புவதாகச் சொல்ல.' },
    { fr: 'Plus lentement, s’il vous plaît.', ta: 'மெதுவாகப் பேசச் சொல்ல.' }
  ]
};

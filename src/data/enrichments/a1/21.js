// Leçon A1-21 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  objectives: [
    'பெயரடையைப் (adjectif) பெயர்ச்சொல்லின் பாலுக்கு ஏற்ப மாற்றுதல் (grand → grande).',
    'பெயரடையைப் (adjectif) பெயர்ச்சொல்லின் எண்ணுக்கு ஏற்ப மாற்றுதல் (grand → grands).',
    'சிறப்பு முடிவுகளையும் ஒழுங்கற்ற பெயரடைகளையும் (heureuse, belle, vieille) சரியாக எழுதுதல்.'
  ],
  details: [
    {
      title: 'இணக்கம் (accord) என்றால் என்ன?',
      ta: 'பிரெஞ்சில் பெயரடை (adjectif) தான் விவரிக்கும் பெயர்ச்சொல்லின் பாலையும் எண்ணையும் பின்பற்ற வேண்டும்; இதை இணக்கம் (accord) என்கிறோம். பெண்பாலுக்கு -e, பன்மைக்கு -s, பெண்பால் பன்மைக்கு -es: un grand jardin, une grande maison, des grands jardins, des grandes maisons. தமிழில் "பெரிய" எப்போதும் "பெரிய" தான்; பிரெஞ்சில் நான்கு வடிவங்கள் இருக்கலாம்.'
    },
    {
      title: 'சிறப்பு முடிவுகள்',
      ta: 'சில முடிவுகள் பெண்பாலில் மாறுகின்றன: மகிழ்ச்சியைக் குறிக்கும் heureux என்பது heureuse ஆகிறது, நல்ல என்ற பொருளுடைய bon என்பது bonne ஆகிறது (முழுப் பட்டியல் விதிகள் பகுதியில்). பெயரடை (adjectif) ஏற்கெனவே e-இல் முடிந்தால் பெண்பாலில் எந்த மாற்றமும் இல்லை: rapide. ஏற்கெனவே s அல்லது x-இல் முடிந்தால் ஆண்பால் பன்மையிலும் மாற்றம் இல்லை. எழுதும்போது பெயர்ச்சொல்லின் பாலையும் எண்ணையும் முதலில் பார்த்து, பிறகு பெயரடையை எழுதுங்கள்.'
    },
    {
      title: 'உச்சரிப்பும் ஒழுங்கற்றவையும்',
      ta: 'பெண்பால் -e சேரும்போது, முன்னால் இருக்கும் ஒலிக்காத மெய்யெழுத்து ஒலிக்கத் தொடங்குகிறது: petit ("பெத்தி") → petite ("பெத்தீத்"), grand ("க்ரான்") → grande ("க்ரான்ட்"). சில பெயரடைகள் (adjectif) முழுவதும் மாறுகின்றன: beau → belle, vieux → vieille, nouveau → nouvelle, blanc → blanche. இவற்றைத் தனியாக மனப்பாடம் செய்யுங்கள்.'
    }
  ],
  rules: [
    { fr: 'féminin : + e (grand → grande) ; pluriel : + s (grands, grandes)', ta: 'பொது விதி' },
    { fr: '-eux → -euse · -if → -ive · -on → -onne · -er → -ère', ta: 'சிறப்பு முடிவுகள்' },
    { fr: 'déjà en -e : pas de changement au féminin (rapide, jeune)', ta: 'மாற்றம் இல்லை' },
    { fr: 'beau → belle · vieux → vieille · nouveau → nouvelle · blanc → blanche', ta: 'ஒழுங்கற்றவை' }
  ],
  formation: [
    { pattern: 'nom féminin + adjectif + e', ta: 'பெண்பால் பெயர்ச்சொல் → une jupe verte, une table ronde' },
    { pattern: 'nom pluriel + adjectif + s', ta: 'des livres intéressants, des fleurs blanches' }
  ],
  examples: [
    { fr: 'Mon frère est grand, ma sœur est grande aussi.', ta: 'என் சகோதரன் உயரமானவன், என் சகோதரியும் உயரமானவள்.' },
    { fr: 'Elle est très heureuse aujourd’hui.', ta: 'அவள் இன்று மிக மகிழ்ச்சியாக இருக்கிறாள்.' },
    { fr: 'Ma fille est sportive.', ta: 'என் மகள் விளையாட்டில் ஆர்வமுள்ளவள்.' },
    { fr: 'C’est une bonne idée !', ta: 'இது ஒரு நல்ல யோசனை!' },
    { fr: 'Les enfants sont contents.', ta: 'குழந்தைகள் மகிழ்ச்சியாக இருக்கிறார்கள்.' },
    { fr: 'J’ai une nouvelle voiture.', ta: 'என்னிடம் ஒரு புதிய கார் இருக்கிறது.' },
    { fr: 'Les maisons sont belles ici.', ta: 'இங்கே வீடுகள் அழகாக இருக்கின்றன.' },
    { fr: 'La vie est chère à Paris.', ta: 'பாரிஸில் வாழ்க்கைச் செலவு அதிகம்.' }
  ],
  comparison: {
    ta: 'தமிழில் பெயரடை (adjectif) மாறாது; பிரெஞ்சில் ஒரு பெயரடைக்கு நான்கு வடிவங்கள் இருக்கலாம். எழுத்தில் தெரியும் மாற்றம் சில சமயம் உச்சரிப்பிலும் கேட்கும்.',
    items: [
      { fr: 'petit · petite · petits · petites', ta: 'நான்கு எழுத்து வடிவங்கள், இரண்டு ஒலிகள்' },
      { fr: 'rapide · rapides', ta: '-e-இல் முடிவதால் பெண்பாலில் மாற்றம் இல்லை' },
      { fr: 'beau · belle', ta: 'முழுவதும் மாறும் ஒழுங்கற்ற வடிவம்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'une jupe ___ (vert)', options: ['vert', 'verte', 'verts'], answer: 1, explanation: 'jupe பெண்பால் ஒருமை → verte.' },
      { type: 'choice', prompt: 'Elle est ___ . (heureux)', options: ['heureux', 'heureuse', 'heureuxe'], answer: 1, explanation: '-eux முடிவு பெண்பாலில் -euse ஆகிறது.' },
      { type: 'choice', prompt: 'des livres ___ (intéressant)', options: ['intéressant', 'intéressants', 'intéressantes'], answer: 1, explanation: 'livres ஆண்பால் பன்மை → -s.' },
      { type: 'choice', prompt: 'une ___ maison (beau)', options: ['beau', 'belle', 'beaue'], answer: 1, explanation: 'beau-வின் பெண்பால் belle.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Ma mère est ___ . (sportif)', answer: 'sportive', explanation: '-if முடிவு பெண்பாலில் -ive ஆகிறது.' },
      { type: 'fill', prompt: 'une ___ idée (bon)', answer: 'bonne', explanation: '-on முடிவு பெண்பாலில் -onne ஆகிறது.' },
      { type: 'fill', prompt: 'des fleurs ___ (blanc)', answer: 'blanches', explanation: 'blanc → blanche, பன்மை → blanches.' },
      { type: 'fill', prompt: 'une ___ voiture (vieux)', answer: 'vieille', explanation: 'vieux-வின் பெண்பால் vieille.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Elle est content.', answer: 'Elle est contente.', explanation: 'எழுவாய் (sujet) பெண் → contente.' },
      { type: 'fix', prompt: 'Les maisons sont grand.', answer: 'Les maisons sont grandes.', explanation: 'பெண்பால் பன்மை → -es.' },
      { type: 'translate', prompt: 'என் சகோதரி மகிழ்ச்சியாக இருக்கிறாள்.', answer: 'Ma sœur est heureuse.', accept: ['Ma sœur est contente.'], explanation: 'பெண் → heureuse அல்லது contente.' },
      { type: 'translate', prompt: 'இது ஒரு புதிய வீடு.', answer: 'C’est une nouvelle maison.', explanation: 'maison பெண்பால் → nouvelle (முன்னால்).' }
    ]
  },
  summary: [
    'பெயரடை (adjectif) பெயர்ச்சொல்லின் பால், எண்ணைப் பின்பற்றுகிறது: + e, + s, + es.',
    '-eux → -euse, -if → -ive, -on → -onne, -er → -ère.',
    'beau → belle, vieux → vieille, nouveau → nouvelle, blanc → blanche.'
  ],
  conversationTips: [
    { fr: 'Je suis content. / Je suis contente.', ta: 'உங்கள் உணர்வைச் சொல்லும்போது உங்கள் பாலுக்கு ஏற்ற வடிவம்.' },
    { fr: 'Elle est très gentille.', ta: 'ஒரு பெண்ணைப் பாராட்ட: gentil → gentille.' },
    { fr: 'Bonne journée ! Bonne soirée !', ta: 'journée, soirée பெண்பால் → bonne.' }
  ]
};

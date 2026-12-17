// Leçon A1-43 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் நாட்டின் பெயருக்கு முன் சொல் இல்லை; "-இல்", "-இலிருந்து" எல்லா நாடுகளுக்கும் ஒன்றே. பிரெஞ்சில் நாட்டுக்கு ஆண்பால் அல்லது பெண்பால் உண்டு, அதைப் பொறுத்து en / au / aux, de / du என்று மாறுகிறது. நாட்டினச் சொல்லும் பேசுபவரின் பாலுக்கு ஏற்ப மாறுகிறது.',
    mistakes: [
      { wrong: 'J’habite à France.', right: 'J’habite en France.', why: 'பெண்பால் நாடு → en.' },
      { wrong: 'Elle est indien.', right: 'Elle est indienne.', why: 'பெண்ணுக்கு indienne.' }
    ],
    tip: 'உங்கள் சொந்த நாட்டையும் வசிக்கும் நாட்டையும் சொல்லும் வாக்கியத்தை மனப்பாடம் செய்யுங்கள்: "Je viens du Sri Lanka, j’habite en France."'
  },
  objectives: [
    'நாட்டினத்தைப் பாலுக்கு ஏற்பச் சொல்லுதல் (indien / indienne).',
    'நாட்டின் பெயருடன் சரியான article பயன்படுத்துதல் (la France, le Canada).',
    '"-இல் வசிக்கிறேன்", "-இலிருந்து வருகிறேன்" என்பதற்கு en / au / aux, de / du / d’ தேர்ந்தெடுத்தல்.'
  ],
  details: [
    {
      title: 'நாட்டினம் ஒரு பெயரடை (adjectif)',
      ta: 'நாட்டினம் ஒரு பெயரடையாகச் (adjectif) செயல்படுகிறது; எனவே பேசுபவரின் பாலுக்கு ஏற்ப அது மாறுகிறது. ஆண் "Je suis indien" என்றும், பெண் "Je suis indienne" என்றும் சொல்வார்கள். பெரும்பாலும் பெண்பாலுக்கு இறுதியில் -e சேர்க்கப்படுகிறது; -ien-இல் முடியும் சொற்களுக்கு -ienne. நாட்டினப் பெயரடை எப்போதும் சிறிய எழுத்தில் தொடங்குகிறது.'
    },
    {
      title: 'நாடுகளுக்கும் பால் உண்டு',
      ta: 'பிரெஞ்சில் நாடுகளுக்கும் article உண்டு: la France, l’Inde, le Sri Lanka, le Canada, les États-Unis. -e-இல் முடியும் நாடுகள் பெரும்பாலும் பெண்பால்; மற்றவை ஆண்பால். சிங்கப்பூர், மொரீஷியஸ் போன்ற சில தீவு நாடுகள் article இல்லாமல் வருகின்றன: Singapour, Maurice. மொழியின் பெயர் எப்போதும் ஆண்பால்: le français, le tamoul.'
    },
    {
      title: 'en, au, aux; de, du, d’',
      ta: 'ஒரு நாட்டில் இருக்கிறேன் அல்லது அங்கே போகிறேன் என்று சொல்ல: பெண்பால் நாட்டுக்கு en (en France), ஆண்பால் நாட்டுக்கு au (au Canada), பன்மை நாட்டுக்கு aux (aux États-Unis), article இல்லாத நாட்டுக்கு à (à Singapour). ஒரு நாட்டிலிருந்து வருகிறேன் என்று சொல்ல: de France, d’Inde, du Canada, des États-Unis.'
    }
  ],
  rules: [
    { fr: 'indien / indienne · français / française · sri-lankais / sri-lankaise', ta: 'நாட்டினம் — பாலுக்கு ஏற்ப' },
    { fr: 'pays féminin : en France · masculin : au Canada · pluriel : aux États-Unis', ta: 'இருக்கும் அல்லது போகும் நாடு' },
    { fr: 'venir de France · d’Inde · du Canada · des États-Unis', ta: 'வரும் நாடு' },
    { fr: 'langue = masculin : le français, le tamoul', ta: 'மொழிகள் — ஆண்பால்' }
  ],
  formation: [
    { pattern: 'Je suis + nationalité (accordée)', ta: 'நாட்டினம் → Je suis sri-lankaise.' },
    { pattern: 'J’habite / Je vais + en / au / aux / à + pays', ta: 'இருப்பிடம் அல்லது செல்லுமிடம் → J’habite en France.' },
    { pattern: 'Je viens + de / d’ / du / des + pays', ta: 'வருமிடம் → Je viens du Sri Lanka.' }
  ],
  examples: [
    { fr: 'Je suis sri-lankais, j’habite en France.', ta: 'நான் இலங்கையன், பிரான்ஸில் வசிக்கிறேன்.' },
    { fr: 'Elle est indienne, elle vient du Tamil Nadu.', ta: 'அவள் இந்தியப் பெண், தமிழ்நாட்டிலிருந்து வருகிறாள்.' },
    { fr: 'Mon cousin habite au Canada.', ta: 'என் ஒன்றுவிட்ட சகோதரன் கனடாவில் வசிக்கிறான்.' },
    { fr: 'Nous allons en Allemagne cet été.', ta: 'இந்தக் கோடையில் நாங்கள் ஜெர்மனிக்குப் போகிறோம்.' },
    { fr: 'Ils viennent d’Inde.', ta: 'அவர்கள் இந்தியாவிலிருந்து வருகிறார்கள்.' },
    { fr: 'Ma sœur travaille aux États-Unis.', ta: 'என் சகோதரி அமெரிக்காவில் வேலை செய்கிறாள்.' },
    { fr: 'Je parle tamoul, français et un peu d’anglais.', ta: 'நான் தமிழ், பிரெஞ்சு, கொஞ்சம் ஆங்கிலம் பேசுவேன்.' },
    { fr: 'Il habite à Singapour.', ta: 'அவர் சிங்கப்பூரில் வசிக்கிறார்.' }
  ],
  comparison: {
    ta: 'தமிழில் "-இல்", "-இலிருந்து" ஒவ்வொன்றும் ஒரே உருபுதான்; பிரெஞ்சில் நாட்டின் பாலைப் பொறுத்துச் சொல் மாறுகிறது.',
    items: [
      { fr: 'en France / de France', ta: 'பெண்பால் நாடு' },
      { fr: 'au Canada / du Canada', ta: 'ஆண்பால் நாடு' },
      { fr: 'aux États-Unis / des États-Unis', ta: 'பன்மை நாடு' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Elle est ___ . (இந்தியப் பெண்)', options: ['indien', 'indienne', 'indiens'], answer: 1, explanation: 'பெண் → indienne.' },
      { type: 'choice', prompt: 'J’habite ___ France.', options: ['en', 'au', 'à la'], answer: 0, explanation: 'France பெண்பால் → en France.' },
      { type: 'choice', prompt: 'Il travaille ___ Canada.', options: ['en', 'au', 'aux'], answer: 1, explanation: 'Canada ஆண்பால் → au.' },
      { type: 'choice', prompt: 'Nous venons ___ Sri Lanka.', options: ['de', 'du', 'des'], answer: 1, explanation: 'Sri Lanka ஆண்பால் நாடு: de + le → du.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Ils habitent ___ États-Unis.', answer: 'aux', explanation: 'பன்மை நாடு → aux.' },
      { type: 'fill', prompt: 'Je viens ___ Inde.', answer: 'd’', explanation: 'Inde உயிரெழுத்தில் தொடங்குகிறது → d’Inde.' },
      { type: 'fill', prompt: 'Paul est français, Marie est ___ .', answer: 'française', explanation: 'பெண்பால் → française.' },
      { type: 'fill', prompt: 'Il habite ___ Singapour.', answer: 'à', explanation: 'article இல்லாத நாடு → à Singapour.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je vais à la France.', answer: 'Je vais en France.', explanation: 'பெண்பால் நாடு → en.' },
      { type: 'fix', prompt: 'Elle est canadien.', answer: 'Elle est canadienne.', explanation: 'பெண் → canadienne.' },
      { type: 'translate', prompt: 'நான் இந்தியாவிலிருந்து வருகிறேன்.', answer: 'Je viens d’Inde.', explanation: 'இந்தியாவிலிருந்து = d’Inde (உயிரெழுத்துக்கு முன் d’).' },
      { type: 'translate', prompt: 'அவள் கனடாவில் வசிக்கிறாள்.', answer: 'Elle habite au Canada.', explanation: 'கனடா ஆண்பால் நாடு → au Canada.' }
    ]
  },
  summary: [
    'நாட்டினம் பாலுக்கு ஏற்ப: indien / indienne, français / française.',
    'பெண்பால் நாடு → en / de ; ஆண்பால் → au / du ; பன்மை → aux / des.',
    'மொழிகள் ஆண்பால்: le français, le tamoul.'
  ],
  conversationTips: [
    { fr: 'Vous êtes de quelle nationalité ?', ta: 'அலுவலகப் படிவங்களிலும் நேர்காணல்களிலும் கேட்கப்படும் கேள்வி.' },
    { fr: 'Je suis sri-lankais, mais j’habite en France depuis cinq ans.', ta: 'உங்கள் கதையைச் சுருக்கமாகச் சொல்ல.' },
    { fr: 'Vous parlez quelles langues ?', ta: 'ஒருவர் பேசும் மொழிகளைக் கேட்க.' }
  ]
};

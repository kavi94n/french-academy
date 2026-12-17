// Leçon A2-24 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் எதிர்மறை (négation) வினையின் விகுதியால் (செய்வதில்லை, செய்யவில்லை) அல்லது "இனி", "இன்னும்", "ஒருபோதும்" போன்ற சொற்களால் காட்டப்படுகிறது. பிரெஞ்சில் ne-க்குப் பின் pas-க்குப் பதிலாக வேறு சொல் வந்து பொருளை மாற்றுகிறது: jamais (ஒருபோதும்), plus (இனி), rien (எதுவும்), personne (யாரும்), pas encore (இன்னும்). passé composé-இல் personne மட்டும் இறுதியில் வருகிறது.',
    mistakes: [
      { wrong: 'Je ne fume pas plus.', right: 'Je ne fume plus.', why: 'plus pas-க்குப் பதிலாக வருகிறது; இரண்டும் சேராது.' },
      { wrong: 'Je n’ai personne vu.', right: 'Je n’ai vu personne.', why: 'passé composé-இல் personne participe-க்குப் பின்.' },
      { wrong: 'Il n’est pas encore arrivé pas.', right: 'Il n’est pas encore arrivé.', why: 'ne … pas encore = இன்னும் இல்லை.' }
    ],
    tip: 'பேச்சில் ne பெரும்பாலும் விடப்படுகிறது ("J’sais pas", "Je fume plus"); புரிந்துகொள்ளுங்கள், ஆனால் எழுத்தில் எப்போதும் ne எழுதுங்கள்.'
  },
  objectives: [
    'ne … jamais, ne … plus, ne … rien, ne … personne, ne … pas encore ஆகிய வடிவங்களைப் பயன்படுத்துதல்.',
    'நிகழ்காலம், passé composé, அடிப்படை வினையுடன் அவற்றைச் சரியான இடத்தில் வைத்தல்.',
    'பேச்சு வழக்கில் ne விடப்படுவதைப் புரிந்துகொள்ளுதல்.'
  ],
  details: [
    {
      title: 'pas-க்குப் பதிலாக வரும் சொற்கள்',
      ta: 'எதிர்மறையின் (négation) இரண்டாம் பகுதி (pas) வேறு சொல்லால் மாற்றப்படும்போது பொருள் மாறுகிறது: ஒருபோதும் இல்லை, இனி இல்லை, எதுவும் இல்லை, யாரும் இல்லை, இன்னும் இல்லை (பிரெஞ்சு வடிவங்கள் விதிகள் பகுதியில்). ne எப்போதும் இருக்கிறது; ஆனால் pas-உம் இந்தச் சொல்லும் சேர்ந்து வருவதில்லை (pas encore மட்டும் விதிவிலக்கு, அது ஒரே தொடர்). "Je ne fume plus" (இனி புகைப்பதில்லை) என்பதில் pas இல்லை.'
    },
    {
      title: 'passé composé-இல் இடம்',
      ta: 'passé composé-இல் ne துணை வினைக்கு (auxiliaire) முன்னும், இரண்டாம் சொல் துணை வினைக்குப் பின்னும் வருகிறது: "Je n’ai jamais vu la neige", "Il n’a rien mangé", "Elle n’est pas encore arrivée". ஒரே விதிவிலக்கு personne: அது participe passé-க்குப் பின், வாக்கியத்தின் இறுதியில் வருகிறது: "Je n’ai vu personne" (யாரையும் பார்க்கவில்லை). இந்த வேறுபாடு எழுத்துத் தேர்வுகளில் அடிக்கடி சோதிக்கப்படுகிறது.'
    },
    {
      title: 'அடிப்படை வினையும் பேச்சு வழக்கும்',
      ta: 'அடிப்படை வினையை (infinitif) எதிர்மறையாக்க (négation) ne-உம் இரண்டாம் சொல்லும் சேர்ந்து அதற்கு முன் வருகின்றன: "Je préfère ne rien dire" (ஒன்றும் சொல்லாமல் இருப்பதே நல்லது), "Attention de ne pas tomber". அன்றாடப் பேச்சில் பிரெஞ்சுக்காரர்கள் ne-ஐ அடிக்கடி விடுகிறார்கள்; நண்பர்கள் பேசுவதைப் புரிந்துகொள்ள இதை அறிந்திருக்க வேண்டும். ஆனால் எழுத்தில், அலுவலகத்தில், தேர்வில் ne எப்போதும் தேவை.'
    }
  ],
  rules: [
    { fr: 'ne … jamais · ne … plus · ne … rien · ne … personne · ne … pas encore', ta: 'எதிர்மறை (négation) வடிவங்கள்' },
    { fr: 'présent : ne + verbe + jamais / plus / rien / personne', ta: 'நிகழ்காலம்' },
    { fr: 'passé composé : ne + avoir / être + jamais / plus / rien + participe ; mais : participe + personne', ta: 'passé composé' },
    { fr: 'infinitif : ne pas / ne rien / ne plus + infinitif', ta: 'அடிப்படை வினை' }
  ],
  formation: [
    { pattern: 'sujet + n’ + avoir + jamais + participe passé', ta: 'Je n’ai jamais pris l’avion.' },
    { pattern: 'sujet + n’ + avoir + participe passé + personne', ta: 'Nous n’avons rencontré personne.' }
  ],
  examples: [
    { fr: 'Je ne mange jamais de viande.', ta: 'நான் ஒருபோதும் இறைச்சி சாப்பிடுவதில்லை.' },
    { fr: 'Mon père ne fume plus depuis deux ans.', ta: 'என் அப்பா இரண்டு ஆண்டுகளாகப் புகைப்பதில்லை.' },
    { fr: 'Il n’y a plus de lait.', ta: 'பால் தீர்ந்துவிட்டது.' },
    { fr: 'Je n’ai rien compris.', ta: 'எனக்கு எதுவும் புரியவில்லை.' },
    { fr: 'Elle n’a vu personne au bureau.', ta: 'அலுவலகத்தில் அவள் யாரையும் பார்க்கவில்லை.' },
    { fr: 'Le colis n’est pas encore arrivé.', ta: 'பொட்டலம் இன்னும் வரவில்லை.' },
    { fr: 'Je n’ai jamais vu la neige avant.', ta: 'இதற்கு முன் நான் பனியைப் பார்த்ததே இல்லை.' },
    { fr: 'Je préfère ne rien dire.', ta: 'ஒன்றும் சொல்லாமல் இருப்பதே எனக்கு நல்லது.' }
  ],
  comparison: {
    ta: 'ஒரே வாக்கியம், ஐந்து எதிர்மறைப் (négation) பொருள்கள்.',
    items: [
      { fr: 'Je ne travaille pas.', ta: 'வேலை செய்யவில்லை' },
      { fr: 'Je ne travaille plus.', ta: 'இனி வேலை செய்வதில்லை' },
      { fr: 'Je ne travaille jamais le dimanche.', ta: 'ஞாயிறன்று ஒருபோதும் வேலை செய்வதில்லை' },
      { fr: 'Je n’ai pas encore travaillé.', ta: 'இன்னும் வேலை செய்யவில்லை' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Il ne fume ___ . (இனி)', options: ['pas plus', 'plus', 'jamais pas'], answer: 1, explanation: 'இனி இல்லை = ne … plus.' },
      { type: 'choice', prompt: 'Je n’ai ___ mangé. (எதுவும்)', options: ['rien', 'personne', 'pas rien'], answer: 0, explanation: 'எதுவும் இல்லை = ne … rien.' },
      { type: 'choice', prompt: 'Je n’ai vu ___ . (யாரும்)', options: ['personne', 'rien', 'pas'], answer: 0, explanation: 'யாரும் இல்லை = ne … personne (இறுதியில்).' },
      { type: 'choice', prompt: 'Le bus n’est ___ arrivé. (இன்னும்)', options: ['plus', 'pas encore', 'jamais'], answer: 1, explanation: 'இன்னும் இல்லை = ne … pas encore.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Je n’ai ___ pris l’avion. (ஒருபோதும்)', answer: 'jamais', explanation: 'ne … jamais, துணை வினைக்குப் (auxiliaire) பின்.' },
      { type: 'fill', prompt: 'Il n’y a ___ de place dans le bus. (இனி)', answer: 'plus', explanation: 'இனி இல்லை → plus.' },
      { type: 'fill', prompt: 'Nous n’avons rencontré ___ .', answer: 'personne', explanation: 'personne participe-க்குப் பின்.' },
      { type: 'fill', prompt: 'Attention de ___ pas tomber !', answer: 'ne', explanation: 'அடிப்படை வினைக்கு முன் ne pas.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je ne fume pas plus.', answer: 'Je ne fume plus.', explanation: 'pas, plus சேராது.' },
      { type: 'fix', prompt: 'Elle n’a personne vu.', answer: 'Elle n’a vu personne.', explanation: 'personne participe-க்குப் பின்.' },
      { type: 'translate', prompt: 'எனக்கு எதுவும் புரியவில்லை.', answer: 'Je n’ai rien compris.', accept: ["Je n'ai rien compris.", 'Je ne comprends rien.'], explanation: 'சரியான வடிவம்: ne … rien.' },
      { type: 'translate', prompt: 'பொட்டலம் இன்னும் வரவில்லை.', answer: 'Le colis n’est pas encore arrivé.', accept: ["Le colis n'est pas encore arrivé."], explanation: 'சரியான வடிவம்: ne … pas encore + être.' }
    ]
  },
  summary: [
    'ne … jamais, plus, rien, personne, pas encore — pas-உடன் சேராது.',
    'passé composé: இரண்டாம் சொல் துணை வினைக்குப் (auxiliaire) பின்; personne மட்டும் participe-க்குப் பின்.',
    'அடிப்படை வினை: ne pas / ne rien + infinitif ; பேச்சில் ne விடப்படலாம், எழுத்தில் கட்டாயம்.'
  ],
  conversationTips: [
    { fr: 'Je n’en peux plus !', ta: 'இனி என்னால் முடியாது! (சோர்வு)' },
    { fr: 'Pas encore, désolé.', ta: 'இன்னும் இல்லை, மன்னிக்கவும்.' },
    { fr: 'Jamais de la vie !', ta: 'ஒருபோதும் இல்லை!' }
  ]
};

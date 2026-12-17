// Leçon B1-11 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "அவனைப் பார்த்தேன்", "அவனுக்குச் சொன்னேன்" என்று வேற்றுமை உருபு (-ஐ, -க்கு) பெயரோடு ஒட்டுகிறது. பிரெஞ்சில் இதே வேறுபாடு பிரதிப்பெயரின் (pronom) தேர்வில் தெரிகிறது: நேரடிப் பொருளுக்கு (COD) le, la, les; à கொண்ட மறைமுகப் பொருளுக்கு (COI) lui, leur. ஆனால் தமிழ் "-ஐ / -க்கு" எப்போதும் பிரெஞ்சுடன் பொருந்துவதில்லை: "அவனுக்கு உதவு" = aider quelqu’un (நேரடி).',
    mistakes: [
      { wrong: 'Je lui aide.', right: 'Je l’aide.', why: 'aider quelqu’un → நேரடிப் பொருள் (COD).' },
      { wrong: 'Je l’ai téléphoné.', right: 'Je lui ai téléphoné.', why: 'téléphoner à quelqu’un → lui.' },
      { wrong: 'Je vais l’appeler pas.', right: 'Je ne vais pas l’appeler.', why: 'ne … pas முதல் வினையைச் சுற்றி; பிரதிப்பெயர் (pronom) அடிப்படை வினைக்கு முன்.' }
    ],
    tip: 'அகராதியில் வினையுடன் "qqn" (யாரோ) அல்லது "à qqn" (யாருக்கோ) என்று பாருங்கள்; அதுவே le அல்லது lui என்பதைத் தீர்மானிக்கிறது.'
  },
  objectives: [
    'வினையின் அமைப்பைப் பார்த்து நேரடிப் பொருள் (le, la, les) அல்லது மறைமுகப் பொருள் (lui, leur) பிரதிப்பெயரைத் (pronom) தேர்ந்தெடுத்தல்.',
    'passé composé, அடிப்படை வினை, கட்டளை வடிவங்களில் பிரதிப்பெயரைச் (pronom) சரியான இடத்தில் வைத்தல்.',
    'நேரடிப் பொருள் (COD) முன்னால் வரும்போது participe passé இணக்கத்தைப் (accord) பயன்படுத்துதல் (je les ai prises).'
  ],
  details: [
    {
      title: 'வினையே பிரதிப்பெயரைத் (pronom) தீர்மானிக்கிறது',
      ta: 'A2 நிலையில் இந்தப் பிரதிப்பெயர்களை (pronom) அறிமுகப்படுத்தினோம் (பாடம் A2-9). B1 நிலையில் முக்கியக் கேள்வி: ஒரு வினை தன் பொருளை நேரடியாக எடுக்கிறதா, à வழியாக எடுக்கிறதா? உதவுதல், அழைத்தல், கேட்டல், காத்திருத்தல் ஆகியவை நேரடியாக எடுக்கின்றன; தொலைபேசுதல், பேசுதல், பதில் சொல்லுதல், கேள்வி கேட்டல் ஆகியவை à வழியாக. தமிழின் "-க்கு" உருபு இங்கே வழிகாட்டியாக இருக்காது; எனவே ஒவ்வொரு வினையையும் அதன் அமைப்புடன் கற்றுக்கொள்ள வேண்டும்.'
    },
    {
      title: 'கூட்டு வடிவங்களில் இடம்',
      ta: 'passé composé-இல் பிரதிப்பெயர் (pronom) துணை வினைக்கு (auxiliaire) முன் வருகிறது: "Je l’ai vu", "Je lui ai parlé". இரண்டு வினைகள் கொண்ட அமைப்பில் (போகிறேன், முடியும், வேண்டும் + அடிப்படை வினை) அது அடிப்படை வினைக்கு முன் வருகிறது, ஏனெனில் பொருள் அந்த வினையைச் சார்ந்தது: "Je vais l’appeler", "Il faut leur répondre". எதிர்மறையில் (négation) ne, pas முதல் வினையைச் சுற்றி வருகின்றன; பிரதிப்பெயர் தன் இடத்திலேயே இருக்கிறது.'
    },
    {
      title: 'இணக்கமும் (accord) கட்டளையும்',
      ta: 'நேரடிப் பொருள் (COD) பிரதிப்பெயர் (pronom) துணை வினைக்கு (auxiliaire) முன் வருவதால், participe passé அதனுடன் இணக்கம் (accord) பெறுகிறது (பாடம் A2-27): "Ces photos, je les ai prises". மறைமுகப் பொருளுக்கு (COI) இணக்கம் இல்லை: "Je leur ai écrit". நேர்மறைக் கட்டளையில் பிரதிப்பெயர் வினைக்குப் பின் இணைப்புக்கோட்டுடன் வருகிறது, எதிர்மறைக் (négation) கட்டளையில் முன்னால் (பாடம் A2-37): "Appelle-la !" ↔ "Ne lui dis rien !". இவை தேர்வின் எழுத்துப் பகுதியில் அடிக்கடி சோதிக்கப்படுகின்றன.'
    }
  ],
  rules: [
    { fr: 'COD : aider, appeler, écouter, attendre, inviter, remercier qqn → le, la, l’, les', ta: 'நேரடிப் பொருள் (COD)' },
    { fr: 'COI : téléphoner, parler, répondre, demander, écrire, plaire à qqn → lui, leur', ta: 'மறைமுகப் பொருள் (COI)' },
    { fr: 'passé composé : pronom + avoir / être + participe · infinitif : verbe + pronom + infinitif', ta: 'இடம்' },
    { fr: 'COD avant avoir → accord : je les ai prises · COI → pas d’accord : je leur ai écrit', ta: 'இணக்கம் (accord)' }
  ],
  formation: [
    { pattern: 'sujet + ne + pronom + avoir + pas + participe', ta: 'Je ne l’ai pas vue.' },
    { pattern: 'sujet + verbe conjugué + pronom + infinitif', ta: 'Je peux vous aider ?' }
  ],
  examples: [
    { fr: 'Ta sœur ? Je l’ai rencontrée hier au marché.', ta: 'உன் சகோதரியா? நேற்று சந்தையில் அவளைச் சந்தித்தேன்.' },
    { fr: 'Tes parents ? Tu leur as écrit ?', ta: 'உன் பெற்றோரா? அவர்களுக்கு எழுதினாயா?' },
    { fr: 'Je vais l’appeler ce soir.', ta: 'இன்று மாலை அவனை அழைக்கப் போகிறேன்.' },
    { fr: 'Il faut leur répondre avant vendredi.', ta: 'வெள்ளிக்கிழமைக்கு முன் அவர்களுக்குப் பதில் சொல்ல வேண்டும்.' },
    { fr: 'Mon collègue ? Je l’aide souvent.', ta: 'என் சக ஊழியரா? அவருக்கு அடிக்கடி உதவுகிறேன்.' },
    { fr: 'Ces documents, je les ai envoyés ce matin.', ta: 'இந்த ஆவணங்களை இன்று காலை அனுப்பினேன்.' },
    { fr: 'Ne lui dis rien, c’est une surprise !', ta: 'அவனிடம் எதுவும் சொல்லாதே, இது ஒரு ஆச்சரியம்!' },
    { fr: 'Ce film ne m’a pas plu.', ta: 'அந்தப் படம் எனக்குப் பிடிக்கவில்லை.' }
  ],
  comparison: {
    ta: 'தமிழ் உருபு ↔ பிரெஞ்சுப் பிரதிப்பெயர் (pronom).',
    items: [
      { fr: 'aider Paul → je l’aide', ta: 'பாலுக்கு உதவு (தமிழ் -க்கு, பிரெஞ்சு நேரடி)' },
      { fr: 'téléphoner à Paul → je lui téléphone', ta: 'பாலுக்குத் தொலைபேசு (இரண்டிலும் மறைமுகம்)' },
      { fr: 'attendre Paul → je l’attends', ta: 'பாலுக்காகக் காத்திரு (பிரெஞ்சு நேரடி)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Marie ? Je ___ téléphone ce soir.', options: ['la', 'lui', 'leur'], answer: 1, explanation: 'சரியான வடிவம்: téléphoner à → lui.' },
      { type: 'choice', prompt: 'Mon frère ? Je ___ aide.', options: ['l’', 'lui', 'leur'], answer: 0, explanation: 'aider quelqu’un → நேரடி → l’.' },
      { type: 'choice', prompt: 'Les clients ? Je ___ ai répondu.', options: ['les', 'leur', 'lui'], answer: 1, explanation: 'répondre à, பன்மை → leur.' },
      { type: 'choice', prompt: 'Je vais ___ inviter. (அவளை)', options: ['la', 'lui', 'l’'], answer: 2, explanation: 'inviter quelqu’un; உயிரெழுத்துக்கு முன் l’.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Tes amies ? Je les ai ___ hier. (voir)', answer: 'vues', explanation: 'les = பெண்பால் பன்மை, முன்னால் → vues.' },
      { type: 'fill', prompt: 'Le directeur ? Je ___ ai écrit une lettre.', answer: 'lui', explanation: 'சரியான வடிவம்: écrire à → lui.' },
      { type: 'fill', prompt: 'Il faut ___ attendre. (அவர்களை)', answer: 'les', explanation: 'சரியான வடிவம்: attendre quelqu’un → les.' },
      { type: 'fill', prompt: 'Je ne ___ ai pas parlé. (அவளிடம்)', answer: 'lui', explanation: 'சரியான வடிவம்: parler à → lui.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je lui écoute.', answer: 'Je l’écoute.', accept: ["Je l'écoute."], explanation: 'écouter quelqu’un → நேரடி.' },
      { type: 'fix', prompt: 'Je vais ne pas lui répondre.', answer: 'Je ne vais pas lui répondre.', explanation: 'ne … pas முதல் வினையைச் சுற்றி.' },
      { type: 'translate', prompt: 'அவர்களுக்கு வெள்ளிக்கிழமைக்கு முன் பதில் சொல்ல வேண்டும்.', answer: 'Il faut leur répondre avant vendredi.', accept: ['Je dois leur répondre avant vendredi.'], explanation: 'répondre à → leur, அடிப்படை வினைக்கு முன்.' },
      { type: 'translate', prompt: 'நான் அவளை நேற்று சந்தித்தேன்.', answer: 'Je l’ai rencontrée hier.', accept: ["Je l'ai rencontrée hier."], explanation: 'நேரடிப் பொருள் (COD) முன்னால் → rencontrée.' }
    ]
  },
  summary: [
    'வினையின் அமைப்பு (qqn / à qqn) le அல்லது lui என்பதைத் தீர்மானிக்கிறது.',
    'passé composé: பிரதிப்பெயர் (pronom) துணை வினைக்கு (auxiliaire) முன்; இரண்டு வினைகள்: அடிப்படை வினைக்கு முன்.',
    'நேரடிப் பொருள் (COD) முன்னால் → இணக்கம் (accord); மறைமுகப் பொருள் (COI) → இணக்கம் இல்லை.'
  ],
  conversationTips: [
    { fr: 'Je peux vous aider ?', ta: 'நான் உங்களுக்கு உதவலாமா?' },
    { fr: 'Je vous rappelle plus tard.', ta: 'உங்களைப் பிறகு திரும்ப அழைக்கிறேன்.' },
    { fr: 'Dis-lui bonjour de ma part.', ta: 'என் சார்பில் அவனுக்கு வணக்கம் சொல்.' }
  ]
};

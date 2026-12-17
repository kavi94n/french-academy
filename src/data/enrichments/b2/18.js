// Leçon B2-18 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "அதை அவனுக்குக் கொடுத்தேன்" என்று சுட்டுப்பெயர்கள் (pronom) வினைக்கு முன் தனித்தனிச் சொற்களாக, தளர்வான வரிசையில் வருகின்றன. பிரெஞ்சில் இரண்டு சுட்டுப்பெயர்களின் வரிசை கண்டிப்பானது, நேர்மறைக் கட்டளையில் அது மாறுகிறது, passé composé-இல் participe இணக்கமும் (accord) தேவை.',
    mistakes: [
      { wrong: 'Je lui les ai données.', right: 'Je les lui ai données.', why: 'le / la / les → lui / leur வரிசை.' },
      { wrong: 'Dis-moi-le.', right: 'Dis-le-moi.', why: 'நேர்மறைக் கட்டளை: வினை-COD-COI.' },
      { wrong: 'Ces photos ? Je te les ai envoyé.', right: 'Ces photos ? Je te les ai envoyées.', why: 'COD (les = photos) முன்னால் → participe இணக்கம் (accord).' }
    ],
    tip: 'வரிசையை நினைவில் வைக்க: "me te se nous vous → le la les → lui leur → y → en".'
  },
  objectives: [
    'இரண்டு சுட்டுப்பெயர்களின் (pronom) வரிசையை எல்லா அமைப்புகளிலும் சரியாக அமைத்தல் (நிகழ்காலம், passé composé, infinitif).',
    'passé composé-இல் முன்னால் வரும் COD உடன் participe passé-ஐ இணக்குதல் (accord).',
    'நேர்மறை, எதிர்மறைக் (négation) கட்டளைகளில் சுட்டுப்பெயர்களைச் (pronom) சரியாக வைத்தலும் y, en உடன் இணைத்தலும்.'
  ],
  details: [
    {
      title: 'வரிசையும் கூட்டுக் காலங்களும்',
      ta: 'வினைக்கு முன் இரண்டு சுட்டுப்பெயர்கள் (pronom) வரும்போது வரிசை கண்டிப்பானது: முதலில் நான், நீ, நாம், நீங்கள், தான் ஆகியவற்றுக்கான சொற்கள்; பின் "அதை / அவற்றை" என்ற செயப்படுபொருள் (complément); பின் "அவனுக்கு / அவர்களுக்கு"; பின் இடத்துக்கான "y"; இறுதியில் அளவுக்கான "en" (வரிசை விதிகள் பகுதியில்). கூட்டுக் காலங்களில் இரண்டும் துணை வினைக்கு (auxiliaire) முன் வருகின்றன. செயப்படுபொருள் சுட்டுப்பெயர் முன்னால் இருப்பதால் participe அதனுடன் பால், எண்ணில் இணங்குகிறது.'
    },
    {
      title: 'அடிப்படை வினையுடன்',
      ta: 'ஒரு துணை வினைக்குப் (auxiliaire) பின் அடிப்படை வினை (infinitif) வரும்போது, சுட்டுப்பெயர்கள் (pronom) அந்த அடிப்படை வினைக்கு முன் வைக்கப்படுகின்றன, முதல் வினைக்கு முன் அல்ல: "அதை உனக்கு அறிமுகப்படுத்தப் போகிறேன்" என்பதில் இரண்டு சுட்டுப்பெயர்களும் "அறிமுகப்படுத்து" என்ற வினைக்கு முன். இது "போதல்", "வேண்டும்", "முடியும்", "விரும்புதல்" போன்ற வினைகளுக்குப் பொருந்துகிறது. எதிர்மறையில் (négation) "ne… pas" முதல் வினையைச் சுற்றி வருகிறது, சுட்டுப்பெயர்கள் அடிப்படை வினையுடன் இருக்கின்றன.'
    },
    {
      title: 'கட்டளைகள்',
      ta: 'எதிர்மறைக் (négation) கட்டளையில் சாதாரண வரிசையே பின்பற்றப்படுகிறது: "அதை என்னிடம் சொல்லாதே". நேர்மறைக் கட்டளையில் சுட்டுப்பெயர்கள் (pronom) வினைக்குப் பின், இணைப்புக் கோடுகளுடன் வருகின்றன; வரிசை: வினை, செயப்படுபொருள் (complément), பின் "யாருக்கு". இந்த நிலையில் "me", "te" ஆகியவை "moi", "toi" ஆக மாறுகின்றன: "அதை என்னிடம் சொல்". "en" உடன் இணையும்போது "moi" மீண்டும் "m’" ஆகிறது. இந்த மாற்றங்களை உதாரணங்கள் மூலம் பழகுங்கள்.'
    }
  ],
  rules: [
    { fr: 'me / te / se / nous / vous → le / la / les → lui / leur → y → en', ta: 'வரிசை' },
    { fr: 'passé composé : Je les lui ai envoyées. (accord avec le COD placé avant)', ta: 'கூட்டுக் காலம், இணக்கம் (accord)' },
    { fr: 'verbe + infinitif : Je vais te la présenter. · Il faut le leur dire.', ta: 'அடிப்படை வினையுடன்' },
    { fr: 'Ne me le dis pas. · Dis-le-moi. · Parle-lui-en. · Donne-m’en.', ta: 'கட்டளைகள்' }
  ],
  formation: [
    { pattern: 'sujet + COD + COI + avoir + participe accordé', ta: 'Les clés ? Je les lui ai rendues.' },
    { pattern: 'impératif positif + -COD-COI / -COI-en', ta: 'Explique-le-nous. · Parle-leur-en.' }
  ],
  examples: [
    { fr: 'La nouvelle ? Je la lui ai annoncée hier.', ta: 'செய்தியா? அதை நேற்று அவனுக்கு அறிவித்தேன்.' },
    { fr: 'Ces documents, je vous les enverrai demain.', ta: 'இந்த ஆவணங்களை நாளை உங்களுக்கு அனுப்புவேன்.' },
    { fr: 'Je vais vous l’expliquer.', ta: 'அதை உங்களுக்கு விளக்குகிறேன்.' },
    { fr: 'Il faut le leur dire tout de suite.', ta: 'அதை உடனே அவர்களிடம் சொல்ல வேண்டும்.' },
    { fr: 'Ne me le répète pas.', ta: 'அதை என்னிடம் திரும்பச் சொல்லாதே.' },
    { fr: 'Dis-le-moi franchement.', ta: 'அதை என்னிடம் வெளிப்படையாகச் சொல்.' },
    { fr: 'Parle-lui-en demain.', ta: 'நாளை அவனிடம் அதைப் பற்றிப் பேசு.' },
    { fr: 'Il n’y en a plus.', ta: 'இனி அங்கே எதுவும் இல்லை.' }
  ],
  comparison: {
    ta: 'ஒரே பொருள், மூன்று அமைப்புகள்.',
    items: [
      { fr: 'Tu me le donnes.', ta: 'சாதாரண வாக்கியம்' },
      { fr: 'Ne me le donne pas.', ta: 'எதிர்மறைக் (négation) கட்டளை (அதே வரிசை)' },
      { fr: 'Donne-le-moi.', ta: 'நேர்மறைக் கட்டளை (வினைக்குப் பின், moi)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Le livre ? Je ___ ai donné.', options: ['le lui', 'lui le', 'lui l’'], answer: 0, explanation: 'சரியான வடிவம்: le → lui.' },
      { type: 'choice', prompt: 'Impératif : Dis-___ !', options: ['le-moi', 'moi-le', 'me-le'], answer: 0, explanation: 'வினை-COD-COI.' },
      { type: 'choice', prompt: 'Je vais ___ présenter. (la, à toi)', options: ['te la', 'la te', 'te le'], answer: 0, explanation: 'te → la, infinitif-க்கு முன்.' },
      { type: 'choice', prompt: 'Il ___ en a plus.', options: ['n’y', 'ne', 'y n’'], answer: 0, explanation: 'சரியான வடிவம்: il n’y en a plus.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Ces lettres ? Je les lui ai ___ . (envoyer)', answer: 'envoyées', explanation: 'சரியான வடிவம்: les = lettres → envoyées.' },
      { type: 'fill', prompt: 'Ne ___ le dis pas ! (à moi)', answer: 'me', explanation: 'எதிர்மறை (négation) → me.' },
      { type: 'fill', prompt: 'Parle-___ -en. (à lui)', answer: 'lui', explanation: 'சரியான வடிவம்: Parle-lui-en.' },
      { type: 'fill', prompt: 'Il faut le ___ dire. (à eux)', answer: 'leur', explanation: 'சரியான வடிவம்: le leur.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je lui les ai rendus.', answer: 'Je les lui ai rendus.', explanation: 'சரியான வடிவம்: les → lui.' },
      { type: 'fix', prompt: 'Donne-moi-le !', answer: 'Donne-le-moi !', explanation: 'நேர்மறைக் கட்டளை: COD முன்.' },
      { type: 'translate', prompt: 'அதை உங்களுக்கு விளக்குகிறேன்.', answer: 'Je vais vous l’expliquer.', accept: ["Je vais vous l'expliquer.", 'Je vous l’explique.', "Je vous l'explique."], explanation: 'சரியான வடிவம்: vous l’ + infinitif.' },
      { type: 'translate', prompt: 'நாளை அவனிடம் அதைப் பற்றிப் பேசு.', answer: 'Parle-lui-en demain.', explanation: 'சரியான வடிவம்: Parle-lui-en.' }
    ]
  },
  summary: [
    'வரிசை: me / te / se / nous / vous → le / la / les → lui / leur → y → en.',
    'passé composé-இல் முன்னால் வரும் COD உடன் participe இணக்கம் (accord); infinitif-க்கு முன் சுட்டுப்பெயர்கள் (pronom).',
    'எதிர்மறைக் (négation) கட்டளை = சாதாரண வரிசை; நேர்மறை: Dis-le-moi, Parle-lui-en.'
  ],
  conversationTips: [
    { fr: 'Tu me le prêtes ?', ta: 'அதை எனக்குக் கடன் தருவாயா?' },
    { fr: 'Je te l’avais bien dit !', ta: 'நான் உன்னிடம் சொல்லியிருந்தேனே!' },
    { fr: 'Ne t’en fais pas.', ta: 'கவலைப்படாதே.' }
  ]
};

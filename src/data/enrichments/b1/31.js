// Leçon B1-31 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் வலியுறுத்த "-தான்" விகுதி போதும்: "பால்தான் உடைத்தான்", "நேற்றுதான் பார்த்தேன்". பிரெஞ்சில் வாக்கியத்தை மறுஅமைப்பு செய்ய வேண்டும்: c’est … qui (எழுவாய் — sujet), c’est … que (மற்ற பகுதிகள்). வலியுறுத்தப்படும் பகுதி c’est-க்கும் qui / que-க்கும் இடையில் வருகிறது.',
    mistakes: [
      { wrong: 'C’est moi qui a raison.', right: 'C’est moi qui ai raison.', why: 'வினை moi (நான்) உடன் இணக்கம் (accord) → ai.' },
      { wrong: 'C’est Paul que a cassé le vase.', right: 'C’est Paul qui a cassé le vase.', why: 'எழுவாய் (sujet) → qui.' },
      { wrong: 'C’est je qui paie.', right: 'C’est moi qui paie.', why: 'வலியுறுத்தும் பிரதிப்பெயர் (pronom) → moi.' }
    ],
    tip: 'பன்மைக்கு எழுத்தில் "Ce sont eux qui…"; பேச்சில் "C’est eux qui…" என்றும் கேட்கலாம்.'
  },
  objectives: [
    'c’est … qui கொண்டு எழுவாயை (sujet) வலியுறுத்துதல்.',
    'c’est … que கொண்டு செயப்படுபொருள் (complément), நேரம், இடம், காரணம் ஆகியவற்றை வலியுறுத்துதல்.',
    'வலியுறுத்தும் பிரதிப்பெயர்களையும் (moi, toi, lui, eux) வினை இணக்கத்தையும் (accord) சரியாகப் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'எழுவாயை (sujet) வலியுறுத்துதல்: c’est … qui',
      ta: 'ஒரு செயலைச் செய்தவர் யார் என்பதை வலியுறுத்த, அவரை c’est-க்கும் qui-க்கும் இடையில் வைக்கிறோம்: "Paul a cassé le vase" → "C’est Paul qui a cassé le vase" (பால்தான் உடைத்தான்). இது தமிழின் "-தான்" விகுதிக்குச் சமமானது. இது பெரும்பாலும் ஒரு தவறான நம்பிக்கையைத் திருத்தப் பயன்படுகிறது: "Ce n’est pas moi, c’est lui qui a commencé !". qui-க்குப் பின் வரும் வினை வலியுறுத்தப்பட்ட நபருடன் இணக்கம் (accord) பெறுகிறது.'
    },
    {
      title: 'மற்ற பகுதிகளை வலியுறுத்துதல்: c’est … que',
      ta: 'எழுவாய் (sujet) அல்லாத எந்தப் பகுதியையும் இரண்டாவது அமைப்பு கொண்டு வலியுறுத்தலாம்: செயப்படுபொருள் (complément), நேரம், இடம், காரணம். வலியுறுத்தப்படும் பகுதி c’est-க்கும் que-க்கும் இடையில் வருகிறது, பிறகு வாக்கியத்தின் மீதி: "C’est hier que je l’ai vu" (நேற்றுதான் பார்த்தேன்). அந்தப் பகுதிக்கு ஒரு முன்னிடைச்சொல் (préposition) இருந்தால், அதுவும் அதனுடன் சேர்ந்தே நகர்கிறது: "C’est à Paris que…", "C’est pour toi que…". que உயிரெழுத்துக்கு முன் சுருங்குகிறது. தமிழில் "-தான்" விகுதியை எந்தச் சொல்லுடனும் சேர்க்கலாம்; பிரெஞ்சிலும் அதே சுதந்திரம், அமைப்பு மட்டும் வேறு.'
    },
    {
      title: 'பிரதிப்பெயர்களும் (pronom) இணக்கமும் (accord)',
      ta: 'வலியுறுத்தப்படுவது ஒரு பிரதிப்பெயராக (pronom) இருந்தால், அதன் வலியுறுத்தும் வடிவம் பயன்படுகிறது (முழுப் பட்டியல் விதிகள் பகுதியில்): "C’est moi qui paie" — "C’est je" என்று சொல்ல முடியாது. qui-க்குப் பின் வரும் வினை அந்தப் பிரதிப்பெயருடன் இணக்கம் (accord) பெறுகிறது, "c’est" உடன் அல்ல: "C’est moi qui ai raison", "C’est nous qui avons gagné". இது பிரெஞ்சுக்காரர்களுக்கே சில நேரம் கடினமான புள்ளி. பன்மையில், முறைசார் எழுத்தில் "Ce sont" வருகிறது; பேச்சில் "C’est" கூடக் கேட்கலாம்.'
    }
  ],
  rules: [
    { fr: 'C’est + sujet + qui + verbe', ta: 'எழுவாய் (sujet) வலியுறுத்தல்' },
    { fr: 'C’est + COD / temps / lieu / cause + que + sujet + verbe', ta: 'மற்ற பகுதிகள்' },
    { fr: 'C’est moi qui ai · toi qui as · nous qui avons · eux qui ont', ta: 'வினை இணக்கம் (accord)' },
    { fr: 'Ce sont + nom pluriel + qui / que (écrit)', ta: 'பன்மை' }
  ],
  formation: [
    { pattern: 'C’est + pronom tonique + qui + verbe accordé', ta: 'C’est toi qui as gagné !' },
    { pattern: 'C’est + préposition + nom + que + phrase', ta: 'C’est grâce à toi que j’ai réussi.' }
  ],
  examples: [
    { fr: 'C’est moi qui paie.', ta: 'நான்தான் பணம் செலுத்துகிறேன்.' },
    { fr: 'C’est Paul qui a cassé le vase.', ta: 'பால்தான் பூச்சாடியை உடைத்தான்.' },
    { fr: 'C’est à Paris que je l’ai rencontrée.', ta: 'பாரிஸில்தான் அவளைச் சந்தித்தேன்.' },
    { fr: 'C’est hier que je l’ai vu.', ta: 'நேற்றுதான் அவனைப் பார்த்தேன்.' },
    { fr: 'C’est pour toi que je fais ça.', ta: 'உனக்காகத்தான் இதைச் செய்கிறேன்.' },
    { fr: 'Ce sont mes parents qui m’ont appris le tamoul.', ta: 'என் பெற்றோர்தான் எனக்குத் தமிழ் கற்றுத் தந்தார்கள்.' },
    { fr: 'Ce n’est pas moi, c’est lui qui a commencé !', ta: 'நான் இல்லை, அவன்தான் தொடங்கினான்!' },
    { fr: 'C’est grâce à toi que j’ai réussi.', ta: 'உன்னால்தான் வெற்றி பெற்றேன்.' }
  ],
  comparison: {
    ta: 'ஒரு வாக்கியம், மூன்று வலியுறுத்தல்கள்.',
    items: [
      { fr: 'C’est Marie qui a acheté le pain ce matin.', ta: 'மேரிதான் (யார்?)' },
      { fr: 'C’est le pain que Marie a acheté ce matin.', ta: 'ரொட்டிதான் (என்ன?)' },
      { fr: 'C’est ce matin que Marie a acheté le pain.', ta: 'இன்று காலைதான் (எப்போது?)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'C’est Paul ___ a gagné.', options: ['qui', 'que', 'dont'], answer: 0, explanation: 'எழுவாய் (sujet) → qui.' },
      { type: 'choice', prompt: 'C’est hier ___ je l’ai vu.', options: ['que', 'qui', 'où'], answer: 0, explanation: 'நேரம் → que.' },
      { type: 'choice', prompt: 'C’est ___ qui paie. (நான்)', options: ['moi', 'je', 'me'], answer: 0, explanation: 'வலியுறுத்தும் வடிவம் → moi.' },
      { type: 'choice', prompt: 'C’est moi qui ___ raison.', options: ['ai', 'a', 'as'], answer: 0, explanation: 'moi உடன் இணக்கம் (accord) → ai.' }
    ],
    medium: [
      { type: 'fill', prompt: 'C’est nous qui ___ gagné. (avoir)', answer: 'avons', explanation: 'சரியான வடிவம்: nous → avons.' },
      { type: 'fill', prompt: 'C’est à Lyon ___ elle habite.', answer: 'qu’', accept: ["qu'", 'que'], explanation: 'இடம் → que; உயிரெழுத்துக்கு முன் qu’.' },
      { type: 'fill', prompt: '___ sont mes amis qui m’ont aidé. (எழுத்து)', answer: 'Ce', explanation: 'Ce sont + பன்மை.' },
      { type: 'fill', prompt: 'C’est toi qui ___ fait ça ? (avoir)', answer: 'as', explanation: 'சரியான வடிவம்: toi → as.' }
    ],
    hard: [
      { type: 'fix', prompt: 'C’est moi qui a fini le premier.', answer: 'C’est moi qui ai fini le premier.', accept: ["C'est moi qui ai fini le premier."], explanation: 'சரியான வடிவம்: moi → ai.' },
      { type: 'fix', prompt: 'C’est Marie que a appelé.', answer: 'C’est Marie qui a appelé.', accept: ["C'est Marie qui a appelé."], explanation: 'எழுவாய் (sujet) → qui.' },
      { type: 'translate', prompt: 'பாரிஸில்தான் அவளைச் சந்தித்தேன்.', answer: 'C’est à Paris que je l’ai rencontrée.', accept: ["C'est à Paris que je l'ai rencontrée."], explanation: 'இடம் → c’est … que.' },
      { type: 'translate', prompt: 'உன்னால்தான் வெற்றி பெற்றேன்.', answer: 'C’est grâce à toi que j’ai réussi.', accept: ["C'est grâce à toi que j'ai réussi."], explanation: 'காரணம் → c’est … que.' }
    ]
  },
  summary: [
    'C’est … qui → எழுவாய் (sujet) வலியுறுத்தல் (தமிழ் "-தான்").',
    'C’est … que → செயப்படுபொருள் (complément), நேரம், இடம், காரணம்.',
    'C’est moi qui ai / nous qui avons ; Ce sont … qui (பன்மை, எழுத்து).'
  ],
  conversationTips: [
    { fr: 'C’est moi qui t’invite !', ta: 'நான்தான் உன்னை அழைக்கிறேன் (நான் செலவு செய்கிறேன்)!' },
    { fr: 'C’est qui qui a appelé ?', ta: 'யார் அழைத்தது? (பேச்சு வழக்கு)' },
    { fr: 'C’est ça que je voulais dire.', ta: 'நான் சொல்ல வந்தது இதுதான்.' }
  ]
};

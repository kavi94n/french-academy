// Leçon B2-5 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் அறிவிப்புப் பேச்சு "என்று" கொண்டு அமைகிறது, காலம் பெரும்பாலும் மாறாது: "வருவேன் என்று சொன்னாள்". பிரெஞ்சில் அறிவிக்கும் வினை கடந்த காலத்தில் இருந்தால் உட்பிரிவின் காலம் மாறுகிறது (futur → conditionnel), பதிலிடுபெயர்களும் நேரக் குறிப்புகளும் மாறுகின்றன (demain → le lendemain).',
    mistakes: [
      { wrong: 'Elle a dit qu’elle viendra.', right: 'Elle a dit qu’elle viendrait.', why: 'கடந்த காலத்தில் அறிவித்தல்: futur → conditionnel.' },
      { wrong: 'Il m’a demandé est-ce que j’étais libre.', right: 'Il m’a demandé si j’étais libre.', why: 'ஆம்/இல்லைக் கேள்வி → si.' },
      { wrong: 'Il m’a demandé qu’est-ce que je voulais.', right: 'Il m’a demandé ce que je voulais.', why: 'qu’est-ce que → ce que.' }
    ],
    tip: 'அறிவிக்கும் வினை நிகழ்காலத்தில் இருந்தால் (Il dit que…) காலம் மாறாது.'
  },
  objectives: [
    'கூற்றுகளையும் கேள்விகளையும் கட்டளைகளையும் அறிவிப்புப் பேச்சாக மாற்றுதல் (que, si, ce que, de + infinitif).',
    'அறிவிக்கும் வினை கடந்த காலத்தில் இருக்கும்போது காலங்களை மாற்றுதல் (concordance des temps).',
    'பதிலிடுபெயர்களையும் நேரக் குறிப்புகளையும் மாற்றுதலும் பல்வேறு அறிவிக்கும் வினைகளைப் பயன்படுத்துதலும்.'
  ],
  details: [
    {
      title: 'கூற்று, கேள்வி, கட்டளை',
      ta: 'நேர் பேச்சை அறிவிப்புப் பேச்சாக மாற்றும்போது வாக்கியத்தின் வகையைப் பொறுத்து இணைப்புச் சொல் மாறுகிறது. சாதாரணக் கூற்றுக்கு "que" வருகிறது. ஆம் அல்லது இல்லை என்ற பதிலை எதிர்பார்க்கும் கேள்விக்கு "si" வருகிறது. "என்ன" என்று கேட்கும் கேள்விகளில் உள்ள சொற்கள் "ce que", "ce qui" ஆக மாறுகின்றன. எங்கே, எப்போது, எப்படி, ஏன் என்ற கேள்விச் சொற்கள் மாறுவதில்லை, ஆனால் சொல் வரிசை நேரடியாகிறது. கட்டளைக்கு "de", அதன் பின் அடிப்படை வினை வருகிறது.'
    },
    {
      title: 'காலங்களின் மாற்றம்',
      ta: 'அறிவிக்கும் வினை கடந்த காலத்தில் இருந்தால், உட்பிரிவின் காலம் ஒரு படி பின்னோக்கி நகர்கிறது. நிகழ்காலம் முடிவுறாக் கடந்த காலமாக மாறுகிறது. முடிந்த கடந்த காலம் அதற்கு முந்தைய கடந்த காலமாக மாறுகிறது. எதிர்காலம் நிபந்தனை வினையாக மாறுகிறது. ஏற்கெனவே பின்னோக்கிய காலங்கள் அப்படியே இருக்கின்றன. அறிவிக்கும் வினை நிகழ்காலத்தில் இருந்தால் எந்தக் காலமும் மாறுவதில்லை. இது கால இணக்கப் (concordance des temps) பாடத்தின் (பாடம் B2-13) நேரடிப் பயன்பாடு; பிரெஞ்சுப் பெயர்கள் விதிகள் பகுதியில் உள்ளன.'
    },
    {
      title: 'பதிலிடுபெயர்களும் நேரக் குறிப்புகளும்',
      ta: 'பேசுபவர் மாறுவதால் பதிலிடுபெயர்களும் மாறுகின்றன: "நான்" என்பது "அவன்" அல்லது "அவள்" ஆகிறது, "உன்னை" என்பது "என்னை" ஆகலாம். நேரமும் இடமும் கூட மாறுகின்றன: இன்று என்பது "அன்று", நாளை என்பது "மறுநாள்", நேற்று என்பது "முந்தைய நாள்", இங்கே என்பது "அங்கே" ஆகிறது (பிரெஞ்சு வடிவங்கள் விதிகள் பகுதியில்). "சொல்லுதல்" தவிர மற்ற அறிவிக்கும் வினைகள் நுணுக்கம் தருகின்றன: உறுதியாகச் சொல்லுதல், ஒப்புக்கொள்ளுதல், சொல்லிக்கொள்ளுதல், வாக்குறுதி அளித்தல், விளக்குதல். இவை செய்திகளில் அதிகம்.'
    }
  ],
  rules: [
    { fr: 'que (affirmation) · si (oui / non) · ce que / ce qui · où, quand, comment · de + infinitif (ordre)', ta: 'இணைப்புகள்' },
    { fr: 'présent → imparfait · passé composé → plus-que-parfait · futur → conditionnel présent', ta: 'கால மாற்றம்' },
    { fr: 'aujourd’hui → ce jour-là · demain → le lendemain · hier → la veille · ici → là', ta: 'நேரக் குறிப்புகள்' },
    { fr: 'affirmer · avouer · prétendre · promettre · expliquer · ajouter · répondre', ta: 'அறிவிக்கும் வினைகள்' }
  ],
  formation: [
    { pattern: 'verbe au passé + que + temps décalé', ta: '« Je partirai demain. » → Il a dit qu’il partirait le lendemain.' },
    { pattern: 'demander + si / ce que / où… + ordre direct', ta: '« Qu’est-ce que tu veux ? » → Il m’a demandé ce que je voulais.' }
  ],
  examples: [
    { fr: 'Elle a dit qu’elle viendrait.', ta: 'அவள் வருவேன் என்று சொன்னாள்.' },
    { fr: 'Il m’a demandé si j’étais libre.', ta: 'நான் ஓய்வாக இருக்கிறேனா என்று அவன் கேட்டான்.' },
    { fr: 'Ils ont expliqué qu’ils avaient raté le train.', ta: 'ரயிலைத் தவறவிட்டதாக அவர்கள் விளக்கினர்.' },
    { fr: 'Le médecin m’a conseillé de me reposer.', ta: 'ஓய்வெடுக்கும்படி மருத்துவர் எனக்கு அறிவுறுத்தினார்.' },
    { fr: 'Elle voulait savoir ce que nous faisions.', ta: 'நாங்கள் என்ன செய்கிறோம் என்று அவள் தெரிந்துகொள்ள விரும்பினாள்.' },
    { fr: 'Il a promis qu’il rembourserait le lendemain.', ta: 'மறுநாள் பணத்தைத் திருப்பித் தருவதாக அவன் வாக்குறுதி அளித்தான்.' },
    { fr: 'Le suspect a avoué qu’il avait menti.', ta: 'தான் பொய் சொன்னதாகச் சந்தேக நபர் ஒப்புக்கொண்டார்.' },
    { fr: 'Elle m’a demandé où j’habitais.', ta: 'நான் எங்கே வசிக்கிறேன் என்று அவள் கேட்டாள்.' }
  ],
  comparison: {
    ta: 'கேள்விச் சொற்களின் மாற்றம்.',
    items: [
      { fr: '« Tu viens ? » → si', ta: 'ஆம்/இல்லைக் கேள்வி' },
      { fr: '« Qu’est-ce que tu fais ? » → ce que', ta: 'செயப்படுபொருள் (complément) பற்றிய கேள்வி' },
      { fr: '« Qu’est-ce qui se passe ? » → ce qui', ta: 'எழுவாய் (sujet) பற்றிய கேள்வி' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '« Tu es prêt ? » → Il demande ___ je suis prêt.', options: ['si', 'que', 'ce que'], answer: 0, explanation: 'ஆம்/இல்லைக் கேள்வி → si.' },
      { type: 'choice', prompt: '« Je viendrai. » → Elle a dit qu’elle ___ .', options: ['viendrait', 'viendra', 'vient'], answer: 0, explanation: 'சரியான வடிவம்: futur → conditionnel.' },
      { type: 'choice', prompt: '« Ferme la porte ! » → Il me dit ___ fermer la porte.', options: ['de', 'que', 'si'], answer: 0, explanation: 'கட்டளை → de + infinitif.' },
      { type: 'choice', prompt: 'demain → ___', options: ['le lendemain', 'la veille', 'ce jour-là'], answer: 0, explanation: 'சரியான வடிவம்: demain → le lendemain.' }
    ],
    medium: [
      { type: 'fill', prompt: '« Qu’est-ce que tu veux ? » → Il m’a demandé ___ je voulais.', answer: 'ce que', explanation: 'சரியான வடிவம்: qu’est-ce que → ce que.' },
      { type: 'fill', prompt: '« J’ai fini. » → Il a dit qu’il ___ fini.', answer: 'avait', explanation: 'சரியான வடிவம்: passé composé → plus-que-parfait.' },
      { type: 'fill', prompt: '« Qu’est-ce qui se passe ? » → Elle a demandé ___ se passait.', answer: 'ce qui', explanation: 'சரியான வடிவம்: qu’est-ce qui → ce qui.' },
      { type: 'fill', prompt: 'hier → la ___', answer: 'veille', explanation: 'சரியான வடிவம்: hier → la veille.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Il m’a demandé est-ce que je venais.', answer: 'Il m’a demandé si je venais.', accept: ["Il m'a demandé si je venais."], explanation: 'சரியான வடிவம்: est-ce que → si.' },
      { type: 'fix', prompt: 'Elle a dit qu’elle partira demain.', answer: 'Elle a dit qu’elle partirait le lendemain.', accept: ["Elle a dit qu'elle partirait le lendemain."], explanation: 'சரியான வடிவம்: futur → conditionnel; demain → le lendemain.' },
      { type: 'translate', prompt: 'நான் ஓய்வாக இருக்கிறேனா என்று அவன் கேட்டான்.', answer: 'Il m’a demandé si j’étais libre.', accept: ["Il m'a demandé si j'étais libre."], explanation: 'சரியான வடிவம்: demander si + imparfait.' },
      { type: 'translate', prompt: 'ஓய்வெடுக்கும்படி மருத்துவர் எனக்கு அறிவுறுத்தினார்.', answer: 'Le médecin m’a conseillé de me reposer.', accept: ["Le médecin m'a conseillé de me reposer."], explanation: 'சரியான வடிவம்: conseiller de + infinitif.' }
    ]
  },
  summary: [
    'que (கூற்று), si (ஆம்/இல்லை), ce que / ce qui, de + infinitif (கட்டளை).',
    'கடந்த காலத்தில் அறிவித்தல்: présent → imparfait, PC → PQP, futur → conditionnel.',
    'பதிலிடுபெயர்களும் நேரக் குறிப்புகளும் மாறும்; affirmer, avouer, prétendre, promettre.'
  ],
  conversationTips: [
    { fr: 'Il paraît qu’il va pleuvoir.', ta: 'மழை பெய்யப்போகிறதாம்.' },
    { fr: 'Elle m’a dit de te dire bonjour.', ta: 'உனக்கு வணக்கம் சொல்லச் சொன்னாள்.' },
    { fr: 'Tu peux me redire ce qu’il a dit ?', ta: 'அவன் சொன்னதை மீண்டும் எனக்குச் சொல்ல முடியுமா?' }
  ]
};

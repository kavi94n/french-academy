// Leçon B1-26 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் பிறர் சொன்னதைத் தெரிவிக்க "என்று" போதும்; காலம் பெரும்பாலும் மாறுவதில்லை: "நாளை வருவேன் என்று சொன்னான்". பிரெஞ்சில் அறிவிக்கும் வினை கடந்த காலத்தில் இருந்தால், உட்பிரிவின் காலம் ஒரு படி பின்னோக்கி நகர்கிறது (concordance des temps): « Je viendrai » → Il a dit qu’il viendrait. பிரதிப்பெயர்கள் (pronom), நேரச் சொற்களும் மாறுகின்றன.',
    mistakes: [
      { wrong: 'Il a dit qu’il viendra demain.', right: 'Il a dit qu’il viendrait le lendemain.', why: 'கடந்தகால அறிவிப்பு: futur → conditionnel; demain → le lendemain.' },
      { wrong: 'Elle m’a demandé qu’est-ce que je faisais.', right: 'Elle m’a demandé ce que je faisais.', why: 'உள் கேள்வி → ce que.' },
      { wrong: 'Il m’a dit que je parte.', right: 'Il m’a dit de partir.', why: 'கட்டளை → de + அடிப்படை வினை.' }
    ],
    tip: 'அறிவிக்கும் வினை நிகழ்காலத்தில் இருந்தால் (il dit) எந்தக் கால மாற்றமும் இல்லை.'
  },
  objectives: [
    'நேரடிப் பேச்சை que கொண்டு அறிவிப்புப் பேச்சாக மாற்றுதல், பிரதிப்பெயர்களையும் (pronom) உடைமைச் (possession) சொற்களையும் மாற்றுதல்.',
    'கடந்தகால அறிவிப்பு வினையுடன் கால இணக்கத்தைப் (concordance des temps) பயன்படுத்துதல் (présent → imparfait, passé composé → plus-que-parfait, futur → conditionnel).',
    'கேள்விகளையும் (si, ce que, où…) கட்டளைகளையும் (de + infinitif) அறிவித்தலும் நேரச் சொற்களை மாற்றுதலும் (le lendemain, la veille).'
  ],
  details: [
    {
      title: 'அடிப்படை மாற்றங்கள்',
      ta: 'ஒருவர் சொன்னதை வேறொருவரிடம் தெரிவிக்கும்போது, மேற்கோள் குறிகள் நீக்கப்பட்டு "que" சேர்க்கப்படுகிறது (பாடம் B1-18), பிரதிப்பெயர்களும் (pronom) உடைமைச் (possession) சொற்களும் சொல்பவரின் பார்வைக்கு ஏற்ப மாறுகின்றன: « Je suis fatigué » → "Il dit qu’il est fatigué"; « mon frère » → "son frère". அறிவிக்கும் வினை நிகழ்காலத்தில் இருந்தால் (il dit, elle explique) உட்பிரிவின் காலம் மாறுவதில்லை. இது ஒரு தொலைபேசி உரையாடலை மற்றவருக்குத் தெரிவிக்கும்போது அடிக்கடி வருகிறது.'
    },
    {
      title: 'கால இணக்கம் (concordance des temps)',
      ta: 'அறிவிக்கும் வினை கடந்த காலத்தில் இருந்தால் (il a dit, elle a expliqué), உட்பிரிவின் காலம் ஒரு படி பின்னோக்கி நகர்கிறது: நிகழ்காலம் கடந்தகாலத் தொடராக, passé composé plus-que-parfait-ஆக, எதிர்காலம் நிபந்தனை வடிவமாக (அட்டவணை விதிகள் பகுதியில்). « Je viendrai » → "Il a dit qu’il viendrait". நேரச் சொற்களும் மாறுகின்றன: இன்று → அன்று, நாளை → மறுநாள், நேற்று → முந்தைய நாள். தமிழில் இந்த மாற்றம் இல்லாததால் இது மிகக் கவனமாகப் பயிற்சி செய்ய வேண்டிய பகுதி.'
    },
    {
      title: 'கேள்விகளும் கட்டளைகளும்',
      ta: 'அறிவிக்கப்படும் கேள்விகளில் தலைகீழ் வரிசையும் கேள்விக்குறியும் இல்லை. ஆம் / இல்லை கேள்விக்கு "si": « Tu viens ? » → "Il me demande si je viens". "qu’est-ce que" → "ce que", "qu’est-ce qui" → "ce qui" (பாடம் B1-17). மற்ற கேள்விச் சொற்கள் (où, quand, comment, pourquoi) மாறுவதில்லை. கட்டளைகள் "de" + அடிப்படை வினையாக மாறுகின்றன: « Pars ! » → "Il m’a dit de partir". நிர்வாக அலுவலகங்களில் சொல்லப்பட்டதைக் குடும்பத்தினருக்குத் தெரிவிக்க இவை மிகவும் தேவை.'
    }
  ],
  rules: [
    { fr: 'il dit que … (présent) : temps inchangé · je → il · mon → son', ta: 'அடிப்படை' },
    { fr: 'il a dit que … : présent → imparfait · passé composé → plus-que-parfait · futur → conditionnel', ta: 'கால இணக்கம் (concordance des temps)' },
    { fr: 'aujourd’hui → ce jour-là · demain → le lendemain · hier → la veille · ici → là', ta: 'நேரம், இடம்' },
    { fr: 'Tu viens ? → si · Qu’est-ce que… ? → ce que · Où… ? → où · Pars ! → de partir', ta: 'கேள்வி, கட்டளை' }
  ],
  formation: [
    { pattern: 'sujet + a dit / a expliqué + que + sujet + temps décalé', ta: 'Elle a expliqué qu’elle avait raté son train.' },
    { pattern: 'sujet + a demandé + si / ce que / où + sujet + verbe', ta: 'Il m’a demandé si j’étais libre samedi.' }
  ],
  examples: [
    { fr: 'Elle dit qu’elle aime Paris.', ta: 'தனக்குப் பாரிஸ் பிடிக்கும் என்று அவள் சொல்கிறாள்.' },
    { fr: 'Il a dit qu’il était fatigué.', ta: 'தான் களைப்பாக இருப்பதாக அவன் சொன்னான்.' },
    { fr: 'Il a dit qu’il viendrait le lendemain.', ta: 'மறுநாள் வருவதாக அவன் சொன்னான்.' },
    { fr: 'Elle a expliqué qu’elle avait raté son train.', ta: 'ரயிலைத் தவறவிட்டதாக அவள் விளக்கினாள்.' },
    { fr: 'Il m’a demandé si j’étais libre samedi.', ta: 'சனிக்கிழமை எனக்கு நேரம் இருக்கிறதா என்று அவன் கேட்டான்.' },
    { fr: 'Elle m’a demandé ce que je faisais.', ta: 'நான் என்ன செய்கிறேன் என்று அவள் கேட்டாள்.' },
    { fr: 'Le médecin m’a dit de me reposer.', ta: 'ஓய்வெடுக்கும்படி மருத்துவர் சொன்னார்.' },
    { fr: 'Ils ont demandé où se trouvait la gare.', ta: 'ரயில் நிலையம் எங்கே என்று அவர்கள் கேட்டார்கள்.' }
  ],
  comparison: {
    ta: 'நேரடி → அறிவிப்பு (கடந்தகால வினையுடன்).',
    items: [
      { fr: '« Je suis malade. » → Il a dit qu’il était malade.', ta: 'நிகழ்காலம் → imparfait' },
      { fr: '« J’ai fini. » → Il a dit qu’il avait fini.', ta: 'passé composé → plus-que-parfait' },
      { fr: '« Je viendrai demain. » → Il a dit qu’il viendrait le lendemain.', ta: 'futur → conditionnel' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '« Je suis fatigué. » → Il dit qu’il ___ fatigué.', options: ['est', 'était', 'sera'], answer: 0, explanation: 'il dit (நிகழ்காலம்) → மாற்றம் இல்லை.' },
      { type: 'choice', prompt: '« Je suis fatigué. » → Il a dit qu’il ___ fatigué.', options: ['est', 'était', 'a été'], answer: 1, explanation: 'கடந்தகால அறிவிப்பு → imparfait.' },
      { type: 'choice', prompt: '« Tu viens ? » → Il m’a demandé ___ je venais.', options: ['si', 'que', 'ce que'], answer: 0, explanation: 'ஆம் / இல்லை கேள்வி → si.' },
      { type: 'choice', prompt: '« Pars ! » → Il m’a dit ___ partir.', options: ['de', 'que', 'à'], answer: 0, explanation: 'கட்டளை → de + அடிப்படை வினை.' }
    ],
    medium: [
      { type: 'fill', prompt: '« Je viendrai. » → Elle a dit qu’elle ___ . (venir)', answer: 'viendrait', explanation: 'சரியான வடிவம்: futur → conditionnel.' },
      { type: 'fill', prompt: '« J’ai perdu mes clés. » → Il a dit qu’il ___ perdu ses clés.', answer: 'avait', explanation: 'சரியான வடிவம்: passé composé → plus-que-parfait.' },
      { type: 'fill', prompt: '« Qu’est-ce que tu fais ? » → Elle m’a demandé ___ je faisais.', answer: 'ce que', explanation: 'சரியான வடிவம்: qu’est-ce que → ce que.' },
      { type: 'fill', prompt: 'demain → le ___', answer: 'lendemain', explanation: 'கடந்தகால அறிவிப்பில் demain → le lendemain.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Il a dit qu’il viendra demain.', answer: 'Il a dit qu’il viendrait le lendemain.', accept: ["Il a dit qu'il viendrait le lendemain."], explanation: 'சரியான வடிவம்: futur → conditionnel; demain → le lendemain.' },
      { type: 'fix', prompt: 'Elle m’a demandé qu’est-ce que je voulais.', answer: 'Elle m’a demandé ce que je voulais.', accept: ["Elle m'a demandé ce que je voulais."], explanation: 'உள் கேள்வி → ce que.' },
      { type: 'translate', prompt: 'ஓய்வெடுக்கும்படி மருத்துவர் சொன்னார்.', answer: 'Le médecin m’a dit de me reposer.', accept: ["Le médecin m'a dit de me reposer."], explanation: 'dire de + அடிப்படை வினை.' },
      { type: 'translate', prompt: 'சனிக்கிழமை எனக்கு நேரம் இருக்கிறதா என்று அவன் கேட்டான்.', answer: 'Il m’a demandé si j’étais libre samedi.', accept: ["Il m'a demandé si j'étais libre samedi."], explanation: 'சரியான வடிவம்: si + imparfait.' }
    ]
  },
  summary: [
    'que + பிரதிப்பெயர் (pronom), உடைமைச் சொல் (possessif) மாற்றம்; il dit → காலம் மாறாது.',
    'il a dit → présent → imparfait, passé composé → plus-que-parfait, futur → conditionnel.',
    'si / ce que / où… ; கட்டளை → de + அடிப்படை வினை ; demain → le lendemain, hier → la veille.'
  ],
  conversationTips: [
    { fr: 'Il m’a dit de te dire bonjour.', ta: 'உனக்கு வணக்கம் சொல்லச் சொன்னான்.' },
    { fr: 'Elle m’a demandé si tu venais.', ta: 'நீ வருகிறாயா என்று அவள் கேட்டாள்.' },
    { fr: 'Qu’est-ce qu’il t’a dit ?', ta: 'அவன் உன்னிடம் என்ன சொன்னான்?' }
  ]
};

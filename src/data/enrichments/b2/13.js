// Leçon B2-13 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "அவன் வருவான் என்று எனக்குத் தெரியும்", "அவன் வருவான் என்று எனக்குத் தெரிந்திருந்தது" — உட்பிரிவின் காலம் முதன்மை வினையைப் பின்பற்றி மாறுவதில்லை. பிரெஞ்சில் முதன்மை வினை கடந்த காலத்தில் இருந்தால், உட்பிரிவின் காலம் கால உறவைப் பொறுத்து மாறுகிறது: முன் நடந்தது → plus-que-parfait, அதே நேரம் → imparfait, பின் நடப்பது → conditionnel. பாடம் B1-26-இல் அறிவிப்புப் பேச்சில் இதைப் பார்த்தோம்.',
    mistakes: [
      { wrong: 'Je savais qu’il viendra.', right: 'Je savais qu’il viendrait.', why: 'கடந்த முதன்மை வினை + பின் நடப்பது → conditionnel.' },
      { wrong: 'Je pensais que tu es parti.', right: 'Je pensais que tu étais parti.', why: 'முன் நடந்தது → plus-que-parfait.' },
      { wrong: 'J’étais content qu’il vient.', right: 'J’étais content qu’il vienne / qu’il soit venu.', why: 'subjonctif: présent அல்லது passé.' }
    ],
    tip: 'ஒரு காலக்கோட்டை வரையுங்கள்: முதன்மை வினையின் நேரம் நடுவில்; உட்பிரிவு அதற்கு முன், அதே நேரம், அல்லது பின்?'
  },
  objectives: [
    'முதன்மை வினை நிகழ்காலம் / எதிர்காலத்தில் இருக்கும்போது உட்பிரிவில் எந்தக் காலத்தையும் பயன்படுத்துதல்.',
    'முதன்மை வினை கடந்த காலத்தில் இருக்கும்போது முன் / அதே நேரம் / பின் என்ற உறவுக்கு ஏற்ப plus-que-parfait / imparfait / conditionnel தேர்ந்தெடுத்தல்.',
    'subjonctif உட்பிரிவில் présent (அதே நேரம், பின்) மற்றும் passé (முன்) தேர்ந்தெடுத்தல்.'
  ],
  details: [
    {
      title: 'நிகழ்கால முதன்மை வினை',
      ta: 'முதன்மை வினை நிகழ்காலத்திலோ எதிர்காலத்திலோ இருந்தால், உட்பிரிவு பொருளுக்கு ஏற்ற எந்தக் காலத்தையும் எடுக்கலாம்; கட்டுப்பாடு இல்லை: "Je sais qu’il vient / qu’il est venu / qu’il viendra" (வருகிறான் / வந்தான் / வருவான் என்று எனக்குத் தெரியும்). இது தமிழ் அமைப்புக்கு நெருக்கமானது. பிரச்சினை முதன்மை வினை கடந்த காலத்தில் இருக்கும்போது மட்டுமே தொடங்குகிறது; அப்போதுதான் பிரெஞ்சு கால இணக்கம் (concordance des temps) கட்டாயமாகிறது.'
    },
    {
      title: 'கடந்தகால முதன்மை வினை',
      ta: 'முதன்மை வினை கடந்த காலத்தில் இருந்தால், உட்பிரிவின் காலம் அந்தக் கடந்த நேரத்துடனான உறவைக் காட்ட வேண்டும். அதற்கு முன் நடந்தது: plus-que-parfait (பாடம் B1-7): "Je savais qu’il était venu". அதே நேரத்தில்: imparfait: "Je savais qu’il venait". அதற்குப் பின் நடப்பது: conditionnel présent, இது "கடந்த காலத்தின் எதிர்காலம்": "Je savais qu’il viendrait". ஒரு காலக்கோட்டை வரைந்து பார்ப்பது சரியான தேர்வுக்கு உதவுகிறது.'
    },
    {
      title: 'subjonctif உடன்',
      ta: 'subjonctif உட்பிரிவில் கால இணக்கம் (concordance des temps) எளிது; இரண்டு வடிவங்கள் மட்டுமே. முதன்மை வினையின் நேரத்துக்கு அதே நேரம் அல்லது பின் → subjonctif présent: "Je voulais qu’il vienne" (அவன் வர வேண்டும் என்று விரும்பினேன்). முன் → subjonctif passé (பாடம் B2-11): "J’étais content qu’il soit venu". இலக்கியத்தில் subjonctif imparfait (qu’il vînt) காணப்படலாம்; அதைப் புரிந்துகொண்டால் போதும், எழுத வேண்டியதில்லை. நவீன பிரெஞ்சில் இரண்டு வடிவங்களே போதும்.'
    }
  ],
  rules: [
    { fr: 'principale au présent / futur → n’importe quel temps', ta: 'நிகழ்கால முதன்மை' },
    { fr: 'principale au passé : antériorité → plus-que-parfait · simultanéité → imparfait · postériorité → conditionnel présent', ta: 'கடந்தகால முதன்மை' },
    { fr: 'subjonctif : simultanéité / postériorité → présent · antériorité → passé', ta: 'subjonctif' },
    { fr: 'subjonctif imparfait (qu’il vînt) : littéraire, à reconnaître seulement', ta: 'இலக்கிய வடிவம்' }
  ],
  formation: [
    { pattern: 'Je savais que + plus-que-parfait / imparfait / conditionnel', ta: 'Je savais qu’il était parti / qu’il partait / qu’il partirait.' },
    { pattern: 'J’étais content que + subjonctif présent / passé', ta: 'J’étais content qu’il vienne / qu’il soit venu.' }
  ],
  examples: [
    { fr: 'Je sais qu’il viendra demain.', ta: 'அவன் நாளை வருவான் என்று எனக்குத் தெரியும்.' },
    { fr: 'Je pensais que tu étais parti.', ta: 'நீ கிளம்பிவிட்டாய் என்று நினைத்தேன்.' },
    { fr: 'Elle savait qu’il réussirait.', ta: 'அவன் வெற்றி பெறுவான் என்று அவளுக்குத் தெரிந்திருந்தது.' },
    { fr: 'Il m’a dit qu’il habitait à Lyon.', ta: 'தான் லியோனில் வசிப்பதாக அவன் என்னிடம் சொன்னான்.' },
    { fr: 'Nous croyions qu’il avait déjà mangé.', ta: 'அவன் ஏற்கெனவே சாப்பிட்டிருப்பான் என்று நினைத்தோம்.' },
    { fr: 'Je voulais qu’il vienne avec nous.', ta: 'அவன் எங்களுடன் வர வேண்டும் என்று விரும்பினேன்.' },
    { fr: 'J’étais content qu’il soit venu.', ta: 'அவன் வந்ததில் எனக்கு மகிழ்ச்சியாக இருந்தது.' },
    { fr: 'On m’avait promis que le colis arriverait lundi.', ta: 'பொட்டலம் திங்கள் வரும் என்று எனக்கு உறுதியளிக்கப்பட்டிருந்தது.' }
  ],
  comparison: {
    ta: 'கடந்த முதன்மை வினை, மூன்று உறவுகள்.',
    items: [
      { fr: 'Je savais qu’il était venu.', ta: 'முன் → plus-que-parfait' },
      { fr: 'Je savais qu’il venait.', ta: 'அதே நேரம் → imparfait' },
      { fr: 'Je savais qu’il viendrait.', ta: 'பின் → conditionnel' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je savais qu’il ___ . (பின் நடப்பது)', options: ['viendrait', 'viendra', 'vient'], answer: 0, explanation: 'கடந்த முதன்மை + பின் → conditionnel.' },
      { type: 'choice', prompt: 'Je pensais que tu ___ parti. (முன்)', options: ['étais', 'es', 'serais'], answer: 0, explanation: 'முன் → plus-que-parfait.' },
      { type: 'choice', prompt: 'Il m’a dit qu’il ___ malade. (அதே நேரம்)', options: ['était', 'est', 'sera'], answer: 0, explanation: 'அதே நேரம் → imparfait.' },
      { type: 'choice', prompt: 'Je voulais qu’il ___ .', options: ['vienne', 'viendrait', 'venait'], answer: 0, explanation: 'சரியான வடிவம்: vouloir que → subjonctif présent.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Elle savait qu’il ___ . (réussir, பின்)', answer: 'réussirait', explanation: 'சரியான வடிவம்: conditionnel présent.' },
      { type: 'fill', prompt: 'Nous croyions qu’il ___ déjà mangé. (avoir, முன்)', answer: 'avait', explanation: 'சரியான வடிவம்: plus-que-parfait → avait.' },
      { type: 'fill', prompt: 'J’étais content qu’elle ___ venue. (être, முன்)', answer: 'soit', explanation: 'சரியான வடிவம்: subjonctif passé → soit.' },
      { type: 'fill', prompt: 'Je sais qu’il ___ demain. (venir, futur)', answer: 'viendra', explanation: 'நிகழ்கால முதன்மை → futur சாத்தியம்.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Il m’a promis qu’il m’appellera.', answer: 'Il m’a promis qu’il m’appellerait.', accept: ["Il m'a promis qu'il m'appellerait."], explanation: 'கடந்த முதன்மை + பின் → conditionnel.' },
      { type: 'fix', prompt: 'Je croyais que tu as fini.', answer: 'Je croyais que tu avais fini.', explanation: 'முன் → plus-que-parfait.' },
      { type: 'translate', prompt: 'நீ கிளம்பிவிட்டாய் என்று நினைத்தேன்.', answer: 'Je pensais que tu étais parti.', accept: ['Je pensais que tu étais partie.', 'Je croyais que tu étais parti.', 'Je croyais que tu étais partie.'], explanation: 'சரியான வடிவம்: plus-que-parfait.' },
      { type: 'translate', prompt: 'அவன் வெற்றி பெறுவான் என்று அவளுக்குத் தெரிந்திருந்தது.', answer: 'Elle savait qu’il réussirait.', accept: ["Elle savait qu'il réussirait."], explanation: 'conditionnel = கடந்த காலத்தின் எதிர்காலம்.' }
    ]
  },
  summary: [
    'நிகழ்கால / எதிர்கால முதன்மை வினை → எந்தக் காலமும்.',
    'கடந்த முதன்மை வினை: முன் → plus-que-parfait, அதே நேரம் → imparfait, பின் → conditionnel.',
    'subjonctif: அதே நேரம் / பின் → présent, முன் → passé.'
  ],
  conversationTips: [
    { fr: 'Je croyais que tu le savais !', ta: 'உனக்குத் தெரியும் என்று நினைத்தேன்!' },
    { fr: 'Tu m’avais dit que tu viendrais.', ta: 'நீ வருவதாகச் சொல்லியிருந்தாய்.' },
    { fr: 'Je ne savais pas que c’était si loin.', ta: 'இவ்வளவு தொலைவு என்று எனக்குத் தெரியாது.' }
  ]
};

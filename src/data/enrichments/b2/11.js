// Leçon B2-11 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "நீ வெற்றி பெற்றதில் மகிழ்ச்சி" என்று கடந்த காலம் வினையெச்சத்தில் தெரிகிறது. பிரெஞ்சில் que-க்குப் பின் subjonctif தேவைப்படும் இடத்தில், செயல் முதன்மை வினைக்கு முன்பே முடிந்திருந்தால், subjonctif passé வருகிறது: avoir / être-இன் subjonctif + participe passé. "que tu aies réussi".',
    mistakes: [
      { wrong: 'Je suis content que tu as réussi.', right: 'Je suis content que tu aies réussi.', why: 'உணர்வு + முந்தைய செயல் → subjonctif passé.' },
      { wrong: 'Je doute qu’il soit compris.', right: 'Je doute qu’il ait compris.', why: 'comprendre → avoir.' },
      { wrong: 'bien qu’elle ait partie', right: 'bien qu’elle soit partie', why: 'partir → être, இணக்கம் (accord).' }
    ],
    tip: 'கேள்வி: que-க்குப் பின் வரும் செயல் முதன்மை வினையின் நேரத்துக்கு முன்பே முடிந்ததா? ஆம் → subjonctif passé; இல்லை (அதே நேரம், பின்) → subjonctif présent.'
  },
  objectives: [
    'subjonctif passé-ஐ avoir / être-இன் subjonctif + participe passé கொண்டு அமைத்தல்.',
    'முதன்மை வினைக்கு முன்பே முடிந்த செயலுக்கு subjonctif passé, அதே நேரம் / பின் நடப்பதற்கு subjonctif présent என்று தேர்ந்தெடுத்தல்.',
    'உணர்வு, சந்தேகம், bien que, avant que, jusqu’à ce que போன்றவற்றுடன் subjonctif passé பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'அமைப்பு',
      ta: 'இந்தக் காலம் இரண்டு பகுதிகளால் ஆனது: துணை வினை (avoir அல்லது être) subjonctif présent வடிவில், அதன் பின் participe passé: "que j’aie fini". எந்தத் துணை வினையைத் தேர்வது, எப்போது இணக்கம் (accord) செய்வது என்ற விதிகள் passé composé-இல் உள்ளது போலவே மாறாமல் இருக்கின்றன: இயக்க வினைகளும் தற்சுட்டு வினைகளும் être எடுத்து எழுவாயுடன் (sujet) இணக்கம் பெறுகின்றன. எனவே இரண்டு துணை வினைகளின் subjonctif வடிவங்களை நன்றாக மனப்பாடம் செய்தால் போதும் (இரண்டு அட்டவணைகளும் விதிகள் பகுதியில்).'
    },
    {
      title: 'காலத் தேர்வு',
      ta: 'subjonctif-க்கு நவீன பிரெஞ்சில் இரண்டு காலங்கள் மட்டுமே பயன்பாட்டில் உள்ளன; தேர்வு முதன்மை வினையுடனான கால உறவைப் பொறுத்தது. உட்பிரிவின் செயல் அதே நேரத்திலோ பின்னரோ நடந்தால் நிகழ்கால வடிவம்: "que tu viennes" (நீ வருவது). அது முதன்மை வினைக்கு முன்பே முடிந்திருந்தால் கடந்தகால வடிவம்: "que tu sois venu" (நீ வந்தது). முதன்மை வினை கடந்த காலத்தில் இருந்தாலும் இதே இரண்டு வடிவங்களே போதும் (பாடம் B2-13). தமிழின் "வருவது / வந்தது" என்ற வேறுபாடு இதற்கு நல்ல வழிகாட்டி.'
    },
    {
      title: 'பொதுவான சூழல்கள்',
      ta: 'இந்த வடிவம் பெரும்பாலும் ஒரு கடந்த நிகழ்வைப் பற்றிய உணர்வைச் சொல்லும்போது வருகிறது: வருத்தம், மகிழ்ச்சி, ஆச்சரியம் (எடுத்துக்காட்டுகள் உதாரணப் பகுதியில்). சந்தேகத்துடனும் வருகிறது: "Je doute qu’il ait compris". subjonctif எடுக்கும் இணைப்புகளுடன் முடிந்த செயலைக் காட்டவும் பயன்படுகிறது: "bien que", "jusqu’à ce que". "C’est le meilleur film que j’aie jamais vu" போன்ற மீஉயர்வு அமைப்புகளிலும் இது இயல்பானது. எழுத்துத் தேர்வின் முறைசார் கடிதங்களில் இது அடிக்கடி தேவைப்படுகிறது.'
    }
  ],
  rules: [
    { fr: 'que j’aie · que tu aies · qu’il ait · que nous ayons · que vous ayez · qu’ils aient + participe', ta: 'avoir உடன்' },
    { fr: 'que je sois · que tu sois · qu’il soit · que nous soyons · que vous soyez · qu’ils soient + participe accordé', ta: 'être உடன்' },
    { fr: 'action antérieure → subjonctif passé · simultanée / postérieure → subjonctif présent', ta: 'காலத் தேர்வு' },
    { fr: 'regretter que · être content que · douter que · bien que · avant que · jusqu’à ce que', ta: 'சூழல்கள்' }
  ],
  formation: [
    { pattern: 'sujet + être content / regretter + que + sujet 2 + avoir / être (subj.) + participe', ta: 'Je regrette que vous ayez attendu.' },
    { pattern: 'Bien que + sujet + avoir / être (subj.) + participe, …', ta: 'Bien qu’il soit arrivé tôt, il n’a pas trouvé de place.' }
  ],
  examples: [
    { fr: 'Je regrette que tu n’aies pas pu venir.', ta: 'உன்னால் வர முடியாமல் போனதற்கு வருந்துகிறேன்.' },
    { fr: 'Je suis content que tu aies réussi ton examen.', ta: 'நீ தேர்வில் வெற்றி பெற்றதில் மகிழ்ச்சி.' },
    { fr: 'Bien qu’elle ait beaucoup travaillé, elle a échoué.', ta: 'நிறைய உழைத்தும் அவள் தோல்வியடைந்தாள்.' },
    { fr: 'Je doute qu’il ait compris la question.', ta: 'அவன் கேள்வியைப் புரிந்துகொண்டானா என்று சந்தேகிக்கிறேன்.' },
    { fr: 'C’est le meilleur film que j’aie jamais vu.', ta: 'நான் இதுவரை பார்த்த மிகச் சிறந்த படம் இது.' },
    { fr: 'Je suis surpris qu’ils soient déjà partis.', ta: 'அவர்கள் ஏற்கெனவே கிளம்பிவிட்டதில் எனக்கு ஆச்சரியம்.' },
    { fr: 'Attends jusqu’à ce que j’aie fini.', ta: 'நான் முடிக்கும் வரை காத்திரு.' },
    { fr: 'Il est possible qu’elle se soit trompée d’adresse.', ta: 'அவள் தவறான முகவரிக்குப் போயிருக்கலாம்.' }
  ],
  comparison: {
    ta: 'subjonctif présent ↔ subjonctif passé.',
    items: [
      { fr: 'Je suis content que tu viennes.', ta: 'நீ வருவதில் (இப்போது / பின்னர்)' },
      { fr: 'Je suis content que tu sois venu.', ta: 'நீ வந்ததில் (முன்பே)' },
      { fr: 'Je doute qu’il comprenne. / Je doute qu’il ait compris.', ta: 'புரிந்துகொள்வானா / புரிந்துகொண்டானா' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je suis content que tu ___ réussi.', options: ['aies', 'as', 'avais'], answer: 0, explanation: 'உணர்வு + முந்தைய செயல் → aies.' },
      { type: 'choice', prompt: 'Bien qu’elle ___ partie tôt, elle est arrivée en retard.', options: ['soit', 'ait', 'est'], answer: 0, explanation: 'சரியான வடிவம்: partir → être → soit.' },
      { type: 'choice', prompt: 'Je doute qu’il ___ compris.', options: ['ait', 'soit', 'a'], answer: 0, explanation: 'சரியான வடிவம்: comprendre → avoir → ait.' },
      { type: 'choice', prompt: 'Je suis content que tu ___ demain. (venir, பின்னர்)', options: ['viennes', 'sois venu', 'viens'], answer: 0, explanation: 'பின்னர் → subjonctif présent.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Je regrette que vous ___ attendu. (avoir)', answer: 'ayez', explanation: 'சரியான வடிவம்: vous → ayez.' },
      { type: 'fill', prompt: 'Je suis surpris qu’ils ___ déjà partis. (être)', answer: 'soient', explanation: 'சரியான வடிவம்: ils → soient.' },
      { type: 'fill', prompt: 'C’est le meilleur livre que j’___ jamais lu. (avoir)', answer: 'aie', explanation: 'மீஉயர்வு + que → subjonctif passé.' },
      { type: 'fill', prompt: 'Il est possible qu’elle se ___ trompée. (être)', answer: 'soit', explanation: 'தற்சுட்டு → être → soit.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je suis heureux que tu as trouvé un travail.', answer: 'Je suis heureux que tu aies trouvé un travail.', explanation: 'உணர்வு → subjonctif passé.' },
      { type: 'fix', prompt: 'Bien qu’il a plu, nous sommes sortis.', answer: 'Bien qu’il ait plu, nous sommes sortis.', accept: ["Bien qu'il ait plu, nous sommes sortis."], explanation: 'சரியான வடிவம்: bien que → subjonctif.' },
      { type: 'translate', prompt: 'உன்னால் வர முடியாமல் போனதற்கு வருந்துகிறேன்.', answer: 'Je regrette que tu n’aies pas pu venir.', accept: ["Je regrette que tu n'aies pas pu venir."], explanation: 'சரியான வடிவம்: regretter que + subjonctif passé.' },
      { type: 'translate', prompt: 'நான் முடிக்கும் வரை காத்திரு.', answer: 'Attends jusqu’à ce que j’aie fini.', accept: ["Attends jusqu'à ce que j'aie fini.", 'Attends jusqu’à ce que je finisse.', "Attends jusqu'à ce que je finisse."], explanation: 'சரியான வடிவம்: jusqu’à ce que + subjonctif.' }
    ]
  },
  summary: [
    'subjonctif passé = avoir / être (subjonctif) + participe passé.',
    'முந்தைய செயல் → passé ; அதே நேரம் / பின் → présent.',
    'regretter / être content / douter que, bien que, jusqu’à ce que ; le meilleur … que j’aie jamais….'
  ],
  conversationTips: [
    { fr: 'Je suis désolé que tu aies attendu.', ta: 'நீ காத்திருக்க வேண்டியதற்கு வருந்துகிறேன்.' },
    { fr: 'Ravi que ça se soit bien passé !', ta: 'நன்றாக நடந்ததில் மகிழ்ச்சி!' },
    { fr: 'C’est le meilleur repas que j’aie jamais mangé.', ta: 'நான் இதுவரை சாப்பிட்ட மிகச் சிறந்த உணவு இது.' }
  ]
};

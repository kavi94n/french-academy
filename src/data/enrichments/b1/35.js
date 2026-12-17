// Leçon B1-35 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "வந்திருப்பேன்", "படித்திருக்க வேண்டும்", "சொல்லியிருக்கலாம்" என்று "-இருந்திருக்கும்" வகை வடிவங்கள் நடக்காத கடந்த காலத்தைக் காட்டுகின்றன. பிரெஞ்சில் conditionnel passé = avoir / être-இன் நிபந்தனை வடிவம் + participe passé. வருத்தம், கண்டனம், நடக்காத நிபந்தனை ஆகியவற்றுக்கு இது பயன்படுகிறது.',
    mistakes: [
      { wrong: 'Si j’aurais su, je serais venu.', right: 'Si j’avais su, je serais venu.', why: 'si + plus-que-parfait; நிபந்தனை வடிவம் si-க்குப் பின் இல்லை.' },
      { wrong: 'J’aurais venu.', right: 'Je serais venu.', why: 'venir → être.' },
      { wrong: 'J’aurais dû de partir.', right: 'J’aurais dû partir.', why: 'devoir + நேரடியாக அடிப்படை வினை.' }
    ],
    tip: 'மூன்று பயனுள்ள தொடர்கள்: J’aurais dû… (… செய்திருக்க வேண்டும்), J’aurais pu… (… செய்திருக்கலாம்), J’aurais aimé… (… விரும்பியிருப்பேன்).'
  },
  objectives: [
    'conditionnel passé-ஐ avoir / être-இன் நிபந்தனை வடிவம் + participe passé கொண்டு அமைத்தல்.',
    'வருத்தத்தையும் கண்டனத்தையும் சொல்லுதல் (J’aurais dû…, Tu aurais pu…).',
    'si + plus-que-parfait, conditionnel passé கொண்டு நடக்காத கடந்தகால நிபந்தனையைச் சொல்லுதல்.'
  ],
  details: [
    {
      title: 'அமைப்பு',
      ta: 'இந்த வடிவம் passé composé போலவே இரண்டு பகுதிகளால் ஆனது; துணை வினை (auxiliaire) மட்டும் நிபந்தனை வடிவில் (பாடம் B1-6): "j’ai aimé" → "j’aurais aimé", "je suis venu" → "je serais venu". எந்தத் துணை வினை, எப்போது இணக்கம் (accord) என்ற விதிகள் மாறுவதில்லை: இயக்க வினைகளும் தற்சுட்டு வினைகளும் être எடுக்கின்றன. எனவே புதிதாக மனப்பாடம் செய்ய எதுவும் இல்லை. இது கடந்த காலத்தைப் பற்றிய கற்பனை: "நடந்திருக்கக்கூடும், ஆனால் நடக்கவில்லை".'
    },
    {
      title: 'வருத்தமும் கண்டனமும்',
      ta: 'அன்றாடப் பேச்சில் இந்த வடிவம் பெரும்பாலும் மூன்று வினைகளுடன் வருகிறது. தன்னைப் பற்றிய வருத்தம்: "J’aurais dû étudier" (நான் படித்திருக்க வேண்டும்). மற்றொருவர் மீதான மென்மையான கண்டனம்: "Tu aurais pu me prévenir !" (நீ என்னிடம் சொல்லியிருக்கலாமே!). நிறைவேறாத ஆசை: "J’aurais aimé te voir" (உன்னைப் பார்க்க விரும்பியிருப்பேன்). இவற்றுக்குப் பின் அடிப்படை வினை நேரடியாக வருகிறது. இவை உணர்வுகளைச் சொல்ல மிகவும் இயல்பான வழிகள்.'
    },
    {
      title: 'நடக்காத கடந்தகால நிபந்தனை',
      ta: 'கடந்த காலத்தில் நடக்காத ஒன்றைக் கற்பனை செய்து அதன் விளைவைச் சொல்ல: "si" + plus-que-parfait (பாடம் B1-7), பிறகு conditionnel passé: "Si j’avais su, je serais venu" (தெரிந்திருந்தால் வந்திருப்பேன்). உண்மை: எனக்குத் தெரியாது, நான் வரவில்லை. si-க்குப் பின் நிபந்தனை வடிவம் ஒருபோதும் வராது; இது மிகப் பொதுவான தவறு. இந்த அமைப்பு B1 தேர்வில் உயர்ந்த மதிப்பெண் பெற்றுத் தருகிறது; இதை இந்த நிலையின் இறுதிப் பாடங்களில் மேலும் பயிற்சி செய்வோம்.'
    }
  ],
  rules: [
    { fr: 'avoir au conditionnel + participe : j’aurais aimé, tu aurais pu, il aurait dû', ta: 'avoir உடன்' },
    { fr: 'être au conditionnel + participe accordé : je serais venu(e), elles seraient parties', ta: 'être உடன்' },
    { fr: 'J’aurais dû… · Tu aurais pu… · J’aurais aimé…', ta: 'வருத்தம், கண்டனம், ஆசை' },
    { fr: 'Si + plus-que-parfait, conditionnel passé', ta: 'நடக்காத நிபந்தனை' }
  ],
  formation: [
    { pattern: 'sujet + aurais / aurait + dû / pu + infinitif', ta: 'Il aurait pu demander.' },
    { pattern: 'Si + sujet + avais / étais + participe, sujet + aurais / serais + participe', ta: 'Si tu étais venu, tu l’aurais rencontrée.' }
  ],
  examples: [
    { fr: 'J’aurais dû partir plus tôt.', ta: 'நான் சீக்கிரம் கிளம்பியிருக்க வேண்டும்.' },
    { fr: 'Tu aurais pu m’appeler !', ta: 'நீ என்னை அழைத்திருக்கலாமே!' },
    { fr: 'J’aurais aimé te voir avant ton départ.', ta: 'நீ கிளம்புவதற்கு முன் உன்னைப் பார்க்க விரும்பியிருப்பேன்.' },
    { fr: 'Si j’avais su, je ne serais pas venu.', ta: 'தெரிந்திருந்தால் வந்திருக்க மாட்டேன்.' },
    { fr: 'Si nous étions partis à l’heure, nous n’aurions pas raté le train.', ta: 'நேரத்துக்குக் கிளம்பியிருந்தால் ரயிலைத் தவறவிட்டிருக்க மாட்டோம்.' },
    { fr: 'Elle serait venue, mais elle était malade.', ta: 'அவள் வந்திருப்பாள், ஆனால் உடம்பு சரியில்லை.' },
    { fr: 'Vous auriez dû me prévenir.', ta: 'நீங்கள் எனக்கு முன்கூட்டியே சொல்லியிருக்க வேண்டும்.' },
    { fr: 'À ta place, j’aurais accepté.', ta: 'உன் இடத்தில் இருந்திருந்தால் நான் ஒப்புக்கொண்டிருப்பேன்.' }
  ],
  comparison: {
    ta: 'நிகழ்கால நிபந்தனை ↔ கடந்தகால நிபந்தனை.',
    items: [
      { fr: 'Si j’avais le temps, je viendrais.', ta: 'நேரம் இருந்தால் வருவேன் (இப்போது)' },
      { fr: 'Si j’avais eu le temps, je serais venu.', ta: 'நேரம் இருந்திருந்தால் வந்திருப்பேன் (நடக்கவில்லை)' },
      { fr: 'Je devrais partir. / J’aurais dû partir.', ta: 'கிளம்ப வேண்டும் / கிளம்பியிருக்க வேண்டும்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'J’ ___ dû étudier plus.', options: ['aurais', 'serais', 'avais'], answer: 0, explanation: 'சரியான வடிவம்: devoir → avoir → aurais dû.' },
      { type: 'choice', prompt: 'Elle ___ venue, mais elle était malade.', options: ['serait', 'aurait', 'sera'], answer: 0, explanation: 'சரியான வடிவம்: venir → être → serait venue.' },
      { type: 'choice', prompt: 'Si j’ ___ su, je serais venu.', options: ['avais', 'aurais', 'ai'], answer: 0, explanation: 'சரியான வடிவம்: si + plus-que-parfait.' },
      { type: 'choice', prompt: 'Tu aurais ___ m’appeler !', options: ['pu', 'pouvoir', 'peux'], answer: 0, explanation: 'சரியான வடிவம்: pouvoir → pu.' }
    ],
    medium: [
      { type: 'fill', prompt: 'J’aurais ___ te voir. (aimer)', answer: 'aimé', explanation: 'சரியான வடிவம்: aimer → aimé.' },
      { type: 'fill', prompt: 'Si nous étions partis à l’heure, nous ___ pas raté le train.', answer: 'n’aurions', accept: ["n'aurions"], explanation: 'nous → aurions, எதிர்மறை (négation).' },
      { type: 'fill', prompt: 'Vous ___ dû me prévenir.', answer: 'auriez', explanation: 'சரியான வடிவம்: vous → auriez.' },
      { type: 'fill', prompt: 'Ils ___ partis plus tôt s’ils avaient su. (être)', answer: 'seraient', explanation: 'சரியான வடிவம்: partir → être → seraient.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Si j’aurais su, je serais venu.', answer: 'Si j’avais su, je serais venu.', accept: ["Si j'avais su, je serais venu."], explanation: 'சரியான வடிவம்: si + plus-que-parfait.' },
      { type: 'fix', prompt: 'J’aurais venu avec plaisir.', answer: 'Je serais venu avec plaisir.', accept: ['Je serais venue avec plaisir.'], explanation: 'சரியான வடிவம்: venir → être.' },
      { type: 'translate', prompt: 'நான் சீக்கிரம் கிளம்பியிருக்க வேண்டும்.', answer: 'J’aurais dû partir plus tôt.', accept: ["J'aurais dû partir plus tôt."], explanation: 'J’aurais dû + அடிப்படை வினை.' },
      { type: 'translate', prompt: 'தெரிந்திருந்தால் வந்திருக்க மாட்டேன்.', answer: 'Si j’avais su, je ne serais pas venu.', accept: ["Si j'avais su, je ne serais pas venu.", 'Si j’avais su, je ne serais pas venue.', "Si j'avais su, je ne serais pas venue."], explanation: 'சரியான வடிவம்: si + plus-que-parfait + conditionnel passé.' }
    ]
  },
  summary: [
    'conditionnel passé = avoir / être (நிபந்தனை) + participe passé.',
    'J’aurais dû… (வருத்தம்), Tu aurais pu… (கண்டனம்), J’aurais aimé… (ஆசை).',
    'Si + plus-que-parfait, conditionnel passé — நடக்காத கடந்த காலம்.'
  ],
  conversationTips: [
    { fr: 'J’aurais dû t’écouter.', ta: 'நான் உன் பேச்சைக் கேட்டிருக்க வேண்டும்.' },
    { fr: 'Tu aurais pu me le dire !', ta: 'நீ அதை என்னிடம் சொல்லியிருக்கலாமே!' },
    { fr: 'Ça aurait pu être pire.', ta: 'இன்னும் மோசமாக இருந்திருக்கலாம்.' }
  ]
};

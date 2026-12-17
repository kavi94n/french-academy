// Leçon B2-14 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "வருவேன்", "வந்திருப்பேன்", "வந்திருக்கலாம்" என்று வினை விகுதிகள் கற்பனை, வருத்தம், ஊகம் ஆகியவற்றைக் காட்டுகின்றன. பிரெஞ்சில் இரண்டு நிபந்தனை வடிவங்கள்: conditionnel présent (je ferais) மற்றும் conditionnel passé (j’aurais fait). செய்திகளில் இவை உறுதிப்படுத்தப்படாத தகவலையும் குறிக்கின்றன: "Le suspect aurait quitté le pays" — தமிழின் "… என்று கூறப்படுகிறது".',
    mistakes: [
      { wrong: 'Si j’avais étudié la médecine, je serai médecin.', right: 'Si j’avais étudié la médecine, je serais médecin aujourd’hui.', why: 'கலப்பு நிபந்தனை → conditionnel présent (s உடன்).' },
      { wrong: 'Le ministre a démissionné, selon des rumeurs.', right: 'Selon des rumeurs, le ministre aurait démissionné.', why: 'உறுதியில்லாத செய்தி → conditionnel passé.' },
      { wrong: 'J’aurais dû de partir.', right: 'J’aurais dû partir.', why: 'devoir + நேரடியாக அடிப்படை வினை.' }
    ],
    tip: 'செய்திகளில் "aurait / auraient" கண்டால்: "இது இன்னும் உறுதிப்படுத்தப்படவில்லை" என்று புரிந்துகொள்ளுங்கள்.'
  },
  objectives: [
    'conditionnel présent (கற்பனை, மரியாதை, அறிவுரை) மற்றும் conditionnel passé (நடக்காத கடந்த காலம், வருத்தம், கண்டனம்) ஆகியவற்றை வேறுபடுத்துதல்.',
    'செய்தி நிபந்தனை வடிவத்தை (il aurait…, ils seraient…) உறுதிப்படுத்தப்படாத தகவலுக்குப் பயன்படுத்துதல்.',
    'கலப்பு நிபந்தனையைப் பயன்படுத்துதல்: si + plus-que-parfait → conditionnel présent.'
  ],
  details: [
    {
      title: 'இரண்டு நிபந்தனை வடிவங்கள்',
      ta: 'நிகழ்கால நிபந்தனை வடிவம் (பாடம் B1-6) இப்போதைய அல்லது எதிர்காலக் கற்பனைக்கும், மரியாதைக்கும், அறிவுரைக்கும்: "Je ferais", "Pourriez-vous… ?", "Tu devrais…". கடந்தகால நிபந்தனை வடிவம் (பாடம் B1-35) நடக்காத கடந்த காலத்துக்கும், வருத்தத்துக்கும், கண்டனத்துக்கும்: "J’aurais fait", "J’aurais dû…", "Tu aurais pu…". B2 நிலையில் இரண்டையும் ஒரே உரையில் இயல்பாகக் கலந்து பயன்படுத்த வேண்டும்; காலக்கோடு தேர்வுக்கு உதவுகிறது.'
    },
    {
      title: 'செய்தி நிபந்தனை வடிவம்',
      ta: 'பத்திரிகையாளர்கள் உறுதிப்படுத்தப்படாத தகவலைச் சொல்ல நிபந்தனை வடிவத்தைப் பயன்படுத்துகிறார்கள்; அது "… என்று கூறப்படுகிறது", "… ஆக இருக்கலாம்" என்ற பொருள் தருகிறது. நிகழ்காலத் தகவலுக்கு conditionnel présent: "Le président serait malade". கடந்த நிகழ்வுக்கு conditionnel passé: "Le suspect aurait quitté le pays" (சந்தேக நபர் நாட்டை விட்டு வெளியேறியதாகக் கூறப்படுகிறது). இதைப் புரிந்துகொள்வது B2 வாசிப்புத் தேர்வில் மிகவும் முக்கியம்: உண்மையையும் ஊகத்தையும் வேறுபடுத்த வேண்டும்.'
    },
    {
      title: 'கலப்பு நிபந்தனை',
      ta: 'கடந்த காலத்தில் நடக்காத ஒன்று இப்போதைய நிலையை மாற்றியிருக்கும் என்று சொல்ல, இரண்டு காலங்களைக் கலக்கிறோம்: si + plus-que-parfait (கடந்த நிபந்தனை), பிறகு conditionnel présent (இப்போதைய விளைவு): "Si j’avais étudié la médecine, je serais médecin aujourd’hui" (மருத்துவம் படித்திருந்தால், இன்று மருத்துவனாக இருப்பேன்). எதிர்த் திசையும் சாத்தியம்: si + imparfait (நிரந்தர நிலை), conditionnel passé: "Si j’étais plus courageux, j’aurais accepté". இந்த நுணுக்கம் B2 நிலையின் அடையாளம்.'
    }
  ],
  rules: [
    { fr: 'conditionnel présent : je ferais · imaginaire, politesse, conseil', ta: 'நிகழ்கால வடிவம்' },
    { fr: 'conditionnel passé : j’aurais fait · je serais allé · regret, reproche, irréel du passé', ta: 'கடந்தகால வடிவம்' },
    { fr: 'conditionnel journalistique : il serait… (présent) · il aurait… (passé) = information non confirmée', ta: 'செய்தி நடை' },
    { fr: 'Si + plus-que-parfait, conditionnel présent · Si + imparfait, conditionnel passé', ta: 'கலப்பு நிபந்தனை' }
  ],
  formation: [
    { pattern: 'Selon + source, sujet + aurait / serait + participe', ta: 'Selon la police, le voleur aurait fui par la fenêtre.' },
    { pattern: 'Si + plus-que-parfait, sujet + conditionnel présent + aujourd’hui', ta: 'Si j’avais pris le train, je serais déjà arrivé.' }
  ],
  examples: [
    { fr: 'À ta place, je prendrais le train.', ta: 'உன் இடத்தில் இருந்தால் நான் ரயிலில் போவேன்.' },
    { fr: 'J’aurais dû t’écouter.', ta: 'நான் உன் பேச்சைக் கேட்டிருக்க வேண்டும்.' },
    { fr: 'Tu aurais pu me prévenir !', ta: 'நீ முன்கூட்டியே சொல்லியிருக்கலாமே!' },
    { fr: 'Selon la presse, le ministre aurait démissionné.', ta: 'பத்திரிகைகளின்படி, அமைச்சர் ராஜினாமா செய்ததாகக் கூறப்படுகிறது.' },
    { fr: 'L’incendie serait d’origine accidentelle.', ta: 'தீ விபத்து தற்செயலானதாக இருக்கலாம் எனக் கூறப்படுகிறது.' },
    { fr: 'Si j’avais étudié la médecine, je serais médecin aujourd’hui.', ta: 'மருத்துவம் படித்திருந்தால், இன்று மருத்துவனாக இருப்பேன்.' },
    { fr: 'Si j’avais pris le train, je serais déjà arrivé.', ta: 'ரயிலில் போயிருந்தால் இப்போது சேர்ந்திருப்பேன்.' },
    { fr: 'Si j’étais plus patient, j’aurais attendu.', ta: 'நான் இன்னும் பொறுமையானவனாக இருந்தால் காத்திருந்திருப்பேன்.' }
  ],
  comparison: {
    ta: 'மூன்று நிபந்தனை அமைப்புகள்.',
    items: [
      { fr: 'Si j’avais le temps, je viendrais.', ta: 'நிகழ்காலக் கற்பனை' },
      { fr: 'Si j’avais eu le temps, je serais venu.', ta: 'கடந்தகாலக் கற்பனை' },
      { fr: 'Si j’avais eu le temps hier, je serais moins stressé aujourd’hui.', ta: 'கலப்பு: கடந்த நிபந்தனை, இப்போதைய விளைவு' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'J’ ___ dû partir plus tôt.', options: ['aurais', 'aurai', 'avais'], answer: 0, explanation: 'வருத்தம் → conditionnel passé.' },
      { type: 'choice', prompt: 'Selon la presse, le suspect ___ fui.', options: ['aurait', 'a', 'aura'], answer: 0, explanation: 'உறுதியில்லாத செய்தி → aurait.' },
      { type: 'choice', prompt: 'Si j’avais étudié, je ___ médecin aujourd’hui.', options: ['serais', 'serai', 'aurais été'], answer: 0, explanation: 'கலப்பு → conditionnel présent.' },
      { type: 'choice', prompt: 'À ta place, je ___ .', options: ['refuserais', 'refuserai', 'refusais'], answer: 0, explanation: 'அறிவுரை → conditionnel présent.' }
    ],
    medium: [
      { type: 'fill', prompt: 'L’incendie ___ d’origine accidentelle. (être, உறுதியில்லை)', answer: 'serait', explanation: 'செய்தி நிபந்தனை → serait.' },
      { type: 'fill', prompt: 'Tu ___ pu me prévenir ! (avoir)', answer: 'aurais', explanation: 'கண்டனம் → aurais pu.' },
      { type: 'fill', prompt: 'Si j’avais pris le train, je ___ déjà arrivé. (être)', answer: 'serais', explanation: 'கலப்பு → serais + participe.' },
      { type: 'fill', prompt: 'Selon les témoins, deux personnes ___ été blessées. (avoir)', answer: 'auraient', explanation: 'பன்மை → auraient.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Si j’avais étudié la médecine, je serai médecin.', answer: 'Si j’avais étudié la médecine, je serais médecin.', accept: ["Si j'avais étudié la médecine, je serais médecin."], explanation: 'conditionnel présent (s உடன்).' },
      { type: 'fix', prompt: 'J’aurais dû de t’appeler.', answer: 'J’aurais dû t’appeler.', accept: ["J'aurais dû t'appeler."], explanation: 'devoir + நேரடியாக அடிப்படை வினை.' },
      { type: 'translate', prompt: 'பத்திரிகைகளின்படி, அமைச்சர் ராஜினாமா செய்ததாகக் கூறப்படுகிறது.', answer: 'Selon la presse, le ministre aurait démissionné.', explanation: 'செய்தி நிபந்தனை, கடந்த காலம்.' },
      { type: 'translate', prompt: 'நான் உன் பேச்சைக் கேட்டிருக்க வேண்டும்.', answer: 'J’aurais dû t’écouter.', accept: ["J'aurais dû t'écouter."], explanation: 'வருத்தம் → aurais dû.' }
    ]
  },
  summary: [
    'conditionnel présent (கற்பனை, மரியாதை, அறிவுரை) ↔ passé (வருத்தம், கண்டனம், நடக்காத கடந்த காலம்).',
    'செய்தி நடை: il serait… / il aurait… = உறுதிப்படுத்தப்படாதது.',
    'கலப்பு: si + plus-que-parfait → conditionnel présent.'
  ],
  conversationTips: [
    { fr: 'Ça aurait pu être pire.', ta: 'இன்னும் மோசமாக இருந்திருக்கலாம்.' },
    { fr: 'J’aurais bien aimé venir.', ta: 'நான் வர மிகவும் விரும்பியிருப்பேன்.' },
    { fr: 'D’après ce qu’on dit, il serait parti.', ta: 'சொல்லப்படுவதன்படி, அவன் கிளம்பியிருக்கலாம்.' }
  ]
};

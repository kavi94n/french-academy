// Leçon A2-36 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் எதிர்காலம் வினையின் விகுதியால் காட்டப்படுகிறது (வருவேன், வருவாய்). பிரெஞ்சின் futur simple-உம் இதே போல ஒரே சொல்: அடிப்படை வினை + முடிவுகள் (je parlerai). இது futur proche (je vais parler) ஐ விட முறைசார்ந்தது; வாக்குறுதிகள், கணிப்புகள், தொலைவான திட்டங்களுக்குப் பயன்படுகிறது.',
    mistakes: [
      { wrong: 'Je prenderai le train.', right: 'Je prendrai le train.', why: '-re வினைகள் இறுதி e-ஐ இழக்கின்றன.' },
      { wrong: 'J’allerai en Inde.', right: 'J’irai en Inde.', why: 'aller → j’irai (ஒழுங்கற்றது).' },
      { wrong: 'Je serais médecin. (எதிர்காலம் என்ற பொருளில்)', right: 'Je serai médecin.', why: 'futur = -ai ; -ais என்பது conditionnel.' }
    ],
    tip: 'ஒழுங்கற்ற வேர்களை இணைகளாக நினைவில் வையுங்கள்: être / ser-, avoir / aur-, aller / ir-, faire / fer-, venir / viendr-, voir / verr-, pouvoir / pourr-.'
  },
  objectives: [
    'futur simple-ஐ அடிப்படை வினை + முடிவுகள் கொண்டு அமைத்தல்.',
    'அன்றாட ஒழுங்கற்ற வேர்களைப் பயன்படுத்துதல் (serai, aurai, irai, ferai, viendrai).',
    'futur simple, futur proche வேறுபாட்டைப் புரிந்துகொள்ளுதல்.'
  ],
  details: [
    {
      title: 'அமைப்பு',
      ta: 'futur simple அமைப்பது எளிது: வினையின் அடிப்படை வடிவத்தை (infinitif) அப்படியே எடுத்து, ஆறு முடிவுகளில் ஒன்றைச் சேர்க்கிறோம் (விதிகள் பகுதியில்). இந்த முடிவுகள் avoir வினையின் நிகழ்கால வடிவங்களைப் போலவே இருக்கின்றன, இது நினைவில் வைக்க உதவும். -re-இல் முடியும் வினைகள் இறுதி e-ஐ இழக்கின்றன: prendre → je prendrai. எல்லா வடிவங்களிலும் r ஒலி கேட்கிறது; இதுவே எதிர்காலத்தின் அடையாளம்.'
    },
    {
      title: 'ஒழுங்கற்ற வேர்கள்',
      ta: 'அதிகம் பயன்படும் சில வினைகளுக்குத் தனி வேர் உண்டு, ஆனால் முடிவுகள் அதே: இருத்தல், உடைமை (possession), போதல், செய்தல், வருதல், பார்த்தல், முடிதல், வேண்டுதல், கடமை (வேர்கள் விதிகள் பகுதியில்). உதாரணம்: "Je serai médecin" (நான் மருத்துவர் ஆவேன்), "Nous irons en Inde" (நாங்கள் இந்தியா போவோம்). இந்த வேர்கள் அடுத்த நிலையில் (B1) conditionnel-க்கும் பயன்படும்; இப்போதே கற்றுக்கொள்வது நல்லது.'
    },
    {
      title: 'futur simple அல்லது futur proche?',
      ta: 'இரண்டும் எதிர்காலத்தைக் குறிக்கின்றன, ஆனால் நுணுக்கம் வேறு. futur proche (aller + அடிப்படை வினை, பாடம் A1-41) அண்மையான, உறுதியான, ஏற்கெனவே முடிவு செய்த திட்டங்களுக்கு, பேச்சில் அதிகம்: "Je vais manger". futur simple தொலைவான எதிர்காலம், வாக்குறுதி, கணிப்பு, வானிலை முன்னறிவிப்பு, எழுத்து நடைக்கு: "Demain, il fera beau", "Je t’appellerai". நிபந்தனையுடன்: "Si j’ai le temps, je viendrai".'
    }
  ],
  rules: [
    { fr: 'infinitif + -ai, -as, -a, -ons, -ez, -ont : je parlerai, nous finirons', ta: 'அமைப்பு' },
    { fr: 'verbes en -re : perdent le e : prendre → je prendrai', ta: '-re வினைகள்' },
    { fr: 'être → ser- · avoir → aur- · aller → ir- · faire → fer- · venir → viendr- · voir → verr- · pouvoir → pourr- · vouloir → voudr- · devoir → devr-', ta: 'ஒழுங்கற்ற வேர்கள்' },
    { fr: 'Si + présent, + futur simple : Si tu viens, je serai content.', ta: 'நிபந்தனை' }
  ],
  formation: [
    { pattern: 'Temps futur (demain, l’année prochaine) + sujet + futur simple', ta: 'L’année prochaine, je passerai le DELF.' },
    { pattern: 'Si + présent, sujet + futur simple', ta: 'S’il pleut, nous resterons à la maison.' }
  ],
  examples: [
    { fr: 'Demain, il fera beau sur toute la France.', ta: 'நாளை பிரான்ஸ் முழுவதும் வானிலை நன்றாக இருக்கும்.' },
    { fr: 'Plus tard, je serai infirmière.', ta: 'பிற்காலத்தில் நான் செவிலியர் ஆவேன்.' },
    { fr: 'Nous irons au Sri Lanka l’année prochaine.', ta: 'அடுத்த ஆண்டு நாங்கள் இலங்கைக்குப் போவோம்.' },
    { fr: 'Je t’appellerai ce soir, promis.', ta: 'இன்று மாலை உன்னை அழைப்பேன், வாக்குறுதி.' },
    { fr: 'Tu auras ta réponse dans une semaine.', ta: 'ஒரு வாரத்தில் உனக்குப் பதில் கிடைக்கும்.' },
    { fr: 'Ils viendront dimanche avec les enfants.', ta: 'அவர்கள் ஞாயிறன்று குழந்தைகளுடன் வருவார்கள்.' },
    { fr: 'Si j’ai le temps, je ferai les courses.', ta: 'நேரம் இருந்தால் பொருட்கள் வாங்குவேன்.' },
    { fr: 'On verra bien !', ta: 'பார்க்கலாம்!' }
  ],
  comparison: {
    ta: 'இரண்டு எதிர்கால வடிவங்கள்.',
    items: [
      { fr: 'Je vais partir.', ta: 'நான் புறப்படப் போகிறேன் (அண்மை, உறுதி)' },
      { fr: 'Je partirai.', ta: 'நான் புறப்படுவேன் (தொலைவு, வாக்குறுதி)' },
      { fr: 'Il fera beau demain.', ta: 'நாளை வானிலை நன்றாக இருக்கும் (கணிப்பு)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'parler → je ___', options: ['parlerai', 'parlerais', 'parlai'], answer: 0, explanation: 'அடிப்படை வினை + ai.' },
      { type: 'choice', prompt: 'être → nous ___', options: ['serons', 'serions', 'étons'], answer: 0, explanation: 'சரியான வடிவம்: être → ser- + ons.' },
      { type: 'choice', prompt: 'aller → tu ___', options: ['alleras', 'iras', 'vas'], answer: 1, explanation: 'சரியான வடிவம்: aller → ir- + as.' },
      { type: 'choice', prompt: 'prendre → il ___', options: ['prendera', 'prendra', 'prenda'], answer: 1, explanation: '-re வினை e இழக்கிறது: prendra.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Demain, il ___ beau. (faire)', answer: 'fera', explanation: 'சரியான வடிவம்: faire → fer- + a.' },
      { type: 'fill', prompt: 'Nous ___ dimanche. (venir)', answer: 'viendrons', explanation: 'சரியான வடிவம்: venir → viendr- + ons.' },
      { type: 'fill', prompt: 'Vous ___ une réponse par courrier. (avoir)', answer: 'aurez', explanation: 'சரியான வடிவம்: avoir → aur- + ez.' },
      { type: 'fill', prompt: 'S’il pleut, je ___ à la maison. (rester)', answer: 'resterai', explanation: 'si + நிகழ்காலம், futur simple.' }
    ],
    hard: [
      { type: 'fix', prompt: 'J’allerai à Lyon demain.', answer: 'J’irai à Lyon demain.', explanation: 'சரியான வடிவம்: aller → irai.' },
      { type: 'fix', prompt: 'Nous prenderons le train.', answer: 'Nous prendrons le train.', explanation: '-re வினை e இழக்கிறது.' },
      { type: 'translate', prompt: 'அடுத்த ஆண்டு நான் இந்தியாவுக்குப் போவேன்.', answer: 'L’année prochaine, j’irai en Inde.', accept: ["L'année prochaine, j'irai en Inde.", 'J’irai en Inde l’année prochaine.'], explanation: 'சரியான வடிவம்: aller → irai.' },
      { type: 'translate', prompt: 'இன்று மாலை உன்னை அழைப்பேன்.', answer: 'Je t’appellerai ce soir.', accept: ["Je t'appellerai ce soir.", 'Ce soir, je t’appellerai.'], explanation: 'appeler → appellerai (இரட்டை l).' }
    ]
  },
  summary: [
    'futur simple = அடிப்படை வினை + -ai, -as, -a, -ons, -ez, -ont.',
    'serai, aurai, irai, ferai, viendrai, verrai, pourrai.',
    'futur proche = அண்மை, உறுதி ; futur simple = தொலைவு, வாக்குறுதி, கணிப்பு.'
  ],
  conversationTips: [
    { fr: 'On verra.', ta: 'பார்க்கலாம் (முடிவு பிறகு).' },
    { fr: 'Je vous tiendrai au courant.', ta: 'உங்களுக்குத் தகவல் தெரிவிப்பேன்.' },
    { fr: 'Ça ira mieux demain.', ta: 'நாளை எல்லாம் சரியாகிவிடும்.' }
  ]
};

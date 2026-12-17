// Leçon B1-29 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "பிரெஞ்சு பேசும் மாணவர்கள்", "டிக்கெட் உள்ள பயணிகள்" என்று பெயரெச்சம் பெயர்ச்சொல்லுக்கு முன் வருகிறது. பிரெஞ்சு எழுத்து நடையில் participe présent (-ant, en இல்லாமல்) பெயர்ச்சொல்லுக்குப் பின் வந்து "qui + வினை"க்குப் பதிலாகச் செயல்படுகிறது. அது ஒருபோதும் பால், எண்ணுக்கு ஏற்ப மாறுவதில்லை.',
    mistakes: [
      { wrong: 'une femme parlante trois langues', right: 'une femme parlant trois langues', why: 'participe présent மாறாது.' },
      { wrong: 'En étant malade, il n’est pas venu. (காரணம், எழுத்து)', right: 'Étant malade, il n’est pas venu.', why: 'காரணம் → en இல்லாமல் participe présent.' },
      { wrong: 'Ayant faim, le repas était prêt.', right: 'Ayant faim, j’ai mangé.', why: 'participe-இன் எழுவாய் (sujet) முதன்மை வாக்கியத்தின் எழுவாயே.' }
    ],
    tip: 'அறிவிப்புகளில் அடிக்கடி: "Les personnes ayant un billet…", "Les clients souhaitant…" — எழுத்தில் புரிந்துகொண்டால் போதும்; பேச்சில் "qui" பயன்படுத்துங்கள்.'
  },
  objectives: [
    'participe présent-ஐ (en இல்லாமல்) "qui + வினை"க்குப் பதிலாக எழுத்தில் புரிந்துகொள்ளுதலும் பயன்படுத்துதலும்.',
    'Étant…, Ayant… கொண்டு காரணத்தைச் சொல்லுதல்.',
    'participe présent (பெயர்ச்சொல்லுடன்) மற்றும் gérondif (வினையுடன்) ஆகியவற்றை வேறுபடுத்துதல்.'
  ],
  details: [
    {
      title: 'qui + வினைக்குப் பதில்',
      ta: 'participe présent-இன் வடிவம் gérondif-இல் கற்றதே (பாடம் B1-28): "நாங்கள்" வடிவத்திலிருந்து -ant. ஆனால் இங்கே "en" இல்லை. அது ஒரு பெயர்ச்சொல்லுக்குப் பின் வந்து, தொடர்புப் பிரதிப்பெயர் (pronom) கொண்ட உட்பிரிவுக்குப் பதிலாகச் செயல்படுகிறது: "les étudiants parlant français" = "les étudiants qui parlent français". இது எழுத்து நடை: அறிவிப்புகள், வேலை விளம்பரங்கள், செய்திகள், நிர்வாகக் கடிதங்கள். பேச்சில் "qui" கொண்ட முழு உட்பிரிவு இயல்பானது.'
    },
    {
      title: 'காரணத்தைக் காட்டுதல்',
      ta: 'வாக்கியத்தின் தொடக்கத்தில் வரும் participe présent பெரும்பாலும் காரணத்தைக் குறிக்கிறது: "Étant malade, il n’est pas venu" (உடம்பு சரியில்லாததால் வரவில்லை). "Ayant faim, j’ai mangé" (பசியாக இருந்ததால் சாப்பிட்டேன்). இது "comme" அல்லது "parce que" கொண்ட வாக்கியத்தின் சுருக்கமான, முறைசார் வடிவம் (பாடம் B1-19). gérondif போலவே, அதன் எழுவாய் (sujet) முதன்மை வாக்கியத்தின் எழுவாயாக இருக்க வேண்டும்; இல்லையென்றால் பொருள் தவறாகிவிடும்.'
    },
    {
      title: 'participe présent அல்லது gérondif?',
      ta: 'இரண்டும் -ant இல் முடிகின்றன, ஆனால் வேலை வேறு. gérondif ("en" உடன்) வினையைச் சார்ந்து, அந்தச் செயல் எப்படி, எப்போது நடந்தது என்று சொல்கிறது: "Il lit en mangeant". participe présent ("en" இல்லாமல்) பெரும்பாலும் ஒரு பெயர்ச்சொல்லை விவரிக்கிறது: "Je cherche un vendeur parlant tamoul" (தமிழ் பேசும் ஒரு விற்பனையாளரைத் தேடுகிறேன்). இரண்டும் ஒருபோதும் மாறுவதில்லை. சில -ant சொற்கள் பெயரடைகளாக (adjectif) மாறி இணக்கம் (accord) பெறுகின்றன: "une histoire intéressante"; இது வேறு விஷயம்.'
    }
  ],
  rules: [
    { fr: 'participe présent : radical de « nous » − ons + ant (sans en) · invariable', ta: 'அமைப்பு' },
    { fr: 'nom + participe présent = nom + qui + verbe (écrit)', ta: 'qui-க்குப் பதில்' },
    { fr: 'Étant… / Ayant… + phrase principale (cause)', ta: 'காரணம்' },
    { fr: 'en + -ant = gérondif (lié au verbe) ↔ -ant seul = participe (lié au nom)', ta: 'வேறுபாடு' }
  ],
  formation: [
    { pattern: 'nom + participe présent + complément', ta: 'Les clients souhaitant un remboursement doivent remplir ce formulaire.' },
    { pattern: 'Étant / Ayant + complément, sujet + verbe', ta: 'Ayant perdu mes clés, j’ai appelé un serrurier.' }
  ],
  examples: [
    { fr: 'Les personnes ayant un billet peuvent entrer.', ta: 'டிக்கெட் உள்ளவர்கள் உள்ளே வரலாம்.' },
    { fr: 'Étant fatigué, je me suis couché tôt.', ta: 'களைப்பாக இருந்ததால் சீக்கிரம் படுத்தேன்.' },
    { fr: 'Nous cherchons un vendeur parlant tamoul et français.', ta: 'தமிழும் பிரெஞ்சும் பேசும் ஒரு விற்பனையாளரைத் தேடுகிறோம்.' },
    { fr: 'Une femme parlant trois langues a été recrutée.', ta: 'மூன்று மொழிகள் பேசும் ஒரு பெண் பணியமர்த்தப்பட்டார்.' },
    { fr: 'Ayant perdu mes clés, j’ai appelé un serrurier.', ta: 'சாவிகளைத் தொலைத்ததால் பூட்டு தொழிலாளியை அழைத்தேன்.' },
    { fr: 'Les clients souhaitant un remboursement doivent garder le ticket.', ta: 'பணத்தைத் திரும்பப் பெற விரும்பும் வாடிக்கையாளர்கள் ரசீதை வைத்திருக்க வேண்டும்.' },
    { fr: 'Ne sachant pas quoi dire, il est resté silencieux.', ta: 'என்ன சொல்வதென்று தெரியாததால் அவன் அமைதியாக இருந்தான்.' },
    { fr: 'C’est une histoire intéressante.', ta: 'இது ஒரு சுவாரஸ்யமான கதை (இங்கே -ante பெயரடை (adjectif)).' }
  ],
  comparison: {
    ta: 'மூன்று -ant வடிவங்கள்.',
    items: [
      { fr: 'Il lit en mangeant.', ta: 'gérondif — வினையுடன், மாறாது' },
      { fr: 'un étudiant parlant anglais', ta: 'participe présent — பெயர்ச்சொல்லுடன், மாறாது' },
      { fr: 'une soirée intéressante', ta: 'பெயரடை (adjectif) — இணக்கம் (accord) பெறுகிறது' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Les personnes ___ un billet peuvent entrer. (avoir)', options: ['ayant', 'ayants', 'en ayant'], answer: 0, explanation: 'பெயர்ச்சொல்லுடன் → ayant, மாறாது.' },
      { type: 'choice', prompt: '___ malade, il n’est pas venu.', options: ['Étant', 'En étant', 'Était'], answer: 0, explanation: 'காரணம் → Étant.' },
      { type: 'choice', prompt: 'une femme ___ trois langues', options: ['parlant', 'parlante', 'parlants'], answer: 0, explanation: 'participe présent மாறாது.' },
      { type: 'choice', prompt: 'Il lit ___ mangeant.', options: ['en', '—', 'à'], answer: 0, explanation: 'ஒரே நேரம், வினையுடன் → gérondif.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Ne ___ pas quoi dire, il s’est tu. (savoir)', answer: 'sachant', explanation: 'சரியான வடிவம்: savoir → sachant.' },
      { type: 'fill', prompt: '___ perdu mes clés, j’ai appelé un serrurier. (avoir)', answer: 'Ayant', explanation: 'காரணம் → Ayant + participe passé.' },
      { type: 'fill', prompt: 'Les clients ___ un remboursement doivent garder le ticket. (souhaiter)', answer: 'souhaitant', explanation: 'சரியான வடிவம்: qui souhaitent → souhaitant.' },
      { type: 'fill', prompt: 'C’est une soirée ___ . (intéresser, பெயரடை (adjectif))', answer: 'intéressante', explanation: 'பெயரடை (adjectif) → இணக்கம் (accord).' }
    ],
    hard: [
      { type: 'fix', prompt: 'une vendeuse parlante tamoul', answer: 'une vendeuse parlant tamoul', explanation: 'participe présent மாறாது.' },
      { type: 'fix', prompt: 'Étant en retard, le train était déjà parti.', answer: 'Étant en retard, j’ai raté le train.', accept: ["Étant en retard, j'ai raté le train.", 'Comme j’étais en retard, le train était déjà parti.', "Comme j'étais en retard, le train était déjà parti."], explanation: 'participe-இன் எழுவாய் (sujet) முதன்மை வாக்கியத்தின் எழுவாயே.' },
      { type: 'translate', prompt: 'டிக்கெட் உள்ளவர்கள் உள்ளே வரலாம்.', answer: 'Les personnes ayant un billet peuvent entrer.', accept: ['Les personnes qui ont un billet peuvent entrer.'], explanation: 'சரியான வடிவம்: ayant = qui ont.' },
      { type: 'translate', prompt: 'களைப்பாக இருந்ததால் சீக்கிரம் படுத்தேன்.', answer: 'Étant fatigué, je me suis couché tôt.', accept: ['Étant fatiguée, je me suis couchée tôt.', 'Comme j’étais fatigué, je me suis couché tôt.', "Comme j'étais fatigué, je me suis couché tôt."], explanation: 'Étant + காரணம்.' }
    ]
  },
  summary: [
    'participe présent = -ant, en இல்லாமல், மாறாது; எழுத்தில் qui + வினைக்குப் பதில்.',
    'Étant…, Ayant… = காரணம் (ஒரே எழுவாய் (sujet)).',
    'gérondif (en + -ant, வினையுடன்) ≠ participe présent (பெயர்ச்சொல்லுடன்) ≠ -ant பெயரடை (இணக்கம் — accord).'
  ],
  conversationTips: [
    { fr: 'Les personnes souhaitant intervenir peuvent lever la main.', ta: 'பேச விரும்புபவர்கள் கையை உயர்த்தலாம் (கூட்டத்தில்).' },
    { fr: 'Ne sachant pas, j’ai préféré demander.', ta: 'தெரியாததால் கேட்பதே நல்லது என்று நினைத்தேன்.' },
    { fr: 'Étant donné la situation, on reporte.', ta: 'சூழ்நிலையைக் கருதி, தள்ளிவைக்கிறோம்.' }
  ]
};

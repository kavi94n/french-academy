// Leçon B1-25 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  objectives: [
    'si + imparfait, conditionnel présent கொண்டு கற்பனையான அல்லது சாத்தியம் குறைந்த நிலையைச் சொல்லுதல்.',
    'Si j’étais toi / À ta place கொண்டு அறிவுரை கூறுதல்.',
    'நடக்கக்கூடிய நிபந்தனையையும் (si + présent) கற்பனை நிபந்தனையையும் வேறுபடுத்துதல்.'
  ],
  details: [
    {
      title: 'கற்பனை நிபந்தனையின் அமைப்பு',
      ta: 'இப்போது உண்மையில்லாத, அல்லது நடக்கும் வாய்ப்பு குறைவான ஒரு நிலையைக் கற்பனை செய்ய, si-க்குப் பின் கடந்தகாலத் தொடர் வடிவம் (imparfait), முதன்மை வாக்கியத்தில் நிபந்தனை வடிவம் (conditionnel): "Si j’avais une voiture, je viendrais te voir" (எனக்கு ஒரு கார் இருந்தால் உன்னைப் பார்க்க வருவேன்). உண்மை: எனக்குக் கார் இல்லை. இங்கே imparfait கடந்த காலத்தைக் குறிக்கவில்லை; அது கற்பனையைக் குறிக்கிறது. இது தமிழ் பேசுபவர்களுக்குப் புதிய கருத்து.'
    },
    {
      title: 'அறிவுரை கூறுதல்',
      ta: 'ஒருவருக்கு அறிவுரை சொல்ல மிகவும் இயல்பான வழி: "Si j’étais toi, je…" (நான் உன் இடத்தில் இருந்தால்…). இன்னும் சுருக்கமாக: "À ta place, je…" (பாடம் B1-6). இரண்டும் அறிவுரையை மென்மையாக்குகின்றன; கட்டளையைவிட மரியாதையானவை. "Si j’étais vous, j’accepterais cette offre" (நான் உங்கள் இடத்தில் இருந்தால் இந்த வாய்ப்பை ஏற்பேன்). வேலையிடத்திலும் குடும்பத்திலும் கருத்து சொல்லும்போது இது மிகவும் பயனுள்ளது.'
    },
    {
      title: 'நடக்கக்கூடியது அல்லது கற்பனையா?',
      ta: 'ஒரே நிபந்தனையை இரண்டு வழிகளில் சொல்லலாம்; பேசுபவர் அதன் வாய்ப்பை எப்படிப் பார்க்கிறார் என்பதைப் பொறுத்தது. "Si je gagne au loto, j’achèterai une maison" — வென்றுவிடுவேன் என்று நம்புகிறேன் (பாடம் B1-24). "Si je gagnais au loto, j’achèterais une maison" — இது ஒரு கனவு மட்டுமே. si-க்குப் பின் நிபந்தனை வடிவம் (-rais) ஒருபோதும் வராது; இதுவே இந்த அமைப்பின் மிக முக்கிய விதி. தேர்வில் இந்தத் தவறு மிக அதிகம் சோதிக்கப்படுகிறது.'
    }
  ],
  rules: [
    { fr: 'Si + imparfait, conditionnel présent', ta: 'கற்பனை நிபந்தனை' },
    { fr: 'Si j’étais toi / vous, je + conditionnel · À ta place, je + conditionnel', ta: 'அறிவுரை' },
    { fr: 'Si je gagne… j’achèterai (probable) ↔ Si je gagnais… j’achèterais (imaginaire)', ta: 'இரண்டு வகைகள்' },
    { fr: 'jamais de conditionnel après si', ta: 'விதி' }
  ],
  formation: [
    { pattern: 'Si + sujet + imparfait, sujet + conditionnel présent', ta: 'Si j’avais plus de temps, j’apprendrais l’espagnol.' },
    { pattern: 'Si j’étais + personne, je + conditionnel', ta: 'Si j’étais toi, je lui parlerais.' }
  ],
  examples: [
    { fr: 'Si j’étais riche, je voyagerais partout.', ta: 'நான் பணக்காரனாக இருந்தால் எங்கும் பயணம் செய்வேன்.' },
    { fr: 'Si j’étais toi, j’accepterais.', ta: 'நான் உன் இடத்தில் இருந்தால் ஏற்றுக்கொள்வேன்.' },
    { fr: 'Si je pouvais voler, j’irais en Inde.', ta: 'என்னால் பறக்க முடிந்தால் இந்தியாவுக்குப் போவேன்.' },
    { fr: 'Si j’avais une voiture, je viendrais te voir.', ta: 'எனக்கு ஒரு கார் இருந்தால் உன்னைப் பார்க்க வருவேன்.' },
    { fr: 'Si tu étais là, on irait au cinéma.', ta: 'நீ இங்கே இருந்தால் சினிமாவுக்குப் போவோம்.' },
    { fr: 'Si nous avions plus de place, nous inviterions toute la famille.', ta: 'இன்னும் இடம் இருந்தால் முழுக் குடும்பத்தையும் அழைப்போம்.' },
    { fr: 'À ta place, je prendrais le train.', ta: 'உன் இடத்தில் இருந்தால் நான் ரயிலில் போவேன்.' },
    { fr: 'Qu’est-ce que tu ferais si tu gagnais au loto ?', ta: 'லாட்டரியில் வென்றால் நீ என்ன செய்வாய்?' }
  ],
  comparison: {
    ta: 'மூன்று நிபந்தனை வகைகள்.',
    items: [
      { fr: 'Si j’ai le temps, je viendrai.', ta: 'நடக்கக்கூடியது (பாடம் B1-24)' },
      { fr: 'Si j’avais le temps, je viendrais.', ta: 'கற்பனை (இப்போது)' },
      { fr: 'Si j’avais eu le temps, je serais venu.', ta: 'நடக்காத கடந்த காலம் (பாடம் B1-35)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Si j’ ___ riche, je voyagerais.', options: ['étais', 'serais', 'suis'], answer: 0, explanation: 'சரியான வடிவம்: si + imparfait.' },
      { type: 'choice', prompt: 'Si tu venais, je ___ content.', options: ['serais', 'serai', 'étais'], answer: 0, explanation: 'முதன்மை வாக்கியம் → conditionnel.' },
      { type: 'choice', prompt: 'Si j’étais toi, j’ ___ .', options: ['accepterais', 'accepterai', 'acceptais'], answer: 0, explanation: 'அறிவுரை → conditionnel.' },
      { type: 'choice', prompt: '___ ta place, je partirais.', options: ['À', 'Si', 'Pour'], answer: 0, explanation: 'சரியான வடிவம்: À ta place.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Si je ___ voler, j’irais en Inde. (pouvoir)', answer: 'pouvais', explanation: 'சரியான வடிவம்: si + imparfait.' },
      { type: 'fill', prompt: 'Si nous avions de l’argent, nous ___ une maison. (acheter)', answer: 'achèterions', explanation: 'சரியான வடிவம்: conditionnel, nous → achèterions.' },
      { type: 'fill', prompt: 'Qu’est-ce que tu ___ si tu gagnais au loto ? (faire)', answer: 'ferais', explanation: 'சரியான வடிவம்: faire → ferais.' },
      { type: 'fill', prompt: 'S’il ___ beau, on irait à la plage. (faire, imparfait)', answer: 'faisait', explanation: 'சரியான வடிவம்: si + imparfait.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Si j’aurais le temps, je t’aiderais.', answer: 'Si j’avais le temps, je t’aiderais.', accept: ["Si j'avais le temps, je t'aiderais."], explanation: 'si-க்குப் பின் conditionnel இல்லை.' },
      { type: 'fix', prompt: 'Si j’étais riche, j’achèterai une maison.', answer: 'Si j’étais riche, j’achèterais une maison.', accept: ["Si j'étais riche, j'achèterais une maison."], explanation: 'கற்பனை → conditionnel (-rais).' },
      { type: 'translate', prompt: 'நான் உன் இடத்தில் இருந்தால் ஏற்றுக்கொள்வேன்.', answer: 'Si j’étais toi, j’accepterais.', accept: ["Si j'étais toi, j'accepterais.", 'À ta place, j’accepterais.', "À ta place, j'accepterais."], explanation: 'சரியான வடிவம்: Si j’étais toi + conditionnel.' },
      { type: 'translate', prompt: 'எனக்கு ஒரு கார் இருந்தால் உன்னைப் பார்க்க வருவேன்.', answer: 'Si j’avais une voiture, je viendrais te voir.', accept: ["Si j'avais une voiture, je viendrais te voir."], explanation: 'சரியான வடிவம்: si + imparfait, conditionnel.' }
    ]
  },
  summary: [
    'Si + imparfait, conditionnel présent — கற்பனை, சாத்தியம் குறைவு.',
    'அறிவுரை: Si j’étais toi…, À ta place….',
    'si-க்குப் பின் -rais இல்லை; Si je gagne → j’achèterai ↔ Si je gagnais → j’achèterais.'
  ],
  conversationTips: [
    { fr: 'Si j’étais toi, je ne m’inquiéterais pas.', ta: 'நான் உன் இடத்தில் இருந்தால் கவலைப்பட மாட்டேன்.' },
    { fr: 'Ce serait bien si on pouvait se voir.', ta: 'நாம் சந்திக்க முடிந்தால் நல்லது.' },
    { fr: 'Et si on allait au restaurant ?', ta: 'உணவகத்துக்குப் போனால் என்ன?' }
  ]
};

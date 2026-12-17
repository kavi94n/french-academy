// Leçon B1-6 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  objectives: [
    'futur-இன் அடிப்பகுதி + imparfait முடிவுகள் கொண்டு conditionnel présent-ஐ அமைத்தல்.',
    'மரியாதையான கோரிக்கை, விருப்பம், அறிவுரை ஆகியவற்றுக்கு அதைப் பயன்படுத்துதல்.',
    'கற்பனை நிலையையும் உறுதிப்படுத்தப்படாத தகவலையும் சொல்ல அதைப் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'அமைப்பு: இரண்டு காலங்களின் கலவை',
      ta: 'நிபந்தனை வடிவம் இரண்டு ஏற்கெனவே கற்ற பகுதிகளால் ஆனது: அடிப்பகுதி எதிர்காலத்திலிருந்து (பாடம் B1-3), முடிவுகள் கடந்தகாலத் தொடர் வடிவத்திலிருந்து (பாடம் B1-1): "je parlerai" → "je parlerais". எனவே எதிர்காலத்தின் ஒழுங்கற்ற அடிப்பகுதிகள் அனைத்தும் இங்கேயும் அதேதான். ஒலியில் "je parlerai" (எதிர்காலம்) மற்றும் "je parlerais" (நிபந்தனை) மிக நெருக்கமானவை; எழுத்தில் இறுதி s மட்டுமே வேறுபாடு. எனவே எழுதும்போது பொருளைப் பார்த்துத் தேர்ந்தெடுக்க வேண்டும்.'
    },
    {
      title: 'மரியாதை, விருப்பம், அறிவுரை',
      ta: 'A2 நிலையில் இதன் மரியாதைப் பயன்களை அறிமுகப்படுத்தினோம் (பாடம் A2-39). கோரிக்கையை மென்மையாக்க: "Pourriez-vous m’aider ?". விருப்பம் அல்லது கனவைச் சொல்ல: "J’aimerais visiter le Canada". அறிவுரை கூற: "Tu devrais te reposer", "À ta place, je prendrais le train" (உன் இடத்தில் இருந்தால் நான் ரயிலில் போவேன்). B1 நிலையில் இவற்றை மின்னஞ்சல்கள், தொலைபேசி அழைப்புகள், வேலை உரையாடல்களில் இயல்பாகப் பயன்படுத்த வேண்டும்.'
    },
    {
      title: 'கற்பனை நிலையும் உறுதியில்லாத தகவலும்',
      ta: 'நிபந்தனை வடிவம் நடக்காத, கற்பனையான நிலையையும் சொல்கிறது: "Ce serait génial !" (அது அருமையாக இருக்கும்!). "si" + கடந்தகாலத் தொடர் வடிவத்துடன் இணைந்து கற்பனை நிபந்தனை உருவாகிறது; அதை இந்த நிலையின் தனிப் பாடத்தில் கற்போம். செய்திகளில், உறுதிப்படுத்தப்படாத தகவலைச் சொல்ல நிபந்தனை வடிவம் பயன்படுகிறது: "Il y aurait dix blessés" (பத்துப் பேர் காயமடைந்திருக்கலாம்). இந்தப் பயனைப் புரிந்துகொள்வது செய்திகளைச் சரியாகப் படிக்க உதவுகிறது.'
    }
  ],
  rules: [
    { fr: 'radical du futur + -ais, -ais, -ait, -ions, -iez, -aient', ta: 'அமைப்பு' },
    { fr: 'je serais · j’aurais · j’irais · je ferais · je pourrais · je voudrais · je devrais · il faudrait', ta: 'ஒழுங்கற்றவை' },
    { fr: 'Pourriez-vous… ? · J’aimerais… · Tu devrais… · À ta place, je…', ta: 'மரியாதை, விருப்பம், அறிவுரை' },
    { fr: 'Ce serait… · Il y aurait… (information non confirmée)', ta: 'கற்பனை, உறுதியில்லாத தகவல்' }
  ],
  formation: [
    { pattern: 'À ta / votre place, je + conditionnel', ta: 'À votre place, j’accepterais cette offre.' },
    { pattern: 'Selon + source, il y aurait / sujet + conditionnel', ta: 'Selon la radio, la grève continuerait demain.' }
  ],
  examples: [
    { fr: 'Je voudrais un renseignement, s’il vous plaît.', ta: 'எனக்கு ஒரு தகவல் வேண்டும், தயவுசெய்து.' },
    { fr: 'Pourriez-vous m’envoyer le formulaire ?', ta: 'படிவத்தை எனக்கு அனுப்ப முடியுமா?' },
    { fr: 'J’aimerais travailler dans l’informatique.', ta: 'கணினித் துறையில் வேலை செய்ய விரும்புகிறேன்.' },
    { fr: 'Tu devrais consulter un médecin.', ta: 'நீ ஒரு மருத்துவரைப் பார்க்க வேண்டும்.' },
    { fr: 'À ta place, je prendrais le train.', ta: 'உன் இடத்தில் இருந்தால் நான் ரயிலில் போவேன்.' },
    { fr: 'Ce serait génial de partir ensemble !', ta: 'சேர்ந்து போனால் அருமையாக இருக்கும்!' },
    { fr: 'Il faudrait réserver à l’avance.', ta: 'முன்கூட்டியே முன்பதிவு செய்ய வேண்டியிருக்கும்.' },
    { fr: 'Selon la presse, il y aurait dix blessés.', ta: 'செய்தித்தாள்களின்படி, பத்துப் பேர் காயமடைந்திருக்கலாம்.' }
  ],
  comparison: {
    ta: 'எதிர்காலம் ↔ நிபந்தனை.',
    items: [
      { fr: 'Je viendrai demain.', ta: 'நாளை வருவேன் (உறுதி)' },
      { fr: 'Je viendrais demain, mais je travaille.', ta: 'நாளை வருவேன், ஆனால் வேலை இருக்கிறது (கற்பனை)' },
      { fr: 'Il y aura dix invités. / Il y aurait dix blessés.', ta: 'உறுதியான தகவல் / உறுதியில்லாத தகவல்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je ___ un café, s’il vous plaît.', options: ['voudrai', 'voudrais', 'veux'], answer: 1, explanation: 'மரியாதைக் கோரிக்கை → voudrais.' },
      { type: 'choice', prompt: 'Tu ___ te reposer. (அறிவுரை)', options: ['devrais', 'devras', 'dois'], answer: 0, explanation: 'அறிவுரை → tu devrais.' },
      { type: 'choice', prompt: 'Ce ___ génial !', options: ['sera', 'serait', 'est'], answer: 1, explanation: 'கற்பனை → serait.' },
      { type: 'choice', prompt: 'À ta place, je ___ le bus.', options: ['prendrais', 'prendrai', 'prends'], answer: 0, explanation: 'À ta place → நிபந்தனை.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Nous ___ partir plus tôt. (aimer)', answer: 'aimerions', explanation: 'சரியான வடிவம்: aimer + ions.' },
      { type: 'fill', prompt: 'Il ___ réserver à l’avance. (falloir)', answer: 'faudrait', explanation: 'சரியான வடிவம்: il faut → il faudrait.' },
      { type: 'fill', prompt: '___ -vous me rappeler ? (pouvoir)', answer: 'Pourriez', explanation: 'சரியான வடிவம்: pouvoir → pourr + iez.' },
      { type: 'fill', prompt: 'Selon la radio, il y ___ un accident. (avoir)', answer: 'aurait', explanation: 'உறுதியில்லாத தகவல் → aurait.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je pourrerais vous aider.', answer: 'Je pourrais vous aider.', explanation: 'சரியான வடிவம்: pouvoir → pourr- + ais.' },
      { type: 'fix', prompt: 'À ta place, je prendrai un taxi.', answer: 'À ta place, je prendrais un taxi.', explanation: 'கற்பனை அறிவுரை → நிபந்தனை (s).' },
      { type: 'translate', prompt: 'படிவத்தை எனக்கு அனுப்ப முடியுமா? (மரியாதை)', answer: 'Pourriez-vous m’envoyer le formulaire ?', accept: ["Pourriez-vous m'envoyer le formulaire ?"], explanation: 'Pourriez-vous + அடிப்படை வினை.' },
      { type: 'translate', prompt: 'உன் இடத்தில் இருந்தால் நான் ரயிலில் போவேன்.', answer: 'À ta place, je prendrais le train.', explanation: 'À ta place + நிபந்தனை.' }
    ]
  },
  summary: [
    'futur அடிப்பகுதி + imparfait முடிவுகள்: je parlerais, je serais, je pourrais.',
    'மரியாதை (Pourriez-vous…), விருப்பம் (J’aimerais…), அறிவுரை (Tu devrais…, À ta place…).',
    'கற்பனை (Ce serait…), உறுதியில்லாத செய்தி (Il y aurait…).'
  ],
  conversationTips: [
    { fr: 'Ça te dirait d’aller au cinéma ?', ta: 'சினிமாவுக்குப் போகலாமா? (மென்மையான அழைப்பு)' },
    { fr: 'Je préférerais demain, si possible.', ta: 'முடிந்தால் நாளை நல்லது.' },
    { fr: 'Ce serait avec plaisir !', ta: 'மகிழ்ச்சியுடன்!' }
  ]
};

// Leçon B1-10 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழ்ச் செய்திகளில் "கூறப்படுகிறது", "தெரிவிக்கப்படுகிறது" என்ற செயப்பாட்டு வடிவங்கள் உறுதியில்லாத தகவலைக் காட்டுகின்றன. பிரெஞ்சுச் செய்திகளில் இதற்கு நிபந்தனை வடிவம் பயன்படுகிறது: Il y aurait dix blessés (பத்துப் பேர் காயமடைந்ததாகக் கூறப்படுகிறது). ஆதாரத்தைச் சொல்ல selon, d’après.',
    mistakes: [
      { wrong: 'Selon moi les experts, …', right: 'Selon les experts, …', why: 'selon + ஆதாரம்; selon moi = என் கருத்தில்.' },
      { wrong: 'Il y a dix blessés, mais ce n’est pas confirmé.', right: 'Il y aurait dix blessés.', why: 'உறுதியில்லாத தகவல் → நிபந்தனை.' },
      { wrong: 'Je lis les nouvelles sur le journal.', right: 'Je lis les nouvelles dans le journal.', why: 'செய்தித்தாளில் → dans.' }
    ],
    tip: 'ஒரு செய்தியைப் பகிரும் முன் கேளுங்கள்: "Quelle est la source ?" (ஆதாரம் எது?).'
  },
  objectives: [
    'செய்தி ஊடகங்களைப் பெயரிடுதல் (la presse, un journal, un article, les infos, les réseaux sociaux).',
    'selon / d’après கொண்டு தகவலின் ஆதாரத்தைச் சொல்லுதலும் செய்தி நிபந்தனை வடிவத்தைப் புரிந்துகொள்ளுதலும்.',
    'பொய்ச் செய்திகளையும் ஆதாரச் சரிபார்ப்பையும் பற்றிப் பேசுதல்.'
  ],
  details: [
    {
      title: 'ஊடகங்கள்',
      ta: 'தகவல் பல வழிகளில் வருகிறது: அச்சு ஊடகம், செய்தித்தாள், இதழ், வானொலி, தொலைக்காட்சி, இணையதளங்கள், சமூக ஊடகங்கள் (பிரெஞ்சுச் சொற்கள் விதிகள் பகுதியில்). ஒரு செய்தித்தாளின் பகுதிகள்: தலைப்பு, கட்டுரை, தலையங்கம், பேட்டி. முன்னிடைச்சொற்கள் கவனம்: செய்தித்தாளில் "dans", தொலைக்காட்சியிலும் வானொலியிலும் "à", இணையத்தில் "sur": "dans le journal", "à la télé", "sur Internet". இவை DELF வாசிப்புப் பகுதியில் அடிக்கடி வருகின்றன.'
    },
    {
      title: 'ஆதாரமும் உறுதியில்லாத தகவலும்',
      ta: 'ஒரு தகவல் எங்கிருந்து வருகிறது என்று சொல்ல "selon" அல்லது "d’après" (… படி): "Selon les experts…", "D’après la police…". "Selon moi" என்பது வேறு பொருள்: என் கருத்தில். பத்திரிகையாளர்கள் உறுதிப்படுத்தப்படாத தகவலைச் சொல்ல நிபந்தனை வடிவத்தைப் பயன்படுத்துகிறார்கள் (பாடம் B1-6): "Il y aurait dix blessés", "Le ministre démissionnerait". இந்த வடிவத்தைக் கண்டால், "இது இன்னும் உறுதியாகவில்லை" என்று புரிந்துகொள்ளுங்கள். இது வாசிப்புத் தேர்வில் முக்கியமான நுணுக்கம்.'
    },
    {
      title: 'பொய்ச் செய்திகளும் சரிபார்ப்பும்',
      ta: 'சமூக ஊடகங்களில் பொய்ச் செய்திகள் வேகமாகப் பரவுகின்றன. பிரெஞ்சில் "une fausse information" அல்லது சுருக்கமாக "une infox" என்கிறார்கள். பகிர்வதற்கு முன் ஆதாரங்களைச் சரிபார்க்க வேண்டும்: யார் எழுதியது, எப்போது, வேறு ஊடகங்களும் சொல்கின்றனவா என்று பாருங்கள். "vérifier ses sources", "croiser les informations" (தகவல்களை ஒப்பிடு), "un site fiable" (நம்பகமான தளம்) ஆகிய தொடர்கள் இந்த விவாதத்தில் தேவை. குடும்பக் குழுக்களில் வரும் செய்திகளுக்கும் இதே கவனம்.'
    }
  ],
  rules: [
    { fr: 'la presse · un journal · un magazine · un article · un titre · les infos · la radio · la télé · les réseaux sociaux', ta: 'ஊடகங்கள்' },
    { fr: 'dans le journal · à la radio / à la télé · sur Internet / sur un site', ta: 'முன்னிடைச்சொற்கள்' },
    { fr: 'selon / d’après + source · selon moi = à mon avis', ta: 'ஆதாரம்' },
    { fr: 'conditionnel journalistique : il y aurait · il serait · ils auraient · une infox · vérifier ses sources', ta: 'உறுதியில்லாத தகவல், சரிபார்ப்பு' }
  ],
  formation: [
    { pattern: 'Selon / D’après + source, + phrase', ta: 'D’après la météo, il va pleuvoir.' },
    { pattern: 'Selon + source, sujet + conditionnel (non confirmé)', ta: 'Selon la presse, le ministre démissionnerait.' }
  ],
  examples: [
    { fr: 'J’écoute les infos à la radio le matin.', ta: 'காலையில் வானொலியில் செய்திகள் கேட்கிறேன்.' },
    { fr: 'J’ai lu un article intéressant dans le journal.', ta: 'செய்தித்தாளில் ஒரு சுவாரஸ்யமான கட்டுரை படித்தேன்.' },
    { fr: 'Selon les experts, l’inflation va baisser.', ta: 'நிபுணர்களின் கூற்றுப்படி, பணவீக்கம் குறையும்.' },
    { fr: 'D’après la police, l’accident a eu lieu vers minuit.', ta: 'காவல்துறையின்படி, விபத்து நள்ளிரவு அளவில் நடந்தது.' },
    { fr: 'Il y aurait une dizaine de blessés.', ta: 'சுமார் பத்துப் பேர் காயமடைந்ததாகக் கூறப்படுகிறது.' },
    { fr: 'Cette information est fausse ; c’est une infox.', ta: 'இந்தத் தகவல் பொய்; இது ஒரு பொய்ச் செய்தி.' },
    { fr: 'Il faut toujours vérifier ses sources.', ta: 'எப்போதும் ஆதாரங்களைச் சரிபார்க்க வேண்டும்.' },
    { fr: 'Je m’informe surtout sur Internet.', ta: 'நான் பெரும்பாலும் இணையத்தில் தகவல் பெறுகிறேன்.' }
  ],
  comparison: {
    ta: 'உறுதி ↔ உறுதியில்லாதது.',
    items: [
      { fr: 'Il y a dix blessés.', ta: 'உறுதிப்படுத்தப்பட்டது' },
      { fr: 'Il y aurait dix blessés.', ta: 'உறுதிப்படுத்தப்படவில்லை' },
      { fr: 'Selon la police… / Selon moi…', ta: 'ஆதாரம் / தனிக் கருத்து' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'J’ai lu ça ___ le journal.', options: ['dans', 'sur', 'à'], answer: 0, explanation: 'செய்தித்தாளில் → dans.' },
      { type: 'choice', prompt: 'Je regarde les infos ___ la télé.', options: ['dans', 'à', 'en'], answer: 1, explanation: 'தொலைக்காட்சியில் → à la télé.' },
      { type: 'choice', prompt: '___ les experts, c’est dangereux.', options: ['Selon', 'Pour', 'Avec'], answer: 0, explanation: 'ஆதாரம் → selon.' },
      { type: 'choice', prompt: 'Information non confirmée : il y ___ dix blessés.', options: ['a', 'aurait', 'aura'], answer: 1, explanation: 'உறுதியில்லாத தகவல் → நிபந்தனை.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Une fausse information, c’est une ___ .', answer: 'infox', explanation: 'பொய்ச் செய்தி → une infox.' },
      { type: 'fill', prompt: 'Il faut vérifier ses ___ .', answer: 'sources', explanation: 'ஆதாரங்கள் → sources.' },
      { type: 'fill', prompt: '___ la météo, il fera beau demain.', answer: 'D’après', accept: ["D'après", 'Selon'], explanation: 'ஆதாரம் → d’après / selon.' },
      { type: 'fill', prompt: 'Selon la presse, le ministre ___ . (démissionner, உறுதியில்லை)', answer: 'démissionnerait', explanation: 'செய்தி நிபந்தனை வடிவம்.' }
    ],
    hard: [
      { type: 'fix', prompt: 'J’ai lu l’article sur le journal.', answer: 'J’ai lu l’article dans le journal.', accept: ["J'ai lu l'article dans le journal."], explanation: 'செய்தித்தாளில் → dans.' },
      { type: 'fix', prompt: 'Selon moi la police, il y a un blessé.', answer: 'Selon la police, il y a un blessé.', explanation: 'selon + ஆதாரம்.' },
      { type: 'translate', prompt: 'எப்போதும் ஆதாரங்களைச் சரிபார்க்க வேண்டும்.', answer: 'Il faut toujours vérifier ses sources.', accept: ['Il faut toujours vérifier les sources.'], explanation: 'சரியான வடிவம்: vérifier ses sources.' },
      { type: 'translate', prompt: 'சுமார் பத்துப் பேர் காயமடைந்ததாகக் கூறப்படுகிறது.', answer: 'Il y aurait une dizaine de blessés.', accept: ['Il y aurait dix blessés.'], explanation: 'செய்தி நிபந்தனை வடிவம்.' }
    ]
  },
  summary: [
    'la presse, un journal, un article, les infos ; dans le journal, à la télé, sur Internet.',
    'selon / d’après + ஆதாரம் ; Il y aurait… = உறுதிப்படுத்தப்படவில்லை.',
    'une infox, vérifier ses sources, croiser les informations, un site fiable.'
  ],
  conversationTips: [
    { fr: 'Tu as vu les infos ce matin ?', ta: 'இன்று காலைச் செய்திகளைப் பார்த்தாயா?' },
    { fr: 'C’est quoi, ta source ?', ta: 'உன் ஆதாரம் என்ன?' },
    { fr: 'Ça n’a pas encore été confirmé.', ta: 'இது இன்னும் உறுதிப்படுத்தப்படவில்லை.' }
  ]
};

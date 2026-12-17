// B2 – Conjugaison (programme topics not covered by the original lessons).

export default [
  {
    id: 29,
    cover: '🎞️',
    title: 'கடந்த காலங்களின் பொருள் நுணுக்கங்கள்',
    french: 'Valeurs et nuances des temps du passé',
    description: 'passé composé, imparfait, plus-que-parfait, passé simple — ஒப்பீடு.',
    explanation: [
      'Passé composé — முடிந்த நிகழ்வு, இன்றுடன் தொடர்பு (பேச்சு). Passé simple — அதே பொருள், இலக்கியம் / வரலாறு (எழுத்து).',
      'Imparfait — பின்னணி, பழக்கம், விவரணை, நீண்ட செயல்; மேலும் மரியாதை ("Je voulais vous demander...") மற்றும் பரிந்துரை ("Et si on allait au cinéma ?").',
      'Plus-que-parfait — வேறொரு கடந்த செயலுக்கு முந்தையது. பொருள் மாற்றம்: "Je savais" (தெரிந்திருந்தது), ஆனால் "J’ai su" (தெரிந்துகொண்டேன்); "Il devait venir" (வர வேண்டியிருந்தது), ஆனால் "Il a dû venir" (வர வேண்டியதாயிற்று / வந்திருக்க வேண்டும்).'
    ],
    visuals: [
      {
        type: 'timeline',
        title: 'ஒரு கதையில் நான்கு காலங்கள்',
        points: [
          { at: 12, fr: 'il avait plu', ta: 'PQP — முன்பு' },
          { at: 45, span: [25, 90], fr: 'la route était glissante', ta: 'imparfait — பின்னணி' },
          { at: 65, fr: 'la voiture a dérapé / dérapa', ta: 'PC / passé simple — நிகழ்வு' }
        ]
      }
    ],
    vocabulary: [
      { fr: 'Je voulais vous demander un service.', ta: 'உங்களிடம் ஒரு உதவி கேட்க விரும்பினேன் (மரியாதை).' },
      { fr: 'Et si on partait en week-end ?', ta: 'வார இறுதியில் எங்காவது போனால் என்ன? (பரிந்துரை)' },
      { fr: 'J’ai su la vérité hier.', ta: 'நேற்றுதான் உண்மை தெரிந்தது.' },
      { fr: 'Il a dû se tromper.', ta: 'அவன் தவறு செய்திருக்க வேண்டும்.' },
      { fr: 'Le roi mourut en 1715.', ta: 'அரசன் 1715 இல் இறந்தார் (passé simple).' }
    ],
    quiz: [
      { question: '"Et si on allait au restaurant ?" — imparfait இங்கே:', options: ['கடந்த பழக்கம்', 'பரிந்துரை', 'பின்னணி'], answer: 1 },
      { question: '"J’ai connu ma femme en 2010" — connaître + PC =', options: ['தெரிந்திருந்தது', 'சந்தித்தேன் (அறிமுகமானேன்)', 'அறிவேன்'], answer: 1 },
      { fr: 'En littérature, « la voiture dérapa » —', question: 'இலக்கியத்தில் "la voiture dérapa" —', options: ['passé simple', 'imparfait', 'plus-que-parfait'], answer: 0 }
    ]
  }
];

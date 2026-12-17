// Leçon A1-50 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "பேருந்தில் போகிறேன்", "நடந்து போகிறேன்" என்று ஒரே உருபு. பிரெஞ்சில் வாகனத்தின் உள்ளே அமர்ந்தால் en (en bus, en voiture), மேலே அமர்ந்தால் அல்லது நடந்தால் à (à vélo, à pied). prendre + le / la + வாகனம் என்ற வடிவமும் பயன்படுகிறது.',
    mistakes: [
      { wrong: 'Je vais au travail en pied.', right: 'Je vais au travail à pied.', why: 'நடந்து = à pied.' },
      { wrong: 'Je vais en vélo.', right: 'Je vais à vélo.', why: 'மேலே அமரும் வாகனம் → à (பேச்சில் en vélo-வும் கேட்கும்).' },
      { wrong: 'Je monte le bus.', right: 'Je monte dans le bus.', why: 'வாகனத்தில் ஏறுதல் = monter dans.' }
    ],
    tip: 'பாரிஸ் பகுதியில் பயணச் சீட்டுகள், அட்டைகள் பற்றிய அறிவிப்புகளைப் பிரெஞ்சில் படித்துப் பழகுங்கள்.'
  },
  objectives: [
    'போக்குவரத்து வழிகளின் பெயர்களைச் சொல்லுதல்.',
    'en (en bus) / à (à pied) வேறுபாட்டைப் பயன்படுத்துதல்.',
    'பயணச் சீட்டு வாங்குதல், ஏறுதல், இறங்குதல், மாறுதல் பற்றிப் பேசுதல்.'
  ],
  details: [
    {
      title: 'en அல்லது à?',
      ta: 'வாகனத்தின் உள்ளே அமர்ந்து பயணம் செய்தால் en: பேருந்து, ரயில், கார், மெட்ரோ, விமானம், டாக்ஸி ஆகியவற்றுக்கு en. வாகனத்தின் மேலே அமர்ந்தால் அல்லது நடந்தால் à: சைக்கிள், மோட்டார் சைக்கிள், நடை ஆகியவற்றுக்கு à. இந்த விதியை நினைவில் வைக்க "உள்ளே = en, மேலே = à" என்று நினையுங்கள். பேச்சில் சிலர் en vélo என்றும் சொல்கிறார்கள்; இரண்டும் புரிந்துகொள்ளப்படும்.'
    },
    {
      title: 'பயணச் செயல்கள்',
      ta: 'ஒரு வாகனத்தைப் பயன்படுத்துவதைச் சொல்ல prendre என்ற வினை பயன்படுகிறது (பாடம் A1-36). வாகனத்தில் ஏறுவதற்கு monter dans, இறங்குவதற்கு descendre, ஒரு வழித்தடத்திலிருந்து இன்னொன்றுக்கு மாறுவதற்கு changer, காத்திருப்பதற்கு attendre. பாரிஸ் பகுதியில் மெட்ரோ, RER ரயில்கள் அடிக்கடி மாற வேண்டியிருக்கும்; அறிவிப்புகளில் தாமதம், ரத்து போன்ற சொற்களைக் கேட்பீர்கள் (சொற்கள் விதிகள் பகுதியில்).'
    },
    {
      title: 'பயணச் சீட்டுகள்',
      ta: 'நகரப் போக்குவரத்துக்கான சீட்டு un ticket; ரயில், விமானப் பயணத்துக்கான சீட்டு un billet; மாதாந்திர அட்டை un abonnement. சீட்டைக் கவுண்டரில் அல்லது இயந்திரத்தில் வாங்கலாம். போய்த் திரும்பும் சீட்டும் ஒரு வழிச் சீட்டும் உண்டு. பயணத்தின்போது அதிகாரி சீட்டைச் சரிபார்க்கலாம்; சீட்டு இல்லாமல் பயணம் செய்தால் அபராதம் விதிக்கப்படும். எனவே சீட்டை எப்போதும் பத்திரமாக வைத்திருங்கள்.'
    }
  ],
  rules: [
    { fr: 'en + bus / train / voiture / métro / avion / taxi', ta: 'உள்ளே அமரும் வாகனம்' },
    { fr: 'à + pied / vélo / moto', ta: 'நடை, மேலே அமரும் வாகனம்' },
    { fr: 'prendre le / la + transport', ta: 'வாகனத்தைப் பயன்படுத்துதல்' },
    { fr: 'monter dans · descendre de · changer à · attendre', ta: 'ஏறுதல் · இறங்குதல் · மாறுதல் · காத்திருத்தல்' }
  ],
  formation: [
    { pattern: 'aller + lieu + en / à + transport', ta: 'Je vais à Lyon en train.' },
    { pattern: 'Un aller-retour pour + ville, s’il vous plaît.', ta: 'சீட்டு வாங்குதல்' }
  ],
  examples: [
    { fr: 'Je vais au travail en métro.', ta: 'நான் மெட்ரோவில் வேலைக்குப் போகிறேன்.' },
    { fr: 'Les enfants vont à l’école à pied.', ta: 'குழந்தைகள் நடந்து பள்ளிக்குப் போகிறார்கள்.' },
    { fr: 'Il prend le RER tous les matins.', ta: 'அவன் ஒவ்வொரு காலையும் RER ரயிலில் போகிறான்.' },
    { fr: 'Nous attendons le bus depuis vingt minutes.', ta: 'நாங்கள் இருபது நிமிடமாகப் பேருந்துக்குக் காத்திருக்கிறோம்.' },
    { fr: 'Je descends à la prochaine station.', ta: 'நான் அடுத்த நிலையத்தில் இறங்குகிறேன்.' },
    { fr: 'Un aller-retour pour Lille, s’il vous plaît.', ta: 'லீலுக்குப் போய் வர ஒரு சீட்டு, தயவுசெய்து.' },
    { fr: 'Le train a dix minutes de retard.', ta: 'ரயில் பத்து நிமிடம் தாமதம்.' },
    { fr: 'Pour aller à la tour Eiffel, je change à quelle station ?', ta: 'ஈபிள் கோபுரத்துக்குப் போக எந்த நிலையத்தில் மாற வேண்டும்?' }
  ],
  comparison: {
    ta: 'உள்ளே அமர்ந்தால் en, மேலே அமர்ந்தால் அல்லது நடந்தால் à.',
    items: [
      { fr: 'en voiture', ta: 'காரில்' },
      { fr: 'à vélo', ta: 'சைக்கிளில்' },
      { fr: 'à pied', ta: 'நடந்து' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je vais à Paris ___ train.', options: ['en', 'à', 'au'], answer: 0, explanation: 'ரயிலின் உள்ளே → en train.' },
      { type: 'choice', prompt: 'Elle va au marché ___ pied.', options: ['en', 'à', 'de'], answer: 1, explanation: 'நடந்து = à pied.' },
      { type: 'choice', prompt: 'Pour Paris–Lyon–Paris, j’achète…', options: ['un aller simple', 'un aller-retour', 'un abonnement'], answer: 1, explanation: 'போய் வர = aller-retour.' },
      { type: 'choice', prompt: 'Je ___ du bus à la gare.', options: ['monte', 'descends', 'prends'], answer: 1, explanation: 'இறங்குதல் = descendre.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Mon fils va au collège ___ vélo.', answer: 'à', explanation: 'சைக்கிளின் மேலே → à vélo.' },
      { type: 'fill', prompt: 'Nous ___ le métro. (prendre)', answer: 'prenons', explanation: 'prendre; நாங்கள் → prenons.' },
      { type: 'fill', prompt: 'J’___ le bus depuis dix minutes. (attendre)', answer: 'attends', explanation: 'attendre; நான் → j’attends.' },
      { type: 'fill', prompt: 'Ils vont en Inde ___ avion.', answer: 'en', explanation: 'விமானத்தின் உள்ளே → en avion.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je vais au travail en pied.', answer: 'Je vais au travail à pied.', explanation: 'நடந்து = à pied.' },
      { type: 'fix', prompt: 'Elle prend bus.', answer: 'Elle prend le bus.', explanation: 'prendre + le + வாகனம்.' },
      { type: 'translate', prompt: 'நான் காரில் வேலைக்குப் போகிறேன்.', answer: 'Je vais au travail en voiture.', explanation: 'காரின் உள்ளே → en voiture.' },
      { type: 'translate', prompt: 'ரயில் தாமதமாக வருகிறது.', answer: 'Le train est en retard.', accept: ['Le train a du retard.'], explanation: 'தாமதம் = en retard.' }
    ]
  },
  summary: [
    'உள்ளே அமரும் வாகனம் → en ; நடை, சைக்கிள், மோட்டார் சைக்கிள் → à.',
    'prendre le bus ; monter, descendre, changer, attendre.',
    'un ticket, un billet, un aller-retour, un abonnement.'
  ],
  conversationTips: [
    { fr: 'Ce bus va à la gare ?', ta: 'இந்தப் பேருந்து ரயில் நிலையத்துக்குப் போகுமா?' },
    { fr: 'C’est quel arrêt pour l’hôpital ?', ta: 'மருத்துவமனைக்கு எந்த நிறுத்தம்?' },
    { fr: 'Pardon, je descends !', ta: 'கூட்டத்தில் இறங்க வழி கேட்க.' }
  ]
};

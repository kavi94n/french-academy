// Leçon A1-12 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "மணி எத்தனை?" என்று கேட்டு "ஐந்து மணி" என்கிறோம். பிரெஞ்சில் heure என்ற சொல் எப்போதும் சொல்லப்படுகிறது: "Il est cinq heures". அதிகாரப்பூர்வ இடங்களில் (ரயில், மருத்துவமனை, அலுவலகம்) 24 மணி நேர முறை பயன்படுகிறது: 17 h = மாலை ஐந்து மணி.',
    mistakes: [
      { wrong: 'C’est cinq.', right: 'Il est cinq heures.', why: 'Il est + எண் + heure(s).' },
      { wrong: 'Il est une heures.', right: 'Il est une heure.', why: 'ஒரு மணிக்கு ஒருமை: une heure.' },
      { wrong: 'Il est douze heures la nuit.', right: 'Il est minuit.', why: 'நள்ளிரவு = minuit ; நண்பகல் = midi.' }
    ],
    tip: 'பிரான்ஸில் ரயில் நிலையப் பலகைகளில் உள்ள நேரங்களை உரக்கப் படித்துப் பழகுங்கள்: 14 h 35 = quatorze heures trente-cinq.'
  },
  objectives: [
    'நேரத்தைக் கேட்டல், சொல்லுதல் (Quelle heure est-il ? — Il est trois heures).',
    'et quart, et demie, moins le quart ஆகியவற்றைப் பயன்படுத்துதல்.',
    '24 மணி நேர அதிகாரப்பூர்வ முறையைப் புரிந்துகொள்ளுதல் (18 h 30).'
  ],
  details: [
    {
      title: 'நேரம் கேட்டல்',
      ta: 'நேரம் கேட்க: "Quelle heure est-il ?" (மரியாதையான வடிவம்) அல்லது பேச்சில் "Il est quelle heure ?". பதில் எப்போதும் "Il est" என்று தொடங்குகிறது: "Il est huit heures". ஒரு மணிக்கு மட்டும் ஒருமை: "Il est une heure". நண்பகல் 12 = midi, நள்ளிரவு 12 = minuit; இவற்றுடன் heures சேர்ப்பதில்லை.'
    },
    {
      title: 'நிமிடங்கள், கால், அரை',
      ta: 'நிமிடங்களை மணி என்ற சொல்லுக்குப் பின் எண்ணாகச் சேர்க்கிறோம். பதினைந்து நிமிடத்துக்குத் தமிழில் "கால்" என்பது போல பிரெஞ்சில் "et quart"; முப்பது நிமிடத்துக்கு "அரை" என்பது போல "et demie". அடுத்த மணிக்கு இன்னும் சில நிமிடங்கள் இருக்கும்போது moins (குறைவு) பயன்படுகிறது: எட்டே முக்கால் என்பதை "ஒன்பதுக்குக் கால் குறைவு" என்று சொல்கிறோம். நண்பகல், நள்ளிரவுக்குப் பின் அரை என்பதில் இறுதி e இல்லை.'
    },
    {
      title: '12 மணி முறையும் 24 மணி முறையும்',
      ta: 'நண்பர்களிடம் 12 மணி முறை பேசுகிறோம்; காலையா மாலையா என்று தெளிவாக்க du matin (காலை), de l’après-midi (பிற்பகல்), du soir (மாலை, இரவு) சேர்க்கிறோம்: "sept heures du soir". அட்டவணைகள், சந்திப்புகள், ரயில்கள் 24 மணி முறையைப் பயன்படுத்துகின்றன: "19 h" = dix-neuf heures. இந்த முறையில் quart, demie சொல்வதில்லை: 19 h 30 = dix-neuf heures trente. "à" = "-க்கு": à huit heures (எட்டு மணிக்கு).'
    }
  ],
  rules: [
    { fr: 'Quelle heure est-il ? — Il est + nombre + heure(s)', ta: 'நேரம் கேட்டல், சொல்லுதல்' },
    { fr: 'et quart (15) · et demie (30) · moins le quart (−15) · moins dix (−10)', ta: 'கால், அரை, குறைவு' },
    { fr: 'midi (12 h) · minuit (0 h) · une heure (ஒருமை)', ta: 'சிறப்பு வடிவங்கள்' },
    { fr: 'à + heure : Le train part à 14 h 20.', ta: 'நிகழ்வின் நேரம் → à' }
  ],
  formation: [
    { pattern: 'Il est + heure + (et quart / et demie / moins le quart)', ta: 'Il est six heures et demie.' },
    { pattern: 'action + à + heure', ta: 'Je commence à neuf heures.' },
    { pattern: 'heure + du matin / de l’après-midi / du soir', ta: 'trois heures de l’après-midi' }
  ],
  examples: [
    { fr: 'Quelle heure est-il ? — Il est dix heures.', ta: 'மணி எத்தனை? — பத்து மணி.' },
    { fr: 'Il est midi, on mange !', ta: 'நண்பகல் ஆகிவிட்டது, சாப்பிடலாம்!' },
    { fr: 'Il est sept heures et quart.', ta: 'மணி ஏழே கால்.' },
    { fr: 'Il est neuf heures moins le quart.', ta: 'மணி எட்டே முக்கால் (ஒன்பதுக்குக் கால் குறைவு).' },
    { fr: 'Je travaille de six heures à quatorze heures.', ta: 'நான் ஆறு மணியிலிருந்து பதினான்கு மணி வரை வேலை செய்கிறேன்.' },
    { fr: 'Le rendez-vous est à 16 h 30.', ta: 'சந்திப்பு 16:30 மணிக்கு (மாலை நான்கரை).' },
    { fr: 'Le magasin ferme à huit heures du soir.', ta: 'கடை இரவு எட்டு மணிக்கு மூடும்.' },
    { fr: 'Le bus arrive dans dix minutes.', ta: 'பேருந்து பத்து நிமிடத்தில் வரும்.' }
  ],
  comparison: {
    ta: 'ஒரே நேரத்தை இரண்டு முறைகளில் சொல்லலாம்: அன்றாடப் பேச்சு, அதிகாரப்பூர்வ அறிவிப்பு.',
    items: [
      { fr: 'cinq heures et demie du soir', ta: 'பேச்சில்: மாலை ஐந்தரை' },
      { fr: 'dix-sept heures trente', ta: 'அறிவிப்பில்: 17:30' },
      { fr: 'minuit · midi', ta: 'நள்ளிரவு · நண்பகல்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '3:30 = Il est trois heures ___ .', options: ['et quart', 'et demie', 'moins le quart'], answer: 1, explanation: '30 நிமிடம் = et demie.' },
      { type: 'choice', prompt: '12:00 (நண்பகல்) = Il est ___ .', options: ['minuit', 'midi', 'douze heure'], answer: 1, explanation: 'நண்பகல் = midi.' },
      { type: 'choice', prompt: '1:00 = Il est ___ .', options: ['une heure', 'une heures', 'un heure'], answer: 0, explanation: 'ஒருமை: une heure.' },
      { type: 'choice', prompt: 'Le cours commence ___ neuf heures.', options: ['à', 'en', 'de'], answer: 0, explanation: 'நிகழ்வின் நேரம் → à.' }
    ],
    medium: [
      { type: 'fill', prompt: '8:15 = Il est huit heures et ___ .', answer: 'quart', explanation: '15 நிமிடம் = et quart.' },
      { type: 'fill', prompt: '6:45 = Il est sept heures moins le ___ .', answer: 'quart', explanation: 'ஏழுக்குக் கால் குறைவு.' },
      { type: 'fill', prompt: '___ heure est-il ?', answer: 'Quelle', explanation: 'heure பெண்பால் → quelle.' },
      { type: 'fill', prompt: '0:00 = Il est ___ .', answer: 'minuit', explanation: 'நள்ளிரவு = minuit.' }
    ],
    hard: [
      { type: 'fix', prompt: 'C’est quatre heures.', answer: 'Il est quatre heures.', explanation: 'நேரத்துக்கு Il est.' },
      { type: 'fix', prompt: 'Il est dix-huit heures et demie.', answer: 'Il est dix-huit heures trente.', explanation: '24 மணி முறையில் trente ; et demie இல்லை.' },
      { type: 'translate', prompt: 'மணி எத்தனை?', answer: 'Quelle heure est-il ?', accept: ['Il est quelle heure ?'], explanation: 'மரியாதை வடிவம் அல்லது பேச்சு வடிவம்.' },
      { type: 'translate', prompt: 'நான் எட்டு மணிக்கு வேலைக்குப் போகிறேன்.', answer: 'Je vais au travail à huit heures.', explanation: 'நேரத்துக்கு à: à huit heures ; வேலைக்கு → au travail.' }
    ]
  },
  summary: [
    'Quelle heure est-il ? — Il est … heure(s) ; une heure, midi, minuit.',
    'et quart, et demie, moins le quart, moins dix.',
    'அதிகாரப்பூர்வ 24 மணி முறை: 19 h 30 = dix-neuf heures trente ; நிகழ்வுக்கு à.'
  ],
  conversationTips: [
    { fr: 'Excusez-moi, vous avez l’heure ?', ta: 'தெருவில் ஒருவரிடம் மரியாதையாக நேரம் கேட்க.' },
    { fr: 'On se retrouve à quelle heure ?', ta: 'சந்திக்கும் நேரத்தை முடிவு செய்ய.' },
    { fr: 'Je suis en retard, désolé !', ta: 'தாமதமாக வரும்போது மன்னிப்புக் கேட்க.' }
  ]
};

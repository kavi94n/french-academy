// Leçon A1-3 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "நான் சென்னை", "எனக்கு முப்பது வயது" என்று வினை இல்லாமலும் சொல்லலாம். பிரெஞ்சில் ஒவ்வொரு தகவலுக்கும் தனி வினை வேண்டும்: வயதுக்கு avoir, வசிக்கும் நகரத்துக்கு habiter à, வேலைக்கு être.',
    mistakes: [
      { wrong: 'Je suis trente ans.', right: 'J’ai trente ans.', why: 'வயது → avoir.' },
      { wrong: 'Je suis Chennai.', right: 'J’habite à Chennai.', why: 'நகரத்தைச் சொல்ல habiter à அல்லது venir de.' },
      { wrong: 'Je suis un chauffeur.', right: 'Je suis chauffeur.', why: 'வேலையுடன் article இல்லை.' }
    ],
    tip: 'உங்களைப் பற்றிய நான்கு வாக்கியங்களை (பெயர், வயது, நகரம், வேலை) மனப்பாடம் செய்து உரக்கச் சொல்லிப் பழகுங்கள்.'
  },
  objectives: [
    'பெயர், வயது, நாடு, வசிக்கும் இடம், வேலை ஆகியவற்றைச் சொல்லித் தன்னை அறிமுகப்படுத்துதல்.',
    'மற்றவரிடம் அதே தகவல்களைக் கேட்டல் (Comment tu t’appelles ? Tu as quel âge ?).',
    'அறிமுகத்தின்போது மரியாதையான சொற்களைப் பயன்படுத்துதல் (Enchanté).'
  ],
  details: [
    {
      title: 'பெயர்: Je m’appelle',
      ta: 'உங்கள் பெயரைச் சொல்ல "Je m’appelle" என்று தொடங்குங்கள்: "Je m’appelle Priya" (என் பெயர் பிரியா). இதன் சொல்லுக்குச் சொல் பொருள் "நான் என்னைப் பிரியா என்று அழைக்கிறேன்" என்பதாகும். நண்பரின் பெயரைக் கேட்க "Comment tu t’appelles ?", தெரியாதவரிடம் மரியாதையாகக் கேட்க "Comment vous appelez-vous ?". படிவங்களில் குடும்பப் பெயரை le nom என்றும், தனிப்பெயரை le prénom என்றும் கேட்பார்கள்.'
    },
    {
      title: 'வயது, நாடு, வசிப்பிடம்',
      ta: 'வயதைச் சொல்லும்போது être அல்ல, avoir வினையைப் பயன்படுத்த வேண்டும் (பாடம் A1-6): "J’ai trente ans". சொந்த நாட்டைச் சொல்ல "Je viens du Sri Lanka" அல்லது "Je viens d’Inde" என்று சொல்லலாம். இப்போது வசிக்கும் நகரத்தைச் சொல்ல "J’habite à" பயன்படுத்துங்கள்: "J’habite à Paris". தமிழில் "நான் சென்னை" என்று சொல்வது போல "Je suis Chennai" என்று சொல்வது தவறு.'
    },
    {
      title: 'வேலையும் படிப்பும்',
      ta: 'உங்கள் வேலையைச் சொல்ல être வினையுடன், article இல்லாமல் சொல்லுங்கள்: "Je suis chauffeur" (நான் ஓட்டுநர்), "Je suis infirmière" (நான் செவிலியர்). வேலை செய்யும் இடத்தைச் சொல்ல "Je travaille à" பயன்படும். அறிமுகம் முடிந்ததும் ஆண்கள் "Enchanté" என்றும், பெண்கள் "Enchantée" என்றும் சொல்வார்கள்; இதன் பொருள் "உங்களைச் சந்தித்ததில் மகிழ்ச்சி".'
    }
  ],
  rules: [
    { fr: 'Je m’appelle + prénom', ta: 'பெயர்' },
    { fr: 'J’ai + nombre + ans', ta: 'வயது — avoir' },
    { fr: 'J’habite à + ville · Je viens de / du / d’ + pays', ta: 'வசிப்பிடம், சொந்த நாடு' },
    { fr: 'Je suis + métier (sans article)', ta: 'வேலை — article இல்லாமல்' }
  ],
  formation: [
    { pattern: 'Je m’appelle …, j’ai … ans, je suis … et j’habite à …', ta: 'நான்கு தகவல்களும் ஒரே வாக்கியத்தில் → Je m’appelle Kumar, j’ai 30 ans, je suis chauffeur et j’habite à Lyon.' },
    { pattern: 'Comment tu t’appelles ? / Tu as quel âge ? / Tu habites où ?', ta: 'நண்பரிடம் கேட்கும் கேள்விகள் (tu)' },
    { pattern: 'Comment vous appelez-vous ? / Vous habitez où ?', ta: 'மரியாதையான கேள்விகள் (vous)' }
  ],
  examples: [
    { fr: 'Je m’appelle Priya Raman.', ta: 'என் பெயர் பிரியா ராமன்.' },
    { fr: 'Mon prénom, c’est Priya ; mon nom, c’est Raman.', ta: 'என் தனிப்பெயர் பிரியா; குடும்பப் பெயர் ராமன்.' },
    { fr: 'J’ai trente-deux ans.', ta: 'எனக்கு முப்பத்திரண்டு வயது.' },
    { fr: 'Je suis sri-lankais, je viens de Jaffna.', ta: 'நான் இலங்கையைச் சேர்ந்தவன், யாழ்ப்பாணத்திலிருந்து வருகிறேன்.' },
    { fr: 'J’habite à Montréal depuis deux ans.', ta: 'நான் இரண்டு ஆண்டுகளாக மொன்றியாலில் வசிக்கிறேன்.' },
    { fr: 'Je suis infirmière.', ta: 'நான் ஒரு செவிலியர்.' },
    { fr: 'Comment vous appelez-vous ?', ta: 'உங்கள் பெயர் என்ன?' },
    { fr: 'Enchanté, Madame.', ta: 'உங்களைச் சந்தித்ததில் மகிழ்ச்சி, அம்மா.' }
  ],
  comparison: {
    ta: 'Je suis = வேலை, நாட்டினம், நிலை; J’ai = வயது; J’habite à = வசிக்கும் நகரம்.',
    items: [
      { fr: 'Je suis étudiant. ✓', ta: 'வேலை அல்லது நிலை → être' },
      { fr: 'Je suis vingt ans. ✗ → J’ai vingt ans. ✓', ta: 'வயது → avoir' },
      { fr: 'Je suis Paris. ✗ → J’habite à Paris. ✓', ta: 'நகரம் → habiter à' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je ___ Kumar.', options: ['m’appelle', 'appelle', 'suis appelle'], answer: 0, explanation: 'பெயர் → je m’appelle.' },
      { type: 'choice', prompt: 'J’___ vingt-cinq ans.', options: ['suis', 'ai', 'habite'], answer: 1, explanation: 'வயது → avoir : j’ai.' },
      { type: 'choice', prompt: 'J’habite ___ Marseille.', options: ['à', 'de', 'en'], answer: 0, explanation: 'நகரத்தில் வசிக்க → à.' },
      { type: 'choice', prompt: 'Je suis ___ .', options: ['un médecin', 'médecin', 'le médecin'], answer: 1, explanation: 'வேலை → article இல்லாமல்: je suis médecin.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Comment tu ___ ?', answer: 't’appelles', explanation: 'நண்பரிடம் பெயர் கேட்க: Comment tu t’appelles ?' },
      { type: 'fill', prompt: 'Tu as quel ___ ?', answer: 'âge', explanation: 'வயது கேட்க: Tu as quel âge ?' },
      { type: 'fill', prompt: 'Je viens ___ Sri Lanka.', answer: 'du', explanation: 'le Sri Lanka → de + le = du (பாடம் A1-16).' },
      { type: 'fill', prompt: 'Vous habitez ___ ? (இடம் கேட்க)', answer: 'où', explanation: 'எங்கே = où.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je suis 40 ans.', answer: 'J’ai 40 ans.', accept: ['J’ai quarante ans.'], explanation: 'வயதுக்கு avoir.' },
      { type: 'fix', prompt: 'Je suis Toronto.', answer: 'J’habite à Toronto.', explanation: 'நகரத்துக்கு J’habite à.' },
      { type: 'translate', prompt: 'என் பெயர் அருண், எனக்கு முப்பது வயது.', answer: 'Je m’appelle Arun, j’ai trente ans.', accept: ['Je m’appelle Arun, j’ai 30 ans.', 'Je m’appelle Arun et j’ai trente ans.', 'Je m’appelle Arun et j’ai 30 ans.'], explanation: 'பெயர் → je m’appelle ; வயது → j’ai … ans.' },
      { type: 'translate', prompt: 'நான் பாரிஸில் வசிக்கிறேன்.', answer: 'J’habite à Paris.', explanation: 'நகரம் → j’habite à.' }
    ]
  },
  summary: [
    'பெயர்: Je m’appelle … ; வயது: J’ai … ans.',
    'நகரம்: J’habite à … ; நாடு: Je viens du / de / d’ … .',
    'வேலை: Je suis + வேலை (article இல்லாமல்) ; முடிவில் Enchanté(e).'
  ],
  conversationTips: [
    { fr: 'Bonjour, je m’appelle Arun. Je suis nouveau ici.', ta: 'புதிய இடத்தில் (வேலை, வகுப்பு) அறிமுகம் செய்துகொள்ள.' },
    { fr: 'Pardon, vous pouvez répéter votre nom ?', ta: 'பெயர் புரியவில்லை என்றால் மரியாதையாகக் கேட்க.' },
    { fr: 'Ça s’écrit comment ?', ta: 'பெயரின் எழுத்துக்களைக் கேட்க (பாடம் A1-1 எழுத்துக்கள்).' }
  ]
};

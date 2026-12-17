// Leçon A2-39 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் மரியாதை "வேண்டும்" என்பதற்குப் பதில் "கிடைக்குமா?", "தர முடியுமா?" என்று கேள்வியாக்குவதால் காட்டப்படுகிறது. பிரெஞ்சில் வினையை நிபந்தனை வடிவுக்கு (conditionnel) மாற்றுவதால் மரியாதை வருகிறது: je veux → je voudrais. கடையில், அலுவலகத்தில் "je veux" சற்றுக் கடுமையாக ஒலிக்கிறது.',
    mistakes: [
      { wrong: 'Je veux un café. (கடையில்)', right: 'Je voudrais un café, s’il vous plaît.', why: 'மரியாதைக்கு conditionnel.' },
      { wrong: 'Pouvez-vous m’aider ? (மிக மரியாதை தேவையான இடத்தில்)', right: 'Pourriez-vous m’aider ?', why: 'pourriez = இன்னும் மென்மையான வடிவம்.' },
      { wrong: 'Tu devrais de te reposer.', right: 'Tu devrais te reposer.', why: 'devoir + நேரடியாக அடிப்படை வினை.' }
    ],
    tip: 'முடிவுகள் imparfait போலவே: -ais, -ais, -ait, -ions, -iez, -aient; அடிப்படை futur போலவே (voudr-, pourr-, devr-, aimer-).'
  },
  objectives: [
    'je voudrais, j’aimerais கொண்டு மரியாதையாக விருப்பம் சொல்லுதல்.',
    'pourriez-vous, est-ce que je pourrais கொண்டு மரியாதையாகக் கேட்டல்.',
    'tu devrais, vous devriez கொண்டு அறிவுரை கூறுதல்.'
  ],
  details: [
    {
      title: 'மரியாதையான விருப்பம்',
      ta: '"Je veux" (எனக்கு வேண்டும்) என்பது நேரடியானது; கடையில், உணவகத்தில், அலுவலகத்தில் அது சற்றுக் கடுமையாக ஒலிக்கலாம். அதற்குப் பதில் நிபந்தனை வடிவம் "Je voudrais" பயன்படுத்துங்கள்: "Je voudrais un thé, s’il vous plaît". ஒரு கனவை அல்லது ஆசையைச் சொல்ல "J’aimerais" (… செய்ய விரும்புகிறேன்): "J’aimerais visiter Paris". இரண்டும் பெயர்ச்சொல்லுடனோ அடிப்படை வினையுடனோ வரலாம். இது பிரான்சில் முதல் நாளிலிருந்தே தேவைப்படும் வடிவம்.'
    },
    {
      title: 'மரியாதையான கோரிக்கை',
      ta: 'ஒருவரிடம் உதவி கேட்க "Pouvez-vous … ?" சரி; ஆனால் "Pourriez-vous … ?" இன்னும் மென்மையானது, அலுவலகத்திலும் அந்நியரிடமும் சிறப்பாகப் பொருந்துகிறது: "Pourriez-vous répéter ?" (மீண்டும் சொல்ல முடியுமா?). அனுமதி கேட்க: "Est-ce que je pourrais … ?" (நான் … செய்யலாமா?). இந்த வடிவங்கள் தொலைபேசி அழைப்புகளிலும் மின்னஞ்சல்களிலும் மிக அதிகம். "s’il vous plaît" சேர்த்தால் மரியாதை முழுமையாகிறது.'
    },
    {
      title: 'அறிவுரை',
      ta: 'ஒருவருக்கு அறிவுரை சொல்ல devoir-இன் நிபந்தனை வடிவம்: "Tu devrais te reposer" (நீ ஓய்வெடுக்க வேண்டும் / ஓய்வெடுப்பது நல்லது). இது கட்டளையை விட மென்மையானது. மரியாதையாக: "Vous devriez consulter un médecin". நிபந்தனை வடிவத்தின் முடிவுகள் கடந்தகாலத் தொடர் வடிவத்தைப் (imparfait) போன்றவை; அடிப்பகுதி எதிர்கால வடிவத்தைப் (futur) போன்றது. முழு அட்டவணை விதிகள் பகுதியில் உள்ளது.'
    }
  ],
  rules: [
    { fr: 'vouloir → je voudrais · aimer → j’aimerais', ta: 'விருப்பம்' },
    { fr: 'pouvoir → Pourriez-vous… ? · Est-ce que je pourrais… ?', ta: 'கோரிக்கை, அனுமதி' },
    { fr: 'devoir → tu devrais · vous devriez + infinitif', ta: 'அறிவுரை' },
    { fr: 'terminaisons : -ais, -ais, -ait, -ions, -iez, -aient', ta: 'முடிவுகள்' }
  ],
  formation: [
    { pattern: 'Je voudrais + nom / infinitif + s’il vous plaît', ta: 'Je voudrais parler au directeur, s’il vous plaît.' },
    { pattern: 'Pourriez-vous + infinitif + complément ?', ta: 'Pourriez-vous m’envoyer le document ?' }
  ],
  examples: [
    { fr: 'Bonjour, je voudrais un pain, s’il vous plaît.', ta: 'வணக்கம், எனக்கு ஒரு ரொட்டி வேண்டும், தயவுசெய்து.' },
    { fr: 'Je voudrais prendre rendez-vous.', ta: 'சந்திப்பு நேரம் பதிவு செய்ய விரும்புகிறேன்.' },
    { fr: 'J’aimerais travailler dans un hôpital.', ta: 'மருத்துவமனையில் வேலை செய்ய விரும்புகிறேன்.' },
    { fr: 'Pourriez-vous parler plus lentement ?', ta: 'மெதுவாகப் பேச முடியுமா?' },
    { fr: 'Est-ce que je pourrais ouvrir la fenêtre ?', ta: 'சன்னலைத் திறக்கலாமா?' },
    { fr: 'Tu devrais te reposer un peu.', ta: 'நீ கொஞ்சம் ஓய்வெடுக்க வேண்டும்.' },
    { fr: 'Vous devriez apprendre à conduire.', ta: 'நீங்கள் கார் ஓட்டக் கற்றுக்கொள்வது நல்லது.' },
    { fr: 'Nous aimerions réserver une table pour quatre.', ta: 'நான்கு பேருக்கு ஒரு மேசை முன்பதிவு செய்ய விரும்புகிறோம்.' }
  ],
  comparison: {
    ta: 'நேரடி → மரியாதை.',
    items: [
      { fr: 'Je veux un café. → Je voudrais un café.', ta: 'வேண்டும் → வேண்டுமே, தயவுசெய்து' },
      { fr: 'Vous pouvez m’aider ? → Pourriez-vous m’aider ?', ta: 'முடியுமா? → முடியுமா, தயவுசெய்து?' },
      { fr: 'Repose-toi ! → Tu devrais te reposer.', ta: 'கட்டளை → அறிவுரை' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je ___ un thé, s’il vous plaît. (மரியாதை)', options: ['veux', 'voudrais', 'voulais'], answer: 1, explanation: 'மரியாதை → je voudrais.' },
      { type: 'choice', prompt: '___ -vous répéter ? (மிக மரியாதை)', options: ['Pourriez', 'Pouvez', 'Pourrez'], answer: 0, explanation: 'நிபந்தனை → Pourriez-vous.' },
      { type: 'choice', prompt: 'Tu ___ dormir plus. (அறிவுரை)', options: ['dois', 'devrais', 'devras'], answer: 1, explanation: 'அறிவுரை → tu devrais.' },
      { type: 'choice', prompt: 'J’ ___ visiter Rome. (ஆசை)', options: ['aime', 'aimerais', 'aimais'], answer: 1, explanation: 'ஆசை → j’aimerais.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Est-ce que je ___ m’asseoir ici ? (pouvoir)', answer: 'pourrais', explanation: 'சரியான வடிவம்: je + pourr + ais.' },
      { type: 'fill', prompt: 'Vous ___ consulter un médecin. (devoir)', answer: 'devriez', explanation: 'சரியான வடிவம்: vous + devr + iez.' },
      { type: 'fill', prompt: 'Nous ___ réserver une chambre. (aimer)', answer: 'aimerions', explanation: 'சரியான வடிவம்: nous + aimer + ions.' },
      { type: 'fill', prompt: 'Elle ___ parler au directeur. (vouloir)', answer: 'voudrait', explanation: 'சரியான வடிவம்: elle + voudr + ait.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Tu devrais de manger.', answer: 'Tu devrais manger.', explanation: 'devoir + நேரடியாக அடிப்படை வினை.' },
      { type: 'fix', prompt: 'Je voudrai un café, s’il vous plaît. (மரியாதை)', answer: 'Je voudrais un café, s’il vous plaît.', accept: ["Je voudrais un café, s'il vous plaît."], explanation: 'voudrai = எதிர்காலம்; voudrais = மரியாதை.' },
      { type: 'translate', prompt: 'மெதுவாகப் பேச முடியுமா? (மிக மரியாதை)', answer: 'Pourriez-vous parler plus lentement ?', explanation: 'Pourriez-vous + அடிப்படை வினை.' },
      { type: 'translate', prompt: 'சந்திப்பு நேரம் பதிவு செய்ய விரும்புகிறேன்.', answer: 'Je voudrais prendre rendez-vous.', accept: ['Je voudrais prendre un rendez-vous.', 'J’aimerais prendre rendez-vous.', "J'aimerais prendre rendez-vous."], explanation: 'je voudrais + அடிப்படை வினை.' }
    ]
  },
  summary: [
    'je voudrais, j’aimerais — மரியாதையான விருப்பம்.',
    'Pourriez-vous… ? Est-ce que je pourrais… ? — கோரிக்கை.',
    'tu devrais, vous devriez — அறிவுரை; முடிவுகள் -ais, -ait, -ions, -iez, -aient.'
  ],
  conversationTips: [
    { fr: 'Je voudrais des renseignements, s’il vous plaît.', ta: 'எனக்குச் சில தகவல்கள் வேண்டும், தயவுசெய்து.' },
    { fr: 'Pourriez-vous me rappeler plus tard ?', ta: 'பிறகு எனக்குத் திரும்பத் தொலைபேச முடியுமா?' },
    { fr: 'À votre place, je prendrais le train.', ta: 'உங்கள் இடத்தில் இருந்தால் நான் ரயிலில் போவேன்.' }
  ]
};

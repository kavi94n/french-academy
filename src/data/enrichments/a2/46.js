// Leçon A2-46 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தொழில்நுட்பச் சொற்கள் தமிழில் பெரும்பாலும் ஆங்கிலத்திலிருந்து கடன் பெறப்படுகின்றன. பிரெஞ்சில் பல சொற்களுக்குத் தனி வடிவங்கள் உள்ளன: télécharger (பதிவிறக்குதல்), enregistrer (சேமித்தல்), le mot de passe (கடவுச்சொல்), une appli (செயலி). Internet article இல்லாமல், பெரிய எழுத்தில்: "sur Internet".',
    mistakes: [
      { wrong: 'Je cherche sur l’Internet.', right: 'Je cherche sur Internet.', why: 'Internet article இல்லாமல்.' },
      { wrong: 'J’ai sauvé le fichier.', right: 'J’ai enregistré le fichier.', why: 'கோப்பைச் சேமித்தல் = enregistrer.' },
      { wrong: 'Mon ordinateur ne marche pas plus.', right: 'Mon ordinateur ne marche plus.', why: 'இனி வேலை செய்யவில்லை = ne … plus.' }
    ],
    tip: 'உங்கள் கைப்பேசியின் மொழியைப் பிரெஞ்சுக்கு மாற்றுங்கள்: அன்றாடம் தொழில்நுட்பச் சொற்களைக் கற்பீர்கள்.'
  },
  objectives: [
    'சாதனங்கள், இணையம், செயலிகள் பற்றிய சொற்களைப் பயன்படுத்துதல்.',
    'இணையச் செயல்களை (se connecter, télécharger, enregistrer, envoyer) விவரித்தல்.',
    'ஒரு தொழில்நுட்பச் சிக்கலைச் சொல்லி உதவி கேட்டல்; இணையப் பாதுகாப்புச் சொற்களை அறிதல்.'
  ],
  details: [
    {
      title: 'சாதனங்களும் இணையமும்',
      ta: 'கணினி, மடிக்கணினி, கைப்பேசி, அச்சுப்பொறி போன்ற அன்றாடச் சாதனங்களின் பிரெஞ்சுப் பெயர்கள் விதிகள் பகுதியில் உள்ளன. இணையம் என்ற சொல் பிரெஞ்சில் article இல்லாமல், பெரிய எழுத்தில் எழுதப்படுகிறது. செயலிக்குப் பேச்சில் ஒரு குறுகிய வடிவம் உண்டு. இன்று பிரான்ஸில் பல நிர்வாக நடைமுறைகள் இணையம் வழியாக மட்டுமே நடப்பதால், இந்தச் சொற்கள் அன்றாட வாழ்க்கைக்கு மிகவும் அவசியம்.'
    },
    {
      title: 'இணையச் செயல்கள்',
      ta: 'இணையத்தில் அடிக்கடி செய்யும் செயல்கள்: உள்நுழைதல், வெளியேறுதல், பதிவிறக்குதல், கோப்பைச் சேமித்தல், அனுப்புதல், இணைப்பைச் சொடுக்குதல், தேடுதல், கணக்கை உருவாக்குதல் (பிரெஞ்சு வினைகள் விதிகள் பகுதியில்). உள்நுழைதல் ஒரு பிரதிபலிப்பு வினை என்பதைக் கவனியுங்கள். இந்தச் செயல்களைப் பற்றிச் சொல்லும்போது பெரும்பாலும் கடந்த காலம் வருகிறது: படிவத்தைப் பதிவிறக்கினேன், மின்னஞ்சல் அனுப்பினேன் என்பது போல.'
    },
    {
      title: 'சிக்கல்களும் பாதுகாப்பும்',
      ta: 'சாதனம் வேலை செய்யவில்லை, திரை உறைந்துவிட்டது, இணைப்பு இல்லை போன்ற சிக்கல்களைச் சொல்லும் தொடர்கள் விதிகள் பகுதியில் உள்ளன. "செய்ய முடியவில்லை" என்பதற்குப் பயனுள்ள அமைப்பு: je n’arrive pas à + அடிப்படை வினை. கடவுச்சொல் மறந்தால் இணையதளத்தில் அதற்கான இணைப்பு இருக்கும். அறிமுகமில்லாத இணைப்புகளைச் சொடுக்காதீர்கள்; உங்கள் கடவுச்சொல்லையோ ரகசியக் குறியீட்டையோ யாருடனும் பகிராதீர்கள்.'
    }
  ],
  rules: [
    { fr: 'un ordinateur (portable) · un portable · une imprimante · Internet (sans article) · une appli', ta: 'சாதனங்கள்' },
    { fr: 'se connecter · se déconnecter · télécharger · enregistrer · envoyer · cliquer sur', ta: 'இணையச் செயல்கள்' },
    { fr: 'le mot de passe · l’identifiant · créer un compte', ta: 'கணக்கு' },
    { fr: '… ne marche plus · l’écran est bloqué · pas de connexion', ta: 'சிக்கல்கள்' }
  ],
  formation: [
    { pattern: 'J’ai + participe (téléchargé / enregistré / envoyé) + le fichier.', ta: 'J’ai envoyé le fichier par mail.' },
    { pattern: 'Je n’arrive pas à + infinitif.', ta: 'Je n’arrive pas à me connecter. உள்நுழைய முடியவில்லை.' }
  ],
  examples: [
    { fr: 'J’ai téléchargé le formulaire sur le site de la CAF.', ta: 'CAF இணையதளத்தில் படிவத்தைப் பதிவிறக்கினேன்.' },
    { fr: 'Je n’arrive pas à me connecter à mon compte.', ta: 'என் கணக்கில் உள்நுழைய முடியவில்லை.' },
    { fr: 'J’ai oublié mon mot de passe.', ta: 'என் கடவுச்சொல்லை மறந்துவிட்டேன்.' },
    { fr: 'Enregistre le document avant de fermer.', ta: 'மூடுவதற்கு முன் ஆவணத்தைச் சேமி.' },
    { fr: 'Le wifi ne marche plus depuis ce matin.', ta: 'இன்று காலையிலிருந்து இணைய இணைப்பு வேலை செய்யவில்லை.' },
    { fr: 'Tu peux m’envoyer le lien par SMS ?', ta: 'இணைப்பை எனக்குக் குறுஞ்செய்தியில் அனுப்ப முடியுமா?' },
    { fr: 'Je cherche des recettes tamoules sur Internet.', ta: 'இணையத்தில் தமிழ்ச் சமையல் குறிப்புகளைத் தேடுகிறேன்.' },
    { fr: 'Ne clique pas sur ce lien, c’est peut-être une arnaque.', ta: 'இந்த இணைப்பைச் சொடுக்காதே, இது மோசடியாக இருக்கலாம்.' }
  ],
  comparison: {
    ta: 'ஒத்த செயல்கள், வேறு சொற்கள்.',
    items: [
      { fr: 'télécharger / envoyer', ta: 'பதிவிறக்குதல் / அனுப்புதல்' },
      { fr: 'enregistrer / imprimer', ta: 'சேமித்தல் / அச்சிடுதல்' },
      { fr: 'se connecter / se déconnecter', ta: 'உள்நுழைதல் / வெளியேறுதல்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Le code secret pour un compte :', options: ['le mot de passe', 'le lien', 'l’écran'], answer: 0, explanation: 'கடவுச்சொல் = le mot de passe.' },
      { type: 'choice', prompt: 'Je cherche ___ Internet.', options: ['sur', 'sur l’', 'dans l’'], answer: 0, explanation: 'Internet article இல்லாமல்: sur Internet.' },
      { type: 'choice', prompt: 'Garder un fichier sur l’ordinateur =', options: ['enregistrer', 'supprimer', 'cliquer'], answer: 0, explanation: 'சேமித்தல் = enregistrer.' },
      { type: 'choice', prompt: 'Une application, en abrégé :', options: ['une appli', 'un app', 'une ap'], answer: 0, explanation: 'பேச்சில் une appli.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Je n’arrive pas à me ___ . (உள்நுழைதல்)', answer: 'connecter', explanation: 'உள்நுழைதல் = se connecter.' },
      { type: 'fill', prompt: 'J’ai ___ le formulaire. (télécharger)', answer: 'téléchargé', explanation: 'சரியான வடிவம்: passé composé: téléchargé.' },
      { type: 'fill', prompt: 'Mon ordinateur ne marche ___ . (இனி)', answer: 'plus', explanation: 'இனி இல்லை = ne … plus.' },
      { type: 'fill', prompt: 'Cliquez ___ le lien.', answer: 'sur', explanation: 'சரியான வடிவம்: cliquer sur.' }
    ],
    hard: [
      { type: 'fix', prompt: 'J’ai sauvé le document.', answer: 'J’ai enregistré le document.', explanation: 'சேமித்தல் = enregistrer.' },
      { type: 'fix', prompt: 'Je regarde des vidéos sur l’Internet.', answer: 'Je regarde des vidéos sur Internet.', explanation: 'Internet article இல்லாமல்.' },
      { type: 'translate', prompt: 'என் கடவுச்சொல்லை மறந்துவிட்டேன்.', answer: 'J’ai oublié mon mot de passe.', accept: ["J'ai oublié mon mot de passe."], explanation: 'சரியான வடிவம்: oublier → oublié.' },
      { type: 'translate', prompt: 'என் கணக்கில் உள்நுழைய முடியவில்லை.', answer: 'Je n’arrive pas à me connecter à mon compte.', accept: ["Je n'arrive pas à me connecter à mon compte."], explanation: 'சரியான வடிவம்: ne pas arriver à + se connecter.' }
    ]
  },
  summary: [
    'ordinateur, portable, imprimante, Internet (article இல்லாமல்), appli, wifi.',
    'se connecter, télécharger, enregistrer, envoyer, cliquer sur.',
    'mot de passe, identifiant ; ne marche plus ; je n’arrive pas à…'
  ],
  conversationTips: [
    { fr: 'Tu peux m’aider avec cette appli ?', ta: 'இந்தச் செயலியில் உதவ முடியுமா?' },
    { fr: 'Quel est le code wifi ?', ta: 'இணைய இணைப்பின் கடவுச்சொல் என்ன?' },
    { fr: 'Ma batterie est vide.', ta: 'என் கைப்பேசியின் மின்கலம் தீர்ந்துவிட்டது.' }
  ]
};

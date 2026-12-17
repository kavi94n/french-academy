// Leçon A2-40 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "வேண்டும்", "முடியும்", "விரும்பு" ஆகியவை வினையுடன் விகுதியாகச் சேர்கின்றன: போக வேண்டியிருந்தது, வர முடியவில்லை. பிரெஞ்சில் devoir, pouvoir, vouloir தனி வினைகள்; அவை எல்லாக் காலங்களிலும் மாறுகின்றன, பின்னால் அடிப்படை வினை மாற்றமின்றி வருகிறது. devoir-க்கு "அநேகமாக" என்ற இரண்டாவது பொருளும் உண்டு.',
    mistakes: [
      { wrong: 'J’ai dois partir.', right: 'J’ai dû partir.', why: 'passé composé → dû.' },
      { wrong: 'Je n’ai pas pouvu venir.', right: 'Je n’ai pas pu venir.', why: 'pouvoir → pu.' },
      { wrong: 'Demain je pourrais venir. (உறுதியான எதிர்காலம்)', right: 'Demain je pourrai venir.', why: 'pourrai = எதிர்காலம்; pourrais = நிபந்தனை.' }
    ],
    tip: 'dû-வில் உள்ள ^ குறி du (de + le) உடன் குழப்பம் தவிர்க்கிறது; பெண்பாலில் குறி இல்லை: due.'
  },
  objectives: [
    'devoir, pouvoir, vouloir ஆகியவற்றின் passé composé, imparfait வடிவங்களைப் பயன்படுத்துதல்.',
    'futur, conditionnel வடிவங்களை வேறுபடுத்துதல் (je pourrai ↔ je pourrais).',
    'devoir-இன் இரண்டு பொருள்களைப் புரிந்துகொள்ளுதல்: கட்டாயம், அநேகமாக.'
  ],
  details: [
    {
      title: 'கடந்த காலம்',
      ta: 'passé composé ஒரு முடிந்த நிகழ்வைச் சொல்கிறது: "J’ai dû partir" (கிளம்ப வேண்டியிருந்தது), "Je n’ai pas pu venir" (வர முடியவில்லை), "Il a voulu m’aider" (உதவ முயன்றான்). imparfait ஒரு நீண்ட நிலையை அல்லது பின்னணியைச் சொல்கிறது: "Je devais travailler tous les samedis", "Quand j’étais petit, je voulais devenir pilote". இரண்டு காலங்களின் வேறுபாட்டை பாடம் A2-21-இல் கற்றோம்; இங்கே அது இந்த மூன்று வினைகளுக்குப் பொருந்துகிறது.'
    },
    {
      title: 'எதிர்காலமும் நிபந்தனையும்',
      ta: 'இந்த மூன்று வினைகளும் எதிர்காலத்தில் ஒழுங்கற்ற அடிப்பகுதி எடுக்கின்றன: devr-, pourr-, voudr-. எதிர்கால முடிவுகளுடன்: "je pourrai" (என்னால் முடியும், உறுதி). நிபந்தனை முடிவுகளுடன்: "je pourrais" (முடியலாம், மென்மை). இரண்டும் ஒலியில் மிக நெருக்கமானவை, எழுத்தில் ஒரே s வேறுபாடு. உறுதியான திட்டத்துக்கு எதிர்காலம், மரியாதைக்கும் அறிவுரைக்கும் நிபந்தனை (பாடம் A2-39).'
    },
    {
      title: 'devoir: இரண்டு பொருள்கள்',
      ta: 'devoir பொதுவாகக் கட்டாயத்தைக் குறிக்கிறது: "Je dois travailler demain" (நாளை வேலை செய்ய வேண்டும்). ஆனால் ஒரு ஊகத்தையும் குறிக்கலாம், தமிழ் "-ஆக இருக்கும்", "போலிருக்கிறது" போல: "Il doit être malade" (அவனுக்கு உடம்பு சரியில்லை போலிருக்கிறது), "Elle a dû oublier" (அவள் மறந்திருக்க வேண்டும்). சூழலே பொருளைத் தீர்மானிக்கிறது. இந்த இரண்டாவது பொருள் அன்றாடப் பேச்சில் மிக அதிகம்.'
    }
  ],
  rules: [
    { fr: 'passé composé : j’ai dû · j’ai pu · j’ai voulu', ta: 'முடிந்த நிகழ்வு' },
    { fr: 'imparfait : je devais · je pouvais · je voulais', ta: 'பின்னணி, பழக்கம்' },
    { fr: 'futur : je devrai · je pourrai · je voudrai ↔ conditionnel : je devrais · je pourrais · je voudrais', ta: 'எதிர்காலம் ↔ நிபந்தனை' },
    { fr: 'devoir = obligation (Je dois partir) ou probabilité (Il doit être fatigué)', ta: 'இரண்டு பொருள்கள்' }
  ],
  formation: [
    { pattern: 'sujet + avoir + dû / pu / voulu + infinitif', ta: 'Nous avons dû attendre une heure.' },
    { pattern: 'sujet + devoir (présent) + être + adjectif → probabilité', ta: 'Tu dois être content !' }
  ],
  examples: [
    { fr: 'Hier, j’ai dû partir tôt du travail.', ta: 'நேற்று வேலையிலிருந்து சீக்கிரம் கிளம்ப வேண்டியிருந்தது.' },
    { fr: 'Désolé, je n’ai pas pu venir.', ta: 'மன்னிக்கவும், என்னால் வர முடியவில்லை.' },
    { fr: 'Quand j’étais petit, je voulais devenir médecin.', ta: 'சிறுவனாக இருந்தபோது மருத்துவர் ஆக விரும்பினேன்.' },
    { fr: 'Au Sri Lanka, je devais marcher deux kilomètres pour aller à l’école.', ta: 'இலங்கையில் பள்ளிக்குப் போக இரண்டு கிலோமீட்டர் நடக்க வேண்டியிருந்தது.' },
    { fr: 'Tu pourras m’aider samedi ?', ta: 'சனிக்கிழமை எனக்கு உதவ முடியுமா?' },
    { fr: 'Je pourrais venir plus tard, si tu veux.', ta: 'நீ விரும்பினால் நான் பிறகு வரலாம்.' },
    { fr: 'Il ne répond pas ; il doit dormir.', ta: 'அவன் பதில் சொல்லவில்லை; தூங்கிக்கொண்டிருப்பான் போலிருக்கிறது.' },
    { fr: 'Elle a dû oublier le rendez-vous.', ta: 'அவள் சந்திப்பை மறந்திருக்க வேண்டும்.' }
  ],
  comparison: {
    ta: 'ஒரே வினை, பல காலங்கள்.',
    items: [
      { fr: 'Je peux → j’ai pu → je pouvais', ta: 'முடியும் → முடிந்தது → முடிந்துவந்தது' },
      { fr: 'Je pourrai demain.', ta: 'நாளை முடியும் (உறுதி)' },
      { fr: 'Je pourrais demain.', ta: 'நாளை முடியலாம் (மென்மை)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Hier, j’ai ___ travailler tard. (devoir)', options: ['dû', 'du', 'devé'], answer: 0, explanation: 'சரியான வடிவம்: devoir → dû.' },
      { type: 'choice', prompt: 'Je n’ai pas ___ venir. (pouvoir)', options: ['pouvu', 'pu', 'peut'], answer: 1, explanation: 'சரியான வடிவம்: pouvoir → pu.' },
      { type: 'choice', prompt: 'Petit, je ___ être pilote. (vouloir, imparfait)', options: ['voulais', 'ai voulu', 'voudrai'], answer: 0, explanation: 'பின்னணி → imparfait.' },
      { type: 'choice', prompt: 'Il ne répond pas ; il ___ être occupé. (அநேகமாக)', options: ['doit', 'peut', 'veut'], answer: 0, explanation: 'ஊகம் → devoir.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Demain, je ___ venir. (pouvoir, futur)', answer: 'pourrai', explanation: 'எதிர்காலம் → pourrai.' },
      { type: 'fill', prompt: 'Nous avons ___ attendre une heure. (devoir)', answer: 'dû', explanation: 'சரியான வடிவம்: passé composé → dû.' },
      { type: 'fill', prompt: 'Elle a ___ m’aider, mais elle n’a pas pu. (vouloir)', answer: 'voulu', explanation: 'சரியான வடிவம்: vouloir → voulu.' },
      { type: 'fill', prompt: 'Vous ___ partir maintenant. (devoir, futur)', answer: 'devrez', explanation: 'சரியான வடிவம்: devr + ez.' }
    ],
    hard: [
      { type: 'fix', prompt: 'J’ai pouvu finir.', answer: 'J’ai pu finir.', accept: ["J'ai pu finir."], explanation: 'சரியான வடிவம்: pouvoir → pu.' },
      { type: 'fix', prompt: 'J’ai doit partir.', answer: 'J’ai dû partir.', accept: ["J'ai dû partir."], explanation: 'சரியான வடிவம்: passé composé → dû.' },
      { type: 'translate', prompt: 'மன்னிக்கவும், என்னால் வர முடியவில்லை.', answer: 'Désolé, je n’ai pas pu venir.', accept: ["Désolé, je n'ai pas pu venir.", 'Désolée, je n’ai pas pu venir.', "Désolée, je n'ai pas pu venir."], explanation: 'pouvoir passé composé எதிர்மறை (négation).' },
      { type: 'translate', prompt: 'அவள் மறந்திருக்க வேண்டும்.', answer: 'Elle a dû oublier.', explanation: 'ஊகம், கடந்த காலம் → a dû.' }
    ]
  },
  summary: [
    'j’ai dû / pu / voulu (முடிந்தது); je devais / pouvais / voulais (பின்னணி).',
    'je pourrai (எதிர்காலம்) ↔ je pourrais (நிபந்தனை).',
    'devoir = கட்டாயம் அல்லது ஊகம் (Il doit être malade).'
  ],
  conversationTips: [
    { fr: 'Tu as dû attendre longtemps ?', ta: 'நீண்ட நேரம் காத்திருக்க வேண்டியிருந்ததா?' },
    { fr: 'Tu dois être fatigué après le voyage.', ta: 'பயணத்துக்குப் பின் சோர்வாக இருப்பாய்.' },
    { fr: 'Je n’ai pas pu faire autrement.', ta: 'வேறு வழி இல்லாமல் போனது.' }
  ]
};

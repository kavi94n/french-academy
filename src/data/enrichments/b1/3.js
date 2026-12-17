// Leçon B1-3 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் எதிர்காலம் வினை விகுதியால் (போவேன், போவோம்) காட்டப்படுகிறது, "போகும்போது" போன்ற வினையெச்சங்களில் காலம் தெரிவதில்லை. பிரெஞ்சில் futur simple அடிப்படை வினையுடன் முடிவுகள் சேர்த்து அமைகிறது (parler → je parlerai); quand, dès que, lorsque-க்குப் பின் எதிர்கால நிகழ்வு எதிர்காலத்திலேயே வருகிறது, நிகழ்காலத்தில் அல்ல.',
    mistakes: [
      { wrong: 'Quand je suis en France, je visiterai Paris.', right: 'Quand je serai en France, je visiterai Paris.', why: 'quand + எதிர்கால நிகழ்வு → futur.' },
      { wrong: 'Je allerai.', right: 'J’irai.', why: 'aller → ir- (ஒழுங்கற்றது).' },
      { wrong: 'Si il pleuvra, je resterai.', right: 'S’il pleut, je resterai.', why: 'si-க்குப் பின் futur இல்லை; நிகழ்காலம்.' }
    ],
    tip: 'எதிர்கால முடிவுகள் avoir-இன் நிகழ்கால வடிவங்கள் போன்றவை: -ai, -as, -a, -ons, -ez, -ont.'
  },
  objectives: [
    'ஒழுங்கான வினைகளின் futur simple-ஐ அடிப்படை வினை + முடிவுகள் கொண்டு அமைத்தல்.',
    'முக்கிய ஒழுங்கற்ற அடிப்பகுதிகளை (ser-, aur-, ir-, fer-, viendr-, pourr-, devr-, voudr-, verr-) பயன்படுத்துதல்.',
    'quand / dès que + futur, si + நிகழ்காலம் + futur ஆகிய அமைப்புகளையும் futur proche உடனான வேறுபாட்டையும் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'அமைப்பு',
      ta: 'futur simple-இன் அடிப்பகுதி பெரும்பாலும் முழு அடிப்படை வினையே; அதனுடன் ஆறு முடிவுகள் சேர்க்கப்படுகின்றன. -re இல் முடியும் வினைகள் இறுதி e-ஐ இழக்கின்றன: prendre → je prendrai. முடிவுகளை நினைவில் வைக்க எளிய வழி: அவை avoir-இன் நிகழ்கால வடிவங்கள் போன்றவை. எல்லா வடிவங்களிலும் r ஒலிக்கிறது; இது futur-இன் அடையாளம். பாடம் A2-31-இல் இந்தக் காலத்தை அறிமுகப்படுத்தினோம்; இங்கே அதன் பயன்களை ஆழமாகப் பார்க்கிறோம்.'
    },
    {
      title: 'ஒழுங்கற்ற அடிப்பகுதிகள்',
      ta: 'அதிகம் பயன்படும் சில வினைகளுக்குத் தனி அடிப்பகுதி உள்ளது, முடிவுகள் மட்டும் அதே: இருத்தல், வைத்திருத்தல், போதல், செய்தல், வருதல், முடிதல், வேண்டுதல், விரும்புதல், பார்த்தல், அனுப்புதல் (பட்டியல் விதிகள் பகுதியில்). "il faut" → "il faudra", "il pleut" → "il pleuvra". இதே அடிப்பகுதிகள் நிபந்தனை வடிவத்திலும் (பாடம் B1-6) பயன்படுவதால், இப்போது நன்றாக மனப்பாடம் செய்வது இரட்டைப் பயன் தருகிறது.'
    },
    {
      title: 'quand, si, futur proche',
      ta: 'தமிழில் "பிரான்சுக்குப் போகும்போது" என்பதில் காலம் தெரியாது; பிரெஞ்சில் "quand", "dès que", "lorsque" ஆகியவற்றுக்குப் பின் எதிர்கால நிகழ்வு எதிர்காலத்திலேயே வருகிறது: "Quand je serai en France, je visiterai Paris". ஆனால் "si"-க்குப் பின் ஒருபோதும் futur இல்லை: "S’il pleut, je resterai". futur proche (aller + அடிப்படை வினை, பாடம் A1-49) உடனடித் திட்டத்துக்கு; futur simple தொலைவான, பொதுவான, அல்லது உறுதிமொழிக்கு: "Un jour, je parlerai couramment".'
    }
  ],
  rules: [
    { fr: 'infinitif + -ai, -as, -a, -ons, -ez, -ont · prendre → je prendrai', ta: 'அமைப்பு' },
    { fr: 'être → ser- · avoir → aur- · aller → ir- · faire → fer- · venir → viendr- · pouvoir → pourr-', ta: 'ஒழுங்கற்றவை 1' },
    { fr: 'devoir → devr- · vouloir → voudr- · voir → verr- · envoyer → enverr- · il faut → il faudra', ta: 'ஒழுங்கற்றவை 2' },
    { fr: 'quand / dès que / lorsque + futur · si + présent, futur', ta: 'இணைப்புகள்' }
  ],
  formation: [
    { pattern: 'Quand + sujet + futur, sujet + futur', ta: 'Quand tu auras dix-huit ans, tu pourras voter.' },
    { pattern: 'Si + sujet + présent, sujet + futur', ta: 'Si tu travailles bien, tu réussiras.' }
  ],
  examples: [
    { fr: 'Un jour, je parlerai couramment français.', ta: 'ஒரு நாள் நான் சரளமாகப் பிரெஞ்சு பேசுவேன்.' },
    { fr: 'Nous serons prêts à huit heures.', ta: 'நாங்கள் எட்டு மணிக்குத் தயாராக இருப்போம்.' },
    { fr: 'Tu auras le temps demain ?', ta: 'நாளை உனக்கு நேரம் இருக்குமா?' },
    { fr: 'Ils iront en France l’année prochaine.', ta: 'அடுத்த ஆண்டு அவர்கள் பிரான்சுக்குப் போவார்கள்.' },
    { fr: 'Quand je serai à Paris, je visiterai le Louvre.', ta: 'பாரிஸில் இருக்கும்போது லூவ்ரைப் பார்ப்பேன்.' },
    { fr: 'Dès que j’arriverai, je t’appellerai.', ta: 'வந்தவுடன் உன்னை அழைப்பேன்.' },
    { fr: 'S’il fait beau, nous irons à la plage.', ta: 'வானிலை நன்றாக இருந்தால் கடற்கரைக்குப் போவோம்.' },
    { fr: 'Il faudra renouveler ton passeport.', ta: 'உன் கடவுச்சீட்டைப் புதுப்பிக்க வேண்டியிருக்கும்.' }
  ],
  comparison: {
    ta: 'futur proche ↔ futur simple.',
    items: [
      { fr: 'Je vais partir dans cinq minutes.', ta: 'உடனடித் திட்டம் → futur proche' },
      { fr: 'Je partirai dans cinq ans.', ta: 'தொலைவான எதிர்காலம் → futur simple' },
      { fr: 'Je te promets que je viendrai.', ta: 'உறுதிமொழி → futur simple' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Demain, je ___ mes parents. (appeler)', options: ['appellerai', 'appelerai', 'appelle'], answer: 0, explanation: 'appeler → appeller- (l இரட்டிப்பு).' },
      { type: 'choice', prompt: 'Nous ___ en vacances en août. (aller)', options: ['allerons', 'irons', 'allons aller'], answer: 1, explanation: 'சரியான வடிவம்: aller → ir-.' },
      { type: 'choice', prompt: 'Quand tu ___ grand, tu comprendras.', options: ['es', 'seras', 'étais'], answer: 1, explanation: 'quand + எதிர்கால நிகழ்வு → futur.' },
      { type: 'choice', prompt: 'S’il ___ , je resterai à la maison.', options: ['pleut', 'pleuvra', 'pleuvrait'], answer: 0, explanation: 'si + நிகழ்காலம்.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Vous ___ le temps ce soir ? (avoir)', answer: 'aurez', explanation: 'சரியான வடிவம்: avoir → aur- + ez.' },
      { type: 'fill', prompt: 'Elle ___ ses devoirs plus tard. (faire)', answer: 'fera', explanation: 'சரியான வடிவம்: faire → fer- + a.' },
      { type: 'fill', prompt: 'Dès que je ___ , je t’écrirai. (arriver)', answer: 'arriverai', explanation: 'சரியான வடிவம்: dès que + futur.' },
      { type: 'fill', prompt: 'Ils ___ nous voir dimanche. (venir)', answer: 'viendront', explanation: 'சரியான வடிவம்: venir → viendr- + ont.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Quand j’ai le temps, je t’aiderai.', answer: 'Quand j’aurai le temps, je t’aiderai.', accept: ["Quand j'aurai le temps, je t'aiderai."], explanation: 'quand + எதிர்கால நிகழ்வு → futur.' },
      { type: 'fix', prompt: 'Si tu viendras, on mangera ensemble.', answer: 'Si tu viens, on mangera ensemble.', explanation: 'si-க்குப் பின் futur இல்லை.' },
      { type: 'translate', prompt: 'வந்தவுடன் உன்னை அழைப்பேன்.', answer: 'Dès que j’arriverai, je t’appellerai.', accept: ["Dès que j'arriverai, je t'appellerai."], explanation: 'சரியான வடிவம்: dès que + futur.' },
      { type: 'translate', prompt: 'ஒரு நாள் நான் சரளமாகப் பிரெஞ்சு பேசுவேன்.', answer: 'Un jour, je parlerai couramment français.', accept: ['Un jour, je parlerai français couramment.'], explanation: 'தொலைவான எதிர்காலம் → futur simple.' }
    ]
  },
  summary: [
    'அடிப்படை வினை + -ai, -as, -a, -ons, -ez, -ont ; -re → e இல்லை.',
    'ser-, aur-, ir-, fer-, viendr-, pourr-, devr-, voudr-, verr- ; il faudra.',
    'quand / dès que + futur ; si + நிகழ்காலம் ; உடனடி → futur proche.'
  ],
  conversationTips: [
    { fr: 'On verra !', ta: 'பார்க்கலாம்!' },
    { fr: 'Je te dirai.', ta: 'உனக்குச் சொல்கிறேன் (பிறகு).' },
    { fr: 'Ça ira, ne t’inquiète pas.', ta: 'சரியாகிவிடும், கவலைப்படாதே.' }
  ]
};

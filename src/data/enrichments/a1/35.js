// Leçon A1-35 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "போ", "வா" ஆகியவற்றுடன் இடம் "-க்கு", "-இலிருந்து" என்ற உருபுகளால் காட்டப்படுகிறது. பிரெஞ்சில் aller-உடன் à (அல்லது au, aux, en), venir-உடன் de (அல்லது du, des) வருகின்றன. மேலும் இவ்விரண்டு வினைகளும் ஒழுங்கற்றவை; -er விதியைப் பின்பற்றுவதில்லை.',
    mistakes: [
      { wrong: 'J’alle au marché.', right: 'Je vais au marché.', why: 'aller ஒழுங்கற்ற வினை: je vais.' },
      { wrong: 'Je viens à Chennai.', right: 'Je viens de Chennai.', why: 'வரும் இடத்துக்கு de.' },
      { wrong: 'Ils allent à l’école.', right: 'Ils vont à l’école.', why: 'ils → vont.' }
    ],
    tip: '"Ça va ?" என்பதும் aller வினைதான்; அன்றாடம் கேட்கும் இந்தக் கேள்வி வினையை நினைவில் வைக்க உதவும்.'
  },
  objectives: [
    'aller (போதல்), venir (வருதல்) ஆகிய ஒழுங்கற்ற வினைகளை நிகழ்காலத்தில் இணைத்தல்.',
    'aller-உடன் à, au, aux, en ; venir-உடன் de, du, des பயன்படுத்துதல்.',
    'அன்றாட இயக்கங்களைச் சொல்லுதல் (Je vais au travail, Je viens du marché).'
  ],
  details: [
    {
      title: 'aller: போதல்',
      ta: 'aller என்ற வினை -er-இல் முடிந்தாலும் parler போல இணைவதில்லை; ஒவ்வொரு ஆளுக்கும் வடிவம் தனியாக மாறுகிறது (முழு அட்டவணை விதிகள் பகுதியில்). செல்லும் இடத்தைக் காட்ட à என்ற முன்னிடைச்சொல் (préposition) தேவை; இது தமிழின் "-க்கு" உருபுக்கு இணையானது: "Je vais à Paris". à-வுக்குப் பின் ஆண்பால் article வந்தால் இரண்டும் சேர்ந்து au ஆகிறது, பன்மையில் aux ஆகிறது (பாடம் A1-16). பெண்பால் நாட்டுக்கு en பயன்படுகிறது.'
    },
    {
      title: 'venir: வருதல்',
      ta: 'venir வினையும் ஒழுங்கற்றது; அதன் வடிவங்களை aller-உடன் சேர்த்து ஒப்பிட்டுப் படியுங்கள். வரும் இடத்தைக் காட்ட de தேவை; இது தமிழின் "-இலிருந்து" உருபுக்கு இணையானது: "Je viens de Chennai". de-வுக்குப் பின் ஆண்பால் article வந்தால் du, பன்மையில் des ஆகிறது. "Tu viens ?" என்ற கேள்வி "என்னுடன் வருகிறாயா?" என்ற பொருளிலும் பேச்சில் அடிக்கடி கேட்கப்படுகிறது.'
    },
    {
      title: 'அன்றாடப் பயன்பாடு',
      ta: 'aller உடல்நலத்தைச் சொல்லவும் பயன்படுகிறது: "Ça va ?", "Je vais bien". அடுத்த பாடங்களில் aller + வினை அடிப்படை வடிவம் "போகிறேன்" என்ற எதிர்காலத்தைத் தரும் (Je vais manger, பாடம் A1-41). venir de + வினை "இப்போதுதான் செய்தேன்" என்று பொருள் தரும்; இது பின்னர் வரும்.'
    }
  ],
  rules: [
    { fr: 'aller : je vais, tu vas, il va, nous allons, vous allez, ils vont', ta: 'போதல் — ஒழுங்கற்றது' },
    { fr: 'venir : je viens, tu viens, il vient, nous venons, vous venez, ils viennent', ta: 'வருதல் — ஒழுங்கற்றது' },
    { fr: 'aller à / au / aux / en + lieu', ta: 'செல்லும் இடம்' },
    { fr: 'venir de / du / des / d’ + lieu', ta: 'வரும் இடம்' }
  ],
  formation: [
    { pattern: 'sujet + aller + à / au / aux / en + lieu', ta: 'Nous allons au marché.' },
    { pattern: 'sujet + venir + de / du / des + lieu', ta: 'Elle vient de la gare.' },
    { pattern: 'Où + aller + sujet ? / D’où + venir + sujet ?', ta: 'கேள்வி → Où vas-tu ? D’où viens-tu ?' }
  ],
  examples: [
    { fr: 'Je vais au travail en métro.', ta: 'நான் மெட்ரோவில் வேலைக்குப் போகிறேன்.' },
    { fr: 'Les enfants vont à l’école à pied.', ta: 'குழந்தைகள் நடந்து பள்ளிக்குப் போகிறார்கள்.' },
    { fr: 'Nous allons en Inde cet été.', ta: 'இந்தக் கோடையில் நாங்கள் இந்தியாவுக்குப் போகிறோம்.' },
    { fr: 'Vous allez où ?', ta: 'நீங்கள் எங்கே போகிறீர்கள்?' },
    { fr: 'Je viens de Jaffna.', ta: 'நான் யாழ்ப்பாணத்திலிருந்து வருகிறேன்.' },
    { fr: 'Elle vient du supermarché.', ta: 'அவள் பல்பொருள் அங்காடியிலிருந்து வருகிறாள்.' },
    { fr: 'Ils viennent à la fête samedi.', ta: 'அவர்கள் சனிக்கிழமை விருந்துக்கு வருகிறார்கள்.' },
    { fr: 'Tu viens avec moi ?', ta: 'நீ என்னுடன் வருகிறாயா?' }
  ],
  comparison: {
    ta: 'aller = இங்கிருந்து வேறு இடத்துக்கு (à); venir = வேறு இடத்திலிருந்து இங்கே, அல்லது பேசுபவருடன் சேர்ந்து (de / avec).',
    items: [
      { fr: 'Je vais à Paris.', ta: 'நான் பாரிஸுக்குப் போகிறேன்' },
      { fr: 'Je viens de Paris.', ta: 'நான் பாரிஸிலிருந்து வருகிறேன்' },
      { fr: 'Tu viens à la fête ?', ta: 'விருந்துக்கு (நாங்கள் இருக்கும் இடத்துக்கு) வருகிறாயா?' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je ___ au marché.', options: ['vais', 'va', 'alle'], answer: 0, explanation: 'aller ஒழுங்கற்றது; நான் → je vais.' },
      { type: 'choice', prompt: 'Nous ___ de Lyon.', options: ['venons', 'viennent', 'venez'], answer: 0, explanation: 'venir; நாங்கள் → nous venons.' },
      { type: 'choice', prompt: 'Ils ___ à l’école.', options: ['allent', 'vont', 'vais'], answer: 1, explanation: 'aller; அவர்கள் → ils vont.' },
      { type: 'choice', prompt: 'Elle vient ___ bureau.', options: ['du', 'au', 'de le'], answer: 0, explanation: 'வரும் இடம் → de ; de + le இணைந்து du: du bureau.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Vous ___ bien ? (aller)', answer: 'allez', explanation: 'aller; நீங்கள் → vous allez.' },
      { type: 'fill', prompt: 'Tu ___ avec nous ? (venir)', answer: 'viens', explanation: 'venir; நீ → tu viens.' },
      { type: 'fill', prompt: 'Elles ___ du Canada. (venir)', answer: 'viennent', explanation: 'venir; அவர்கள் (பெண்கள்) → elles viennent.' },
      { type: 'fill', prompt: 'Nous allons ___ France.', answer: 'en', explanation: 'பெண்பால் நாடு → en France.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je viens à Chennai.', answer: 'Je viens de Chennai.', explanation: 'வரும் இடம் → de.' },
      { type: 'fix', prompt: 'Nous venez du travail.', answer: 'Nous venons du travail.', explanation: 'நாங்கள் என்ற எழுவாய்க்கு (sujet) → venons.' },
      { type: 'translate', prompt: 'நான் வேலைக்குப் போகிறேன்.', answer: 'Je vais au travail.', explanation: 'செல்லும் இடம் → à ; à + le இணைந்து au: au travail.' },
      { type: 'translate', prompt: 'அவர்கள் கனடாவிலிருந்து வருகிறார்கள்.', answer: 'Ils viennent du Canada.', accept: ['Elles viennent du Canada.'], explanation: 'அவர்கள் → ils viennent ; de + le இணைந்து du: du Canada.' }
    ]
  },
  summary: [
    'aller: vais, vas, va, allons, allez, vont — செல்லும் இடத்துக்கு à / au / aux / en.',
    'venir: viens, viens, vient, venons, venez, viennent — வரும் இடத்துக்கு de / du / des.',
    'Ça va ? Je vais bien — aller உடல்நலத்துக்கும்.'
  ],
  conversationTips: [
    { fr: 'Tu vas où ce week-end ?', ta: 'நண்பரின் திட்டங்களைக் கேட்க.' },
    { fr: 'Vous venez d’où ?', ta: 'ஒருவரின் சொந்த ஊரைக் கேட்க.' },
    { fr: 'J’arrive ! Je viens !', ta: 'அழைக்கப்படும்போது: "வருகிறேன்!"' }
  ]
};

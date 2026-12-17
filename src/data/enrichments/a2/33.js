// Leçon A2-33 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் கடந்த காலம் எல்லா வினைகளுக்கும் ஒரே முறையில் அமைகிறது. பிரெஞ்சில் சுமார் பதினாறு இயக்க அல்லது நிலை மாற்ற வினைகளும், எல்லாப் பிரதிபலிப்பு வினைகளும் avoir-க்குப் பதிலாக être எடுக்கின்றன; அப்போது participe passé எழுவாயின் (sujet) பால், எண்ணுடன் இணக்கம் (accord) பெறுகிறது.',
    mistakes: [
      { wrong: 'J’ai allé à Paris.', right: 'Je suis allé(e) à Paris.', why: 'aller → être.' },
      { wrong: 'Elle est arrivé.', right: 'Elle est arrivée.', why: 'être உடன் பெண்பால் இணக்கம் (accord) → e.' },
      { wrong: 'Je me suis levé. (பெண் பேசும்போது)', right: 'Je me suis levée.', why: 'பெண் எழுவாய் (sujet) → e.' }
    ],
    tip: 'être எடுக்கும் வினைகளை ஒரு வீட்டின் படமாக நினையுங்கள்: பிறந்து, நுழைந்து, மாடி ஏறி, இறங்கி, வெளியேறி, இறக்கும் வரை.'
  },
  objectives: [
    'être எடுக்கும் இயக்க, நிலை மாற்ற வினைகளை அடையாளம் காணுதல்.',
    'participe passé-ஐ எழுவாயின் (sujet) பால், எண்ணுடன் இணக்கம் (accord) செய்தல்.',
    'பிரதிபலிப்பு வினைகளை passé composé-இல் பயன்படுத்துதல் (Je me suis levé).'
  ],
  details: [
    {
      title: 'être எடுக்கும் வினைகள்',
      ta: 'சுமார் பதினாறு வினைகள் இடம் மாறுதல் அல்லது நிலை மாற்றத்தைக் காட்டுகின்றன; அவை passé composé-இல் être எடுக்கின்றன. ஜோடிகளாக நினைவில் வைக்கலாம்: போதல் / வருதல், வந்தடைதல் / புறப்படுதல், நுழைதல் / வெளியேறுதல், ஏறுதல் / இறங்குதல், பிறத்தல் / இறத்தல், மேலும் தங்குதல், விழுதல், திரும்புதல், ஆதல், மீண்டும் வருதல், கடந்து போதல் (பிரெஞ்சு வடிவங்கள் விதிகள் பகுதியில்).'
    },
    {
      title: 'இணக்கம் (accord)',
      ta: 'être உடன் participe passé ஒரு பெயரடை (adjectif) போல எழுவாயுடன் இணக்கம் (accord) பெறுகிறது: பெண் எழுவாய்க்கு (sujet) e, பன்மைக்கு s, பெண்பால் பன்மைக்கு es. "Il est parti", "Elle est partie", "Ils sont partis", "Elles sont parties". பெரும்பாலும் இந்த மாற்றம் ஒலியில் கேட்பதில்லை; எழுத்தில் மட்டுமே தெரிகிறது. எனவே எழுதும்போது எழுவாய் யார் என்று எப்போதும் சரிபாருங்கள்; பெண் தன்னைப் பற்றி எழுதும்போது e சேர்க்க வேண்டும்.'
    },
    {
      title: 'பிரதிபலிப்பு வினைகள்',
      ta: 'எல்லாப் பிரதிபலிப்பு வினைகளும் (பாடம் A1-38) passé composé-இல் être எடுக்கின்றன; பிரதிபலிப்புச் சொல் துணை வினைக்கு (auxiliaire) முன் வருகிறது: "Je me suis réveillé à six heures", "Elle s’est habillée". எதிர்மறையில் (négation) ne பிரதிபலிப்புச் சொல்லுக்கு முன், pas துணை வினைக்குப் பின்: "Je ne me suis pas levé tôt". அன்றாட நிகழ்வுகளைக் கூறும்போது இந்த வடிவம் அடிக்கடி வருகிறது.'
    }
  ],
  rules: [
    { fr: 'aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, retourner, devenir, revenir, passer', ta: 'être எடுக்கும் வினைகள்' },
    { fr: 'être + participe passé + e / s / es (accord avec le sujet)', ta: 'இணக்கம் (accord)' },
    { fr: 'né · mort · venu · devenu · descendu (participes irréguliers)', ta: 'ஒழுங்கற்றவை' },
    { fr: 'se lever → je me suis levé(e) ; ne + me + suis + pas + levé', ta: 'பிரதிபலிப்பு வினைகள்' }
  ],
  formation: [
    { pattern: 'sujet + être + participe passé (+ accord)', ta: 'Nous sommes arrivés hier.' },
    { pattern: 'sujet + pronom réfléchi + être + participe passé', ta: 'Elles se sont couchées tard.' }
  ],
  examples: [
    { fr: 'Je suis né à Jaffna en 1990.', ta: 'நான் 1990-இல் யாழ்ப்பாணத்தில் பிறந்தேன்.' },
    { fr: 'Ma femme est arrivée en France l’année dernière.', ta: 'என் மனைவி கடந்த ஆண்டு பிரான்ஸுக்கு வந்தாள்.' },
    { fr: 'Nous sommes restés une semaine à Chennai.', ta: 'நாங்கள் சென்னையில் ஒரு வாரம் தங்கினோம்.' },
    { fr: 'Les enfants sont sortis jouer.', ta: 'குழந்தைகள் விளையாட வெளியே போனார்கள்.' },
    { fr: 'Elle est tombée dans l’escalier.', ta: 'அவள் படிக்கட்டில் விழுந்தாள்.' },
    { fr: 'Mon frère est devenu infirmier.', ta: 'என் சகோதரன் செவிலியர் ஆனான்.' },
    { fr: 'Ce matin, je me suis levée à cinq heures.', ta: 'இன்று காலை நான் (பெண்) ஐந்து மணிக்கு எழுந்தேன்.' },
    { fr: 'Tu es sorti hier soir ?', ta: 'நேற்று இரவு வெளியே போனாயா?' }
  ],
  comparison: {
    ta: 'avoir அல்லது être: வினையின் வகையைப் பொறுத்து.',
    items: [
      { fr: 'J’ai mangé.', ta: 'avoir — பெரும்பாலான வினைகள், இணக்கம் (accord) இல்லை' },
      { fr: 'Elle est partie.', ta: 'être — இயக்க வினை, பெண்பால் இணக்கம் (accord)' },
      { fr: 'Ils se sont levés.', ta: 'être — பிரதிபலிப்பு வினை, பன்மை இணக்கம் (accord)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je ___ allé au marché.', options: ['ai', 'suis', 'es'], answer: 1, explanation: 'aller → être ; நான் → suis.' },
      { type: 'choice', prompt: 'Elle est ___ hier. (arriver)', options: ['arrivé', 'arrivée', 'arrivés'], answer: 1, explanation: 'பெண் எழுவாய் (sujet) → e.' },
      { type: 'choice', prompt: 'Ils sont ___ à huit heures. (partir)', options: ['partis', 'parti', 'parties'], answer: 0, explanation: 'ஆண்பால் பன்மை → s.' },
      { type: 'choice', prompt: 'Nous ___ levés tôt.', options: ['avons', 'nous sommes', 'sommes nous'], answer: 1, explanation: 'பிரதிபலிப்பு வினை → nous nous sommes.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Ma mère est ___ en 1965. (naître)', answer: 'née', explanation: 'naître → né ; பெண் → née.' },
      { type: 'fill', prompt: 'Vous êtes ___ combien de temps ? (rester, ஆண்கள்)', answer: 'restés', explanation: 'ஆண்பால் பன்மை → restés.' },
      { type: 'fill', prompt: 'Elles se sont ___ à minuit. (se coucher)', answer: 'couchées', explanation: 'பெண்பால் பன்மை → es.' },
      { type: 'fill', prompt: 'Il est ___ médecin. (devenir)', answer: 'devenu', explanation: 'சரியான வடிவம்: devenir → devenu.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Nous avons arrivé à midi.', answer: 'Nous sommes arrivés à midi.', accept: ['Nous sommes arrivées à midi.'], explanation: 'arriver → être + இணக்கம் (accord).' },
      { type: 'fix', prompt: 'Elle s’est habillé vite.', answer: 'Elle s’est habillée vite.', explanation: 'பெண் எழுவாய் (sujet) → e.' },
      { type: 'translate', prompt: 'நான் யாழ்ப்பாணத்தில் பிறந்தேன். (ஆண்)', answer: 'Je suis né à Jaffna.', explanation: 'சரியான வடிவம்: naître → être + né.' },
      { type: 'translate', prompt: 'அவள் இன்று காலை புறப்பட்டாள்.', answer: 'Elle est partie ce matin.', explanation: 'partir → être + பெண்பால் e.' }
    ]
  },
  summary: [
    'இயக்க, நிலை மாற்ற வினைகள் (சுமார் 16) être எடுக்கின்றன.',
    'être உடன் இணக்கம் (accord): e (பெண்), s (பன்மை), es.',
    'பிரதிபலிப்பு வினைகள் எப்போதும் être: je me suis levé(e).'
  ],
  conversationTips: [
    { fr: 'Vous êtes arrivé quand en France ?', ta: 'பிரான்ஸுக்கு எப்போது வந்தீர்கள்? (அலுவலகக் கேள்வி)' },
    { fr: 'Je suis né(e) au Sri Lanka.', ta: 'நான் இலங்கையில் பிறந்தேன்.' },
    { fr: 'Tu t’es bien reposé ?', ta: 'நன்றாக ஓய்வெடுத்தாயா?' }
  ]
};

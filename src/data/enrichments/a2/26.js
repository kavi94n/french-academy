// Leçon A2-26 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் வினை எழுவாயின் (sujet) திணை, பால், எண்ணுக்கு ஏற்ப மாறுகிறது (வந்தான், வந்தாள், வந்தார்கள்) — பிரெஞ்சு être இணக்கமும் (accord) இதே கருத்துதான், ஆனால் எழுத்தில் மட்டுமே பெரும்பாலும் தெரிகிறது: il est venu, elle est venue, ils sont venus. on, nous, vous போன்ற சிறப்புச் சூழல்களில் இணக்கம் பொருளைப் பின்பற்றுகிறது.',
    mistakes: [
      { wrong: 'Mes sœurs sont venu.', right: 'Mes sœurs sont venues.', why: 'பெண்பால் பன்மை → es.' },
      { wrong: 'Madame, vous êtes arrivés ?', right: 'Madame, vous êtes arrivée ?', why: 'மரியாதை vous ஒரு பெண்ணைக் குறித்தால் → ée.' },
      { wrong: 'Elle a tombée.', right: 'Elle est tombée.', why: 'tomber → être ; avoir உடன் இணக்கம் (accord) இல்லை.' }
    ],
    tip: 'எழுதி முடித்ததும் ஒவ்வொரு "est / sont + participe" வடிவத்தையும் பார்த்து, எழுவாய் (sujet) யார் என்று கேட்டுக்கொள்ளுங்கள்.'
  },
  objectives: [
    'être உடன் participe passé-ஐ எழுவாயின் (sujet) பால், எண்ணுடன் இணக்கம் (accord) செய்தல்.',
    'nous, vous (மரியாதை), on ஆகியவற்றுடன் இணக்கத்தைச் (accord) சரியாகத் தேர்ந்தெடுத்தல்.',
    'avoir உடன் (பொதுவாக) இணக்கம் (accord) இல்லை என்பதை வேறுபடுத்துதல்.'
  ],
  details: [
    {
      title: 'அடிப்படை விதி',
      ta: 'பாடம் A2-33-இல் être எடுக்கும் வினைகளைக் கற்றோம். அவற்றுடன் participe passé ஒரு பெயரடை (adjectif) போல நடந்துகொள்கிறது: எழுவாய் (sujet) பெண் என்றால் e, பன்மை என்றால் s, பெண்பால் பன்மை என்றால் es சேர்கிறது. "Il est arrivé", "Elle est arrivée", "Ils sont arrivés", "Elles sont arrivées". ஆணும் பெண்ணும் கலந்த குழுவுக்கு ஆண்பால் பன்மை: "Ravi et Priya sont partis".'
    },
    {
      title: 'nous, vous, on',
      ta: 'nous, vous ஆகியவற்றுடன் இணக்கம் (accord) அவை உண்மையில் குறிக்கும் நபர்களைப் பின்பற்றுகிறது. பெண்கள் மட்டும் "nous" என்று சொன்னால் "Nous sommes arrivées". ஒரு பெண்ணிடம் மரியாதையாக vous சொன்னால் ஒருமைப் பெண்பால்: "Madame, vous êtes née où ?". பேச்சில் on "நாம்" என்று பொருள் தரும்போது பன்மை இணக்கம் ஏற்கப்படுகிறது: "On est partis tôt". எழுத்துத் தேர்வுகளில் இதைக் கவனியுங்கள்.'
    },
    {
      title: 'avoir உடன் வேறுபாடு',
      ta: 'avoir எடுக்கும் வினைகளில் participe passé பொதுவாக எழுவாயுடன் (sujet) இணக்கம் (accord) பெறுவதில்லை: "Elle a mangé", "Ils ont fini". (நேரடிப் பொருள் (COD) வினைக்கு முன் வந்தால் இணக்கம் உண்டு; அது B1 நிலையில் வரும்.) பிரதிபலிப்பு வினைகள் être எடுப்பதால் இணக்கம் பெறுகின்றன: "Elle s’est levée". இந்த மூன்று சூழல்களையும் வேறுபடுத்துவது A2 எழுத்துத் தேர்வில் முக்கியம்.'
    }
  ],
  rules: [
    { fr: 'être + participe passé + e (fém.) / s (plur.) / es (fém. plur.)', ta: 'இணக்க (accord) விதி' },
    { fr: 'groupe mixte → masculin pluriel : ils sont partis', ta: 'கலப்புக் குழு' },
    { fr: 'vous de politesse : accord avec la personne réelle (née, né)', ta: 'மரியாதை vous' },
    { fr: 'avoir + participe passé : pas d’accord avec le sujet', ta: 'avoir உடன் இணக்கம் (accord) இல்லை' }
  ],
  formation: [
    { pattern: 'sujet féminin + est + participe + e', ta: 'Ma mère est venue.' },
    { pattern: 'sujet pluriel + sont + participe + s / es', ta: 'Les filles sont rentrées.' }
  ],
  examples: [
    { fr: 'Ma sœur est née en 2001.', ta: 'என் சகோதரி 2001-இல் பிறந்தாள்.' },
    { fr: 'Mes parents sont venus nous voir.', ta: 'என் பெற்றோர் எங்களைப் பார்க்க வந்தார்கள்.' },
    { fr: 'Les filles sont rentrées tard.', ta: 'பெண்கள் தாமதமாக வீடு திரும்பினார்கள்.' },
    { fr: 'Ravi et Priya sont partis en vacances.', ta: 'ரவியும் பிரியாவும் விடுமுறைக்குப் புறப்பட்டார்கள்.' },
    { fr: 'Nous sommes restées à la maison.', ta: 'நாங்கள் (பெண்கள்) வீட்டிலேயே இருந்தோம்.' },
    { fr: 'Madame, vous êtes arrivée à quelle heure ?', ta: 'அம்மா, நீங்கள் எத்தனை மணிக்கு வந்தீர்கள்?' },
    { fr: 'Elle est tombée, mais elle a ri.', ta: 'அவள் விழுந்தாள், ஆனால் சிரித்தாள்.' },
    { fr: 'Ce matin, elles se sont levées à six heures.', ta: 'இன்று காலை அவர்கள் (பெண்கள்) ஆறு மணிக்கு எழுந்தார்கள்.' }
  ],
  comparison: {
    ta: 'ஒரே வினை, நான்கு எழுத்து வடிவங்கள், பெரும்பாலும் ஒரே ஒலி.',
    items: [
      { fr: 'il est parti / elle est partie', ta: 'அவன் புறப்பட்டான் / அவள் புறப்பட்டாள்' },
      { fr: 'ils sont partis / elles sont parties', ta: 'அவர்கள் புறப்பட்டார்கள் (ஆண் / பெண்)' },
      { fr: 'elle a mangé (avoir)', ta: 'அவள் சாப்பிட்டாள் — இணக்கம் (accord) இல்லை' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Ma mère est ___ hier. (venir)', options: ['venu', 'venue', 'venus'], answer: 1, explanation: 'பெண் எழுவாய் (sujet) → venue.' },
      { type: 'choice', prompt: 'Mes frères sont ___ . (partir)', options: ['parti', 'partis', 'parties'], answer: 1, explanation: 'ஆண்பால் பன்மை → partis.' },
      { type: 'choice', prompt: 'Elle a ___ une pomme. (manger)', options: ['mangé', 'mangée', 'mangés'], answer: 0, explanation: 'avoir → இணக்கம் (accord) இல்லை.' },
      { type: 'choice', prompt: 'Paul et Marie sont ___ . (arriver)', options: ['arrivées', 'arrivés', 'arrivé'], answer: 1, explanation: 'கலப்புக் குழு → ஆண்பால் பன்மை.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Les filles sont ___ au parc. (aller)', answer: 'allées', explanation: 'பெண்பால் பன்மை → allées.' },
      { type: 'fill', prompt: 'Elle s’est ___ tôt. (se coucher)', answer: 'couchée', explanation: 'பிரதிபலிப்பு → être → couchée.' },
      { type: 'fill', prompt: 'Madame, vous êtes ___ où ? (naître)', answer: 'née', explanation: 'மரியாதை vous, ஒரு பெண் → née.' },
      { type: 'fill', prompt: 'Ils ont ___ le travail. (finir)', answer: 'fini', explanation: 'avoir → இணக்கம் (accord) இல்லை.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Mes tantes sont arrivé hier.', answer: 'Mes tantes sont arrivées hier.', explanation: 'பெண்பால் பன்மை → es.' },
      { type: 'fix', prompt: 'Elle a tombée dans la rue.', answer: 'Elle est tombée dans la rue.', explanation: 'சரியான வடிவம்: tomber → être.' },
      { type: 'translate', prompt: 'என் சகோதரிகள் நேற்று வந்தார்கள்.', answer: 'Mes sœurs sont venues hier.', explanation: 'சரியான வடிவம்: venir → être + es.' },
      { type: 'translate', prompt: 'அவள் 1995-இல் பிறந்தாள்.', answer: 'Elle est née en 1995.', explanation: 'சரியான வடிவம்: naître → être + née.' }
    ]
  },
  summary: [
    'être + participe: பெண் → e, பன்மை → s, பெண்பால் பன்மை → es.',
    'கலப்புக் குழு → ஆண்பால் பன்மை ; மரியாதை vous → உண்மை நபருடன் இணக்கம் (accord).',
    'avoir உடன் பொதுவாக இணக்கம் (accord) இல்லை.'
  ],
  conversationTips: [
    { fr: 'Vous êtes bien arrivée ?', ta: 'நல்லபடியாக வந்து சேர்ந்தீர்களா? (பெண்ணிடம்)' },
    { fr: 'On est partis tard, désolé.', ta: 'தாமதமாகப் புறப்பட்டோம், மன்னிக்கவும்.' },
    { fr: 'Elle est déjà rentrée ?', ta: 'அவள் ஏற்கெனவே வீடு திரும்பிவிட்டாளா?' }
  ]
};

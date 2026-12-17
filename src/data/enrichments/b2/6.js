// Leçon B2-6 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "-ஆல்", "-கொண்டே", "-ஆல் (நிபந்தனை)" போன்ற வினையெச்ச விகுதிகள் ஒரே வேலையைச் செய்கின்றன: "நடந்துகொண்டே", "உழைத்தால்". பிரெஞ்சில் இவை அனைத்தும் ஒரே வடிவம்: en + -ant. கவனம்: gérondif-இன் எழுவாய் (sujet) முக்கிய வினையின் எழுவாயாகவே இருக்க வேண்டும்.',
    mistakes: [
      { wrong: 'en sachant pas', right: 'sans savoir', why: 'எதிர்மறைக்கு (négation) gérondif-க்குப் பதில் sans + infinitif இயல்பானது.' },
      { wrong: 'En entrant dans la salle, la lumière s’est éteinte.', right: 'Quand je suis entré dans la salle, la lumière s’est éteinte.', why: 'gérondif-இன் எழுவாய் (sujet) முக்கிய வினையின் எழுவாய்; விளக்கு நுழையவில்லை.' },
      { wrong: 'en faisons', right: 'en faisant', why: 'nous வடிவத்திலிருந்து -ons நீக்கி -ant.' }
    ],
    tip: '"tout en" ஒரே நேரத்தில் நடக்கும் முரண்பட்ட செயலை வலியுறுத்துகிறது: "Il sourit tout en étant triste".'
  },
  objectives: [
    'gérondif-ஐ அமைத்தல் (en + nous வடிவம் -ons → -ant; மூன்று ஒழுங்கற்றவை).',
    'அதன் பயன்களை வேறுபடுத்துதல்: ஒரே நேரம், வழிமுறை, நிபந்தனை, காரணம்; tout en கொண்டு எதிர்நிலை.',
    'எழுவாய் (sujet) ஒன்றே என்ற விதியை மதித்தலும் sans + infinitif உடன் ஒப்பிடுதலும்.'
  ],
  details: [
    {
      title: 'அமைப்பு',
      ta: 'இந்த வடிவத்தை அமைக்க, வினையின் "நாம்" நிகழ்கால வடிவத்தை எடுத்து, அதன் இறுதியில் உள்ள "-ons" என்பதை நீக்கி, "-ant" சேர்த்து, முன்னால் "en" வைக்க வேண்டும்: "nous parlons" என்பதிலிருந்து "en parlant". இந்த விதி கிட்டத்தட்ட எல்லா வினைகளுக்கும் பொருந்துகிறது. மூன்று வினைகள் மட்டுமே ஒழுங்கற்றவை: இருத்தல், உடைமை (possession), அறிதல் (வடிவங்கள் விதிகள் பகுதியில்). தற்சுட்டு வினைகளில் பதிலிடுபெயர் எழுவாய்க்கு (sujet) ஏற்ப மாறுகிறது. இந்த வடிவம் பால், எண்ணுக்கு ஏற்ப ஒருபோதும் மாறுவதில்லை.'
    },
    {
      title: 'பயன்கள்',
      ta: 'ஒரே வடிவம் பல பொருள்களைத் தருகிறது; சூழலே பொருளைத் தீர்மானிக்கிறது. முதலாவது, ஒரே நேரத்தில் நடக்கும் இரண்டு செயல்கள்: தொலைக்காட்சி பார்த்துக்கொண்டே சாப்பிடுதல். இரண்டாவது, ஒரு செயலைச் செய்யும் வழிமுறை: படிப்பதன் மூலம் கற்றல். மூன்றாவது, நிபந்தனை: இப்போது கிளம்பினால் நேரத்துக்குச் சேர்வாய். நான்காவது, காரணம்: விழுந்ததால் காயமடைதல். ஒரே நேரத்தில் நடக்கும் முரண்பாட்டை வலியுறுத்த முன்னால் "tout" சேர்க்கப்படுகிறது. உதாரணங்கள் பகுதியில் ஒவ்வொரு பயனுக்கும் ஒரு வாக்கியம் உள்ளது.'
    },
    {
      title: 'எழுவாய் (sujet) விதியும் எதிர்மறையும் (négation)',
      ta: 'Gérondif-இன் மறைந்த எழுவாய் (sujet) எப்போதும் முக்கிய வினையின் எழுவாய்தான். "En sortant, j’ai vu Paul" என்றால் வெளியே சென்றது நான். இரண்டு எழுவாய்கள் வேறுபட்டால் "quand" அல்லது "pendant que" கொண்டு முழு வாக்கியம் எழுத வேண்டும். எதிர்மறைப் (négation) பொருளுக்கு gérondif-ஐ விட "sans" அதன் பின் அடிப்படை வினை இயல்பானது: "Il est parti sans dire au revoir" (சொல்லாமல் கிளம்பினான்). இந்தத் தவறு தமிழ் பேசுபவர்களிடம் அடிக்கடி காணப்படுகிறது.'
    }
  ],
  rules: [
    { fr: 'en + radical de « nous » (‑ons) + ‑ant : nous prenons → en prenant', ta: 'அமைப்பு' },
    { fr: 'être → en étant · avoir → en ayant · savoir → en sachant', ta: 'ஒழுங்கற்றவை' },
    { fr: 'simultanéité · manière · condition · cause · tout en (opposition)', ta: 'பயன்கள்' },
    { fr: 'même sujet obligatoire ; négation → sans + infinitif', ta: 'எழுவாய் (sujet), எதிர்மறை (négation)' }
  ],
  formation: [
    { pattern: 'proposition principale + en + participe présent', ta: 'Elle chante en cuisinant.' },
    { pattern: 'En + participe présent, + sujet + futur (condition)', ta: 'En prenant le métro, tu gagneras du temps.' }
  ],
  examples: [
    { fr: 'Il lit le journal en prenant son café.', ta: 'காபி குடித்துக்கொண்டே அவன் செய்தித்தாள் படிக்கிறான்.' },
    { fr: 'C’est en forgeant qu’on devient forgeron.', ta: 'பழகப் பழகத்தான் கைவரும்.' },
    { fr: 'En travaillant régulièrement, tu progresseras vite.', ta: 'தொடர்ந்து உழைத்தால் விரைவில் முன்னேறுவாய்.' },
    { fr: 'Elle s’est blessée en tombant dans l’escalier.', ta: 'படிக்கட்டில் விழுந்ததில் அவள் காயமடைந்தாள்.' },
    { fr: 'En arrivant au bureau, j’ai vu le message.', ta: 'அலுவலகம் வந்தபோது செய்தியைப் பார்த்தேன்.' },
    { fr: 'Il travaille tout en suivant des cours du soir.', ta: 'மாலை வகுப்புகளுக்குச் சென்றுகொண்டே அவன் வேலையும் செய்கிறான்.' },
    { fr: 'En étant patient, on obtient de bons résultats.', ta: 'பொறுமையாக இருந்தால் நல்ல முடிவுகள் கிடைக்கும்.' },
    { fr: 'Il est parti sans dire au revoir.', ta: 'விடைபெறாமலேயே அவன் கிளம்பினான்.' }
  ],
  comparison: {
    ta: 'ஒரே வடிவம், வேறு பொருள்கள்.',
    items: [
      { fr: 'Il chante en marchant.', ta: 'ஒரே நேரம் (நடந்துகொண்டே)' },
      { fr: 'En marchant vite, tu arriveras.', ta: 'நிபந்தனை (வேகமாக நடந்தால்)' },
      { fr: 'Il a maigri en marchant tous les jours.', ta: 'வழிமுறை (நடப்பதன் மூலம்)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'nous faisons → en ___', options: ['faisant', 'fesant', 'faisons'], answer: 0, explanation: 'சரியான வடிவம்: fais- + ant → faisant.' },
      { type: 'choice', prompt: 'savoir → en ___', options: ['sachant', 'savant', 'saisant'], answer: 0, explanation: 'ஒழுங்கற்றது → sachant.' },
      { type: 'choice', prompt: 'Il mange ___ regardant la télé.', options: ['en', 'à', 'pour'], answer: 0, explanation: 'சரியான வடிவம்: gérondif → en.' },
      { type: 'choice', prompt: 'Il est parti ___ dire au revoir.', options: ['sans', 'en', 'avec'], answer: 0, explanation: 'எதிர்மறை (négation) → sans + infinitif.' }
    ],
    medium: [
      { type: 'fill', prompt: 'être → en ___', answer: 'étant', explanation: 'ஒழுங்கற்றது → étant.' },
      { type: 'fill', prompt: 'En ___ maintenant, tu arriveras à l’heure. (partir)', answer: 'partant', explanation: 'சரியான வடிவம்: nous partons → partant.' },
      { type: 'fill', prompt: 'Il travaille ___ en étudiant. (ஒரே நேரத்தில், வலியுறுத்தல்)', answer: 'tout', explanation: 'சரியான வடிவம்: tout en.' },
      { type: 'fill', prompt: 'Je me suis coupé en ___ des légumes. (couper)', answer: 'coupant', explanation: 'சரியான வடிவம்: nous coupons → coupant.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Il a réussi en travaillons beaucoup.', answer: 'Il a réussi en travaillant beaucoup.', explanation: 'சரியான வடிவம்: -ons → -ant.' },
      { type: 'fix', prompt: 'Il est sorti en ne fermant pas la porte.', answer: 'Il est sorti sans fermer la porte.', explanation: 'எதிர்மறை (négation) → sans + infinitif.' },
      { type: 'translate', prompt: 'காபி குடித்துக்கொண்டே அவன் செய்தித்தாள் படிக்கிறான்.', answer: 'Il lit le journal en prenant son café.', accept: ['Il lit le journal en buvant son café.'], explanation: 'சரியான வடிவம்: en prenant / en buvant.' },
      { type: 'translate', prompt: 'தொடர்ந்து உழைத்தால் விரைவில் முன்னேறுவாய்.', answer: 'En travaillant régulièrement, tu progresseras vite.', accept: ['En travaillant régulièrement, tu progresseras rapidement.'], explanation: 'நிபந்தனைப் பொருளில் gérondif.' }
    ]
  },
  summary: [
    'en + (nous -ons → -ant); étant, ayant, sachant.',
    'ஒரே நேரம், வழிமுறை, நிபந்தனை, காரணம்; tout en = முரண்பாடான ஒரே நேரம்.',
    'எழுவாய் (sujet) ஒன்றாக இருக்க வேண்டும்; எதிர்மறை (négation) → sans + infinitif.'
  ],
  conversationTips: [
    { fr: 'En attendant, on prend un café ?', ta: 'அதுவரை ஒரு காபி குடிக்கலாமா?' },
    { fr: 'Je t’appelle en sortant du travail.', ta: 'வேலையிலிருந்து கிளம்பும்போது உன்னை அழைக்கிறேன்.' },
    { fr: 'Tout en restant poli, il a dit non.', ta: 'மரியாதையாக இருந்தபடியே அவன் மறுத்தான்.' }
  ]
};

// Leçon A1-40 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் கட்டளைக்கு "வா", "வாருங்கள்", "வருவோம்" என்ற வடிவங்கள் உள்ளன. பிரெஞ்சிலும் மூன்று வடிவங்கள்: tu (வா), vous (வாருங்கள்), nous (வருவோம்); எழுவாய் (sujet) சொல்லப்படுவதில்லை. -er வினைகளில் tu வடிவத்தின் இறுதி s விடப்படுகிறது.',
    mistakes: [
      { wrong: 'Tu écoute !', right: 'Écoute !', why: 'கட்டளையில் எழுவாய் (sujet) இல்லை.' },
      { wrong: 'Manges !', right: 'Mange !', why: '-er வினைகளில் tu கட்டளைக்கு s இல்லை.' },
      { wrong: 'Pas parle !', right: 'Ne parle pas !', why: 'எதிர்மறை (négation): ne … pas வினையைச் சுற்றி.' }
    ],
    tip: 'பெரியவர்களிடம் கட்டளை வடிவம் கடுமையாகத் தோன்றும்; vous வடிவத்துடன் s’il vous plaît சேர்த்துச் சொல்லுங்கள்.'
  },
  objectives: [
    'tu, nous, vous ஆகியவற்றுக்கான கட்டளை வடிவத்தை அமைத்தல்.',
    'எதிர்மறைக் (négation) கட்டளையைச் சொல்லுதல் (Ne touche pas !).',
    'être, avoir, aller ஆகியவற்றின் ஒழுங்கற்ற கட்டளை வடிவங்களைப் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'மூன்று வடிவங்கள், எழுவாய் (sujet) இல்லை',
      ta: 'கட்டளை வடிவம் (impératif) நிகழ்கால வடிவத்திலிருந்து உருவாகிறது; எழுவாய்ப் (sujet) பிரதிப்பெயர் (pronom) மட்டும் நீக்கப்படுகிறது. நீ என்பதற்கு ஒரு வடிவம், நீங்கள் என்பதற்கு ஒரு வடிவம், "நாம் செய்வோம்" என்பதற்கு ஒரு வடிவம். உதாரணம்: "Écoute !" (கேள்!), "Écoutez !" (கேளுங்கள்!), "Écoutons !" (கேட்போம்!). அவன், அவர்கள் போன்றவர்களுக்குக் கட்டளை வடிவம் இல்லை.'
    },
    {
      title: 'tu வடிவத்தின் s',
      ta: '-er வினைகளில் நீ என்ற நிகழ்கால வடிவம் s-இல் முடிகிறது (tu manges); கட்டளையில் அந்த s விடப்படுகிறது: "Mange !". aller-க்கும் இதே விதி: "Va à l’école !". மற்ற வினைகளில் s இருக்கிறது: "Finis ton assiette !", "Prends ton manteau !". எதிர்மறைக் (négation) கட்டளையில் ne வினைக்கு முன், pas பின்: "Ne crie pas !" (கத்தாதே!).'
    },
    {
      title: 'ஒழுங்கற்றவையும் மரியாதையும்',
      ta: 'இருத்தல், உடைமை (possession) கொள்ளுதல் ஆகிய இரண்டு வினைகளுக்கும் தனிக் கட்டளை வடிவங்கள் உள்ளன (விதிகள் பகுதியில்): "Sois sage !" (நல்ல பிள்ளையாக இரு!), "N’aie pas peur !" (பயப்படாதே!). பெரியவர்கள், அறிமுகமில்லாதவர்களிடம் கட்டளை வடிவம் கடுமையாக இருக்கும்; vous வடிவத்துடன் s’il vous plaît சேர்க்கலாம், அல்லது "Pouvez-vous … ?" என்ற கேள்வியைப் பயன்படுத்தலாம்.'
    }
  ],
  rules: [
    { fr: 'tu parles → Parle ! · nous parlons → Parlons ! · vous parlez → Parlez !', ta: 'எழுவாய் (sujet) நீக்கம்' },
    { fr: 'verbes en -er (et aller) : pas de s à la 2e personne : Mange ! Va !', ta: 'tu வடிவத்தில் s இல்லை' },
    { fr: 'être : sois, soyons, soyez · avoir : aie, ayons, ayez', ta: 'ஒழுங்கற்றவை' },
    { fr: 'Ne + impératif + pas : Ne parle pas !', ta: 'எதிர்மறைக் (négation) கட்டளை' }
  ],
  formation: [
    { pattern: 'verbe (sans sujet) + complément + !', ta: 'Fermez la porte, s’il vous plaît.' },
    { pattern: 'Ne + verbe + pas + !', ta: 'Ne touche pas !' }
  ],
  examples: [
    { fr: 'Écoutez bien !', ta: 'நன்றாகக் கேளுங்கள்!' },
    { fr: 'Entre, je t’attends.', ta: 'உள்ளே வா, உனக்காகக் காத்திருக்கிறேன்.' },
    { fr: 'Ferme la fenêtre, il fait froid.', ta: 'சன்னலை மூடு, குளிராக இருக்கிறது.' },
    { fr: 'Allons au parc !', ta: 'பூங்காவுக்குப் போவோம்!' },
    { fr: 'Ne parle pas pendant le film.', ta: 'படம் ஓடும்போது பேசாதே.' },
    { fr: 'Sois prudent sur la route !', ta: 'சாலையில் கவனமாக இரு!' },
    { fr: 'Prenez la deuxième rue à gauche.', ta: 'இடது பக்கம் இரண்டாவது தெருவில் திரும்புங்கள்.' },
    { fr: 'Asseyez-vous, s’il vous plaît.', ta: 'தயவுசெய்து உட்காருங்கள்.' }
  ],
  comparison: {
    ta: 'கட்டளையின் கடுமையை மாற்றும் வழிகள்.',
    items: [
      { fr: 'Ferme la porte !', ta: 'கதவை மூடு! (நெருக்கமானவரிடம்)' },
      { fr: 'Fermez la porte, s’il vous plaît.', ta: 'தயவுசெய்து கதவை மூடுங்கள்' },
      { fr: 'Pouvez-vous fermer la porte ?', ta: 'கதவை மூட முடியுமா? (மிக மரியாதை)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'tu manges → ___ !', options: ['Manges', 'Mange', 'Tu mange'], answer: 1, explanation: '-er வினை, tu கட்டளையில் s இல்லை.' },
      { type: 'choice', prompt: 'vous écoutez → ___ !', options: ['Écoutez', 'Vous écoutez', 'Écoute'], answer: 0, explanation: 'எழுவாய் (sujet) நீக்கம்: Écoutez !' },
      { type: 'choice', prompt: 'être (tu) → ___ sage !', options: ['Es', 'Sois', 'Soyez'], answer: 1, explanation: 'être; நீ → sois.' },
      { type: 'choice', prompt: 'Négatif de « Parle ! »', options: ['Pas parle !', 'Ne parle pas !', 'Parle ne pas !'], answer: 1, explanation: 'ne … pas வினையைச் சுற்றி.' }
    ],
    medium: [
      { type: 'fill', prompt: '___ ton manteau ! (prendre, tu)', answer: 'Prends', explanation: '-er அல்லாத வினை, s இருக்கிறது: Prends.' },
      { type: 'fill', prompt: '___ au cinéma ! (aller, nous)', answer: 'Allons', explanation: 'நாம் → Allons.' },
      { type: 'fill', prompt: '___ la porte, s’il vous plaît. (fermer, vous)', answer: 'Fermez', explanation: 'நீங்கள் → Fermez.' },
      { type: 'fill', prompt: 'N’___ pas peur ! (avoir, tu)', answer: 'aie', explanation: 'avoir; நீ → aie.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Vas à l’école !', answer: 'Va à l’école !', explanation: 'aller, tu கட்டளையில் s இல்லை.' },
      { type: 'fix', prompt: 'Tu ferme la porte !', answer: 'Ferme la porte !', explanation: 'கட்டளையில் எழுவாய் (sujet) இல்லை.' },
      { type: 'translate', prompt: 'தயவுசெய்து உள்ளே வாருங்கள்.', answer: 'Entrez, s’il vous plaît.', explanation: 'நீங்கள் → Entrez ; மரியாதைச் சொல்.' },
      { type: 'translate', prompt: 'கத்தாதே!', answer: 'Ne crie pas !', explanation: 'எதிர்மறைக் (négation) கட்டளை ne … pas.' }
    ]
  },
  summary: [
    'கட்டளை: tu, nous, vous மட்டும், எழுவாய் (sujet) இல்லாமல்.',
    '-er வினைகளிலும் aller-இலும் tu வடிவத்தில் s இல்லை: Mange ! Va !',
    'sois, soyez ; aie, ayez ; எதிர்மறை (négation): Ne … pas !'
  ],
  conversationTips: [
    { fr: 'Attendez une minute, s’il vous plaît.', ta: 'ஒரு நிமிடம் காத்திருக்கச் சொல்ல.' },
    { fr: 'Excusez-moi !', ta: 'மன்னிக்கவும் (கவனத்தை ஈர்க்க).' },
    { fr: 'Dépêche-toi !', ta: 'சீக்கிரம்! (குடும்பத்தில்)' }
  ]
};

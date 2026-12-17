// Leçon B1-14 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "என்னுடையது", "உன்னுடையது", "அவர்களுடையது" என்று உடைமையாளர் மட்டும் காட்டப்படுகிறது; பொருளின் பால் முக்கியமில்லை. பிரெஞ்சில் உடைமைப் பிரதிப்பெயர் (pronom possessif) இரண்டையும் காட்டுகிறது: உடைமையாளர் (mien, tien, sien…) மற்றும் பொருளின் பால், எண் (le mien, la mienne, les miens, les miennes). சுட்டிடைச்சொல் கட்டாயம்.',
    mistakes: [
      { wrong: 'Cette voiture est le mien.', right: 'Cette voiture est la mienne.', why: 'la voiture பெண்பால் → la mienne.' },
      { wrong: 'C’est sien.', right: 'C’est le sien. / C’est à lui.', why: 'சுட்டிடைச்சொல் கட்டாயம்.' },
      { wrong: 'Je pense à le mien.', right: 'Je pense au mien.', why: 'à + le → au.' }
    ],
    tip: 'பேச்சில் எளிய மாற்று: "C’est à moi / à toi / à lui" (இது என்னுடையது / உன்னுடையது / அவனுடையது).'
  },
  objectives: [
    'உடைமைப் பிரதிப்பெயர்களை (pronom possessif) உடைமையாளருக்கும் பொருளின் பால், எண்ணுக்கும் ஏற்ப அமைத்தல் (le mien, la tienne, les leurs).',
    'nôtre, vôtre ஆகியவற்றின் circonflexe குறியையும் ஒலியையும் சரியாகப் பயன்படுத்துதல்.',
    'à, de உடன் சுருங்கும் வடிவங்களையும் (au mien, des siens) c’est à moi என்ற மாற்றையும் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'இரண்டு தகவல்கள் ஒரே சொல்லில்',
      ta: 'உடைமைப் பெயரடை (mon, ma, mes — பாடம் A1-17) ஒரு பெயர்ச்சொல்லுக்கு முன் வருகிறது. உடைமைப் பிரதிப்பெயர் (pronom possessif) அந்தப் பெயர்ச்சொல்லின் இடத்தையே எடுக்கிறது: "mon livre" → "le mien" (என்னுடையது). அது இரண்டு தகவல்களைச் சுமக்கிறது: யாருடையது (அடிப்பகுதி), எந்தப் பொருள் (சுட்டிடைச்சொல்லும் முடிவும்). "Ta maison est plus grande que la mienne": la mienne என்பதில் "என்னுடையது" + "maison பெண்பால் ஒருமை" இரண்டும் உள்ளன. இது ஒப்பீடுகளில் மிகவும் பயன்படுகிறது.'
    },
    {
      title: 'வடிவங்களின் அட்டவணை',
      ta: 'ஒருமை உடைமையாளர்களுக்கு (நான், நீ, அவன் / அவள்) நான்கு வடிவங்கள்: ஆண் ஒருமை, பெண் ஒருமை, ஆண் பன்மை, பெண் பன்மை. பன்மை உடைமையாளர்களுக்கு (நாங்கள், நீங்கள், அவர்கள்) ஒருமைப் பொருளுக்கு ஒரே வடிவம், பால் சுட்டிடைச்சொல்லில் மட்டும் தெரிகிறது; பன்மைப் பொருளுக்கு les + s. "le nôtre", "le vôtre" ஆகியவற்றில் circonflexe குறி உள்ளது, o நீண்டு ஒலிக்கிறது; உடைமைப் பெயரடை (adjectif possessif) "notre", "votre"-இல் குறி இல்லை. முழு அட்டவணை விதிகள் பகுதியில்.'
    },
    {
      title: 'சுருக்கமும் எளிய மாற்றும்',
      ta: 'சுட்டிடைச்சொல் le, les இருப்பதால் à, de உடன் அவை சுருங்குகின்றன (பாடம் A1-21): "Je pense au mien" (என்னுடையதைப் பற்றி நினைக்கிறேன்), "Il parle des siens" (தன் குடும்பத்தினரைப் பற்றிப் பேசுகிறான் — "les siens" என்பது பெரும்பாலும் ஒருவரின் உறவினர்களைக் குறிக்கிறது). பேச்சில் பலர் எளிய அமைப்பைப் பயன்படுத்துகிறார்கள்: "C’est à moi", "C’est à qui ?" (இது யாருடையது?). இரண்டும் சரியானவை; எழுத்தில் உடைமைப் பிரதிப்பெயர் (pronom possessif) நயமாகத் தெரிகிறது.'
    }
  ],
  rules: [
    { fr: 'le mien / la mienne / les miens / les miennes · le tien … · le sien …', ta: 'ஒருமை உடைமையாளர்' },
    { fr: 'le nôtre / la nôtre / les nôtres · le vôtre … · le leur / la leur / les leurs', ta: 'பன்மை உடைமையாளர்' },
    { fr: 'à + le mien → au mien · de + les siens → des siens', ta: 'சுருக்கம்' },
    { fr: 'notre livre (adjectif, sans accent) ↔ le nôtre (pronom, accent)', ta: 'circonflexe' }
  ],
  formation: [
    { pattern: 'nom déjà dit → le / la / les + mien(ne)(s) …', ta: 'Ton vélo est rouge, le mien est noir.' },
    { pattern: 'C’est à + pronom tonique (oral)', ta: 'C’est à qui, ce sac ? — C’est à elle.' }
  ],
  examples: [
    { fr: 'Ce stylo, c’est le mien.', ta: 'இந்தப் பேனா என்னுடையது.' },
    { fr: 'Ta maison est plus grande que la mienne.', ta: 'உன் வீடு என்னுடையதை விடப் பெரியது.' },
    { fr: 'Mes enfants jouent avec les tiens.', ta: 'என் குழந்தைகள் உன் குழந்தைகளுடன் விளையாடுகிறார்கள்.' },
    { fr: 'Elle a oublié son livre, alors je lui ai prêté le mien.', ta: 'அவள் தன் புத்தகத்தை மறந்தாள், அதனால் என்னுடையதை இரவல் கொடுத்தேன்.' },
    { fr: 'Notre appartement est petit, le leur est immense.', ta: 'எங்கள் வீடு சிறியது, அவர்களுடையது மிகப் பெரியது.' },
    { fr: 'C’est à vous ? — Oui, c’est le nôtre.', ta: 'இது உங்களுடையதா? — ஆம், எங்களுடையது.' },
    { fr: 'Je pense souvent aux miens restés au pays.', ta: 'ஊரில் இருக்கும் என் உறவினர்களை அடிக்கடி நினைக்கிறேன்.' },
    { fr: 'C’est à qui, ce téléphone ? — C’est à lui.', ta: 'இந்தத் தொலைபேசி யாருடையது? — அவனுடையது.' }
  ],
  comparison: {
    ta: 'உடைமைப் பெயரடை (adjectif) → உடைமைப் பிரதிப்பெயர் (pronom possessif).',
    items: [
      { fr: 'mon livre → le mien', ta: 'ஆண் ஒருமை' },
      { fr: 'ma voiture → la mienne', ta: 'பெண் ஒருமை' },
      { fr: 'nos clés → les nôtres', ta: 'பன்மை, circonflexe' },
      { fr: 'leur maison → la leur', ta: 'பன்மை உடைமையாளர், ஒருமைப் பொருள்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Cette valise est ___ . (என்னுடையது)', options: ['le mien', 'la mienne', 'les miens'], answer: 1, explanation: 'la valise பெண்பால் → la mienne.' },
      { type: 'choice', prompt: 'Ces livres sont ___ . (உன்னுடையவை)', options: ['les tiens', 'le tien', 'les tiennes'], answer: 0, explanation: 'les livres ஆண் பன்மை → les tiens.' },
      { type: 'choice', prompt: 'Notre jardin est petit, ___ est grand. (அவர்களுடையது)', options: ['le leur', 'la leur', 'les leurs'], answer: 0, explanation: 'le jardin ஆண் ஒருமை → le leur.' },
      { type: 'choice', prompt: 'C’est ___ , ce sac ? (யாருடையது)', options: ['à qui', 'de qui', 'qui'], answer: 0, explanation: 'உடைமைக் (possession) கேள்வி → C’est à qui ?' }
    ],
    medium: [
      { type: 'fill', prompt: 'Vos enfants et ___ jouent ensemble. (எங்களுடையவர்கள்)', answer: 'les nôtres', explanation: 'பன்மை → les nôtres, circonflexe உடன்.' },
      { type: 'fill', prompt: 'Je pense ___ mien. (à + le)', answer: 'au', explanation: 'சரியான வடிவம்: à + le → au.' },
      { type: 'fill', prompt: 'Ta robe est belle, mais je préfère la ___ . (அவளுடையது)', answer: 'sienne', explanation: 'சரியான வடிவம்: la robe → la sienne.' },
      { type: 'fill', prompt: 'Ces chaussures sont les ___ . (உன்னுடையவை)', answer: 'tiennes', explanation: 'les chaussures பெண் பன்மை → les tiennes.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Cette voiture est le mien.', answer: 'Cette voiture est la mienne.', explanation: 'பெண்பால் → la mienne.' },
      { type: 'fix', prompt: 'C’est notre, pas le vôtre.', answer: 'C’est le nôtre, pas le vôtre.', accept: ["C'est le nôtre, pas le vôtre."], explanation: 'பிரதிப்பெயர் (pronom) → le nôtre.' },
      { type: 'translate', prompt: 'உன் வீடு என்னுடையதை விடப் பெரியது.', answer: 'Ta maison est plus grande que la mienne.', explanation: 'சரியான வடிவம்: la maison → la mienne.' },
      { type: 'translate', prompt: 'இந்தத் தொலைபேசி யாருடையது? — அவனுடையது.', answer: 'C’est à qui, ce téléphone ? — C’est à lui.', accept: ["C'est à qui, ce téléphone ? — C'est à lui.", 'C’est à qui, ce téléphone ? — C’est le sien.', "C'est à qui, ce téléphone ? — C'est le sien."], explanation: 'c’est à + வலியுறுத்தும் பிரதிப்பெயர் (pronom).' }
    ]
  },
  summary: [
    'le mien / la mienne / les miens / les miennes — உடைமையாளர் + பொருளின் பால், எண்.',
    'le nôtre, le vôtre (circonflexe) ↔ notre, votre ; le leur / la leur / les leurs.',
    'au mien, des siens ; பேச்சு: C’est à moi / à qui ?'
  ],
  conversationTips: [
    { fr: 'C’est à qui, ce manteau ?', ta: 'இந்த மேலங்கி யாருடையது?' },
    { fr: 'À la tienne !', ta: 'உன் நலனுக்காக! (கோப்பை உயர்த்தும்போது)' },
    { fr: 'Ce n’est pas le mien, désolé.', ta: 'இது என்னுடையது அல்ல, மன்னிக்கவும்.' }
  ]
};

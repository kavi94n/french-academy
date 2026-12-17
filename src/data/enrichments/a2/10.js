// Leçon A2-10 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "-ஐ விட" என்ற உருபால் ஒப்பிடுகிறோம்: "ரயில் பேருந்தை விட வேகமானது". பிரெஞ்சில் plus … que (அதிகம்), moins … que (குறைவு), aussi … que (சமம்) என்று பெயரடை (adjectif) இரண்டு சொற்களுக்கு நடுவில் வருகிறது. bon, bien ஆகியவற்றுக்கு ஒழுங்கற்ற வடிவங்கள் உள்ளன.',
    mistakes: [
      { wrong: 'Ce restaurant est plus bon.', right: 'Ce restaurant est meilleur.', why: 'bon → meilleur.' },
      { wrong: 'Il parle plus bien que moi.', right: 'Il parle mieux que moi.', why: 'bien → mieux.' },
      { wrong: 'Le train est plus rapide de le bus.', right: 'Le train est plus rapide que le bus.', why: 'ஒப்பீட்டில் que.' }
    ],
    tip: 'meilleur பெயர்ச்சொல்லை விவரிக்கிறது (ஒரு சிறந்த உணவகம்); mieux வினையை விவரிக்கிறது (சிறப்பாகப் பேசுகிறான்).'
  },
  objectives: [
    'plus … que, moins … que, aussi … que கொண்டு ஒப்பிடுதல்.',
    'meilleur / mieux ஒழுங்கற்ற வடிவங்களைப் பயன்படுத்துதல்.',
    'le plus, le moins, le meilleur கொண்டு மிக உயர்ந்ததைச் சொல்லுதல்.'
  ],
  details: [
    {
      title: 'ஒப்பீடு',
      ta: 'இரண்டு பொருட்களை ஒப்பிட பெயரடையைச் (adjectif) சுற்றி இரண்டு சொற்கள் வருகின்றன: அதிகம் என்றால் plus … que, குறைவு என்றால் moins … que, சமம் என்றால் aussi … que. தமிழில் "-ஐ விட" என்ற உருபு இரண்டாவது பொருளுடன் சேர்கிறது; பிரெஞ்சில் que இரண்டாவது பொருளுக்கு முன் வருகிறது. பெயரடை முதல் பொருளுடன் இணக்கம் (accord) பெறுகிறது. que-வுக்குப் பின் பிரதிப்பெயர் (pronom) வந்தால் வலியுறுத்தும் வடிவம் (பாடம் A1-24). பெயர்ச்சொற்களை ஒப்பிட plus de, moins de, autant de.'
    },
    {
      title: 'ஒழுங்கற்ற வடிவங்கள்',
      ta: 'இரண்டு முக்கிய விதிவிலக்குகள் உள்ளன. "நல்ல" என்ற பெயரடையின் (adjectif) ஒப்பீட்டு வடிவம் meilleur; "நன்றாக" என்ற வினையடையின் ஒப்பீட்டு வடிவம் mieux. இவற்றுக்கு plus சேர்ப்பது தவறு. meilleur பெயர்ச்சொல்லை விவரிக்கிறது, அதனால் பால், எண்ணுக்கு ஏற்ப மாறுகிறது; mieux வினையை விவரிக்கிறது, அது மாறுவதில்லை. எளிய சோதனை: "எது?" என்று கேட்டால் meilleur, "எப்படி?" என்று கேட்டால் mieux.'
    },
    {
      title: 'மிக உயர்ந்தது',
      ta: 'ஒரு குழுவில் மிக அதிகமானதையோ மிகக் குறைவானதையோ சொல்ல, article (le, la, les) + plus அல்லது moins + பெயரடை (adjectif). எந்தக் குழுவில் என்று சொல்ல de: "la plus grande ville de France". நல்ல என்பதற்கு le meilleur, நன்றாக என்பதற்கு le mieux. பெயரடை பெயர்ச்சொல்லுக்குப் பின் வந்தால் article இரண்டு முறை வருகிறது; இது தமிழ் பேசுபவர்களுக்குப் புதிது, எடுத்துக்காட்டுகளில் கவனியுங்கள்.'
    }
  ],
  rules: [
    { fr: 'plus / moins / aussi + adjectif + que', ta: 'அதிகம் / குறைவு / சமம்' },
    { fr: 'plus de / moins de / autant de + nom + que', ta: 'பெயர்ச்சொல்லுடன் ஒப்பீடு' },
    { fr: 'bon → meilleur · bien → mieux', ta: 'ஒழுங்கற்றவை' },
    { fr: 'le / la / les + plus / moins + adjectif (+ de) · le meilleur · le mieux', ta: 'மிக உயர்ந்தது' }
  ],
  formation: [
    { pattern: 'A + être + plus + adjectif + que + B.', ta: 'Le métro est plus rapide que le bus.' },
    { pattern: 'C’est + le / la + plus + adjectif + nom + de + groupe.', ta: 'C’est le plus grand magasin de la ville.' }
  ],
  examples: [
    { fr: 'Le train est plus rapide que le bus.', ta: 'ரயில் பேருந்தை விட வேகமானது.' },
    { fr: 'Le thé est moins cher que le café ici.', ta: 'இங்கே தேநீர் காபியை விட விலை குறைவு.' },
    { fr: 'Mon fils est aussi grand que moi maintenant.', ta: 'என் மகன் இப்போது என்னைப் போலவே உயரம்.' },
    { fr: 'Le dosa de ce restaurant est meilleur.', ta: 'இந்த உணவகத்தின் தோசை சுவையானது.' },
    { fr: 'Ma fille parle mieux français que moi.', ta: 'என் மகள் என்னை விட நன்றாகப் பிரெஞ்சு பேசுகிறாள்.' },
    { fr: 'C’est le meilleur film de l’année.', ta: 'இது இந்த ஆண்டின் சிறந்த படம்.' },
    { fr: 'Paris est la plus grande ville de France.', ta: 'பாரிஸ் பிரான்ஸின் மிகப் பெரிய நகரம்.' },
    { fr: 'Il y a plus de monde le samedi que le lundi.', ta: 'திங்களை விடச் சனிக்கிழமை அதிகக் கூட்டம் இருக்கிறது.' }
  ],
  comparison: {
    ta: 'bon / bien: ஒழுங்கற்ற ஒப்பீடு.',
    items: [
      { fr: 'bon → meilleur → le meilleur', ta: 'நல்ல → சிறந்த → மிகச் சிறந்த (பெயரடை — adjectif)' },
      { fr: 'bien → mieux → le mieux', ta: 'நன்றாக → இன்னும் நன்றாக → மிக நன்றாக (வினையடை)' },
      { fr: 'grand → plus grand → le plus grand', ta: 'பெரிய → பெரியது → மிகப் பெரியது (ஒழுங்கானது)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'L’avion est ___ rapide que le train.', options: ['plus', 'autant', 'meilleur'], answer: 0, explanation: 'அதிகம் → plus … que.' },
      { type: 'choice', prompt: 'Ce gâteau est ___ que l’autre.', options: ['plus bon', 'meilleur', 'mieux'], answer: 1, explanation: 'சரியான வடிவம்: bon → meilleur.' },
      { type: 'choice', prompt: 'Elle chante ___ que sa sœur.', options: ['meilleur', 'mieux', 'plus bien'], answer: 1, explanation: 'bien → mieux (வினையுடன்).' },
      { type: 'choice', prompt: 'Le Louvre est ___ grand musée de Paris.', options: ['le plus', 'plus', 'la plus'], answer: 0, explanation: 'musée ஆண்பால் → le plus.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Mon frère est ___ grand que moi. (சமம்)', answer: 'aussi', explanation: 'சமம் → aussi … que.' },
      { type: 'fill', prompt: 'Le bus est moins cher ___ le taxi.', answer: 'que', explanation: 'ஒப்பீட்டில் que.' },
      { type: 'fill', prompt: 'C’est la ___ pizza du quartier. (சிறந்த)', answer: 'meilleure', explanation: 'pizza பெண்பால் → meilleure.' },
      { type: 'fill', prompt: 'Il y a ___ de travail cette semaine. (அதிகம்)', answer: 'plus', explanation: 'பெயர்ச்சொல்லுடன் → plus de.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Ce café est plus bon que l’autre.', answer: 'Ce café est meilleur que l’autre.', explanation: 'சரியான வடிவம்: bon → meilleur.' },
      { type: 'fix', prompt: 'Tu parles plus bien que moi.', answer: 'Tu parles mieux que moi.', explanation: 'சரியான வடிவம்: bien → mieux.' },
      { type: 'translate', prompt: 'ரயில் பேருந்தை விட வேகமானது.', answer: 'Le train est plus rapide que le bus.', explanation: 'சரியான வடிவம்: plus … que.' },
      { type: 'translate', prompt: 'இது நகரத்தின் சிறந்த உணவகம்.', answer: 'C’est le meilleur restaurant de la ville.', accept: ["C'est le meilleur restaurant de la ville."], explanation: 'சரியான வடிவம்: le meilleur + de.' }
    ]
  },
  summary: [
    'plus / moins / aussi + பெயரடை (adjectif) + que ; plus de / moins de / autant de + பெயர்ச்சொல்.',
    'bon → meilleur ; bien → mieux.',
    'le plus / le moins / le meilleur + de.'
  ],
  conversationTips: [
    { fr: 'C’est mieux comme ça !', ta: 'இப்படி இருப்பது நல்லது!' },
    { fr: 'Quel est le moins cher ?', ta: 'விலை குறைவானது எது?' },
    { fr: 'Ça va mieux ?', ta: 'இப்போது பரவாயில்லையா? (உடல்நலம்)' }
  ]
};

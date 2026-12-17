// Leçon B2-32 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "கண்டுபிடிப்பு" என்ற ஒரே சொல் இருப்பதைக் கண்டறிவதையும் புதிதாக உருவாக்குவதையும் குறிக்கிறது. பிரெஞ்சில் இரண்டு சொற்கள்: une découverte (ஏற்கெனவே இருப்பதைக் கண்டறிதல்: ஒரு கிரகம், ஒரு மருந்தின் விளைவு) ↔ une invention (புதிதாக உருவாக்குதல்: தொலைபேசி). "une expérience" என்பது அறிவியல் சோதனையையும் வாழ்க்கை அனுபவத்தையும் குறிக்கிறது.',
    mistakes: [
      { wrong: 'L’invention de la pénicilline', right: 'La découverte de la pénicilline', why: 'இயற்கையில் இருந்ததைக் கண்டறிதல் → découverte.' },
      { wrong: 'faire une expérimentation scientifique (அன்றாட நடையில்)', right: 'mener / réaliser une expérience', why: 'பொதுவான தொடர் → mener une expérience.' },
      { wrong: 'un chercheur femme', right: 'une chercheuse', why: 'பெண்பால் வடிவம் → chercheuse.' }
    ],
    tip: 'அறிவியல் உரைகளில் செயப்பாட்டு வினை அதிகம்: "Le vaccin a été mis au point en 2020" (பாடம் B1-27).'
  },
  objectives: [
    'ஆராய்ச்சிச் சொற்களைப் பயன்படுத்துதல் (la recherche, un chercheur, un laboratoire, une expérience, une hypothèse, des résultats).',
    'découverte / invention / innovation ஆகியவற்றை வேறுபடுத்துதலும் un brevet, mettre au point போன்றவற்றைப் பயன்படுத்துதலும்.',
    'அறிவியல் துறைகளையும் முன்னேற்றங்களையும் விவரித்தல் (la médecine, la génétique, la conquête spatiale, Grâce aux progrès…).'
  ],
  details: [
    {
      title: 'ஆராய்ச்சியின் சொற்கள்',
      ta: 'அறிவியல் ஆராய்ச்சியை விவரிக்கும் அடிப்படைச் சொற்கள்: ஆராய்ச்சி, ஆராய்ச்சியாளர், ஆய்வகம், சோதனை, கருதுகோள், முடிவுகள், வெளியீடு (பிரெஞ்சுச் சொற்கள் விதிகள் பகுதியில்). ஆராய்ச்சியின் படிகள்: ஒரு கருதுகோளை முன்வைத்தல், சோதனை நடத்துதல், முடிவுகளை ஆய்வு செய்தல், வெளியிடுதல். "une expérience" இரண்டு பொருள் கொண்டது: அறிவியல் சோதனை மற்றும் வாழ்க்கை அனுபவம்; சூழலே பொருளைத் தீர்மானிக்கிறது. பெண் ஆராய்ச்சியாளருக்கு "une chercheuse".'
    },
    {
      title: 'கண்டறிதல், உருவாக்குதல், புதுமை',
      ta: 'மூன்று சொற்களை வேறுபடுத்துவது முக்கியம். ஏற்கெனவே இயற்கையில் இருப்பதைக் கண்டறிதல்: "une découverte" (பெனிசிலின், ஒரு புதிய கிரகம்). இல்லாத ஒன்றை உருவாக்குதல்: "une invention" (அச்சு இயந்திரம், தொலைபேசி). ஏற்கெனவே உள்ளதை மேம்படுத்துதல் அல்லது புதிய பயன்பாடு: "une innovation". ஒரு கண்டுபிடிப்பைச் சட்டப்படி பாதுகாக்க: "un brevet" (காப்புரிமை). ஒரு தொழில்நுட்பத்தை உருவாக்கி முழுமைப்படுத்த: "mettre au point".'
    },
    {
      title: 'துறைகளும் முன்னேற்றங்களும்',
      ta: 'அறிவியலின் முக்கியத் துறைகள்: மருத்துவம், மரபியல், வானியல், நுண்தொழில்நுட்பம், விண்வெளி ஆய்வு. முன்னேற்றங்களின் விளைவுகளைச் சொல்ல: "Grâce aux progrès scientifiques, …" (அறிவியல் முன்னேற்றங்களால்…). நெறிமுறைக் கேள்விகளும் விவாதத்தில் வருகின்றன: மரபணு மாற்றம், விலங்குச் சோதனைகள். அறிவியல் உரைகளில் செயப்பாட்டு வினை அதிகம் (பாடம் B1-27): "Le vaccin a été mis au point en un an". இந்தத் தலைப்பு B2 வாசிப்புத் தேர்வில் அடிக்கடி வருகிறது.'
    }
  ],
  rules: [
    { fr: 'la recherche · un chercheur / une chercheuse · un laboratoire · une expérience · une hypothèse · des résultats · une publication', ta: 'ஆராய்ச்சி' },
    { fr: 'une découverte (ce qui existait) ≠ une invention (création) · une innovation · un brevet · mettre au point', ta: 'கண்டுபிடிப்பு' },
    { fr: 'la médecine · la génétique · l’astronomie · les nanotechnologies · la conquête spatiale', ta: 'துறைகள்' },
    { fr: 'mener une expérience · émettre une hypothèse · publier des résultats · Grâce aux progrès…', ta: 'செயல்கள்' }
  ],
  formation: [
    { pattern: 'sujet + a été mis au point / découvert + par + agent + en + année', ta: 'La pénicilline a été découverte par Fleming en 1928.' },
    { pattern: 'Grâce aux progrès de + domaine, + conséquence', ta: 'Grâce aux progrès de la médecine, on vit plus longtemps.' }
  ],
  examples: [
    { fr: 'Les chercheurs ont mené une expérience pendant deux ans.', ta: 'ஆராய்ச்சியாளர்கள் இரண்டு ஆண்டுகள் ஒரு சோதனை நடத்தினார்கள்.' },
    { fr: 'Elle est chercheuse dans un laboratoire de génétique.', ta: 'அவள் ஒரு மரபியல் ஆய்வகத்தில் ஆராய்ச்சியாளர்.' },
    { fr: 'La pénicilline a été découverte par hasard.', ta: 'பெனிசிலின் தற்செயலாகக் கண்டறியப்பட்டது.' },
    { fr: 'L’invention de l’imprimerie a changé le monde.', ta: 'அச்சு இயந்திரத்தின் கண்டுபிடிப்பு உலகை மாற்றியது.' },
    { fr: 'Cette entreprise a déposé un brevet.', ta: 'இந்த நிறுவனம் ஒரு காப்புரிமையைப் பதிவு செய்தது.' },
    { fr: 'Le vaccin a été mis au point en moins d’un an.', ta: 'தடுப்பூசி ஓராண்டுக்குள் உருவாக்கப்பட்டது.' },
    { fr: 'Les résultats confirment l’hypothèse de départ.', ta: 'முடிவுகள் தொடக்கக் கருதுகோளை உறுதிப்படுத்துகின்றன.' },
    { fr: 'Grâce aux progrès de la médecine, on vit plus longtemps.', ta: 'மருத்துவ முன்னேற்றங்களால் நாம் அதிக காலம் வாழ்கிறோம்.' }
  ],
  comparison: {
    ta: 'மூன்று "கண்டுபிடிப்புகள்".',
    items: [
      { fr: 'une découverte (la pénicilline)', ta: 'இருப்பதைக் கண்டறிதல்' },
      { fr: 'une invention (le téléphone)', ta: 'புதிதாக உருவாக்குதல்' },
      { fr: 'une innovation (le téléphone tactile)', ta: 'மேம்படுத்துதல், புதிய பயன்பாடு' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'La ___ de l’Amérique en 1492.', options: ['découverte', 'invention', 'innovation'], answer: 0, explanation: 'இருப்பதைக் கண்டறிதல் → découverte.' },
      { type: 'choice', prompt: 'L’___ du téléphone.', options: ['invention', 'découverte', 'expérience'], answer: 0, explanation: 'புதிதாக உருவாக்குதல் → invention.' },
      { type: 'choice', prompt: 'Une femme qui fait de la recherche : une ___ .', options: ['chercheuse', 'chercheure', 'chercheur'], answer: 0, explanation: 'சரியான வடிவம்: chercheur → chercheuse.' },
      { type: 'choice', prompt: 'Protéger une invention : déposer un ___ .', options: ['brevet', 'résultat', 'laboratoire'], answer: 0, explanation: 'காப்புரிமை → un brevet.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Les chercheurs ont ___ une expérience. (நடத்தினார்கள்)', answer: 'mené', explanation: 'சரியான வடிவம்: mener une expérience.' },
      { type: 'fill', prompt: 'Le vaccin a été mis au ___ en un an.', answer: 'point', explanation: 'சரியான வடிவம்: mettre au point.' },
      { type: 'fill', prompt: 'Les résultats confirment l’___ de départ. (கருதுகோள்)', answer: 'hypothèse', explanation: 'சரியான வடிவம்: une hypothèse.' },
      { type: 'fill', prompt: '___ aux progrès de la médecine, on vit plus longtemps.', answer: 'Grâce', explanation: 'சரியான வடிவம்: grâce à.' }
    ],
    hard: [
      { type: 'fix', prompt: 'L’invention de la pénicilline a sauvé des millions de vies.', answer: 'La découverte de la pénicilline a sauvé des millions de vies.', explanation: 'பெனிசிலின் இயற்கையில் இருந்தது → découverte.' },
      { type: 'fix', prompt: 'Elle est un chercheur reconnu.', answer: 'Elle est une chercheuse reconnue.', accept: ['C’est une chercheuse reconnue.', "C'est une chercheuse reconnue."], explanation: 'பெண்பால் → chercheuse reconnue.' },
      { type: 'translate', prompt: 'பெனிசிலின் தற்செயலாகக் கண்டறியப்பட்டது.', answer: 'La pénicilline a été découverte par hasard.', explanation: 'செயப்பாட்டு வினை + découvrir.' },
      { type: 'translate', prompt: 'மருத்துவ முன்னேற்றங்களால் நாம் அதிக காலம் வாழ்கிறோம்.', answer: 'Grâce aux progrès de la médecine, on vit plus longtemps.', accept: ['Grâce aux progrès de la médecine, nous vivons plus longtemps.'], explanation: 'சரியான வடிவம்: grâce aux progrès.' }
    ]
  },
  summary: [
    'la recherche, un chercheur / une chercheuse, un laboratoire, une expérience, une hypothèse.',
    'découverte (இருப்பது) ≠ invention (புதியது) ≠ innovation ; un brevet ; mettre au point.',
    'la médecine, la génétique, la conquête spatiale ; Grâce aux progrès… ; செயப்பாட்டு வினை.'
  ],
  conversationTips: [
    { fr: 'C’est une découverte incroyable !', ta: 'இது நம்ப முடியாத கண்டுபிடிப்பு!' },
    { fr: 'On n’arrête pas le progrès !', ta: 'முன்னேற்றத்தை யாராலும் நிறுத்த முடியாது!' },
    { fr: 'Les résultats sont encourageants.', ta: 'முடிவுகள் ஊக்கமளிக்கின்றன.' }
  ]
};

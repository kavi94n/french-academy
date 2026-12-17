// Leçon A1-28 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் இடம் பெயர்ச்சொல்லுக்குப் பின் உருபாக வருகிறது: "மேசையின் மேல்", "கட்டிலுக்குக் கீழே". பிரெஞ்சில் இடச்சொல் பெயர்ச்சொல்லுக்கு முன் வருகிறது: sur la table, sous le lit. சில இடச்சொற்கள் de உடன் வருகின்றன, அந்த de article-உடன் இணைகிறது: à côté du lit.',
    mistakes: [
      { wrong: 'la table sur', right: 'sur la table', why: 'இடச்சொல் பெயர்ச்சொல்லுக்கு முன்.' },
      { wrong: 'à côté de le parc', right: 'à côté du parc', why: 'de + le → du.' },
      { wrong: 'près la gare', right: 'près de la gare', why: 'près-க்குப் பின் de தேவை.' }
    ],
    tip: 'வீட்டில் பொருட்களைக் காட்டி "Le téléphone est sur la table" போன்ற வாக்கியங்களைச் சொல்லிப் பழகுங்கள்.'
  },
  objectives: [
    'எளிய இடச்சொற்களைப் பயன்படுத்துதல் (sur, sous, dans, devant, derrière, entre).',
    'de உடன் வரும் இடச்சொற்களைச் சரியாக இணைத்தல் (à côté du, près de la).',
    'ஒரு பொருளின் அல்லது இடத்தின் அமைவிடத்தை விவரித்தல்.'
  ],
  details: [
    {
      title: 'எளிய இடச்சொற்கள்',
      ta: 'பிரெஞ்சில் இடச்சொல் எப்போதும் பெயர்ச்சொல்லுக்கு முன் வருகிறது; தமிழில் உருபு பின்னால் வருவதற்கு இது நேர்மாறு. மேல் = sur, கீழ் = sous, உள்ளே = dans, முன்னால் = devant, பின்னால் = derrière, இரண்டுக்கு இடையில் = entre. sur, sous இரண்டும் ஒலியில் நெருக்கமானவை; sur-இல் உதடுகளைக் குவித்துக்கொண்டு "ஈ" சொல்வது போன்ற ஒலி, sous-இல் தெளிவான "ஊ" ஒலி. இவற்றை அடுத்தடுத்துச் சொல்லிப் பழகுங்கள்.'
    },
    {
      title: 'de உடன் வருபவை',
      ta: 'சில இடச்சொற்கள் இறுதியில் de கொண்டவை: அருகில், எதிரில், அருகே, தொலைவில், நடுவில் (முழு வடிவங்கள் விதிகள் பகுதியில்). அந்த de-வுக்குப் பின் ஆண்பால் article வந்தால் இரண்டும் சேர்ந்து du ஆகின்றன, பன்மையில் des ஆகின்றன (பாடம் A1-16). பெண்பால், உயிரெழுத்து முன் மாற்றம் இல்லை: à côté de la porte, près de l’école. ஊரின் பெயருக்கு முன் article இல்லை: près de Paris.'
    },
    {
      title: 'வழி சொல்லுதல், கேட்டல்',
      ta: 'தெருவில் ஓர் இடத்தைக் கேட்கும்போது இந்தச் சொற்கள் மிக முக்கியம்: "La pharmacie est en face de la banque" (மருந்தகம் வங்கிக்கு எதிரில் இருக்கிறது). இடம் எங்கே என்று கேட்க "Où est … ?" அல்லது "C’est où, … ?". பதிலில் இடச்சொல்லுடன் ஓர் அடையாளம் சொல்லப்படும். ஒரு பொருளைத் தேடும்போது: "Mes clés sont dans mon sac ?" (என் சாவிகள் என் பையில் இருக்கின்றனவா?).'
    }
  ],
  rules: [
    { fr: 'sur · sous · dans · devant · derrière · entre', ta: 'மேல் · கீழ் · உள்ளே · முன் · பின் · இடையில்' },
    { fr: 'à côté de · en face de · près de · loin de · au milieu de', ta: 'அருகில் · எதிரில் · அருகே · தொலைவில் · நடுவில்' },
    { fr: 'de + le → du · de + les → des', ta: 'de-வின் இணைப்பு' },
    { fr: 'entre + A + et + B', ta: 'இரண்டுக்கு இடையில்' }
  ],
  formation: [
    { pattern: 'sujet + être + préposition + lieu', ta: 'Le chat est sous le lit.' },
    { pattern: 'préposition en de + article contracté', ta: 'à côté du supermarché, près des magasins' }
  ],
  examples: [
    { fr: 'Le téléphone est sur la table.', ta: 'கைப்பேசி மேசையின் மேல் இருக்கிறது.' },
    { fr: 'Le chat dort sous le lit.', ta: 'பூனை கட்டிலுக்குக் கீழே தூங்குகிறது.' },
    { fr: 'Les clés sont dans mon sac.', ta: 'சாவிகள் என் பையில் இருக்கின்றன.' },
    { fr: 'La voiture est devant la maison.', ta: 'கார் வீட்டுக்கு முன்னால் இருக்கிறது.' },
    { fr: 'La banque est en face de la poste.', ta: 'வங்கி அஞ்சலகத்துக்கு எதிரில் இருக்கிறது.' },
    { fr: 'J’habite à côté du parc.', ta: 'நான் பூங்காவுக்கு அருகில் வசிக்கிறேன்.' },
    { fr: 'L’école est loin de la gare.', ta: 'பள்ளி ரயில் நிலையத்திலிருந்து தொலைவில் இருக்கிறது.' },
    { fr: 'La pharmacie est entre le café et la boulangerie.', ta: 'மருந்தகம் உணவகத்துக்கும் அடுமனைக்கும் இடையில் இருக்கிறது.' }
  ],
  comparison: {
    ta: 'தமிழ்: பெயர்ச்சொல் + உருபு. பிரெஞ்சு: இடச்சொல் + பெயர்ச்சொல்.',
    items: [
      { fr: 'sur la table', ta: 'மேசையின் மேல்' },
      { fr: 'derrière la porte', ta: 'கதவுக்குப் பின்னால்' },
      { fr: 'près du marché', ta: 'சந்தைக்கு அருகே' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Le livre est ___ la table. (மேல்)', options: ['sur', 'sous', 'dans'], answer: 0, explanation: 'மேல் = sur.' },
      { type: 'choice', prompt: 'Le chien est ___ la chaise. (கீழ்)', options: ['sur', 'sous', 'devant'], answer: 1, explanation: 'கீழ் = sous.' },
      { type: 'choice', prompt: 'La poste est à côté ___ marché.', options: ['de le', 'du', 'de la'], answer: 1, explanation: 'de + le இணைந்து du ஆகிறது.' },
      { type: 'choice', prompt: 'L’eau est ___ la bouteille. (உள்ளே)', options: ['dans', 'entre', 'derrière'], answer: 0, explanation: 'உள்ளே = dans.' }
    ],
    medium: [
      { type: 'fill', prompt: 'J’habite près ___ l’école.', answer: 'de', explanation: 'près de ; l’ முன் மாற்றம் இல்லை.' },
      { type: 'fill', prompt: 'Le café est en face ___ magasins.', answer: 'des', explanation: 'de + les இணைந்து des ஆகிறது.' },
      { type: 'fill', prompt: 'Le parc est ___ la mairie et l’église. (இடையில்)', answer: 'entre', explanation: 'இடையில் = entre … et ….' },
      { type: 'fill', prompt: 'Le jardin est ___ la maison. (பின்னால்)', answer: 'derrière', explanation: 'பின்னால் = derrière.' }
    ],
    hard: [
      { type: 'fix', prompt: 'La banque est à côté de le cinéma.', answer: 'La banque est à côté du cinéma.', explanation: 'de + le இணைந்து du ஆகிறது.' },
      { type: 'fix', prompt: 'Le supermarché est près la gare.', answer: 'Le supermarché est près de la gare.', explanation: 'près-க்குப் பின் de.' },
      { type: 'translate', prompt: 'என் சாவிகள் மேசையின் மேல் இருக்கின்றன.', answer: 'Mes clés sont sur la table.', explanation: 'மேல் = sur ; பன்மை → sont.' },
      { type: 'translate', prompt: 'மருந்தகம் வங்கிக்கு எதிரில் இருக்கிறது.', answer: 'La pharmacie est en face de la banque.', explanation: 'எதிரில் = en face de.' }
    ]
  },
  summary: [
    'இடச்சொல் பெயர்ச்சொல்லுக்கு முன்: sur, sous, dans, devant, derrière, entre.',
    'à côté de, en face de, près de, loin de — de + le → du, de + les → des.',
    'வழி கேட்க: Où est… ? C’est où ?'
  ],
  conversationTips: [
    { fr: 'C’est juste à côté.', ta: 'மிக அருகில் இருக்கிறது என்று சொல்ல.' },
    { fr: 'C’est loin d’ici ?', ta: 'இங்கிருந்து தொலைவா என்று கேட்க.' },
    { fr: 'Je suis devant l’entrée.', ta: 'நண்பரைச் சந்திக்கும்போது நீங்கள் இருக்கும் இடத்தைச் சொல்ல.' }
  ]
};

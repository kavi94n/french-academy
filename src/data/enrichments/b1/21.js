// Leçon B1-21 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "நான் வேலை செய்ய", "நீ புரிந்துகொள்ள" என்று நோக்கம் "-அ" வடிவத்தால் காட்டப்படுகிறது; எழுவாய் (sujet) மாறினாலும் வடிவம் அதே. பிரெஞ்சில் எழுவாய் ஒன்றாக இருந்தால் pour + அடிப்படை வினை, எழுவாய் வேறாக இருந்தால் pour que + subjonctif. இந்த இரண்டு எழுவாய் வேறுபாட்டைக் கவனிப்பதே இந்தப் பாடத்தின் முக்கியப் புள்ளி.',
    mistakes: [
      { wrong: 'Je parle lentement pour tu comprends.', right: 'Je parle lentement pour que tu comprennes.', why: 'வேறு எழுவாய் (sujet) → pour que + subjonctif.' },
      { wrong: 'Je travaille pour que je gagne de l’argent.', right: 'Je travaille pour gagner de l’argent.', why: 'ஒரே எழுவாய் (sujet) → pour + அடிப்படை வினை.' },
      { wrong: 'afin que vous trouvez', right: 'afin que vous trouviez', why: 'afin que → subjonctif.' }
    ],
    tip: 'கேள்வி: செய்பவரும் பயன் பெறுபவரும் ஒருவரா? ஆம் → pour + infinitif ; இல்லை → pour que + subjonctif.'
  },
  objectives: [
    'ஒரே எழுவாய் (sujet) இருக்கும்போது pour / afin de + அடிப்படை வினை பயன்படுத்துதல்.',
    'வேறு எழுவாய் (sujet) இருக்கும்போது pour que / afin que + subjonctif பயன்படுத்துதல்.',
    'pour ne pas, de peur que / de crainte que கொண்டு எதிர்மறை (négation) நோக்கத்தையும் அச்சத்தையும் சொல்லுதல்.'
  ],
  details: [
    {
      title: 'ஒரே எழுவாய் (sujet): அடிப்படை வினை',
      ta: 'A2 நிலையில் "pour" + அடிப்படை வினையைக் கற்றோம் (பாடம் A2-31). இது செயலைச் செய்பவரும் நோக்கத்தை அடைபவரும் ஒருவராக இருக்கும்போது பயன்படுகிறது: "Je travaille pour gagner de l’argent" (நான் வேலை செய்கிறேன், நான் சம்பாதிக்க). முறைசார் நடையில் "afin de". இது மிகவும் எளிய, அடிக்கடி வரும் அமைப்பு; எழுவாய் (sujet) ஒன்றாக இருக்கும்போது "que" கொண்ட அமைப்பைப் பயன்படுத்துவது தவறு.'
    },
    {
      title: 'வேறு எழுவாய் (sujet): subjonctif',
      ta: 'செயலைச் செய்பவர் ஒருவர், நோக்கம் இன்னொருவருக்காக என்றால், "pour que" அல்லது "afin que" + subjonctif தேவை: "Je parle lentement pour que tu comprennes" (நீ புரிந்துகொள்வதற்காக மெதுவாகப் பேசுகிறேன்). இங்கே பேசுபவர் "நான்", புரிந்துகொள்பவர் "நீ". நோக்கம் இன்னும் நடக்காத, விரும்பப்படும் ஒன்று என்பதால் subjonctif (பாடம் B1-18). இந்த வடிவங்களை அடுத்த பாடங்களில் முழுமையாகக் கற்போம்.'
    },
    {
      title: 'எதிர்மறை (négation) நோக்கமும் அச்சமும்',
      ta: 'ஒன்றைத் தவிர்க்கும் நோக்கத்துக்கு, ஒரே எழுவாயுடன் (sujet): "pour ne pas" + அடிப்படை வினை: "Je note tout pour ne pas oublier". வேறு எழுவாயுடன்: "pour que … ne … pas" + subjonctif. ஓர் அச்சம் காரணமாக ஒரு செயலைச் செய்வதற்கு: "de peur que" அல்லது "de crainte que" + subjonctif: "Il est parti tôt de peur qu’il y ait des bouchons" (போக்குவரத்து நெரிசல் இருக்குமோ என்ற பயத்தில் சீக்கிரம் கிளம்பினான்). இவை முறைசார் எழுத்தில் அதிகம்.'
    }
  ],
  rules: [
    { fr: 'même sujet : pour / afin de + infinitif', ta: 'ஒரே எழுவாய் (sujet)' },
    { fr: 'sujets différents : pour que / afin que + subjonctif', ta: 'வேறு எழுவாய் (sujet)' },
    { fr: 'pour ne pas + infinitif · pour que … ne … pas + subjonctif', ta: 'எதிர்மறை (négation) நோக்கம்' },
    { fr: 'de peur que / de crainte que + subjonctif · de peur de + infinitif', ta: 'அச்சம்' }
  ],
  formation: [
    { pattern: 'sujet 1 + verbe + pour que + sujet 2 + subjonctif', ta: 'Je t’envoie le plan pour que tu trouves l’adresse.' },
    { pattern: 'sujet + verbe + pour ne pas + infinitif', ta: 'Je mets un réveil pour ne pas être en retard.' }
  ],
  examples: [
    { fr: 'Je travaille le samedi pour gagner plus.', ta: 'அதிகம் சம்பாதிக்கச் சனிக்கிழமைகளில் வேலை செய்கிறேன்.' },
    { fr: 'Je note tout pour ne pas oublier.', ta: 'மறக்காமல் இருக்க எல்லாவற்றையும் குறித்துக்கொள்கிறேன்.' },
    { fr: 'Parle fort pour que tout le monde entende.', ta: 'எல்லோருக்கும் கேட்கும்படி சத்தமாகப் பேசு.' },
    { fr: 'Je vous envoie le plan afin que vous trouviez l’adresse.', ta: 'முகவரியைக் கண்டுபிடிக்க உங்களுக்கு வரைபடம் அனுப்புகிறேன்.' },
    { fr: 'Je parle lentement pour que tu comprennes.', ta: 'நீ புரிந்துகொள்வதற்காக மெதுவாகப் பேசுகிறேன்.' },
    { fr: 'Ferme la porte pour que le chat ne sorte pas.', ta: 'பூனை வெளியே போகாமல் இருக்கக் கதவை மூடு.' },
    { fr: 'Il est parti tôt de peur qu’il y ait des bouchons.', ta: 'நெரிசல் இருக்குமோ என்ற பயத்தில் சீக்கிரம் கிளம்பினான்.' },
    { fr: 'Afin de réserver, remplissez ce formulaire.', ta: 'முன்பதிவு செய்ய இந்தப் படிவத்தை நிரப்புங்கள்.' }
  ],
  comparison: {
    ta: 'ஒரே எழுவாய் (sujet) ↔ வேறு எழுவாய்.',
    items: [
      { fr: 'Je répète pour comprendre.', ta: 'நான் புரிந்துகொள்ள (ஒரே எழுவாய் (sujet))' },
      { fr: 'Je répète pour que tu comprennes.', ta: 'நீ புரிந்துகொள்ள (வேறு எழுவாய் (sujet))' },
      { fr: 'Je répète pour ne pas oublier.', ta: 'மறக்காமல் இருக்க' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'J’économise ___ acheter une maison.', options: ['pour', 'pour que', 'parce que'], answer: 0, explanation: 'ஒரே எழுவாய் (sujet) → pour + அடிப்படை வினை.' },
      { type: 'choice', prompt: 'Je parle lentement pour que tu ___ .', options: ['comprends', 'comprennes', 'comprendre'], answer: 1, explanation: 'சரியான வடிவம்: pour que → subjonctif.' },
      { type: 'choice', prompt: 'Je note tout pour ___ oublier.', options: ['ne pas', 'pas', 'que ne'], answer: 0, explanation: 'pour ne pas + அடிப்படை வினை.' },
      { type: 'choice', prompt: '___ de réserver, appelez ce numéro.', options: ['Afin', 'Pour que', 'Parce'], answer: 0, explanation: 'afin de + அடிப்படை வினை.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Parle fort pour que tout le monde ___ . (entendre)', answer: 'entende', explanation: 'சரியான வடிவம்: pour que + subjonctif.' },
      { type: 'fill', prompt: 'Je vous écris afin que vous ___ le dossier. (envoyer)', answer: 'envoyiez', explanation: 'சரியான வடிவம்: afin que + subjonctif; vous → envoyiez.' },
      { type: 'fill', prompt: 'Il est parti tôt de ___ qu’il y ait des bouchons.', answer: 'peur', explanation: 'சரியான வடிவம்: de peur que.' },
      { type: 'fill', prompt: 'Ferme la fenêtre pour que le bébé ___ ait pas froid.', answer: 'n’', accept: ["n'"], explanation: 'சரியான வடிவம்: pour que … ne … pas.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je travaille pour que je paie mon loyer.', answer: 'Je travaille pour payer mon loyer.', explanation: 'ஒரே எழுவாய் (sujet) → pour + அடிப்படை வினை.' },
      { type: 'fix', prompt: 'Je t’explique pour que tu comprends.', answer: 'Je t’explique pour que tu comprennes.', accept: ["Je t'explique pour que tu comprennes."], explanation: 'சரியான வடிவம்: pour que → subjonctif.' },
      { type: 'translate', prompt: 'நீ புரிந்துகொள்வதற்காக மெதுவாகப் பேசுகிறேன்.', answer: 'Je parle lentement pour que tu comprennes.', explanation: 'வேறு எழுவாய் (sujet) → pour que + subjonctif.' },
      { type: 'translate', prompt: 'மறக்காமல் இருக்க எல்லாவற்றையும் குறித்துக்கொள்கிறேன்.', answer: 'Je note tout pour ne pas oublier.', explanation: 'pour ne pas + அடிப்படை வினை.' }
    ]
  },
  summary: [
    'ஒரே எழுவாய் (sujet): pour / afin de + அடிப்படை வினை.',
    'வேறு எழுவாய் (sujet): pour que / afin que + subjonctif.',
    'pour ne pas + அடிப்படை வினை; de peur que + subjonctif.'
  ],
  conversationTips: [
    { fr: 'Je te le dis pour que tu le saches.', ta: 'நீ தெரிந்துகொள்வதற்காகவே சொல்கிறேன்.' },
    { fr: 'Je t’appelle pour te demander un service.', ta: 'உன்னிடம் ஓர் உதவி கேட்க அழைக்கிறேன்.' },
    { fr: 'C’est pour quoi faire ?', ta: 'இது எதற்காக?' }
  ]
};

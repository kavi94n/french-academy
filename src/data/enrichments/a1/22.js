// Leçon A1-22 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "அவனுடைய", "அவளுடைய" என்று உடைமையாளரின் (possession) பால் தெரிகிறது. பிரெஞ்சில் son, sa, ses உடைமையாளரைக் காட்டுவதில்லை; உடைமைப் பொருளின் பாலையும் எண்ணையும் காட்டுகின்றன: sa voiture = அவனுடைய கார் அல்லது அவளுடைய கார்.',
    mistakes: [
      { wrong: 'Pierre aime son voiture.', right: 'Pierre aime sa voiture.', why: 'voiture பெண்பால் → sa ; உடைமையாளர் ஆண் என்பது முக்கியமில்லை.' },
      { wrong: 'ma école', right: 'mon école', why: 'உயிரெழுத்தில் தொடங்கும் பெண்பால் சொல்லுக்கு முன் mon.' },
      { wrong: 'leur enfants', right: 'leurs enfants', why: 'பல பொருட்கள் → leurs.' }
    ],
    tip: 'உடைமைச் சொல்லைத் (possessif) தேர்ந்தெடுக்கும் முன் இரண்டு கேள்விகள்: யாருடையது? அந்தப் பொருள் ஆண்பாலா, பெண்பாலா, பன்மையா?'
  },
  objectives: [
    'உடைமைப் (possession) பெயரடைகளை (mon, ma, mes, ton, ta, tes…) சரியாகப் பயன்படுத்துதல்.',
    'உடைமைப் (possession) பொருளின் பால், எண்ணுக்கு ஏற்ப வடிவத்தைத் தேர்ந்தெடுத்தல்.',
    'குடும்பம், பொருட்கள் பற்றிப் பேசும்போது உடைமையைச் (possession) சொல்லுதல்.'
  ],
  details: [
    {
      title: 'ஒருவருக்கு உரியது',
      ta: 'ஒருவருக்கு உரிய பொருளைச் சொல்ல மூன்று வடிவங்கள் உள்ளன: ஆண்பால் பொருளுக்கு ஒன்று, பெண்பால் பொருளுக்கு ஒன்று, பன்மைக்கு ஒன்று. "என்" என்பதற்கு mon, ma, mes; "உன்" என்பதற்கு ton, ta, tes; "அவனுடைய" அல்லது "அவளுடைய" என்பதற்கு son, sa, ses. உதாரணம்: mon frère (என் சகோதரன்), ma sœur (என் சகோதரி), mes parents (என் பெற்றோர்).'
    },
    {
      title: 'பலருக்கு உரியது',
      ta: 'பலருக்கு உரிய பொருளுக்கு ஆண்பால், பெண்பால் வேறுபாடு இல்லை; ஒருமை, பன்மை வேறுபாடு மட்டுமே: "நம்" = notre, nos ; "உங்கள்" = votre, vos ; "அவர்களுடைய" = leur, leurs. மரியாதையாக ஒருவரிடம் பேசும்போதும் votre பயன்படுகிறது: "Votre nom, s’il vous plaît ?" (உங்கள் பெயர், தயவுசெய்து?).'
    },
    {
      title: 'முக்கியமான இரண்டு விதிகள்',
      ta: 'முதல் விதி: சொல் பொருளுடன் இணக்கம் (accord) பெறுகிறது, உடைமையாளருடன் (possession) அல்ல. ஒரு பெண் தன் சகோதரனைப் பற்றிப் பேசினாலும் "son frère" என்றுதான் சொல்ல வேண்டும். இரண்டாம் விதி: உயிரெழுத்தில் தொடங்கும் பெண்பால் சொல்லுக்கு முன் ma, ta, sa என்பவை mon, ton, son ஆகின்றன; இது ஒலியை எளிதாக்குகிறது: mon amie, ton école, son adresse.'
    }
  ],
  rules: [
    { fr: 'mon / ma / mes · ton / ta / tes · son / sa / ses', ta: 'ஒருவருக்கு உரியது' },
    { fr: 'notre / nos · votre / vos · leur / leurs', ta: 'பலருக்கு உரியது' },
    { fr: 'ma, ta, sa → mon, ton, son devant voyelle', ta: 'உயிரெழுத்துக்கு முன்' },
    { fr: 'L’accord se fait avec l’objet possédé.', ta: 'பொருளுடன் இணக்கம் (accord)' }
  ],
  formation: [
    { pattern: 'possessif + nom (genre et nombre de l’objet)', ta: 'sa maison (அவனுடைய / அவளுடைய வீடு)' },
    { pattern: 'C’est + possessif + nom', ta: 'C’est mon livre. இது என் புத்தகம்.' }
  ],
  examples: [
    { fr: 'Voici ma femme et mes enfants.', ta: 'இவர் என் மனைவி, இவர்கள் என் குழந்தைகள்.' },
    { fr: 'Mon père travaille à Paris.', ta: 'என் அப்பா பாரிஸில் வேலை செய்கிறார்.' },
    { fr: 'C’est ton téléphone ?', ta: 'இது உன் கைப்பேசியா?' },
    { fr: 'Anita adore son frère.', ta: 'அனிதாவுக்குத் தன் சகோதரனை மிகவும் பிடிக்கும்.' },
    { fr: 'Notre appartement est petit.', ta: 'எங்கள் அடுக்குமாடி வீடு சிறியது.' },
    { fr: 'Votre adresse, s’il vous plaît ?', ta: 'உங்கள் முகவரி, தயவுசெய்து?' },
    { fr: 'Les voisins promènent leur chien.', ta: 'அண்டை வீட்டார் தங்கள் நாயை நடக்க அழைத்துச் செல்கிறார்கள்.' },
    { fr: 'Mon amie habite à Lyon.', ta: 'என் தோழி லியோனில் வசிக்கிறாள்.' }
  ],
  comparison: {
    ta: 'தமிழ்: உடைமையாளரின் (possession) பால் தெரிகிறது. பிரெஞ்சு: பொருளின் பால் தெரிகிறது.',
    items: [
      { fr: 'son livre', ta: 'அவனுடைய புத்தகம் / அவளுடைய புத்தகம்' },
      { fr: 'sa voiture', ta: 'அவனுடைய கார் / அவளுடைய கார்' },
      { fr: 'ses clés', ta: 'அவனுடைய சாவிகள் / அவளுடைய சாவிகள்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '___ sœur (என்)', options: ['mon', 'ma', 'mes'], answer: 1, explanation: 'sœur பெண்பால் ஒருமை → ma.' },
      { type: 'choice', prompt: '___ parents (என்)', options: ['mon', 'ma', 'mes'], answer: 2, explanation: 'பன்மை → mes.' },
      { type: 'choice', prompt: '___ école (என்)', options: ['ma', 'mon', 'mes'], answer: 1, explanation: 'உயிரெழுத்தில் தொடங்கும் பெண்பால் சொல் → mon.' },
      { type: 'choice', prompt: 'Paul aime ___ voiture.', options: ['son', 'sa', 'ses'], answer: 1, explanation: 'voiture பெண்பால் → sa.' }
    ],
    medium: [
      { type: 'fill', prompt: 'C’est ___ livre ? (உன்)', answer: 'ton', explanation: 'livre ஆண்பால் → ton.' },
      { type: 'fill', prompt: '___ maison est grande. (எங்கள்)', answer: 'Notre', explanation: 'நம் / எங்கள், ஒருமை → notre.' },
      { type: 'fill', prompt: 'Ils aiment ___ enfants. (அவர்களுடைய)', answer: 'leurs', explanation: 'பல குழந்தைகள் → leurs.' },
      { type: 'fill', prompt: '___ nom, s’il vous plaît ? (உங்கள்)', answer: 'Votre', explanation: 'மரியாதை, ஒருமை → votre.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Marie téléphone à son mère.', answer: 'Marie téléphone à sa mère.', explanation: 'mère பெண்பால் → sa.' },
      { type: 'fix', prompt: 'C’est ma amie.', answer: 'C’est mon amie.', explanation: 'உயிரெழுத்துக்கு முன் mon.' },
      { type: 'translate', prompt: 'இவர் என் சகோதரன்.', answer: 'C’est mon frère.', accept: ['Voici mon frère.'], explanation: 'frère ஆண்பால் → mon.' },
      { type: 'translate', prompt: 'அவளுடைய குழந்தைகள் பள்ளியில் இருக்கிறார்கள்.', answer: 'Ses enfants sont à l’école.', explanation: 'பன்மை → ses.' }
    ]
  },
  summary: [
    'mon / ma / mes, ton / ta / tes, son / sa / ses ; notre / nos, votre / vos, leur / leurs.',
    'உடைமைச் சொல் (possessif) பொருளின் பால், எண்ணுடன் இணக்கம் (accord) பெறுகிறது.',
    'உயிரெழுத்தில் தொடங்கும் பெண்பால் சொல்லுக்கு முன் mon, ton, son.'
  ],
  conversationTips: [
    { fr: 'Je vous présente ma femme.', ta: 'உங்கள் மனைவியை அறிமுகப்படுத்த.' },
    { fr: 'C’est à qui ? — C’est à moi.', ta: 'இது யாருடையது? — என்னுடையது.' },
    { fr: 'Votre numéro de téléphone, s’il vous plaît ?', ta: 'அலுவலகங்களில் கேட்கப்படும் கேள்வி.' }
  ]
};

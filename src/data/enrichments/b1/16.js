// Leçon B1-16 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "எந்த", "எது", "எவை" ஆகியவை பாலுக்கு ஏற்ப மாறுவதில்லை. பிரெஞ்சில் quel (பெயர்ச்சொல்லுடன்) மற்றும் lequel (பெயர்ச்சொல்லுக்குப் பதில்) இரண்டும் பால், எண்ணுக்கு ஏற்ப நான்கு வடிவங்கள் எடுக்கின்றன. quel-இன் நான்கு வடிவங்களும் ஒரே மாதிரி ஒலிக்கின்றன; எழுத்தில் மட்டும் வேறுபாடு.',
    mistakes: [
      { wrong: 'Quel est ta couleur préférée ?', right: 'Quelle est ta couleur préférée ?', why: 'couleur பெண்பால் → quelle.' },
      { wrong: 'Lequel robe tu préfères ?', right: 'Quelle robe tu préfères ? / Laquelle tu préfères ?', why: 'பெயர்ச்சொல்லுடன் quel; தனியாக lequel.' },
      { wrong: 'À lequel tu penses ?', right: 'Auquel tu penses ?', why: 'à + lequel → auquel.' }
    ],
    tip: 'வியப்புக்கும் quel: "Quelle chance !" (என்ன அதிர்ஷ்டம்!), "Quel dommage !" (என்ன வருத்தம்!).'
  },
  objectives: [
    'quel, quelle, quels, quelles கொண்டு பெயர்ச்சொல்லுடன் கேள்வி கேட்டல், வியப்பைச் சொல்லுதல்.',
    'lequel, laquelle, lesquels, lesquelles கொண்டு பல தேர்வுகளில் ஒன்றைக் கேட்டல்.',
    'à, de உடன் சுருங்கும் வடிவங்களைப் பயன்படுத்துதல் (auquel, duquel).'
  ],
  details: [
    {
      title: 'quel: பெயர்ச்சொல்லுடன்',
      ta: '"quel" ஒரு கேள்விப் பெயரடை (adjectif); அது ஒரு பெயர்ச்சொல்லுடன் வருகிறது, அல்லது être-க்கு முன் வந்து பின்னால் வரும் பெயர்ச்சொல்லைக் குறிக்கிறது. அது அந்தப் பெயர்ச்சொல்லின் பால், எண்ணைப் பின்பற்றுகிறது: நான்கு வடிவங்கள், ஒரே ஒலி. "Quelle est ta couleur préférée ?" (உனக்குப் பிடித்த நிறம் எது?) — couleur பெண்பால். முன்னிடைச்சொல்லும் (préposition) முன்னால் வரலாம்: "À quelle heure ?", "Dans quel quartier ?". வியப்பைச் சொல்லவும் இதுவே: "Quelle surprise !".'
    },
    {
      title: 'lequel: பெயர்ச்சொல்லுக்குப் பதில்',
      ta: 'பல தேர்வுகள் கண்முன் இருக்கும்போது, பெயர்ச்சொல்லை மீண்டும் சொல்லாமல் "எது?" என்று கேட்க "lequel" பயன்படுகிறது. அது சுட்டிடைச்சொல்லும் quel-உம் இணைந்த சொல்; இரண்டு பகுதிகளும் மாறுகின்றன: lequel, laquelle, lesquels, lesquelles. "J’ai deux robes. Laquelle tu préfères ?" (எது உனக்குப் பிடிக்கும்?). "de" உடன் தேர்வின் தொகுப்பைச் சொல்லலாம்: "Lequel de ces films ?". கடையிலும் உணவகத்திலும் இது அடிக்கடி கேட்கப்படுகிறது.'
    },
    {
      title: 'சுருங்கும் வடிவங்கள்',
      ta: 'lequel-இல் சுட்டிடைச்சொல் உள்ளதால், அதற்கு முன் à அல்லது de வந்தால் இரண்டும் இணைந்து ஒரே சொல்லாகச் சுருங்குகின்றன (பாடம் A1-21-இல் கற்ற au, du போலவே). ஆண் ஒருமை, ஆண் பன்மை, பெண் பன்மை ஆகியவற்றில் இந்தச் சுருக்கம் நடக்கிறது; பெண் ஒருமையில் சுருக்கம் இல்லை, இரண்டு சொற்களும் தனித்தனியாக நிற்கின்றன (முழு அட்டவணை விதிகள் பகுதியில்). எடுத்துக்காட்டு: மூன்று வேட்பாளர்கள் இருக்கும்போது "Auquel penses-tu ?" (யாரைப் பற்றி நினைக்கிறாய்?). இவை எழுத்திலும் முறைசார் பேச்சிலும் அதிகம் வருகின்றன; பின்னர் தொடர்புப் பிரதிப்பெயர்களாகவும் (pronom) மீண்டும் சந்திப்போம்.'
    }
  ],
  rules: [
    { fr: 'quel (m. sg.) · quelle (f. sg.) · quels (m. pl.) · quelles (f. pl.) + nom', ta: 'கேள்விப் பெயரடை (adjectif)' },
    { fr: 'Quelle est … ? · À quelle heure … ? · Quelle chance !', ta: 'பயன்கள்' },
    { fr: 'lequel · laquelle · lesquels · lesquelles (+ de + ensemble)', ta: 'கேள்விப் பிரதிப்பெயர் (pronom)' },
    { fr: 'auquel · auxquels · auxquelles · duquel · desquels · desquelles · à laquelle · de laquelle', ta: 'சுருக்கம்' }
  ],
  formation: [
    { pattern: 'Quel(le)(s) + nom + verbe + sujet ?', ta: 'Quels livres lisez-vous ?' },
    { pattern: 'Lequel / Laquelle + de + ces + nom + verbe ?', ta: 'Laquelle de ces chemises est la moins chère ?' }
  ],
  examples: [
    { fr: 'Quelle est ta couleur préférée ?', ta: 'உனக்குப் பிடித்த நிறம் எது?' },
    { fr: 'Quels livres lisez-vous en ce moment ?', ta: 'இப்போது நீங்கள் எந்தப் புத்தகங்களைப் படிக்கிறீர்கள்?' },
    { fr: 'À quelle heure commence le film ?', ta: 'படம் எத்தனை மணிக்குத் தொடங்குகிறது?' },
    { fr: 'J’ai deux robes. Laquelle tu préfères ?', ta: 'என்னிடம் இரண்டு உடைகள். எது உனக்குப் பிடிக்கும்?' },
    { fr: 'Lequel de ces téléphones est le meilleur ?', ta: 'இந்தத் தொலைபேசிகளில் எது சிறந்தது?' },
    { fr: 'Il y a trois options. Auxquelles avez-vous pensé ?', ta: 'மூன்று வாய்ப்புகள் உள்ளன. எவற்றைப் பற்றி நினைத்தீர்கள்?' },
    { fr: 'Quelle surprise !', ta: 'என்ன ஆச்சரியம்!' },
    { fr: 'Quel dommage que tu ne puisses pas venir !', ta: 'நீ வர முடியாதது எவ்வளவு வருத்தம்!' }
  ],
  comparison: {
    ta: 'quel ↔ lequel.',
    items: [
      { fr: 'Quel film tu veux voir ?', ta: 'எந்தப் படம்? (பெயர்ச்சொல்லுடன்)' },
      { fr: 'Lequel tu veux voir ?', ta: 'எதை? (பெயர்ச்சொல்லுக்குப் பதில்)' },
      { fr: 'Auquel tu penses ?', ta: 'எதைப் பற்றி நினைக்கிறாய்? (à + lequel)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '___ heure est-il ?', options: ['Quel', 'Quelle', 'Laquelle'], answer: 1, explanation: 'heure பெண்பால் → quelle.' },
      { type: 'choice', prompt: '___ films aimes-tu ?', options: ['Quels', 'Quelles', 'Lesquels'], answer: 0, explanation: 'films ஆண் பன்மை, பெயர்ச்சொல்லுடன் → quels.' },
      { type: 'choice', prompt: 'Voici deux sacs. ___ préfères-tu ?', options: ['Quel', 'Lequel', 'Laquelle'], answer: 1, explanation: 'sac ஆண்பால், பெயர்ச்சொல் இல்லாமல் → lequel.' },
      { type: 'choice', prompt: '___ chance !', options: ['Quelle', 'Laquelle', 'Quel'], answer: 0, explanation: 'chance பெண்பால் → Quelle chance !' }
    ],
    medium: [
      { type: 'fill', prompt: 'Il y a trois chemises. ___ est la moins chère ?', answer: 'Laquelle', explanation: 'chemise பெண்பால் → laquelle.' },
      { type: 'fill', prompt: 'Ces candidats ? ___ penses-tu ? (à + lesquels)', answer: 'Auxquels', explanation: 'சரியான வடிவம்: à + lesquels → auxquels.' },
      { type: 'fill', prompt: '___ est votre adresse ?', answer: 'Quelle', explanation: 'adresse பெண்பால் → quelle.' },
      { type: 'fill', prompt: 'De ces deux livres, ___ parles-tu ? (de + lequel)', answer: 'duquel', explanation: 'சரியான வடிவம்: de + lequel → duquel.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Quel est ta date de naissance ?', answer: 'Quelle est ta date de naissance ?', explanation: 'date பெண்பால் → quelle.' },
      { type: 'fix', prompt: 'À lequel tu penses ?', answer: 'Auquel tu penses ?', accept: ['Auquel penses-tu ?'], explanation: 'சரியான வடிவம்: à + lequel → auquel.' },
      { type: 'translate', prompt: 'உனக்குப் பிடித்த நிறம் எது?', answer: 'Quelle est ta couleur préférée ?', explanation: 'couleur பெண்பால் → quelle.' },
      { type: 'translate', prompt: 'இந்தத் தொலைபேசிகளில் எது சிறந்தது?', answer: 'Lequel de ces téléphones est le meilleur ?', explanation: 'lequel de + தொகுப்பு.' }
    ]
  },
  summary: [
    'quel, quelle, quels, quelles + பெயர்ச்சொல் (ஒரே ஒலி); வியப்பு: Quelle surprise !',
    'lequel, laquelle, lesquels, lesquelles — பெயர்ச்சொல்லுக்குப் பதில், பல தேர்வுகளில் ஒன்று.',
    'auquel, auxquels, duquel, desquels ; à laquelle, de laquelle.'
  ],
  conversationTips: [
    { fr: 'Lequel vous me conseillez ?', ta: 'எதைப் பரிந்துரைக்கிறீர்கள்? (கடையில்)' },
    { fr: 'Tu es dans quelle classe ?', ta: 'நீ எந்த வகுப்பில் இருக்கிறாய்?' },
    { fr: 'Quel temps fait-il chez toi ?', ta: 'உன் ஊரில் வானிலை எப்படி?' }
  ]
};

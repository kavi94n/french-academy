// Leçon A1-19 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழ் எழுத்தில் பெரிய எழுத்து, சிறிய எழுத்து என்ற வேறுபாடு இல்லை. பிரெஞ்சில் இயற்பெயர் பெரிய எழுத்தில் தொடங்குகிறது; ஆனால் மொழிகள், நாட்கள், மாதங்கள், நாட்டினப் பெயரடைகள் (adjectif) சிறிய எழுத்தில். மேலும் நாடுகள், ஆறுகள் போன்ற இயற்பெயர்களுக்கும் article உண்டு.',
    mistakes: [
      { wrong: 'Je parle Français.', right: 'Je parle français.', why: 'மொழியின் பெயர் சிறிய எழுத்தில்.' },
      { wrong: 'Je visite France.', right: 'Je visite la France.', why: 'நாட்டின் பெயருக்கு article வேண்டும்.' }
    ],
    tip: 'ஒரு சொல் மனிதர்களைக் குறிக்கிறதா (les Français) அல்லது பண்பைக் குறிக்கிறதா (un film français) என்று பார்த்துப் பெரிய எழுத்தைத் தேர்ந்தெடுங்கள்.'
  },
  objectives: [
    'பொதுப்பெயரையும் (une ville) இயற்பெயரையும் (Lyon) வேறுபடுத்துதல்.',
    'பெரிய எழுத்தை எங்கே பயன்படுத்த வேண்டும், எங்கே கூடாது என்று அறிதல்.',
    'நாடு, ஆறு போன்ற இயற்பெயர்களுடன் article பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'பொதுப்பெயர், இயற்பெயர்',
      ta: 'பொதுப்பெயர் (nom commun) ஒரு வகைப் பொருளைக் குறிக்கிறது: une ville (ஒரு நகரம்), un pays (ஒரு நாடு), un garçon (ஒரு பையன்). இது சிறிய எழுத்தில் தொடங்குகிறது. இயற்பெயர் (nom propre) குறிப்பிட்ட ஒன்றைக் குறிக்கிறது: Lyon, la France, Priya, la Seine. இது பெரிய எழுத்தில் தொடங்குகிறது.'
    },
    {
      title: 'பெரிய எழுத்து எப்போது?',
      ta: 'மக்களின் பெயர், நகரம், நாடு, ஆறு, மலை ஆகியவற்றுக்குப் பெரிய எழுத்து. நாட்டு மக்களைக் குறிக்கும் பெயர்ச்சொல்லுக்கும் பெரிய எழுத்து: les Français, un Tamoul. ஆனால் மொழியின் பெயர், நாட்டினப் பெயரடை (adjectif), வாரத்தின் நாட்கள், மாதங்கள் ஆகியவை சிறிய எழுத்தில்: le français, un film indien, lundi, janvier.'
    },
    {
      title: 'இயற்பெயருடன் article',
      ta: 'நகரங்களுக்கும் மனிதர்களுக்கும் article இல்லை: Paris, Arun. ஆனால் நாடுகள், ஆறுகள், மலைகள், கடல்கள் ஆகியவற்றுக்கு article உண்டு: la France, le Sri Lanka, la Seine, les Alpes. தமிழில் இயற்பெயருக்கு முன் சொல் இல்லாததால் இது புதிய பழக்கம்.'
    }
  ],
  rules: [
    { fr: 'nom commun : minuscule (une ville, un fleuve)', ta: 'பொதுப்பெயர் — சிறிய எழுத்து' },
    { fr: 'nom propre : majuscule (Lyon, Priya, la Seine)', ta: 'இயற்பெயர் — பெரிய எழுத்து' },
    { fr: 'les Français (personnes) · le français (langue) · français (adjectif)', ta: 'மக்கள் பெரிய எழுத்து; மொழி, பெயரடை (adjectif) சிறிய எழுத்து' },
    { fr: 'pays, fleuves, montagnes : avec article (la France, la Seine)', ta: 'நாடு, ஆறு, மலை — article உடன்' }
  ],
  formation: [
    { pattern: 'un / une + nom commun → nom propre', ta: 'வகை → பெயர் : une ville → Lyon, un fleuve → la Seine' },
    { pattern: 'Les + nationalité (majuscule) + parlent + langue (minuscule)', ta: 'Les Français parlent français.' }
  ],
  examples: [
    { fr: 'Lyon est une grande ville.', ta: 'லியோன் ஒரு பெரிய நகரம்.' },
    { fr: 'La Seine traverse Paris.', ta: 'செய்ன் நதி பாரிஸ் வழியாக ஓடுகிறது.' },
    { fr: 'Priya habite au Canada.', ta: 'பிரியா கனடாவில் வசிக்கிறாள்.' },
    { fr: 'Les Français mangent du pain.', ta: 'பிரெஞ்சுக்காரர்கள் ரொட்டி சாப்பிடுகிறார்கள்.' },
    { fr: 'Je parle tamoul et français.', ta: 'நான் தமிழும் பிரெஞ்சும் பேசுவேன்.' },
    { fr: 'C’est un film indien.', ta: 'இது ஒரு இந்தியத் திரைப்படம்.' },
    { fr: 'Nous visitons l’Inde en janvier.', ta: 'நாங்கள் ஜனவரியில் இந்தியாவுக்குச் சுற்றுலா போகிறோம்.' },
    { fr: 'Les Alpes sont belles.', ta: 'ஆல்ப்ஸ் மலைகள் அழகானவை.' }
  ],
  comparison: {
    ta: 'ஒரே சொல் பெரிய எழுத்தில் மனிதர்களையும், சிறிய எழுத்தில் மொழியையோ பண்பையோ குறிக்கலாம்.',
    items: [
      { fr: 'un Français', ta: 'ஒரு பிரெஞ்சுக்காரர் (மனிதர்)' },
      { fr: 'le français', ta: 'பிரெஞ்சு மொழி' },
      { fr: 'un vin français', ta: 'பிரெஞ்சு ஒயின் (பெயரடை — adjectif)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Quelle forme est correcte ?', options: ['Je parle Tamoul.', 'Je parle tamoul.', 'je parle Tamoul.'], answer: 1, explanation: 'மொழியின் பெயர் சிறிய எழுத்தில்; வாக்கியத்தின் முதல் எழுத்து பெரியது.' },
      { type: 'choice', prompt: '« ville » est…', options: ['un nom commun', 'un nom propre', 'un verbe'], answer: 0, explanation: 'ville = பொதுவாக ஒரு நகரம் → பொதுப்பெயர்.' },
      { type: 'choice', prompt: 'Les ___ aiment le cricket.', options: ['indiens', 'Indiens', 'indien'], answer: 1, explanation: 'மக்களைக் குறிக்கும் பெயர்ச்சொல் → பெரிய எழுத்து: les Indiens.' },
      { type: 'choice', prompt: 'Je visite ___ France.', options: ['—', 'la', 'le'], answer: 1, explanation: 'நாட்டுக்கு article: la France.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Nous sommes le 3 ___. (ஜனவரி)', answer: 'janvier', explanation: 'மாதம் சிறிய எழுத்தில்: janvier.' },
      { type: 'fill', prompt: '___ Seine est un fleuve.', answer: 'La', explanation: 'ஆறுக்கு article: la Seine.' },
      { type: 'fill', prompt: 'C’est une voiture ___. (பிரெஞ்சு)', answer: 'française', explanation: 'பெயரடை (adjectif) சிறிய எழுத்தில், பெண்பால்: française.' },
      { type: 'fill', prompt: 'Les ___ parlent tamoul. (தமிழர்கள்)', answer: 'Tamouls', explanation: 'மக்கள் → பெரிய எழுத்து: les Tamouls.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Le Lundi, je travaille.', answer: 'Le lundi, je travaille.', explanation: 'வாரத்தின் நாள் சிறிய எழுத்தில்.' },
      { type: 'fix', prompt: 'J’aime beaucoup France.', answer: 'J’aime beaucoup la France.', explanation: 'நாட்டுக்கு article வேண்டும்.' },
      { type: 'translate', prompt: 'பிரெஞ்சுக்காரர்கள் பிரெஞ்சு பேசுகிறார்கள்.', answer: 'Les Français parlent français.', explanation: 'மக்கள் பெரிய எழுத்து; மொழி சிறிய எழுத்து.' },
      { type: 'translate', prompt: 'பாரிஸ் ஒரு அழகான நகரம்.', answer: 'Paris est une belle ville.', explanation: 'நகரத்தின் பெயருக்கு article இல்லை; ville பொதுப்பெயர்.' }
    ]
  },
  summary: [
    'பொதுப்பெயர் சிறிய எழுத்தில், இயற்பெயர் பெரிய எழுத்தில்.',
    'மக்கள் பெரிய எழுத்து (les Français); மொழி, பெயரடை (adjectif), நாள், மாதம் சிறிய எழுத்து.',
    'நாடு, ஆறு, மலை → article உடன்; நகரம், மனிதர் → article இல்லாமல்.'
  ],
  conversationTips: [
    { fr: 'Vous êtes d’où ? — De Jaffna, au Sri Lanka.', ta: 'ஊரும் நாடும் சொல்ல: நகரம் article இல்லாமல், நாடு article உடன்.' },
    { fr: 'Vous parlez quelle langue ?', ta: 'மொழியைக் கேட்க; பதிலில் மொழி சிறிய எழுத்தில் எழுதப்படும்.' },
    { fr: 'C’est un plat sri-lankais.', ta: 'உணவைப் பற்றிச் சொல்ல: நாட்டினப் பெயரடை (adjectif) சிறிய எழுத்தில்.' }
  ]
};

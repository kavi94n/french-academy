// Leçon B2-19 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "நான் எழுதும் பேனா", "நான் பங்கேற்கும் போட்டி" என்று பெயரெச்சத்தால் உறவுப் பெயர்ச்சொற்கள் இல்லாமலே இணைக்கிறோம். பிரெஞ்சில் முன்னிடைச்சொல்லுடன் (préposition) வரும் வினைகளுக்கு (penser à, participer à, travailler dans) கூட்டுத் தொடர்புச் சுட்டுப்பெயர் (pronom) தேவை, அது பெயர்ச்சொல்லின் பால், எண்ணுடன் இணங்குகிறது.',
    mistakes: [
      { wrong: 'la raison pour qui je pars', right: 'la raison pour laquelle je pars', why: 'பொருளுக்கு (raison) → laquelle.' },
      { wrong: 'le projet à lequel je pense', right: 'le projet auquel je pense', why: 'à + lequel → auquel.' },
      { wrong: 'les questions auxquels il a répondu', right: 'les questions auxquelles il a répondu', why: 'questions பெண்பால் பன்மை → auxquelles.' }
    ],
    tip: 'முதலில் வினையின் முன்னிடைச்சொல்லைக் (préposition) கண்டுபிடியுங்கள் (penser à → auquel), பிறகு பெயர்ச்சொல்லின் பாலையும் எண்ணையும் பாருங்கள்.'
  },
  objectives: [
    'முன்னிடைச்சொல்லுக்குப் (préposition) பின் lequel, laquelle, lesquels, lesquelles ஆகியவற்றைப் பயன்படுத்துதல்.',
    'à, de உடன் இணையும் வடிவங்களை அமைத்தல் (auquel, à laquelle, auxquels; duquel, de laquelle, desquels).',
    'மனிதர்களுக்கு qui, பொருள்களுக்கு lequel என்று தேர்ந்தெடுத்தலும் dont உடன் வேறுபடுத்துதலும்.'
  ],
  details: [
    {
      title: 'முன்னிடைச்சொல்லுக்குப் (préposition) பின்',
      ta: 'ஒரு வினை முன்னிடைச்சொல்லுடன் (préposition) வரும்போது (… உடன் எழுதுதல், … க்காகப் புறப்படுதல், … இல் வேலை செய்தல்), உறவு வாக்கியத்தில் அந்த முன்னிடைச்சொல்லுக்குப் பின் ஒரு கூட்டுச் சுட்டுப்பெயர் (pronom) வருகிறது. அது குறிக்கும் பெயர்ச்சொல்லின் பால், எண்ணுக்கு ஏற்ப நான்கு வடிவங்கள் உள்ளன (விதிகள் பகுதியில்). உதாரணம்: நான் எழுதும் பேனா, நான் புறப்படுவதற்கான காரணம். தமிழில் இந்த இணைப்பு பெயரெச்சத்தில் மறைந்திருக்கிறது; பிரெஞ்சில் அது வெளிப்படையாக எழுதப்பட வேண்டும்.'
    },
    {
      title: 'à, de உடன் இணைவு',
      ta: 'முன்னிடைச்சொல் (préposition) "à" ஆக இருந்தால் அது சுட்டுப்பெயருடன் (pronom) சுருங்குகிறது: ஆண்பால் ஒருமை "auquel", ஆண் பன்மை "auxquels", பெண் பன்மை "auxquelles"; பெண் ஒருமை மட்டும் சுருங்காது. "நினைத்தல்", "பங்கேற்றல்", "பதிலளித்தல்" போன்ற வினைகள் "à" எடுக்கின்றன. "de" உடன் நீண்ட முன்னிடைச் சொற்றொடர்கள் (அருகில், நடுவில், காரணமாக) வரும்போது "duquel", "desquels", "desquelles" வருகின்றன: நான் வசிக்கும் இடத்துக்கு அருகிலுள்ள பூங்கா.'
    },
    {
      title: 'qui, dont, lequel',
      ta: 'மனிதர்களைக் குறிக்கும்போது முன்னிடைச்சொல்லுக்குப் (préposition) பின் "qui" பயன்படுத்துவது இயல்பானது: நான் பயணம் செய்யும் நண்பன். பொருள்களுக்கு எப்போதும் கூட்டுச் சுட்டுப்பெயர் (pronom). "de" மட்டும் தனியாக வரும்போது (… பற்றிப் பேசுதல், … தேவைப்படுதல்) "dont" பயன்படுகிறது, "duquel" அல்ல: நான் பேசும் புத்தகம். "duquel" நீண்ட சொற்றொடர்களுக்கு மட்டும். இந்தத் தேர்வு B2 எழுத்தில் நுணுக்கத்தைக் காட்டுகிறது; முறையான கடிதங்களில் மிகவும் பயனுள்ளது.'
    }
  ],
  rules: [
    { fr: 'préposition + lequel / laquelle / lesquels / lesquelles', ta: 'அடிப்படை வடிவங்கள்' },
    { fr: 'à : auquel · à laquelle · auxquels · auxquelles', ta: 'à உடன்' },
    { fr: 'de (locution) : près duquel · à côté de laquelle · au milieu desquels', ta: 'de உடன்' },
    { fr: 'personnes : préposition + qui · de seul → dont', ta: 'qui, dont' }
  ],
  formation: [
    { pattern: 'nom + préposition + lequel (accordé) + sujet + verbe', ta: 'l’entreprise dans laquelle il travaille' },
    { pattern: 'nom + auquel / à laquelle + sujet + verbe en « à »', ta: 'le projet auquel je pense (penser à)' }
  ],
  examples: [
    { fr: 'Voici la raison pour laquelle je suis ici.', ta: 'நான் இங்கே இருப்பதற்கான காரணம் இதுதான்.' },
    { fr: 'L’entreprise dans laquelle il travaille recrute.', ta: 'அவன் வேலை செய்யும் நிறுவனம் ஆட்களைச் சேர்க்கிறது.' },
    { fr: 'C’est le concours auquel elle participe.', ta: 'இதுதான் அவள் பங்கேற்கும் போட்டி.' },
    { fr: 'Les problèmes auxquels nous faisons face sont sérieux.', ta: 'நாம் எதிர்கொள்ளும் பிரச்சினைகள் கடுமையானவை.' },
    { fr: 'Le parc près duquel j’habite est très calme.', ta: 'நான் வசிக்கும் இடத்துக்கு அருகிலுள்ள பூங்கா மிகவும் அமைதியானது.' },
    { fr: 'Le stylo avec lequel j’écris ne marche plus.', ta: 'நான் எழுதும் பேனா இனி வேலை செய்யவில்லை.' },
    { fr: 'L’ami avec qui je voyage parle tamoul.', ta: 'நான் பயணம் செய்யும் நண்பன் தமிழ் பேசுகிறான்.' },
    { fr: 'Les questions auxquelles il a répondu étaient difficiles.', ta: 'அவன் பதிலளித்த கேள்விகள் கடினமானவை.' }
  ],
  comparison: {
    ta: 'முன்னிடைச்சொல்லைப் (préposition) பொறுத்துத் தேர்வு.',
    items: [
      { fr: 'le livre dont je parle (parler de)', ta: 'de மட்டும் → dont' },
      { fr: 'le livre auquel je pense (penser à)', ta: 'à → auquel' },
      { fr: 'le livre sans lequel je ne voyage pas', ta: 'பிற முன்னிடைச்சொல் (préposition) → lequel' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'la raison pour ___ je pars', options: ['laquelle', 'lequel', 'qui'], answer: 0, explanation: 'raison பெண்பால் → laquelle.' },
      { type: 'choice', prompt: 'le projet ___ je pense', options: ['auquel', 'à lequel', 'dont'], answer: 0, explanation: 'சரியான வடிவம்: penser à → auquel.' },
      { type: 'choice', prompt: 'l’ami avec ___ je voyage', options: ['qui', 'que', 'dont'], answer: 0, explanation: 'மனிதர் → qui.' },
      { type: 'choice', prompt: 'le livre ___ je parle', options: ['dont', 'duquel', 'auquel'], answer: 0, explanation: 'சரியான வடிவம்: parler de → dont.' }
    ],
    medium: [
      { type: 'fill', prompt: 'les questions ___ il a répondu (répondre à)', answer: 'auxquelles', explanation: 'பெண்பால் பன்மை → auxquelles.' },
      { type: 'fill', prompt: 'le parc près ___ j’habite', answer: 'duquel', explanation: 'சரியான வடிவம்: près de + lequel → duquel.' },
      { type: 'fill', prompt: 'l’entreprise dans ___ il travaille', answer: 'laquelle', explanation: 'entreprise பெண்பால் → laquelle.' },
      { type: 'fill', prompt: 'les concours ___ elle participe (participer à)', answer: 'auxquels', explanation: 'ஆண் பன்மை → auxquels.' }
    ],
    hard: [
      { type: 'fix', prompt: 'C’est le projet à lequel je travaille.', answer: 'C’est le projet auquel je travaille.', accept: ["C'est le projet auquel je travaille."], explanation: 'சரியான வடிவம்: à + lequel → auquel.' },
      { type: 'fix', prompt: 'Voici la raison pour lequel je pars.', answer: 'Voici la raison pour laquelle je pars.', explanation: 'raison பெண்பால் → laquelle.' },
      { type: 'translate', prompt: 'நான் இங்கே இருப்பதற்கான காரணம் இதுதான்.', answer: 'Voici la raison pour laquelle je suis ici.', accept: ['C’est la raison pour laquelle je suis ici.', "C'est la raison pour laquelle je suis ici."], explanation: 'சரியான வடிவம்: pour laquelle.' },
      { type: 'translate', prompt: 'நாம் எதிர்கொள்ளும் பிரச்சினைகள் கடுமையானவை.', answer: 'Les problèmes auxquels nous faisons face sont sérieux.', accept: ['Les problèmes auxquels nous faisons face sont graves.'], explanation: 'சரியான வடிவம்: faire face à → auxquels.' }
    ]
  },
  summary: [
    'முன்னிடைச்சொல் (préposition) + lequel / laquelle / lesquels / lesquelles.',
    'à → auquel, à laquelle, auxquels, auxquelles; de (நீண்ட சொற்றொடர்) → duquel, de laquelle, desquels.',
    'மனிதர்களுக்கு qui; de மட்டும் → dont.'
  ],
  conversationTips: [
    { fr: 'C’est exactement ce à quoi je pensais.', ta: 'நான் நினைத்தது இதுதான்.' },
    { fr: 'Voilà pourquoi je t’appelle.', ta: 'அதனால்தான் உன்னை அழைக்கிறேன்.' },
    { fr: 'C’est quelqu’un sur qui on peut compter.', ta: 'நம்பிக்கை வைக்கக்கூடிய ஒருவர் அவர்.' }
  ]
};

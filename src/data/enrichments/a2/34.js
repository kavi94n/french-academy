// Leçon A2-34 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "விளையாடுவேன்" (பழக்கம்), "விளையாடிக்கொண்டிருந்தேன்" (தொடர்ச்சி) என்று வேறு வடிவங்கள் உள்ளன. பிரெஞ்சின் imparfait இரண்டையும் உள்ளடக்குகிறது: கடந்த காலப் பழக்கம், பின்னணி விவரணை, தொடர்ந்துகொண்டிருந்த செயல். "சிறுவனாக இருந்தபோது…" என்று தொடங்கும் கதைகளுக்கு இது சிறந்தது.',
    mistakes: [
      { wrong: 'Quand j’étais petit, j’ai joué au cricket tous les jours.', right: 'Quand j’étais petit, je jouais au cricket tous les jours.', why: 'பழக்கம் → imparfait.' },
      { wrong: 'Je mangais du riz.', right: 'Je mangeais du riz.', why: '-ger வினைகளில் a முன் e தக்கவைக்கப்படுகிறது.' },
      { wrong: 'J’étions content.', right: 'J’étais content.', why: 'être: j’étais (நான்), nous étions (நாங்கள்).' }
    ],
    tip: '"Quand j’étais petit(e), …" என்று தொடங்கி உங்கள் சிறு வயதைப் பற்றி ஐந்து வாக்கியங்கள் எழுதுங்கள்.'
  },
  objectives: [
    'imparfait-ஐ nous வடிவத்திலிருந்து அமைத்தல் (nous parlons → je parlais).',
    'être (j’étais) என்ற ஒரே ஒழுங்கற்ற வடிவத்தைப் பயன்படுத்துதல்.',
    'கடந்த காலப் பழக்கம், விவரணை, வயது, உணர்வைச் சொல்லுதல்.'
  ],
  details: [
    {
      title: 'அமைப்பு',
      ta: 'imparfait அமைப்பது எளிது. நிகழ்காலத்தில் "நாங்கள்" என்ற வடிவத்தை எடுத்து, இறுதியில் உள்ள -ons நீக்கி, ஆறு முடிவுகளில் ஒன்றைச் சேர்க்கிறோம் (முடிவுகள் விதிகள் பகுதியில்). நான், நீ, அவன், அவர்கள் ஆகிய நான்கு வடிவங்களும் ஒரே மாதிரி "ஏ" ஒலியுடன் முடிகின்றன; எழுத்தில் மட்டுமே வேறுபாடு. இந்த விதி ஏறக்குறைய எல்லா வினைகளுக்கும், ஒழுங்கற்ற வினைகளுக்கும் கூடப் பொருந்துகிறது. எனவே நிகழ்காலத்தின் "நாங்கள்" வடிவத்தை நன்றாக அறிவது முக்கியம்.'
    },
    {
      title: 'ஒரே விதிவிலக்கு: être',
      ta: 'être என்ற வினைக்கு மட்டும் "நாங்கள்" வடிவம் -ons-இல் முடிவதில்லை; அதனால் அதற்குத் தனி வேர் உண்டு (வடிவங்கள் விதிகள் பகுதியில்). இது imparfait-இன் ஒரே ஒழுங்கற்ற வினை. உச்சரிப்பைக் காக்க சில எழுத்துக்கூட்டல் மாற்றங்கள் உள்ளன: -ger-இல் முடியும் வினைகளில் e தக்கவைக்கப்படுகிறது, -cer-இல் முடியும் வினைகளில் c என்பது ç ஆகிறது. மற்றபடி இந்தக் காலம் மிகவும் ஒழுங்கானது.'
    },
    {
      title: 'எப்போது பயன்படுத்துவது?',
      ta: 'imparfait மூன்று முக்கியப் பயன்பாடுகள் கொண்டது. முதலாவது, கடந்த காலப் பழக்கம்: தமிழில் "போவோம்", "விளையாடுவேன்" என்று சொல்வது போல. இரண்டாவது, விவரணை, பின்னணி: வானிலை, இடம், சூழல். மூன்றாவது, வயது, உணர்வு, உடல் நிலை. "முன்பு" என்பதற்கு avant, "சிறுவனாக இருந்தபோது" என்பதற்கு quand j’étais petit. அடுத்த பாடம் (A2-35) இதை passé composé-உடன் ஒப்பிடுகிறது.'
    }
  ],
  rules: [
    { fr: 'radical de « nous » au présent + -ais, -ais, -ait, -ions, -iez, -aient', ta: 'அமைப்பு' },
    { fr: 'être : j’étais, tu étais, il était, nous étions, vous étiez, ils étaient', ta: 'ஒரே ஒழுங்கற்றது' },
    { fr: 'je mangeais · je commençais', ta: 'எழுத்துக்கூட்டல் மாற்றங்கள்' },
    { fr: 'habitude · description · âge · sentiment au passé', ta: 'பயன்பாடுகள்' }
  ],
  formation: [
    { pattern: 'Quand j’étais petit(e), je + verbe à l’imparfait.', ta: 'Quand j’étais petit, j’habitais à Trichy.' },
    { pattern: 'Avant, + sujet + imparfait ; maintenant, + présent.', ta: 'Avant, je fumais ; maintenant, je fais du sport.' }
  ],
  examples: [
    { fr: 'Quand j’étais petit, j’habitais à Trichy.', ta: 'சிறுவனாக இருந்தபோது நான் திருச்சியில் வசித்தேன்.' },
    { fr: 'Le dimanche, nous jouions au cricket dans la rue.', ta: 'ஞாயிறுதோறும் நாங்கள் தெருவில் கிரிக்கெட் விளையாடுவோம்.' },
    { fr: 'Ma grand-mère racontait des histoires le soir.', ta: 'என் பாட்டி மாலையில் கதைகள் சொல்வார்.' },
    { fr: 'Il faisait très chaud et il n’y avait pas de vent.', ta: 'மிகவும் வெப்பமாக இருந்தது, காற்றே இல்லை.' },
    { fr: 'J’avais dix ans quand nous sommes partis.', ta: 'நாங்கள் புறப்பட்டபோது எனக்குப் பத்து வயது.' },
    { fr: 'Avant, je travaillais dans un restaurant.', ta: 'முன்பு நான் ஓர் உணவகத்தில் வேலை செய்தேன்.' },
    { fr: 'Nous étions très contents de te voir.', ta: 'உன்னைப் பார்த்ததில் எங்களுக்கு மிகவும் மகிழ்ச்சி.' },
    { fr: 'Les enfants dormaient quand je suis rentré.', ta: 'நான் வீடு திரும்பியபோது குழந்தைகள் தூங்கிக்கொண்டிருந்தார்கள்.' }
  ],
  comparison: {
    ta: 'ஒரே imparfait, தமிழில் வெவ்வேறு வடிவங்கள்.',
    items: [
      { fr: 'Je jouais au cricket.', ta: 'நான் கிரிக்கெட் விளையாடுவேன் (பழக்கம்)' },
      { fr: 'Je jouais quand il a appelé.', ta: 'அவன் அழைத்தபோது விளையாடிக்கொண்டிருந்தேன் (தொடர்ச்சி)' },
      { fr: 'Il faisait beau.', ta: 'வானிலை நன்றாக இருந்தது (விவரணை)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Quand j’___ petit, j’aimais les bonbons.', options: ['étais', 'ai été', 'suis'], answer: 0, explanation: 'நிலை, கடந்த காலம் → imparfait: j’étais.' },
      { type: 'choice', prompt: 'nous finissons → je ___', options: ['finissais', 'finais', 'finirais'], answer: 0, explanation: 'வேர் finiss- + ais.' },
      { type: 'choice', prompt: 'Avant, nous ___ à Lyon.', options: ['habitions', 'habitons', 'habitiez'], answer: 0, explanation: 'நாங்கள் + imparfait → habitions.' },
      { type: 'choice', prompt: 'Il ___ beau ce jour-là.', options: ['faisait', 'fait', 'faisions'], answer: 0, explanation: 'விவரணை → il faisait.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Ils ___ fatigués. (être)', answer: 'étaient', explanation: 'être; அவர்கள் → étaient.' },
      { type: 'fill', prompt: 'Je ___ du riz tous les jours. (manger)', answer: 'mangeais', explanation: '-ger → mangeais (e தக்கவைப்பு).' },
      { type: 'fill', prompt: 'Vous ___ quel âge ? (avoir)', answer: 'aviez', explanation: 'avoir; நீங்கள் → aviez.' },
      { type: 'fill', prompt: 'Tu ___ le bus pour aller à l’école ? (prendre)', answer: 'prenais', explanation: 'சரியான வடிவம்: nous prenons → prenais.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Quand j’étais jeune, j’ai joué au foot tous les samedis.', answer: 'Quand j’étais jeune, je jouais au foot tous les samedis.', explanation: 'பழக்கம் → imparfait.' },
      { type: 'fix', prompt: 'Nous étaient contents.', answer: 'Nous étions contents.', explanation: 'சரியான வடிவம்: nous → étions.' },
      { type: 'translate', prompt: 'சிறுவனாக இருந்தபோது நான் யாழ்ப்பாணத்தில் வசித்தேன்.', answer: 'Quand j’étais petit, j’habitais à Jaffna.', accept: ["Quand j'étais petit, j'habitais à Jaffna.", 'Quand j’étais enfant, j’habitais à Jaffna.'], explanation: 'நிலை, பழக்கம் → imparfait.' },
      { type: 'translate', prompt: 'மிகவும் குளிராக இருந்தது.', answer: 'Il faisait très froid.', explanation: 'விவரணை → il faisait.' }
    ]
  },
  summary: [
    'imparfait = nous வேர் + -ais, -ais, -ait, -ions, -iez, -aient.',
    'être → j’étais ; je mangeais, je commençais.',
    'பழக்கம், விவரணை, வயது, உணர்வு — கடந்த காலத்தில்.'
  ],
  conversationTips: [
    { fr: 'C’était comment, ton enfance ?', ta: 'உன் சிறு வயது எப்படி இருந்தது?' },
    { fr: 'C’était super !', ta: 'அருமையாக இருந்தது!' },
    { fr: 'Je voulais vous demander quelque chose.', ta: 'உங்களிடம் ஒன்று கேட்க விரும்பினேன் (மரியாதையான தொடக்கம்).' }
  ]
};

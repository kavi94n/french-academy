// Leçon A2-3 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் வழி சொல்லும்போது "நேரா போங்க, இடது பக்கம் திரும்புங்க" என்று வினை முடிவில் மரியாதை காட்டப்படுகிறது. பிரெஞ்சில் அந்நியரிடம் vous வடிவக் கட்டளை பயன்படுகிறது: Tournez, Prenez, Continuez. வழி கேட்பதற்கு முன் "Excusez-moi" சொல்வது கட்டாயம் போன்றது.',
    mistakes: [
      { wrong: 'Tournez à la droite.', right: 'Tournez à droite.', why: 'à droite, à gauche — சுட்டிடைச்சொல் இல்லை.' },
      { wrong: 'Où est la gare, s’il vous plaît ? (தொடக்கத்தில் வணக்கம் இன்றி)', right: 'Excusez-moi, où est la gare, s’il vous plaît ?', why: 'அந்நியரை அணுகும் முன் மன்னிப்புக் கேட்கும் சொல்.' },
      { wrong: 'C’est loin d’ici ? — Non, c’est près.', right: 'C’est loin d’ici ? — Non, c’est tout près.', why: 'tout près = மிக அருகில்; இயல்பான பதில்.' }
    ],
    tip: 'புரியவில்லை என்றால்: "Pouvez-vous répéter plus lentement ?" (மெதுவாக மீண்டும் சொல்ல முடியுமா?).'
  },
  objectives: [
    'மரியாதையாக வழி கேட்டல் (Excusez-moi, où est… ? Pour aller à… ?).',
    'திசைச் சொற்களையும் இடச் சொற்களையும் புரிந்துகொள்ளுதல் (à droite, tout droit, en face de, à côté de).',
    'vous வடிவக் கட்டளைகளால் வழி சொல்லுதல் (Prenez, Tournez, Continuez, Traversez).'
  ],
  details: [
    {
      title: 'வழி கேட்டல்',
      ta: 'தெருவில் ஒருவரை அணுகும்போது முதலில் "Excusez-moi" (மன்னிக்கவும்) அல்லது "Pardon, madame" என்று தொடங்குங்கள்; இது பிரான்சில் மிக முக்கியமான மரியாதை. பிறகு இரண்டு எளிய அமைப்புகள்: ஓர் இடம் எங்கே என்று கேட்க "Où est … ?", ஓர் இடத்துக்குப் போகும் வழியைக் கேட்க "Pour aller à … ?". தூரத்தைப் பற்றிக் கேட்க "C’est loin ?" பதில் கிடைத்ததும் நன்றி சொல்ல மறக்காதீர்கள்.'
    },
    {
      title: 'திசைகளும் இடங்களும்',
      ta: 'திசைச் சொற்கள்: வலது, இடது, நேராக (பிரெஞ்சு வடிவங்கள் விதிகள் பகுதியில்). வலது, இடது ஆகியவற்றுக்கு முன் சுட்டிடைச்சொல் வருவதில்லை என்பதைக் கவனியுங்கள். இடத்தைக் காட்டும் சொற்கள்: எதிரில், அருகில், இடையில், பின்னால், மூலையில். இவற்றுக்குப் பின் பெரும்பாலும் de வருகிறது: "en face de la banque" (வங்கிக்கு எதிரில்). சந்திப்பு, போக்குவரத்து விளக்கு, சுற்றுவட்டம் ஆகியவற்றுக்கான சொற்களும் வழிகாட்டலில் அடிக்கடி வருகின்றன.'
    },
    {
      title: 'கட்டளை வடிவில் வழி சொல்லுதல்',
      ta: 'வழி சொல்பவர் பெரும்பாலும் vous வடிவக் கட்டளையைப் பயன்படுத்துகிறார் (பாடம் A1-38): எடுங்கள், திரும்புங்கள், தொடருங்கள், கடந்து செல்லுங்கள். படிகள் "d’abord" (முதலில்), "puis" (பிறகு), "ensuite" (அதன் பின்) என்ற சொற்களால் இணைக்கப்படுகின்றன. எண்ணிக்கைச் சொல் கவனம்: "la deuxième rue à gauche" (இடது பக்கம் இரண்டாவது தெரு). நீங்களே வழி சொல்லும்போது இதே அமைப்பைப் பயன்படுத்துங்கள்; நண்பரிடம் tu வடிவம்.'
    }
  ],
  rules: [
    { fr: 'Excusez-moi, où est … ? · Pour aller à … , s’il vous plaît ? · C’est loin ?', ta: 'கேட்டல்' },
    { fr: 'à droite · à gauche · tout droit · au bout de la rue', ta: 'திசைகள்' },
    { fr: 'en face de · à côté de · entre … et … · derrière · au coin de · au carrefour · au feu · au rond-point', ta: 'இடங்கள்' },
    { fr: 'Prenez · Tournez · Continuez · Traversez · d’abord, puis, ensuite', ta: 'வழி சொல்லுதல்' }
  ],
  formation: [
    { pattern: 'Prenez + la première / deuxième rue + à droite / à gauche', ta: 'Prenez la deuxième rue à gauche.' },
    { pattern: 'C’est + en face de / à côté de + lieu', ta: 'C’est à côté de la pharmacie.' }
  ],
  examples: [
    { fr: 'Excusez-moi, où est la station de métro ?', ta: 'மன்னிக்கவும், மெட்ரோ நிலையம் எங்கே?' },
    { fr: 'Pour aller à la mairie, s’il vous plaît ?', ta: 'நகராட்சி அலுவலகத்துக்கு எப்படிப் போவது, தயவுசெய்து?' },
    { fr: 'Allez tout droit, puis tournez à droite.', ta: 'நேராகப் போங்கள், பிறகு வலது பக்கம் திரும்புங்கள்.' },
    { fr: 'Prenez la deuxième rue à gauche.', ta: 'இடது பக்கம் இரண்டாவது தெருவில் செல்லுங்கள்.' },
    { fr: 'La poste est en face de la banque.', ta: 'அஞ்சலகம் வங்கிக்கு எதிரில் இருக்கிறது.' },
    { fr: 'Au feu, traversez la rue.', ta: 'போக்குவரத்து விளக்கில் தெருவைக் கடந்து செல்லுங்கள்.' },
    { fr: 'C’est loin ? — Non, c’est à cinq minutes à pied.', ta: 'தூரமா? — இல்லை, நடந்தால் ஐந்து நிமிடம்.' },
    { fr: 'Pouvez-vous répéter plus lentement ?', ta: 'மெதுவாக மீண்டும் சொல்ல முடியுமா?' }
  ],
  comparison: {
    ta: 'கேள்வி → பதில்.',
    items: [
      { fr: 'Où est la gare ?', ta: 'C’est au bout de la rue. (தெருவின் முடிவில்)' },
      { fr: 'Pour aller à l’hôpital ?', ta: 'Prenez la première à droite. (முதல் வலது)' },
      { fr: 'C’est loin ?', ta: 'Non, c’est tout près. (மிக அருகில்)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Tournez ___ . (வலது)', options: ['à droite', 'à la droite', 'tout droit'], answer: 0, explanation: 'வலது → à droite, சுட்டிடைச்சொல் இல்லை.' },
      { type: 'choice', prompt: 'Allez ___ . (நேராக)', options: ['à gauche', 'tout droit', 'derrière'], answer: 1, explanation: 'நேராக → tout droit.' },
      { type: 'choice', prompt: 'La banque est ___ la poste. (எதிரில்)', options: ['en face de', 'à côté', 'entre'], answer: 0, explanation: 'எதிரில் → en face de.' },
      { type: 'choice', prompt: '___ , où est la gare ? (மன்னிக்கவும்)', options: ['Excusez-moi', 'De rien', 'Bonne nuit'], answer: 0, explanation: 'அணுகும் முன் → Excusez-moi.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Prenez la ___ rue à gauche. (இரண்டாவது)', answer: 'deuxième', explanation: 'இரண்டாவது → deuxième.' },
      { type: 'fill', prompt: '___ aller à la mairie, s’il vous plaît ?', answer: 'Pour', explanation: 'போகும் வழி → Pour aller à.' },
      { type: 'fill', prompt: 'La pharmacie est à côté ___ la boulangerie.', answer: 'de', explanation: 'சரியான வடிவம்: à côté de.' },
      { type: 'fill', prompt: 'Au feu, ___ la rue. (கடந்து செல்லுங்கள்)', answer: 'traversez', explanation: 'சரியான வடிவம்: traverser → vous → traversez.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Tournez à la gauche.', answer: 'Tournez à gauche.', explanation: 'à gauche, சுட்டிடைச்சொல் இல்லை.' },
      { type: 'fix', prompt: 'C’est en face la gare.', answer: 'C’est en face de la gare.', explanation: 'சரியான வடிவம்: en face de.' },
      { type: 'translate', prompt: 'மன்னிக்கவும், மருத்துவமனை எங்கே?', answer: 'Excusez-moi, où est l’hôpital ?', accept: ["Excusez-moi, où est l'hôpital ?"], explanation: 'சரியான வடிவம்: Excusez-moi + où est.' },
      { type: 'translate', prompt: 'நேராகப் போங்கள், பிறகு இடது பக்கம் திரும்புங்கள்.', answer: 'Allez tout droit, puis tournez à gauche.', accept: ['Allez tout droit, ensuite tournez à gauche.'], explanation: 'vous கட்டளைகள் + puis.' }
    ]
  },
  summary: [
    'Excusez-moi, où est… ? / Pour aller à… ?',
    'à droite, à gauche, tout droit ; en face de, à côté de, au coin de.',
    'Prenez, Tournez, Continuez, Traversez + d’abord, puis, ensuite.'
  ],
  conversationTips: [
    { fr: 'Je suis perdu, vous pouvez m’aider ?', ta: 'நான் வழி தவறிவிட்டேன், உதவ முடியுமா?' },
    { fr: 'C’est à combien de minutes à pied ?', ta: 'நடந்தால் எத்தனை நிமிடம்?' },
    { fr: 'Merci beaucoup, bonne journée !', ta: 'மிக்க நன்றி, இனிய நாள்!' }
  ]
};

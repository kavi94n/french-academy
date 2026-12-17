// Leçon A1-54 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் விலங்குகளுக்கு அஃறிணை; பிரெஞ்சில் ஒவ்வொரு விலங்குப் பெயரும் ஆண்பால் அல்லது பெண்பால் (un chien, une vache). சில விலங்குகளுக்கு ஆண், பெண் வடிவங்கள் தனியாக உள்ளன; பல விலங்குப் பெயர்களின் பன்மை ஒழுங்கற்றது (animal → animaux).',
    mistakes: [
      { wrong: 'des animals', right: 'des animaux', why: '-al → -aux (பாடம் A1-18).' },
      { wrong: 'des oiseaus', right: 'des oiseaux', why: '-eau → -eaux.' },
      { wrong: 'Le chat, il est noire.', right: 'Le chat, il est noir.', why: 'chat ஆண்பால் → noir.' }
    ],
    tip: 'குழந்தைகளுடன் விலங்குப் படங்களைப் பார்த்து "C’est un…" என்று பிரெஞ்சில் சொல்லி விளையாடுங்கள்.'
  },
  objectives: [
    'வீட்டு, பண்ணை, காட்டு விலங்குகளின் பெயர்களை article-உடன் சொல்லுதல்.',
    'ஒழுங்கற்ற பன்மைகளை (animaux, chevaux, oiseaux) பயன்படுத்துதல்.',
    'செல்லப் பிராணி பற்றிப் பேசுதல், விலங்குகளை விவரித்தல்.'
  ],
  details: [
    {
      title: 'விலங்குகளின் வகைகள்',
      ta: 'வீட்டில் வளர்க்கும் செல்லப் பிராணிகள் les animaux domestiques: நாய், பூனை, பறவை, மீன். பண்ணை விலங்குகள்: பசு, ஆடு, கோழி, குதிரை. காட்டு விலங்குகள்: யானை, புலி, சிங்கம், குரங்கு, பாம்பு. எல்லாப் பெயர்களும் article-உடன் கற்க வேண்டும்; முழுப் பட்டியல் சொற்களஞ்சியப் பகுதியில் உள்ளது. இலங்கை, இந்தியாவில் பழக்கமான யானை, மயில் போன்ற விலங்குகளின் பிரெஞ்சுப் பெயர்களையும் கற்றுக்கொள்ளுங்கள்.'
    },
    {
      title: 'ஒழுங்கற்ற பன்மைகள்',
      ta: 'விலங்கு என்ற சொல்லே ஒழுங்கற்ற பன்மை கொண்டது: un animal, des animaux. குதிரைக்கும் இதே விதி: un cheval, des chevaux. பறவைக்கு x: un oiseau, des oiseaux. இவை பாடம் A1-18-இல் கற்ற விதிகளே. சில விலங்குகளுக்குப் பெண்பால் வடிவம் article மட்டும் மாறுவதில்லை; முழுச் சொல்லும் மாறலாம்: சேவல் un coq, கோழி une poule.'
    },
    {
      title: 'செல்லப் பிராணி பற்றிப் பேசுதல்',
      ta: 'ஒருவரிடம் செல்லப் பிராணி இருக்கிறதா என்று கேட்க: "Tu as un animal ?" அல்லது "Vous avez des animaux ?". பதில்: "J’ai un chat et deux poissons". விலங்கை விவரிக்க A1-20, A1-21 பாடங்களின் பெயரடைகளைப் (adjectif) பயன்படுத்துங்கள்: "Mon chien est petit et très gentil". பிரான்ஸில் பல அடுக்குமாடி வீடுகளில் செல்லப் பிராணி வளர்க்க விதிகள் உள்ளன.'
    }
  ],
  rules: [
    { fr: 'un chien · un chat · un oiseau · un poisson · un cheval', ta: 'ஆண்பால் விலங்குகள் (உதாரணங்கள்)' },
    { fr: 'une vache · une chèvre · une poule · une souris', ta: 'பெண்பால் விலங்குகள் (உதாரணங்கள்)' },
    { fr: 'animal → animaux · cheval → chevaux · oiseau → oiseaux', ta: 'ஒழுங்கற்ற பன்மை' },
    { fr: 'Tu as un animal ? — J’ai un chat.', ta: 'செல்லப் பிராணி பற்றி' }
  ],
  formation: [
    { pattern: 'J’ai + un / une + animal + qui s’appelle + nom.', ta: 'J’ai un chien qui s’appelle Raja.' },
    { pattern: 'Le / La + animal + est + adjectif.', ta: 'La chèvre est blanche.' }
  ],
  examples: [
    { fr: 'Nous avons un chat et deux oiseaux.', ta: 'எங்களிடம் ஒரு பூனையும் இரண்டு பறவைகளும் இருக்கின்றன.' },
    { fr: 'Mon chien est très gentil.', ta: 'என் நாய் மிகவும் அன்பானது.' },
    { fr: 'Les vaches sont dans le champ.', ta: 'பசுக்கள் வயலில் இருக்கின்றன.' },
    { fr: 'Au zoo, il y a des éléphants et des tigres.', ta: 'விலங்குக் காட்சிசாலையில் யானைகளும் புலிகளும் இருக்கின்றன.' },
    { fr: 'Les chevaux courent vite.', ta: 'குதிரைகள் வேகமாக ஓடுகின்றன.' },
    { fr: 'Ma fille a peur des chiens.', ta: 'என் மகளுக்கு நாய்களைக் கண்டால் பயம்.' },
    { fr: 'Le paon est l’oiseau national de l’Inde.', ta: 'மயில் இந்தியாவின் தேசியப் பறவை.' },
    { fr: 'La poule fait des œufs.', ta: 'கோழி முட்டையிடுகிறது.' }
  ],
  comparison: {
    ta: 'ஒருமை → பன்மை: ஒழுங்கற்ற வடிவங்கள்.',
    items: [
      { fr: 'un animal → des animaux', ta: 'விலங்கு → விலங்குகள்' },
      { fr: 'un cheval → des chevaux', ta: 'குதிரை → குதிரைகள்' },
      { fr: 'un oiseau → des oiseaux', ta: 'பறவை → பறவைகள்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'un animal, deux…', options: ['animals', 'animaux', 'animales'], answer: 1, explanation: '-al முடிவு பன்மையில் -aux.' },
      { type: 'choice', prompt: 'L’animal qui donne du lait :', options: ['la vache', 'le chat', 'le serpent'], answer: 0, explanation: 'பால் தரும் விலங்கு = பசு.' },
      { type: 'choice', prompt: '___ chien', options: ['un', 'une', 'des'], answer: 0, explanation: 'chien ஆண்பால் → un.' },
      { type: 'choice', prompt: 'un oiseau, trois…', options: ['oiseaus', 'oiseaux', 'oiseau'], answer: 1, explanation: '-eau முடிவுக்குப் பன்மையில் x.' }
    ],
    medium: [
      { type: 'fill', prompt: 'un cheval, des ___', answer: 'chevaux', explanation: '-al முடிவு பன்மையில் -aux.' },
      { type: 'fill', prompt: 'Tu as un ___ ? — Oui, un chat.', answer: 'animal', explanation: 'விலங்கு = animal.' },
      { type: 'fill', prompt: 'La chèvre est ___ . (blanc)', answer: 'blanche', explanation: 'chèvre பெண்பால் → blanche.' },
      { type: 'fill', prompt: 'Le coq et la ___ .', answer: 'poule', explanation: 'சேவலின் பெண்பால் = poule.' }
    ],
    hard: [
      { type: 'fix', prompt: 'J’aime les animals.', answer: 'J’aime les animaux.', explanation: 'விலங்கு பன்மை: animaux.' },
      { type: 'fix', prompt: 'Ma chatte est noir.', answer: 'Ma chatte est noire.', explanation: 'பெண்பால் → noire.' },
      { type: 'translate', prompt: 'என்னிடம் ஒரு நாய் இருக்கிறது.', answer: 'J’ai un chien.', accept: ["J'ai un chien."], explanation: 'என்னிடம் இருக்கிறது = j’ai.' },
      { type: 'translate', prompt: 'யானைகள் பெரியவை.', answer: 'Les éléphants sont grands.', explanation: 'பன்மை → sont grands.' }
    ]
  },
  summary: [
    'விலங்குப் பெயர்களை article-உடன் கற்றுக்கொள்ளுங்கள்.',
    'animal → animaux, cheval → chevaux, oiseau → oiseaux.',
    'Tu as un animal ? — J’ai un chat.'
  ],
  conversationTips: [
    { fr: 'Il est mignon, ton chien !', ta: 'உன் நாய் அழகாக இருக்கிறது!' },
    { fr: 'Il mord ?', ta: 'அது கடிக்குமா? (நாயைப் பற்றி)' },
    { fr: 'Les animaux sont acceptés ?', ta: 'விலங்குகளுக்கு அனுமதி உண்டா?' }
  ]
};

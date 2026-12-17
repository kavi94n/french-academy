// Leçon A1-24 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "நான்தான்", "எனக்கோ" என்று வலியுறுத்த உருபுகள் சேர்க்கிறோம். பிரெஞ்சில் வலியுறுத்த அல்லது முன்னிடைச்சொல்லுக்குப் (préposition) பின் தனி வடிவங்கள் உள்ளன: moi, toi, lui, elle, nous, vous, eux, elles. je, tu என்பவை வினைக்கு முன் மட்டுமே வருகின்றன; தனியாக வர முடியாது.',
    mistakes: [
      { wrong: 'Qui veut du thé ? — Je !', right: 'Qui veut du thé ? — Moi !', why: 'தனியாகப் பதில் சொல்ல moi.' },
      { wrong: 'avec je', right: 'avec moi', why: 'முன்னிடைச்சொல்லுக்குப் (préposition) பின் moi.' },
      { wrong: 'C’est je.', right: 'C’est moi.', why: 'c’est-க்குப் பின் moi.' }
    ],
    tip: '"chez moi" = என் வீட்டில் / என் வீட்டுக்கு; "Je rentre chez moi" என்பதை அன்றாடம் பயன்படுத்துங்கள்.'
  },
  objectives: [
    'வலியுறுத்தும் பிரதிப்பெயர்களை (moi, toi, lui, elle, nous, vous, eux, elles) அறிதல்.',
    'முன்னிடைச்சொல்லுக்குப் (préposition) பின் இவற்றைப் பயன்படுத்துதல் (avec moi, chez toi).',
    'வலியுறுத்தவும் தனியாகப் பதில் சொல்லவும் பயன்படுத்துதல் (Moi, je…, Et toi ?).'
  ],
  details: [
    {
      title: 'வடிவங்கள்',
      ta: 'ஒவ்வொரு எழுவாய்ப் (sujet) பிரதிப்பெயருக்கும் (pronom) ஒரு வலியுறுத்தும் வடிவம் உண்டு. நான் → moi, நீ → toi, அவன் → lui, அவள் → elle, நாங்கள் → nous, நீங்கள் → vous, அவர்கள் (ஆண் அல்லது கலப்பு) → eux, அவர்கள் (பெண்கள்) → elles. elle, nous, vous, elles இரண்டு இடங்களிலும் ஒரே வடிவம்; மாறுபவை moi, toi, lui, eux மட்டுமே. இவற்றை முதலில் மனப்பாடம் செய்யுங்கள்.'
    },
    {
      title: 'முன்னிடைச்சொல்லுக்குப் (préposition) பின்',
      ta: 'avec (உடன்), pour (க்காக), chez (வீட்டில்), sans (இல்லாமல்), à côté de (அருகில்) போன்ற முன்னிடைச்சொற்களுக்குப் பின் வலியுறுத்தும் வடிவம் வருகிறது: "Tu viens avec moi ?", "C’est pour toi", "Je suis chez lui". chez + வலியுறுத்தும் வடிவம் ஒருவரின் வீட்டைக் குறிக்கிறது; "Je rentre chez moi" = நான் வீட்டுக்குத் திரும்புகிறேன்.'
    },
    {
      title: 'வலியுறுத்தல், தனிப் பதில்',
      ta: 'தமிழில் "எனக்கோ", "நான்தான்" என்று சொல்வது போல, பிரெஞ்சில் வாக்கியத்தின் தொடக்கத்தில் வலியுறுத்தும் வடிவத்தை வைக்கலாம்: "Moi, je préfère le thé" (எனக்கோ தேநீர்தான் பிடிக்கும்). வினை இல்லாத குறுகிய பதிலுக்கும் இதுவே: "Qui parle tamoul ? — Moi !", "Et toi ?" (நீ எப்படி?). c’est-க்குப் பின்னும் இதுவே: "C’est moi" (நான்தான்).'
    }
  ],
  rules: [
    { fr: 'moi, toi, lui, elle, nous, vous, eux, elles', ta: 'வலியுறுத்தும் வடிவங்கள்' },
    { fr: 'préposition + pronom tonique : avec moi, pour lui', ta: 'முன்னிடைச்சொல்லுக்குப் (préposition) பின்' },
    { fr: 'Moi, je… · Et toi ? · C’est moi.', ta: 'வலியுறுத்தல், தனிப் பதில், c’est' }
  ],
  formation: [
    { pattern: 'pronom tonique + , + pronom sujet + verbe', ta: 'Lui, il travaille la nuit.' },
    { pattern: 'chez + pronom tonique', ta: 'chez moi, chez eux (அவர்கள் வீட்டில்)' }
  ],
  examples: [
    { fr: 'Moi, j’aime le cricket. Et toi ?', ta: 'எனக்குக் கிரிக்கெட் பிடிக்கும். உனக்கு?' },
    { fr: 'Tu viens avec moi au marché ?', ta: 'என்னுடன் சந்தைக்கு வருகிறாயா?' },
    { fr: 'Ce cadeau est pour elle.', ta: 'இந்தப் பரிசு அவளுக்காக.' },
    { fr: 'Je rentre chez moi à six heures.', ta: 'நான் ஆறு மணிக்கு வீட்டுக்குத் திரும்புகிறேன்.' },
    { fr: 'On dîne chez eux samedi.', ta: 'சனிக்கிழமை அவர்கள் வீட்டில் இரவு உணவு சாப்பிடுகிறோம்.' },
    { fr: 'Qui est là ? — C’est nous !', ta: 'யார் அங்கே? — நாங்கள்தான்!' },
    { fr: 'Lui, il parle trois langues.', ta: 'அவனோ, மூன்று மொழிகள் பேசுகிறான்.' },
    { fr: 'Je ne pars pas sans toi.', ta: 'நீ இல்லாமல் நான் போக மாட்டேன்.' }
  ],
  comparison: {
    ta: 'je, tu, il வினைக்கு முன் மட்டும்; moi, toi, lui மற்ற எல்லா இடங்களிலும்.',
    items: [
      { fr: 'Je parle. → Moi, je parle.', ta: 'நான் பேசுகிறேன் → நான்தான் பேசுகிறேன்' },
      { fr: 'avec lui · avec eux', ta: 'அவனுடன் · அவர்களுடன்' },
      { fr: 'C’est toi ?', ta: 'நீதானா?' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Tu viens avec ___ ?', options: ['je', 'moi', 'me'], answer: 1, explanation: 'avec-க்குப் பின் moi.' },
      { type: 'choice', prompt: 'C’est pour ___ . (அவன்)', options: ['il', 'lui', 'le'], answer: 1, explanation: 'pour-க்குப் பின் lui.' },
      { type: 'choice', prompt: 'Qui veut du café ? — ___ !', options: ['Je', 'Moi', 'Me'], answer: 1, explanation: 'தனிப் பதில் → moi.' },
      { type: 'choice', prompt: 'chez ___ (அவர்கள், ஆண்கள்)', options: ['ils', 'eux', 'leur'], answer: 1, explanation: 'அவர்கள் (ஆண்கள்) → eux.' }
    ],
    medium: [
      { type: 'fill', prompt: 'J’aime le thé. Et ___ ? (நீ)', answer: 'toi', explanation: 'நீ → toi.' },
      { type: 'fill', prompt: '___, je suis tamoul. (நான்)', answer: 'Moi', explanation: 'வலியுறுத்த → moi.' },
      { type: 'fill', prompt: 'Je rentre chez ___ . (நான்)', answer: 'moi', explanation: 'chez moi = என் வீட்டுக்கு.' },
      { type: 'fill', prompt: 'Le cadeau est pour ___ . (அவள்)', answer: 'elle', explanation: 'அவள் → elle (மாறாது).' }
    ],
    hard: [
      { type: 'fix', prompt: 'Il travaille avec je.', answer: 'Il travaille avec moi.', explanation: 'முன்னிடைச்சொல்லுக்குப் (préposition) பின் moi.' },
      { type: 'fix', prompt: 'Je dîne chez ils.', answer: 'Je dîne chez eux.', explanation: 'அவர்கள் (ஆண்கள்) → eux.' },
      { type: 'translate', prompt: 'யார் அங்கே? — நான்தான்.', answer: 'Qui est là ? — C’est moi.', explanation: 'c’est-க்குப் பின் moi.' },
      { type: 'translate', prompt: 'இது உனக்காக.', answer: 'C’est pour toi.', explanation: 'pour-க்குப் பின் toi.' }
    ]
  },
  summary: [
    'moi, toi, lui, elle, nous, vous, eux, elles.',
    'முன்னிடைச்சொல்லுக்குப் (préposition) பின்: avec moi, chez toi, pour eux.',
    'வலியுறுத்தல் (Moi, je…), தனிப் பதில் (Moi !), c’est moi.'
  ],
  conversationTips: [
    { fr: 'Et vous ? Vous venez d’où ?', ta: 'உரையாடலைத் தொடர அதே கேள்வியைத் திருப்ப.' },
    { fr: 'Moi aussi ! / Moi non plus.', ta: 'எனக்கும் அப்படித்தான் / எனக்கும் இல்லை.' },
    { fr: 'Venez chez nous dimanche !', ta: 'ஞாயிறன்று எங்கள் வீட்டுக்கு அழைக்க.' }
  ]
};

// Leçon A2-38 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "எழுந்தேன்", "குளித்தேன்" என்று தற்சுட்டு வினைகளுக்கு வேறு துணை வினை (auxiliaire) தேவையில்லை. பிரெஞ்சில் தற்சுட்டு வினைகள் (se lever, se laver) passé composé-இல் எப்போதும் être எடுக்கின்றன; participe passé எழுவாயுடன் (sujet) இணக்கம் (accord) பெறுகிறது: elle s’est levée.',
    mistakes: [
      { wrong: 'Je me suis levé à sept heures. (பெண் பேசுபவர்)', right: 'Je me suis levée à sept heures.', why: 'எழுவாய் (sujet) பெண் → e.' },
      { wrong: 'Il s’a lavé.', right: 'Il s’est lavé.', why: 'தற்சுட்டு வினை → être.' },
      { wrong: 'Je ne suis pas me levé.', right: 'Je ne me suis pas levé.', why: 'ne + பிரதிப்பெயர் (pronom) + être + pas.' }
    ],
    tip: 'உடல் உறுப்பு பின்னால் வந்தால் இணக்கம் (accord) இல்லை: "Elle s’est lavé les mains." — இதை B1 நிலையில் விரிவாகப் பார்ப்போம்.'
  },
  objectives: [
    'தற்சுட்டு வினைகளை passé composé-இல் être உடன் அமைத்தல்.',
    'participe passé-ஐ எழுவாயுடன் (sujet) இணக்கம் (accord) செய்தல் (elle s’est levée, ils se sont couchés).',
    'எதிர்மறை (négation) வடிவம் அமைத்தல் (je ne me suis pas réveillé).'
  ],
  details: [
    {
      title: 'எப்போதும் être',
      ta: 'தற்சுட்டு வினைகளை (பாடம் A2-35) கடந்த காலத்தில் சொல்ல, passé composé-இல் எப்போதும் துணை வினை (auxiliaire) être பயன்படுகிறது; avoir ஒருபோதும் இல்லை. வரிசை: எழுவாய் (sujet), அதன் பிறகு தற்சுட்டுப் பிரதிப்பெயர் (pronom), அதன் பிறகு être, இறுதியில் participe passé: "Je me suis levé". உயிரெழுத்துக்கு முன் பிரதிப்பெயர் சுருங்குகிறது: "il s’est". ஆறு வடிவங்களையும் அமைப்புப் பகுதியில் காணலாம்; அவற்றை ஒரே மூச்சில் சொல்லிப் பழகுங்கள்.'
    },
    {
      title: 'இணக்கம் (accord)',
      ta: 'être எடுப்பதால், participe passé பொதுவாக எழுவாயின் பாலுடனும் எண்ணுடனும் இணக்கம் (accord) பெறுகிறது: பெண் ஒருமைக்கு e, ஆண் பன்மைக்கு s, பெண் பன்மைக்கு es சேர்க்கப்படுகிறது: "Elle s’est réveillée". பேசுபவர் பெண்ணாக இருந்தால் தன்னைப் பற்றிச் சொல்லும்போதும் e சேர்க்க வேண்டும். ஒலியில் பெரும்பாலும் வேறுபாடு கேட்பதில்லை; எனவே எழுதும்போது மட்டும் கூடுதல் கவனம் தேவை. எழுவாய் (sujet) யார் என்று முதலில் பாருங்கள், பிறகு விகுதியைத் தீர்மானியுங்கள்.'
    },
    {
      title: 'எதிர்மறை (négation), கேள்வி',
      ta: 'எதிர்மறையில் (négation) ne, pas ஆகிய இரண்டும் தற்சுட்டுப் பிரதிப்பெயரையும் (pronom) துணை வினையையும் (auxiliaire) சேர்த்துச் சுற்றி வருகின்றன: "Je ne me suis pas réveillé" (நான் எழுந்திருக்கவில்லை). பிரதிப்பெயரை ne-க்கும் துணை வினைக்கும் இடையில் வைக்க மறக்காதீர்கள். பேச்சு வழக்குக் கேள்வியில் குரலை உயர்த்தினால் போதும்: "Tu t’es bien reposé ?" (நன்றாக ஓய்வெடுத்தாயா?). அடிபட்டவரிடம் நலம் விசாரிக்கும் கேள்விகளும் இதே அமைப்பில் வருகின்றன.'
    }
  ],
  rules: [
    { fr: 'sujet + me / te / se / nous / vous / se + être + participe passé', ta: 'அமைப்பு' },
    { fr: 'accord avec le sujet : elle s’est levée · ils se sont levés · elles se sont levées', ta: 'இணக்கம் (accord)' },
    { fr: 'ne + pronom + être + pas + participe : je ne me suis pas levé', ta: 'எதிர்மறை (négation)' },
    { fr: 'Tu t’es + participe ? (intonation)', ta: 'கேள்வி' }
  ],
  formation: [
    { pattern: 'je me suis · tu t’es · il / elle s’est · nous nous sommes · vous vous êtes · ils / elles se sont', ta: 'être உடன் ஆறு வடிவங்கள்' },
    { pattern: 'sujet + ne + pronom + être + pas + participe accordé', ta: 'Elles ne se sont pas reposées.' }
  ],
  examples: [
    { fr: 'Ce matin, je me suis levé à six heures.', ta: 'இன்று காலை நான் ஆறு மணிக்கு எழுந்தேன்.' },
    { fr: 'Ma fille s’est habillée toute seule.', ta: 'என் மகள் தானே உடை அணிந்தாள்.' },
    { fr: 'Nous nous sommes promenés au bord de la Seine.', ta: 'நாங்கள் செய்ன் நதிக்கரையில் உலாவினோம்.' },
    { fr: 'Les enfants se sont couchés tôt.', ta: 'குழந்தைகள் சீக்கிரம் தூங்கச் சென்றார்கள்.' },
    { fr: 'Elle s’est trompée de bus.', ta: 'அவள் தவறான பேருந்தில் ஏறிவிட்டாள்.' },
    { fr: 'Je ne me suis pas réveillé à l’heure.', ta: 'நான் நேரத்துக்கு எழுந்திருக்கவில்லை.' },
    { fr: 'Vous vous êtes bien amusés à la fête ?', ta: 'விழாவில் நன்றாக மகிழ்ந்தீர்களா?' },
    { fr: 'Il est tombé et il s’est fait mal au genou.', ta: 'அவன் விழுந்து முழங்காலில் அடிபட்டுக்கொண்டான்.' }
  ],
  comparison: {
    ta: 'நிகழ்காலம் → passé composé.',
    items: [
      { fr: 'Je me lève → Je me suis levé(e)', ta: 'எழுகிறேன் → எழுந்தேன்' },
      { fr: 'Elle se couche → Elle s’est couchée', ta: 'படுக்கிறாள் → படுத்தாள்' },
      { fr: 'Ils se disputent → Ils se sont disputés', ta: 'சண்டையிடுகிறார்கள் → சண்டையிட்டார்கள்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Il ___ levé tôt.', options: ['s’a', 's’est', 'se sont'], answer: 1, explanation: 'தற்சுட்டு → être; il → s’est.' },
      { type: 'choice', prompt: 'Elle s’est ___ . (se réveiller)', options: ['réveillé', 'réveillée', 'réveillés'], answer: 1, explanation: 'பெண் ஒருமை → e.' },
      { type: 'choice', prompt: 'Nous ___ promenés.', options: ['nous sommes', 'nous avons', 'sommes nous'], answer: 0, explanation: 'சரியான வடிவம்: nous + nous sommes.' },
      { type: 'choice', prompt: 'Ils se sont ___ . (se coucher)', options: ['couché', 'couchés', 'couchées'], answer: 1, explanation: 'ஆண் பன்மை → s.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Tu ___ es reposé ?', answer: 't’', accept: ["t'"], explanation: 'te → t’ உயிரெழுத்துக்கு முன்.' },
      { type: 'fill', prompt: 'Les filles se sont ___ . (s’habiller)', answer: 'habillées', explanation: 'பெண் பன்மை → es.' },
      { type: 'fill', prompt: 'Je ne me ___ pas réveillé.', answer: 'suis', explanation: 'சரியான வடிவம்: ne + me + suis + pas.' },
      { type: 'fill', prompt: 'Vous vous ___ bien amusés ?', answer: 'êtes', explanation: 'சரியான வடிவம்: vous → êtes.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Elle s’a trompée.', answer: 'Elle s’est trompée.', explanation: 'தற்சுட்டு → être.' },
      { type: 'fix', prompt: 'Je ne suis pas me couché.', answer: 'Je ne me suis pas couché.', explanation: 'ne + பிரதிப்பெயர் (pronom) + être + pas.' },
      { type: 'translate', prompt: 'இன்று காலை நான் ஏழு மணிக்கு எழுந்தேன்.', answer: 'Ce matin, je me suis levé à sept heures.', accept: ['Ce matin, je me suis levée à sept heures.', 'Je me suis levé à sept heures ce matin.'], explanation: 'சரியான வடிவம்: se lever + être.' },
      { type: 'translate', prompt: 'குழந்தைகள் சீக்கிரம் தூங்கச் சென்றார்கள்.', answer: 'Les enfants se sont couchés tôt.', explanation: 'ஆண் / கலப்புப் பன்மை → couchés.' }
    ]
  },
  summary: [
    'தற்சுட்டு வினைகள் → எப்போதும் être.',
    'எழுவாயுடன் (sujet) இணக்கம் (accord): elle s’est levée, ils se sont levés.',
    'எதிர்மறை (négation): je ne me suis pas levé.'
  ],
  conversationTips: [
    { fr: 'Tu t’es bien reposé ?', ta: 'நன்றாக ஓய்வெடுத்தாயா?' },
    { fr: 'Je me suis trompé, pardon.', ta: 'நான் தவறு செய்துவிட்டேன், மன்னிக்கவும்.' },
    { fr: 'Tu t’es fait mal ?', ta: 'அடிபட்டதா?' }
  ]
};

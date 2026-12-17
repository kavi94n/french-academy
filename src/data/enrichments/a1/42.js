// Leçon A1-42 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  objectives: [
    'avoir + participe passé கொண்டு கடந்த காலச் செயல்களைச் சொல்லுதல் (J’ai mangé).',
    '-er, -ir வினைகளின் participe passé-ஐயும் அன்றாட ஒழுங்கற்ற வடிவங்களையும் அறிதல்.',
    'இயக்க வினைகளுடன் être பயன்படுத்தி, participe passé-ஐ இணக்கம் (accord) செய்தல் (Elle est allée).'
  ],
  details: [
    {
      title: 'இரண்டு பகுதிகள்',
      ta: 'பிரெஞ்சின் passé composé (முடிந்த கடந்த காலம்) இரண்டு சொற்களால் ஆனது: ஒரு துணை வினை (avoir அல்லது être, நிகழ்காலத்தில்), பின்னால் முக்கிய வினையின் participe passé (முடிந்த வடிவம்). தமிழில் "சாப்பிட்டேன்" ஒரே சொல்; பிரெஞ்சில் "J’ai mangé" இரண்டு சொற்கள். பெரும்பாலான வினைகள் avoir-ஐத் துணை வினையாக எடுக்கின்றன. எதிர்மறையில் (négation) ne … pas துணை வினையைச் சுற்றி: "Je n’ai pas mangé".'
    },
    {
      title: 'participe passé எப்படி அமைகிறது?',
      ta: '-er வினைகளில் இறுதி er நீக்கி é சேர்க்கிறோம்: parler → parlé, manger → mangé. finir போன்ற இரண்டாம் குழு வினைகளில் i: finir → fini. அன்றாடம் அதிகம் பயன்படும் ஒழுங்கற்ற வடிவங்களைத் தனியாகக் கற்க வேண்டும்: இருத்தல், உடைமை (possession), செய்தல், பார்த்தல், எடுத்தல், குடித்தல், படித்தல் (வடிவங்கள் விதிகள் பகுதியில்). parlé, parler இரண்டும் ஒரே மாதிரி ஒலிக்கின்றன; எழுத்தில் கவனம் தேவை.'
    },
    {
      title: 'être எடுக்கும் வினைகள்',
      ta: 'இயக்கம் அல்லது நிலை மாற்றத்தைக் காட்டும் சில வினைகள் avoir-க்குப் பதிலாக être எடுக்கின்றன: போதல், வருதல், புறப்படுதல், வந்தடைதல், நுழைதல், வெளியேறுதல், பிறத்தல், இறத்தல், தங்குதல் போன்றவை. அப்போது participe passé எழுவாயின் (sujet) பால், எண்ணுடன் இணக்கம் (accord) பெறுகிறது: பெண்ணுக்கு e, பன்மைக்கு s. "Il est parti", "Elle est partie", "Ils sont partis". இது A2 நிலையில் விரிவாக வரும்.'
    }
  ],
  rules: [
    { fr: 'avoir (présent) + participe passé : j’ai mangé, tu as fini', ta: 'பெரும்பாலான வினைகள்' },
    { fr: '-er → -é · -ir (finir) → -i', ta: 'ஒழுங்கான participe passé' },
    { fr: 'être → été · avoir → eu · faire → fait · voir → vu · prendre → pris · boire → bu · lire → lu', ta: 'ஒழுங்கற்றவை' },
    { fr: 'être + participe passé accordé : elle est allée, ils sont venus', ta: 'இயக்க வினைகள்' }
  ],
  formation: [
    { pattern: 'sujet + avoir + participe passé + complément', ta: 'Nous avons vu un film.' },
    { pattern: 'sujet + être + participe passé (+ e / s)', ta: 'Elle est arrivée hier.' },
    { pattern: 'sujet + ne + avoir / être + pas + participe passé', ta: 'Je n’ai pas compris.' }
  ],
  examples: [
    { fr: 'Hier, j’ai mangé une pizza.', ta: 'நேற்று நான் பீட்சா சாப்பிட்டேன்.' },
    { fr: 'Tu as appelé ta mère ?', ta: 'நீ உன் அம்மாவை அழைத்தாயா?' },
    { fr: 'Nous avons vu un film tamoul.', ta: 'நாங்கள் ஒரு தமிழ்ப் படம் பார்த்தோம்.' },
    { fr: 'Il a fini son travail à six heures.', ta: 'அவன் ஆறு மணிக்கு வேலையை முடித்தான்.' },
    { fr: 'J’ai pris le métro ce matin.', ta: 'இன்று காலை நான் மெட்ரோவில் போனேன்.' },
    { fr: 'Je suis allé à la mairie.', ta: 'நான் நகராட்சி அலுவலகத்துக்குப் போனேன்.' },
    { fr: 'Elle est arrivée en France il y a deux ans.', ta: 'அவள் இரண்டு ஆண்டுகளுக்கு முன்பு பிரான்ஸுக்கு வந்தாள்.' },
    { fr: 'Je n’ai pas compris la question.', ta: 'எனக்குக் கேள்வி புரியவில்லை.' }
  ],
  comparison: {
    ta: 'avoir அல்லது être: ஒரே வடிவம், வேறு துணை வினை (auxiliaire).',
    items: [
      { fr: 'J’ai mangé.', ta: 'நான் சாப்பிட்டேன் (avoir)' },
      { fr: 'Je suis venu. / Je suis venue.', ta: 'நான் வந்தேன் (être, ஆண் / பெண்)' },
      { fr: 'Ils sont partis.', ta: 'அவர்கள் புறப்பட்டார்கள் (பன்மை → s)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Hier, j’___ travaillé.', options: ['ai', 'suis', 'as'], answer: 0, explanation: 'travailler → avoir ; நான் → j’ai.' },
      { type: 'choice', prompt: 'Participe passé de « parler » :', options: ['parlé', 'parli', 'parlu'], answer: 0, explanation: '-er வினைகளில் é: parlé.' },
      { type: 'choice', prompt: 'Elle ___ partie à huit heures.', options: ['a', 'est', 'ai'], answer: 1, explanation: 'partir இயக்க வினை → être.' },
      { type: 'choice', prompt: 'Participe passé de « faire » :', options: ['faisé', 'fait', 'fini'], answer: 1, explanation: 'ஒழுங்கற்றது: faire → fait.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Nous avons ___ un film. (voir)', answer: 'vu', explanation: 'voir → vu (ஒழுங்கற்றது).' },
      { type: 'fill', prompt: 'Tu ___ fini tes devoirs ? (avoir)', answer: 'as', explanation: 'avoir; நீ → as.' },
      { type: 'fill', prompt: 'Ils sont ___ hier. (arriver)', answer: 'arrivés', explanation: 'être + பன்மை → arrivés.' },
      { type: 'fill', prompt: 'J’ai ___ le bus. (prendre)', answer: 'pris', explanation: 'prendre-இன் participe passé = pris.' }
    ],
    hard: [
      { type: 'fix', prompt: 'J’ai allé au marché.', answer: 'Je suis allé au marché.', accept: ['Je suis allée au marché.'], explanation: 'aller இயக்க வினை → être.' },
      { type: 'fix', prompt: 'Je n’ai mangé pas.', answer: 'Je n’ai pas mangé.', explanation: 'ne … pas துணை வினையைச் (auxiliaire) சுற்றி.' },
      { type: 'translate', prompt: 'நேற்று நான் என் அம்மாவை அழைத்தேன்.', answer: 'Hier, j’ai appelé ma mère.', accept: ["Hier, j'ai appelé ma mère.", 'J’ai appelé ma mère hier.'], explanation: 'அழைத்தேன் = j’ai appelé.' },
      { type: 'translate', prompt: 'அவள் இன்று காலை வந்தாள்.', answer: 'Elle est arrivée ce matin.', accept: ['Elle est venue ce matin.'], explanation: 'être + பெண்பால் இணக்கம் (e).' }
    ]
  },
  summary: [
    'passé composé = avoir / être (நிகழ்காலம்) + participe passé.',
    '-er → -é, finir → fini ; été, eu, fait, vu, pris, bu, lu.',
    'இயக்க வினைகள் être எடுக்கின்றன, இணக்கத்துடன் (accord): elle est allée.'
  ],
  conversationTips: [
    { fr: 'Tu as bien dormi ?', ta: 'நன்றாகத் தூங்கினாயா?' },
    { fr: 'Qu’est-ce que tu as fait ce week-end ?', ta: 'வார இறுதியில் என்ன செய்தாய்?' },
    { fr: 'J’ai oublié !', ta: 'மறந்துவிட்டேன்!' }
  ]
};

// Leçon A2-1 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "சாப்பிட்டேன்" என்ற ஒரே சொல். பிரெஞ்சின் passé composé இரண்டு சொற்கள்: avoir அல்லது être (நிகழ்காலம்) + participe passé. A1-இல் (பாடம் A1-42) அறிமுகம் பார்த்தோம்; A2-இல் ஒழுங்கற்ற participe passé-களையும் நேரச் சொற்களையும் சேர்த்து, முடிந்த செயல்களைக் கூறுவதில் தேர்ச்சி பெறுவதே இலக்கு.',
    mistakes: [
      { wrong: 'J’ai prendu le bus.', right: 'J’ai pris le bus.', why: 'prendre → pris (ஒழுங்கற்றது).' },
      { wrong: 'Hier, je mange au restaurant.', right: 'Hier, j’ai mangé au restaurant.', why: 'hier → கடந்த காலம்.' },
      { wrong: 'J’ai ne pas compris.', right: 'Je n’ai pas compris.', why: 'ne … pas, துணை வினையைச் (auxiliaire) சுற்றி.' }
    ],
    tip: 'ஒவ்வொரு இரவும் அன்று செய்த மூன்று செயல்களைப் பிரெஞ்சில் எழுதுங்கள்: "Aujourd’hui, j’ai…".'
  },
  objectives: [
    'avoir உடன் passé composé-ஐ எல்லா நபர்களுக்கும் அமைத்தல்.',
    'அன்றாட ஒழுங்கற்ற participe passé-களைப் பயன்படுத்துதல் (pris, fait, vu, eu, été, bu, dit, écrit, mis).',
    'கடந்த கால நேரச் சொற்களுடன் ஒரு நிகழ்வைக் கூறுதல் (hier, la semaine dernière, il y a).'
  ],
  details: [
    {
      title: 'avoir + participe passé',
      ta: 'முடிந்துபோன ஒரு செயலைச் சொல்ல passé composé பயன்படுகிறது; பெரும்பாலான வினைகள் avoir-ஐத் துணை வினையாக (auxiliaire) எடுக்கின்றன. avoir மட்டும் எழுவாய்க்கு (sujet) ஏற்ப இணைக்கப்படுகிறது; participe passé மாறுவதில்லை: j’ai mangé, tu as mangé, il a mangé, nous avons mangé, vous avez mangé, ils ont mangé. ils ont (ஒன்), ils sont (சோன்) ஒலிகளை வேறுபடுத்திக் கேளுங்கள்.'
    },
    {
      title: 'participe passé வடிவங்கள்',
      ta: 'ஒழுங்கான வடிவங்கள்: -er வினைகளுக்கு é, finir போன்றவற்றுக்கு i. A2 நிலையில் அன்றாட ஒழுங்கற்ற வடிவங்களை அறிய வேண்டும்; அவை சில குழுக்களாக அமைகின்றன: u-இல் முடிபவை (பார்த்தல், உடைமை (possession), குடித்தல், படித்தல், பெறுதல், அறிதல், கடமை), is-இல் முடிபவை (எடுத்தல், வைத்தல்), it-இல் முடிபவை (செய்தல், சொல்லுதல், எழுதுதல்). முழுப் பட்டியல் விதிகள் பகுதியில் உள்ளது.'
    },
    {
      title: 'கடந்த கால நேரச் சொற்கள்',
      ta: 'கடந்த காலத்தைக் காட்ட நேரச் சொற்கள் உதவுகின்றன: நேற்று, நேற்று முன்தினம், கடந்த வாரம், கடந்த மாதம், கடந்த ஆண்டு, … முன்பு (il y a, பாடம் A1-32). எதிர்மறையில் (négation) ne … pas துணை வினையைச் (auxiliaire) சுற்றி: "Je n’ai pas mangé". ஒருபோதும் இல்லை = ne … jamais: "Je n’ai jamais vu la mer" (நான் கடலைப் பார்த்ததே இல்லை). கேள்வி: "Tu as fini ?"'
    }
  ],
  rules: [
    { fr: 'j’ai, tu as, il a, nous avons, vous avez, ils ont + participe passé', ta: 'avoir உடன்' },
    { fr: 'vu, eu, bu, lu, reçu, su, dû · pris, mis · fait, dit, écrit · été', ta: 'ஒழுங்கற்ற participe passé' },
    { fr: 'hier · avant-hier · la semaine dernière · le mois dernier · il y a deux jours', ta: 'கடந்த கால நேரச் சொற்கள்' },
    { fr: 'ne + avoir + pas / jamais + participe passé', ta: 'எதிர்மறை (négation)' }
  ],
  formation: [
    { pattern: 'Temps passé, + sujet + avoir + participe passé + complément.', ta: 'Hier, nous avons visité le Louvre.' },
    { pattern: 'sujet + n’ + avoir + jamais + participe passé', ta: 'Je n’ai jamais pris l’avion.' }
  ],
  examples: [
    { fr: 'Hier soir, j’ai regardé un film tamoul.', ta: 'நேற்று இரவு நான் ஒரு தமிழ்ப் படம் பார்த்தேன்.' },
    { fr: 'Tu as fini ton travail ?', ta: 'உன் வேலையை முடித்துவிட்டாயா?' },
    { fr: 'Nous avons pris le train pour Lille.', ta: 'நாங்கள் லீலுக்கு ரயிலில் போனோம்.' },
    { fr: 'Elle a fait les courses ce matin.', ta: 'அவள் இன்று காலை பொருட்கள் வாங்கினாள்.' },
    { fr: 'Ils ont eu un bébé le mois dernier.', ta: 'கடந்த மாதம் அவர்களுக்குக் குழந்தை பிறந்தது.' },
    { fr: 'J’ai reçu ma carte de séjour la semaine dernière.', ta: 'கடந்த வாரம் எனக்குக் குடியிருப்பு அட்டை கிடைத்தது.' },
    { fr: 'Je n’ai pas compris la question.', ta: 'எனக்குக் கேள்வி புரியவில்லை.' },
    { fr: 'Je n’ai jamais vu la neige avant Paris.', ta: 'பாரிஸுக்கு வருவதற்கு முன் நான் பனியைப் பார்த்ததே இல்லை.' }
  ],
  comparison: {
    ta: 'நிகழ்காலம் → passé composé.',
    items: [
      { fr: 'je prends → j’ai pris', ta: 'எடுக்கிறேன் → எடுத்தேன்' },
      { fr: 'il fait → il a fait', ta: 'செய்கிறான் → செய்தான்' },
      { fr: 'nous voyons → nous avons vu', ta: 'பார்க்கிறோம் → பார்த்தோம்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Hier, nous ___ mangé au restaurant.', options: ['avons', 'sommes', 'ont'], answer: 0, explanation: 'manger → avoir ; நாங்கள் → avons.' },
      { type: 'choice', prompt: 'Participe passé de « prendre » :', options: ['prendu', 'pris', 'prendé'], answer: 1, explanation: 'சரியான வடிவம்: prendre → pris.' },
      { type: 'choice', prompt: 'Ils ___ vu un film.', options: ['sont', 'ont', 'a'], answer: 1, explanation: 'voir → avoir ; அவர்கள் → ont.' },
      { type: 'choice', prompt: 'Participe passé de « boire » :', options: ['boiru', 'bu', 'bois'], answer: 1, explanation: 'சரியான வடிவம்: boire → bu.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Tu as ___ tes devoirs ? (faire)', answer: 'fait', explanation: 'சரியான வடிவம்: faire → fait.' },
      { type: 'fill', prompt: 'J’ai ___ une lettre à la mairie. (écrire)', answer: 'écrit', explanation: 'சரியான வடிவம்: écrire → écrit.' },
      { type: 'fill', prompt: 'Vous avez ___ mon message ? (recevoir)', answer: 'reçu', explanation: 'சரியான வடிவம்: recevoir → reçu.' },
      { type: 'fill', prompt: 'Je n’ai ___ vu la mer. (ஒருபோதும்)', answer: 'jamais', explanation: 'ஒருபோதும் இல்லை = ne … jamais.' }
    ],
    hard: [
      { type: 'fix', prompt: 'J’ai mettu mon manteau.', answer: 'J’ai mis mon manteau.', explanation: 'சரியான வடிவம்: mettre → mis.' },
      { type: 'fix', prompt: 'Il a ne pas dormi.', answer: 'Il n’a pas dormi.', explanation: 'ne … pas, துணை வினையைச் (auxiliaire) சுற்றி.' },
      { type: 'translate', prompt: 'நேற்று நான் என் அம்மாவுக்கு ஒரு செய்தி எழுதினேன்.', answer: 'Hier, j’ai écrit un message à ma mère.', accept: ["Hier, j'ai écrit un message à ma mère.", 'J’ai écrit un message à ma mère hier.'], explanation: 'சரியான வடிவம்: écrire → écrit.' },
      { type: 'translate', prompt: 'நாங்கள் ரயிலில் போனோம்.', answer: 'Nous avons pris le train.', explanation: 'சரியான வடிவம்: prendre le train → avons pris.' }
    ]
  },
  summary: [
    'passé composé = avoir (நிகழ்காலம்) + participe passé.',
    'vu, eu, bu, lu, reçu · pris, mis · fait, dit, écrit · été.',
    'hier, la semaine dernière, il y a… ; ne … pas / ne … jamais.'
  ],
  conversationTips: [
    { fr: 'Tu as passé un bon week-end ?', ta: 'வார இறுதி நன்றாக இருந்ததா?' },
    { fr: 'Qu’est-ce qui s’est passé ?', ta: 'என்ன நடந்தது?' },
    { fr: 'J’ai oublié mon badge.', ta: 'என் அடையாள அட்டையை மறந்துவிட்டேன் (வேலையில்).' }
  ]
};

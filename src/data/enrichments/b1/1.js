// Leçon B1-1 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "விளையாடினேன்" (ஒரு முறை) மற்றும் "விளையாடுவேன்" / "விளையாடிக்கொண்டிருந்தேன்" (பழக்கம், பின்னணி) என்று வினை வடிவத்தால் வேறுபாடு காட்டப்படுகிறது. பிரெஞ்சில் இதே வேறுபாட்டுக்கு இரண்டு கடந்த காலங்கள்: passé composé (முடிந்த நிகழ்வு) மற்றும் imparfait (பின்னணி, விவரணை, பழக்கம்). ஒரு கதையில் இரண்டும் சேர்ந்து வருகின்றன.',
    mistakes: [
      { wrong: 'Quand j’ai été petit, j’ai joué au cricket.', right: 'Quand j’étais petit, je jouais au cricket.', why: 'சிறுவயது பழக்கம் → imparfait.' },
      { wrong: 'Je lisais quand le téléphone sonnait.', right: 'Je lisais quand le téléphone a sonné.', why: 'திடீர் நிகழ்வு → passé composé.' },
      { wrong: 'Hier, il faisait la vaisselle à 20 h et il finissait à 21 h.', right: 'Hier, j’ai fait la vaisselle de 20 h à 21 h.', why: 'கால எல்லை கொண்ட முடிந்த செயல் → passé composé.' }
    ],
    tip: 'கேள்வி: "என்ன நடந்தது?" → passé composé ; "எப்படி இருந்தது, என்ன நடந்துகொண்டிருந்தது?" → imparfait.'
  },
  objectives: [
    'imparfait-ஐ பின்னணி, விவரணை, பழக்கம் ஆகியவற்றுக்குப் பயன்படுத்துதல்.',
    'passé composé-ஐ முடிந்த, குறிப்பிட்ட நிகழ்வுகளுக்குப் பயன்படுத்துதல்.',
    'ஒரு கதையில் இரண்டு காலங்களையும் இணைத்தல் (Je lisais quand le téléphone a sonné).'
  ],
  details: [
    {
      title: 'imparfait: படத்தின் பின்னணி',
      ta: 'imparfait ஒரு கடந்த காலச் சூழலை விவரிக்கிறது: வானிலை, இடம், உணர்வு, வயது, ஒருவரின் தோற்றம். அது தொடக்கமும் முடிவும் குறிப்பிடப்படாத செயல்களையும், மீண்டும் மீண்டும் நடந்த பழக்கங்களையும் சொல்கிறது: "Quand j’étais petit, je jouais au cricket" (சிறுவயதில் கிரிக்கெட் விளையாடுவேன்). அமைப்பு: நிகழ்காலத்தின் nous வடிவத்திலிருந்து -ons நீக்கி, முடிவுகளைச் சேர்க்க வேண்டும் (பாடம் A2-20). être மட்டும் விதிவிலக்கு: j’étais.'
    },
    {
      title: 'passé composé: கதையின் நிகழ்வுகள்',
      ta: 'passé composé கதையை முன்னோக்கி நகர்த்தும் நிகழ்வுகளைச் சொல்கிறது: ஒரு குறிப்பிட்ட நேரத்தில் நடந்து முடிந்தவை, திடீர் மாற்றங்கள், வரிசையாக நடந்த செயல்கள். "Hier, j’ai joué au cricket", "Soudain, il a commencé à pleuvoir". "hier", "un jour", "soudain", "tout à coup", "deux fois" போன்ற சொற்கள் பெரும்பாலும் இதனுடன் வருகின்றன. ஒரு செயல் நீண்ட நேரம் நடந்திருந்தாலும், அதற்குக் கால எல்லை இருந்தால் passé composé: "J’ai vécu dix ans à Colombo".'
    },
    {
      title: 'இரண்டையும் இணைத்தல்',
      ta: 'ஒரு கதையில் imparfait மேடையை அமைக்கிறது, passé composé அதில் நடக்கும் நிகழ்வுகளைச் சொல்கிறது. அடிக்கடி வரும் அமைப்பு: நடந்துகொண்டிருந்த செயல் (imparfait) + அதை இடைமறித்த நிகழ்வு (passé composé): "Je lisais quand le téléphone a sonné" (தொலைபேசி ஒலித்தபோது நான் படித்துக்கொண்டிருந்தேன்). தேர்வின் எழுத்துப் பகுதியில் ஒரு நினைவைச் சொல்லும்படி கேட்கப்பட்டால், இரண்டு காலங்களையும் சரியாகக் கலப்பதே மதிப்பெண் பெற்றுத் தருகிறது.'
    }
  ],
  rules: [
    { fr: 'imparfait : description, décor, état, habitude, action en cours', ta: 'பின்னணி' },
    { fr: 'passé composé : action ponctuelle, terminée, limitée, succession, changement soudain', ta: 'நிகழ்வு' },
    { fr: 'imparfait : nous parl-ons → je parlais (-ais, -ais, -ait, -ions, -iez, -aient) · être → j’étais', ta: 'அமைப்பு' },
    { fr: 'action en cours (imparfait) + quand + interruption (passé composé)', ta: 'இணைப்பு' }
  ],
  formation: [
    { pattern: 'Quand + sujet + imparfait, sujet + imparfait (habitude)', ta: 'Quand j’habitais à Jaffna, j’allais à l’école à pied.' },
    { pattern: 'sujet + imparfait + quand + sujet + passé composé', ta: 'Nous dînions quand il est arrivé.' }
  ],
  examples: [
    { fr: 'Quand j’étais enfant, nous habitions près de la mer.', ta: 'நான் குழந்தையாக இருந்தபோது நாங்கள் கடலுக்கு அருகில் வசித்தோம்.' },
    { fr: 'Tous les dimanches, nous allions au temple.', ta: 'ஒவ்வொரு ஞாயிறும் நாங்கள் கோயிலுக்குச் செல்வோம்.' },
    { fr: 'Il faisait beau et les enfants jouaient dehors.', ta: 'வானிலை நன்றாக இருந்தது, குழந்தைகள் வெளியே விளையாடிக்கொண்டிருந்தார்கள்.' },
    { fr: 'Hier, j’ai vu un très bon film.', ta: 'நேற்று ஒரு மிக நல்ல படம் பார்த்தேன்.' },
    { fr: 'Je lisais quand le téléphone a sonné.', ta: 'தொலைபேசி ஒலித்தபோது நான் படித்துக்கொண்டிருந்தேன்.' },
    { fr: 'Nous dormions quand l’orage a commencé.', ta: 'புயல் தொடங்கியபோது நாங்கள் தூங்கிக்கொண்டிருந்தோம்.' },
    { fr: 'J’ai vécu dix ans à Colombo.', ta: 'கொழும்பில் பத்து ஆண்டுகள் வாழ்ந்தேன்.' },
    { fr: 'Soudain, il a commencé à pleuvoir.', ta: 'திடீரென்று மழை பெய்யத் தொடங்கியது.' }
  ],
  comparison: {
    ta: 'ஒரே வினை, இரண்டு காலங்கள்.',
    items: [
      { fr: 'Je jouais au cricket.', ta: 'கிரிக்கெட் விளையாடுவேன் / விளையாடிக்கொண்டிருந்தேன்' },
      { fr: 'J’ai joué au cricket.', ta: 'கிரிக்கெட் விளையாடினேன் (ஒரு முறை)' },
      { fr: 'Il pleuvait. / Il a plu toute la nuit.', ta: 'மழை பெய்துகொண்டிருந்தது (பின்னணி) / இரவு முழுவதும் பெய்தது (எல்லை)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Quand j’ ___ petit, j’aimais les bonbons.', options: ['étais', 'ai été', 'suis'], answer: 0, explanation: 'சிறுவயது நிலை → imparfait.' },
      { type: 'choice', prompt: 'Hier, nous ___ au cinéma.', options: ['allions', 'sommes allés', 'allons'], answer: 1, explanation: 'நேற்று, ஒரு முறை → passé composé.' },
      { type: 'choice', prompt: 'Il ___ beau ce jour-là.', options: ['faisait', 'a fait', 'fait'], answer: 0, explanation: 'வானிலை விவரணை → imparfait.' },
      { type: 'choice', prompt: 'Je dormais quand tu ___ .', options: ['appelais', 'as appelé', 'appelles'], answer: 1, explanation: 'இடைமறித்த நிகழ்வு → passé composé.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Tous les étés, nous ___ en Inde. (aller)', answer: 'allions', explanation: 'பழக்கம் → imparfait.' },
      { type: 'fill', prompt: 'Soudain, la lumière ___ . (s’éteindre, passé composé)', answer: 's’est éteinte', accept: ["s'est éteinte"], explanation: 'திடீர் நிகழ்வு → passé composé, être உடன் இணக்கம் (accord).' },
      { type: 'fill', prompt: 'Elle ___ fatiguée, alors elle est rentrée. (être)', answer: 'était', explanation: 'நிலை → imparfait.' },
      { type: 'fill', prompt: 'J’ ___ dix ans à Colombo. (vivre, passé composé)', answer: 'ai vécu', explanation: 'கால எல்லை → passé composé.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Quand j’ai été enfant, j’ai habité à Jaffna.', answer: 'Quand j’étais enfant, j’habitais à Jaffna.', accept: ["Quand j'étais enfant, j'habitais à Jaffna."], explanation: 'சிறுவயது பின்னணி → imparfait.' },
      { type: 'fix', prompt: 'Je regardais la télé quand mon frère arrivait.', answer: 'Je regardais la télé quand mon frère est arrivé.', explanation: 'இடைமறித்த நிகழ்வு → passé composé.' },
      { type: 'translate', prompt: 'தொலைபேசி ஒலித்தபோது நான் படித்துக்கொண்டிருந்தேன்.', answer: 'Je lisais quand le téléphone a sonné.', explanation: 'சரியான வடிவம்: imparfait + quand + passé composé.' },
      { type: 'translate', prompt: 'ஒவ்வொரு ஞாயிறும் நாங்கள் கோயிலுக்குச் செல்வோம்.', answer: 'Tous les dimanches, nous allions au temple.', accept: ['Chaque dimanche, nous allions au temple.'], explanation: 'பழக்கம் → imparfait.' }
    ]
  },
  summary: [
    'imparfait = பின்னணி, விவரணை, நிலை, பழக்கம், நடந்துகொண்டிருந்த செயல்.',
    'passé composé = முடிந்த, குறிப்பிட்ட, எல்லை கொண்ட நிகழ்வு.',
    'கதை: imparfait (மேடை) + passé composé (நிகழ்வுகள்).'
  ],
  conversationTips: [
    { fr: 'Qu’est-ce qui s’est passé ?', ta: 'என்ன நடந்தது?' },
    { fr: 'Je ne savais pas, désolé.', ta: 'எனக்குத் தெரியாது, மன்னிக்கவும்.' },
    { fr: 'Quand j’étais petit, je voulais être pilote.', ta: 'சிறுவனாக இருந்தபோது விமானி ஆக விரும்பினேன்.' }
  ]
};

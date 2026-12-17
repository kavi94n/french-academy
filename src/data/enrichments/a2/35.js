// Leçon A2-35 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  objectives: [
    'passé composé (நிகழ்வு), imparfait (பின்னணி) வேறுபாட்டைப் புரிந்துகொள்ளுதல்.',
    'ஒரு கதையில் இரண்டையும் சேர்த்துப் பயன்படுத்துதல் (Je dormais quand le téléphone a sonné).',
    'நேரச் சொற்களை (un jour, soudain, d’habitude, tous les jours) குறிப்பாகப் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'இரண்டு கேள்விகள்',
      ta: 'கடந்த காலத்தில் எந்த வடிவம் என்று தேர்வு செய்ய இரண்டு கேள்விகள் கேளுங்கள். "என்ன நடந்தது?" — முடிந்த, குறிப்பிட்ட நிகழ்வு, ஒரு முறை: passé composé. "எப்படி இருந்தது?" — பின்னணி, சூழல், உணர்வு, பழக்கம்: imparfait. ஒரு திரைப்படத்தை நினையுங்கள்: imparfait என்பது காட்சியின் பின்னணி (வானிலை, இடம், மனநிலை); passé composé என்பது திடீரென நடக்கும் நிகழ்வுகள்.'
    },
    {
      title: 'ஒரு கதையில் இரண்டும்',
      ta: 'பெரும்பாலான கதைகளில் இரண்டும் சேர்ந்து வருகின்றன. தொடர்ந்துகொண்டிருந்த செயல் imparfait-இல், அதை இடைமறிக்கும் நிகழ்வு passé composé-இல்: "Je regardais la télé quand le téléphone a sonné" (நான் தொலைக்காட்சி பார்த்துக்கொண்டிருந்தபோது தொலைபேசி ஒலித்தது). quand என்ற சொல் இரண்டையும் இணைக்கிறது. தமிழில் "-கொண்டிருந்தபோது" என்ற வடிவம் பெரும்பாலும் imparfait-க்கு இணையானது.'
    },
    {
      title: 'உதவும் நேரச் சொற்கள்',
      ta: 'சில நேரச் சொற்கள் தேர்வுக்கு உதவுகின்றன. பழக்கத்தைக் காட்டுபவை imparfait-உடன்: d’habitude (வழக்கமாக), tous les jours (ஒவ்வொரு நாளும்), souvent, avant (முன்பு). ஒரு குறிப்பிட்ட முறையைக் காட்டுபவை passé composé-உடன்: un jour (ஒரு நாள்), soudain (திடீரென), hier, ce matin-là, une fois (ஒரு முறை). "Avant, je fumais. Un jour, j’ai arrêté." இதுவே DELF A2 எழுத்துத் தேர்வின் முக்கியத் திறன்.'
    }
  ],
  rules: [
    { fr: 'passé composé = action terminée, événement (Qu’est-ce qui s’est passé ?)', ta: 'நிகழ்வு' },
    { fr: 'imparfait = décor, description, habitude, état (Comment c’était ?)', ta: 'பின்னணி' },
    { fr: 'imparfait (action en cours) + quand + passé composé (interruption)', ta: 'இடைமறிப்பு' },
    { fr: 'd’habitude / tous les jours / avant → imparfait ; un jour / soudain / une fois → passé composé', ta: 'நேரச் சொற்கள்' }
  ],
  formation: [
    { pattern: 'sujet + imparfait + quand + sujet + passé composé', ta: 'Je dormais quand tu as appelé.' },
    { pattern: 'Avant, + imparfait. Un jour, + passé composé.', ta: 'Avant, j’habitais à Chennai. Un jour, je suis parti en France.' }
  ],
  examples: [
    { fr: 'Il faisait beau, alors nous sommes allés à la plage.', ta: 'வானிலை நன்றாக இருந்தது, அதனால் கடற்கரைக்குப் போனோம்.' },
    { fr: 'Je lisais quand tu as appelé.', ta: 'நீ அழைத்தபோது நான் படித்துக்கொண்டிருந்தேன்.' },
    { fr: 'Avant, je fumais. Un jour, j’ai arrêté.', ta: 'முன்பு நான் புகைப்பேன். ஒரு நாள் நிறுத்திவிட்டேன்.' },
    { fr: 'D’habitude, je prenais le bus, mais hier j’ai pris un taxi.', ta: 'வழக்கமாகப் பேருந்தில் போவேன், ஆனால் நேற்று டாக்ஸியில் போனேன்.' },
    { fr: 'Quand je suis arrivé en France, je ne parlais pas français.', ta: 'நான் பிரான்ஸுக்கு வந்தபோது எனக்குப் பிரெஞ்சு பேசத் தெரியாது.' },
    { fr: 'Les enfants jouaient dehors ; soudain, il a commencé à pleuvoir.', ta: 'குழந்தைகள் வெளியே விளையாடிக்கொண்டிருந்தார்கள்; திடீரென மழை பெய்யத் தொடங்கியது.' },
    { fr: 'J’étais fatigué, donc je me suis couché tôt.', ta: 'சோர்வாக இருந்தேன், அதனால் சீக்கிரம் தூங்கச் சென்றேன்.' },
    { fr: 'Ce matin-là, il y avait beaucoup de monde à la préfecture.', ta: 'அன்று காலை மாநில அரசு அலுவலகத்தில் நிறைய கூட்டம் இருந்தது.' }
  ],
  comparison: {
    ta: 'ஒரே வினை, இரண்டு வடிவங்கள், வேறு பொருள்.',
    items: [
      { fr: 'J’ai mangé au restaurant.', ta: 'உணவகத்தில் சாப்பிட்டேன் (ஒரு முறை)' },
      { fr: 'Je mangeais au restaurant.', ta: 'உணவகத்தில் சாப்பிடுவேன் (பழக்கம்) / சாப்பிட்டுக்கொண்டிருந்தேன்' },
      { fr: 'Il pleuvait quand je suis sorti.', ta: 'நான் வெளியே போனபோது மழை பெய்துகொண்டிருந்தது' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Hier, j’___ ma tante.', options: ['appelais', 'ai appelé', 'appelle'], answer: 1, explanation: 'ஒரு முறை நடந்த நிகழ்வு (hier) → passé composé.' },
      { type: 'choice', prompt: 'Quand j’étais petit, je ___ au foot.', options: ['jouais', 'ai joué', 'joue'], answer: 0, explanation: 'பழக்கம் → imparfait.' },
      { type: 'choice', prompt: 'Il ___ quand je suis sorti.', options: ['a plu', 'pleuvait', 'pleut'], answer: 1, explanation: 'பின்னணி → imparfait.' },
      { type: 'choice', prompt: 'Je dormais quand le téléphone ___ .', options: ['sonnait', 'a sonné', 'sonne'], answer: 1, explanation: 'இடைமறிக்கும் நிகழ்வு → passé composé.' }
    ],
    medium: [
      { type: 'fill', prompt: 'D’habitude, nous ___ au marché le samedi. (aller)', answer: 'allions', explanation: 'பழக்கம் → imparfait: allions.' },
      { type: 'fill', prompt: 'Un jour, il ___ arrivé en France. (être)', answer: 'est', explanation: 'ஒரு நிகழ்வு → passé composé: est arrivé.' },
      { type: 'fill', prompt: 'Il ___ froid ce matin-là. (faire)', answer: 'faisait', explanation: 'விவரணை → imparfait.' },
      { type: 'fill', prompt: 'Je regardais la télé quand tu ___ appelé.', answer: 'as', explanation: 'இடைமறிப்பு → passé composé: tu as appelé.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Quand je suis arrivé, il a fait nuit.', answer: 'Quand je suis arrivé, il faisait nuit.', explanation: 'பின்னணி விவரணை → imparfait.' },
      { type: 'fix', prompt: 'Avant, j’ai habité à Chennai, et un jour je partais.', answer: 'Avant, j’habitais à Chennai, et un jour je suis parti.', accept: ['Avant, j’habitais à Chennai, et un jour je suis partie.', "Avant, j'habitais à Chennai, et un jour je suis parti."], explanation: 'சரியான வடிவம்: avant → imparfait ; un jour → passé composé.' },
      { type: 'translate', prompt: 'நீ அழைத்தபோது நான் சமைத்துக்கொண்டிருந்தேன்.', answer: 'Je cuisinais quand tu as appelé.', accept: ['Je faisais la cuisine quand tu as appelé.'], explanation: 'தொடர்ச்சி → imparfait ; இடைமறிப்பு → passé composé.' },
      { type: 'translate', prompt: 'வானிலை நன்றாக இருந்தது, அதனால் நாங்கள் பூங்காவுக்குப் போனோம்.', answer: 'Il faisait beau, alors nous sommes allés au parc.', accept: ['Il faisait beau, donc nous sommes allés au parc.', 'Il faisait beau, alors on est allés au parc.'], explanation: 'விவரணை → imparfait ; நிகழ்வு → passé composé.' }
    ]
  },
  summary: [
    'passé composé = என்ன நடந்தது (நிகழ்வு) ; imparfait = எப்படி இருந்தது (பின்னணி, பழக்கம்).',
    'imparfait + quand + passé composé = இடைமறிப்பு.',
    'd’habitude / avant → imparfait ; un jour / soudain → passé composé.'
  ],
  conversationTips: [
    { fr: 'Qu’est-ce qui s’est passé ?', ta: 'என்ன நடந்தது?' },
    { fr: 'C’était comment, tes vacances ?', ta: 'உன் விடுமுறை எப்படி இருந்தது?' },
    { fr: 'Je ne savais pas, désolé.', ta: 'எனக்குத் தெரியாது (அப்போது), மன்னிக்கவும்.' }
  ]
};

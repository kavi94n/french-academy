// Leçon B2-15 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "முன்பே நடந்திருந்தது" என்பதை "-இருந்தது" சேர்த்துச் சொல்கிறோம்: "அவள் கிளம்பியிருந்தாள்". பிரெஞ்சு plus-que-parfait அதே பொருள்: avoir / être (imparfait) + participe. B2 நிலையில் கதை சொல்லுதல், வருத்தம், அறிவிப்புப் பேச்சு, நிபந்தனை ஆகியவற்றில் இதன் நுணுக்கமான பயன்களைக் கற்கிறோம்.',
    mistakes: [
      { wrong: 'Si j’aurais su…', right: 'Si j’avais su…', why: 'si-க்குப் பின் conditionnel வராது → plus-que-parfait.' },
      { wrong: 'Quand je suis arrivé, il est déjà parti.', right: 'Quand je suis arrivé, il était déjà parti.', why: 'முன்பே முடிந்த செயல் → plus-que-parfait.' },
      { wrong: 'À peine il était arrivé qu’il est reparti.', right: 'À peine était-il arrivé qu’il est reparti.', why: 'எழுத்து நடையில் à peine-க்குப் பின் எழுவாய் (sujet)-வினை இடமாற்றம்.' }
    ],
    tip: '"Si seulement j’avais su !" — தமிழில் "எனக்கு மட்டும் தெரிந்திருந்தால்!" — வருத்தத்தைச் சொல்ல மிகவும் இயல்பான தொடர்.'
  },
  objectives: [
    'கதை சொல்லுதலில் பின்னோக்கைக் (flashback) குறிக்க plus-que-parfait-ஐப் பயன்படுத்துதல்.',
    'வருத்தம், நடக்காத நிபந்தனை (si + PQP → conditionnel passé), si seulement ஆகியவற்றை வெளிப்படுத்துதல்.',
    'déjà, jamais, à peine… que, ne… pas encore ஆகியவற்றுடன் plus-que-parfait-ஐ அமைத்தல்.'
  ],
  details: [
    {
      title: 'கதையில் பின்னோக்கு',
      ta: 'கடந்த காலத்தில் ஒரு கதையைச் சொல்லும்போது, அதற்கும் முன்பே நடந்த ஒரு செயலுக்குத் திரும்பிச் செல்ல இந்தக் காலம் பயன்படுகிறது. அமைப்பு: துணை வினை (auxiliaire), முடிவுறாக் கடந்த காலத்தில், அதன் பின் participe passé. ஒரு கதையில் மூன்று காலங்கள் சேர்ந்து வேலை செய்கின்றன: முக்கிய நிகழ்வுகள் ஒரு காலத்தில், பின்னணி விவரங்கள் இன்னொரு காலத்தில், அவற்றுக்கும் முந்தைய நிகழ்வுகள் இந்தக் காலத்தில் (ஒப்பீட்டுப் பகுதியைப் பாருங்கள்). திரைப்படத்தில் பின்னோக்குக் காட்சி போல இது வாசகரைக் காலத்தில் பின்னோக்கி அழைத்துச் செல்கிறது.'
    },
    {
      title: 'வருத்தமும் நடக்காத நிபந்தனையும்',
      ta: 'கடந்த காலத்தில் நடக்காத ஒன்றை நினைத்து வருந்த "Si seulement", அதன் பின் இந்தக் காலம் வருகிறது: "எனக்கு மட்டும் தெரிந்திருந்தால்!". நடக்காத நிபந்தனையில், "si" உடன் இந்தக் காலமும், முக்கிய வாக்கியத்தில் கடந்த நிபந்தனை வினையும் வருகின்றன: நீ சொல்லியிருந்தால் நான் வந்திருப்பேன். விளைவு இன்றும் தொடர்ந்தால் நிகழ் நிபந்தனை வினை வருகிறது (கலப்பு நிபந்தனை, பாடம் B2-14). "si" என்ற சொல்லுக்குப் பின் நிபந்தனை வினை ஒருபோதும் வருவதில்லை; இது தமிழ் பேசுபவர்களிடம் அடிக்கடி நிகழும் தவறு.'
    },
    {
      title: 'அறிவிப்புப் பேச்சும் நேரச் சொற்களும்',
      ta: 'கடந்த காலத்தில் ஒருவர் சொன்னதை அறிவிக்கும்போது, முடிந்த கடந்த காலம் இந்தக் காலமாக மாறுகிறது (பாடம் B2-5): "பொய் சொன்னேன்" என்பது "பொய் சொல்லியிருந்ததாக ஒப்புக்கொண்டான்" ஆகிறது. "ஏற்கெனவே", "ஒருபோதும் இல்லை", "இன்னும் இல்லை" போன்ற நேரச் சொற்கள் துணை வினைக்கும் (auxiliaire) participe-க்கும் இடையில் வருகின்றன. "… உடனேயே" என்ற பொருளில் வரும் எழுத்து நடைத் தொடரில் (விதிகள் பகுதி) எழுவாயும் (sujet) வினையும் இடம் மாறுகின்றன. இது இலக்கிய, செய்தி உரைகளில் அடிக்கடி வருகிறது.'
    }
  ],
  rules: [
    { fr: 'avoir / être (imparfait) + participe passé : j’avais fini, elle était partie', ta: 'அமைப்பு' },
    { fr: 'Si seulement + PQP ! · si + PQP → conditionnel passé (ou présent)', ta: 'வருத்தம், நிபந்தனை' },
    { fr: 'discours indirect au passé : passé composé → plus-que-parfait', ta: 'அறிவிப்புப் பேச்சு' },
    { fr: 'déjà · jamais · pas encore · à peine + inversion + … que', ta: 'நேரச் சொற்கள்' }
  ],
  formation: [
    { pattern: 'Quand + passé composé, + sujet + avait / était + déjà + participe', ta: 'Quand je suis arrivé, le film avait déjà commencé.' },
    { pattern: 'À peine + auxiliaire-sujet + participe + que + passé composé', ta: 'À peine étais-je sorti qu’il a commencé à pleuvoir.' }
  ],
  examples: [
    { fr: 'Quand je suis arrivé, le film avait déjà commencé.', ta: 'நான் வந்தபோது படம் ஏற்கெனவே தொடங்கியிருந்தது.' },
    { fr: 'Si seulement tu m’avais prévenu !', ta: 'நீ மட்டும் என்னிடம் சொல்லியிருந்தால்!' },
    { fr: 'Je n’avais jamais vu un tel paysage.', ta: 'அப்படி ஒரு காட்சியை நான் அதுவரை பார்த்ததே இல்லை.' },
    { fr: 'Elle avait déjà quitté la salle.', ta: 'அவள் ஏற்கெனவே அறையை விட்டு வெளியேறியிருந்தாள்.' },
    { fr: 'Il m’a avoué qu’il avait menti.', ta: 'தான் பொய் சொன்னதாக அவன் ஒப்புக்கொண்டான்.' },
    { fr: 'Si nous étions partis plus tôt, nous n’aurions pas raté le train.', ta: 'நாம் முன்னதாகக் கிளம்பியிருந்தால் ரயிலைத் தவறவிட்டிருக்க மாட்டோம்.' },
    { fr: 'Ce jour-là, il était fier : il avait enfin obtenu son permis.', ta: 'அன்று அவன் பெருமையாக இருந்தான்: இறுதியாக ஓட்டுநர் உரிமம் பெற்றிருந்தான்.' },
    { fr: 'À peine était-il arrivé qu’il est reparti.', ta: 'அவன் வந்த உடனேயே மீண்டும் கிளம்பிவிட்டான்.' }
  ],
  comparison: {
    ta: 'மூன்று கடந்த காலங்களின் பங்கு.',
    items: [
      { fr: 'Il a ouvert la porte. (passé composé)', ta: 'முக்கிய நிகழ்வு' },
      { fr: 'Il faisait nuit. (imparfait)', ta: 'பின்னணி' },
      { fr: 'Quelqu’un était entré. (plus-que-parfait)', ta: 'அதற்கு முன்பே நடந்தது' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Si j’___ su, je serais venu.', options: ['avais', 'aurais', 'ai'], answer: 0, explanation: 'சரியான வடிவம்: si + plus-que-parfait.' },
      { type: 'choice', prompt: 'Quand je suis arrivé, il ___ déjà parti.', options: ['était', 'est', 'serait'], answer: 0, explanation: 'முன்பே முடிந்தது → était parti.' },
      { type: 'choice', prompt: 'Je n’avais ___ vu la mer.', options: ['jamais', 'déjà', 'encore'], answer: 0, explanation: 'அதுவரை ஒருபோதும் → jamais.' },
      { type: 'choice', prompt: '« J’ai menti. » → Il a avoué qu’il ___ menti.', options: ['avait', 'a', 'aurait'], answer: 0, explanation: 'சரியான வடிவம்: PC → PQP.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Si ___ tu m’avais écouté ! (மட்டும்)', answer: 'seulement', explanation: 'சரியான வடிவம்: si seulement.' },
      { type: 'fill', prompt: 'Elle ___ déjà quitté la salle. (avoir, PQP)', answer: 'avait', explanation: 'சரியான வடிவம்: avoir (imparfait) → avait.' },
      { type: 'fill', prompt: 'Nous ___ partis trop tard. (être, PQP)', answer: 'étions', explanation: 'சரியான வடிவம்: être (imparfait) → étions.' },
      { type: 'fill', prompt: 'À ___ était-il arrivé qu’il est reparti.', answer: 'peine', explanation: 'சரியான வடிவம்: à peine… que.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Si j’aurais su, je ne serais pas venu.', answer: 'Si j’avais su, je ne serais pas venu.', accept: ["Si j'avais su, je ne serais pas venu."], explanation: 'சரியான வடிவம்: si + PQP.' },
      { type: 'fix', prompt: 'Quand je suis arrivé, le film a déjà commencé.', answer: 'Quand je suis arrivé, le film avait déjà commencé.', explanation: 'முந்தைய செயல் → PQP.' },
      { type: 'translate', prompt: 'நீ மட்டும் என்னிடம் சொல்லியிருந்தால்!', answer: 'Si seulement tu m’avais prévenu !', accept: ["Si seulement tu m'avais prévenu !", 'Si seulement tu me l’avais dit !', "Si seulement tu me l'avais dit !"], explanation: 'சரியான வடிவம்: si seulement + PQP.' },
      { type: 'translate', prompt: 'அப்படி ஒரு காட்சியை நான் அதுவரை பார்த்ததே இல்லை.', answer: 'Je n’avais jamais vu un tel paysage.', accept: ["Je n'avais jamais vu un tel paysage."], explanation: 'சரியான வடிவம்: ne… jamais + PQP.' }
    ]
  },
  summary: [
    'avoir / être (imparfait) + participe; கதையில் முந்தைய நிகழ்வு.',
    'Si seulement + PQP!; si + PQP → conditionnel passé; si-க்குப் பின் conditionnel இல்லை.',
    'அறிவிப்புப் பேச்சில் PC → PQP; déjà, jamais, à peine… que.'
  ],
  conversationTips: [
    { fr: 'Si j’avais su, je serais resté chez moi !', ta: 'தெரிந்திருந்தால் வீட்டிலேயே இருந்திருப்பேன்!' },
    { fr: 'Je ne l’avais jamais remarqué.', ta: 'அதை நான் இதுவரை கவனித்ததே இல்லை.' },
    { fr: 'Tu m’avais promis !', ta: 'நீ எனக்கு வாக்குக் கொடுத்திருந்தாய்!' }
  ]
};

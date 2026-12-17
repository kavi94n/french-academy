// Leçon B2-22 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "சாப்பிட்ட பிறகு", "உதவியதற்கு நன்றி" என்று வினையெச்சம் அல்லது தொழிற்பெயர் போதும். பிரெஞ்சில் "après" மற்றும் "merci de" க்குப் பின் கடந்த infinitif கட்டாயம்: après avoir mangé, merci de m’avoir aidé. "après manger" என்பது பேச்சில் கேட்கலாம், ஆனால் தரநிலைப் பிரெஞ்சில் தவறு.',
    mistakes: [
      { wrong: 'Après manger, il est sorti.', right: 'Après avoir mangé, il est sorti.', why: 'après + infinitif passé.' },
      { wrong: 'Après être arrivé, elle a appelé.', right: 'Après être arrivée, elle a appelé.', why: 'être உடன் இணக்கம் (பெண்பால்).' },
      { wrong: 'Merci pour m’aider.', right: 'Merci de m’avoir aidé.', why: 'merci de + infinitif passé.' }
    ],
    tip: 'கடந்த infinitif எழுவாய் (sujet) முக்கிய வினையின் எழுவாயாகவே இருக்க வேண்டும்; இல்லையென்றால் "après que + indicatif" பயன்படுத்துங்கள்.'
  },
  objectives: [
    'கடந்த infinitif-ஐ அமைத்தல் (avoir / être infinitif + participe; être உடன் இணக்கம் (accord)).',
    'après + கடந்த infinitif கொண்டு செயல்களின் வரிசையைச் சொல்லுதல்.',
    'முன்பே முடிந்த செயலைக் குறிக்க remercier de, regretter de, penser / dire / croire + கடந்த infinitif பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'அமைப்பு',
      ta: 'கடந்த infinitif = துணை வினையின் (auxiliaire) அடிப்படை வடிவம் (avoir அல்லது être), அதன் பின் participe passé. முடிந்த கடந்த காலத்தில் "être" எடுக்கும் அதே வினைகள் (இயக்க வினைகள், தற்சுட்டு வினைகள்) இங்கும் "être" எடுக்கின்றன; அப்போது participe எழுவாயுடன் இணங்குகிறது. தற்சுட்டு வினைகளில் பதிலிடுபெயர் எழுவாய்க்கு (sujet) ஏற்ப மாறுகிறது. எதிர்மறையில் (négation) "ne pas" இரண்டும் துணை வினைக்கு முன்னால் ஒன்றாக வருகின்றன: "ne pas avoir compris".'
    },
    {
      title: 'après உடன் வரிசை',
      ta: 'இரண்டு செயல்கள் ஒன்றன்பின் ஒன்றாக நடக்கும்போது, முதல் செயலை "après" உடன் கடந்த infinitif-இல் சொல்லலாம்: சாப்பிட்ட பிறகு அவன் வெளியே போனான். இரண்டு செயல்களுக்கும் ஒரே எழுவாய் (sujet) இருக்க வேண்டும். எழுவாய்கள் வேறுபட்டால் "après que" அதன் பின் சாதாரண வினை வடிவம் தேவை. "après" க்குப் பின் நிகழ்கால அடிப்படை வினை வருவது தரநிலைப் பிரெஞ்சில் தவறு; இது தமிழ் பேசுபவர்களிடம் அடிக்கடி காணப்படுகிறது. வழிமுறைகள் எழுதும்போதும் இந்த அமைப்பு மிகவும் பயனுள்ளது.'
    },
    {
      title: 'முன்பே முடிந்த செயல்',
      ta: 'முக்கிய வினைக்கு முன்பே முடிந்த ஒரு செயலைக் குறிக்கவும் கடந்த infinitif பயன்படுகிறது. நன்றி சொல்ல: "… செய்ததற்கு நன்றி". வருத்தம் சொல்ல: "… செய்ததற்கு வருந்துகிறேன்". நினைத்தல், சொல்லுதல், நம்புதல் போன்ற வினைகளுடன் ஒரே எழுவாய் (sujet) இருக்கும்போது: "எல்லாம் புரிந்துவிட்டதாக அவன் சொல்கிறான்". இது "que" கொண்ட முழு வாக்கியத்தை விடச் சுருக்கமானது, நேர்த்தியானது. மின்னஞ்சல்களில் "உங்கள் பதிலுக்கு நன்றி" என்று எழுத இது மிகவும் தேவை.'
    }
  ],
  rules: [
    { fr: 'avoir / être (infinitif) + participe passé : avoir mangé · être parti(e)(s) · s’être levé(e)', ta: 'அமைப்பு' },
    { fr: 'après + infinitif passé (même sujet) · après que + indicatif (sujets différents)', ta: 'வரிசை' },
    { fr: 'remercier de · merci de · regretter de · s’excuser de + infinitif passé', ta: 'நன்றி, வருத்தம்' },
    { fr: 'penser · dire · croire · affirmer + infinitif passé · ne pas avoir + participe', ta: 'கருத்து வினைகள், எதிர்மறை (négation)' }
  ],
  formation: [
    { pattern: 'Après + avoir / être + participe, + sujet + verbe', ta: 'Après avoir fini mon travail, je suis rentré.' },
    { pattern: 'Merci de + pronom + avoir + participe', ta: 'Merci de m’avoir répondu si vite.' }
  ],
  examples: [
    { fr: 'Merci de m’avoir aidé.', ta: 'எனக்கு உதவியதற்கு நன்றி.' },
    { fr: 'Après avoir lu le texte, répondez aux questions.', ta: 'உரையைப் படித்த பிறகு கேள்விகளுக்குப் பதிலளியுங்கள்.' },
    { fr: 'Après être arrivée, elle a appelé sa mère.', ta: 'வந்து சேர்ந்த பிறகு அவள் தன் அம்மாவை அழைத்தாள்.' },
    { fr: 'Après s’être levés, ils ont pris le petit-déjeuner.', ta: 'எழுந்த பிறகு அவர்கள் காலை உணவு சாப்பிட்டார்கள்.' },
    { fr: 'Je regrette de ne pas être venu.', ta: 'நான் வராமல் போனதற்கு வருந்துகிறேன்.' },
    { fr: 'Il dit avoir tout compris.', ta: 'எல்லாம் புரிந்துவிட்டதாக அவன் சொல்கிறான்.' },
    { fr: 'Elle pense avoir réussi l’examen.', ta: 'தேர்வில் வெற்றி பெற்றதாக அவள் நினைக்கிறாள்.' },
    { fr: 'Je m’excuse de vous avoir fait attendre.', ta: 'உங்களைக் காத்திருக்க வைத்ததற்கு மன்னிக்கவும்.' }
  ],
  comparison: {
    ta: 'நிகழ் infinitif ↔ கடந்த infinitif.',
    items: [
      { fr: 'Merci de m’aider. (maintenant / à venir)', ta: 'இப்போது / இனி உதவுவதற்கு' },
      { fr: 'Merci de m’avoir aidé. (déjà fait)', ta: 'ஏற்கெனவே உதவியதற்கு' },
      { fr: 'Après avoir mangé, … (≠ après manger)', ta: 'சாப்பிட்ட பிறகு' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Après ___ mangé, il est sorti.', options: ['avoir', 'être', 'a'], answer: 0, explanation: 'சரியான வடிவம்: manger → avoir.' },
      { type: 'choice', prompt: 'Après être ___ , elle a appelé.', options: ['arrivée', 'arrivé', 'arriver'], answer: 0, explanation: 'être + பெண்பால் → arrivée.' },
      { type: 'choice', prompt: 'Merci de m’___ aidé.', options: ['avoir', 'être', 'ai'], answer: 0, explanation: 'சரியான வடிவம்: merci de + avoir aidé.' },
      { type: 'choice', prompt: 'Je regrette de ne ___ être venu.', options: ['pas', 'rien', 'plus que'], answer: 0, explanation: 'சரியான வடிவம்: ne pas + infinitif.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Après s’être ___ , ils ont déjeuné. (lever, ils)', answer: 'levés', explanation: 'être + ஆண் பன்மை → levés.' },
      { type: 'fill', prompt: 'Il dit ___ tout compris.', answer: 'avoir', explanation: 'சரியான வடிவம்: dire + avoir compris.' },
      { type: 'fill', prompt: 'Je m’excuse de vous ___ fait attendre.', answer: 'avoir', explanation: 'சரியான வடிவம்: avoir fait.' },
      { type: 'fill', prompt: 'Après ___ fini, rangez vos affaires.', answer: 'avoir', explanation: 'சரியான வடிவம்: après avoir fini.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Après manger, nous sommes partis.', answer: 'Après avoir mangé, nous sommes partis.', explanation: 'சரியான வடிவம்: après + infinitif passé.' },
      { type: 'fix', prompt: 'Merci pour m’avoir aidé.', answer: 'Merci de m’avoir aidé.', accept: ["Merci de m'avoir aidé."], explanation: 'சரியான வடிவம்: merci de + infinitif.' },
      { type: 'translate', prompt: 'உங்களைக் காத்திருக்க வைத்ததற்கு மன்னிக்கவும்.', answer: 'Je m’excuse de vous avoir fait attendre.', accept: ["Je m'excuse de vous avoir fait attendre.", 'Excusez-moi de vous avoir fait attendre.'], explanation: 'சரியான வடிவம்: s’excuser de + infinitif passé.' },
      { type: 'translate', prompt: 'எல்லாம் புரிந்துவிட்டதாக அவன் சொல்கிறான்.', answer: 'Il dit avoir tout compris.', accept: ['Il dit qu’il a tout compris.', "Il dit qu'il a tout compris."], explanation: 'சரியான வடிவம்: dire + infinitif passé.' }
    ]
  },
  summary: [
    'avoir / être (infinitif) + participe; être உடன் இணக்கம் (accord).',
    'après + infinitif passé (ஒரே எழுவாய் (sujet)); "après manger" தவறு.',
    'merci de, regretter de, s’excuser de, dire / penser + infinitif passé; ne pas avoir….'
  ],
  conversationTips: [
    { fr: 'Merci d’être venu !', ta: 'வந்ததற்கு நன்றி!' },
    { fr: 'Désolé de t’avoir dérangé.', ta: 'உன்னைத் தொந்தரவு செய்ததற்கு மன்னிக்கவும்.' },
    { fr: 'Je crois avoir oublié mes clés.', ta: 'என் சாவிகளை மறந்துவிட்டேன் என்று நினைக்கிறேன்.' }
  ]
};

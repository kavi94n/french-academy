// Leçons enrichies au format complet (18 rubriques), niveau A1. Clé : id de la leçon.
// BROUILLONS (draft: true) : rédigés pour servir de modèle, À FAIRE RELIRE par un enseignant de FLE
// tamoulophone avant d'être considérés comme validés. Les erreurs fréquentes viennent de
// data/tamil-notes/a1.js (mêmes leçons).
//
// Forme :
//   objectives[] (ta), details[{ title, ta }], rules[{ fr, ta }], formation[{ pattern, ta }],
//   examples[{ fr, ta }], comparison{ ta, items[{ fr, ta }] },
//   exercises{ easy|medium|hard: [{ type: 'choice'|'fill'|'fix'|'translate', prompt, options?, answer, explanation }] }
//     choice : answer = index de la bonne option ; autres types : answer = texte attendu (accents vérifiés), accept[] = variantes acceptées
//   summary[] (ta), conversationTips[{ fr, ta }], draft
export default {
  6: {
    draft: true,
    objectives: [
      'நீங்கள் யார், எப்படி இருக்கிறீர்கள், உங்கள் நாடு, வேலை ஆகியவற்றை être கொண்டு சொல்லுதல்.',
      'உடைமை, வயது, பசி, தாகம், குளிர் போன்றவற்றை avoir கொண்டு சொல்லுதல்.',
      'être, avoir இரண்டையும் எல்லாப் பிரதிப்பெயர்களுடனும் நிகழ்காலத்தில் இணைத்தல்.'
    ],
    details: [
      {
        title: 'ஏன் இந்த இரண்டு வினைகள் முக்கியம்?',
        ta: 'பிரெஞ்சில் être (இரு) மற்றும் avoir (வைத்திரு) ஆகியவை மிக அதிகம் பயன்படும் வினைகள். தமிழில் "நான் மாணவன்" என்று வினை இல்லாமலே சொல்லலாம்; ஆனால் பிரெஞ்சில் ஒவ்வொரு வாக்கியத்துக்கும் ஒரு வினை கட்டாயம்: "Je suis étudiant." இந்த இரண்டு வினைகளும் பின்னர் கடந்த காலத்தை (passé composé) உருவாக்கவும் உதவும். எனவே இவற்றை முதலில் நன்றாகக் கற்றுக்கொள்ள வேண்டும்.'
      },
      {
        title: 'être எப்போது?',
        ta: 'ஒருவர் யார், எப்படி இருக்கிறார் என்று சொல்ல être பயன்படும்: பெயர் அல்லது அடையாளம் (Je suis Priya), நாடு (Je suis indienne), வேலை (Il est médecin), நிலை அல்லது உணர்வு (Nous sommes fatigués), இடம் (Elle est à Paris). வேலை அல்லது நாட்டைச் சொல்லும்போது பிரெஞ்சில் "un/une" சேர்க்க வேண்டாம்: "Il est médecin", "Il est un médecin" அல்ல.'
      },
      {
        title: 'avoir எப்போது?',
        ta: 'ஒன்றை வைத்திருப்பதைச் சொல்ல avoir: J’ai un frère (எனக்கு ஒரு சகோதரன் இருக்கிறான்). தமிழில் "எனக்கு … இருக்கிறது" என்று சொல்வதை பிரெஞ்சில் "நான் … வைத்திருக்கிறேன்" என்று சொல்கிறோம். வயது, பசி, தாகம், குளிர், வெப்பம், பயம் ஆகியவற்றுக்கும் avoir தான்: J’ai vingt ans, J’ai faim, J’ai froid. தமிழ் பேசுபவர்கள் இங்கு être பயன்படுத்தித் தவறு செய்வது மிகவும் இயல்பு.'
      }
    ],
    rules: [
      { fr: 'être : je suis, tu es, il/elle/on est, nous sommes, vous êtes, ils/elles sont', ta: 'இரு — நிகழ்காலம்' },
      { fr: 'avoir : j’ai, tu as, il/elle/on a, nous avons, vous avez, ils/elles ont', ta: 'வைத்திரு — நிகழ்காலம்' },
      { fr: 'je + ai → j’ai (élision devant voyelle)', ta: 'உயிரெழுத்துக்கு முன் je → j’' },
      { fr: 'avoir + âge / faim / soif / froid / chaud / peur', ta: 'வயது, உடல் உணர்வுகள் → avoir' }
    ],
    formation: [
      { pattern: 'Sujet + être + nom / adjectif / lieu', ta: 'எழுவாய் + être + பெயர்/பெயரடை/இடம் → Je suis contente.' },
      { pattern: 'Sujet + avoir + nom', ta: 'எழுவாய் + avoir + பெயர்ச்சொல் → Nous avons une voiture.' },
      { pattern: 'Sujet + avoir + nombre + ans', ta: 'வயது: எழுவாய் + avoir + எண் + ans → Il a douze ans.' }
    ],
    examples: [
      { fr: 'Je suis étudiante à Chennai.', ta: 'நான் சென்னையில் ஒரு மாணவி.' },
      { fr: 'Tu es fatigué ?', ta: 'நீ களைப்பாக இருக்கிறாயா?' },
      { fr: 'Mon père est ingénieur.', ta: 'என் அப்பா ஒரு பொறியாளர்.' },
      { fr: 'Nous sommes à la maison.', ta: 'நாங்கள் வீட்டில் இருக்கிறோம்.' },
      { fr: 'J’ai deux sœurs.', ta: 'எனக்கு இரண்டு சகோதரிகள் இருக்கிறார்கள்.' },
      { fr: 'Elle a dix-huit ans.', ta: 'அவளுக்குப் பதினெட்டு வயது.' },
      { fr: 'Vous avez faim ?', ta: 'உங்களுக்குப் பசிக்கிறதா?' },
      { fr: 'Ils ont une grande maison.', ta: 'அவர்களுக்கு ஒரு பெரிய வீடு இருக்கிறது.' }
    ],
    comparison: {
      ta: 'être = ஒருவர் என்ன, எப்படி இருக்கிறார் (அடையாளம், நிலை). avoir = ஒருவரிடம் என்ன இருக்கிறது (உடைமை, வயது, உடல் உணர்வு). ஒரே தமிழ் வாக்கிய அமைப்பு ("எனக்கு…") பிரெஞ்சில் avoir ஆகிறது.',
      items: [
        { fr: 'Je suis froid. ✗ → J’ai froid. ✓', ta: 'எனக்குக் குளிர்கிறது → avoir' },
        { fr: 'Je suis malade. ✓', ta: 'நான் நோயுற்றிருக்கிறேன் → être (நிலை)' },
        { fr: 'Elle est vingt ans. ✗ → Elle a vingt ans. ✓', ta: 'வயது → avoir' }
      ]
    },
    exercises: {
      easy: [
        { type: 'choice', prompt: 'Je ___ étudiant.', options: ['suis', 'ai', 'es'], answer: 0, explanation: 'நான் யார் என்று சொல்கிறோம் → être ; je உடன் "suis".' },
        { type: 'choice', prompt: 'Nous ___ une voiture.', options: ['sommes', 'avons', 'ont'], answer: 1, explanation: 'உடைமை → avoir ; nous உடன் "avons".' },
        { type: 'choice', prompt: 'Elle ___ dix ans.', options: ['est', 'a', 'as'], answer: 1, explanation: 'வயது எப்போதும் avoir ; elle உடன் "a".' },
        { type: 'choice', prompt: 'Vous ___ français ?', options: ['êtes', 'avez', 'sont'], answer: 0, explanation: 'நாடு அல்லது தேசிய இனம் → être ; vous உடன் "êtes".' }
      ],
      medium: [
        { type: 'fill', prompt: 'Ils ___ fatigués. (être)', answer: 'sont', explanation: 'ils (அவர்கள்) உடன் être → sont : Ils sont fatigués.' },
        { type: 'fill', prompt: 'Tu ___ soif ? (avoir)', answer: 'as', explanation: 'தாகம் → avoir ; tu உடன் "as".' },
        { type: 'fill', prompt: '___ un frère. (je, avoir)', answer: 'J’ai', explanation: 'je + ai → j’ai : உயிரெழுத்துக்கு முன் e விடுபடும்.' },
        { type: 'fill', prompt: 'Mon frère ___ médecin. (être)', answer: 'est', explanation: 'வேலை → être, "un" இல்லாமல்: il est médecin.' }
      ],
      hard: [
        { type: 'fix', prompt: 'Je suis vingt ans.', answer: 'J’ai vingt ans.', explanation: 'வயதுக்கு être அல்ல, avoir: j’ai vingt ans.' },
        { type: 'fix', prompt: 'Il est un professeur.', answer: 'Il est professeur.', explanation: 'être + வேலை: "un" சேர்க்கக் கூடாது.' },
        { type: 'translate', prompt: 'எனக்குப் பசிக்கிறது.', answer: 'J’ai faim.', explanation: 'பசி → avoir faim ; "Je suis faim" தவறு.' },
        { type: 'translate', prompt: 'நாங்கள் சென்னையில் இருக்கிறோம்.', answer: 'Nous sommes à Chennai.', explanation: 'இடம் → être ; நகரத்துக்கு முன் "à".' }
      ]
    },
    summary: [
      'être → அடையாளம், நாடு, வேலை, நிலை, இடம் (Je suis…, Il est…).',
      'avoir → உடைமை, வயது, பசி, தாகம், குளிர், வெப்பம், பயம் (J’ai…, Elle a…).',
      'je + ai = j’ai ; வேலையுடன் "un/une" வேண்டாம்: il est médecin.'
    ],
    conversationTips: [
      { fr: 'Je m’appelle Kavi, je suis indien et j’ai vingt-deux ans.', ta: 'உங்களை அறிமுகப்படுத்தும்போது être (நாடு) மற்றும் avoir (வயது) இரண்டையும் ஒரே வாக்கியத்தில் பயன்படுத்துங்கள்.' },
      { fr: 'Tu as faim ? — Oui, j’ai très faim !', ta: 'உணர்வுகளைக் கேட்கவும் பதில் சொல்லவும் avoir: "très" சேர்த்து வலியுறுத்தலாம்.' },
      { fr: 'Vous êtes d’où ?', ta: 'ஒருவரின் ஊரைக் கேட்க: "Vous êtes d’où ?" (மரியாதை) அல்லது "Tu es d’où ?"' }
    ]
  },

  13: {
    draft: true,
    objectives: [
      'ne… pas கொண்டு ஒரு வாக்கியத்தை மறுப்பு வடிவத்துக்கு மாற்றுதல்.',
      'ஆம்/இல்லை கேள்வியை மூன்று வழிகளில் கேட்டல்: குரல், Est-ce que, இடமாற்றம்.',
      'மறுப்புக் கேள்விக்கு si கொண்டு பதில் சொல்லுதல்.'
    ],
    details: [
      {
        title: 'மறுப்பு: இரண்டு பகுதிகள்',
        ta: 'தமிழில் மறுப்பு வினையின் முடிவில் ஒட்டிக்கொள்கிறது (பேசுகிறேன் → பேசுவதில்லை). பிரெஞ்சில் மறுப்பு இரண்டு சொற்களால் ஆனது, அவை வினையைச் சுற்றி நிற்கின்றன: ne + வினை + pas. "Je parle" → "Je ne parle pas". வினை உயிரெழுத்தில் தொடங்கினால் ne → n’: "Je n’aime pas".'
      },
      {
        title: 'கேள்வி கேட்பதற்கான மூன்று வழிகள்',
        ta: 'ஆம்/இல்லை கேள்விக்குத் தமிழில் "-ஆ" சேர்க்கிறோம் (வருகிறாயா?). பிரெஞ்சில் மூன்று வழிகள்: (1) பேச்சில் குரலை உயர்த்துவது: "Tu viens ?" (2) தொடக்கத்தில் "Est-ce que" சேர்ப்பது: "Est-ce que tu viens ?" — இது எப்போதும் சரியானது, எளிதானது. (3) எழுவாயையும் வினையையும் இடம் மாற்றுவது (inversion): "Viens-tu ?" — இது மரியாதையான அல்லது எழுத்து நடை.'
      },
      {
        title: 'மறுப்புக் கேள்விக்குப் பதில்: si',
        ta: '"Tu ne viens pas ?" (நீ வரவில்லையா?) என்ற கேள்விக்கு "ஆம், வருகிறேன்" என்று சொல்ல பிரெஞ்சில் "oui" அல்ல, "si" பயன்படும்: "Si, je viens !" தமிழில் இந்த வேறுபாடு இல்லாததால் இது புதிய விதி.'
      }
    ],
    rules: [
      { fr: 'ne + verbe conjugué + pas', ta: 'மறுப்பு வினையைச் சுற்றி' },
      { fr: 'ne → n’ devant voyelle ou h muet : je n’habite pas', ta: 'உயிரெழுத்துக்கு முன் n’' },
      { fr: 'un / une / des → de (d’) après la négation : je n’ai pas de voiture', ta: 'மறுப்புக்குப் பின் un/une/des → de' },
      { fr: 'Question : intonation · Est-ce que + phrase · verbe-sujet', ta: 'கேள்வி: குரல் · Est-ce que · இடமாற்றம்' }
    ],
    formation: [
      { pattern: 'Sujet + ne + verbe + pas + complément', ta: 'Je ne mange pas de viande.' },
      { pattern: 'Est-ce que + sujet + verbe + complément ?', ta: 'Est-ce que vous parlez anglais ?' },
      { pattern: 'Verbe-sujet + complément ? (inversion)', ta: 'Parlez-vous anglais ?' }
    ],
    examples: [
      { fr: 'Je ne parle pas chinois.', ta: 'நான் சீன மொழி பேசுவதில்லை.' },
      { fr: 'Elle n’aime pas le café.', ta: 'அவளுக்குக் காபி பிடிக்காது.' },
      { fr: 'Nous n’avons pas de voiture.', ta: 'எங்களிடம் கார் இல்லை.' },
      { fr: 'Est-ce que tu habites à Paris ?', ta: 'நீ பாரிஸில் வசிக்கிறாயா?' },
      { fr: 'Vous êtes étudiant ?', ta: 'நீங்கள் மாணவரா?' },
      { fr: 'Parlez-vous tamoul ?', ta: 'நீங்கள் தமிழ் பேசுவீர்களா?' },
      { fr: 'Tu ne viens pas ? — Si, je viens !', ta: 'நீ வரவில்லையா? — வருகிறேன்!' }
    ],
    comparison: {
      ta: 'மூன்று கேள்வி வடிவங்களும் ஒரே பொருள்; வேறுபாடு நடையில் மட்டும். பேச்சில் குரல், அன்றாடம் "Est-ce que", மரியாதை அல்லது எழுத்தில் இடமாற்றம்.',
      items: [
        { fr: 'Tu parles anglais ?', ta: 'பேச்சு நடை (நண்பர்களிடம்)' },
        { fr: 'Est-ce que tu parles anglais ?', ta: 'நடுநிலை, எப்போதும் சரி' },
        { fr: 'Parles-tu anglais ?', ta: 'உயர் நடை, எழுத்து' }
      ]
    },
    exercises: {
      easy: [
        { type: 'choice', prompt: 'Je ___ parle ___ anglais.', options: ['ne … pas', 'pas … ne', 'non … pas'], answer: 0, explanation: 'ne வினைக்கு முன், pas வினைக்குப் பின்.' },
        { type: 'choice', prompt: '___ tu aimes le thé ?', options: ['Est-ce que', 'Est-ce', 'Que'], answer: 0, explanation: 'ஆம்/இல்லை கேள்வியின் தொடக்கம்: "Est-ce que".' },
        { type: 'choice', prompt: 'Tu n’as pas faim ? — ___, j’ai faim !', options: ['Oui', 'Si', 'Non'], answer: 1, explanation: 'மறுப்புக் கேள்விக்கு "ஆம்" என்று பதில் சொல்ல "si".' },
        { type: 'choice', prompt: 'Elle ___ aime pas le sport.', options: ['ne', 'n’', 'non'], answer: 1, explanation: '"aime" உயிரெழுத்தில் தொடங்குவதால் ne → n’.' }
      ],
      medium: [
        { type: 'fill', prompt: 'Nous ___ regardons ___ la télé. (négation)', answer: 'ne … pas', accept: ['ne pas', 'ne ... pas'], explanation: 'வினையைச் (regardons) சுற்றி ne … pas : Nous ne regardons pas la télé.' },
        { type: 'fill', prompt: 'Je n’ai pas ___ frère.', answer: 'de', explanation: 'மறுப்புக்குப் பின் "un" → "de".' },
        { type: 'fill', prompt: '___ -vous à Lyon ? (habiter, inversion)', answer: 'Habitez', explanation: 'இடமாற்றம்: வினை-எழுவாய் → Habitez-vous ?' },
        { type: 'fill', prompt: 'Il ___ est pas content. ', answer: 'n’', explanation: '"est" உயிரெழுத்தில் தொடங்குகிறது → n’est pas.' }
      ],
      hard: [
        { type: 'fix', prompt: 'Je pas comprends.', answer: 'Je ne comprends pas.', explanation: 'இரண்டு பகுதிகளும் வேண்டும், வினையைச் சுற்றி: ne comprends pas.' },
        { type: 'fix', prompt: 'Je n’ai pas une voiture.', answer: 'Je n’ai pas de voiture.', explanation: 'மறுப்புக்குப் பின் une → de.' },
        { type: 'translate', prompt: 'நீங்கள் பிரெஞ்சு பேசுவீர்களா? (Est-ce que)', answer: 'Est-ce que vous parlez français ?', explanation: 'கேள்வியின் தொடக்கத்தில் Est-ce que, பிறகு எழுவாய் vous, வினை parlez : Est-ce que vous parlez français ?' },
        { type: 'translate', prompt: 'அவன் இறைச்சி சாப்பிடுவதில்லை.', answer: 'Il ne mange pas de viande.', explanation: 'ne mange pas + de (மறுப்புக்குப் பின் du → de).' }
      ]
    },
    summary: [
      'மறுப்பு = ne + வினை + pas ; உயிரெழுத்துக்கு முன் n’.',
      'மறுப்புக்குப் பின் un/une/des/du → de.',
      'கேள்வி: குரல் (பேச்சு), Est-ce que (எப்போதும் சரி), இடமாற்றம் (உயர் நடை).',
      'மறுப்புக் கேள்விக்கு "ஆம்" = si.'
    ],
    conversationTips: [
      { fr: 'Pardon, je ne comprends pas. Vous pouvez répéter ?', ta: 'புரியாதபோது இந்த வாக்கியம் மிகவும் பயன்படும்.' },
      { fr: 'Est-ce que vous parlez anglais ?', ta: 'தெரியாதவர்களிடம் மரியாதையாகக் கேட்க "Est-ce que" + "vous".' },
      { fr: 'Je ne sais pas.', ta: 'பேச்சில் பிரெஞ்சுக்காரர்கள் "ne"-வை விடுவார்கள் ("Je sais pas"); நீங்கள் எழுதும்போது இரண்டையும் வையுங்கள்.' }
    ]
  }
};

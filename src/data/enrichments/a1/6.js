// Leçon A1-6 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  objectives: [
    'நீங்கள் யார், எப்படி இருக்கிறீர்கள், உங்கள் நாடு, வேலை ஆகியவற்றை être கொண்டு சொல்லுதல்.',
    'உடைமை (possession), வயது, பசி, தாகம், குளிர் போன்றவற்றை avoir கொண்டு சொல்லுதல்.',
    'être, avoir இரண்டையும் எல்லாப் பிரதிப்பெயர்களுடனும் (pronom) நிகழ்காலத்தில் இணைத்தல்.'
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
    { pattern: 'Sujet + être + nom / adjectif / lieu', ta: 'எழுவாய் (sujet) + être + பெயர்/பெயரடை (adjectif)/இடம் → Je suis contente.' },
    { pattern: 'Sujet + avoir + nom', ta: 'எழுவாய் (sujet) + avoir + பெயர்ச்சொல் → Nous avons une voiture.' },
    { pattern: 'Sujet + avoir + nombre + ans', ta: 'வயது: எழுவாய் (sujet) + avoir + எண் + ans → Il a douze ans.' }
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
    ta: 'être = ஒருவர் என்ன, எப்படி இருக்கிறார் (அடையாளம், நிலை). avoir = ஒருவரிடம் என்ன இருக்கிறது (உடைமை (possession), வயது, உடல் உணர்வு). ஒரே தமிழ் வாக்கிய அமைப்பு ("எனக்கு…") பிரெஞ்சில் avoir ஆகிறது.',
    items: [
      { fr: 'Je suis froid. ✗ → J’ai froid. ✓', ta: 'எனக்குக் குளிர்கிறது → avoir' },
      { fr: 'Je suis malade. ✓', ta: 'நான் நோயுற்றிருக்கிறேன் → être (நிலை)' },
      { fr: 'Elle est vingt ans. ✗ → Elle a vingt ans. ✓', ta: 'வயது → avoir' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je ___ étudiant.', options: ['suis', 'ai', 'es'], answer: 0, explanation: 'நான் யார் என்று சொல்கிறோம் → être ; je உடன் "suis".' },
      { type: 'choice', prompt: 'Nous ___ une voiture.', options: ['sommes', 'avons', 'ont'], answer: 1, explanation: 'உடைமை (possession) → avoir ; nous உடன் "avons".' },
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
    'avoir → உடைமை (possession), வயது, பசி, தாகம், குளிர், வெப்பம், பயம் (J’ai…, Elle a…).',
    'je + ai = j’ai ; வேலையுடன் "un/une" வேண்டாம்: il est médecin.'
  ],
  conversationTips: [
    { fr: 'Je m’appelle Arun, je suis indien et j’ai vingt-deux ans.', ta: 'உங்களை அறிமுகப்படுத்தும்போது être (நாடு) மற்றும் avoir (வயது) இரண்டையும் ஒரே வாக்கியத்தில் பயன்படுத்துங்கள்.' },
    { fr: 'Tu as faim ? — Oui, j’ai très faim !', ta: 'உணர்வுகளைக் கேட்கவும் பதில் சொல்லவும் avoir: "très" சேர்த்து வலியுறுத்தலாம்.' },
    { fr: 'Vous êtes d’où ?', ta: 'ஒருவரின் ஊரைக் கேட்க: "Vous êtes d’où ?" (மரியாதை) அல்லது "Tu es d’où ?"' }
  ]
};

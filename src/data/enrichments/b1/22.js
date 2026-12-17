// Leçon B1-22 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "ஆனால்", "இருந்தாலும்", "இருப்பினும்" என்று எதிர்க்கருத்து சொல்லப்படுகிறது. பிரெஞ்சில் mais (எளியது), pourtant (எதிர்பார்ப்புக்கு மாறானது), cependant / toutefois (முறைசார்), par contre / en revanche (இரண்டு விஷயங்களின் ஒப்பீடு), alors que / tandis que (இரண்டு உண்மைகளுக்கு இடையிலான முரண்) என்று நுணுக்கமான வேறுபாடுகள் உள்ளன.',
    mistakes: [
      { wrong: 'Il est riche, mais pourtant mais il n’est pas heureux.', right: 'Il est riche ; pourtant, il n’est pas heureux.', why: 'ஒரு இணைப்பு போதும்.' },
      { wrong: 'Je travaille alors que tu dormes.', right: 'Je travaille alors que tu dors.', why: 'alors que → indicatif.' },
      { wrong: 'En revanche, j’aime le thé et le café.', right: 'J’aime le thé ; en revanche, je n’aime pas le café.', why: 'en revanche இரண்டு மாறுபட்ட விஷயங்களை ஒப்பிடுகிறது.' }
    ],
    tip: 'எழுத்தில் "cependant", "toutefois" பெரும்பாலும் அரைப்புள்ளி அல்லது புள்ளிக்குப் பின், காற்புள்ளியுடன்: "…; cependant, …".'
  },
  objectives: [
    'mais, pourtant, cependant ஆகியவற்றின் நுணுக்க வேறுபாட்டுடன் எதிர்க்கருத்தைச் சொல்லுதல்.',
    'par contre / en revanche கொண்டு இரண்டு விஷயங்களை ஒப்பிட்டு மாறுபாட்டைக் காட்டுதல்.',
    'alors que / tandis que + indicatif கொண்டு இரண்டு உண்மைகளின் முரணைச் சொல்லுதல்.'
  ],
  details: [
    {
      title: 'mais, pourtant, cependant',
      ta: '"mais" மிக எளிய, பொதுவான எதிர்ப்பு இணைப்பு (ஆனால்). "pourtant" ஒரு எதிர்பார்ப்புக்கு மாறான விளைவைக் குறிக்கிறது: "Il a étudié ; pourtant, il a échoué" (படித்தான், இருந்தபோதிலும் தோல்வியடைந்தான்) — படித்தால் வெற்றி என்று எதிர்பார்த்தோம். "cependant", "toutefois", "néanmoins" முறைசார் "இருப்பினும்"; கடிதங்கள், அறிக்கைகள், கட்டுரைகளில் வருகின்றன. எழுத்தில் mais-ஐ மட்டும் மீண்டும் மீண்டும் பயன்படுத்தாமல் இவற்றைக் கலப்பது நடையை உயர்த்துகிறது.'
    },
    {
      title: 'par contre, en revanche',
      ta: 'இவை இரண்டு வேறுபட்ட விஷயங்களை ஒப்பிட்டு, ஒன்றுக்கு மாறாக மற்றொன்று என்று காட்டுகின்றன: "Paris est cher ; en revanche, Lyon est moins cher" (பாரிஸ் விலை அதிகம்; மாறாக, லியோன் குறைவு). "par contre" பேச்சில் மிக அதிகம்; "en revanche" எழுத்தில் நல்லது. இவை எதிர்பார்ப்புக்கு மாறான விளைவைக் காட்டுவதில்லை; வெறும் ஒப்பீடு. எனவே pourtant-உடன் குழப்பக் கூடாது. ஒரு வேலை அல்லது வீட்டின் நன்மை தீமைகளை ஒப்பிட இவை சிறந்தவை.'
    },
    {
      title: 'alors que, tandis que',
      ta: 'ஒரே நேரத்தில் இருக்கும் இரண்டு முரண்பட்ட உண்மைகளை ஒரே வாக்கியத்தில் இணைக்க "alors que" அல்லது "tandis que" + indicatif: "Je travaille alors que tu dors !" (நீ தூங்கும்போது நான் வேலை செய்கிறேன்!). இவை ஒரு காலப் பொருளையும் (… போது) தரலாம்; சூழலே தீர்மானிக்கிறது. இவற்றுக்குப் பின் subjonctif இல்லை; இது பொதுவான தவறு. அடுத்த பாடத்தில் "bien que" (subjonctif) உடன் இதை வேறுபடுத்துவோம்.'
    }
  ],
  rules: [
    { fr: 'mais (simple) · pourtant (contraire à l’attente)', ta: 'அடிப்படை' },
    { fr: 'cependant · toutefois · néanmoins (formel)', ta: 'முறைசார்' },
    { fr: 'par contre (oral) · en revanche (écrit) : comparaison de deux éléments', ta: 'ஒப்பீடு' },
    { fr: 'alors que / tandis que + indicatif', ta: 'இரண்டு உண்மைகளின் முரண்' }
  ],
  formation: [
    { pattern: 'fait 1 ; pourtant / cependant, fait 2 (inattendu)', ta: 'Il fait beau ; pourtant, il fait froid.' },
    { pattern: 'élément A + qualité ; en revanche, élément B + autre qualité', ta: 'Le studio est petit ; en revanche, il est bien situé.' }
  ],
  examples: [
    { fr: 'J’aime le thé, mais je préfère le café.', ta: 'எனக்குத் தேநீர் பிடிக்கும், ஆனால் காபி அதிகம் பிடிக்கும்.' },
    { fr: 'Il a étudié ; pourtant, il a échoué.', ta: 'அவன் படித்தான்; இருந்தபோதிலும் தோல்வியடைந்தான்.' },
    { fr: 'Le projet est intéressant ; cependant, il coûte cher.', ta: 'திட்டம் சுவாரஸ்யமானது; இருப்பினும் விலை அதிகம்.' },
    { fr: 'Paris est cher ; en revanche, Lyon est plus abordable.', ta: 'பாரிஸ் விலை அதிகம்; மாறாக, லியோன் மலிவானது.' },
    { fr: 'Le salaire est bas ; par contre, les horaires sont pratiques.', ta: 'சம்பளம் குறைவு; ஆனால் நேர அட்டவணை வசதியானது.' },
    { fr: 'Je travaille alors que tu dors !', ta: 'நீ தூங்கும்போது நான் வேலை செய்கிறேன்!' },
    { fr: 'Mon frère aime le sport, tandis que moi, je préfère lire.', ta: 'என் சகோதரனுக்கு விளையாட்டு பிடிக்கும், நானோ படிப்பதை விரும்புகிறேன்.' },
    { fr: 'Votre dossier est complet ; toutefois, il manque une signature.', ta: 'உங்கள் ஆவணத் தொகுப்பு முழுமையானது; இருப்பினும் ஒரு கையெழுத்து இல்லை.' }
  ],
  comparison: {
    ta: 'எதிர்பார்ப்பு ↔ ஒப்பீடு.',
    items: [
      { fr: 'Il pleut ; pourtant, il sort.', ta: 'எதிர்பார்ப்புக்கு மாறு' },
      { fr: 'Ici il pleut ; en revanche, là-bas il fait beau.', ta: 'இரண்டு இடங்களின் ஒப்பீடு' },
      { fr: 'Il sort alors qu’il pleut.', ta: 'ஒரே வாக்கியத்தில் முரண்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Il a beaucoup révisé ; ___ , il a échoué.', options: ['pourtant', 'donc', 'parce que'], answer: 0, explanation: 'எதிர்பார்ப்புக்கு மாறு → pourtant.' },
      { type: 'choice', prompt: 'Paris est cher ; ___ , Lyon est moins cher.', options: ['en revanche', 'donc', 'puisque'], answer: 0, explanation: 'ஒப்பீடு → en revanche.' },
      { type: 'choice', prompt: 'Je travaille alors que tu ___ .', options: ['dors', 'dormes', 'dormir'], answer: 0, explanation: 'சரியான வடிவம்: alors que → indicatif.' },
      { type: 'choice', prompt: 'Dans une lettre formelle : « ___ , il manque un document. »', options: ['Toutefois', 'Par contre', 'Du coup'], answer: 0, explanation: 'முறைசார் → toutefois.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Le studio est petit ; en ___ , il est bien situé.', answer: 'revanche', explanation: 'சரியான வடிவம்: en revanche.' },
      { type: 'fill', prompt: 'Elle aime la mer, ___ que lui préfère la montagne.', answer: 'tandis', explanation: 'சரியான வடிவம்: tandis que.' },
      { type: 'fill', prompt: 'Le salaire est bas ; par ___ , l’ambiance est bonne.', answer: 'contre', explanation: 'சரியான வடிவம்: par contre.' },
      { type: 'fill', prompt: 'C’est intéressant ; ___ , c’est trop cher. (முறைசார்)', answer: 'cependant', accept: ['toutefois', 'néanmoins'], explanation: 'முறைசார் → cependant.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Il travaille tandis que sa femme soit en vacances.', answer: 'Il travaille tandis que sa femme est en vacances.', explanation: 'சரியான வடிவம்: tandis que → indicatif.' },
      { type: 'fix', prompt: 'Il est riche ; donc, il n’est pas heureux.', answer: 'Il est riche ; pourtant, il n’est pas heureux.', accept: ["Il est riche ; pourtant, il n'est pas heureux.", 'Il est riche, mais il n’est pas heureux.', "Il est riche, mais il n'est pas heureux."], explanation: 'எதிர்பார்ப்புக்கு மாறு → pourtant (donc = விளைவு).' },
      { type: 'translate', prompt: 'அவன் படித்தான்; இருந்தபோதிலும் தோல்வியடைந்தான்.', answer: 'Il a étudié ; pourtant, il a échoué.', accept: ['Il a étudié, pourtant il a échoué.', 'Il a étudié ; pourtant il a échoué.'], explanation: 'pourtant = எதிர்பார்ப்புக்கு மாறு.' },
      { type: 'translate', prompt: 'நீ தூங்கும்போது நான் வேலை செய்கிறேன்!', answer: 'Je travaille alors que tu dors !', accept: ['Je travaille pendant que tu dors !', 'Je travaille tandis que tu dors !'], explanation: 'சரியான வடிவம்: alors que + indicatif.' }
    ]
  },
  summary: [
    'mais (எளியது), pourtant (எதிர்பார்ப்புக்கு மாறு), cependant / toutefois (முறைசார்).',
    'par contre (பேச்சு) / en revanche (எழுத்து) — இரண்டு விஷயங்களின் ஒப்பீடு.',
    'alors que / tandis que + indicatif — ஒரே வாக்கியத்தில் முரண்.'
  ],
  conversationTips: [
    { fr: 'Par contre, je ne suis pas libre samedi.', ta: 'ஆனால், சனிக்கிழமை எனக்கு நேரம் இல்லை.' },
    { fr: 'C’est bizarre, pourtant j’ai bien fermé la porte.', ta: 'விசித்திரமாக இருக்கிறது, நான் கதவை நன்றாக மூடினேனே.' },
    { fr: 'Je suis d’accord ; toutefois, j’ai une question.', ta: 'நான் ஒப்புக்கொள்கிறேன்; இருப்பினும் ஒரு கேள்வி இருக்கிறது.' }
  ]
};

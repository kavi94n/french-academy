// Leçon B2-4 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் இணைப்புகள் பெரும்பாலும் வினை விகுதிகளாக வருகின்றன ("வந்ததால்", "வந்தாலும்"). பிரெஞ்சில் தனிச் சொற்கள், அவற்றுக்குப் பின் வரும் அமைப்பு வேறுபடுகிறது: parce que + வாக்கியம், mais grâce à / à cause de + பெயர்ச்சொல். B2 நிலையில் ஒவ்வொரு இணைப்பின் நுணுக்கமும் நடையும் முக்கியம்.',
    mistakes: [
      { wrong: 'à cause de la pluie, nous avons gagné', right: 'grâce à la pluie, nous avons gagné', why: 'நல்ல விளைவு → grâce à; தீய விளைவு → à cause de.' },
      { wrong: 'Parce que il pleut…', right: 'Comme il pleut, …', why: 'வாக்கியத் தொடக்கத்தில் காரணத்துக்கு → comme.' },
      { wrong: 'Il est riche, en revanche il est généreux.', right: 'Il est riche, et en plus il est généreux.', why: 'en revanche எதிர்நிலையைக் குறிக்கிறது, கூடுதலை அல்ல.' }
    ],
    tip: 'கட்டுரையில் ஒரே இணைப்பைத் திரும்பத் திரும்பப் பயன்படுத்தாதீர்கள்: donc → par conséquent → c’est pourquoi.'
  },
  objectives: [
    'காரணம், விளைவு, எதிர்நிலை, கூடுதல் ஆகியவற்றின் இணைப்புச் சொற்களை வகைப்படுத்திப் பயன்படுத்துதல்.',
    'இணைப்புக்குப் பின் வரும் அமைப்பைச் சரியாக அமைத்தல் (+ வாக்கியம் அல்லது + பெயர்ச்சொல்).',
    'நடைக்கு ஏற்ற இணைப்பைத் தேர்ந்தெடுத்தல் (donc / par conséquent, mais / cependant, aussi / de plus).'
  ],
  details: [
    {
      title: 'காரணம்',
      ta: 'காரணத்தைச் சொல்லப் பல இணைப்புகள் உள்ளன. "parce que" கேள்விக்குப் பதிலாக வருகிறது. "car" எழுத்து நடையில், வாக்கியத்தின் நடுவில் மட்டும். "puisque" கேட்பவருக்கு ஏற்கெனவே தெரிந்த காரணத்துக்கு. "comme" வாக்கியத் தொடக்கத்தில். பெயர்ச்சொல்லுக்கு முன்: நல்ல விளைவு தந்த காரணம் "grâce à", தீய விளைவு தந்த காரணம் "à cause de", நடுநிலை நிர்வாக நடை "en raison de". இந்த வேறுபாடு தேர்வில் அடிக்கடி சோதிக்கப்படுகிறது.'
    },
    {
      title: 'விளைவும் எதிர்நிலையும்',
      ta: 'விளைவைச் சொல்லப் பேச்சு நடையில் "donc", "alors"; எழுத்து நடையில் "c’est pourquoi", "par conséquent" பயன்படுகின்றன. எதிர்நிலைக்குப் பல நுணுக்கங்கள் உள்ளன. எதிர்பார்ப்புக்கு மாறான ஒன்று நடக்கும்போது, ஏமாற்றம் அல்லது வியப்புடன் "pourtant". முறையான நடையில் "cependant", "néanmoins". இரண்டு விடயங்களை ஒப்பிட்டு வேறுபாட்டைக் காட்ட "en revanche". ஒரே நேரத்தில் இருக்கும் இரண்டு முரண்பட்ட உண்மைகளுக்கு "alors que". இவற்றை வேறுபடுத்துவது தேர்வில் மதிப்பெண் தருகிறது.'
    },
    {
      title: 'கூடுதலும் நடையும்',
      ta: 'கூடுதல் கருத்தைச் சேர்க்க: "de plus", "en outre" (முறையான நடை), "d’ailleurs" (மேலும், ஒரு கூடுதல் சான்றாக), "par ailleurs" (வேறொரு கோணத்தில்). பேச்சு நடையில் "en plus" அதிகம். கட்டுரையில் இணைப்புகள் வாதத்தின் தர்க்கத்தைக் காட்டுகின்றன; அவற்றைச் சரியாகப் பயன்படுத்துவது B2 எழுத்துத் தேர்வில் "ஒத்திசைவு" என்ற அளவுகோலுக்கு மதிப்பெண் தருகிறது. ஒரே இணைப்பைத் திரும்பத் திரும்பப் பயன்படுத்தாமல் மாற்றி எழுதுங்கள்.'
    }
  ],
  rules: [
    { fr: 'parce que · car · puisque · comme + phrase ; grâce à · à cause de · en raison de + nom', ta: 'காரணம்' },
    { fr: 'donc · alors · c’est pourquoi · par conséquent · si bien que', ta: 'விளைவு' },
    { fr: 'mais · pourtant · cependant · néanmoins · en revanche · alors que', ta: 'எதிர்நிலை' },
    { fr: 'de plus · en outre · d’ailleurs · par ailleurs · en plus (oral)', ta: 'கூடுதல்' }
  ],
  formation: [
    { pattern: 'Comme + cause, + conséquence', ta: 'Comme il pleuvait, nous sommes restés à la maison.' },
    { pattern: 'fait 1 ; en revanche, + fait 2 (contraste)', ta: 'Paris est cher ; en revanche, la province est plus abordable.' }
  ],
  examples: [
    { fr: 'Comme le magasin était fermé, je suis rentré.', ta: 'கடை மூடப்பட்டிருந்ததால் நான் வீடு திரும்பினேன்.' },
    { fr: 'Grâce à ton aide, j’ai réussi l’examen.', ta: 'உன் உதவியால் தேர்வில் வெற்றி பெற்றேன்.' },
    { fr: 'Le train est en retard à cause de la grève.', ta: 'வேலைநிறுத்தத்தால் ரயில் தாமதமாக வருகிறது.' },
    { fr: 'Les prix ont augmenté ; par conséquent, les ventes ont baissé.', ta: 'விலைகள் உயர்ந்தன; அதன் விளைவாக விற்பனை குறைந்தது.' },
    { fr: 'Il a beaucoup révisé ; pourtant, il a échoué.', ta: 'அவன் நிறையப் படித்தான்; இருந்தும் தோல்வியடைந்தான்.' },
    { fr: 'Mon frère adore le sport, alors que moi, je préfère lire.', ta: 'என் சகோதரனுக்கு விளையாட்டு மிகவும் பிடிக்கும், ஆனால் எனக்கோ வாசிப்பதுதான் பிடிக்கும்.' },
    { fr: 'Ce quartier est calme ; en outre, il est bien desservi.', ta: 'இந்தப் பகுதி அமைதியானது; மேலும் போக்குவரத்து வசதியும் நன்றாக உள்ளது.' },
    { fr: 'Je ne viendrai pas ; d’ailleurs, personne ne m’a invité.', ta: 'நான் வரமாட்டேன்; அதோடு, யாரும் என்னை அழைக்கவும் இல்லை.' }
  ],
  comparison: {
    ta: 'காரணம் + பெயர்ச்சொல்: விளைவைப் பொறுத்து.',
    items: [
      { fr: 'grâce à (résultat positif)', ta: 'நல்ல விளைவு' },
      { fr: 'à cause de (résultat négatif)', ta: 'தீய விளைவு' },
      { fr: 'en raison de (neutre, administratif)', ta: 'நடுநிலை, நிர்வாக நடை' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '___ ton aide, j’ai réussi.', options: ['Grâce à', 'À cause de', 'Pourtant'], answer: 0, explanation: 'நல்ல விளைவு → grâce à.' },
      { type: 'choice', prompt: 'Le vol est annulé ___ la tempête.', options: ['à cause de', 'grâce à', 'parce que'], answer: 0, explanation: 'தீய விளைவு + பெயர்ச்சொல் → à cause de.' },
      { type: 'choice', prompt: '___ il pleuvait, nous sommes restés.', options: ['Comme', 'Car', 'Donc'], answer: 0, explanation: 'தொடக்கத்தில் காரணம் → comme.' },
      { type: 'choice', prompt: 'Il a travaillé ; ___ , il a échoué.', options: ['pourtant', 'donc', 'de plus'], answer: 0, explanation: 'எதிர்பார்ப்புக்கு மாறாக → pourtant.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Les prix ont augmenté ; par ___ , les ventes ont baissé.', answer: 'conséquent', explanation: 'சரியான வடிவம்: par conséquent.' },
      { type: 'fill', prompt: 'Ce quartier est calme ; en ___ , il est bien desservi. (மேலும், முறையான நடை)', answer: 'outre', explanation: 'சரியான வடிவம்: en outre.' },
      { type: 'fill', prompt: 'Paris est cher ; en ___ , la province est abordable.', answer: 'revanche', explanation: 'en revanche = மாறாக.' },
      { type: 'fill', prompt: 'Il sourit ___ il est triste. (இரண்டு உண்மைகளுக்கு இடையில்)', answer: 'alors que', explanation: 'சரியான வடிவம்: alors que.' }
    ],
    hard: [
      { type: 'fix', prompt: 'À cause de toi, j’ai gagné le concours !', answer: 'Grâce à toi, j’ai gagné le concours !', accept: ["Grâce à toi, j'ai gagné le concours !"], explanation: 'நல்ல விளைவு → grâce à.' },
      { type: 'fix', prompt: 'Le magasin est fermé parce que la grève.', answer: 'Le magasin est fermé à cause de la grève.', accept: ['Le magasin est fermé en raison de la grève.'], explanation: 'பெயர்ச்சொல்லுக்கு முன் → à cause de.' },
      { type: 'translate', prompt: 'உன் உதவியால் தேர்வில் வெற்றி பெற்றேன்.', answer: 'Grâce à ton aide, j’ai réussi l’examen.', accept: ["Grâce à ton aide, j'ai réussi l'examen."], explanation: 'grâce à + பெயர்ச்சொல்.' },
      { type: 'translate', prompt: 'அவன் நிறையப் படித்தான்; இருந்தும் தோல்வியடைந்தான்.', answer: 'Il a beaucoup révisé ; pourtant, il a échoué.', accept: ['Il a beaucoup révisé, pourtant il a échoué.', 'Il a beaucoup étudié ; pourtant, il a échoué.'], explanation: 'சரியான வடிவம்: pourtant.' }
    ]
  },
  summary: [
    'காரணம்: parce que, car, puisque, comme + வாக்கியம்; grâce à / à cause de / en raison de + பெயர்ச்சொல்.',
    'விளைவு: donc, c’est pourquoi, par conséquent; எதிர்நிலை: pourtant, cependant, en revanche, alors que.',
    'கூடுதல்: de plus, en outre, d’ailleurs; ஒரே இணைப்பைத் திரும்பத் திரும்பப் பயன்படுத்தாதீர்கள்.'
  ],
  conversationTips: [
    { fr: 'Du coup, on fait quoi ?', ta: 'அப்படியென்றால், நாம் என்ன செய்வது? (பேச்சு நடை)' },
    { fr: 'En plus, il pleut !', ta: 'அதோடு மழையும் பெய்கிறது!' },
    { fr: 'Pourtant, je te l’avais dit.', ta: 'இருந்தாலும் நான் உன்னிடம் சொல்லியிருந்தேனே.' }
  ]
};

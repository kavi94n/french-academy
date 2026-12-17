// Leçon A1-8 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் வினையின் முடிவு எழுத்திலும் உச்சரிப்பிலும் தெளிவாகக் கேட்கும் (பேசுகிறேன், பேசுகிறார்கள்). பிரெஞ்சு -er வினைகளில் je, tu, il, ils ஆகியவற்றின் முடிவுகள் எழுத்தில் வேறு, ஆனால் ஒலியில் ஒன்றே: -e, -es, -ent ஒலிக்காது.',
    mistakes: [
      { wrong: 'ils parlent → « பார்லென்ட் »', right: 'ils parlent → « பார்ல் »', why: '-ent முடிவு ஒலிக்காது.' },
      { wrong: 'Nous mangons.', right: 'Nous mangeons.', why: 'nous-உடன் manger → mangeons.' },
      { wrong: 'Je aime.', right: 'J’aime.', why: 'உயிரெழுத்துக்கு முன் je → j’.' }
    ],
    tip: 'எழுதும்போது முடிவைக் கவனியுங்கள்; பேசும்போது parle, parles, parlent மூன்றையும் ஒரே மாதிரி சொல்லுங்கள்.'
  },
  objectives: [
    '-er-இல் முடியும் வினைகளை (parler, aimer, habiter…) நிகழ்காலத்தில் எல்லா எழுவாய்களுடனும் (sujet) இணைத்தல்.',
    'ஒலிக்காத முடிவுகளை (-e, -es, -ent) அறிந்து சரியாக உச்சரித்தல்.',
    'manger, commencer போன்ற எழுத்து மாற்றம் உள்ள வினைகளைச் சரியாக எழுதுதல்.'
  ],
  details: [
    {
      title: 'வினையின் அடிப்படை',
      ta: 'பிரெஞ்சு வினைகளில் பெரும்பாலானவை -er-இல் முடிகின்றன: parler (பேசு), aimer (விரும்பு), habiter (வசி), travailler (வேலை செய்). இவை எல்லாம் ஒரே விதியைப் பின்பற்றுகின்றன. முதலில் -er-ஐ நீக்கி வினையின் அடிப்படையைப் பெறுங்கள்: parler → parl-. பிறகு எழுவாய்க்கு (sujet) ஏற்ற முடிவைச் சேருங்கள். தமிழில் "பேசுகிறேன், பேசுகிறாய், பேசுகிறார்" என்று முடிவு மாறுவது போலவே பிரெஞ்சிலும் மாறுகிறது.'
    },
    {
      title: 'ஆறு முடிவுகள்',
      ta: 'je → -e, tu → -es, il / elle / on → -e, nous → -ons, vous → -ez, ils / elles → -ent. எடுத்துக்காட்டு: je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent. உயிரெழுத்தில் அல்லது ஊமை h-இல் தொடங்கும் வினைக்கு முன் je → j’: j’aime, j’habite. பிரெஞ்சு நிகழ்காலம் இப்போது நடப்பதையும் (நான் பேசுகிறேன்) வழக்கமாக நடப்பதையும் (நான் தமிழ் பேசுவேன்) குறிக்கும்.'
    },
    {
      title: 'உச்சரிப்பும் எழுத்து மாற்றமும்',
      ta: 'parle, parles, parlent மூன்றும் ஒரே மாதிரி ஒலிக்கின்றன: -e, -es, -ent முடிவுகள் ஒலிக்காது. "ils parlent" என்பதில் "ent" சொல்லக் கூடாது; "பார்ல்" என்று மட்டுமே ஒலியுங்கள். nous-உடன் இரண்டு எழுத்து மாற்றங்கள் உண்டு: manger → nous mangeons (g-க்குப் பின் e சேருங்கள்), commencer → nous commençons (c → ç). உச்சரிப்பு மாறாமல் இருக்கவே இந்த மாற்றங்கள்.'
    }
  ],
  rules: [
    { fr: 'je -e · tu -es · il / elle / on -e', ta: 'ஒருமை முடிவுகள் — ஒலிக்காது' },
    { fr: 'nous -ons · vous -ez · ils / elles -ent', ta: 'பன்மை முடிவுகள் — -ent ஒலிக்காது' },
    { fr: 'je → j’ devant voyelle ou h muet : j’aime, j’habite', ta: 'உயிரெழுத்துக்கு முன் j’' },
    { fr: 'manger → nous mangeons ; commencer → nous commençons', ta: 'nous-உடன் எழுத்து மாற்றம்' }
  ],
  formation: [
    { pattern: 'radical (parler → parl-) + terminaison', ta: 'அடிப்படை + முடிவு → nous parl + ons = nous parlons' },
    { pattern: 'Sujet + verbe en -er + complément', ta: 'எழுவாய் (sujet) + வினை + மற்றவை → Je parle tamoul. Elle habite à Paris.' }
  ],
  examples: [
    { fr: 'Je parle tamoul et français.', ta: 'நான் தமிழும் பிரெஞ்சும் பேசுவேன்.' },
    { fr: 'Tu habites où ?', ta: 'நீ எங்கே வசிக்கிறாய்?' },
    { fr: 'Il travaille dans un hôpital.', ta: 'அவர் ஒரு மருத்துவமனையில் வேலை செய்கிறார்.' },
    { fr: 'Elle aime la musique.', ta: 'அவளுக்கு இசை பிடிக்கும்.' },
    { fr: 'Nous mangeons à midi.', ta: 'நாங்கள் மதியம் சாப்பிடுகிறோம்.' },
    { fr: 'Vous regardez la télé ?', ta: 'நீங்கள் தொலைக்காட்சி பார்க்கிறீர்களா?' },
    { fr: 'Ils écoutent la radio.', ta: 'அவர்கள் வானொலி கேட்கிறார்கள்.' },
    { fr: 'Les cours commencent à neuf heures.', ta: 'வகுப்புகள் ஒன்பது மணிக்குத் தொடங்குகின்றன.' }
  ],
  comparison: {
    ta: 'எழுத்தில் ஆறு வடிவங்கள், ஆனால் உச்சரிப்பில் மூன்று மட்டுமே: parle, parles, parlent ஒரே ஒலி; parlons, parlez தனித்தனி ஒலி.',
    items: [
      { fr: 'je parle · tu parles · ils parlent', ta: 'மூன்றும் ஒரே ஒலி' },
      { fr: 'nous parlons', ta: 'முடிவில் மூக்கொலி "ஒன்"' },
      { fr: 'vous parlez', ta: 'முடிவில் "ஏ" ஒலி' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je ___ français. (parler)', options: ['parle', 'parles', 'parlons'], answer: 0, explanation: 'எழுவாய் (sujet) je என்பதால் முடிவு -e : je parle.' },
      { type: 'choice', prompt: 'Nous ___ à Paris. (habiter)', options: ['habitez', 'habitons', 'habitent'], answer: 1, explanation: 'எழுவாய் (sujet) nous என்பதால் முடிவு -ons : nous habitons.' },
      { type: 'choice', prompt: 'Ils ___ le football. (aimer)', options: ['aime', 'aiment', 'aimez'], answer: 1, explanation: 'எழுவாய் (sujet) ils என்பதால் முடிவு -ent : ils aiment.' },
      { type: 'choice', prompt: 'Tu ___ la radio ? (écouter)', options: ['écoutes', 'écoute', 'écoutez'], answer: 0, explanation: 'எழுவாய் (sujet) tu என்பதால் முடிவு -es : tu écoutes.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Vous ___ ici ? (travailler)', answer: 'travaillez', explanation: 'எழுவாய் (sujet) vous என்பதால் முடிவு -ez : vous travaillez.' },
      { type: 'fill', prompt: 'Nous ___ du riz. (manger)', answer: 'mangeons', explanation: 'manger: nous-உடன் g-க்குப் பின் e → mangeons.' },
      { type: 'fill', prompt: 'Elle ___ la télé. (regarder)', answer: 'regarde', explanation: 'எழுவாய் (sujet) elle என்பதால் முடிவு -e : elle regarde.' },
      { type: 'fill', prompt: '___ à Lyon. (je, habiter)', answer: 'J’habite', explanation: 'ஊமை h-க்கு முன் je → j’ : j’habite.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Nous mangons ensemble.', answer: 'Nous mangeons ensemble.', explanation: 'nous-உடன் manger → mangeons (e சேருங்கள்).' },
      { type: 'fix', prompt: 'Je aime le thé.', answer: 'J’aime le thé.', explanation: 'உயிரெழுத்துக்கு முன் je → j’ : j’aime.' },
      { type: 'translate', prompt: 'அவர்கள் பிரெஞ்சு பேசுகிறார்கள்.', answer: 'Ils parlent français.', accept: ['Elles parlent français.'], explanation: 'ils → -ent ; -ent ஒலிக்காது.' },
      { type: 'translate', prompt: 'நாங்கள் ஒன்பது மணிக்குத் தொடங்குகிறோம்.', answer: 'Nous commençons à neuf heures.', accept: ['Nous commençons à 9 heures.', 'Nous commençons à 9 h.'], explanation: 'commencer: nous-உடன் c → ç : commençons.' }
    ]
  },
  summary: [
    '-er வினை = அடிப்படை + -e, -es, -e, -ons, -ez, -ent.',
    '-e, -es, -ent ஒலிக்காது: parle, parles, parlent ஒரே ஒலி.',
    'உயிரெழுத்துக்கு முன் je → j’ ; nous mangeons, nous commençons.'
  ],
  conversationTips: [
    { fr: 'Vous parlez anglais ? — Un peu.', ta: 'புதியவரிடம் மொழியைக் கேட்க: vous + -ez.' },
    { fr: 'J’habite à Paris, je travaille à Roissy.', ta: 'உங்களைப் பற்றிச் சொல்ல: j’habite, je travaille.' },
    { fr: 'Tu aimes le cricket ?', ta: 'நண்பரின் விருப்பத்தைக் கேட்க: tu aimes … ?' }
  ]
};

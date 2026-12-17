// Leçon B1-34 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "நீ வரும்போது நான் முடித்திருப்பேன்" என்று "-இருப்பேன்" சேர்த்து எதிர்காலத்தில் முடிந்த செயல் காட்டப்படுகிறது. பிரெஞ்சில் இதற்குத் தனிக் காலம்: futur antérieur = avoir / être-இன் futur + participe passé. dès que, quand, après que-க்குப் பின் முதலில் முடியும் செயலுக்கு இது தேவை.',
    mistakes: [
      { wrong: 'Dès que j’ai fini, je t’appellerai.', right: 'Dès que j’aurai fini, je t’appellerai.', why: 'எதிர்காலத்தில் முதலில் முடிவது → futur antérieur.' },
      { wrong: 'Elle aura parti.', right: 'Elle sera partie.', why: 'partir → être, இணக்கம் (accord).' },
      { wrong: 'Quand tu arrives, j’aurai fini.', right: 'Quand tu arriveras, j’aurai fini.', why: 'quand + எதிர்காலம்.' }
    ],
    tip: 'இது passé composé போலவே அமைகிறது, துணை வினை (auxiliaire) மட்டும் எதிர்காலத்தில்: j’ai fini → j’aurai fini.'
  },
  objectives: [
    'futur antérieur-ஐ avoir / être-இன் futur + participe passé கொண்டு அமைத்தல்.',
    'எதிர்காலத்தில் இன்னொரு செயலுக்கு முன் முடிந்திருக்கும் செயலைக் குறித்தல் (Quand tu arriveras, j’aurai fini).',
    'dès que, quand, lorsque, après que, dans + காலம் ஆகியவற்றுடன் அதைப் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'அமைப்பு',
      ta: 'இந்தக் காலம் passé composé போலவே இரண்டு பகுதிகளால் ஆனது; துணை வினை (auxiliaire) மட்டும் எதிர்கால வடிவில் இருக்கிறது (பாடம் B1-3): "j’ai fini" → "j’aurai fini", "je suis parti" → "je serai parti". எந்தத் துணை வினை, எப்போது இணக்கம் (accord) என்ற விதிகள் மாறுவதில்லை: இயக்க வினைகளும் தற்சுட்டு வினைகளும் être எடுத்து எழுவாயுடன் (sujet) இணக்கம் பெறுகின்றன: "Elle sera partie". புதிதாக மனப்பாடம் செய்ய எதுவும் இல்லை; ஏற்கெனவே கற்ற இரண்டு வடிவங்களை இணைத்தால் போதும்.'
    },
    {
      title: 'எதிர்காலத்தில் முதலில் முடிவது',
      ta: 'எதிர்காலத்தில் இரண்டு செயல்கள் இருக்கும்போது, முதலில் முடிவது இந்தக் காலத்தில், அதைத் தொடர்வது சாதாரண எதிர்காலத்தில் வருகிறது: "Quand tu arriveras, j’aurai fini" (நீ வரும்போது நான் முடித்திருப்பேன்). "dès que" (… உடனே), "après que", "lorsque" ஆகியவற்றுடன் இது அடிக்கடி வருகிறது: "Dès que j’aurai reçu ton message, je t’appellerai". தமிழில் இங்கே "-த்தவுடன்" என்ற வினையெச்சம் போதும்; பிரெஞ்சில் முழு எதிர்கால வடிவம் கட்டாயம். இதுவே பொதுவான தவறு.'
    },
    {
      title: 'ஒரு கால எல்லைக்குள் முடிந்திருப்பது',
      ta: 'ஒரு குறிப்பிட்ட எதிர்கால நேரத்துக்குள் ஒன்று முடிந்திருக்கும் என்று சொல்லவும் இது பயன்படுகிறது: "avant", "d’ici", "dans" ஆகிய சொற்களுடன்: "J’aurai terminé avant midi" (மதியத்துக்கு முன் முடித்திருப்பேன்), "Dans un an, nous aurons déménagé" (ஓர் ஆண்டில் வீடு மாறியிருப்போம்). திட்டமிடல், வேலை காலக்கெடு, இலக்குகள் பற்றிப் பேசும்போது இது மிகவும் இயல்பாகப் பொருந்துகிறது. அன்றாடப் பேச்சில் இது அதிகம் இல்லை, ஆனால் எழுத்திலும் தேர்விலும் மதிப்பைக் கூட்டுகிறது.'
    }
  ],
  rules: [
    { fr: 'avoir au futur + participe : j’aurai fini, tu auras mangé, nous aurons vu', ta: 'avoir உடன்' },
    { fr: 'être au futur + participe accordé : je serai parti(e), elles seront arrivées', ta: 'être உடன்' },
    { fr: 'quand / dès que / lorsque / après que + futur antérieur, futur simple', ta: 'இரண்டு எதிர்காலச் செயல்கள்' },
    { fr: 'avant / d’ici / dans + durée + futur antérieur', ta: 'கால எல்லை' }
  ],
  formation: [
    { pattern: 'Dès que + sujet + futur antérieur, sujet + futur simple', ta: 'Dès que nous aurons mangé, nous partirons.' },
    { pattern: 'D’ici + date, sujet + futur antérieur', ta: 'D’ici juin, j’aurai passé le DELF B1.' }
  ],
  examples: [
    { fr: 'J’aurai terminé avant midi.', ta: 'மதியத்துக்கு முன் முடித்திருப்பேன்.' },
    { fr: 'Quand tu arriveras, j’aurai fini de cuisiner.', ta: 'நீ வரும்போது நான் சமையலை முடித்திருப்பேன்.' },
    { fr: 'Elle sera partie quand tu viendras.', ta: 'நீ வரும்போது அவள் கிளம்பியிருப்பாள்.' },
    { fr: 'Dès que j’aurai reçu ton message, je t’appellerai.', ta: 'உன் செய்தி கிடைத்தவுடன் உன்னை அழைப்பேன்.' },
    { fr: 'Dans un an, nous aurons déménagé.', ta: 'ஓர் ஆண்டில் நாங்கள் வீடு மாறியிருப்போம்.' },
    { fr: 'D’ici juin, j’aurai passé le DELF B1.', ta: 'ஜூன் மாதத்துக்குள் DELF B1 எழுதியிருப்பேன்.' },
    { fr: 'Après que vous aurez signé, nous enverrons le contrat.', ta: 'நீங்கள் கையெழுத்திட்ட பின் ஒப்பந்தத்தை அனுப்புவோம்.' },
    { fr: 'Les enfants se seront couchés avant notre retour.', ta: 'நாங்கள் திரும்புவதற்கு முன் குழந்தைகள் தூங்கியிருப்பார்கள்.' }
  ],
  comparison: {
    ta: 'கடந்த காலம் ↔ எதிர்காலம், அதே அமைப்பு.',
    items: [
      { fr: 'J’ai fini. → J’aurai fini.', ta: 'முடித்தேன் → முடித்திருப்பேன்' },
      { fr: 'Il était parti. → Il sera parti.', ta: 'கிளம்பியிருந்தான் → கிளம்பியிருப்பான்' },
      { fr: 'Je partirai quand j’aurai mangé.', ta: 'சாப்பிட்டதும் கிளம்புவேன் (முதலில் சாப்பாடு)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Dès que j’ ___ fini, je sortirai.', options: ['aurai', 'ai', 'avais'], answer: 0, explanation: 'எதிர்காலத்தில் முதலில் முடிவது → aurai fini.' },
      { type: 'choice', prompt: 'Elle ___ partie avant ton arrivée.', options: ['aura', 'sera', 'est'], answer: 1, explanation: 'சரியான வடிவம்: partir → être → sera partie.' },
      { type: 'choice', prompt: 'Quand tu ___ , j’aurai fini.', options: ['arrives', 'arriveras', 'arrivais'], answer: 1, explanation: 'quand + எதிர்காலம்.' },
      { type: 'choice', prompt: 'Dans un an, nous ___ déménagé.', options: ['aurons', 'serons', 'avons'], answer: 0, explanation: 'சரியான வடிவம்: déménager → avoir → aurons.' }
    ],
    medium: [
      { type: 'fill', prompt: 'J’ ___ terminé avant midi. (avoir)', answer: 'aurai', explanation: 'avoir எதிர்காலம் → aurai.' },
      { type: 'fill', prompt: 'Ils ___ arrivés avant nous. (être)', answer: 'seront', explanation: 'சரியான வடிவம்: arriver → être → seront.' },
      { type: 'fill', prompt: 'Dès que vous aurez ___ , appelez-moi. (signer)', answer: 'signé', explanation: 'சரியான வடிவம்: participe passé → signé.' },
      { type: 'fill', prompt: 'Les filles se seront ___ tôt. (se coucher)', answer: 'couchées', explanation: 'தற்சுட்டு → être, பெண் பன்மை → couchées.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Dès que j’ai mangé, je partirai.', answer: 'Dès que j’aurai mangé, je partirai.', accept: ["Dès que j'aurai mangé, je partirai."], explanation: 'எதிர்காலத்தில் முதலில் முடிவது → futur antérieur.' },
      { type: 'fix', prompt: 'Elle aura parti.', answer: 'Elle sera partie.', explanation: 'partir → être, இணக்கம் (accord).' },
      { type: 'translate', prompt: 'உன் செய்தி கிடைத்தவுடன் உன்னை அழைப்பேன்.', answer: 'Dès que j’aurai reçu ton message, je t’appellerai.', accept: ["Dès que j'aurai reçu ton message, je t'appellerai."], explanation: 'சரியான வடிவம்: dès que + futur antérieur + futur.' },
      { type: 'translate', prompt: 'மதியத்துக்கு முன் முடித்திருப்பேன்.', answer: 'J’aurai terminé avant midi.', accept: ["J'aurai terminé avant midi.", 'J’aurai fini avant midi.', "J'aurai fini avant midi."], explanation: 'கால எல்லை → futur antérieur.' }
    ]
  },
  summary: [
    'futur antérieur = avoir / être (futur) + participe passé.',
    'எதிர்காலத்தில் முதலில் முடிவது: Dès que j’aurai fini, je partirai.',
    'கால எல்லை: avant midi, d’ici juin, dans un an + futur antérieur.'
  ],
  conversationTips: [
    { fr: 'Je t’appelle dès que j’aurai fini.', ta: 'முடித்தவுடன் உன்னை அழைக்கிறேன்.' },
    { fr: 'D’ici là, j’aurai trouvé une solution.', ta: 'அதற்குள் ஒரு தீர்வு கண்டுபிடித்திருப்பேன்.' },
    { fr: 'Tu verras, tout se sera bien passé.', ta: 'பார், எல்லாம் நன்றாக நடந்திருக்கும்.' }
  ]
};

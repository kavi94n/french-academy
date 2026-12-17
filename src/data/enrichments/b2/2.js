// Leçon B2-2 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் எல்லா நிபந்தனைகளும் "-ஆல்" விகுதியால் சொல்லப்படுகின்றன; வாய்ப்பின் அளவு வினை வடிவத்தால் நுட்பமாகக் காட்டப்படுகிறது (வந்தால் / வந்திருந்தால்). பிரெஞ்சில் si-க்குப் பின் மூன்று காலங்கள், ஒவ்வொன்றுக்கும் முதன்மை வாக்கியத்தில் குறிப்பிட்ட காலம் — ஒரு கடுமையான அமைப்பு. si-க்குப் பின் futur அல்லது conditionnel ஒருபோதும் இல்லை.',
    mistakes: [
      { wrong: 'Si tu viendras, on ira au cinéma.', right: 'Si tu viens, on ira au cinéma.', why: 'si + நிகழ்காலம், futur அல்ல.' },
      { wrong: 'Si j’aurais su, je serais venu.', right: 'Si j’avais su, je serais venu.', why: 'si + plus-que-parfait.' },
      { wrong: 'Si j’étais riche, j’achèterai une maison.', right: 'Si j’étais riche, j’achèterais une maison.', why: 'கற்பனை → conditionnel (-rais).' }
    ],
    tip: 'நினைவுத் தொடர்: « Les si n’aiment pas les -rais » — si-க்குப் பின் -rais வடிவம் வராது.'
  },
  objectives: [
    'மூன்று நிபந்தனை வகைகளையும் உறுதியாக அமைத்தல்: si + présent → futur ; si + imparfait → conditionnel présent ; si + plus-que-parfait → conditionnel passé.',
    'வாய்ப்பின் அளவுக்கு ஏற்ப (நடக்கக்கூடியது, கற்பனை, நடக்காதது) சரியான வகையைத் தேர்ந்தெடுத்தல்.',
    'si-யின் விதிவிலக்குகளையும் மாற்றுகளையும் (même si, sauf si, si seulement) பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'மூன்று வகைகள்',
      ta: 'பிரெஞ்சு நிபந்தனை வாக்கியங்கள் மூன்று நிலையான அமைப்புகளைப் பின்பற்றுகின்றன (பாடங்கள் B1-24, B1-25, B1-35). நடக்கக்கூடியது: si + நிகழ்காலம், முதன்மையில் எதிர்காலம்: "Si tu étudies, tu réussiras". இப்போதைய கற்பனை: si + கடந்தகாலத் தொடர், முதன்மையில் நிகழ்கால நிபந்தனை: "Si j’avais de l’argent, je voyagerais". நடக்காத கடந்த காலம்: si + plus-que-parfait, முதன்மையில் கடந்தகால நிபந்தனை: "Si j’avais su, je serais venu". B2 நிலையில் இவை தானாக வர வேண்டும்.'
    },
    {
      title: 'வாய்ப்பின் அளவைத் தேர்ந்தெடுத்தல்',
      ta: 'ஒரே நிகழ்வை வெவ்வேறு வகைகளில் சொல்லலாம்; தேர்வு பேசுபவரின் பார்வையைக் காட்டுகிறது. முதல் வகை: நல்ல வானிலை வரும் என்ற நம்பிக்கை. இரண்டாம் வகை: இப்போது மழை பெய்கிறது, இது கற்பனை மட்டுமே. மூன்றாம் வகை: நேற்று மழை பெய்தது, வாய்ப்பு போய்விட்டது (மூன்று வாக்கியங்களும் ஒப்பீட்டுப் பகுதியில்). கட்டுரைகளில் இரண்டாம் வகை ஒரு மாற்று உலகை விவாதிக்கப் பயன்படுகிறது: "Si les transports étaient gratuits, …" (போக்குவரத்து இலவசமாக இருந்தால்…). இது வாதங்களுக்குச் சக்தி சேர்க்கிறது.'
    },
    {
      title: 'si-யின் உறவினர்கள்',
      ta: 'சில தொடர்கள் si-யின் அதே கால விதிகளைப் பின்பற்றுகின்றன. "même si" (… ஆனாலும், பாடம் B1-23). "sauf si" (… இல்லாவிட்டால் மட்டும்), ஒரு விதிவிலக்கைச் சொல்கிறது. "si seulement", அதன் பின் கடந்தகாலத் தொடர் அல்லது plus-que-parfait, ஓர் ஏக்கத்தையோ வருத்தத்தையோ சொல்கிறது: "Si seulement j’avais plus de temps !" (எனக்கு இன்னும் நேரம் இருந்தால் எவ்வளவு நன்றாக இருக்கும்!). இவை அனைத்திலும் si-க்குப் பின் எதிர்கால வடிவமோ நிபந்தனை வடிவமோ வருவதில்லை; இதுவே முக்கிய விதி.'
    }
  ],
  rules: [
    { fr: 'Si + présent → futur / présent / impératif (réel)', ta: 'நடக்கக்கூடியது' },
    { fr: 'Si + imparfait → conditionnel présent (imaginaire présent)', ta: 'இப்போதைய கற்பனை' },
    { fr: 'Si + plus-que-parfait → conditionnel passé (irréel du passé)', ta: 'நடக்காத கடந்த காலம்' },
    { fr: 'même si · sauf si · si seulement + mêmes temps ; jamais futur / conditionnel après si', ta: 'உறவினர்கள், விதி' }
  ],
  formation: [
    { pattern: 'Si + sujet + plus-que-parfait, sujet + conditionnel passé', ta: 'Si tu m’avais appelé, je t’aurais aidé.' },
    { pattern: 'Si seulement + sujet + imparfait / plus-que-parfait !', ta: 'Si seulement il était là ! / Si seulement j’avais su !' }
  ],
  examples: [
    { fr: 'Si tu étudies, tu réussiras.', ta: 'நீ படித்தால் வெற்றி பெறுவாய்.' },
    { fr: 'Si j’étais riche, j’achèterais une maison.', ta: 'நான் பணக்காரனாக இருந்தால் ஒரு வீடு வாங்குவேன்.' },
    { fr: 'Si j’avais su, je serais venu.', ta: 'தெரிந்திருந்தால் வந்திருப்பேன்.' },
    { fr: 'Si tu m’avais appelé, je t’aurais aidé.', ta: 'நீ என்னை அழைத்திருந்தால் உதவியிருப்பேன்.' },
    { fr: 'Si les transports étaient gratuits, il y aurait moins de voitures.', ta: 'போக்குவரத்து இலவசமாக இருந்தால் கார்கள் குறைவாக இருக்கும்.' },
    { fr: 'Je viendrai, sauf s’il pleut.', ta: 'மழை பெய்தால் மட்டும் வரமாட்டேன்.' },
    { fr: 'Si seulement j’avais plus de temps !', ta: 'எனக்கு இன்னும் நேரம் இருந்தால் எவ்வளவு நன்றாக இருக்கும்!' },
    { fr: 'Même si tu insistes, je ne changerai pas d’avis.', ta: 'நீ வற்புறுத்தினாலும் என் கருத்தை மாற்ற மாட்டேன்.' }
  ],
  comparison: {
    ta: 'ஒரு நிகழ்வு, மூன்று பார்வைகள்.',
    items: [
      { fr: 'S’il fait beau, on ira à la plage.', ta: 'நம்பிக்கை (நடக்கக்கூடியது)' },
      { fr: 'S’il faisait beau, on irait à la plage.', ta: 'கற்பனை (இப்போது மழை)' },
      { fr: 'S’il avait fait beau, on serait allés à la plage.', ta: 'வருத்தம் (நேற்று மழை)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Si tu ___ , on ira au cinéma.', options: ['viens', 'viendras', 'viendrais'], answer: 0, explanation: 'si + நிகழ்காலம்.' },
      { type: 'choice', prompt: 'Si j’étais riche, j’ ___ une maison.', options: ['achèterais', 'achèterai', 'achetais'], answer: 0, explanation: 'கற்பனை → conditionnel présent.' },
      { type: 'choice', prompt: 'Si j’avais su, je ___ venu.', options: ['serais', 'serai', 'étais'], answer: 0, explanation: 'நடக்காத கடந்த காலம் → conditionnel passé.' },
      { type: 'choice', prompt: 'Je viendrai, ___ s’il pleut.', options: ['sauf', 'même', 'seulement'], answer: 0, explanation: 'விதிவிலக்கு → sauf si.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Si tu m’avais appelé, je t’___ aidé. (avoir)', answer: 'aurais', explanation: 'சரியான வடிவம்: conditionnel passé → aurais.' },
      { type: 'fill', prompt: 'Si les transports ___ gratuits, il y aurait moins de voitures. (être)', answer: 'étaient', explanation: 'சரியான வடிவம்: si + imparfait.' },
      { type: 'fill', prompt: 'Si seulement j’___ su ! (avoir)', answer: 'avais', explanation: 'சரியான வடிவம்: si seulement + plus-que-parfait.' },
      { type: 'fill', prompt: 'S’il ___ beau demain, on sortira. (faire)', answer: 'fait', explanation: 'si + நிகழ்காலம்.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Si j’aurais le temps, je viendrais.', answer: 'Si j’avais le temps, je viendrais.', accept: ["Si j'avais le temps, je viendrais."], explanation: 'si-க்குப் பின் conditionnel இல்லை.' },
      { type: 'fix', prompt: 'Si tu avais travaillé, tu réussirais l’examen hier.', answer: 'Si tu avais travaillé, tu aurais réussi l’examen hier.', accept: ["Si tu avais travaillé, tu aurais réussi l'examen hier."], explanation: 'கடந்த விளைவு → conditionnel passé.' },
      { type: 'translate', prompt: 'நீ என்னை அழைத்திருந்தால் உதவியிருப்பேன்.', answer: 'Si tu m’avais appelé, je t’aurais aidé.', accept: ["Si tu m'avais appelé, je t'aurais aidé.", 'Si tu m’avais appelée, je t’aurais aidée.'], explanation: 'சரியான வடிவம்: si + plus-que-parfait, conditionnel passé.' },
      { type: 'translate', prompt: 'எனக்கு இன்னும் நேரம் இருந்தால் எவ்வளவு நன்றாக இருக்கும்!', answer: 'Si seulement j’avais plus de temps !', accept: ["Si seulement j'avais plus de temps !"], explanation: 'சரியான வடிவம்: si seulement + imparfait.' }
    ]
  },
  summary: [
    'si + présent → futur ; si + imparfait → conditionnel ; si + plus-que-parfait → conditionnel passé.',
    'வாய்ப்பின் அளவு வகையைத் தீர்மானிக்கிறது: நம்பிக்கை / கற்பனை / வருத்தம்.',
    'même si, sauf si, si seulement — si-க்குப் பின் futur / conditionnel இல்லை.'
  ],
  conversationTips: [
    { fr: 'Si j’avais su !', ta: 'தெரிந்திருந்தால்!' },
    { fr: 'Si ça ne te dérange pas…', ta: 'உனக்குத் தொந்தரவு இல்லையென்றால்…' },
    { fr: 'Et si on partait ce week-end ?', ta: 'இந்த வார இறுதியில் கிளம்பினால் என்ன?' }
  ]
};

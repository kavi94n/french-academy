// Leçon B2-16 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "முடித்திருப்பேன்" என்பது எதிர்காலத்தில் முடிந்துவிடும் செயலைக் குறிக்கிறது; பிரெஞ்சு futur antérieur அதே பொருள்: avoir / être (futur simple) + participe. தமிழில் "வந்தவுடன்" என்று வினையெச்சம் போதும்; பிரெஞ்சில் quand / dès que-க்குப் பின் எதிர்காலம் கட்டாயம் — நிகழ்காலம் தவறு.',
    mistakes: [
      { wrong: 'Quand tu as fini, appelle-moi. (எதிர்காலம்)', right: 'Quand tu auras fini, appelle-moi.', why: 'எதிர்காலத்தில் முந்தைய செயல் → futur antérieur.' },
      { wrong: 'Dès qu’il arrive demain, on partira.', right: 'Dès qu’il sera arrivé, on partira.', why: 'dès que + எதிர்காலம் (பிரெஞ்சில் நிகழ்காலம் அல்ல).' },
      { wrong: 'Il aura oublié. (= உறுதியாக மறப்பான்)', right: 'Il aura oublié. (= மறந்திருக்கக்கூடும்)', why: 'கடந்தகால அனுமானப் பொருளும் உண்டு.' }
    ],
    tip: 'திட்டமிடலில்: "D’ici vendredi, j’aurai terminé le rapport" (வெள்ளிக்கிழமைக்குள் அறிக்கையை முடித்திருப்பேன்) — வேலையில் மிகவும் பயனுள்ளது.'
  },
  objectives: [
    'futur antérieur-ஐ அமைத்தல் (avoir / être futur simple + participe; être உடன் இணக்கம் (accord)).',
    'quand, dès que, lorsque, une fois que, après que உடன் எதிர்காலத்தில் முந்தைய செயலைக் குறித்தல்.',
    'காலக்கெடு (d’ici…) மற்றும் கடந்தகால அனுமானப் பயன்களைப் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'அமைப்பு',
      ta: 'இந்தக் காலம் = துணை வினை (auxiliaire), எதிர்காலத்தில், அதன் பின் participe passé. பெரும்பாலான வினைகள் "avoir" எடுக்கின்றன: "j’aurai fini". முடிந்த கடந்த காலத்தில் "être" எடுக்கும் அதே வினைகள், அதாவது இயக்க வினைகளும் தற்சுட்டு வினைகளும், இங்கும் "être" எடுக்கின்றன; அப்போது participe எழுவாயின் (sujet) பால், எண்ணுக்கு ஏற்ப மாறுகிறது: "elle sera arrivée". இரண்டு துணை வினைகளின் எதிர்கால வடிவங்களையும் முதலில் உறுதியாக நினைவில் வைத்தால் இந்தக் காலம் மிகவும் எளிதாகிறது.'
    },
    {
      title: 'எதிர்காலத்தில் முந்தைய செயல்',
      ta: 'எதிர்காலத்தில் இரண்டு செயல்கள் இருக்கும்போது, முதலில் முடியும் செயல் futur antérieur-இல், அதன் பின் நடப்பது futur simple-இல்: "Quand tu auras lu ce livre, tu comprendras". இந்தக் காலம் பெரும்பாலும் நேர இணைப்புகளுக்குப் பின் வருகிறது: quand, lorsque, dès que (… உடனேயே), une fois que (… முடிந்த பின்), après que. தமிழிலும் ஆங்கிலம் போன்ற மொழிகளிலும் இங்கே நிகழ்காலம் பயன்படுவதால், பிரெஞ்சில் எதிர்காலம் கட்டாயம் என்பதை மறக்காதீர்கள்.'
    },
    {
      title: 'காலக்கெடுவும் அனுமானமும்',
      ta: 'ஒரு குறிப்பிட்ட நேரத்துக்குள் முடிந்துவிடும் செயலைச் சொல்ல: "D’ici", அதன் பின் நேரம்: "D’ici 2030, nous aurons construit…" (2030க்குள் கட்டியிருப்போம்). திட்டமிடல், வேலைக் கூட்டங்களில் இது மிகவும் பயனுள்ளது. இரண்டாவது பயன்: கடந்த காலத்தைப் பற்றிய அனுமானம். "Il n’est pas là ; il aura raté son train" (அவன் இல்லை; ரயிலைத் தவறவிட்டிருக்க வேண்டும்). இது "il a sans doute raté" என்பதற்குச் சமம்; சூழலே பொருளைத் தெளிவாக்குகிறது.'
    }
  ],
  rules: [
    { fr: 'avoir / être (futur simple) + participe passé : j’aurai fini · elle sera arrivée', ta: 'அமைப்பு' },
    { fr: 'quand · lorsque · dès que · une fois que · après que + futur antérieur → futur simple', ta: 'முந்தைய செயல்' },
    { fr: 'D’ici + date, + futur antérieur', ta: 'காலக்கெடு' },
    { fr: 'Il aura raté son train. = Il a sans doute raté son train.', ta: 'அனுமானம்' }
  ],
  formation: [
    { pattern: 'Dès que + sujet + futur antérieur, + sujet + futur simple', ta: 'Dès que j’aurai reçu ta réponse, je réserverai.' },
    { pattern: 'D’ici + temps, + sujet + aura / sera + participe', ta: 'D’ici juin, j’aurai fini ma formation.' }
  ],
  examples: [
    { fr: 'Quand tu auras lu ce livre, tu comprendras.', ta: 'இந்தப் புத்தகத்தைப் படித்த பின் புரிந்துகொள்வாய்.' },
    { fr: 'Une fois que tu auras compris, ce sera facile.', ta: 'புரிந்துகொண்டவுடன் எளிதாகிவிடும்.' },
    { fr: 'D’ici juin, j’aurai fini ma formation.', ta: 'ஜூனுக்குள் என் பயிற்சியை முடித்திருப்பேன்.' },
    { fr: 'Il aura oublié notre rendez-vous.', ta: 'அவன் நம் சந்திப்பை மறந்திருக்கக்கூடும்.' },
    { fr: 'Lorsqu’ils seront partis, on rangera.', ta: 'அவர்கள் கிளம்பிய பின் நாம் ஒழுங்குபடுத்துவோம்.' },
    { fr: 'Dès que j’aurai reçu ta réponse, je réserverai.', ta: 'உன் பதில் கிடைத்தவுடன் முன்பதிவு செய்வேன்.' },
    { fr: 'Elle sera rentrée avant minuit.', ta: 'அவள் நள்ளிரவுக்கு முன் வீடு திரும்பியிருப்பாள்.' },
    { fr: 'Après que tu auras signé, le contrat sera valable.', ta: 'நீ கையெழுத்திட்ட பின் ஒப்பந்தம் செல்லுபடியாகும்.' }
  ],
  comparison: {
    ta: 'எதிர்காலத்தில் இரண்டு செயல்களின் வரிசை.',
    items: [
      { fr: 'Quand j’aurai mangé, (1)', ta: 'முதலில் முடியும் செயல் (futur antérieur)' },
      { fr: '… je sortirai. (2)', ta: 'அதன் பின் நடப்பது (futur simple)' },
      { fr: 'Il aura raté son train.', ta: 'கடந்தகால அனுமானம்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Quand tu ___ fini, appelle-moi.', options: ['auras', 'as', 'aurais'], answer: 0, explanation: 'எதிர்காலத்தில் முந்தைய செயல் → auras fini.' },
      { type: 'choice', prompt: 'Dès qu’elle ___ arrivée, on mangera.', options: ['sera', 'est', 'était'], answer: 0, explanation: 'சரியான வடிவம்: arriver → être; futur → sera.' },
      { type: 'choice', prompt: '___ vendredi, j’aurai terminé.', options: ['D’ici', 'Depuis', 'Il y a'], answer: 0, explanation: 'காலக்கெடு → d’ici.' },
      { type: 'choice', prompt: '« Il aura raté son train » exprime…', options: ['une supposition', 'un ordre', 'un souhait'], answer: 0, explanation: 'அனுமானம்.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Une fois que nous ___ signé, le projet commencera. (avoir)', answer: 'aurons', explanation: 'சரியான வடிவம்: nous → aurons.' },
      { type: 'fill', prompt: 'Lorsqu’ils ___ partis, on rangera. (être)', answer: 'seront', explanation: 'சரியான வடிவம்: ils → seront.' },
      { type: 'fill', prompt: 'Elle sera ___ avant minuit. (rentrer)', answer: 'rentrée', explanation: 'être + பெண்பால் → rentrée.' },
      { type: 'fill', prompt: 'Quand j’aurai mangé, je ___ . (sortir, futur)', answer: 'sortirai', explanation: 'பின் நடப்பது → futur simple.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Dès que tu as fini demain, viens me voir.', answer: 'Dès que tu auras fini demain, viens me voir.', explanation: 'dès que + எதிர்காலம் → auras fini.' },
      { type: 'fix', prompt: 'Quand elle aura arrivé, on partira.', answer: 'Quand elle sera arrivée, on partira.', explanation: 'arriver → être + இணக்கம் (accord).' },
      { type: 'translate', prompt: 'ஜூனுக்குள் என் பயிற்சியை முடித்திருப்பேன்.', answer: 'D’ici juin, j’aurai fini ma formation.', accept: ["D'ici juin, j'aurai fini ma formation.", 'D’ici juin, j’aurai terminé ma formation.', "D'ici juin, j'aurai terminé ma formation."], explanation: 'சரியான வடிவம்: d’ici + futur antérieur.' },
      { type: 'translate', prompt: 'உன் பதில் கிடைத்தவுடன் முன்பதிவு செய்வேன்.', answer: 'Dès que j’aurai reçu ta réponse, je réserverai.', accept: ["Dès que j'aurai reçu ta réponse, je réserverai."], explanation: 'சரியான வடிவம்: dès que + futur antérieur + futur.' }
    ]
  },
  summary: [
    'avoir / être (futur simple) + participe; être உடன் இணக்கம் (accord).',
    'quand, dès que, lorsque, une fois que + futur antérieur → futur simple.',
    'D’ici… (காலக்கெடு); Il aura oublié (கடந்தகால அனுமானம்).'
  ],
  conversationTips: [
    { fr: 'Je t’appelle dès que j’aurai fini.', ta: 'முடித்தவுடன் உன்னை அழைக்கிறேன்.' },
    { fr: 'Il se sera trompé de jour.', ta: 'அவன் நாளைத் தவறாக நினைத்திருப்பான்.' },
    { fr: 'D’ici là, on aura trouvé une solution.', ta: 'அதற்குள் ஒரு தீர்வு கண்டுபிடித்திருப்போம்.' }
  ]
};

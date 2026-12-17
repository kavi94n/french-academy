// Leçon B1-15 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "ஒவ்வொருவரும்", "பலர்", "சிலர்", "யாரும் இல்லை" என்று பொதுச் சொற்கள் உள்ளன, அவை பெரும்பாலும் பன்மை வினை எடுக்கின்றன. பிரெஞ்சில் chacun, aucun ஒருமை வினை எடுக்கின்றன (Chacun a son avis), plusieurs, certains பன்மை. aucun எதிர்மறையில் (négation) ne உடன் வருகிறது, pas இல்லாமல்.',
    mistakes: [
      { wrong: 'Chacun ont son avis.', right: 'Chacun a son avis.', why: 'chacun → ஒருமை வினை.' },
      { wrong: 'Aucun étudiant n’est pas venu.', right: 'Aucun étudiant n’est venu.', why: 'aucun உடன் pas இல்லை.' },
      { wrong: 'J’ai aucune idée.', right: 'Je n’ai aucune idée.', why: 'எழுத்தில் ne கட்டாயம்.' }
    ],
    tip: '"N’importe quoi !" தனியாகச் சொன்னால் "முட்டாள்தனம்!" என்ற பொருள்; மரியாதையான சூழலில் கவனம்.'
  },
  objectives: [
    'chacun(e), plusieurs, certain(e)s, quelques-un(e)s, tous / toutes ஆகியவற்றை அளவைக் குறிக்கப் பயன்படுத்துதல்.',
    'aucun(e) … ne / ne … aucun(e) கொண்டு முழு மறுப்பைச் சொல்லுதல்.',
    'n’importe qui / quoi / où / quand கொண்டு "எதுவாயினும்" என்ற பொருளைச் சொல்லுதல்.'
  ],
  details: [
    {
      title: 'அளவைக் குறிக்கும் பிரதிப்பெயர்கள் (pronom)',
      ta: 'ஒரு குழுவின் ஒரு பகுதியைக் குறிக்க இந்தப் பிரதிப்பெயர்கள் (pronom) பயன்படுகின்றன: ஒவ்வொருவரும், பலர், சிலர், சில, அனைவரும் (பிரெஞ்சு வடிவங்கள் விதிகள் பகுதியில்). கவனிக்க வேண்டியது வினையின் எண்: "chacun" ஒருமை எடுக்கிறது, ஏனெனில் அது தனித்தனியாக ஒவ்வொருவரையும் பார்க்கிறது: "Chacun a son avis". "plusieurs", "certains" பன்மை எடுக்கின்றன. பால் தெரிந்தால் பெண்பால் வடிவம்: chacune, certaines, quelques-unes. "tous" பிரதிப்பெயராக வரும்போது இறுதி s ஒலிக்கிறது.'
    },
    {
      title: 'aucun: ஒன்றுகூட இல்லை',
      ta: '"aucun" என்பது "ஒன்றுகூட இல்லை", "யாரும் இல்லை" என்ற வலுவான மறுப்பு. அது ne உடன் வருகிறது, pas இல்லாமல் (பாடம் A2-24-இல் rien, personne போல). எழுவாயாக (sujet): "Aucun étudiant n’est venu". செயப்படுபொருளாக (complément): "Je n’ai aucune idée" (எனக்கு எந்த யோசனையும் இல்லை). பிரதிப்பெயராக (pronom) en உடன்: "Je n’en ai aucun". அது பெயர்ச்சொல்லின் பாலைப் பின்பற்றுகிறது, ஆனால் பொதுவாக ஒருமையில் மட்டுமே வருகிறது. இங்கே pas சேர்ப்பது தமிழ் பேசுபவர்களின் அடிக்கடி வரும் தவறு.'
    },
    {
      title: 'n’importe: எதுவாயினும்',
      ta: '"n’importe" (முக்கியமில்லை) ஒரு கேள்விச் சொல்லுடன் சேர்ந்து "எதுவாயினும்" என்ற பொருள் தருகிறது: யாராயினும், எதுவாயினும், எங்காயினும், எப்போதாயினும், எப்படியாயினும். "On peut aller n’importe où" (எங்கு வேண்டுமானாலும் போகலாம்). ஆனால் "Tu dis n’importe quoi !" என்றால் "நீ உளறுகிறாய்!" — இது சற்றுக் கடுமையான பேச்சு. "n’importe qui" சில நேரம் "சாதாரண ஒருவர்" என்று குறைத்துச் சொல்லவும் பயன்படுகிறது: "Ce n’est pas n’importe qui".'
    }
  ],
  rules: [
    { fr: 'chacun(e) + verbe au singulier · plusieurs · certain(e)s · quelques-un(e)s · tous / toutes + pluriel', ta: 'அளவு' },
    { fr: 'Aucun(e) + nom + ne + verbe · ne + verbe + aucun(e) + nom (sans pas)', ta: 'முழு மறுப்பு (négation)' },
    { fr: 'Je n’en ai aucun(e).', ta: 'en உடன்' },
    { fr: 'n’importe qui / quoi / où / quand / comment', ta: 'எதுவாயினும்' }
  ],
  formation: [
    { pattern: 'Aucun(e) + nom + ne / n’ + verbe', ta: 'Aucune réponse n’est arrivée.' },
    { pattern: 'Certain(e)s + verbe pluriel, d’autres + verbe pluriel', ta: 'Certains aiment le thé, d’autres préfèrent le café.' }
  ],
  examples: [
    { fr: 'Chacun a son avis.', ta: 'ஒவ்வொருவருக்கும் அவர் கருத்து உண்டு.' },
    { fr: 'Plusieurs sont partis avant la fin.', ta: 'பலர் முடிவுக்கு முன் கிளம்பிவிட்டார்கள்.' },
    { fr: 'Certains pensent que c’est trop cher.', ta: 'இது மிக விலை அதிகம் என்று சிலர் நினைக்கிறார்கள்.' },
    { fr: 'J’ai lu quelques-uns de ses livres.', ta: 'அவருடைய சில புத்தகங்களைப் படித்திருக்கிறேன்.' },
    { fr: 'Aucun étudiant n’est venu.', ta: 'ஒரு மாணவர்கூட வரவில்லை.' },
    { fr: 'Je n’ai aucune idée.', ta: 'எனக்கு எந்த யோசனையும் இல்லை.' },
    { fr: 'Tu peux m’appeler n’importe quand.', ta: 'எப்போது வேண்டுமானாலும் என்னை அழைக்கலாம்.' },
    { fr: 'Ils sont tous d’accord.', ta: 'அவர்கள் அனைவரும் ஒப்புக்கொள்கிறார்கள்.' }
  ],
  comparison: {
    ta: 'ஒருமை ↔ பன்மை வினை.',
    items: [
      { fr: 'Chacun a … · Aucun n’a …', ta: 'ஒருமை வினை' },
      { fr: 'Plusieurs ont … · Certains ont …', ta: 'பன்மை வினை' },
      { fr: 'Tous sont …', ta: 'பன்மை; இறுதி s ஒலிக்கும்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Chacun ___ son livre.', options: ['a', 'ont', 'avons'], answer: 0, explanation: 'chacun → ஒருமை வினை.' },
      { type: 'choice', prompt: '___ étudiant n’est venu.', options: ['Aucun', 'Plusieurs', 'Certains'], answer: 0, explanation: 'ne உடன் முழு மறுப்பு (négation) → aucun.' },
      { type: 'choice', prompt: 'Tu peux venir ___ quand.', options: ['n’importe', 'aucun', 'chacun'], answer: 0, explanation: 'எப்போது வேண்டுமானாலும் → n’importe quand.' },
      { type: 'choice', prompt: '___ aiment le sport, d’autres non.', options: ['Certains', 'Chacun', 'Aucun'], answer: 0, explanation: 'பன்மை, ஒரு பகுதி → certains.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Je n’ai ___ idée. (எந்த)', answer: 'aucune', explanation: 'idée பெண்பால் → aucune.' },
      { type: 'fill', prompt: 'Des questions ? Je n’en ai ___ .', answer: 'aucune', explanation: 'question பெண்பால் → aucune.' },
      { type: 'fill', prompt: 'Elles sont ___ parties. (அனைவரும், பெண்)', answer: 'toutes', explanation: 'பெண் பன்மை → toutes.' },
      { type: 'fill', prompt: 'J’ai vu quelques-___ de ses films.', answer: 'uns', explanation: 'films ஆண்பால் → quelques-uns.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Aucun client n’est pas satisfait.', answer: 'Aucun client n’est satisfait.', accept: ["Aucun client n'est satisfait."], explanation: 'aucun உடன் pas இல்லை.' },
      { type: 'fix', prompt: 'Chacun ont raison.', answer: 'Chacun a raison.', explanation: 'chacun → ஒருமை.' },
      { type: 'translate', prompt: 'எனக்கு எந்த யோசனையும் இல்லை.', answer: 'Je n’ai aucune idée.', accept: ["Je n'ai aucune idée."], explanation: 'சரியான வடிவம்: ne … aucune.' },
      { type: 'translate', prompt: 'எப்போது வேண்டுமானாலும் என்னை அழைக்கலாம்.', answer: 'Tu peux m’appeler n’importe quand.', accept: ["Tu peux m'appeler n'importe quand.", 'Vous pouvez m’appeler n’importe quand.', "Vous pouvez m'appeler n'importe quand."], explanation: 'சரியான வடிவம்: n’importe quand.' }
    ]
  },
  summary: [
    'chacun (ஒருமை வினை); plusieurs, certains, quelques-uns, tous (பன்மை).',
    'aucun(e) … ne / ne … aucun(e) — pas இல்லாமல்.',
    'n’importe qui / quoi / où / quand ; "N’importe quoi !" = உளறல்.'
  ],
  conversationTips: [
    { fr: 'Aucune idée !', ta: 'தெரியவே தெரியாது!' },
    { fr: 'Chacun son tour.', ta: 'ஒவ்வொருவரும் தன் முறை வரும்போது.' },
    { fr: 'Tu dis n’importe quoi !', ta: 'நீ உளறுகிறாய்! (நண்பர்களிடம் மட்டும்)' }
  ]
};

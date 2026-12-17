// Leçon A2-14 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "அங்கே போகிறேன்", "அதில் கொஞ்சம் வேண்டும்" என்று முழுச் சொற்களால் சொல்கிறோம். பிரெஞ்சில் இரண்டு சிறு பிரதிப்பெயர்கள் (pronom) இவற்றுக்குப் பதிலாக வருகின்றன: y = அங்கே (à + இடம்), en = அதில் / அவற்றில் (de + பொருள், அல்லது எண்ணுடன்). இரண்டும் வினைக்கு முன் வருகின்றன.',
    mistakes: [
      { wrong: 'Je vais y à Paris.', right: 'J’y vais. / Je vais à Paris.', why: 'y இடத்தின் பெயருக்குப் பதிலாக வருகிறது; இரண்டும் சேர்ந்து இல்லை.' },
      { wrong: 'Tu as des enfants ? — Oui, j’ai deux.', right: 'Oui, j’en ai deux.', why: 'எண்ணுடன் en கட்டாயம்.' },
      { wrong: 'Je ne vais y pas.', right: 'Je n’y vais pas.', why: 'ne … pas, y-ஐயும் வினையையும் சுற்றி.' }
    ],
    tip: '"On y va !" (போகலாம்!), "J’en ai marre" (போதும், அலுத்துவிட்டது — பேச்சு) போன்ற தொடர்களை அன்றாடம் கேட்பீர்கள்.'
  },
  objectives: [
    'y கொண்டு இடத்தைக் குறித்தல் (J’y vais).',
    'en கொண்டு அளவு, பகுதியைக் குறித்தல் (J’en veux, J’en ai deux).',
    'எதிர்மறையிலும் (négation) இரண்டு வினைகளுடனும் y, en-ஐச் சரியான இடத்தில் வைத்தல்.'
  ],
  details: [
    {
      title: 'y: அங்கே',
      ta: 'ஏற்கெனவே பேசிய ஓர் இடத்தை மீண்டும் சொல்லாமல் இருக்க y என்ற சிறு பிரதிப்பெயர் (pronom) பயன்படுகிறது; தமிழில் "அங்கே" என்பதற்கு இணையானது. à, dans, en, chez போன்ற இடச்சொல்லுடன் வரும் இடத்தின் பெயருக்குப் பதிலாக அது வருகிறது: "Tu vas à la poste ? — Oui, j’y vais". y வினைக்கு முன் வருகிறது; அதற்கு முன் je என்பது j’ ஆகிறது. "போகலாம்!" என்பதற்கான நிலையான தொடரும் இதைக் கொண்டது: "On y va !".'
    },
    {
      title: 'en: அதில், அவற்றில்',
      ta: 'du, de la, des அல்லது ஓர் அளவுச் சொல்லுடன் வரும் பெயர்ச்சொல்லுக்குப் பதிலாக en பயன்படுகிறது; தமிழில் "அதில் கொஞ்சம்" அல்லது "அவற்றில்" என்பதற்கு இணையானது: "Tu veux du café ? — Oui, j’en veux". எண் அல்லது அளவு சொல்லும்போது, தமிழில் தேவையில்லாவிட்டாலும், பிரெஞ்சில் en கட்டாயம்: "J’en ai deux" (எனக்கு இரண்டு). எதிர்மறையிலும் (négation) இதே விதி: "Je n’en veux pas".'
    },
    {
      title: 'இடமும் எதிர்மறையும் (négation)',
      ta: 'y, en இரண்டும் பாடம் A2-9-இல் கற்ற பிற பிரதிப்பெயர்களைப் (pronom) போலவே வினைக்கு முன் வருகின்றன. எதிர்மறையில் (négation) ne அவற்றுக்கு முன்னும் pas வினைக்குப் பின்னும் வருகிறது. இரண்டு வினைகள் உள்ள வாக்கியத்தில் (அண்மை எதிர்காலம், pouvoir, vouloir) அடிப்படை வினைக்கு முன் வருகின்றன: "Je vais y aller". கடந்த காலத்தில் துணை வினைக்கு (verbe modal) முன்: "J’y suis allé hier". இந்த இட விதி எல்லாப் பிரதிப்பெயர்களுக்கும் பொதுவானது.'
    }
  ],
  rules: [
    { fr: 'y = à / dans / en / chez + lieu : J’y vais.', ta: 'அங்கே' },
    { fr: 'en = du / de la / des + nom : J’en veux.', ta: 'அதில், அவற்றில்' },
    { fr: 'en + nombre ou quantité : J’en ai deux. J’en ai beaucoup.', ta: 'எண்ணுடன் en கட்டாயம்' },
    { fr: 'ne + y / en + verbe + pas : Je n’y vais pas. Je n’en ai pas.', ta: 'எதிர்மறை (négation)' }
  ],
  formation: [
    { pattern: 'sujet + y / en + verbe', ta: 'Nous y allons. Elle en achète.' },
    { pattern: 'sujet + aller / pouvoir + y / en + infinitif', ta: 'Je vais y réfléchir.' }
  ],
  examples: [
    { fr: 'Tu vas au marché ? — Oui, j’y vais tout de suite.', ta: 'சந்தைக்குப் போகிறாயா? — ஆம், இப்போதே அங்கே போகிறேன்.' },
    { fr: 'Tu es allé à Lyon ? — Non, je n’y suis jamais allé.', ta: 'லியோனுக்குப் போயிருக்கிறாயா? — இல்லை, அங்கே போனதே இல்லை.' },
    { fr: 'On y va ? Le film commence.', ta: 'போகலாமா? படம் தொடங்குகிறது.' },
    { fr: 'Tu veux du riz ? — Oui, j’en veux un peu.', ta: 'சோறு வேண்டுமா? — ஆம், கொஞ்சம் வேண்டும்.' },
    { fr: 'Vous avez des frères ? — J’en ai trois.', ta: 'உங்களுக்குச் சகோதரர்கள் இருக்கிறார்களா? — மூன்று பேர்.' },
    { fr: 'Il n’y a plus de pain ? — Si, il y en a encore.', ta: 'ரொட்டி தீர்ந்துவிட்டதா? — இல்லை, இன்னும் இருக்கிறது.' },
    { fr: 'Des tomates ? Je vais en acheter au marché.', ta: 'தக்காளியா? சந்தையில் வாங்கப் போகிறேன்.' },
    { fr: 'J’ai besoin de ce document. — Vous en avez besoin quand ?', ta: 'எனக்கு இந்த ஆவணம் தேவை. — உங்களுக்கு அது எப்போது தேவை?' }
  ],
  comparison: {
    ta: 'தமிழில் விடப்படும் சொல், பிரெஞ்சில் கட்டாயம்.',
    items: [
      { fr: 'J’en ai deux.', ta: 'எனக்கு இரண்டு (பிரெஞ்சில் en கட்டாயம்)' },
      { fr: 'J’y habite.', ta: 'நான் அங்கே வசிக்கிறேன்' },
      { fr: 'Il y en a.', ta: 'இருக்கிறது (அதில் கொஞ்சம்)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Tu vas à l’école ? — Oui, j’___ vais.', options: ['y', 'en', 'le'], answer: 0, explanation: 'à + இடம் → y.' },
      { type: 'choice', prompt: 'Tu veux du thé ? — Oui, j’___ veux.', options: ['y', 'en', 'la'], answer: 1, explanation: 'du + பொருள் → en.' },
      { type: 'choice', prompt: 'Tu as des sœurs ? — J’___ ai deux.', options: ['les', 'en', 'y'], answer: 1, explanation: 'எண்ணுடன் en கட்டாயம்.' },
      { type: 'choice', prompt: 'Négatif de « J’y vais. »', options: ['Je n’y vais pas.', 'Je ne vais y pas.', 'Je y ne vais pas.'], answer: 0, explanation: 'ne + y + வினை + pas.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Il y a du lait ? — Oui, il y ___ a.', answer: 'en', explanation: 'சரியான வடிவம்: du lait → en ; il y en a.' },
      { type: 'fill', prompt: 'Vous habitez à Paris ? — Oui, j’___ habite depuis 2020.', answer: 'y', explanation: 'சரியான வடிவம்: à Paris → y.' },
      { type: 'fill', prompt: 'Des pommes ? Je vais ___ acheter.', answer: 'en', explanation: 'des pommes → en, அடிப்படை வினைக்கு முன்.' },
      { type: 'fill', prompt: 'Je n’___ ai pas besoin. (அது)', answer: 'en', explanation: 'சரியான வடிவம்: avoir besoin de → en.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Tu as des enfants ? — Oui, j’ai trois.', answer: 'Oui, j’en ai trois.', accept: ["Oui, j'en ai trois."], explanation: 'எண்ணுடன் en கட்டாயம்.' },
      { type: 'fix', prompt: 'Je ne vais y pas demain.', answer: 'Je n’y vais pas demain.', accept: ["Je n'y vais pas demain."], explanation: 'ne + y + வினை + pas.' },
      { type: 'translate', prompt: 'போகலாம்!', answer: 'On y va !', accept: ['Allons-y !'], explanation: 'நிலையான தொடர்.' },
      { type: 'translate', prompt: 'Tu as des frères ? — எனக்கு இரண்டு (சகோதரர்கள்).', answer: 'J’en ai deux.', accept: ["J'en ai deux."], explanation: 'எண்ணுடன் en.' }
    ]
  },
  summary: [
    'y = அங்கே (à / dans / en + இடம்).',
    'en = அதில் / அவற்றில் (du, de la, des, அளவு, எண்).',
    'வினைக்கு முன் ; எதிர்மறை (négation): je n’y vais pas, je n’en veux pas.'
  ],
  conversationTips: [
    { fr: 'On y va ?', ta: 'போகலாமா?' },
    { fr: 'Je n’en sais rien.', ta: 'அதைப் பற்றி எனக்கு ஒன்றும் தெரியாது.' },
    { fr: 'Vous en voulez combien ?', ta: 'உங்களுக்கு எத்தனை வேண்டும்? (கடையில்)' }
  ]
};

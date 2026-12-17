// Leçon B1-12 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "அதை அவனிடம் கொடுத்தேன்" என்று இரண்டு பொருள்களும் தனித்தனியாக, உருபுகளுடன் வருகின்றன. பிரெஞ்சில் இரண்டு பிரதிப்பெயர்களும் (pronom) வினைக்கு முன், ஒரு நிலையான வரிசையில் ஒன்றாக வருகின்றன: Je le lui donne. இந்த வரிசையை ஒரு அட்டவணையாக மனப்பாடம் செய்வதே எளிய வழி.',
    mistakes: [
      { wrong: 'Je lui le donne.', right: 'Je le lui donne.', why: 'le, la, les → lui, leur-க்கு முன்.' },
      { wrong: 'Il le me donne.', right: 'Il me le donne.', why: 'me, te, nous, vous → le-க்கு முன்.' },
      { wrong: 'Donne-moi-le !', right: 'Donne-le-moi !', why: 'நேர்மறைக் கட்டளை: நேரடிப் பொருள் (COD) முதலில்.' }
    ],
    tip: 'பேச்சில் பலர் இரட்டைப் பிரதிப்பெயரைத் (pronom) தவிர்த்து ஒன்றை மட்டும் சொல்கிறார்கள் ("Je lui donne"); எழுத்தில் முழு வடிவம் தேவை.'
  },
  objectives: [
    'ஒரே வாக்கியத்தில் இரண்டு பிரதிப்பெயர்களை (pronom) நிலையான வரிசையில் வைத்தல் (me le, le lui, lui en).',
    'passé composé, அடிப்படை வினை, எதிர்மறையுடன் (négation) இந்த வரிசையைப் பயன்படுத்துதல்.',
    'நேர்மறைக் கட்டளையில் மாறும் வரிசையைப் பயன்படுத்துதல் (Donne-le-moi).'
  ],
  details: [
    {
      title: 'நிலையான வரிசை',
      ta: 'ஒரு வாக்கியத்தில் நேரடிப் பொருளும் (COD) மறைமுகப் பொருளும் (COI) பிரதிப்பெயர்களாக (pronom) மாறும்போது, அவை வினைக்கு முன் ஐந்து நிலைகள் கொண்ட வரிசையில் வருகின்றன: முதலில் me, te, nous, vous; பிறகு le, la, les; பிறகு lui, leur; பிறகு y; இறுதியில் en (அட்டவணை விதிகள் பகுதியில்). ஒரு நிலையிலிருந்து ஒரு சொல் மட்டுமே வரும். "Il me le donne" (அவன் அதை எனக்குக் கொடுக்கிறான்); "Je le lui donne" (நான் அதை அவனுக்குக் கொடுக்கிறேன்).'
    },
    {
      title: 'கூட்டு வடிவங்களிலும் எதிர்மறையிலும் (négation)',
      ta: 'இரண்டு பிரதிப்பெயர்களும் (pronom) ஒரு குழுவாகச் செயல்படுகின்றன. passé composé-இல் அந்தக் குழு துணை வினைக்கு (auxiliaire) முன்: "Elle me l’a dit" (அவள் அதை என்னிடம் சொன்னாள்). இரண்டு வினைகள் கொண்ட அமைப்பில் அடிப்படை வினைக்கு முன்: "Je vais le lui envoyer". எதிர்மறையில் (négation) ne குழுவுக்கு முன், pas துணை வினைக்குப் பின்: "Je ne le lui ai pas dit". நேரடிப் பொருள் (COD) முன்னால் வருவதால் இணக்கமும் (accord) வருகிறது: "Ces fleurs, il me les a offertes".'
    },
    {
      title: 'நேர்மறைக் கட்டளை',
      ta: 'நேர்மறைக் கட்டளையில் மட்டும் வரிசை மாறுகிறது: பிரதிப்பெயர்கள் (pronom) வினைக்குப் பின் இணைப்புக்கோடுகளுடன் வருகின்றன, நேரடிப் பொருள் (COD) முதலில், மறைமுகப் பொருள் (COI) பிறகு: "Donne-le-moi !", "Envoie-la-leur !". me, te ஆகியவை moi, toi ஆகின்றன (பாடம் A2-37). en உடன் moi மீண்டும் m’ ஆகிறது: "Donne-m’en !" (எனக்குக் கொஞ்சம் கொடு!). எதிர்மறைக் (négation) கட்டளை வழக்கமான வரிசைக்குத் திரும்புகிறது: "Ne me le donne pas !".'
    }
  ],
  rules: [
    { fr: 'me / te / nous / vous → le / la / les → lui / leur → y → en + verbe', ta: 'வரிசை' },
    { fr: 'Il me le donne · Je le lui donne · Je leur en parle · Il y en a', ta: 'எடுத்துக்காட்டுகள்' },
    { fr: 'ne + pronoms + avoir + pas + participe : Je ne le lui ai pas dit', ta: 'எதிர்மறை (négation)' },
    { fr: 'impératif affirmatif : verbe-COD-COI : Donne-le-moi · Envoie-la-leur · Donne-m’en', ta: 'கட்டளை' }
  ],
  formation: [
    { pattern: 'sujet + COI (me/te/nous/vous) + COD (le/la/les) + verbe', ta: 'Tu me la prêtes ?' },
    { pattern: 'sujet + COD (le/la/les) + COI (lui/leur) + verbe', ta: 'Je la leur ai envoyée.' }
  ],
  examples: [
    { fr: 'Ce livre ? Je te le prête.', ta: 'இந்தப் புத்தகமா? அதை உனக்கு இரவல் தருகிறேன்.' },
    { fr: 'La nouvelle ? Elle le lui a dit hier.', ta: 'செய்தியா? அவள் நேற்று அதை அவனிடம் சொன்னாள்.' },
    { fr: 'Les photos ? Je vais te les envoyer.', ta: 'புகைப்படங்களா? அவற்றை உனக்கு அனுப்பப் போகிறேன்.' },
    { fr: 'Le problème ? Je leur en ai parlé.', ta: 'பிரச்சினையா? அதைப் பற்றி அவர்களிடம் பேசினேன்.' },
    { fr: 'Je vous en prie.', ta: 'தயவுசெய்து / பரவாயில்லை.' },
    { fr: 'Il y en a encore dans le frigo.', ta: 'குளிர்சாதனப் பெட்டியில் இன்னும் இருக்கிறது.' },
    { fr: 'Tes clés ? Donne-les-moi !', ta: 'உன் சாவிகளா? அவற்றை என்னிடம் கொடு!' },
    { fr: 'Ne me le dis pas, je ne veux pas savoir.', ta: 'அதை என்னிடம் சொல்லாதே, எனக்குத் தெரிய வேண்டாம்.' }
  ],
  comparison: {
    ta: 'முழு வாக்கியம் → இரட்டைப் பிரதிப்பெயர் (pronom).',
    items: [
      { fr: 'Je donne le livre à Paul. → Je le lui donne.', ta: 'le → lui' },
      { fr: 'Il donne la clé à moi. → Il me la donne.', ta: 'me → la' },
      { fr: 'Donne les clés à moi ! → Donne-les-moi !', ta: 'கட்டளை: les → moi' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Le livre, je ___ donne. (அவனுக்கு)', options: ['le lui', 'lui le', 'le leur'], answer: 0, explanation: 'le, lui-க்கு முன்.' },
      { type: 'choice', prompt: 'La clé, il ___ donne. (எனக்கு)', options: ['la me', 'me la', 'moi la'], answer: 1, explanation: 'me, la-க்கு முன்.' },
      { type: 'choice', prompt: 'Le stylo ? Donne-___ !', options: ['moi-le', 'le-moi', 'me-le'], answer: 1, explanation: 'நேர்மறைக் கட்டளை: COD முதலில், moi.' },
      { type: 'choice', prompt: 'Des pommes ? Il y ___ a beaucoup.', options: ['en', 'les', 'y'], answer: 0, explanation: 'அளவு → en; y, en-க்கு முன்.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Les photos ? Je te ___ envoie.', answer: 'les', explanation: 'சரியான வடிவம்: te + les.' },
      { type: 'fill', prompt: 'Cette histoire ? Il me l’a ___ . (dire)', answer: 'dite', explanation: 'l’ = cette histoire (பெண்பால்) → dite.' },
      { type: 'fill', prompt: 'Le problème ? Je leur ___ ai parlé.', answer: 'en', explanation: 'parler de → en; leur, en-க்கு முன்.' },
      { type: 'fill', prompt: 'Je ne le ___ ai pas dit. (அவளிடம்)', answer: 'lui', explanation: 'சரியான வடிவம்: le + lui.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je lui le donne.', answer: 'Je le lui donne.', explanation: 'le, lui-க்கு முன்.' },
      { type: 'fix', prompt: 'Donne-moi-la !', answer: 'Donne-la-moi !', explanation: 'நேர்மறைக் கட்டளை: COD முதலில்.' },
      { type: 'translate', prompt: 'இந்தப் புத்தகமா? அதை உனக்கு இரவல் தருகிறேன்.', answer: 'Ce livre ? Je te le prête.', explanation: 'சரியான வடிவம்: te + le.' },
      { type: 'translate', prompt: 'நான் அதை அவனிடம் சொல்லவில்லை.', answer: 'Je ne le lui ai pas dit.', explanation: 'சரியான வடிவம்: ne + le lui + ai + pas + dit.' }
    ]
  },
  summary: [
    'வரிசை: me/te/nous/vous → le/la/les → lui/leur → y → en.',
    'குழு துணை வினைக்கு (auxiliaire) அல்லது அடிப்படை வினைக்கு முன்; ne குழுவுக்கு முன்.',
    'நேர்மறைக் கட்டளை: Donne-le-moi, Envoie-la-leur, Donne-m’en.'
  ],
  conversationTips: [
    { fr: 'Je vous en prie.', ta: 'தயவுசெய்து (நன்றிக்குப் பதில், மரியாதை).' },
    { fr: 'Tu peux me le répéter ?', ta: 'அதை எனக்கு மீண்டும் சொல்ல முடியுமா?' },
    { fr: 'Je te le promets.', ta: 'உனக்கு உறுதியளிக்கிறேன்.' }
  ]
};

// Leçon A2-37 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "அதை எடு", "அதை எடுக்காதே" என்று பிரதிப்பெயர் (pronom) எப்போதும் வினைக்கு முன் வருகிறது. பிரெஞ்சுக் கட்டளையில் நேர்மறையில் பிரதிப்பெயர் வினைக்குப் பின், இணைப்புக்கோட்டுடன்: Prends-le. எதிர்மறையில் (négation) மட்டும் வழக்கமான இடம், வினைக்கு முன்: Ne le prends pas.',
    mistakes: [
      { wrong: 'Le prends !', right: 'Prends-le !', why: 'நேர்மறைக் கட்டளையில் பிரதிப்பெயர் (pronom) வினைக்குப் பின்.' },
      { wrong: 'Donne-me le livre.', right: 'Donne-moi le livre.', why: 'நேர்மறையில் me → moi.' },
      { wrong: 'Ne prends-le pas.', right: 'Ne le prends pas.', why: 'எதிர்மறையில் (négation) பிரதிப்பெயர் (pronom) வினைக்கு முன்.' }
    ],
    tip: 'தற்சுட்டு வினைகளிலும் இதே விதி: Lève-toi ! (எழுந்திரு!) ↔ Ne te lève pas ! (எழுந்திருக்காதே!).'
  },
  objectives: [
    'நேர்மறைக் கட்டளையில் பிரதிப்பெயரை (pronom) வினைக்குப் பின் இணைப்புக்கோட்டுடன் வைத்தல் (Prends-le).',
    'எதிர்மறைக் (négation) கட்டளையில் பிரதிப்பெயரை (pronom) வினைக்கு முன் வைத்தல் (Ne le prends pas).',
    'me, te → moi, toi மாற்றத்தையும் தற்சுட்டு வினைகளின் கட்டளையையும் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'நேர்மறைக் கட்டளை: பிரதிப்பெயர் (pronom) பின்னால்',
      ta: 'கட்டளை வடிவத்தை (impératif) பாடம் A1-38-இல் கற்றோம். ஒரு பொருளைப் பிரதிப்பெயரால் குறிக்கும்போது, நேர்மறைக் கட்டளையில் அது வினைக்குப் பின் வந்து இணைப்புக்கோட்டால் இணைகிறது: "Prends le livre" → "Prends-le" (அதை எடு), "Appelle ta mère" → "Appelle-la", "Parle à ton frère" → "Parle-lui". en, y பிரதிப்பெயர்களும் (pronom) இப்படியே: "Prends-en", "Vas-y" (போ, தொடங்கு). இங்கே vas என்பதில் s மீண்டும் வருகிறது.'
    },
    {
      title: 'moi, toi மாற்றம்',
      ta: 'நேர்மறைக் கட்டளையில் me, te ஆகியவை தனித்தனியாக நிற்க முடியாது; அவை moi, toi ஆக மாறுகின்றன: "Donne-moi le sel" (உப்பைக் கொடு), "Écoute-moi" (நான் சொல்வதைக் கேள்), "Lève-toi" (எழுந்திரு). தற்சுட்டு வினைகளில் (se lever, s’asseoir) இது மிகவும் அதிகம்: "Assieds-toi", "Dépêchez-vous" (சீக்கிரம்). இது மருத்துவமனை, பள்ளி, வீடு எங்கும் கேட்கும் வடிவம்.'
    },
    {
      title: 'எதிர்மறைக் (négation) கட்டளை: வழக்கமான இடம்',
      ta: 'எதிர்மறைக் (négation) கட்டளையில் விதி மாறுகிறது: பிரதிப்பெயர் (pronom) வழக்கமான இடத்துக்குத் திரும்புகிறது, அதாவது வினைக்கு முன், ne உடன்; moi, toi மாற்றமும் இல்லை: "Ne le prends pas" (அதை எடுக்காதே), "Ne me parle pas comme ça" (என்னிடம் அப்படிப் பேசாதே), "Ne te lève pas" (எழுந்திருக்காதே), "N’y va pas". இணைப்புக்கோடும் இல்லை. நேர்மறை, எதிர்மறை இரண்டையும் இணையாகப் பயிற்சி செய்வது நல்லது.'
    }
  ],
  rules: [
    { fr: 'impératif affirmatif + -pronom : Prends-le · Appelle-la · Parle-lui · Prends-en · Vas-y', ta: 'நேர்மறை' },
    { fr: 'me → moi · te → toi : Donne-moi · Lève-toi', ta: 'moi, toi' },
    { fr: 'Ne + pronom + verbe + pas : Ne le prends pas · Ne te lève pas', ta: 'எதிர்மறை (négation)' },
    { fr: 'Dépêche-toi · Dépêchons-nous · Dépêchez-vous', ta: 'தற்சுட்டு வினையின் மூன்று வடிவங்கள்' }
  ],
  formation: [
    { pattern: 'verbe à l’impératif + - + le / la / les / lui / leur / moi / toi', ta: 'Les clés ? Donne-les-moi.' },
    { pattern: 'Ne + me / te / le / la / lui / y / en + verbe + pas', ta: 'Ne lui dis rien.' }
  ],
  examples: [
    { fr: 'Ce gâteau est bon, goûte-le !', ta: 'இந்தக் கேக் சுவையாக இருக்கிறது, சுவைத்துப் பார்!' },
    { fr: 'Appelle-moi ce soir.', ta: 'இன்று மாலை எனக்குத் தொலைபேசு.' },
    { fr: 'Lève-toi, il est sept heures !', ta: 'எழுந்திரு, ஏழு மணி ஆகிவிட்டது!' },
    { fr: 'Asseyez-vous, s’il vous plaît.', ta: 'தயவுசெய்து உட்காருங்கள்.' },
    { fr: 'Ne le touche pas, c’est chaud !', ta: 'அதைத் தொடாதே, சூடாக இருக்கிறது!' },
    { fr: 'Ne t’inquiète pas.', ta: 'கவலைப்படாதே.' },
    { fr: 'Ta grand-mère est seule ; téléphone-lui.', ta: 'உன் பாட்டி தனியாக இருக்கிறார்; அவருக்குத் தொலைபேசு.' },
    { fr: 'Il y a du riz ; prends-en encore.', ta: 'சாதம் இருக்கிறது; இன்னும் கொஞ்சம் எடுத்துக்கொள்.' }
  ],
  comparison: {
    ta: 'நேர்மறை ↔ எதிர்மறை (négation).',
    items: [
      { fr: 'Prends-le ! ↔ Ne le prends pas !', ta: 'எடு ↔ எடுக்காதே' },
      { fr: 'Dis-moi ! ↔ Ne me dis pas !', ta: 'சொல் ↔ சொல்லாதே' },
      { fr: 'Lève-toi ! ↔ Ne te lève pas !', ta: 'எழுந்திரு ↔ எழுந்திருக்காதே' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Le livre ? ___ ! (எடு)', options: ['Prends-le', 'Le prends', 'Prends-lui'], answer: 0, explanation: 'நேர்மறை → வினைக்குப் பின் -le.' },
      { type: 'choice', prompt: 'Donne-___ le sel. (எனக்கு)', options: ['me', 'moi', 'je'], answer: 1, explanation: 'நேர்மறையில் me → moi.' },
      { type: 'choice', prompt: 'Le chien ? ___ ! (தொடாதே)', options: ['Ne touche-le pas', 'Ne le touche pas', 'Touche-le pas'], answer: 1, explanation: 'எதிர்மறை (négation) → பிரதிப்பெயர் (pronom) வினைக்கு முன்.' },
      { type: 'choice', prompt: 'Il est tard, couche-___ !', options: ['te', 'toi', 'tu'], answer: 1, explanation: 'நேர்மறை, தற்சுட்டு → toi.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Ta mère ? Appelle-___ . (அவரை, பெண்)', answer: 'la', explanation: 'நேரடிப் பொருள் (COD), பெண்பால் → la.' },
      { type: 'fill', prompt: 'Ton père ? Parle-___ . (அவரிடம்)', answer: 'lui', explanation: 'சரியான வடிவம்: parler à → lui.' },
      { type: 'fill', prompt: 'Ne ___ inquiète pas.', answer: 't’', accept: ["t'", 'te'], explanation: 'எதிர்மறையில் (négation) te மாறாது; உயிரெழுத்துக்கு முன் t’.' },
      { type: 'fill', prompt: 'Vous êtes en retard ; dépêchez-___ !', answer: 'vous', explanation: 'vous வடிவம் → dépêchez-vous.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Donne-me ton numéro.', answer: 'Donne-moi ton numéro.', explanation: 'நேர்மறையில் me → moi.' },
      { type: 'fix', prompt: 'Ne lève-toi pas.', answer: 'Ne te lève pas.', explanation: 'எதிர்மறையில் (négation) te வினைக்கு முன்.' },
      { type: 'translate', prompt: 'கவலைப்படாதே.', answer: 'Ne t’inquiète pas.', accept: ["Ne t'inquiète pas.", 'Ne vous inquiétez pas.'], explanation: 'எதிர்மறை (négation), தற்சுட்டு வினை.' },
      { type: 'translate', prompt: 'இன்று மாலை எனக்குத் தொலைபேசு.', answer: 'Appelle-moi ce soir.', accept: ['Téléphone-moi ce soir.'], explanation: 'நேர்மறை → -moi.' }
    ]
  },
  summary: [
    'நேர்மறைக் கட்டளை: பிரதிப்பெயர் (pronom) பின்னால் — Prends-le, Parle-lui, Vas-y.',
    'me, te → moi, toi: Donne-moi, Lève-toi.',
    'எதிர்மறை (négation): Ne le prends pas, Ne te lève pas — வழக்கமான இடம்.'
  ],
  conversationTips: [
    { fr: 'Vas-y, je t’écoute.', ta: 'சொல், கேட்கிறேன்.' },
    { fr: 'Excusez-moi, où est la gare ?', ta: 'மன்னிக்கவும், ரயில் நிலையம் எங்கே?' },
    { fr: 'Laisse-moi tranquille !', ta: 'என்னைத் தொந்தரவு செய்யாதே!' }
  ]
};

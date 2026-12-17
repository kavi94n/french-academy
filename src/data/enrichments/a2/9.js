// Leçon A2-9 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  objectives: [
    'நேரடிப் பொருள் (COD) பிரதிப்பெயர்களை (me, te, le, la, nous, vous, les) பயன்படுத்துதல்.',
    'மறைமுகப் பொருள் (COI) பிரதிப்பெயர்களை (me, te, lui, nous, vous, leur) பயன்படுத்துதல்.',
    'பிரதிப்பெயரை (pronom) வினைக்கு முன் வைத்தல், எதிர்மறை (négation), அண்மை எதிர்காலம், passé composé உட்பட.'
  ],
  details: [
    {
      title: 'நேரடிப் பொருள் (COD)',
      ta: 'வினை நேரடியாகப் பெறும் பொருளை (முன்னிடைச்சொல் (préposition) இல்லாமல்) மீண்டும் சொல்லாமல் இருக்க நேரடிப் பொருள் (COD) பிரதிப்பெயர் (pronom) பயன்படுகிறது; தமிழில் "-ஐ" உருபுக்கு இணையானது. ஆண்பால் ஒருமைக்கு le, பெண்பால் ஒருமைக்கு la, உயிரெழுத்துக்கு முன் l’, பன்மைக்கு les: "Je regarde la télé" → "Je la regarde". என்னை, உன்னை, எங்களை, உங்களை என்பதற்கு me, te, nous, vous.'
    },
    {
      title: 'மறைமுகப் பொருள் (COI)',
      ta: 'வினைக்குப் பின் à + நபர் வந்தால் (parler à, téléphoner à, donner à, écrire à) மறைமுகப் பொருள் (COI) பிரதிப்பெயர் (pronom) பயன்படுகிறது; தமிழில் "-க்கு" அல்லது "-இடம்" உருபுக்கு இணையானது. ஒருவருக்கு lui (ஆண், பெண் இருவருக்கும்), பலருக்கு leur: "Je parle à ma mère" → "Je lui parle". எனக்கு, உனக்கு, எங்களுக்கு, உங்களுக்கு என்பதற்கு me, te, nous, vous; இவை COD வடிவங்களைப் போலவே.'
    },
    {
      title: 'இடம்: வினைக்கு முன்',
      ta: 'தமிழைப் போலவே பிரெஞ்சிலும் இந்தப் பிரதிப்பெயர்கள் (pronom) வினைக்கு முன் வருகின்றன. எதிர்மறையில் (négation) ne பிரதிப்பெயருக்கு முன்: "Je ne la vois pas". இரண்டு வினைகள் இருந்தால் (அண்மை எதிர்காலம், pouvoir, vouloir) அடிப்படை வினைக்கு முன்: "Je vais lui téléphoner". passé composé-இல் துணை வினைக்கு (verbe modal) முன்: "Je l’ai vu", "Je lui ai parlé". நேர்மறைக் கட்டளையில் மட்டும் பின்னால்: "Appelle-le !".'
    }
  ],
  rules: [
    { fr: 'COD : me, te, le / la / l’, nous, vous, les', ta: 'நேரடிப் பொருள் (-ஐ)' },
    { fr: 'COI : me, te, lui, nous, vous, leur', ta: 'மறைமுகப் பொருள் (-க்கு)' },
    { fr: 'pronom + verbe : je la vois · ne + pronom + verbe + pas', ta: 'வினைக்கு முன்' },
    { fr: 'aller / pouvoir + pronom + infinitif : je vais le faire', ta: 'இரண்டு வினைகள்' }
  ],
  formation: [
    { pattern: 'sujet + (ne) + pronom + verbe + (pas)', ta: 'Je ne les connais pas.' },
    { pattern: 'sujet + pronom + avoir + participe passé', ta: 'Je lui ai écrit hier.' }
  ],
  examples: [
    { fr: 'Tu connais mon voisin ? — Oui, je le connais.', ta: 'என் அண்டை வீட்டுக்காரரைத் தெரியுமா? — ஆம், அவரைத் தெரியும்.' },
    { fr: 'Les clés ? Je les ai dans mon sac.', ta: 'சாவிகளா? அவை என் பையில் இருக்கின்றன.' },
    { fr: 'Je téléphone à ma sœur. → Je lui téléphone.', ta: 'நான் என் சகோதரிக்குத் தொலைபேசுகிறேன் → அவளுக்குத் தொலைபேசுகிறேன்.' },
    { fr: 'Nous écrivons à nos parents. → Nous leur écrivons.', ta: 'பெற்றோருக்கு எழுதுகிறோம் → அவர்களுக்கு எழுதுகிறோம்.' },
    { fr: 'Le film ? Je ne l’ai pas vu.', ta: 'படமா? நான் அதைப் பார்க்கவில்லை.' },
    { fr: 'Ton patron, tu vas lui parler demain ?', ta: 'உன் முதலாளியிடம் நாளை பேசப் போகிறாயா?' },
    { fr: 'Tu m’aides ? — Oui, je t’aide.', ta: 'எனக்கு உதவுகிறாயா? — ஆம், உனக்கு உதவுகிறேன்.' },
    { fr: 'Ce message, envoie-le à Ravi !', ta: 'இந்தச் செய்தியை ரவிக்கு அனுப்பு!' }
  ],
  comparison: {
    ta: 'தமிழ் உருபு ↔ பிரெஞ்சுப் பிரதிப்பெயர் (pronom).',
    items: [
      { fr: 'Je le vois.', ta: 'நான் அவனைப் பார்க்கிறேன் (-ஐ → le)' },
      { fr: 'Je lui parle.', ta: 'நான் அவனிடம் பேசுகிறேன் (-இடம் → lui)' },
      { fr: 'Je leur donne un cadeau.', ta: 'நான் அவர்களுக்கு ஒரு பரிசு தருகிறேன் (-க்கு → leur)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je regarde la télé. → Je ___ regarde.', options: ['le', 'la', 'lui'], answer: 1, explanation: 'la télé பெண்பால், நேரடிப் பொருள் (COD) → la.' },
      { type: 'choice', prompt: 'Je parle à Paul. → Je ___ parle.', options: ['le', 'lui', 'leur'], answer: 1, explanation: 'parler à + ஒருவர் → lui.' },
      { type: 'choice', prompt: 'Tu aimes ces chansons ? — Oui, je ___ aime.', options: ['les', 'leur', 'la'], answer: 0, explanation: 'பன்மை நேரடிப் பொருள் (COD) → les.' },
      { type: 'choice', prompt: 'J’écris à mes cousins. → Je ___ écris.', options: ['les', 'leur', 'lui'], answer: 1, explanation: 'écrire à + பலர் → leur.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Le pain ? Je ___ achète tous les jours.', answer: 'l’', accept: ["l'"], explanation: 'le pain, உயிரெழுத்துக்கு முன் → l’.' },
      { type: 'fill', prompt: 'Ma mère ? Je ___ téléphone le dimanche.', answer: 'lui', explanation: 'சரியான வடிவம்: téléphoner à → lui.' },
      { type: 'fill', prompt: 'Je ne ___ connais pas. (அவளை)', answer: 'la', explanation: 'எதிர்மறையில் (négation) ne பிரதிப்பெயருக்கு (pronom) முன்.' },
      { type: 'fill', prompt: 'Je vais ___ appeler ce soir. (அவனை)', answer: 'l’', accept: ["l'", 'le'], explanation: 'அடிப்படை வினைக்கு முன், உயிரெழுத்து → l’.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je vois le tous les jours.', answer: 'Je le vois tous les jours.', explanation: 'பிரதிப்பெயர் (pronom) வினைக்கு முன்.' },
      { type: 'fix', prompt: 'Je la téléphone ce soir.', answer: 'Je lui téléphone ce soir.', explanation: 'சரியான வடிவம்: téléphoner à → lui.' },
      { type: 'translate', prompt: 'நான் அவர்களுக்கு ஒரு செய்தி எழுதுகிறேன்.', answer: 'Je leur écris un message.', explanation: 'அவர்களுக்கு → leur.' },
      { type: 'translate', prompt: 'எனக்கு அவனைத் தெரியாது.', answer: 'Je ne le connais pas.', explanation: 'சரியான வடிவம்: ne + le + connais + pas.' }
    ]
  },
  summary: [
    'COD (-ஐ): me, te, le, la, l’, nous, vous, les.',
    'COI (-க்கு): me, te, lui, nous, vous, leur — வினைக்குப் பின் à வந்தால்.',
    'வினைக்கு முன்; இரண்டு வினைகளில் அடிப்படை வினைக்கு முன்; passé composé-இல் துணை வினைக்கு (auxiliaire) முன்.'
  ],
  conversationTips: [
    { fr: 'Je vous écoute.', ta: 'சொல்லுங்கள், கேட்கிறேன் (அலுவலகத்தில்).' },
    { fr: 'Je te rappelle plus tard.', ta: 'பிறகு உன்னை அழைக்கிறேன்.' },
    { fr: 'Ça me plaît beaucoup.', ta: 'எனக்கு இது மிகவும் பிடித்திருக்கிறது.' }
  ]
};

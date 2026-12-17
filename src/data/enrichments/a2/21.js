// Leçon A2-21 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "-க்கு", "-இலிருந்து", "-வழியாக", "-வரை" என்ற உருபுகள் இயக்கத்தைக் காட்டுகின்றன. பிரெஞ்சில் இவற்றுக்கு à / en / chez (செல்லும் இடம்), de (வரும் இடம்), par (வழியாக), jusqu’à (வரை) பயன்படுகின்றன. சில இயக்க வினைகள் (traverser, quitter) முன்னிடைச்சொல் (préposition) இல்லாமல் நேரடியாகப் பொருளை எடுக்கின்றன.',
    mistakes: [
      { wrong: 'Je traverse à la rue.', right: 'Je traverse la rue.', why: 'traverser நேரடியாகப் பொருளை எடுக்கிறது.' },
      { wrong: 'Je vais au médecin.', right: 'Je vais chez le médecin.', why: 'நபரிடம் → chez.' },
      { wrong: 'Je vais jusqu’à le métro.', right: 'Je vais jusqu’au métro.', why: 'à + le → au: jusqu’au.' }
    ],
    tip: 'வழி சொல்லும்போது "Vous passez par…, puis vous allez jusqu’à…" என்ற அமைப்பைப் பழகுங்கள்.'
  },
  objectives: [
    'செல்லும் இடம் (à, en, au, chez), வரும் இடம் (de, du, des) சொல்லுதல்.',
    'par (வழியாக), jusqu’à (வரை), pour (நோக்கி) பயன்படுத்துதல்.',
    'இயக்க வினைகளை (traverser, quitter, passer par) சரியாகப் பயன்படுத்தி வழி சொல்லுதல்.'
  ],
  details: [
    {
      title: 'செல்லுதலும் வருதலும்',
      ta: 'செல்லும் இடத்துக்கு à (நகரம், இடம்), en / au / aux (நாடு, பாடம் A2-11), chez (நபர்). வரும் இடத்துக்கு de, அல்லது ஆண்பால் / பன்மையுடன் இணைந்த du / des. ஒருவரின் வீட்டிலிருந்து வருவதற்கு de chez: "Je reviens de chez ma tante" (அத்தை வீட்டிலிருந்து திரும்புகிறேன்). இந்த அமைப்பு தமிழில் "-இலிருந்து" ஒன்றே, பிரெஞ்சில் இரண்டு சொற்கள்.'
    },
    {
      title: 'வழியாக, வரை, நோக்கி',
      ta: 'ஓர் இடத்தைக் கடந்து செல்வதைச் சொல்ல passer par பயன்படுகிறது; தமிழில் "-வழியாக" என்பதற்கு இணையானது. ஓர் இடம் வரை என்பதற்கு jusqu’à; அது பின்னால் வரும் article-உடன் இணைந்து மாறுகிறது (விதிகள் பகுதியில்). ஒரு பயணத்தின் இலக்கைக் காட்ட partir pour. வழி சொல்லும்போதும் கேட்கும்போதும் இந்த மூன்று சொற்களும் அடிக்கடி வருகின்றன; தெருவில் ஒருவரிடம் வழி கேட்டுப் பதிலைக் கவனமாகக் கேட்டுப் பழகுங்கள்.'
    },
    {
      title: 'நேரடிப் பொருள் (COD) எடுக்கும் இயக்க வினைகள்',
      ta: 'சில இயக்க வினைகள் முன்னிடைச்சொல் (préposition) இல்லாமல் நேரடியாக இடத்தை எடுக்கின்றன: கடத்தல் (traverser la rue), விட்டு வெளியேறுதல் (quitter la maison), ஏறுதல் / இறங்குதல் படிக்கட்டு (monter / descendre l’escalier). தமிழில் உருபு வருவதால் (தெருவைக் கடக்கிறேன்), பிரெஞ்சில் à சேர்க்கும் தவறு பொதுவானது. வழி சொல்ல: tourner à droite / à gauche, aller tout droit (நேராகப் போதல்).'
    }
  ],
  rules: [
    { fr: 'aller à / en / au / chez · venir de / du / des / de chez', ta: 'செல்லுதல் / வருதல்' },
    { fr: 'passer par · jusqu’à (jusqu’au, jusqu’à la) · partir pour', ta: 'வழியாக / வரை / நோக்கி' },
    { fr: 'traverser · quitter · monter / descendre + lieu (sans préposition)', ta: 'நேரடிப் பொருள் (COD)' },
    { fr: 'tourner à droite / à gauche · aller tout droit', ta: 'வழி சொல்லுதல்' }
  ],
  formation: [
    { pattern: 'Vous allez tout droit jusqu’à + lieu, puis vous tournez à droite.', ta: 'வழி சொல்லுதல்' },
    { pattern: 'Pour aller à + lieu, on passe par + lieu.', ta: 'Pour aller à Lyon, on passe par Dijon.' }
  ],
  examples: [
    { fr: 'Je vais chez le dentiste cet après-midi.', ta: 'இன்று பிற்பகல் பல் மருத்துவரிடம் போகிறேன்.' },
    { fr: 'Elle revient de chez sa mère.', ta: 'அவள் தன் அம்மா வீட்டிலிருந்து திரும்புகிறாள்.' },
    { fr: 'Nous partons pour Marseille demain matin.', ta: 'நாளை காலை மார்சேய்க்குப் புறப்படுகிறோம்.' },
    { fr: 'Ce bus passe par la mairie.', ta: 'இந்தப் பேருந்து நகராட்சி அலுவலகம் வழியாகப் போகிறது.' },
    { fr: 'Allez tout droit jusqu’au carrefour.', ta: 'சந்திப்பு வரை நேராகப் போங்கள்.' },
    { fr: 'Traversez la place et tournez à gauche.', ta: 'சதுக்கத்தைக் கடந்து இடது பக்கம் திரும்புங்கள்.' },
    { fr: 'J’ai quitté Jaffna en 2015.', ta: 'நான் 2015-இல் யாழ்ப்பாணத்தை விட்டு வெளியேறினேன்.' },
    { fr: 'Les enfants descendent l’escalier en courant.', ta: 'குழந்தைகள் ஓடிக்கொண்டே படிக்கட்டில் இறங்குகிறார்கள்.' }
  ],
  comparison: {
    ta: 'தமிழ் உருபு ↔ பிரெஞ்சு அமைப்பு.',
    items: [
      { fr: 'traverser la rue', ta: 'தெருவைக் கடத்தல் (à இல்லை)' },
      { fr: 'passer par Lyon', ta: 'லியோன் வழியாகச் செல்லுதல்' },
      { fr: 'jusqu’à la gare', ta: 'ரயில் நிலையம் வரை' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je vais ___ le coiffeur.', options: ['à', 'chez', 'au'], answer: 1, explanation: 'நபரிடம் → chez.' },
      { type: 'choice', prompt: 'Le train passe ___ Lille.', options: ['par', 'pour', 'de'], answer: 0, explanation: 'வழியாக → par.' },
      { type: 'choice', prompt: 'Je ___ la rue au feu vert.', options: ['traverse à', 'traverse', 'traverse de'], answer: 1, explanation: 'traverser + நேரடிப் பொருள் (COD).' },
      { type: 'choice', prompt: 'Allez jusqu’___ pont.', options: ['à le', 'au', 'du'], answer: 1, explanation: 'சரியான வடிவம்: à + le → au.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Elle revient ___ chez son amie.', answer: 'de', explanation: 'ஒருவர் வீட்டிலிருந்து → de chez.' },
      { type: 'fill', prompt: 'Nous partons ___ Rome samedi.', answer: 'pour', explanation: 'பயண இலக்கு → partir pour.' },
      { type: 'fill', prompt: 'Tournez à ___ après la pharmacie. (வலது)', answer: 'droite', explanation: 'வலது = à droite.' },
      { type: 'fill', prompt: 'Allez tout ___ . (நேராக)', answer: 'droit', explanation: 'நேராக = tout droit.' }
    ],
    hard: [
      { type: 'fix', prompt: 'J’ai quitté de la maison à huit heures.', answer: 'J’ai quitté la maison à huit heures.', explanation: 'quitter + நேரடிப் பொருள் (COD).' },
      { type: 'fix', prompt: 'Je vais jusqu’à le marché.', answer: 'Je vais jusqu’au marché.', explanation: 'சரியான வடிவம்: à + le → au.' },
      { type: 'translate', prompt: 'சந்திப்பு வரை நேராகப் போங்கள்.', answer: 'Allez tout droit jusqu’au carrefour.', accept: ["Allez tout droit jusqu'au carrefour."], explanation: 'சரியான வடிவம்: tout droit + jusqu’au.' },
      { type: 'translate', prompt: 'நான் மருத்துவரிடம் போகிறேன்.', answer: 'Je vais chez le médecin.', explanation: 'நபரிடம் → chez.' }
    ]
  },
  summary: [
    'à / en / au / chez (செல்லுதல்) ; de / du / des / de chez (வருதல்).',
    'passer par, jusqu’à, partir pour.',
    'traverser, quitter + நேரடிப் பொருள் (COD) ; à droite, à gauche, tout droit.'
  ],
  conversationTips: [
    { fr: 'Pour aller à la gare, s’il vous plaît ?', ta: 'ரயில் நிலையத்துக்கு எப்படிப் போவது?' },
    { fr: 'C’est à dix minutes à pied.', ta: 'நடந்தால் பத்து நிமிடம்.' },
    { fr: 'Je me suis perdu.', ta: 'நான் வழி தவறிவிட்டேன்.' }
  ]
};

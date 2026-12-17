// Leçon A2-16 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "அவனுடைய", "அவளுடைய", "தன்னுடைய" என்று உடைமையாளர் தெளிவாகத் தெரிகிறார். பிரெஞ்சில் son, sa, ses உடைமையாளரின் பாலைக் காட்டுவதில்லை; தெளிவு தேவைப்பட்டால் à lui, à elle சேர்க்கப்படுகிறது. உடல் உறுப்புகளுக்கு உடைமைச் சொல்லுக்குப் (possessif) பதிலாக le, la, les வருகிறது.',
    mistakes: [
      { wrong: 'Je me lave mes mains.', right: 'Je me lave les mains.', why: 'பிரதிபலிப்பு வினையுடன் உடல் உறுப்புக்கு les.' },
      { wrong: 'Ils ont vendu leurs maison.', right: 'Ils ont vendu leur maison.', why: 'ஒரு வீடு → leur ; பல பொருட்கள் → leurs.' },
      { wrong: 'Priya et sa mari', right: 'Priya et son mari', why: 'mari ஆண்பால் → son ; உடையவள் பெண் என்பது முக்கியமில்லை.' }
    ],
    tip: 'leur / leurs தேர்வுக்கு: உடைமையாளர்கள் எத்தனை பேர் என்று அல்ல, பொருட்கள் எத்தனை என்று பாருங்கள்.'
  },
  objectives: [
    'son, sa, ses குழப்பத்தை à lui / à elle கொண்டு தெளிவாக்குதல்.',
    'leur (ஒரு பொருள்) / leurs (பல பொருட்கள்) வேறுபாட்டைப் பயன்படுத்துதல்.',
    'உடல் உறுப்புகளுக்கு le, la, les பயன்படுத்துதல்; உடைமைப் (possession) பிரதிப்பெயர்களை (le mien…) அறிதல்.'
  ],
  details: [
    {
      title: 'யாருடையது? தெளிவாக்குதல்',
      ta: 'A1-இல் (பாடம் A1-22) son, sa, ses பொருளின் பாலைப் பின்பற்றுகின்றன என்று கற்றோம்; எனவே "sa voiture" என்பது அவனுடைய கார் அல்லது அவளுடைய கார். பேச்சில் குழப்பம் ஏற்பட்டால் à lui (அவனுடைய), à elle (அவளுடைய) சேர்க்கலாம்: "C’est sa voiture à elle". பெயரைச் சொல்வதும் ஒரு வழி: "la voiture de Priya". இவை பேச்சில் மிகவும் இயல்பானவை.'
    },
    {
      title: 'leur அல்லது leurs?',
      ta: 'பலருக்கு உரிய பொருளைச் சொல்ல leur அல்லது leurs. தேர்வு உடைமையாளர்களின் எண்ணிக்கையைப் பொறுத்தது அல்ல, பொருட்களின் எண்ணிக்கையைப் பொறுத்தது: ஒரு பொருள் என்றால் leur, பல பொருட்கள் என்றால் leurs. "Les voisins ont vendu leur maison" (ஒரு வீடு), "Ils aiment leurs enfants" (பல குழந்தைகள்). ஒவ்வொருவருக்கும் ஒன்று இருந்தால் (ஒவ்வொருவரின் கார்) பொதுவாக ஒருமை: "Ils ont pris leur voiture".'
    },
    {
      title: 'உடல் உறுப்புகளும் உடைமைப் பிரதிப்பெயர்களும் (pronom possessif)',
      ta: 'பிரதிபலிப்பு வினையுடன் உடல் உறுப்பு வந்தால், உடைமையாளர் ஏற்கெனவே தெரிவதால் le, la, les போதும்: "Je me brosse les dents", "Il s’est cassé la jambe". பெயர்ச்சொல்லை மீண்டும் சொல்லாமல் இருக்க உடைமைப் பிரதிப்பெயர்கள் (pronom possessif) உள்ளன: என்னுடையது = le mien / la mienne, உன்னுடையது = le tien / la tienne, அவனுடையது / அவளுடையது = le sien / la sienne (முழுப் பட்டியல் விதிகள் பகுதியில்).'
    }
  ],
  rules: [
    { fr: 'son / sa / ses + à lui / à elle (pour préciser)', ta: 'தெளிவாக்குதல்' },
    { fr: 'leur + un seul objet · leurs + plusieurs objets', ta: 'leur / leurs' },
    { fr: 'se + verbe + le / la / les + partie du corps', ta: 'உடல் உறுப்புகள்' },
    { fr: 'le mien, la mienne, les miens · le tien · le sien · le nôtre · le vôtre · le leur', ta: 'உடைமைப் பிரதிப்பெயர்கள் (pronom possessif)' }
  ],
  formation: [
    { pattern: 'C’est + possessif + nom + à lui / à elle.', ta: 'C’est son sac à lui.' },
    { pattern: 'Ce n’est pas mon + nom, c’est le tien.', ta: 'Ce n’est pas mon téléphone, c’est le tien.' }
  ],
  examples: [
    { fr: 'Ravi et sa femme habitent à Bobigny.', ta: 'ரவியும் அவர் மனைவியும் பொபினியில் வசிக்கிறார்கள்.' },
    { fr: 'Priya et son mari travaillent à l’hôpital.', ta: 'பிரியாவும் அவள் கணவரும் மருத்துவமனையில் வேலை செய்கிறார்கள்.' },
    { fr: 'C’est son ordinateur à elle, pas à lui.', ta: 'இது அவளுடைய கணினி, அவனுடையது அல்ல.' },
    { fr: 'Les voisins ont vendu leur maison.', ta: 'அண்டை வீட்டார் தங்கள் வீட்டை விற்றுவிட்டார்கள்.' },
    { fr: 'Les parents attendent leurs enfants devant l’école.', ta: 'பெற்றோர் பள்ளிக்கு முன் தங்கள் குழந்தைகளுக்காகக் காத்திருக்கிறார்கள்.' },
    { fr: 'Lave-toi les mains avant de manger.', ta: 'சாப்பிடுவதற்கு முன் கைகளைக் கழுவு.' },
    { fr: 'Ce n’est pas mon parapluie, c’est le tien.', ta: 'இது என் குடை அல்ல, உன்னுடையது.' },
    { fr: 'Ma voiture est en panne. Je peux prendre la tienne ?', ta: 'என் கார் பழுதாகிவிட்டது. உன்னுடையதை எடுத்துக்கொள்ளலாமா?' }
  ],
  comparison: {
    ta: 'leur / leurs: பொருட்களின் எண்ணிக்கை முடிவு செய்கிறது.',
    items: [
      { fr: 'leur fils', ta: 'அவர்களுடைய மகன் (ஒருவன்)' },
      { fr: 'leurs fils', ta: 'அவர்களுடைய மகன்கள் (பலர்)' },
      { fr: 'le mien / la mienne', ta: 'என்னுடையது (ஆண்பால் / பெண்பால் பொருள்)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Les enfants ont fini ___ devoirs.', options: ['leur', 'leurs', 'ses'], answer: 1, explanation: 'பல பொருட்கள் (devoirs) → leurs.' },
      { type: 'choice', prompt: 'Ils ont vendu ___ voiture.', options: ['leur', 'leurs', 'sa'], answer: 0, explanation: 'ஒரு கார் → leur.' },
      { type: 'choice', prompt: 'Je me brosse ___ dents.', options: ['mes', 'les', 'des'], answer: 1, explanation: 'பிரதிபலிப்பு வினையுடன் உடல் உறுப்புக்கு les.' },
      { type: 'choice', prompt: 'C’est ton stylo ? — Non, c’est ___ . (என்னுடையது)', options: ['le mien', 'la mienne', 'mon'], answer: 0, explanation: 'stylo ஆண்பால் → le mien.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Priya et ___ mari sont médecins.', answer: 'son', explanation: 'mari ஆண்பால் → son.' },
      { type: 'fill', prompt: 'C’est sa maison à ___ . (அவளுடைய)', answer: 'elle', explanation: 'தெளிவாக்க: à elle.' },
      { type: 'fill', prompt: 'Ma clé ne marche pas. Je peux utiliser la ___ ? (உன்னுடையது)', answer: 'tienne', explanation: 'clé பெண்பால் → la tienne.' },
      { type: 'fill', prompt: 'Il s’est cassé ___ bras.', answer: 'le', explanation: 'உடல் உறுப்புக்கு le.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je me lave mes cheveux.', answer: 'Je me lave les cheveux.', explanation: 'உடல் உறுப்புக்கு les.' },
      { type: 'fix', prompt: 'Les voisins promènent leurs chien.', answer: 'Les voisins promènent leur chien.', explanation: 'ஒரு நாய் → leur.' },
      { type: 'translate', prompt: 'இது என் குடை அல்ல, உன்னுடையது.', answer: 'Ce n’est pas mon parapluie, c’est le tien.', accept: ["Ce n'est pas mon parapluie, c'est le tien."], explanation: 'parapluie ஆண்பால் → le tien.' },
      { type: 'translate', prompt: 'பெற்றோர் தங்கள் குழந்தைகளுக்காகக் காத்திருக்கிறார்கள்.', answer: 'Les parents attendent leurs enfants.', explanation: 'பல குழந்தைகள் → leurs.' }
    ]
  },
  summary: [
    'son / sa / ses + à lui / à elle தெளிவுக்கு.',
    'leur = ஒரு பொருள் ; leurs = பல பொருட்கள்.',
    'உடல் உறுப்பு: je me lave les mains ; le mien, le tien, le sien…'
  ],
  conversationTips: [
    { fr: 'C’est à qui, ce sac ? — C’est le mien.', ta: 'இந்தப் பை யாருடையது? — என்னுடையது.' },
    { fr: 'À chacun son tour !', ta: 'ஒவ்வொருவருக்கும் அவரவர் முறை!' },
    { fr: 'Fais comme chez toi.', ta: 'உன் வீடு போல இரு.' }
  ]
};

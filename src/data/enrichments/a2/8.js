// Leçon A2-8 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'வீடு வாடகைக்குத் தேடும்போது பிரான்ஸில் பல சொற்கள் தெரிய வேண்டும்: வாடகை (le loyer), கூடுதல் செலவுகள் (les charges), முன்பணம் (la caution / le dépôt de garantie), உரிமையாளர் (le propriétaire). இடத்தை விவரிக்க A1-இல் கற்ற இடச்சொற்களும் il y a-வும் இங்கே மீண்டும் பயன்படுகின்றன.',
    mistakes: [
      { wrong: 'Le loyer est 800 euros charges.', right: 'Le loyer est de 800 euros charges comprises.', why: 'கூடுதல் செலவுகள் அடங்கியது = charges comprises.' },
      { wrong: 'L’appartement est à côté de le métro.', right: 'L’appartement est à côté du métro.', why: 'de + le → du.' },
      { wrong: 'Il y a deux pièces chambres.', right: 'Il y a deux chambres.', why: 'pièce = அறை (பொதுவாக) ; chambre = படுக்கையறை.' }
    ],
    tip: 'வீட்டு விளம்பரங்களில் சுருக்கங்கள் அதிகம்: T2 = இரண்டு அறைகள், cc = charges comprises, RDC = rez-de-chaussée.'
  },
  objectives: [
    'வீடு வாடகைக்குத் தேடும்போது தேவையான சொற்களைப் பயன்படுத்துதல்.',
    'வீட்டையும் சுற்றுப்புறத்தையும் இடச்சொற்களுடன் விவரித்தல்.',
    'உரிமையாளர் அல்லது முகவரிடம் கேள்விகள் கேட்டல்.'
  ],
  details: [
    {
      title: 'வாடகைச் சொற்கள்',
      ta: 'பிரான்ஸில் பெரும்பாலோர் வீட்டை வாடகைக்கு எடுக்கிறார்கள்; வாடகைக்கு இருப்பவர் le locataire, உரிமையாளர் le propriétaire. மாத வாடகை le loyer; கட்டடப் பராமரிப்பு, தண்ணீர் போன்ற கூடுதல் செலவுகள் les charges. வீட்டுக்குள் நுழையும் முன் முன்பணம் (le dépôt de garantie) செலுத்த வேண்டியிருக்கும்; வெளியேறும்போது திரும்பக் கிடைக்கும். வாடகை ஒப்பந்தம் le bail. வருமானத்துக்கு உத்தரவாதம் தருபவர் le garant.'
    },
    {
      title: 'வீட்டை விவரித்தல்',
      ta: 'வீட்டின் அளவைச் சொல்ல அறைகளின் எண்ணிக்கையும் சதுர மீட்டரும் பயன்படுகின்றன: "un T3 de 60 m²" (60 சதுர மீட்டர், மூன்று அறைகள்). pièce என்பது பொதுவான அறை (வரவேற்பறை, படுக்கையறை); சமையலறை, குளியலறை கணக்கில் சேராது. il y a, இடச்சொற்கள் (A1-28) கொண்டு விவரிக்கலாம்: "Il y a un balcon", "La cuisine est à côté du salon". ஒளி நிறைந்தது = lumineux, அமைதியானது = calme.'
    },
    {
      title: 'சுற்றுப்புறமும் கேள்விகளும்',
      ta: 'சுற்றுப்புறம் le quartier; போக்குவரத்து, கடைகள், பள்ளிகள் அருகில் இருப்பது முக்கியம்: "C’est près du RER ?", "Il y a des écoles dans le quartier ?". உரிமையாளரிடம் கேட்கக்கூடிய கேள்விகள்: வாடகையில் கூடுதல் செலவுகள் அடங்குமா, வெப்பமூட்டல் எப்படி (le chauffage), எப்போது நுழையலாம். வீட்டைப் பார்வையிடுதல் une visite: "Je peux visiter l’appartement samedi ?".'
    }
  ],
  rules: [
    { fr: 'le loyer · les charges · charges comprises (cc) · le dépôt de garantie', ta: 'வாடகைச் செலவுகள்' },
    { fr: 'le locataire · le propriétaire · le bail · le garant', ta: 'நபர்களும் ஒப்பந்தமும்' },
    { fr: 'un T2 / T3 · une pièce · m² (mètres carrés)', ta: 'வீட்டின் அளவு' },
    { fr: 'près de · loin de · à côté de · en face de · au premier étage', ta: 'இடம் (A1 மீள்பார்வை)' }
  ],
  formation: [
    { pattern: 'Je cherche un + type de logement + près de + lieu.', ta: 'Je cherche un T2 près de la gare.' },
    { pattern: 'Le loyer est de + somme + charges comprises.', ta: 'Le loyer est de 900 euros charges comprises.' }
  ],
  examples: [
    { fr: 'Je cherche un appartement de deux pièces à Bondy.', ta: 'போந்தியில் இரண்டு அறை அடுக்குமாடி வீடு தேடுகிறேன்.' },
    { fr: 'Le loyer est de 850 euros charges comprises.', ta: 'கூடுதல் செலவுகளுடன் வாடகை 850 யூரோ.' },
    { fr: 'L’appartement est au troisième étage, sans ascenseur.', ta: 'வீடு மூன்றாம் மாடியில், மின்தூக்கி இல்லை.' },
    { fr: 'Il y a une grande cuisine et un petit balcon.', ta: 'பெரிய சமையலறையும் சிறிய மாடமும் இருக்கின்றன.' },
    { fr: 'Le salon est lumineux et la chambre est calme.', ta: 'வரவேற்பறை ஒளி நிறைந்தது, படுக்கையறை அமைதியானது.' },
    { fr: 'L’immeuble est en face d’une école, à côté du marché.', ta: 'கட்டடம் ஒரு பள்ளிக்கு எதிரில், சந்தைக்கு அருகில் இருக்கிறது.' },
    { fr: 'Est-ce que je peux visiter l’appartement samedi ?', ta: 'சனிக்கிழமை வீட்டைப் பார்வையிடலாமா?' },
    { fr: 'Il faut un garant et trois fiches de paie.', ta: 'ஓர் உத்தரவாதியும் மூன்று சம்பளச் சீட்டுகளும் தேவை.' }
  ],
  comparison: {
    ta: 'ஒத்த சொற்கள், வேறு பொருள்.',
    items: [
      { fr: 'une pièce', ta: 'ஓர் அறை (பொதுவாக)' },
      { fr: 'une chambre', ta: 'ஒரு படுக்கையறை' },
      { fr: 'le loyer / les charges', ta: 'வாடகை / கூடுதல் செலவுகள்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'L’argent payé chaque mois pour l’appartement :', options: ['le loyer', 'le salaire', 'la caisse'], answer: 0, explanation: 'மாத வாடகை = le loyer.' },
      { type: 'choice', prompt: 'La personne qui loue l’appartement (வாடகைக்கு இருப்பவர்) :', options: ['le propriétaire', 'le locataire', 'le voisin'], answer: 1, explanation: 'வாடகைக்கு இருப்பவர் = le locataire.' },
      { type: 'choice', prompt: 'L’appartement est à côté ___ métro.', options: ['de le', 'du', 'des'], answer: 1, explanation: 'de + le இணைந்து du.' },
      { type: 'choice', prompt: '« cc » dans une annonce =', options: ['charges comprises', 'cuisine commune', 'centre-ville'], answer: 0, explanation: 'cc = கூடுதல் செலவுகள் அடங்கியது.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Le loyer est ___ 700 euros.', answer: 'de', explanation: 'தொகை சொல்ல: est de.' },
      { type: 'fill', prompt: 'Il ___ a un balcon. ', answer: 'y', explanation: 'நிலையான தொடர் il y a.' },
      { type: 'fill', prompt: 'L’immeuble est en face ___ la poste.', answer: 'de', explanation: 'en face de ; la முன் மாற்றம் இல்லை.' },
      { type: 'fill', prompt: 'Je peux ___ l’appartement samedi ? (பார்வையிடுதல்)', answer: 'visiter', explanation: 'பார்வையிடுதல் = visiter.' }
    ],
    hard: [
      { type: 'fix', prompt: 'L’appartement est près de le parc.', answer: 'L’appartement est près du parc.', explanation: 'சரியான வடிவம்: de + le → du.' },
      { type: 'fix', prompt: 'Le loyer est 800 euros charges.', answer: 'Le loyer est de 800 euros charges comprises.', explanation: 'சரியான வடிவம்: est de + charges comprises.' },
      { type: 'translate', prompt: 'நான் ரயில் நிலையத்துக்கு அருகில் இரண்டு அறை வீடு தேடுகிறேன்.', answer: 'Je cherche un deux-pièces près de la gare.', accept: ['Je cherche un T2 près de la gare.', 'Je cherche un appartement de deux pièces près de la gare.'], explanation: 'சரியான வடிவம்: deux-pièces / T2 ; près de la gare.' },
      { type: 'translate', prompt: 'வீட்டில் மின்தூக்கி இருக்கிறதா?', answer: 'Il y a un ascenseur ?', accept: ['Est-ce qu’il y a un ascenseur ?', "Est-ce qu'il y a un ascenseur ?"], explanation: 'சரியான வடிவம்: il y a + un ascenseur.' }
    ]
  },
  summary: [
    'loyer, charges (cc), dépôt de garantie, bail, garant.',
    'locataire / propriétaire ; T2, pièce ≠ chambre, m².',
    'இடச்சொற்கள், il y a கொண்டு வீட்டையும் சுற்றுப்புறத்தையும் விவரித்தல்.'
  ],
  conversationTips: [
    { fr: 'L’appartement est encore disponible ?', ta: 'வீடு இன்னும் காலியாக இருக்கிறதா?' },
    { fr: 'Le chauffage est individuel ou collectif ?', ta: 'வெப்பமூட்டல் தனியா, பொதுவா?' },
    { fr: 'Quand est-ce que je peux emménager ?', ta: 'எப்போது குடிவரலாம்?' }
  ]
};

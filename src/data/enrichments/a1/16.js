// Leçon A1-16 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "-க்கு", "-இன்", "-இலிருந்து" ஆகியவை சொல்லின் இறுதியில் ஒட்டுகின்றன, மாற்றமின்றி. பிரெஞ்சில் à, de ஆகியவை பெயர்ச்சொல்லுக்கு முன் வருகின்றன, மேலும் le, les உடன் சேர்ந்து au, aux, du, des என ஒரே சொல்லாக மாறுகின்றன.',
    mistakes: [
      { wrong: 'Je vais à le marché.', right: 'Je vais au marché.', why: 'à + le கட்டாயமாக au.' },
      { wrong: 'le sac de le professeur', right: 'le sac du professeur', why: 'de + le கட்டாயமாக du.' }
    ],
    tip: 'au, aux, du, des நான்கையும் ஒரு சிறு அட்டவணையாக எழுதி வைத்துக்கொள்ளுங்கள்; la, l’ ஒருபோதும் இணையாது.'
  },
  objectives: [
    'à + le → au, à + les → aux என்று இணைத்தல்.',
    'de + le → du, de + les → des என்று இணைத்தல்.',
    'à la, à l’, de la, de l’ இணையாது என்பதை அறிந்து சரியாகப் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'à, de என்றால் என்ன?',
      ta: 'à = "-க்கு, -இல்" (இடம், திசை): Je vais à Paris (நான் பாரிஸுக்குப் போகிறேன்). de = "-இலிருந்து" அல்லது "-இன், -உடைய": Je viens de Chennai (நான் சென்னையிலிருந்து வருகிறேன்), le livre de Priya (பிரியாவின் புத்தகம்). தமிழில் இவை சொல்லின் இறுதியில் ஒட்டும் உருபுகள்; பிரெஞ்சில் பெயர்ச்சொல்லுக்கு முன் தனிச் சொற்களாக வருகின்றன.'
    },
    {
      title: 'ஏன் இணைகின்றன?',
      ta: 'à அல்லது de-க்குப் பின் le அல்லது les வந்தால், இரண்டு சொற்களும் ஒரே சொல்லாக இணைகின்றன: à + le = au, à + les = aux, de + le = du, de + les = des. "à le cinéma" என்று ஒருபோதும் சொல்லக் கூடாது; "au cinéma" என்றுதான் சொல்ல வேண்டும். இது விருப்பம் அல்ல, கட்டாய விதி.'
    },
    {
      title: 'இணையாதவை',
      ta: 'la, l’ இணையாது: à la plage, à l’école, de la ville, de l’hôpital. எனவே முதலில் பெயர்ச்சொல்லின் article-ஐக் (le, la, l’, les) கண்டுபிடியுங்கள், பிறகு அட்டவணையைப் பாருங்கள். கவனம்: de + les = des என்பது "சில" என்ற des (பாடம் A1-15) போலவே எழுதப்படும், ஆனால் பொருள் வேறு.'
    }
  ],
  rules: [
    { fr: 'à + le = au : au marché', ta: 'இணைவு கட்டாயம்' },
    { fr: 'à + les = aux : aux toilettes', ta: 'இணைவு கட்டாயம்' },
    { fr: 'de + le = du : le sac du professeur', ta: 'இணைவு கட்டாயம்' },
    { fr: 'de + les = des : la maison des voisins', ta: 'இணைவு கட்டாயம்' },
    { fr: 'à la, à l’, de la, de l’ : pas de contraction', ta: 'la, l’ இணையாது' }
  ],
  formation: [
    { pattern: 'aller + au / à la / à l’ / aux + lieu', ta: 'செல்லும் இடம் → Je vais au marché.' },
    { pattern: 'venir / rentrer + du / de la / de l’ / des + lieu', ta: 'வரும் இடம் → Je rentre du travail.' },
    { pattern: 'nom + du / de la / de l’ / des + nom', ta: 'உடைமை (possession) → la voiture du voisin.' }
  ],
  examples: [
    { fr: 'Je vais au marché le samedi.', ta: 'நான் சனிக்கிழமைகளில் சந்தைக்குப் போகிறேன்.' },
    { fr: 'Les enfants sont à l’école.', ta: 'குழந்தைகள் பள்ளியில் இருக்கிறார்கள்.' },
    { fr: 'Nous allons à la plage.', ta: 'நாங்கள் கடற்கரைக்குப் போகிறோம்.' },
    { fr: 'Il parle aux étudiants.', ta: 'அவர் மாணவர்களிடம் பேசுகிறார்.' },
    { fr: 'Je rentre du travail à six heures.', ta: 'நான் ஆறு மணிக்கு வேலையிலிருந்து திரும்புகிறேன்.' },
    { fr: 'C’est la voiture du directeur.', ta: 'இது இயக்குநரின் கார்.' },
    { fr: 'Elle sort de la pharmacie.', ta: 'அவள் மருந்தகத்திலிருந்து வெளியே வருகிறாள்.' },
    { fr: 'Voici la liste des courses.', ta: 'இதோ வாங்க வேண்டிய பொருட்களின் பட்டியல்.' }
  ],
  comparison: {
    ta: 'de + les = des ("-இன்" அல்லது "-இலிருந்து"); des = "சில" (பாடம் A1-15). வாக்கியத்தின் பொருளைப் பார்த்து வேறுபடுத்துங்கள்.',
    items: [
      { fr: 'J’ai des amis.', ta: 'des = சில (un, une-இன் பன்மை)' },
      { fr: 'les livres des amis', ta: 'des = de + les (நண்பர்களின்)' },
      { fr: 'Je vais au Canada. / Je vais en France.', ta: 'நாடுகள்: ஆண்பால் → au, பெண்பால் → en (பின்னர் விரிவாக)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je vais ___ cinéma.', options: ['à le', 'au', 'aux'], answer: 1, explanation: 'à + le → au ; "à le" ஒருபோதும் இல்லை.' },
      { type: 'choice', prompt: 'Elle est ___ plage.', options: ['au', 'à la', 'aux'], answer: 1, explanation: 'plage பெண்பால் → à la (இணைவு இல்லை).' },
      { type: 'choice', prompt: 'le stylo ___ professeur', options: ['de le', 'du', 'des'], answer: 1, explanation: 'ஆசிரியரின் பேனா: de + le → du.' },
      { type: 'choice', prompt: 'Nous parlons ___ voisins.', options: ['au', 'aux', 'à les'], answer: 1, explanation: 'அண்டை வீட்டாரிடம் பேசுகிறோம்: à + les → aux.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Il rentre ___ bureau. (de + le)', answer: 'du', explanation: 'அலுவலகத்திலிருந்து திரும்புகிறான்: de + le → du.' },
      { type: 'fill', prompt: 'Tu vas ___ hôpital ? (à + l’)', answer: 'à l’', explanation: 'l’ இணையாது → à l’hôpital.' },
      { type: 'fill', prompt: 'la chambre ___ enfants (de + les)', answer: 'des', explanation: 'குழந்தைகளின் அறை: de + les → des.' },
      { type: 'fill', prompt: 'On va ___ toilettes. (à + les)', answer: 'aux', explanation: 'toilettes பன்மை: à + les → aux.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je vais à le supermarché.', answer: 'Je vais au supermarché.', explanation: 'à + le கட்டாயமாக au ஆகிறது.' },
      { type: 'fix', prompt: 'C’est le livre de le professeur.', answer: 'C’est le livre du professeur.', explanation: 'ஆசிரியரின் புத்தகம்: de + le கட்டாயமாக du ஆகிறது.' },
      { type: 'translate', prompt: 'நான் பள்ளிக்குப் போகிறேன்.', answer: 'Je vais à l’école.', explanation: 'école → l’école ; l’ இணையாது: à l’école.' },
      { type: 'translate', prompt: 'இது அண்டை வீட்டுக்காரரின் கார்.', answer: 'C’est la voiture du voisin.', explanation: 'அண்டை வீட்டுக்காரரின் = de + le voisin → du voisin.' }
    ]
  },
  summary: [
    'au = à + le ; aux = à + les ; du = de + le ; des = de + les.',
    'à la, à l’, de la, de l’ இணையாது.',
    'முதலில் article-ஐக் கண்டுபிடியுங்கள், பிறகு இணையுங்கள்.'
  ],
  conversationTips: [
    { fr: 'Je vais au travail en bus.', ta: 'உங்கள் நாளைப் பற்றிச் சொல்ல: au travail, à l’école, au marché.' },
    { fr: 'La gare, c’est loin du centre ?', ta: 'தூரம் கேட்க: loin du / de la / des + இடம்.' },
    { fr: 'Je viens du Sri Lanka.', ta: 'நாட்டைச் சொல்ல: le Sri Lanka → du Sri Lanka ; la France → de France (பின்னர் விரிவாக).' }
  ]
};

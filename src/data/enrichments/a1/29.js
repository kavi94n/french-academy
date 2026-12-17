// Leçon A1-29 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "-க்கு", "-இல்", "-இலிருந்து", "-உடைய" என்று பல உருபுகள் உள்ளன. பிரெஞ்சில் à, de என்ற இரண்டு சிறிய சொற்கள் இவற்றில் பலவற்றைச் செய்கின்றன: à = செல்லும் இடம், இருக்கும் இடம், நேரம் ; de = தொடக்க இடம், உடைமை (possession), உள்ளடக்கம். இரண்டும் article-உடன் இணைகின்றன: au, aux, du, des.',
    mistakes: [
      { wrong: 'le livre à Paul', right: 'le livre de Paul', why: 'உடைமைக்கு (possession) de.' },
      { wrong: 'Je suis en la maison.', right: 'Je suis à la maison.', why: 'வீட்டில் = à la maison.' },
      { wrong: 'une tasse à café (நிரம்பிய காபி என்ற பொருளில்)', right: 'une tasse de café', why: 'உள்ளடக்கத்துக்கு de ; à = பயன்பாடு.' }
    ],
    tip: '"யாருடைய?" என்று கேட்டால் de, "எங்கே? எப்போது?" என்று கேட்டால் பெரும்பாலும் à.'
  },
  objectives: [
    'à கொண்டு இடம், நேரம், வழிமுறையைச் சொல்லுதல்.',
    'de கொண்டு தொடக்க இடம், உடைமை (possession), உள்ளடக்கத்தைச் சொல்லுதல்.',
    'à, de ஆகியவற்றை article-உடன் இணைத்தல் (au, aux, du, des).'
  ],
  details: [
    {
      title: 'à: இடம், நேரம், வழி',
      ta: 'à என்ற சிறு சொல் பல பொருள்களில் வருகிறது. ஒருவர் இருக்கும் அல்லது செல்லும் இடம்: "Je suis à la maison". ஒரு நிகழ்வின் நேரம்: "à huit heures". நடந்து அல்லது சைக்கிளில் போவது: "à pied". ஒரு பொருளின் பயன்பாடு: காபி குடிக்கும் கோப்பை. தமிழில் "-க்கு", "-இல்" என்று வெவ்வேறு உருபுகள் வருமிடத்தில் பிரெஞ்சில் பெரும்பாலும் à ஒன்றே. ஆண்பால் article-உடன் au, பன்மையுடன் aux ஆகிறது.'
    },
    {
      title: 'de: தொடக்கம், உடைமை (possession), உள்ளடக்கம்',
      ta: 'de என்பதும் பல பொருள்களில் வருகிறது. ஒருவர் வரும் இடம்: "Je viens de Jaffna" (யாழ்ப்பாணத்திலிருந்து). உடைமை (possession): "la voiture de mon père" (என் அப்பாவின் கார்); தமிழில் "அப்பாவின் கார்" என்று உடையவர் முன்னால் வருகிறார், பிரெஞ்சில் பின்னால். உள்ளடக்கம் அல்லது அளவு: "un verre d’eau" (ஒரு கிளாஸ் தண்ணீர்). ஆண்பால் article-உடன் du, பன்மையுடன் des ஆகிறது.'
    },
    {
      title: 'ஒரே பொருள், இரண்டு பொருள்',
      ta: 'à, de என்ற தேர்வு பொருளை மாற்றும். காலியான காபிக் கோப்பை une tasse à café, காபி நிரம்பிய கோப்பை une tasse de café. ஒரு இடத்துக்குப் போவது à, அங்கிருந்து திரும்புவது de: "Je vais à la gare", "Je reviens de la gare". உடைமையைச் (possession) சொல்ல எப்போதும் de; "Paul-உடைய புத்தகம்" என்பதை "le livre de Paul" என்று சொல்லுங்கள்.'
    }
  ],
  rules: [
    { fr: 'à : lieu (à Paris), heure (à 8 h), moyen (à pied), usage (tasse à café)', ta: 'à-வின் பயன்பாடுகள்' },
    { fr: 'de : origine (de Paris), possession (de Paul), contenu (verre d’eau)', ta: 'de-வின் பயன்பாடுகள்' },
    { fr: 'à + le → au · à + les → aux · de + le → du · de + les → des', ta: 'article-உடன் இணைப்பு' }
  ],
  formation: [
    { pattern: 'nom + de + possesseur', ta: 'la maison de mes parents (என் பெற்றோரின் வீடு)' },
    { pattern: 'récipient + de + contenu', ta: 'une bouteille d’eau, un paquet de riz' }
  ],
  examples: [
    { fr: 'Je suis à la maison ce soir.', ta: 'இன்று மாலை நான் வீட்டில் இருக்கிறேன்.' },
    { fr: 'Le cours commence à neuf heures.', ta: 'வகுப்பு ஒன்பது மணிக்குத் தொடங்குகிறது.' },
    { fr: 'Je vais au travail à pied.', ta: 'நான் நடந்து வேலைக்குப் போகிறேன்.' },
    { fr: 'Elle vient de Madurai.', ta: 'அவள் மதுரையிலிருந்து வருகிறாள்.' },
    { fr: 'C’est le vélo de mon frère.', ta: 'இது என் சகோதரனின் சைக்கிள்.' },
    { fr: 'Je voudrais un verre d’eau.', ta: 'எனக்கு ஒரு கிளாஸ் தண்ணீர் வேண்டும்.' },
    { fr: 'Les jouets des enfants sont dans le salon.', ta: 'குழந்தைகளின் விளையாட்டுப் பொருட்கள் வரவேற்பறையில் இருக்கின்றன.' },
    { fr: 'J’achète un paquet de riz.', ta: 'நான் ஒரு பொட்டலம் அரிசி வாங்குகிறேன்.' }
  ],
  comparison: {
    ta: 'à-வும் de-வும் பொருளை மாற்றுகின்றன.',
    items: [
      { fr: 'une tasse à thé / une tasse de thé', ta: 'தேநீர்க் கோப்பை / ஒரு கோப்பை தேநீர்' },
      { fr: 'Je vais à Lyon. / Je viens de Lyon.', ta: 'லியோனுக்குப் போகிறேன் / லியோனிலிருந்து வருகிறேன்' },
      { fr: 'le livre de Paul', ta: 'பாலின் புத்தகம் (உடையவர் பின்னால்)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'C’est la voiture ___ mon père.', options: ['à', 'de', 'du'], answer: 1, explanation: 'உடைமை (possession) → de.' },
      { type: 'choice', prompt: 'Je rentre ___ dix heures.', options: ['à', 'de', 'en'], answer: 0, explanation: 'நேரம் → à.' },
      { type: 'choice', prompt: 'Un verre ___ lait, s’il vous plaît.', options: ['à', 'de', 'au'], answer: 1, explanation: 'உள்ளடக்கம் → de.' },
      { type: 'choice', prompt: 'Nous allons ___ cinéma.', options: ['à le', 'au', 'du'], answer: 1, explanation: 'à + le இணைந்து au ஆகிறது.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Il revient ___ bureau à six heures.', answer: 'du', explanation: 'வரும் இடம், de + le → du.' },
      { type: 'fill', prompt: 'Je vais à l’école ___ pied.', answer: 'à', explanation: 'நடந்து = à pied.' },
      { type: 'fill', prompt: 'La chambre ___ enfants est grande.', answer: 'des', explanation: 'உடைமை (possession), de + les → des.' },
      { type: 'fill', prompt: 'Une bouteille ___ eau.', answer: 'd’', accept: ["d'"], explanation: 'உள்ளடக்கம், உயிரெழுத்து → d’.' }
    ],
    hard: [
      { type: 'fix', prompt: 'C’est le sac à Priya.', answer: 'C’est le sac de Priya.', explanation: 'உடைமைக்கு (possession) de.' },
      { type: 'fix', prompt: 'Je viens de le marché.', answer: 'Je viens du marché.', explanation: 'de + le இணைந்து du ஆகிறது.' },
      { type: 'translate', prompt: 'இது என் சகோதரியின் வீடு.', answer: 'C’est la maison de ma sœur.', explanation: 'உடையவர் பின்னால், de உடன்.' },
      { type: 'translate', prompt: 'எனக்கு ஒரு கோப்பை தேநீர் வேண்டும்.', answer: 'Je voudrais une tasse de thé.', explanation: 'நிரம்பிய கோப்பை → tasse de thé.' }
    ]
  },
  summary: [
    'à = இடம், நேரம், வழி (à pied), பயன்பாடு.',
    'de = தொடக்க இடம், உடைமை (le livre de Paul), உள்ளடக்கம்.',
    'au, aux, du, des ; une tasse à café ≠ une tasse de café.'
  ],
  conversationTips: [
    { fr: 'À tout à l’heure ! / À demain !', ta: 'பிறகு சந்திப்போம்! / நாளை சந்திப்போம்!' },
    { fr: 'C’est le numéro de qui ?', ta: 'இது யாருடைய எண் என்று கேட்க.' },
    { fr: 'Une carafe d’eau, s’il vous plaît.', ta: 'உணவகத்தில் இலவசக் குடிநீர் கேட்க.' }
  ]
};

// Notes contrastives pour les tamoulophones, niveau A2 (forme : voir a1.js).
// À FAIRE RELIRE par un enseignant de FLE tamoulophone avant la publication.
export default {
  9: {
    contrast:
      'தமிழில் "அவனைப் பார்த்தேன்", "அவனுக்குக் கொடுத்தேன்" என்று வேற்றுமை உருபு (-ஐ, -க்கு) சேர்க்கிறோம். பிரெஞ்சில் COD (le, la, les ≈ -ஐ) மற்றும் COI (lui, leur ≈ -க்கு) பிரதிப்பெயர்கள் (pronom) வினைக்கு முன் வரும்: Je le vois (நான் அவனைப் பார்க்கிறேன்), Je lui parle (நான் அவனிடம் பேசுகிறேன்).',
    mistakes: [
      { wrong: 'Je vois le.', right: 'Je le vois.', why: 'பிரதிப்பெயர் (pronom) வினைக்கு முன்.' },
      { wrong: 'Je la téléphone.', right: 'Je lui téléphone.', why: 'téléphoner à quelqu’un → COI (lui).' }
    ],
    examples: [
      { fr: 'Tu connais Marie ? — Oui, je la connais.', ta: 'உனக்கு மரியைத் தெரியுமா? — ஆம், அவளைத் தெரியும்.' },
      { fr: 'Je leur écris une lettre.', ta: 'நான் அவர்களுக்கு ஒரு கடிதம் எழுதுகிறேன்.' }
    ],
    tip: 'வினைக்குப் பின் "à" வந்தால் (parler à, donner à) → lui / leur.'
  },
  12: {
    contrast:
      'தமிழில் "நான் ரொட்டி சாப்பிடுகிறேன்" — எவ்வளவு என்று சொல்லத் தேவையில்லை. பிரெஞ்சில் எண்ணமுடியாத அளவைக் குறிக்க partitif (du, de la, de l’, des) கட்டாயம்: Je mange du pain. மறுப்பில் இது "de" ஆகிவிடும்: Je ne mange pas de pain.',
    mistakes: [
      { wrong: 'Je bois eau.', right: 'Je bois de l’eau.', why: 'அளவுக் குறி கட்டாயம்.' },
      { wrong: 'Je ne veux pas du café.', right: 'Je ne veux pas de café.', why: 'மறுப்பில் du → de.' }
    ],
    examples: [
      { fr: 'Tu veux du thé ?', ta: 'உனக்குக் கொஞ்சம் தேநீர் வேண்டுமா?' },
      { fr: 'Il y a de la soupe.', ta: 'சூப் இருக்கிறது.' }
    ],
    tip: 'விருப்பம் சொல்லும்போது le/la (J’aime le café), சாப்பிடும்/குடிக்கும் அளவுக்கு du/de la (Je bois du café).'
  },
  15: {
    contrast:
      'தமிழில் "நான் படித்த புத்தகம்" என்று வினையெச்சத்தைப் பெயர்ச்சொல்லுக்கு முன் வைக்கிறோம். பிரெஞ்சில் பெயர்ச்சொல் முதலில், பிறகு qui / que / où கொண்ட வாக்கியம்: le livre que j’ai lu. qui = எழுவாய் (செய்பவர்), que = செயப்படுபொருள் (complément), où = இடம் அல்லது காலம்.',
    mistakes: [
      { wrong: 'l’homme que parle', right: 'l’homme qui parle', why: 'பேசுபவர் எழுவாய் (sujet) → qui.' },
      { wrong: 'la ville que j’habite', right: 'la ville où j’habite', why: 'இடம் → où.' }
    ],
    examples: [
      { fr: 'C’est le film que j’aime.', ta: 'இது நான் விரும்பும் படம்.' },
      { fr: 'La femme qui chante est ma sœur.', ta: 'பாடும் பெண் என் சகோதரி.' }
    ],
    tip: 'qui-க்குப் பின் உடனே வினை வரும்; que-க்குப் பின் ஒரு எழுவாய் (je, tu, il…) வரும்.'
  },
  35: {
    contrast:
      'தமிழில் "சாப்பிட்டேன்" (முடிந்த செயல்), "சாப்பிட்டுக்கொண்டிருந்தேன்" (தொடர்ந்த செயல்) என்று வேறுபடுத்துகிறோம். பிரெஞ்சிலும் இதே போல: passé composé = முடிந்த ஒரு நிகழ்வு; imparfait = பின்னணி, பழக்கம், விவரிப்பு. Je regardais la télé quand tu as appelé — "நீ அழைத்தபோது நான் டிவி பார்த்துக்கொண்டிருந்தேன்".',
    mistakes: [
      { wrong: 'Quand j’ai été petit, …', right: 'Quand j’étais petit, …', why: 'சிறுவயது விவரிப்பு → imparfait.' },
      { wrong: 'Hier, je mangeais une pizza à midi.', right: 'Hier, j’ai mangé une pizza à midi.', why: 'முடிந்த ஒரே நிகழ்வு → passé composé.' }
    ],
    examples: [
      { fr: 'Il pleuvait, alors je suis resté à la maison.', ta: 'மழை பெய்துகொண்டிருந்தது, அதனால் நான் வீட்டிலேயே இருந்தேன்.' },
      { fr: 'Chaque été, nous allions en Inde.', ta: 'ஒவ்வொரு கோடையிலும் நாங்கள் இந்தியா போவோம்.' }
    ],
    tip: '"…கொண்டிருந்தேன்" அல்லது "…வழக்கம்" என்று தமிழில் சொல்ல முடிந்தால் → பெரும்பாலும் imparfait.'
  }
};

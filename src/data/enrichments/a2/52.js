// Leçon A2-52 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "என் பையைத் திருடிவிட்டார்கள்" என்று செய்தவர் தெரியாதபோது பன்மை வினை வருகிறது. பிரெஞ்சில் அதற்கு on பயன்படுகிறது: On m’a volé mon sac. பிரச்சினைகளைச் சொல்ல passé composé, பழுதைச் சொல்ல நிகழ்காலம் (Ça ne marche pas, C’est en panne).',
    mistakes: [
      { wrong: 'Mon sac est volé.', right: 'On m’a volé mon sac.', why: 'செய்தவர் தெரியாதபோது on + passé composé.' },
      { wrong: 'La machine est en pannée.', right: 'La machine est en panne.', why: 'en panne மாறாத தொடர்.' },
      { wrong: 'J’ai manqué le train. (பேச்சில் புரியலாம், ஆனால்)', right: 'J’ai raté le train.', why: 'தவறவிடுதல் → rater (பொதுவான சொல்).' }
    ],
    tip: 'புகார் அளிக்க: "Je voudrais porter plainte." ; அடையாள ஆவணம் தொலைந்தால் "faire une déclaration de perte".'
  },
  objectives: [
    'தொலைதல், திருட்டு, தவறவிடுதல் போன்ற சம்பவங்களை passé composé-இல் சொல்லுதல் (on m’a volé…).',
    'பழுது, கசிவு போன்ற வீட்டுப் பிரச்சினைகளை விவரித்தல் (Ça ne marche pas, en panne, une fuite).',
    'உதவி கேட்டல், புகார் அளித்தல், தொலைந்த பொருள் அலுவலகத்தைத் தேடுதல்.'
  ],
  details: [
    {
      title: 'நடந்ததைச் சொல்லுதல்',
      ta: 'ஒரு சம்பவத்தைச் சொல்ல passé composé பயன்படுகிறது: "J’ai perdu mon portefeuille" (பணப்பையைத் தொலைத்தேன்), "J’ai raté mon train" (ரயிலைத் தவறவிட்டேன்). செய்தவர் யார் என்று தெரியாதபோது on, அதன் பின் மறைமுகப் பொருள் (COI) பிரதிப்பெயர் (pronom): "On m’a volé mon téléphone" (என் கைப்பேசியைத் திருடிவிட்டார்கள்). எப்போது, எங்கே என்பதையும் சேர்த்தால் உதவி செய்பவருக்கு எளிதாகும்: "ce matin, dans le métro".'
    },
    {
      title: 'பழுதும் வீட்டுப் பிரச்சினைகளும்',
      ta: 'ஒரு கருவி வேலை செய்யாதபோது மூன்று எளிய வழிகள்: "Ça ne marche pas" (வேலை செய்யவில்லை), "C’est en panne" (பழுதாகிவிட்டது), "C’est cassé" (உடைந்துவிட்டது). வீட்டில் தண்ணீர்க் கசிவு, மின்சாரம் இல்லாமை, வெப்பமூட்டி வேலை செய்யாமை போன்றவற்றை வீட்டு உரிமையாளரிடம் அல்லது கட்டடப் பொறுப்பாளரிடம் சொல்ல வேண்டியிருக்கும். பிரச்சினை எப்போது தொடங்கியது என்று "depuis" கொண்டு சொல்லுங்கள் (பாடம் A2-32).'
    },
    {
      title: 'உதவி கேட்டலும் புகாரும்',
      ta: 'உதவி கேட்க மரியாதையான கோரிக்கை வடிவங்களைப் பயன்படுத்துங்கள் (பாடம் A2-39): "Pouvez-vous m’aider ?". திருட்டுக்குக் காவல் நிலையத்தில் புகார் அளிக்கலாம்: "porter plainte". பல நேரங்களில் இணையத்தில் முன்கூட்டியே புகார் பதிவு செய்யலாம். ரயில் நிலையங்களிலும் விமான நிலையங்களிலும் தொலைந்த பொருள் அலுவலகம் உள்ளது. அடையாள ஆவணம் தொலைந்தால் இழப்பு அறிவிப்பு செய்ய வேண்டும்; அதன் சான்று பின்னர் தேவைப்படும்.'
    }
  ],
  rules: [
    { fr: 'J’ai perdu … · J’ai oublié … · J’ai raté … · On m’a volé …', ta: 'சம்பவங்கள் (passé composé)' },
    { fr: 'Ça ne marche pas · C’est en panne · C’est cassé · Il y a une fuite d’eau · Il n’y a plus d’électricité', ta: 'பழுது' },
    { fr: 'Pouvez-vous m’aider ? · porter plainte · une déclaration de perte · les objets trouvés', ta: 'உதவி, புகார்' },
    { fr: 'depuis + durée : La machine est en panne depuis hier.', ta: 'எப்போதிலிருந்து' }
  ],
  formation: [
    { pattern: 'On + m’ / lui + a volé + objet + lieu / moment', ta: 'On m’a volé mon sac dans le bus.' },
    { pattern: 'objet + est en panne + depuis + durée', ta: 'Le chauffage est en panne depuis trois jours.' }
  ],
  examples: [
    { fr: 'J’ai perdu mon portefeuille dans le métro.', ta: 'மெட்ரோவில் என் பணப்பையைத் தொலைத்துவிட்டேன்.' },
    { fr: 'On m’a volé mon téléphone ce matin.', ta: 'இன்று காலை என் கைப்பேசியைத் திருடிவிட்டார்கள்.' },
    { fr: 'J’ai raté le dernier bus.', ta: 'கடைசிப் பேருந்தைத் தவறவிட்டேன்.' },
    { fr: 'La machine à laver est en panne.', ta: 'சலவை இயந்திரம் பழுதாகிவிட்டது.' },
    { fr: 'Il y a une fuite d’eau dans la salle de bains.', ta: 'குளியலறையில் தண்ணீர் கசிகிறது.' },
    { fr: 'Le chauffage ne marche pas depuis hier.', ta: 'நேற்றிலிருந்து வெப்பமூட்டி வேலை செய்யவில்லை.' },
    { fr: 'Je voudrais porter plainte pour un vol.', ta: 'ஒரு திருட்டுக்குப் புகார் அளிக்க விரும்புகிறேன்.' },
    { fr: 'Où sont les objets trouvés, s’il vous plaît ?', ta: 'தொலைந்த பொருட்கள் அலுவலகம் எங்கே, தயவுசெய்து?' }
  ],
  comparison: {
    ta: 'சம்பவம் ↔ நிலை.',
    items: [
      { fr: 'J’ai cassé mon téléphone.', ta: 'நான் உடைத்தேன் (செயல்)' },
      { fr: 'Mon téléphone est cassé.', ta: 'உடைந்திருக்கிறது (நிலை)' },
      { fr: 'Mon téléphone ne marche pas.', ta: 'வேலை செய்யவில்லை (விளைவு)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'J’ai ___ mes clés. (தொலைத்தேன்)', options: ['perdu', 'volé', 'raté'], answer: 0, explanation: 'தொலை → perdre → perdu.' },
      { type: 'choice', prompt: 'On m’a ___ mon sac. (திருடினார்கள்)', options: ['perdu', 'volé', 'cassé'], answer: 1, explanation: 'திருடு → voler → volé.' },
      { type: 'choice', prompt: 'La voiture est en ___ .', options: ['panne', 'fuite', 'plainte'], answer: 0, explanation: 'பழுது → en panne.' },
      { type: 'choice', prompt: 'J’ai ___ le train. (தவறவிட்டேன்)', options: ['raté', 'volé', 'trouvé'], answer: 0, explanation: 'தவறவிடு → rater.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Il y a une ___ d’eau dans la cuisine.', answer: 'fuite', explanation: 'கசிவு → une fuite.' },
      { type: 'fill', prompt: 'Je voudrais porter ___ .', answer: 'plainte', explanation: 'புகார் → porter plainte.' },
      { type: 'fill', prompt: 'Le chauffage ne marche pas ___ hier.', answer: 'depuis', explanation: 'எப்போதிலிருந்து → depuis.' },
      { type: 'fill', prompt: 'Où sont les objets ___ ?', answer: 'trouvés', explanation: 'சரியான வடிவம்: les objets trouvés.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Mon portefeuille est volé dans le bus.', answer: 'On m’a volé mon portefeuille dans le bus.', accept: ["On m'a volé mon portefeuille dans le bus."], explanation: 'செய்தவர் தெரியாதபோது on + passé composé.' },
      { type: 'fix', prompt: 'La télé est en pannée.', answer: 'La télé est en panne.', explanation: 'en panne மாறாது.' },
      { type: 'translate', prompt: 'இன்று காலை என் கைப்பேசியைத் திருடிவிட்டார்கள்.', answer: 'On m’a volé mon téléphone ce matin.', accept: ["On m'a volé mon téléphone ce matin.", 'Ce matin, on m’a volé mon téléphone.', "Ce matin, on m'a volé mon téléphone."], explanation: 'சரியான வடிவம்: on + m’ + a volé.' },
      { type: 'translate', prompt: 'சலவை இயந்திரம் பழுதாகிவிட்டது.', answer: 'La machine à laver est en panne.', explanation: 'சரியான வடிவம்: en panne.' }
    ]
  },
  summary: [
    'J’ai perdu / oublié / raté… ; On m’a volé… (passé composé).',
    'Ça ne marche pas, en panne, cassé, une fuite d’eau ; depuis + காலம்.',
    'Pouvez-vous m’aider ? porter plainte, les objets trouvés.'
  ],
  conversationTips: [
    { fr: 'Ce n’est pas grave.', ta: 'பரவாயில்லை, பெரிய விஷயம் இல்லை.' },
    { fr: 'Qu’est-ce qui s’est passé ?', ta: 'என்ன நடந்தது?' },
    { fr: 'Vous pouvez envoyer un technicien ?', ta: 'ஒரு தொழில்நுட்பரை அனுப்ப முடியுமா?' }
  ]
};

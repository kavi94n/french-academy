// Leçon B2-10 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழ் முறைசார் கடிதத்தில் "மதிப்பிற்குரிய ஐயா," என்று தொடங்கி "இப்படிக்கு, தங்கள் உண்மையுள்ள," என்று முடிக்கிறோம். பிரெஞ்சுக் கடிதத்தில் தொடக்கமும் முடிவும் இன்னும் நிலையானவை, நீண்டவை. "vous" எப்போதும்; "Cher Monsieur" நன்கு தெரிந்தவருக்கு மட்டும். நிர்வாகம், முதலாளி, உரிமையாளருக்கு எழுதும்போது இந்த விதிகள் மிகவும் முக்கியம்.',
    mistakes: [
      { wrong: 'Cher Monsieur le directeur,', right: 'Monsieur le Directeur,', why: 'தெரியாதவருக்கு Cher இல்லை.' },
      { wrong: 'Je vous écris pour vous demander svp…', right: 'Je vous serais reconnaissant de bien vouloir…', why: 'முறையான கடிதத்தில் சுருக்கங்கள் இல்லை; நிபந்தனை வினை மரியாதை.' },
      { wrong: 'Bisous / Cordialement bien à vous', right: 'Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.', why: 'நிலையான மரியாதைச் சொற்றொடர்.' }
    ],
    tip: 'மின்னஞ்சலில் சுருக்கமான முடிவு ஏற்கப்படுகிறது: "Cordialement," அல்லது "Bien cordialement,".'
  },
  objectives: [
    'முறைசார் கடிதத்தை அதன் பகுதிகளுடன் அமைத்தல் (அனுப்புநர், பெறுநர், இடம்-தேதி, பொருள், விளிப்பு, உடல், முடிவு).',
    'நோக்கத்தைச் சொல்லும், கோரிக்கை வைக்கும் நிலையான தொடர்களைப் பயன்படுத்துதல் (Je vous écris afin de…, Je vous serais reconnaissant de…).',
    'சூழலுக்கு ஏற்ற முடிவுச் சொற்றொடரைத் தேர்ந்தெடுத்தல் (கடிதம் / மின்னஞ்சல்).'
  ],
  details: [
    {
      title: 'கடிதத்தின் அமைப்பு',
      ta: 'பிரெஞ்சு முறைசார் கடிதத்துக்கு நிலையான அமைப்பு உள்ளது. மேலே இடதுபுறம் அனுப்புநரின் பெயரும் முகவரியும்; வலதுபுறம் பெறுநரின் பெயரும் முகவரியும்; அதன் கீழ் இடமும் தேதியும்; பின் "Objet" (பொருள்): கடிதத்தின் நோக்கம் ஒரு வரியில். அதன் பின் விளிப்பு: பெயர் தெரியாவிட்டால் "Madame, Monsieur," என்று எழுதுங்கள். உடல் பகுதி மூன்று பத்திகள்: சூழல், கோரிக்கை, முடிவு. இறுதியில் மரியாதைச் சொற்றொடரும் கையொப்பமும்.'
    },
    {
      title: 'நோக்கமும் கோரிக்கையும்',
      ta: 'முதல் பத்தியில் ஏன் எழுதுகிறீர்கள் என்று தெளிவாகச் சொல்லுங்கள்: "… க்காக உங்களுக்கு எழுதுகிறேன்", "நமது தொலைபேசி உரையாடலைத் தொடர்ந்து", "… தேதியிட்ட உங்கள் கடிதத்துக்குப் பதிலாக" (பிரெஞ்சு வடிவங்கள் விதிகள் பகுதியில்). கோரிக்கை வைக்க நிபந்தனை வினை மரியாதையைக் காட்டுகிறது: "… செய்தால் நன்றியுடையவனாக இருப்பேன்". எப்போதும் "vous"; சுருக்கங்கள், உணர்ச்சிக் குறிகள், பேச்சு நடைச் சொற்கள் இல்லை. வாக்கியங்கள் சுருக்கமாகவும் தெளிவாகவும் இருக்க வேண்டும்.'
    },
    {
      title: 'முடிவுச் சொற்றொடர்கள்',
      ta: 'முடிவுப் பத்தி பொதுவாக "உங்கள் பதிலை எதிர்பார்த்து," என்று தொடங்குகிறது. அதன் பின் மரியாதைச் சொற்றொடர்: "Veuillez agréer, …, l’expression de mes salutations distinguées". இதில் விளிப்பில் பயன்படுத்திய அதே சொற்களை மீண்டும் எழுத வேண்டும் (Madame, Monsieur அல்லது Monsieur le Directeur). மின்னஞ்சலில் இது மிக நீளமாகத் தோன்றும்; அங்கே "Cordialement," போதுமானது. இந்த அமைப்பு DELF B2 எழுத்துத் தேர்விலும் வேலைத் தேடலிலும் பயன்படுகிறது.'
    }
  ],
  rules: [
    { fr: 'expéditeur · destinataire · lieu et date · Objet : … · Madame, Monsieur, · corps · formule de politesse · signature', ta: 'அமைப்பு' },
    { fr: 'Je vous écris afin de… · Suite à notre conversation… · En réponse à votre courrier du…', ta: 'நோக்கம்' },
    { fr: 'Je vous serais reconnaissant(e) de bien vouloir… · Pourriez-vous… ?', ta: 'மரியாதையான கோரிக்கை' },
    { fr: 'Dans l’attente de votre réponse, veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées. · Cordialement, (courriel)', ta: 'முடிவு' }
  ],
  formation: [
    { pattern: 'Je vous serais reconnaissant(e) de bien vouloir + infinitif', ta: 'Je vous serais reconnaissant de bien vouloir me rembourser.' },
    { pattern: 'Objet : + nom (demande, réclamation, candidature…)', ta: 'Objet : demande de remboursement' }
  ],
  examples: [
    { fr: 'Objet : demande de rendez-vous', ta: 'பொருள்: சந்திப்புக் கோரிக்கை' },
    { fr: 'Madame, Monsieur,', ta: 'மதிப்பிற்குரிய ஐயா / அம்மையீர்,' },
    { fr: 'Je vous écris afin de signaler un problème de chauffage.', ta: 'வெப்பமூட்டல் பிரச்சினையைத் தெரிவிக்க உங்களுக்கு எழுதுகிறேன்.' },
    { fr: 'Suite à notre conversation téléphonique, je vous envoie les documents demandés.', ta: 'நமது தொலைபேசி உரையாடலைத் தொடர்ந்து, கேட்கப்பட்ட ஆவணங்களை அனுப்புகிறேன்.' },
    { fr: 'Je vous serais reconnaissant de bien vouloir me répondre rapidement.', ta: 'விரைவில் பதிலளித்தால் நன்றியுடையவனாக இருப்பேன்.' },
    { fr: 'Vous trouverez ci-joint une copie de la facture.', ta: 'இத்துடன் விலைப்பட்டியலின் நகலை இணைத்துள்ளேன்.' },
    { fr: 'Dans l’attente de votre réponse, …', ta: 'உங்கள் பதிலை எதிர்பார்த்து, …' },
    { fr: 'Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.', ta: 'என் மரியாதையான வணக்கங்களை ஏற்றுக்கொள்ளுங்கள்.' }
  ],
  comparison: {
    ta: 'கடிதம் ↔ மின்னஞ்சல் ↔ நண்பர்.',
    items: [
      { fr: 'Veuillez agréer… salutations distinguées.', ta: 'முறையான கடிதம்' },
      { fr: 'Cordialement, / Bien cordialement,', ta: 'தொழில்முறை மின்னஞ்சல்' },
      { fr: 'À bientôt, / Bises,', ta: 'நண்பர்கள், குடும்பம்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Destinataire inconnu : ___', options: ['Madame, Monsieur,', 'Cher ami,', 'Salut,'], answer: 0, explanation: 'பெயர் தெரியாது → Madame, Monsieur.' },
      { type: 'choice', prompt: 'Dans une lettre formelle, on utilise…', options: ['vous', 'tu', 'on'], answer: 0, explanation: 'எப்போதும் vous.' },
      { type: 'choice', prompt: 'Pour indiquer les documents joints : Vous trouverez ___ …', options: ['ci-joint', 'ici', 'avec ça'], answer: 0, explanation: 'சரியான வடிவம்: ci-joint.' },
      { type: 'choice', prompt: 'Fin d’un courriel professionnel : ___', options: ['Cordialement,', 'Bisous,', 'Ciao,'], answer: 0, explanation: 'மின்னஞ்சல் → Cordialement.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Je vous écris ___ de signaler un problème. (… க்காக)', answer: 'afin', explanation: 'சரியான வடிவம்: afin de.' },
      { type: 'fill', prompt: 'Je vous serais ___ de bien vouloir répondre. (நன்றியுடைய)', answer: 'reconnaissant', accept: ['reconnaissante'], explanation: 'சரியான வடிவம்: reconnaissant(e).' },
      { type: 'fill', prompt: 'Dans l’___ de votre réponse, …', answer: 'attente', explanation: 'சரியான வடிவம்: dans l’attente de.' },
      { type: 'fill', prompt: '___ à notre conversation, je vous envoie le dossier. (தொடர்ந்து)', answer: 'Suite', explanation: 'சரியான வடிவம்: Suite à.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Cher Monsieur le directeur, je t’écris pour…', answer: 'Monsieur le Directeur, je vous écris pour…', explanation: 'Cher இல்லை; vous.' },
      { type: 'fix', prompt: 'Je veux que vous me répondez vite.', answer: 'Je vous serais reconnaissant de bien vouloir me répondre rapidement.', accept: ['Je vous serais reconnaissante de bien vouloir me répondre rapidement.'], explanation: 'மரியாதையான கோரிக்கை.' },
      { type: 'translate', prompt: 'இத்துடன் விலைப்பட்டியலின் நகலை இணைத்துள்ளேன்.', answer: 'Vous trouverez ci-joint une copie de la facture.', explanation: 'சரியான வடிவம்: Vous trouverez ci-joint.' },
      { type: 'translate', prompt: 'வெப்பமூட்டல் பிரச்சினையைத் தெரிவிக்க உங்களுக்கு எழுதுகிறேன்.', answer: 'Je vous écris afin de signaler un problème de chauffage.', accept: ['Je vous écris pour signaler un problème de chauffage.'], explanation: 'சரியான வடிவம்: afin de / pour.' }
    ]
  },
  summary: [
    'அமைப்பு: அனுப்புநர், பெறுநர், இடம்-தேதி, Objet, Madame Monsieur, உடல் (மூன்று பத்திகள்), முடிவு.',
    'Je vous écris afin de…, Suite à…, Je vous serais reconnaissant(e) de bien vouloir…, ci-joint.',
    'Veuillez agréer… salutations distinguées (கடிதம்); Cordialement (மின்னஞ்சல்).'
  ],
  conversationTips: [
    { fr: 'Tu peux relire ma lettre ?', ta: 'என் கடிதத்தைத் திருத்திப் பார்க்க முடியுமா?' },
    { fr: 'Il faut l’envoyer en recommandé.', ta: 'அதைப் பதிவுத் தபாலில் அனுப்ப வேண்டும்.' },
    { fr: 'J’attends toujours leur réponse.', ta: 'இன்னும் அவர்களுடைய பதிலுக்காகக் காத்திருக்கிறேன்.' }
  ]
};

// Leçon A2-43 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'பிரான்ஸில் சம்பளம், வாடகை, உதவித்தொகை எல்லாம் வங்கிக் கணக்கு வழியாகவே நடக்கின்றன; ரொக்கப் பரிமாற்றம் குறைவு. வங்கிக் கணக்கு விவரத் தாள் (le RIB) வேலை, வீடு, நிர்வாகம் எல்லாவற்றுக்கும் கேட்கப்படுகிறது. வங்கிச் சொற்களைத் தெரிந்துகொள்வது மோசடிகளில் இருந்து பாதுகாக்கவும் உதவுகிறது.',
    mistakes: [
      { wrong: 'Je voudrais prendre de l’argent de la banque.', right: 'Je voudrais retirer de l’argent.', why: 'பணம் எடுத்தல் = retirer de l’argent.' },
      { wrong: 'Je fais un virement à mon frère de 100 euros.', right: 'Je fais un virement de 100 euros à mon frère.', why: 'தொகை முதலில், பின் பெறுபவர்.' },
      { wrong: 'Je dépose de l’argent au distributeur pour avoir du liquide.', right: 'Je retire de l’argent au distributeur.', why: 'ரொக்கம் பெற → retirer ; déposer = செலுத்துதல்.' }
    ],
    tip: 'உங்கள் வங்கி அட்டையின் ரகசிய எண்ணை (le code) யாரிடமும், வங்கி ஊழியர் என்று சொல்பவரிடம் கூட, தொலைபேசியில் சொல்லாதீர்கள்.'
  },
  objectives: [
    'வங்கிக் கணக்கு, அட்டை, பணப் பரிமாற்றம் பற்றிய சொற்களைப் பயன்படுத்துதல்.',
    'வங்கியில் கணக்குத் திறத்தல், சிக்கலைத் தெரிவித்தல் போன்ற உரையாடல்களை நடத்துதல்.',
    'மோசடி எச்சரிக்கைச் சொற்களைப் புரிந்துகொள்ளுதல்.'
  ],
  details: [
    {
      title: 'கணக்கும் ஆவணங்களும்',
      ta: 'வங்கிக் கணக்கு திறக்க (ouvrir un compte) அடையாள ஆவணம், முகவரிச் சான்று போன்றவை கேட்கப்படும். கணக்கு திறந்ததும் வங்கிக் கணக்கு விவரத் தாள் (le RIB) கிடைக்கும்; அதில் உங்கள் கணக்கு எண் (l’IBAN) இருக்கும். வேலை கொடுப்பவர், வீட்டு உரிமையாளர், நிர்வாக அலுவலகங்கள் இதைக் கேட்பார்கள். வங்கி ஆலோசகர் le conseiller; சந்திப்புக்கு "prendre rendez-vous avec mon conseiller".'
    },
    {
      title: 'பணச் செயல்கள்',
      ta: 'பணம் எடுக்கும் இயந்திரத்தில் பணம் எடுத்தல் retirer de l’argent; கணக்கில் பணம் செலுத்துதல் déposer; ஒரு கணக்கிலிருந்து இன்னொன்றுக்கு அனுப்புதல் faire un virement. மாதந்தோறும் தானாகப் பிடிக்கப்படும் கட்டணம் (மின்சாரம், தொலைபேசி) un prélèvement. கணக்கு நிலை le solde; கணக்கில் பணம் இல்லாமல் கடனில் போதல் être à découvert. ரொக்கம் les espèces அல்லது le liquide; சில்லறை la monnaie.'
    },
    {
      title: 'சிக்கல்களும் பாதுகாப்பும்',
      ta: 'அட்டை தொலைந்தால் அல்லது திருடப்பட்டால் உடனே தடுக்க வேண்டும்: "Je voudrais faire opposition sur ma carte". இயந்திரம் அட்டையை விழுங்கிவிட்டால்: "Le distributeur a avalé ma carte". மோசடிச் செய்திகள் (une arnaque) பெரும்பாலும் அவசரம் காட்டி ரகசிய எண்ணைக் கேட்கின்றன; உண்மையான வங்கி அப்படிக் கேட்பதில்லை. சந்தேகம் இருந்தால் உங்கள் வங்கிக் கிளையை நேரடியாக அழையுங்கள்.'
    }
  ],
  rules: [
    { fr: 'ouvrir un compte · le RIB · l’IBAN · le conseiller', ta: 'கணக்கு' },
    { fr: 'retirer · déposer · faire un virement · un prélèvement', ta: 'பணச் செயல்கள்' },
    { fr: 'le solde · être à découvert · les espèces · la monnaie', ta: 'கணக்கு நிலை, பணம்' },
    { fr: 'faire opposition · une arnaque · le code (secret)', ta: 'பாதுகாப்பு' }
  ],
  formation: [
    { pattern: 'Je voudrais + infinitif (ouvrir un compte / faire un virement…).', ta: 'Je voudrais ouvrir un compte.' },
    { pattern: 'Je fais un virement de + somme + à + personne.', ta: 'Je fais un virement de 200 euros à ma mère.' }
  ],
  examples: [
    { fr: 'Je voudrais ouvrir un compte, s’il vous plaît.', ta: 'நான் ஒரு கணக்கு திறக்க விரும்புகிறேன், தயவுசெய்து.' },
    { fr: 'Mon employeur me demande un RIB.', ta: 'என் வேலை கொடுப்பவர் வங்கிக் கணக்கு விவரத் தாள் கேட்கிறார்.' },
    { fr: 'Je vais retirer cinquante euros au distributeur.', ta: 'இயந்திரத்தில் ஐம்பது யூரோ எடுக்கப் போகிறேன்.' },
    { fr: 'J’ai fait un virement à mes parents au Sri Lanka.', ta: 'இலங்கையில் உள்ள என் பெற்றோருக்குப் பணம் அனுப்பினேன்.' },
    { fr: 'Le loyer est payé par prélèvement le 5 du mois.', ta: 'வாடகை மாதம் 5 ஆம் தேதி தானாகப் பிடிக்கப்படுகிறது.' },
    { fr: 'J’ai perdu ma carte, je dois faire opposition.', ta: 'என் அட்டை தொலைந்துவிட்டது, அதைத் தடுக்க வேண்டும்.' },
    { fr: 'Attention, c’est une arnaque : la banque ne demande jamais votre code.', ta: 'கவனம், இது மோசடி: வங்கி ஒருபோதும் உங்கள் ரகசிய எண்ணைக் கேட்பதில்லை.' },
    { fr: 'Vous avez de la monnaie sur vingt euros ?', ta: 'இருபது யூரோவுக்குச் சில்லறை இருக்கிறதா?' }
  ],
  comparison: {
    ta: 'ஒத்த சொற்கள், வேறு பொருள்.',
    items: [
      { fr: 'retirer / déposer', ta: 'பணம் எடுத்தல் / செலுத்துதல்' },
      { fr: 'un virement / un prélèvement', ta: 'நீங்கள் அனுப்புவது / தானாகப் பிடிக்கப்படுவது' },
      { fr: 'la monnaie / les espèces', ta: 'சில்லறை / ரொக்கம்' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Prendre de l’argent au distributeur =', options: ['retirer', 'déposer', 'virer'], answer: 0, explanation: 'பணம் எடுத்தல் = retirer.' },
      { type: 'choice', prompt: 'Le document avec vos coordonnées bancaires :', options: ['le RIB', 'le CV', 'le bail'], answer: 0, explanation: 'வங்கிக் கணக்கு விவரத் தாள் = le RIB.' },
      { type: 'choice', prompt: 'Envoyer de l’argent à un autre compte :', options: ['faire un virement', 'faire opposition', 'faire la monnaie'], answer: 0, explanation: 'பணம் அனுப்புதல் = faire un virement.' },
      { type: 'choice', prompt: 'Carte volée : il faut…', options: ['faire opposition', 'ouvrir un compte', 'retirer'], answer: 0, explanation: 'அட்டையைத் தடுத்தல் = faire opposition.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Je voudrais ___ un compte. (திறத்தல்)', answer: 'ouvrir', explanation: 'கணக்கு திறத்தல் = ouvrir un compte.' },
      { type: 'fill', prompt: 'Je n’ai pas d’espèces, je paie ___ carte.', answer: 'par', explanation: 'அட்டை மூலம் = par carte.' },
      { type: 'fill', prompt: 'Le distributeur a ___ ma carte ! (avaler)', answer: 'avalé', explanation: 'சரியான வடிவம்: passé composé: avalé.' },
      { type: 'fill', prompt: 'Mon compte est à ___ . (கடனில்)', answer: 'découvert', explanation: 'கணக்கில் கடன் = à découvert.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je voudrais prendre de l’argent de mon compte au distributeur.', answer: 'Je voudrais retirer de l’argent au distributeur.', explanation: 'பணம் எடுத்தல் = retirer.' },
      { type: 'fix', prompt: 'Je fais un virement à ma sœur de 50 euros.', answer: 'Je fais un virement de 50 euros à ma sœur.', explanation: 'தொகை முதலில், பின் பெறுபவர்.' },
      { type: 'translate', prompt: 'என் அட்டை தொலைந்துவிட்டது.', answer: 'J’ai perdu ma carte.', accept: ["J'ai perdu ma carte.", 'J’ai perdu ma carte bancaire.'], explanation: 'சரியான வடிவம்: perdre → perdu.' },
      { type: 'translate', prompt: 'நான் ஒரு கணக்கு திறக்க விரும்புகிறேன்.', answer: 'Je voudrais ouvrir un compte.', explanation: 'சரியான வடிவம்: je voudrais + ouvrir un compte.' }
    ]
  },
  summary: [
    'ouvrir un compte, le RIB, l’IBAN, le conseiller.',
    'retirer, déposer, faire un virement, un prélèvement ; le solde, à découvert.',
    'faire opposition ; வங்கி ஒருபோதும் ரகசிய எண்ணைக் கேட்பதில்லை.'
  ],
  conversationTips: [
    { fr: 'Je voudrais parler à mon conseiller.', ta: 'என் வங்கி ஆலோசகரிடம் பேச விரும்புகிறேன்.' },
    { fr: 'Les frais, c’est combien ?', ta: 'கட்டணம் எவ்வளவு?' },
    { fr: 'Je ne reconnais pas ce paiement.', ta: 'இந்தக் கட்டணம் எனக்குத் தெரியாதது (சந்தேகமான பரிவர்த்தனை).' }
  ]
};

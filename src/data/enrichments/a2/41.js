// Leçon A2-41 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'இலங்கை, இந்தியாவில் வேலை உறவுகள் பெரும்பாலும் வாய்மொழி ஒப்பந்தங்கள். பிரான்ஸில் எழுத்து ஒப்பந்தம் (le contrat de travail), சம்பளச் சீட்டு (la fiche de paie), சட்டப்பூர்வ வேலை நேரம், சம்பளத்துடன் விடுமுறை ஆகியவை முக்கியம். இவற்றின் சொற்களைப் புரிந்துகொள்வது உங்கள் உரிமைகளைப் பாதுகாக்க உதவும்.',
    mistakes: [
      { wrong: 'Je travaille en CDI depuis trois mois. (தற்காலிக வேலை என்ற பொருளில்)', right: 'Je travaille en CDD depuis trois mois.', why: 'CDI = நிரந்தர ஒப்பந்தம் ; CDD = குறிப்பிட்ட காலம்.' },
      { wrong: 'Mon salaire est 1 800.', right: 'Je gagne 1 800 euros par mois.', why: 'சம்பளம் சொல்லும் இயல்பான வடிவம்.' },
      { wrong: 'Je prends vacances.', right: 'Je prends des congés.', why: 'வேலையில் விடுமுறை = des congés (article உடன்).' }
    ],
    tip: 'உங்கள் சம்பளச் சீட்டில் உள்ள முக்கியச் சொற்களை (brut, net, heures supplémentaires) அகராதியுடன் ஒருமுறை சரிபாருங்கள்.'
  },
  objectives: [
    'வேலை இடம், ஒப்பந்தம், சம்பளம், நேரம் பற்றிய சொற்களைப் பயன்படுத்துதல்.',
    'சக ஊழியர், மேலாளருடன் எளிய உரையாடல் நடத்துதல்.',
    'தன் வேலையை விவரித்தல் (பணி, நேரம், ஒப்பந்தம்).'
  ],
  details: [
    {
      title: 'ஒப்பந்தங்கள்',
      ta: 'பிரான்ஸில் இரண்டு முக்கிய வேலை ஒப்பந்தங்கள்: CDI (முடிவு தேதி இல்லாத நிரந்தர ஒப்பந்தம்), CDD (குறிப்பிட்ட காலத்துக்கான ஒப்பந்தம்). வேலை முகமை மூலம் தற்காலிக வேலை l’intérim; அவ்வாறு வேலை செய்பவர் un intérimaire. வேலை தொடங்கும்போது ஒரு சோதனைக் காலம் (la période d’essai) இருக்கலாம். ஒப்பந்தத்தைக் கையெழுத்திடும் முன் கவனமாகப் படியுங்கள்; புரியாவிட்டால் கேளுங்கள்.'
    },
    {
      title: 'சம்பளமும் நேரமும்',
      ta: 'சம்பளம் le salaire; மொத்தச் சம்பளம் brut, கழிவுகளுக்குப் பின் கையில் கிடைப்பது net. ஒவ்வொரு மாதமும் சம்பளச் சீட்டு (la fiche de paie) கிடைக்கும். சட்டப்பூர்வ வேலை நேரம் வாரத்துக்கு 35 மணி; கூடுதல் நேரம் les heures supplémentaires. சம்பளத்துடன் விடுமுறை les congés payés, ஆண்டுக்கு ஐந்து வாரம். இரவுப் பணி, சுழற்சிப் பணி (le travail posté) போன்ற சொற்களும் கிடங்குகளில் அடிக்கடி கேட்கும்.'
    },
    {
      title: 'வேலையில் உரையாடல்',
      ta: 'சக ஊழியர், மேலாளர், முதலாளி, கூட்டம், பணி அட்டவணை ஆகியவற்றுக்கான சொற்கள் விதிகள் பகுதியில் உள்ளன. விடுமுறை கேட்கும்போது "poser des congés" என்ற தொடர் பயன்படுகிறது; நேரம் மாற்றக் கேட்கும்போது pouvoir கொண்ட மரியாதையான கேள்வி. உடல்நலக் குறைவால் வேலைக்கு வர முடியாவிட்டால் மருத்துவச் சான்றுடன் விடுப்பு எடுக்கலாம்; அதை உடனே மேலாளருக்குத் தெரிவிக்க வேண்டும். எப்போதும் மரியாதையான vous வடிவத்தைப் பயன்படுத்துங்கள், அவர்களே tu சொல்லும் வரை.'
    }
  ],
  rules: [
    { fr: 'un CDI · un CDD · l’intérim · la période d’essai', ta: 'ஒப்பந்தங்கள்' },
    { fr: 'le salaire brut / net · la fiche de paie · les heures supplémentaires', ta: 'சம்பளம்' },
    { fr: 'les congés payés · poser des congés · un arrêt maladie', ta: 'விடுமுறை, விடுப்பு' },
    { fr: 'un(e) collègue · le chef / le responsable · une réunion · le planning', ta: 'வேலை இடம்' }
  ],
  formation: [
    { pattern: 'Je travaille comme + métier + chez / dans + entreprise.', ta: 'Je travaille comme cariste chez un transporteur.' },
    { pattern: 'Je suis en CDI / en CDD / en intérim depuis + durée.', ta: 'Je suis en CDI depuis deux ans.' }
  ],
  examples: [
    { fr: 'Je travaille comme préparateur de commandes dans un entrepôt.', ta: 'நான் ஒரு கிடங்கில் ஆர்டர் தயாரிப்பாளராக வேலை செய்கிறேன்.' },
    { fr: 'J’ai signé un CDI le mois dernier.', ta: 'கடந்த மாதம் நிரந்தர ஒப்பந்தத்தில் கையெழுத்திட்டேன்.' },
    { fr: 'Je travaille de nuit cette semaine.', ta: 'இந்த வாரம் நான் இரவுப் பணியில் இருக்கிறேன்.' },
    { fr: 'Mes collègues sont sympas et mon chef est juste.', ta: 'என் சக ஊழியர்கள் நட்பானவர்கள், என் மேலாளர் நியாயமானவர்.' },
    { fr: 'Il y a une réunion d’équipe lundi à neuf heures.', ta: 'திங்கள் ஒன்பது மணிக்குக் குழுக் கூட்டம் இருக்கிறது.' },
    { fr: 'J’ai fait dix heures supplémentaires ce mois-ci.', ta: 'இந்த மாதம் பத்து மணி நேரம் கூடுதல் வேலை செய்தேன்.' },
    { fr: 'Je voudrais poser une semaine de congés en avril.', ta: 'ஏப்ரலில் ஒரு வாரம் விடுமுறை எடுக்க விரும்புகிறேன்.' },
    { fr: 'Je ne peux pas venir, je suis en arrêt maladie.', ta: 'என்னால் வர முடியாது, மருத்துவ விடுப்பில் இருக்கிறேன்.' }
  ],
  comparison: {
    ta: 'ஒப்பந்த வகைகள்.',
    items: [
      { fr: 'CDI', ta: 'நிரந்தர ஒப்பந்தம் (முடிவு தேதி இல்லை)' },
      { fr: 'CDD', ta: 'குறிப்பிட்ட கால ஒப்பந்தம்' },
      { fr: 'intérim', ta: 'வேலை முகமை மூலம் தற்காலிக வேலை' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Un contrat sans date de fin, c’est un…', options: ['CDD', 'CDI', 'stage'], answer: 1, explanation: 'முடிவு தேதி இல்லை → CDI.' },
      { type: 'choice', prompt: 'Le document qui montre le salaire chaque mois :', options: ['la fiche de paie', 'le planning', 'le CV'], answer: 0, explanation: 'சம்பளச் சீட்டு = la fiche de paie.' },
      { type: 'choice', prompt: 'Une personne qui travaille avec moi :', options: ['un client', 'un collègue', 'un patron'], answer: 1, explanation: 'சக ஊழியர் = un collègue.' },
      { type: 'choice', prompt: 'Le salaire après les cotisations :', options: ['brut', 'net', 'total'], answer: 1, explanation: 'கையில் கிடைப்பது = net.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Je travaille ___ cariste. (ஆக)', answer: 'comme', explanation: 'தொழிலாக = comme.' },
      { type: 'fill', prompt: 'En France, on a cinq semaines de congés ___ .', answer: 'payés', explanation: 'சம்பளத்துடன் விடுமுறை = congés payés.' },
      { type: 'fill', prompt: 'J’ai fait des heures ___ samedi.', answer: 'supplémentaires', explanation: 'கூடுதல் நேரம் = heures supplémentaires.' },
      { type: 'fill', prompt: 'Je suis malade, je suis en ___ maladie.', answer: 'arrêt', explanation: 'மருத்துவ விடுப்பு = arrêt maladie.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je prends vacances en août.', answer: 'Je prends des congés en août.', accept: ['Je prends des vacances en août.'], explanation: 'article தேவை: des congés.' },
      { type: 'fix', prompt: 'Mon salaire est 1 800.', answer: 'Je gagne 1 800 euros par mois.', accept: ['Mon salaire est de 1 800 euros.'], explanation: 'இயல்பான வடிவம்: je gagne … par mois.' },
      { type: 'translate', prompt: 'நான் இரண்டு ஆண்டுகளாக நிரந்தர ஒப்பந்தத்தில் இருக்கிறேன்.', answer: 'Je suis en CDI depuis deux ans.', explanation: 'நிரந்தர ஒப்பந்தம் = CDI ; depuis.' },
      { type: 'translate', prompt: 'ஆகஸ்டில் விடுமுறை எடுக்க விரும்புகிறேன்.', answer: 'Je voudrais poser des congés en août.', accept: ['Je voudrais prendre des congés en août.'], explanation: 'சரியான வடிவம்: poser / prendre des congés.' }
    ]
  },
  summary: [
    'CDI (நிரந்தரம்), CDD (குறிப்பிட்ட காலம்), intérim (முகமை).',
    'salaire brut / net, fiche de paie, heures supplémentaires, congés payés.',
    'collègue, chef, réunion, planning ; poser des congés, arrêt maladie.'
  ],
  conversationTips: [
    { fr: 'Je peux vous poser une question sur mon planning ?', ta: 'பணி அட்டவணை பற்றிக் கேட்க.' },
    { fr: 'Bonne journée à tous !', ta: 'அனைவருக்கும் இனிய நாள்! (வேலை முடியும்போது)' },
    { fr: 'Je suis désolé, je suis en retard à cause du RER.', ta: 'RER காரணமாகத் தாமதம், மன்னிக்கவும்.' }
  ]
};

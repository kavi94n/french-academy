// Leçon A2-44 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'பிரெஞ்சு நிர்வாகம் எழுத்து ஆவணங்களையும் முன்பதிவுகளையும் மிகவும் சார்ந்துள்ளது. ஒவ்வொரு அலுவலகத்துக்கும் தனிப் பணி: மாநில அரசு அலுவலகம் (la préfecture), நகராட்சி (la mairie), குடும்ப உதவித்தொகை நிறுவனம் (la CAF), சுகாதாரக் காப்பீடு (l’Assurance maladie). படிவங்களின் சொற்களைப் புரிந்துகொள்வது நேரத்தையும் தவறுகளையும் மிச்சப்படுத்தும்.',
    mistakes: [
      { wrong: 'Je dois remplir un rendez-vous.', right: 'Je dois prendre rendez-vous.', why: 'சந்திப்பு = prendre rendez-vous ; remplir = படிவம் நிரப்புதல்.' },
      { wrong: 'Je manque un document.', right: 'Il me manque un document.', why: 'manquer: il manque … (குறைகிறது) ; எனக்குக் குறைகிறது = il me manque.' },
      { wrong: 'Je signe en bas à la page.', right: 'Je signe en bas de la page.', why: 'பக்கத்தின் கீழே = en bas de la page.' }
    ],
    tip: 'ஒவ்வொரு ஆவணத்தின் நகலை (une photocopie) வைத்திருங்கள்; அலுவலகத்தில் பெரும்பாலும் மூலமும் நகலும் கேட்கப்படும்.'
  },
  objectives: [
    'அன்றாட நிர்வாக ஆவணங்களின் பெயர்களைப் புரிந்துகொள்ளுதல்.',
    'எந்த அலுவலகம் எதற்கு என்று அறிதல் (préfecture, mairie, CAF, Assurance maladie).',
    'படிவம் நிரப்புதல், முன்பதிவு செய்தல், ஒரு ஆவணம் குறைவு என்ற செய்தியைப் புரிந்துகொள்ளுதல்.'
  ],
  details: [
    {
      title: 'முக்கிய ஆவணங்கள்',
      ta: 'அன்றாட நிர்வாகத்தில் அடிக்கடி கேட்கப்படும் ஆவணங்கள்: அடையாள ஆவணம் (une pièce d’identité, கடவுச்சீட்டு போன்றவை), தங்கும் அனுமதி அட்டை (le titre de séjour), முகவரிச் சான்று (un justificatif de domicile — மின்கட்டணச் சீட்டு, வாடகை ரசீது), பிறப்புச் சான்றிதழ் (un acte de naissance). இவற்றுக்கு மொத்தமாக "pièces justificatives" என்று பெயர். ஆவணம் காலாவதியாகும் தேதியைக் (la date d’expiration) கவனியுங்கள்.'
    },
    {
      title: 'அலுவலகங்கள்',
      ta: 'மாநில அரசு அலுவலகம் (la préfecture): தங்கும் அனுமதி, ஓட்டுநர் உரிமம் போன்றவை, இப்போது பெரும்பாலும் இணையம் வழியாக. நகராட்சி (la mairie): பிறப்பு, திருமணச் சான்றிதழ்கள், குழந்தைகளின் பள்ளிப் பதிவு. குடும்ப உதவித்தொகை நிறுவனம் (la CAF): வீட்டு உதவி, குடும்ப உதவி. சுகாதாரக் காப்பீடு (l’Assurance maladie): மருத்துவ அட்டை, மருத்துவச் செலவுத் திருப்பம். வேலை தேடுவோருக்கு France Travail.'
    },
    {
      title: 'படிவங்களும் முன்பதிவும்',
      ta: 'படிவம் un formulaire; நிரப்புதல் remplir; கையெழுத்திடுதல் signer. படிவங்களில் வரும் சொற்கள்: குடும்பப் பெயர் (nom), முதல் பெயர் (prénom), பிறந்த தேதி, பிறந்த இடம், திருமண நிலை (situation familiale). பல அலுவலகங்களில் இணையம் வழியாக முன்பதிவு தேவை: "prendre rendez-vous en ligne". ஊழியர் "Il manque un document" என்றால் ஒரு ஆவணம் குறைவு; அதைக் கொண்டு வர வேண்டும். ரசீது un récépissé.'
    }
  ],
  rules: [
    { fr: 'une pièce d’identité · le titre de séjour · un justificatif de domicile · un acte de naissance', ta: 'ஆவணங்கள்' },
    { fr: 'la préfecture · la mairie · la CAF · l’Assurance maladie · France Travail', ta: 'அலுவலகங்கள்' },
    { fr: 'remplir un formulaire · signer · prendre rendez-vous en ligne', ta: 'செயல்கள்' },
    { fr: 'nom · prénom · date et lieu de naissance · situation familiale', ta: 'படிவச் சொற்கள்' }
  ],
  formation: [
    { pattern: 'Je viens pour + nom de démarche.', ta: 'Je viens pour le renouvellement de mon titre de séjour.' },
    { pattern: 'Quels documents faut-il apporter ?', ta: 'எந்த ஆவணங்கள் கொண்டு வர வேண்டும்?' }
  ],
  examples: [
    { fr: 'J’ai pris rendez-vous en ligne à la préfecture.', ta: 'மாநில அரசு அலுவலகத்தில் இணையம் வழியாக முன்பதிவு செய்தேன்.' },
    { fr: 'Quels documents faut-il apporter ?', ta: 'எந்த ஆவணங்களைக் கொண்டு வர வேண்டும்?' },
    { fr: 'Il faut un justificatif de domicile de moins de trois mois.', ta: 'மூன்று மாதத்துக்குள்ளான முகவரிச் சான்று தேவை.' },
    { fr: 'Remplissez ce formulaire et signez en bas de la page.', ta: 'இந்தப் படிவத்தை நிரப்பி, பக்கத்தின் கீழே கையெழுத்திடுங்கள்.' },
    { fr: 'Il manque un document dans votre dossier.', ta: 'உங்கள் கோப்பில் ஓர் ஆவணம் குறைகிறது.' },
    { fr: 'Je vais à la mairie pour inscrire mon fils à l’école.', ta: 'என் மகனைப் பள்ளியில் சேர்க்க நகராட்சிக்குப் போகிறேன்.' },
    { fr: 'La CAF m’a envoyé un courrier.', ta: 'CAF எனக்கு ஒரு கடிதம் அனுப்பியிருக்கிறது.' },
    { fr: 'Vous pouvez m’expliquer ce formulaire, s’il vous plaît ?', ta: 'இந்தப் படிவத்தை எனக்கு விளக்க முடியுமா, தயவுசெய்து?' }
  ],
  comparison: {
    ta: 'எந்த அலுவலகம் எதற்கு?',
    items: [
      { fr: 'la préfecture', ta: 'தங்கும் அனுமதி, ஓட்டுநர் உரிமம்' },
      { fr: 'la mairie', ta: 'பிறப்பு, திருமணச் சான்றிதழ், பள்ளிப் பதிவு' },
      { fr: 'la CAF', ta: 'வீட்டு, குடும்ப உதவித்தொகை' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Une facture d’électricité peut servir de…', options: ['justificatif de domicile', 'acte de naissance', 'titre de séjour'], answer: 0, explanation: 'முகவரிச் சான்று = justificatif de domicile.' },
      { type: 'choice', prompt: 'Pour un acte de mariage, on va à…', options: ['la mairie', 'la CAF', 'la banque'], answer: 0, explanation: 'திருமணச் சான்றிதழ் → நகராட்சி.' },
      { type: 'choice', prompt: '« Il manque un document » veut dire…', options: ['ஓர் ஆவணம் குறைகிறது', 'எல்லாம் சரி', 'ஆவணம் தொலைந்தது'], answer: 0, explanation: 'manquer = குறைதல்.' },
      { type: 'choice', prompt: 'Écrire son nom à la main en bas d’un document =', options: ['remplir', 'signer', 'envoyer'], answer: 1, explanation: 'கையெழுத்திடுதல் = signer.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Je dois ___ ce formulaire. (நிரப்புதல்)', answer: 'remplir', explanation: 'படிவம் நிரப்புதல் = remplir.' },
      { type: 'fill', prompt: 'J’ai pris rendez-vous en ___ .', answer: 'ligne', explanation: 'இணையம் வழியாக = en ligne.' },
      { type: 'fill', prompt: 'Signez en bas ___ la page.', answer: 'de', explanation: 'சரியான வடிவம்: en bas de.' },
      { type: 'fill', prompt: 'Quels documents faut-il ___ ? (apporter)', answer: 'apporter', explanation: 'falloir + அடிப்படை வினை.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je dois remplir un rendez-vous.', answer: 'Je dois prendre rendez-vous.', explanation: 'சந்திப்பு = prendre rendez-vous.' },
      { type: 'fix', prompt: 'Il manque des documents à ton dossier ? — Oui, il manque un.', answer: 'Oui, il en manque un.', explanation: 'எண்ணுடன் en.' },
      { type: 'translate', prompt: 'எந்த ஆவணங்களைக் கொண்டு வர வேண்டும்?', answer: 'Quels documents faut-il apporter ?', accept: ['Quels documents je dois apporter ?', 'Quels documents est-ce qu’il faut apporter ?'], explanation: 'quels + il faut + அடிப்படை வினை.' },
      { type: 'translate', prompt: 'நகராட்சியில் முன்பதிவு செய்தேன்.', answer: 'J’ai pris rendez-vous à la mairie.', accept: ["J'ai pris rendez-vous à la mairie."], explanation: 'சரியான வடிவம்: prendre rendez-vous → passé composé.' }
    ]
  },
  summary: [
    'pièce d’identité, titre de séjour, justificatif de domicile, acte de naissance.',
    'préfecture, mairie, CAF, Assurance maladie, France Travail.',
    'remplir un formulaire, signer, prendre rendez-vous en ligne, il manque un document.'
  ],
  conversationTips: [
    { fr: 'Je n’ai pas compris ce courrier, vous pouvez m’aider ?', ta: 'இந்தக் கடிதம் புரியவில்லை, உதவ முடியுமா?' },
    { fr: 'C’est quel guichet pour… ?', ta: '… க்கு எந்தச் சாளரம்?' },
    { fr: 'Je peux avoir un récépissé ?', ta: 'ஒரு ரசீது கிடைக்குமா?' }
  ]
};

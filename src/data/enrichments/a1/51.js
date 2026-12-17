// Leçon A1-51 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "வங்கிக்குப் போகிறேன்", "மருத்துவமனையில் இருக்கிறேன்" என்று உருபுகள் மாறுகின்றன. பிரெஞ்சில் போகும் இடத்துக்கும் இருக்கும் இடத்துக்கும் à (au, à la, à l’, aux) ஒன்றே. ஆனால் ஒருவரின் வீடு அல்லது கடைக்கு (மருத்துவர், முடிதிருத்துநர்) chez பயன்படுகிறது.',
    mistakes: [
      { wrong: 'Je vais à le musée.', right: 'Je vais au musée.', why: 'à + le → au.' },
      { wrong: 'Je vais au médecin.', right: 'Je vais chez le médecin.', why: 'ஒருவரிடம் போவதற்கு chez.' },
      { wrong: 'Je suis à la maison de mon ami.', right: 'Je suis chez mon ami.', why: 'ஒருவரின் வீட்டில் → chez.' }
    ],
    tip: 'உங்கள் வீட்டுக்கு அருகில் உள்ள பொது இடங்களைப் பிரெஞ்சில் பட்டியலிட்டு, ஒவ்வொன்றுக்கும் "Je vais à …" என்று சொல்லிப் பழகுங்கள்.'
  },
  objectives: [
    'நகரத்தின் பொது இடங்களின் பெயர்களை article-உடன் சொல்லுதல்.',
    'à (au, à la, à l’) / chez வேறுபாட்டைப் பயன்படுத்துதல்.',
    'ஓர் இடத்தைக் கேட்டல், எளிய வழி கேட்டல்.'
  ],
  details: [
    {
      title: 'நகரத்தின் பொது இடங்கள்',
      ta: 'அன்றாட வாழ்க்கைக்கு முக்கியமான இடங்கள்: நகராட்சி அலுவலகம் (la mairie), அஞ்சலகம் (la poste), வங்கி, மருத்துவமனை, மருந்தகம், ரயில் நிலையம், நூலகம், காவல் நிலையம் (le commissariat), மாநில அரசு அலுவலகம் (la préfecture). ஆவணங்கள், குடியிருப்பு அனுமதி, குழந்தைகளின் பள்ளிப் பதிவு போன்றவற்றுக்கு இந்த இடங்களுக்குப் போக வேண்டியிருக்கும். ஒவ்வொரு பெயரையும் article-உடன் கற்றுக்கொள்ளுங்கள்.'
    },
    {
      title: 'à அல்லது chez?',
      ta: 'ஓர் இடத்துக்குப் போவதையும் அங்கே இருப்பதையும் சொல்ல à பயன்படுகிறது; அது article-உடன் இணைந்து மாறுகிறது (பாடம் A1-16). ஆனால் ஒரு நபரிடம் அல்லது அவருடைய வீடு, கடைக்குப் போனால் chez பயன்படுகிறது: மருத்துவர், பல் மருத்துவர், முடிதிருத்துநர், உறவினர் வீடு. எனவே மருந்தகம் என்ற இடத்துக்கு à, மருந்தாளர் என்ற நபருக்கு chez. தமிழில் "-இடம்" என்ற உருபு வருவது போல chez நபருடன் வருகிறது.'
    },
    {
      title: 'இடம் கேட்டல்',
      ta: 'அருகில் ஓர் இடம் இருக்கிறதா என்று கேட்க "il y a … près d’ici ?" என்ற வடிவம் பயன்படுகிறது; ஓர் இடம் எங்கே என்று கேட்க "où est … ?". திறக்கும், மூடும் நேரத்தையும் கேட்கலாம். பதிலில் வரும் இடச்சொற்கள் பாடம் A1-28-இல் வந்தவை. இரவிலும் ஞாயிறிலும் திறந்திருக்கும் மருந்தகத்தைத் தேடும்போது "pharmacie de garde" என்று கேளுங்கள்; அது அவசர நேரத்தில் மிகவும் பயனுள்ளது.'
    }
  ],
  rules: [
    { fr: 'aller / être + à + lieu : au musée, à la banque, à l’hôpital', ta: 'இடம்' },
    { fr: 'aller / être + chez + personne : chez le médecin, chez moi', ta: 'நபரிடம்' },
    { fr: 'Il y a un / une … près d’ici ?', ta: 'அருகில் இருக்கிறதா?' },
    { fr: 'Où est le / la … ?', ta: 'எங்கே இருக்கிறது?' }
  ],
  formation: [
    { pattern: 'Je vais + à la / au / à l’ + lieu + pour + infinitif', ta: 'Je vais à la poste pour envoyer un colis.' },
    { pattern: 'Excusez-moi, où est + lieu, s’il vous plaît ?', ta: 'மரியாதையாக இடம் கேட்க' }
  ],
  examples: [
    { fr: 'Je vais à la mairie pour un acte de naissance.', ta: 'பிறப்புச் சான்றிதழுக்காக நான் நகராட்சி அலுவலகத்துக்குப் போகிறேன்.' },
    { fr: 'La poste est fermée le dimanche.', ta: 'அஞ்சலகம் ஞாயிறன்று மூடியிருக்கும்.' },
    { fr: 'Mon père est à l’hôpital.', ta: 'என் அப்பா மருத்துவமனையில் இருக்கிறார்.' },
    { fr: 'Cet après-midi, je vais chez le dentiste.', ta: 'இன்று பிற்பகல் நான் பல் மருத்துவரிடம் போகிறேன்.' },
    { fr: 'Il y a une boulangerie près d’ici ?', ta: 'இங்கே அருகில் அடுமனை இருக்கிறதா?' },
    { fr: 'Les enfants sont à la bibliothèque.', ta: 'குழந்தைகள் நூலகத்தில் இருக்கிறார்கள்.' },
    { fr: 'Le dimanche, nous allons au temple.', ta: 'ஞாயிறன்று நாங்கள் கோயிலுக்குப் போகிறோம்.' },
    { fr: 'Où est la préfecture, s’il vous plaît ?', ta: 'மாநில அரசு அலுவலகம் எங்கே, தயவுசெய்து?' }
  ],
  comparison: {
    ta: 'இடத்துக்கு à, நபருக்கு chez.',
    items: [
      { fr: 'à la pharmacie', ta: 'மருந்தகத்துக்கு (இடம்)' },
      { fr: 'chez le pharmacien', ta: 'மருந்தாளரிடம் (நபர்)' },
      { fr: 'au restaurant / chez des amis', ta: 'உணவகத்துக்கு / நண்பர்கள் வீட்டுக்கு' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Pour envoyer une lettre, je vais…', options: ['à la poste', 'à la piscine', 'au musée'], answer: 0, explanation: 'கடிதம் அனுப்ப → அஞ்சலகம்.' },
      { type: 'choice', prompt: 'Je vais ___ médecin.', options: ['au', 'chez le', 'à le'], answer: 1, explanation: 'நபரிடம் → chez.' },
      { type: 'choice', prompt: 'Pour emprunter des livres, je vais…', options: ['à la banque', 'à la bibliothèque', 'à la gare'], answer: 1, explanation: 'புத்தகம் இரவல் → நூலகம்.' },
      { type: 'choice', prompt: 'Nous allons ___ cinéma.', options: ['au', 'à la', 'chez le'], answer: 0, explanation: 'cinéma ஆண்பால் இடம் → au.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Elle travaille ___ hôpital.', answer: 'à l’', accept: ["à l'"], explanation: 'உயிரெழுத்து / ஒலிக்காத h → à l’.' },
      { type: 'fill', prompt: 'Ce soir, on dîne ___ mes parents.', answer: 'chez', explanation: 'நபர்களின் வீடு → chez.' },
      { type: 'fill', prompt: 'Il y a une pharmacie près ___ ici ?', answer: 'd’', accept: ["d'"], explanation: 'près de → உயிரெழுத்துக்கு முன் d’.' },
      { type: 'fill', prompt: 'Je retire de l’argent ___ banque.', answer: 'à la', explanation: 'banque பெண்பால் → à la.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je vais à le supermarché.', answer: 'Je vais au supermarché.', explanation: 'à + le இணைந்து au ஆகிறது.' },
      { type: 'fix', prompt: 'Demain, je vais au coiffeur.', answer: 'Demain, je vais chez le coiffeur.', explanation: 'நபரிடம் → chez.' },
      { type: 'translate', prompt: 'நகராட்சி அலுவலகம் எங்கே, தயவுசெய்து?', answer: 'Où est la mairie, s’il vous plaît ?', accept: ["Où est la mairie, s'il vous plaît ?"], explanation: 'இடம் கேட்க: Où est … ?' },
      { type: 'translate', prompt: 'நான் பல் மருத்துவரிடம் போகிறேன்.', answer: 'Je vais chez le dentiste.', explanation: 'நபரிடம் → chez.' }
    ]
  },
  summary: [
    'la mairie, la poste, la banque, l’hôpital, la pharmacie, la gare, la bibliothèque, la préfecture.',
    'இடத்துக்கு à (au, à la, à l’) ; நபருக்கு chez.',
    'Il y a … près d’ici ? Où est … ?'
  ],
  conversationTips: [
    { fr: 'C’est ouvert le samedi ?', ta: 'சனிக்கிழமை திறந்திருக்குமா என்று கேட்க.' },
    { fr: 'Je voudrais prendre rendez-vous à la préfecture.', ta: 'அரசு அலுவலகத்தில் சந்திப்பு நேரம் கேட்க.' },
    { fr: 'Quel est le guichet pour… ?', ta: 'எந்தச் சாளரத்தில் போக வேண்டும் என்று கேட்க.' }
  ]
};

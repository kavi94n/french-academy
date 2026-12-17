// Leçon A1-45 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "எனக்குத் தலை வலிக்கிறது" என்று சொல்கிறோம். பிரெஞ்சில் avoir mal à + உடல் உறுப்பு: "J’ai mal à la tête". உடல் உறுப்பைச் சொல்லும்போது பிரெஞ்சில் பெரும்பாலும் "என்" (ma, mon) இல்லாமல் le, la பயன்படுகிறது: "Je me lave les mains".',
    mistakes: [
      { wrong: 'Ma tête fait mal.', right: 'J’ai mal à la tête.', why: 'avoir mal à + உறுப்பு.' },
      { wrong: 'J’ai mal à le dos.', right: 'J’ai mal au dos.', why: 'à + le → au.' },
      { wrong: 'les œils', right: 'les yeux', why: 'œil-இன் பன்மை yeux (ஒழுங்கற்றது).' }
    ],
    tip: 'மருத்துவரிடம் போவதற்கு முன் "J’ai mal à …, depuis …" என்ற வாக்கியத்தைத் தயார் செய்துகொள்ளுங்கள்.'
  },
  objectives: [
    'உடல் உறுப்புகளின் பெயர்களை article-உடன் சொல்லுதல்.',
    'avoir mal à / au / aux கொண்டு வலியைச் சொல்லுதல்.',
    'மருத்துவரிடம் அல்லது மருந்தகத்தில் எளிய வாக்கியங்களைப் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'உடல் உறுப்புகள்',
      ta: 'உடல் உறுப்புகளின் பெயர்களும் ஆண்பால் அல்லது பெண்பால்; அதனால் article-உடன் சேர்த்தே கற்க வேண்டும். தலை, வாய், கை, கால் பெண்பால்; மூக்கு, வயிறு, முதுகு, பாதம் ஆண்பால். கண் என்ற சொல்லின் பன்மை முழுவதும் மாறுகிறது: un œil, des yeux. முடி பிரெஞ்சில் எப்போதும் பன்மை: les cheveux. முழுப் பட்டியல் சொற்களஞ்சியப் பகுதியில் உள்ளது; ஒவ்வொரு சொல்லையும் உங்கள் உடலைத் தொட்டுக் காட்டிச் சொல்லிப் பழகுங்கள்.'
    },
    {
      title: 'வலியைச் சொல்லுதல்',
      ta: '"எனக்கு … வலிக்கிறது" என்பதைப் பிரெஞ்சில் avoir mal à என்று சொல்கிறோம்; தமிழில் உறுப்பு எழுவாய் (sujet), பிரெஞ்சில் ஆள் எழுவாய். à-வுக்குப் பின் வரும் article பாடம் A1-16 விதிப்படி மாறுகிறது: பெண்பாலுக்கு à la, ஆண்பாலுக்கு au, பன்மைக்கு aux, உயிரெழுத்துக்கு முன் à l’. வலி எவ்வளவு காலமாக இருக்கிறது என்று சொல்ல depuis சேர்க்கிறோம்: "depuis trois jours".'
    },
    {
      title: 'மருத்துவரிடம்',
      ta: 'மருத்துவர் கேட்பார்: "Qu’est-ce qui ne va pas ?" (என்ன பிரச்சனை?) அல்லது "Où avez-vous mal ?" (எங்கே வலிக்கிறது?). நீங்கள் சொல்லலாம்: "J’ai de la fièvre" (காய்ச்சல்), "Je tousse" (இருமல்), "Je suis fatigué(e)" (சோர்வு). அவசரத்துக்குப் பிரான்ஸில் 15 (SAMU) அல்லது ஐரோப்பிய எண் 112. இந்தப் பாடம் மொழிப் பயிற்சி மட்டுமே; உடல்நலப் பிரச்சனைக்கு மருத்துவரை அணுகுங்கள்.'
    }
  ],
  rules: [
    { fr: 'avoir mal à la / à l’ / au / aux + partie du corps', ta: 'வலியைச் சொல்லுதல்' },
    { fr: 'un œil → des yeux', ta: 'ஒழுங்கற்ற பன்மை' },
    { fr: 'Je me lave les mains. (le / la / les, pas « mes »)', ta: 'சொந்த உறுப்புக்கு article' },
    { fr: 'depuis + durée : depuis deux jours', ta: 'எவ்வளவு காலமாக' }
  ],
  formation: [
    { pattern: 'J’ai mal + au / à la / à l’ / aux + partie du corps', ta: 'J’ai mal au genou.' },
    { pattern: 'J’ai mal à … depuis + durée', ta: 'J’ai mal à la gorge depuis hier.' }
  ],
  examples: [
    { fr: 'J’ai mal à la tête.', ta: 'எனக்குத் தலை வலிக்கிறது.' },
    { fr: 'Mon fils a mal au ventre.', ta: 'என் மகனுக்கு வயிறு வலிக்கிறது.' },
    { fr: 'J’ai mal aux dents depuis deux jours.', ta: 'இரண்டு நாட்களாக எனக்குப் பல் வலிக்கிறது.' },
    { fr: 'Elle a les yeux noirs et les cheveux longs.', ta: 'அவளுக்குக் கருப்புக் கண்களும் நீண்ட முடியும் இருக்கின்றன.' },
    { fr: 'Lave-toi les mains avant de manger.', ta: 'சாப்பிடுவதற்கு முன் கைகளைக் கழுவு.' },
    { fr: 'Après le travail, j’ai mal au dos.', ta: 'வேலைக்குப் பிறகு எனக்கு முதுகு வலிக்கிறது.' },
    { fr: 'Où avez-vous mal ? — Ici, à l’épaule.', ta: 'எங்கே வலிக்கிறது? — இங்கே, தோளில்.' },
    { fr: 'J’ai de la fièvre et je tousse.', ta: 'எனக்குக் காய்ச்சலும் இருமலும் இருக்கின்றன.' }
  ],
  comparison: {
    ta: 'தமிழில் உறுப்பு எழுவாய் ("தலை வலிக்கிறது"); பிரெஞ்சில் ஆள் எழுவாய், avoir mal à.',
    items: [
      { fr: 'J’ai mal à la jambe.', ta: 'எனக்குக் கால் வலிக்கிறது' },
      { fr: 'J’ai mal au pied.', ta: 'எனக்குப் பாதம் வலிக்கிறது (à + le → au)' },
      { fr: 'J’ai mal aux yeux.', ta: 'எனக்குக் கண் வலிக்கிறது (à + les → aux)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'J’ai mal ___ ventre.', options: ['à la', 'au', 'aux'], answer: 1, explanation: 'வயிறு ஆண்பால்: à + le → au ventre.' },
      { type: 'choice', prompt: 'J’ai mal ___ tête.', options: ['à la', 'au', 'à le'], answer: 0, explanation: 'தலை பெண்பால்: à la tête.' },
      { type: 'choice', prompt: 'un œil, deux…', options: ['œils', 'yeux', 'œilles'], answer: 1, explanation: 'கண்: ஒருமை œil, பன்மை yeux.' },
      { type: 'choice', prompt: 'On marche avec…', options: ['les mains', 'les jambes', 'les oreilles'], answer: 1, explanation: 'கால்களால் நடக்கிறோம் = les jambes.' }
    ],
    medium: [
      { type: 'fill', prompt: 'J’ai mal ___ dents.', answer: 'aux', explanation: 'பற்கள் பன்மை: à + les → aux dents.' },
      { type: 'fill', prompt: 'J’ai mal ___ oreille.', answer: 'à l’', accept: ["à l'"], explanation: 'உயிரெழுத்து → à l’oreille.' },
      { type: 'fill', prompt: 'Il ___ mal au dos. (avoir)', answer: 'a', explanation: 'avoir; அவன் → il a.' },
      { type: 'fill', prompt: 'J’ai de la fièvre ___ hier.', answer: 'depuis', explanation: 'எவ்வளவு காலமாக → depuis.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Ma tête fait mal.', answer: 'J’ai mal à la tête.', explanation: 'avoir mal à + உறுப்பு.' },
      { type: 'fix', prompt: 'J’ai mal à le genou.', answer: 'J’ai mal au genou.', explanation: 'à + le இணைந்து au ஆகிறது.' },
      { type: 'translate', prompt: 'எனக்கு முதுகு வலிக்கிறது.', answer: 'J’ai mal au dos.', explanation: 'முதுகு ஆண்பால்: à + le → au dos.' },
      { type: 'translate', prompt: 'என் மகளுக்குக் காது வலிக்கிறது.', answer: 'Ma fille a mal à l’oreille.', accept: ["Ma fille a mal à l'oreille.", 'Ma fille a mal aux oreilles.'], explanation: 'காது உயிரெழுத்தில் தொடங்குகிறது: à l’oreille.' }
    ]
  },
  summary: [
    'உடல் உறுப்புகளை article-உடன் கற்றுக்கொள்ளுங்கள்; un œil → des yeux.',
    'avoir mal à la / à l’ / au / aux + உறுப்பு ; depuis + காலம்.',
    'அவசரம்: 15 அல்லது 112 ; இந்தப் பாடம் மருத்துவ ஆலோசனை அல்ல.'
  ],
  conversationTips: [
    { fr: 'Je voudrais prendre rendez-vous avec le médecin.', ta: 'மருத்துவரிடம் சந்திப்பு நேரம் கேட்க.' },
    { fr: 'Vous avez quelque chose contre le mal de tête ?', ta: 'மருந்தகத்தில் தலைவலிக்கு ஏதாவது கேட்க.' },
    { fr: 'Ça va mieux, merci.', ta: 'இப்போது பரவாயில்லை என்று சொல்ல.' }
  ]
};

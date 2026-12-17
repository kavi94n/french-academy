// Leçon A2-47 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "கிரிக்கெட் விளையாடு", "நீச்சல் செய்" என்று எல்லா விளையாட்டுக்கும் ஒரே மாதிரி வினை வருகிறது. பிரெஞ்சில் இரண்டு அமைப்புகள்: பந்து, அணி விளையாட்டுகளுக்கு jouer à (jouer au foot), தனிநபர் செயல்பாடுகளுக்கு faire de (faire du vélo). à, de ஆகியவை le, les உடன் சுருங்குகின்றன: au, aux, du, des.',
    mistakes: [
      { wrong: 'Je joue le football.', right: 'Je joue au football.', why: 'jouer à + le → au.' },
      { wrong: 'Je fais le natation.', right: 'Je fais de la natation.', why: 'faire de + la natation.' },
      { wrong: 'Nous avons gagné le match contre 3-1.', right: 'Nous avons gagné le match 3 à 1.', why: 'மதிப்பெண் → 3 à 1.' }
    ],
    tip: 'கேள்வி: "Tu fais du sport ?" (விளையாட்டு செய்கிறாயா?) — பொதுவாக faire du sport.'
  },
  objectives: [
    'jouer à (au, à la, aux) அணி விளையாட்டுகளுடனும் faire de (du, de la, de l’) தனிச் செயல்பாடுகளுடனும் பயன்படுத்துதல்.',
    'match, équipe, joueur, gagner, perdre, marquer un but போன்ற சொற்களைப் பயன்படுத்துதல்.',
    'தன் விளையாட்டுப் பழக்கங்களைப் பற்றிப் பேசுதல் (fréquence, lieu: salle de sport, piscine, stade).'
  ],
  details: [
    {
      title: 'jouer à அல்லது faire de',
      ta: 'பிரெஞ்சில் ஒரு விளையாட்டைப் பற்றிப் பேச இரண்டு வழிகள் உள்ளன. எதிராளியுடன், பந்துடன், விதிகளுடன் ஆடும் விளையாட்டுகளுக்கு jouer à பயன்படுகிறது: "jouer au foot". தனியாகச் செய்யும் உடல் செயல்பாடுகளுக்கு faire de பயன்படுகிறது: "faire de la natation". à, de ஆகியவை பின்னால் வரும் சுட்டிடைச்சொல்லுடன் சேர்ந்து சுருங்குகின்றன (பாடம் A1-21). சில விளையாட்டுகள் இரண்டு அமைப்புகளையும் ஏற்கின்றன; அன்றாடப் பேச்சில் இரண்டும் கேட்கப்படுகின்றன.'
    },
    {
      title: 'போட்டி, அணி, முடிவு',
      ta: 'போட்டியைப் பற்றிப் பேசும்போது போட்டி, அணி, வீரர், பயிற்சியாளர், அரங்கம், கோல் ஆகிய சொற்கள் தேவைப்படுகின்றன (பிரெஞ்சு வடிவங்கள் விதிகள் பகுதியில்). வெல்லுதல், தோற்றல், கோல் அடித்தல், சமநிலை ஆகிய வினைகளும் அடிக்கடி வருகின்றன. மதிப்பெண் சொல்ல இரண்டு எண்களுக்கு இடையில் à வருகிறது: "2 à 0". "Qui a gagné ?" (யார் வென்றார்கள்?) என்பது திங்கட்கிழமை காலை வேலையிடத்தில் அடிக்கடி கேட்கப்படும் கேள்வி; சுருக்கமாகப் பதில் சொல்லப் பழகுங்கள்.'
    },
    {
      title: 'பழக்கமும் இடமும்',
      ta: 'விளையாட்டுப் பழக்கத்தைச் சொல்ல எத்தனை முறை என்று காட்டும் சொற்கள் உதவுகின்றன: "deux fois par semaine" (வாரத்துக்கு இரண்டு முறை). உடற்பயிற்சிக் கூடம், நீச்சல் குளம், மைதானம், கழகம் ஆகிய இடப் பெயர்களும் தேவை. பிரான்சில் பல நகராட்சிகள் குறைந்த கட்டணத்தில் விளையாட்டுக் கழகங்களை நடத்துகின்றன; அவற்றில் சேர்வதைக் குறிக்க ஒரு தற்சுட்டு வினை பயன்படுகிறது: "s’inscrire". குழந்தைகளுக்கான பதிவு பெரும்பாலும் செப்டம்பரில் நடக்கிறது.'
    }
  ],
  rules: [
    { fr: 'jouer au foot / au cricket / au tennis · à la pétanque · aux cartes', ta: 'jouer à' },
    { fr: 'faire du vélo / du yoga / du sport · de la natation / de la course · de l’athlétisme', ta: 'faire de' },
    { fr: 'gagner / perdre un match · marquer un but · faire match nul · 2 à 1', ta: 'போட்டி' },
    { fr: 'la salle de sport · la piscine · le stade · le terrain · s’inscrire au club', ta: 'இடங்கள்' }
  ],
  formation: [
    { pattern: 'sujet + jouer + au / à la / aux + sport (+ fréquence)', ta: 'Je joue au cricket le dimanche.' },
    { pattern: 'sujet + faire + du / de la / de l’ + activité', ta: 'Ma femme fait de la natation.' }
  ],
  examples: [
    { fr: 'Je joue au cricket avec mes amis le dimanche.', ta: 'ஞாயிறன்று நண்பர்களுடன் கிரிக்கெட் விளையாடுகிறேன்.' },
    { fr: 'Ma fille fait de la natation deux fois par semaine.', ta: 'என் மகள் வாரத்துக்கு இரண்டு முறை நீச்சல் பயிற்சி செய்கிறாள்.' },
    { fr: 'Tu fais du sport ? — Oui, je vais à la salle de sport.', ta: 'விளையாட்டு செய்கிறாயா? — ஆம், உடற்பயிற்சிக் கூடத்துக்குப் போகிறேன்.' },
    { fr: 'Notre équipe a gagné le match 3 à 1.', ta: 'எங்கள் அணி போட்டியை 3-1 என்ற கணக்கில் வென்றது.' },
    { fr: 'Ils ont perdu, mais ils ont bien joué.', ta: 'அவர்கள் தோற்றார்கள், ஆனால் நன்றாக விளையாடினார்கள்.' },
    { fr: 'Il a marqué un but à la dernière minute.', ta: 'கடைசி நிமிடத்தில் அவன் கோல் அடித்தான்.' },
    { fr: 'Je fais du vélo pour aller au travail.', ta: 'வேலைக்குப் போக மிதிவண்டி ஓட்டுகிறேன்.' },
    { fr: 'Je voudrais m’inscrire au club de badminton.', ta: 'பேட்மிண்டன் கழகத்தில் பதிவு செய்ய விரும்புகிறேன்.' }
  ],
  comparison: {
    ta: 'à அல்லது de, சுருங்கிய வடிவங்கள்.',
    items: [
      { fr: 'jouer au foot (à + le)', ta: 'கால்பந்து விளையாடு' },
      { fr: 'faire du yoga (de + le)', ta: 'யோகா செய்' },
      { fr: 'faire de la natation', ta: 'நீச்சல் செய்' },
      { fr: 'jouer aux échecs (à + les)', ta: 'சதுரங்கம் விளையாடு' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Je joue ___ tennis.', options: ['au', 'du', 'le'], answer: 0, explanation: 'சரியான வடிவம்: jouer à + le → au.' },
      { type: 'choice', prompt: 'Elle fait ___ natation.', options: ['à la', 'de la', 'la'], answer: 1, explanation: 'சரியான வடிவம்: faire de + la.' },
      { type: 'choice', prompt: 'Notre équipe a ___ le match. (வென்றது)', options: ['perdu', 'gagné', 'marqué'], answer: 1, explanation: 'வெல் → gagner.' },
      { type: 'choice', prompt: 'On nage à la ___ .', options: ['piscine', 'stade', 'terrain'], answer: 0, explanation: 'நீச்சல் குளம் → la piscine.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Je fais ___ vélo le week-end.', answer: 'du', explanation: 'சரியான வடிவம்: faire de + le vélo → du.' },
      { type: 'fill', prompt: 'Les enfants jouent ___ cartes.', answer: 'aux', explanation: 'சரியான வடிவம்: jouer à + les → aux.' },
      { type: 'fill', prompt: 'Il a marqué un ___ . (கோல்)', answer: 'but', explanation: 'கோல் → un but.' },
      { type: 'fill', prompt: 'Ils ont gagné 2 ___ 0.', answer: 'à', explanation: 'மதிப்பெண் → à.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je joue le cricket.', answer: 'Je joue au cricket.', explanation: 'சரியான வடிவம்: jouer à + le → au.' },
      { type: 'fix', prompt: 'Elle fait le yoga.', answer: 'Elle fait du yoga.', explanation: 'சரியான வடிவம்: faire de + le → du.' },
      { type: 'translate', prompt: 'ஞாயிறன்று நான் கிரிக்கெட் விளையாடுகிறேன்.', answer: 'Je joue au cricket le dimanche.', explanation: 'jouer au + விளையாட்டு; le dimanche = ஒவ்வொரு ஞாயிறும்.' },
      { type: 'translate', prompt: 'எங்கள் அணி போட்டியில் தோற்றது.', answer: 'Notre équipe a perdu le match.', explanation: 'சரியான வடிவம்: perdre → perdu.' }
    ]
  },
  summary: [
    'jouer à (au, à la, aux) — அணி, பந்து விளையாட்டுகள்.',
    'faire de (du, de la, de l’) — தனிச் செயல்பாடுகள்; faire du sport.',
    'match, équipe, gagner, perdre, marquer un but, 2 à 1.'
  ],
  conversationTips: [
    { fr: 'Tu as vu le match hier soir ?', ta: 'நேற்றிரவு போட்டியைப் பார்த்தாயா?' },
    { fr: 'Qui a gagné ?', ta: 'யார் வென்றார்கள்?' },
    { fr: 'On fait une partie de foot samedi ?', ta: 'சனிக்கிழமை ஒரு கால்பந்து ஆட்டம் விளையாடலாமா?' }
  ]
};

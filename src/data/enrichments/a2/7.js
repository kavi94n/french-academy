// Leçon A2-7 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'பிரான்ஸில் மருத்துவரைச் சந்திக்க முன்பதிவு (un rendez-vous) தேவை; பொது மருத்துவர் le médecin traitant. மருந்துச் சீட்டு (l’ordonnance) இல்லாமல் பல மருந்துகள் கிடைக்காது. மருத்துவ அட்டை la carte Vitale. அறிகுறிகளைச் சொல்ல avoir mal à, depuis, avoir de la fièvre போன்ற வடிவங்கள் (A1-45) இங்கே விரிவடைகின்றன.',
    mistakes: [
      { wrong: 'J’ai mal de tête depuis deux jours.', right: 'J’ai mal à la tête depuis deux jours.', why: 'avoir mal à + உறுப்பு.' },
      { wrong: 'Il faut que boire de l’eau.', right: 'Il faut boire de l’eau.', why: 'il faut + அடிப்படை வினை.' },
      { wrong: 'Je suis fièvre.', right: 'J’ai de la fièvre.', why: 'காய்ச்சல் → avoir de la fièvre.' }
    ],
    tip: 'மருத்துவரிடம் போகும் முன் மூன்று தகவல்களைப் பிரெஞ்சில் எழுதிக்கொள்ளுங்கள்: எங்கே வலி, எப்போதிலிருந்து, என்ன மருந்து எடுத்தீர்கள்.'
  },
  objectives: [
    'மருத்துவரிடம் சந்திப்பு நேரம் பெறுதல்.',
    'அறிகுறிகளை (வலி, காய்ச்சல், இருமல்) depuis உடன் விவரித்தல்.',
    'மருத்துவர் அறிவுரையைப் புரிந்துகொள்ளுதல் (il faut, prenez, évitez) ; மருந்தகச் சொற்கள்.'
  ],
  details: [
    {
      title: 'சந்திப்பு நேரம் பெறுதல்',
      ta: 'பிரான்ஸில் மருத்துவரைச் சந்திக்க தொலைபேசி அல்லது இணையம் மூலம் முன்பதிவு செய்ய வேண்டும்: "Je voudrais prendre rendez-vous avec le docteur Martin". பொது மருத்துவரை உங்கள் மருத்துவராகப் பதிவு செய்வது (le médecin traitant) செலவைக் குறைக்கிறது. மருத்துவ அட்டையை (la carte Vitale) எப்போதும் எடுத்துச் செல்லுங்கள். அவசரத்துக்கு 15 அல்லது 112; இரவில் மருத்துவர் தேவைப்பட்டால் உள்ளூர் அவசர மருத்துவ சேவை.'
    },
    {
      title: 'அறிகுறிகளைச் சொல்லுதல்',
      ta: 'மருத்துவர் முதலில் என்ன பிரச்சனை, எங்கே வலிக்கிறது என்று கேட்பார். வலியைச் சொல்ல avoir mal à என்ற வடிவம் (பாடம் A1-45). காய்ச்சல், இருமல், தலைசுற்றல், குமட்டல், சோர்வு ஆகிய அறிகுறிகளுக்கான பிரெஞ்சு வடிவங்கள் விதிகள் பகுதியிலும் எடுத்துக்காட்டுகளிலும் உள்ளன. அறிகுறி எப்போதிலிருந்து இருக்கிறது என்று depuis கொண்டு சொல்லுங்கள்; இது மருத்துவருக்கு மிக முக்கியமான தகவல். உங்களுக்குத் தெரிந்த ஒவ்வாமைகளையும் எப்போதும் சொல்லுங்கள்.'
    },
    {
      title: 'அறிவுரையும் மருந்தகமும்',
      ta: 'மருத்துவர் அறிவுரை சொல்ல il faut + அடிப்படை வினை அல்லது vous கட்டளை வடிவம் பயன்படுத்துவார்: "Il faut vous reposer", "Prenez ce médicament trois fois par jour", "Évitez le sucre". மருந்துச் சீட்டு l’ordonnance; அதை மருந்தகத்தில் (la pharmacie) கொடுக்க வேண்டும். மாத்திரை un comprimé, சிரப் un sirop. அளவைப் பற்றிச் சந்தேகம் இருந்தால் மருந்தாளரிடம் கேளுங்கள். இந்தப் பாடம் மொழிப் பயிற்சி மட்டுமே; மருத்துவ ஆலோசனை அல்ல.'
    }
  ],
  rules: [
    { fr: 'prendre rendez-vous · le médecin traitant · la carte Vitale', ta: 'சந்திப்பு' },
    { fr: 'avoir mal à / au / aux · avoir de la fièvre · tousser · depuis + durée', ta: 'அறிகுறிகள்' },
    { fr: 'il faut + infinitif · Prenez… · Évitez…', ta: 'அறிவுரை' },
    { fr: 'l’ordonnance · un médicament · un comprimé · un sirop', ta: 'மருந்தகம்' }
  ],
  formation: [
    { pattern: 'J’ai mal à + partie du corps + depuis + durée.', ta: 'J’ai mal à la gorge depuis hier.' },
    { pattern: 'Il faut + infinitif.', ta: 'Il faut boire beaucoup d’eau.' }
  ],
  examples: [
    { fr: 'Je voudrais prendre rendez-vous, c’est urgent.', ta: 'சந்திப்பு நேரம் வேண்டும், அவசரம்.' },
    { fr: 'J’ai de la fièvre et je tousse depuis trois jours.', ta: 'மூன்று நாட்களாக எனக்குக் காய்ச்சலும் இருமலும் இருக்கின்றன.' },
    { fr: 'Mon fils a mal au ventre depuis ce matin.', ta: 'இன்று காலையிலிருந்து என் மகனுக்கு வயிறு வலிக்கிறது.' },
    { fr: 'Vous prenez des médicaments en ce moment ?', ta: 'இப்போது ஏதாவது மருந்து எடுக்கிறீர்களா?' },
    { fr: 'Il faut vous reposer et boire beaucoup d’eau.', ta: 'நீங்கள் ஓய்வெடுத்து நிறைய தண்ணீர் குடிக்க வேண்டும்.' },
    { fr: 'Prenez un comprimé matin et soir.', ta: 'காலையிலும் மாலையிலும் ஒரு மாத்திரை எடுங்கள்.' },
    { fr: 'Voici votre ordonnance.', ta: 'இதோ உங்கள் மருந்துச் சீட்டு.' },
    { fr: 'Vous avez votre carte Vitale ?', ta: 'உங்கள் மருத்துவ அட்டை இருக்கிறதா?' }
  ],
  comparison: {
    ta: 'மருத்துவர் அறிவுரையின் மூன்று வடிவங்கள்.',
    items: [
      { fr: 'Il faut dormir.', ta: 'தூங்க வேண்டும் (பொதுவான அறிவுரை)' },
      { fr: 'Dormez bien.', ta: 'நன்றாகத் தூங்குங்கள் (கட்டளை வடிவம்)' },
      { fr: 'Vous devez dormir.', ta: 'நீங்கள் தூங்க வேண்டும் (devoir)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'J’ai mal ___ gorge.', options: ['à la', 'au', 'de la'], answer: 0, explanation: 'gorge பெண்பால் → à la gorge.' },
      { type: 'choice', prompt: 'Le papier du médecin pour la pharmacie :', options: ['l’ordonnance', 'la fiche de paie', 'le bail'], answer: 0, explanation: 'மருந்துச் சீட்டு = l’ordonnance.' },
      { type: 'choice', prompt: 'J’ai ___ fièvre.', options: ['de la', 'la', 'du'], answer: 0, explanation: 'சரியான வடிவம்: avoir de la fièvre.' },
      { type: 'choice', prompt: 'J’ai mal à la tête ___ hier.', options: ['depuis', 'il y a', 'pendant'], answer: 0, explanation: 'எப்போதிலிருந்து = depuis.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Je voudrais prendre ___ avec le docteur.', answer: 'rendez-vous', explanation: 'சந்திப்பு நேரம் = rendez-vous.' },
      { type: 'fill', prompt: 'Il ___ boire beaucoup d’eau.', answer: 'faut', explanation: 'அறிவுரை = il faut.' },
      { type: 'fill', prompt: 'Mon fils a mal ___ dents.', answer: 'aux', explanation: 'சரியான வடிவம்: à + les → aux.' },
      { type: 'fill', prompt: '___ ce médicament deux fois par jour. (prendre, vous)', answer: 'Prenez', explanation: 'vous கட்டளை → Prenez.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je suis fièvre.', answer: 'J’ai de la fièvre.', explanation: 'காய்ச்சல் → avoir de la fièvre.' },
      { type: 'fix', prompt: 'Il faut que se reposer.', answer: 'Il faut se reposer.', explanation: 'il faut + அடிப்படை வினை.' },
      { type: 'translate', prompt: 'இரண்டு நாட்களாக எனக்கு முதுகு வலிக்கிறது.', answer: 'J’ai mal au dos depuis deux jours.', accept: ["J'ai mal au dos depuis deux jours."], explanation: 'சரியான வடிவம்: avoir mal au dos + depuis.' },
      { type: 'translate', prompt: 'எனக்கு மருத்துவரிடம் சந்திப்பு நேரம் வேண்டும்.', answer: 'Je voudrais prendre rendez-vous chez le médecin.', accept: ['Je voudrais un rendez-vous avec le médecin.', 'Je voudrais prendre rendez-vous avec le médecin.'], explanation: 'சரியான வடிவம்: prendre rendez-vous.' }
    ]
  },
  summary: [
    'prendre rendez-vous ; médecin traitant ; carte Vitale.',
    'avoir mal à…, avoir de la fièvre, tousser + depuis.',
    'il faut + அடிப்படை வினை ; Prenez… ; ordonnance, comprimé.'
  ],
  conversationTips: [
    { fr: 'C’est grave, docteur ?', ta: 'இது தீவிரமானதா, மருத்துவரே?' },
    { fr: 'Je suis allergique à la pénicilline.', ta: 'ஒவ்வாமை இருப்பதைச் சொல்ல (உங்கள் நிலைக்கு ஏற்ப மாற்றுங்கள்).' },
    { fr: 'Vous pouvez répéter plus lentement, s’il vous plaît ?', ta: 'மருத்துவர் சொல்வது புரியாவிட்டால் மீண்டும் கேட்க.' }
  ]
};

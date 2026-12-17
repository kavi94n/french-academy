// Leçon A1-9 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் உறவுமுறைச் சொற்கள் மிக நுட்பமானவை: அண்ணன், தம்பி; மாமா, சித்தப்பா, பெரியப்பா. பிரெஞ்சில் ஒரே சொல் பல உறவுகளைக் குறிக்கிறது (frère, oncle, tante). மேலும் "என்" என்பது பேசுபவரின் பாலைப் பொறுத்தது அல்ல, உறவினரின் பாலைப் பொறுத்தது: mon père, ma mère.',
    mistakes: [
      { wrong: 'Ma père (une femme parle)', right: 'Mon père', why: 'père ஆண்பால் → mon; பேசுபவரின் பால் முக்கியமில்லை.' },
      { wrong: 'mon frère aîné (pour « தம்பி »)', right: 'mon petit frère', why: 'இளையவர் → petit ; மூத்தவர் → grand.' }
    ],
    tip: 'பிரெஞ்சில் தனிச் சொல் இல்லாத உறவுக்கு "le frère de mon père" போல de கொண்டு விளக்குங்கள்.'
  },
  objectives: [
    'குடும்ப உறுப்பினர்களின் பெயர்களைப் பிரெஞ்சில் சொல்லுதல்.',
    'mon, ma, mes கொண்டு "என்" குடும்பத்தைப் பற்றிப் பேசுதல்.',
    'தமிழின் விரிவான உறவுமுறைச் சொற்களைப் பிரெஞ்சில் விளக்கிச் சொல்லுதல் (grand frère, le frère de mon père).'
  ],
  details: [
    {
      title: 'தமிழ் உறவுமுறை, பிரெஞ்சு உறவுமுறை',
      ta: 'தமிழில் உறவுமுறைச் சொற்கள் மிக விரிவானவை: அண்ணன், தம்பி, அக்கா, தங்கை; மாமா, சித்தப்பா, பெரியப்பா. பிரெஞ்சில் இவை குறைவு: அண்ணனும் தம்பியும் frère, அக்காவும் தங்கையும் sœur, எல்லா மாமாக்களும் oncle, அத்தை, சித்தி, பெரியம்மா எல்லோரும் tante. மூத்தவரா இளையவரா என்று சொல்ல grand (மூத்த) அல்லது petit (இளைய) சேர்க்கலாம்: mon grand frère (என் அண்ணன்), ma petite sœur (என் தங்கை).'
    },
    {
      title: 'என் குடும்பம்: mon, ma, mes',
      ta: '"என்" என்று சொல்லப் பிரெஞ்சில் மூன்று வடிவங்கள் உள்ளன; அவை குடும்ப உறுப்பினரின் பாலையும் எண்ணையும் பொறுத்தவை: ஆண்பால் ஒருமைக்கு mon (mon père), பெண்பால் ஒருமைக்கு ma (ma mère), பன்மைக்கு mes (mes parents). பேசுபவர் ஆணா பெண்ணா என்பது முக்கியமில்லை. உயிரெழுத்தில் தொடங்கும் பெண்பால் சொல்லுக்கு ma அல்ல, mon: mon amie. இது பாடம் A1-22-இல் விரிவாக வரும்.'
    },
    {
      title: 'குடும்பத்தை அறிமுகப்படுத்துதல்',
      ta: 'குடும்பத்தைப் பற்றிச் சொல்ல avoir வினை பயன்படுகிறது: "J’ai deux frères" (எனக்கு இரண்டு சகோதரர்கள்). ஒருவரைக் காட்டி அறிமுகப்படுத்த "Voici" அல்லது "C’est": "Voici ma femme", "C’est mon fils". திருமண நிலையைச் சொல்ல: "Je suis marié(e)" (திருமணமானவர்), "Je suis célibataire" (திருமணமாகாதவர்).'
    }
  ],
  rules: [
    { fr: 'le père, la mère, les parents · le frère, la sœur', ta: 'பெற்றோர், உடன்பிறந்தோர்' },
    { fr: 'le fils, la fille, les enfants · le mari, la femme', ta: 'பிள்ளைகள், கணவன், மனைவி' },
    { fr: 'mon + masculin · ma + féminin · mes + pluriel', ta: '"என்" — உறுப்பினரின் பால், எண்ணுக்கு ஏற்ப' },
    { fr: 'grand frère / petite sœur', ta: 'மூத்த / இளைய' }
  ],
  formation: [
    { pattern: 'J’ai + nombre + frère(s) / sœur(s) / enfant(s)', ta: 'எண்ணிக்கை → J’ai un frère et deux sœurs.' },
    { pattern: 'Voici / C’est + mon / ma / mes + membre de la famille', ta: 'அறிமுகம் → Voici mes parents.' },
    { pattern: 'Je n’ai pas de + frère / sœur / enfant', ta: 'இல்லை என்று சொல்ல → Je n’ai pas d’enfant. (பாடம் A1-15)' }
  ],
  examples: [
    { fr: 'Voici ma famille.', ta: 'இது என் குடும்பம்.' },
    { fr: 'J’ai un grand frère et une petite sœur.', ta: 'எனக்கு ஒரு அண்ணனும் ஒரு தங்கையும் இருக்கிறார்கள்.' },
    { fr: 'Mon père est chauffeur.', ta: 'என் அப்பா ஓட்டுநர்.' },
    { fr: 'Ma mère habite à Jaffna.', ta: 'என் அம்மா யாழ்ப்பாணத்தில் வசிக்கிறார்.' },
    { fr: 'Mes grands-parents ont quatre-vingts ans.', ta: 'என் தாத்தா பாட்டிக்கு எண்பது வயது.' },
    { fr: 'Je suis marié, j’ai deux enfants.', ta: 'எனக்குத் திருமணமாகிவிட்டது, இரண்டு பிள்ளைகள் இருக்கிறார்கள்.' },
    { fr: 'C’est mon oncle, le frère de ma mère.', ta: 'இவர் என் மாமா, என் அம்மாவின் சகோதரர்.' },
    { fr: 'Je n’ai pas de sœur.', ta: 'எனக்குச் சகோதரி இல்லை.' }
  ],
  comparison: {
    ta: 'ஒரு பிரெஞ்சுச் சொல்லுக்குப் பல தமிழ்ச் சொற்கள். தெளிவாகச் சொல்ல வேண்டுமானால் "le frère de mon père" போல de கொண்டு விளக்குங்கள்.',
    items: [
      { fr: 'mon frère', ta: 'அண்ணன் அல்லது தம்பி' },
      { fr: 'mon oncle (le frère de mon père)', ta: 'சித்தப்பா அல்லது பெரியப்பா' },
      { fr: 'ma tante (la sœur de ma mère)', ta: 'சித்தி அல்லது பெரியம்மா' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: '___ père s’appelle Ravi.', options: ['Mon', 'Ma', 'Mes'], answer: 0, explanation: 'père ஆண்பால் ஒருமை → mon.' },
      { type: 'choice', prompt: '___ sœur a dix ans.', options: ['Mon', 'Ma', 'Mes'], answer: 1, explanation: 'sœur பெண்பால் ஒருமை → ma.' },
      { type: 'choice', prompt: '___ parents habitent à Paris.', options: ['Mon', 'Ma', 'Mes'], answer: 2, explanation: 'parents பன்மை → mes.' },
      { type: 'choice', prompt: 'La mère de ma mère, c’est ma…', options: ['tante', 'grand-mère', 'sœur'], answer: 1, explanation: 'அம்மாவின் அம்மா = பாட்டி = grand-mère.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Le frère de mon père, c’est mon ___.', answer: 'oncle', explanation: 'அப்பாவின் சகோதரர் = oncle (சித்தப்பா அல்லது பெரியப்பா).' },
      { type: 'fill', prompt: 'J’ai deux ___ : un fils et une fille.', answer: 'enfants', explanation: 'மகனும் மகளும் = enfants (பிள்ளைகள்).' },
      { type: 'fill', prompt: 'Mon grand ___ (அண்ணன்)', answer: 'frère', explanation: 'அண்ணன் = grand frère.' },
      { type: 'fill', prompt: 'Ma ___ sœur (தங்கை)', answer: 'petite', explanation: 'தங்கை = petite sœur.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Ma père est médecin.', answer: 'Mon père est médecin.', explanation: 'père ஆண்பால் → mon; பேசுபவரின் பால் முக்கியமில்லை.' },
      { type: 'fix', prompt: 'Je n’ai pas une sœur.', answer: 'Je n’ai pas de sœur.', explanation: 'எதிர்மறைக்குப் (négation) பின் une → de (பாடம் A1-15).' },
      { type: 'translate', prompt: 'என் தம்பிக்கு பதினைந்து வயது.', answer: 'Mon petit frère a quinze ans.', accept: ['Mon petit frère a 15 ans.'], explanation: 'தம்பி = petit frère ; வயது → avoir.' },
      { type: 'translate', prompt: 'இவர்கள் என் பெற்றோர்.', answer: 'Ce sont mes parents.', accept: ['Voici mes parents.'], explanation: 'பன்மை → mes ; ce sont = இவர்கள்.' }
    ]
  },
  summary: [
    'père, mère, frère, sœur, fils, fille, mari, femme, grands-parents.',
    'mon (ஆண்பால்), ma (பெண்பால்), mes (பன்மை) — உறுப்பினரின் பாலைப் பொறுத்து.',
    'அண்ணன் = grand frère, தங்கை = petite sœur; மாமா, சித்தப்பா, பெரியப்பா = oncle.'
  ],
  conversationTips: [
    { fr: 'Tu as des frères et sœurs ?', ta: 'புதிய நண்பரிடம் குடும்பத்தைப் பற்றிக் கேட்க.' },
    { fr: 'J’ai une grande famille au Sri Lanka.', ta: 'தொலைவில் உள்ள குடும்பத்தைப் பற்றிச் சொல்ல.' },
    { fr: 'C’est le frère de mon père.', ta: 'பிரெஞ்சில் தனிச் சொல் இல்லாத உறவை de கொண்டு விளக்க.' }
  ]
};

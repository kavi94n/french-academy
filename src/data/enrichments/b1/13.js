// Leçon B1-13 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../b1.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "இது", "அது", "இவனுடையது", "படிப்பவர்கள்" என்று சுட்டுச் சொல் அல்லது பெயரெச்சம் பெயர்ச்சொல்லின் இடத்தை நிரப்புகிறது. பிரெஞ்சில் celui, celle, ceux, celles ஆகியவை மாற்றப்படும் பெயர்ச்சொல்லின் பாலையும் எண்ணையும் பின்பற்றுகின்றன, மேலும் தனியாக நிற்க முடியாது: -ci / -là, de, அல்லது qui / que / dont உடன் வர வேண்டும்.',
    mistakes: [
      { wrong: 'Je préfère celle.', right: 'Je préfère celle-ci.', why: 'celle தனியாக வராது.' },
      { wrong: 'C’est la voiture de Paul ? — Non, c’est celui de Marie.', right: '— Non, c’est celle de Marie.', why: 'la voiture பெண்பால் → celle.' },
      { wrong: 'Ça est vrai.', right: 'C’est vrai.', why: 'être உடன் ce, ça அல்ல.' }
    ],
    tip: 'கடையில்: "Celui-ci ou celui-là ?" (இதுவா அதுவா?) — விரலால் காட்டிச் சொல்லலாம்.'
  },
  objectives: [
    'celui, celle, ceux, celles ஆகியவற்றை மாற்றப்படும் பெயர்ச்சொல்லின் பால், எண்ணுக்கு ஏற்பத் தேர்ந்தெடுத்தல்.',
    'அவற்றை -ci / -là, de + பெயர், qui / que / dont உடன் பயன்படுத்துதல்.',
    'பொருள் குறிப்பிடாத ça, cela, ceci ஆகியவற்றைப் பயன்படுத்துதல்.'
  ],
  details: [
    {
      title: 'பெயர்ச்சொல்லை மீண்டும் சொல்லாமல் இருக்க',
      ta: 'ஒரு பெயர்ச்சொல்லை ஏற்கெனவே சொல்லியிருந்தால், அதை மீண்டும் சொல்லாமல் சுட்டுப் பிரதிப்பெயரைப் (pronom) பயன்படுத்துகிறோம். அது அந்தப் பெயர்ச்சொல்லின் பாலையும் எண்ணையும் பின்பற்றுகிறது: ஆண் ஒருமை, பெண் ஒருமை, ஆண் பன்மை, பெண் பன்மை என நான்கு வடிவங்கள் (விதிகள் பகுதியில்). "Quel gâteau ? — Celui-ci" (எந்தக் கேக்? — இது). பெயர்ச்சொல்லின் பாலைச் சரியாகத் தெரியாவிட்டால் தவறு வரும்; எனவே சொற்களை எப்போதும் சுட்டிடைச்சொல்லுடன் கற்றுக்கொள்ளுங்கள்.'
    },
    {
      title: 'தனியாக நிற்காது',
      ta: 'இந்தப் பிரதிப்பெயர்கள் (pronom) தனியாக வருவதில்லை; மூன்றில் ஒன்றுடன் சேர வேண்டும். அருகில் / தொலைவில் காட்ட -ci / -là: "Celle-ci ou celle-là ?". உடைமையைக் (possession) காட்ட de + பெயர்: "Ma voiture et celle de mon frère" (என் சகோதரனுடையது). ஒரு விளக்கத்தைச் சேர்க்க தொடர்புப் பிரதிப்பெயர் (பாடம் B1-4): "Ceux qui étudient réussissent" (படிப்பவர்கள் வெற்றி பெறுவார்கள்), "Celui dont je parle". கடைசி அமைப்பு பழமொழிகளிலும் அறிவிப்புகளிலும் அடிக்கடி வருகிறது.'
    },
    {
      title: 'பொருள் குறிப்பிடாத ça, cela, ceci',
      ta: 'குறிப்பிட்ட பெயர்ச்சொல் இல்லாமல் ஒரு கருத்தை, நிலையை, அல்லது காட்டப்படும் பொருளைக் குறிக்க ça பயன்படுகிறது; இது பேச்சு வடிவம். அதன் முறைசார் வடிவம் cela; ceci அருகில் உள்ளதைக் காட்டுகிறது, எழுத்தில் மட்டும். "Ça coûte combien ?" (இது எவ்வளவு?), "Cela dépend" (அது பொறுத்தது). être உடன் ça-க்குப் பதில் ce வருகிறது: "C’est vrai". மின்னஞ்சலிலும் கடிதத்திலும் cela எழுதுவது மரியாதையாகத் தெரிகிறது.'
    }
  ],
  rules: [
    { fr: 'celui (m. sg.) · celle (f. sg.) · ceux (m. pl.) · celles (f. pl.)', ta: 'நான்கு வடிவங்கள்' },
    { fr: 'celui-ci / celui-là · celle-ci / celle-là', ta: 'அருகில் / தொலைவில்' },
    { fr: 'celui de + nom · celui qui / que / dont …', ta: 'உடைமை (possession), விளக்கம்' },
    { fr: 'ça (oral) · cela (écrit, formel) · ceci (écrit) · c’est', ta: 'பொருள் குறிப்பிடாதவை' }
  ],
  formation: [
    { pattern: 'nom déjà dit → celui / celle / ceux / celles + de + nom', ta: 'Ce n’est pas mon sac, c’est celui de Ravi.' },
    { pattern: 'Ceux / Celles + qui + verbe', ta: 'Celles qui veulent venir peuvent s’inscrire.' }
  ],
  examples: [
    { fr: 'Quelle robe tu préfères ? — Celle-ci.', ta: 'எந்த உடை உனக்குப் பிடிக்கும்? — இது.' },
    { fr: 'Ce livre-ci ou celui-là ?', ta: 'இந்தப் புத்தகமா அந்தப் புத்தகமா?' },
    { fr: 'C’est la voiture de Paul ? — Non, c’est celle de Marie.', ta: 'இது பாலின் காரா? — இல்லை, மேரியுடையது.' },
    { fr: 'Mes enfants et ceux de ma sœur jouent ensemble.', ta: 'என் குழந்தைகளும் என் சகோதரியின் குழந்தைகளும் சேர்ந்து விளையாடுகிறார்கள்.' },
    { fr: 'Ceux qui étudient réussissent.', ta: 'படிப்பவர்கள் வெற்றி பெறுவார்கள்.' },
    { fr: 'Celui que tu cherches est parti.', ta: 'நீ தேடுபவர் கிளம்பிவிட்டார்.' },
    { fr: 'Ça coûte combien ?', ta: 'இது எவ்வளவு?' },
    { fr: 'Cela dépend de vos horaires.', ta: 'அது உங்கள் நேர அட்டவணையைப் பொறுத்தது.' }
  ],
  comparison: {
    ta: 'பெயர்ச்சொல் → சுட்டுப் பிரதிப்பெயர் (pronom).',
    items: [
      { fr: 'le sac → celui-ci', ta: 'ஆண் ஒருமை' },
      { fr: 'la maison → celle de mes parents', ta: 'பெண் ஒருமை' },
      { fr: 'les étudiants → ceux qui travaillent', ta: 'ஆண் / கலப்புப் பன்மை' },
      { fr: 'les fleurs → celles-là', ta: 'பெண் பன்மை' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Quel stylo ? — ___ -ci.', options: ['Celui', 'Celle', 'Ceux'], answer: 0, explanation: 'le stylo (ஆண் ஒருமை) → celui.' },
      { type: 'choice', prompt: 'Quelle chemise ? — ___ -là.', options: ['Celui', 'Celle', 'Celles'], answer: 1, explanation: 'la chemise (பெண் ஒருமை) → celle.' },
      { type: 'choice', prompt: '___ qui travaillent réussissent.', options: ['Ceux', 'Celui', 'Ça'], answer: 0, explanation: 'பன்மை, வினை travaillent → ceux.' },
      { type: 'choice', prompt: '___ coûte combien ?', options: ['Ça', 'Celui', 'Ce'], answer: 0, explanation: 'பொருள் குறிப்பிடாமல், பேச்சு → ça.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Ce n’est pas ma clé, c’est ___ de Ravi.', answer: 'celle', explanation: 'சரியான வடிவம்: la clé → celle.' },
      { type: 'fill', prompt: 'Mes livres et ___ de mon frère.', answer: 'ceux', explanation: 'சரியான வடிவம்: les livres → ceux.' },
      { type: 'fill', prompt: 'Les fleurs ? Je préfère ___ -ci.', answer: 'celles', explanation: 'சரியான வடிவம்: les fleurs → celles.' },
      { type: 'fill', prompt: '___ dépend. (முறைசார்)', answer: 'Cela', explanation: 'முறைசார் → cela.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Je préfère celui.', answer: 'Je préfère celui-ci.', accept: ['Je préfère celui-là.'], explanation: 'celui தனியாக வராது.' },
      { type: 'fix', prompt: 'Ça est intéressant.', answer: 'C’est intéressant.', accept: ["C'est intéressant.", 'Cela est intéressant.'], explanation: 'être உடன் ce.' },
      { type: 'translate', prompt: 'இது பாலின் காரா? — இல்லை, மேரியுடையது.', answer: 'C’est la voiture de Paul ? — Non, c’est celle de Marie.', accept: ["C'est la voiture de Paul ? — Non, c'est celle de Marie."], explanation: 'சரியான வடிவம்: la voiture → celle de.' },
      { type: 'translate', prompt: 'படிப்பவர்கள் வெற்றி பெறுவார்கள்.', answer: 'Ceux qui étudient réussissent.', explanation: 'ceux qui + வினை.' }
    ]
  },
  summary: [
    'celui, celle, ceux, celles — பெயர்ச்சொல்லின் பால், எண்ணைப் பின்பற்றுகின்றன.',
    'எப்போதும் -ci / -là, de + பெயர், அல்லது qui / que / dont உடன்.',
    'ça (பேச்சு), cela (முறைசார்), ceci (எழுத்து); être உடன் c’est.'
  ],
  conversationTips: [
    { fr: 'Celui-ci, s’il vous plaît.', ta: 'இது, தயவுசெய்து. (கடையில் காட்டி)' },
    { fr: 'Ça ne fait rien.', ta: 'பரவாயில்லை.' },
    { fr: 'Ça dépend.', ta: 'அது பொறுத்தது.' }
  ]
};

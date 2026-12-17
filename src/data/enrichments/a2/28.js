// Leçon A2-28 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழில் "படிக்கப் பிடிக்கும்", "ஓட்டத் தெரியும்" என்று செயல் வினை "-க்க", "-த்" வடிவில் முதன்மை வினைக்கு முன் வருகிறது. பிரெஞ்சில் முதன்மை வினை முதலில் மாறி, அதன் பின் அடிப்படை வினை (infinitif) மாற்றமின்றி வருகிறது: J’aime lire. இந்த வினைகளுக்குப் பின் à, de எதுவும் இல்லை.',
    mistakes: [
      { wrong: 'J’aime de lire.', right: 'J’aime lire.', why: 'aimer + நேரடியாக அடிப்படை வினை.' },
      { wrong: 'Je veux pars.', right: 'Je veux partir.', why: 'இரண்டாவது வினை அடிப்படை வடிவில்.' },
      { wrong: 'Je ne veux partir pas.', right: 'Je ne veux pas partir.', why: 'ne … pas முதல் வினையைச் சுற்றி.' }
    ],
    tip: 'savoir + அடிப்படை வினை = திறமை ("Je sais nager" — நீச்சல் தெரியும்); pouvoir = வாய்ப்பு அல்லது அனுமதி.'
  },
  objectives: [
    'aimer, préférer, vouloir, pouvoir, devoir, savoir, espérer போன்ற வினைகளுக்குப் பின் நேரடியாக அடிப்படை வினையை வைத்தல்.',
    'எதிர்மறையையும் (négation) பிரதிப்பெயரையும் (pronom) சரியான இடத்தில் வைத்தல் (Je ne veux pas le voir).',
    'savoir, pouvoir ஆகியவற்றின் பொருள் வேறுபாட்டைப் புரிந்துகொள்ளுதல்.'
  ],
  details: [
    {
      title: 'இரண்டு வினைகள், ஒரு அமைப்பு',
      ta: 'விருப்பம், திறமை, கடமை, நம்பிக்கை ஆகியவற்றைச் சொல்லும் சில வினைகளுக்குப் பின் இரண்டாவது வினை நேரடியாக, அடிப்படை வடிவில் வருகிறது; இடையில் எந்த முன்னிடைச்சொல்லும் (préposition) இல்லை: "J’aime lire". முதல் வினை மட்டுமே எழுவாய்க்கு (sujet) ஏற்ப மாறுகிறது; இரண்டாவது ஒருபோதும் மாறுவதில்லை. இந்த வினைகளின் முழுப் பட்டியல் விதிகள் பகுதியில் உள்ளது. இவை அன்றாடப் பேச்சின் பெரும்பகுதியை உருவாக்குகின்றன.'
    },
    {
      title: 'எதிர்மறையும் (négation) பிரதிப்பெயரும் (pronom)',
      ta: 'எதிர்மறையில் (négation) ne, pas ஆகியவை முதல் வினையை மட்டும் சுற்றி வருகின்றன; அடிப்படை வினை வெளியே நிற்கிறது: "Je ne veux pas partir" (கிளம்ப விரும்பவில்லை). பிரதிப்பெயர் (le, la, lui, y, en) அது சார்ந்த அடிப்படை வினைக்கு முன் வருகிறது, முதல் வினைக்கு முன் அல்ல: "Je veux le voir" (அவனைப் பார்க்க விரும்புகிறேன்). இரண்டையும் சேர்த்தால்: "Je ne peux pas y aller" (அங்கே போக முடியாது).'
    },
    {
      title: 'தெரியும், முடியும்',
      ta: 'தமிழில் "தெரியும்", "முடியும்" என்ற வேறுபாடு பிரெஞ்சிலும் உள்ளது. கற்றுக்கொண்ட திறமைக்கு savoir: "Je sais nager" (எனக்கு நீச்சல் தெரியும்), "Tu sais conduire ?". சூழலைப் பொறுத்த வாய்ப்புக்கும் அனுமதிக்கும் pouvoir: "Je ne peux pas nager aujourd’hui, il fait froid" (இன்று நீந்த முடியாது). வேலை நேர்காணலில் உங்கள் திறமைகளைச் சொல்ல savoir மிகவும் உதவுகிறது.'
    }
  ],
  rules: [
    { fr: 'aimer · adorer · détester · préférer · vouloir · pouvoir · devoir · savoir · aller · espérer + infinitif', ta: 'நேரடியாக அடிப்படை வினை' },
    { fr: 'ne + verbe 1 + pas + infinitif', ta: 'எதிர்மறை (négation)' },
    { fr: 'verbe 1 + pronom + infinitif : Je veux le voir', ta: 'பிரதிப்பெயர் (pronom) இடம்' },
    { fr: 'savoir = திறமை · pouvoir = வாய்ப்பு, அனுமதி', ta: 'பொருள் வேறுபாடு' }
  ],
  formation: [
    { pattern: 'sujet + verbe conjugué + infinitif + complément', ta: 'J’espère trouver un travail.' },
    { pattern: 'sujet + ne + verbe conjugué + pas + pronom + infinitif', ta: 'Je ne peux pas t’aider.' }
  ],
  examples: [
    { fr: 'J’adore cuisiner pour ma famille.', ta: 'என் குடும்பத்துக்குச் சமைப்பது எனக்கு மிகவும் பிடிக்கும்.' },
    { fr: 'Tu sais conduire ?', ta: 'உனக்குக் கார் ஓட்டத் தெரியுமா?' },
    { fr: 'Je préfère prendre le métro.', ta: 'மெட்ரோவில் போவதையே விரும்புகிறேன்.' },
    { fr: 'Nous devons partir à huit heures.', ta: 'நாங்கள் எட்டு மணிக்குக் கிளம்ப வேண்டும்.' },
    { fr: 'J’espère trouver un bon travail.', ta: 'நல்ல வேலை கிடைக்கும் என்று நம்புகிறேன்.' },
    { fr: 'Je ne veux pas rester seul.', ta: 'நான் தனியாக இருக்க விரும்பவில்லை.' },
    { fr: 'Ce film ? Je veux le voir.', ta: 'அந்தப் படமா? அதைப் பார்க்க விரும்புகிறேன்.' },
    { fr: 'Je ne peux pas venir ce soir.', ta: 'இன்று மாலை என்னால் வர முடியாது.' }
  ],
  comparison: {
    ta: 'savoir ↔ pouvoir.',
    items: [
      { fr: 'Je sais nager.', ta: 'நீச்சல் தெரியும் (திறமை)' },
      { fr: 'Je peux nager ici ?', ta: 'இங்கே நீந்தலாமா? (அனுமதி)' },
      { fr: 'Je ne peux pas nager, j’ai mal au bras.', ta: 'கை வலிப்பதால் நீந்த முடியாது (சூழல்)' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'J’aime ___ . (lire)', options: ['lire', 'de lire', 'lis'], answer: 0, explanation: 'aimer + நேரடியாக அடிப்படை வினை.' },
      { type: 'choice', prompt: 'Tu sais ___ ? (nager)', options: ['nages', 'nager', 'à nager'], answer: 1, explanation: 'savoir + அடிப்படை வினை.' },
      { type: 'choice', prompt: 'Je ne veux ___ partir.', options: ['pas', 'partir pas', 'de'], answer: 0, explanation: 'ne … pas முதல் வினையைச் சுற்றி.' },
      { type: 'choice', prompt: 'Le film ? Je veux ___ voir.', options: ['le', 'lui', 'la'], answer: 0, explanation: 'le film → le, அடிப்படை வினைக்கு முன்.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Nous ___ partir tôt. (devoir)', answer: 'devons', explanation: 'devoir; நாங்கள் → devons.' },
      { type: 'fill', prompt: 'J’espère ___ mon examen. (réussir)', answer: 'réussir', explanation: 'espérer + அடிப்படை வினை.' },
      { type: 'fill', prompt: 'Elle ___ conduire. (savoir, அவள்)', answer: 'sait', explanation: 'சரியான வடிவம்: savoir; elle → sait.' },
      { type: 'fill', prompt: 'Je ne peux pas ___ aider. (உனக்கு)', answer: 't’', accept: ["t'", 'te'], explanation: 'பிரதிப்பெயர் (pronom) அடிப்படை வினைக்கு முன்.' }
    ],
    hard: [
      { type: 'fix', prompt: 'J’aime de cuisiner.', answer: 'J’aime cuisiner.', accept: ["J'aime cuisiner."], explanation: 'aimer + நேரடியாக.' },
      { type: 'fix', prompt: 'Je le veux voir.', answer: 'Je veux le voir.', explanation: 'பிரதிப்பெயர் (pronom) அடிப்படை வினைக்கு முன்.' },
      { type: 'translate', prompt: 'உனக்குக் கார் ஓட்டத் தெரியுமா?', answer: 'Tu sais conduire ?', explanation: 'திறமை → savoir.' },
      { type: 'translate', prompt: 'இன்று மாலை என்னால் வர முடியாது.', answer: 'Je ne peux pas venir ce soir.', explanation: 'pouvoir எதிர்மறை (négation) + அடிப்படை வினை.' }
    ]
  },
  summary: [
    'aimer, vouloir, pouvoir, devoir, savoir, espérer + நேரடியாக அடிப்படை வினை.',
    'ne … pas முதல் வினையைச் சுற்றி; பிரதிப்பெயர் (pronom) அடிப்படை வினைக்கு முன்.',
    'savoir = திறமை; pouvoir = வாய்ப்பு, அனுமதி.'
  ],
  conversationTips: [
    { fr: 'Tu veux venir avec nous ?', ta: 'எங்களுடன் வர விரும்புகிறாயா?' },
    { fr: 'Je dois y aller, à plus !', ta: 'நான் கிளம்ப வேண்டும், பிறகு பார்க்கலாம்!' },
    { fr: 'Je sais parler tamoul et français.', ta: 'எனக்குத் தமிழும் பிரெஞ்சும் பேசத் தெரியும்.' }
  ]
};

// Leçon A2-53 au format complet (18 rubriques). BROUILLON : à faire relire par un enseignant de FLE
// tamoulophone avant validation. Format documenté dans ../a2.js.
export default {
  draft: true,
  tamilNotes: {
    contrast: 'தமிழ்ச் சமூகத்தில் அழைப்பை நேரடியாக மறுப்பது சில நேரம் மரியாதைக் குறைவாகக் கருதப்படுகிறது. பிரான்சில் தெளிவாக, ஆனால் மென்மையாக மறுப்பது இயல்பு: "Désolé, je ne peux pas" + காரணம் + "C’est dommage". "Je t’invite" என்றால் பெரும்பாலும் அழைப்பவர் செலவு செய்கிறார் என்று பொருள்.',
    mistakes: [
      { wrong: 'Avec plaisir, mais je ne peux pas.', right: 'Désolé, je ne peux pas, mais merci !', why: 'Avec plaisir = ஏற்பு மட்டும்.' },
      { wrong: 'Bon anniversaire de mariage à toi. (தம்பதிக்கு)', right: 'Bon anniversaire de mariage à vous deux !', why: 'இருவருக்கு → vous.' },
      { wrong: 'Ça te dit aller au cinéma ?', right: 'Ça te dit d’aller au cinéma ?', why: 'Ça te dit de + அடிப்படை வினை.' }
    ],
    tip: 'விருந்துக்குச் செல்லும்போது சிறிய பரிசு (பூ, இனிப்பு) கொண்டுபோவது பிரான்சிலும் வழக்கம்; சரியான நேரத்தை விடச் சற்று தாமதமாகச் செல்வது வீட்டு விருந்துகளில் சாதாரணம்.'
  },
  objectives: [
    'நண்பரையும் சக ஊழியரையும் ஒரு நிகழ்வுக்கு அழைத்தல் (Tu veux venir… ? Ça te dit de… ?).',
    'அழைப்பை ஏற்றல் அல்லது மரியாதையாக மறுத்தல், காரணத்துடன்.',
    'நிகழ்வுகளைப் பெயரிடுதலும் வாழ்த்துச் சொல்லுதலும் (Joyeux anniversaire, Félicitations, Bonne fête).'
  ],
  details: [
    {
      title: 'அழைத்தல்',
      ta: 'நண்பரை அழைக்க மூன்று பொதுவான கேள்விகள்: "Tu veux venir … ?" (வர விரும்புகிறாயா?), "Ça te dit de … ?" (… செய்யலாமா?), "Tu es libre samedi ?" (சனிக்கிழமை நேரம் இருக்கிறதா?). முறைசார் அழைப்புக்கு vous வடிவமும் நிபந்தனை வடிவமும்: "Nous serions heureux de vous accueillir". "Je t’invite !" என்றால் பெரும்பாலும் "நான் செலவு செய்கிறேன்" என்று பொருள். எப்போது, எங்கே, எத்தனை மணிக்கு என்பதைத் தெளிவாகச் சொல்லுங்கள்.'
    },
    {
      title: 'ஏற்றலும் மறுத்தலும்',
      ta: 'ஏற்க: "Avec plaisir !" (மகிழ்ச்சியுடன்), "Volontiers !", "Bonne idée !", "Pourquoi pas ?". மறுக்கும்போது மூன்று படிகள்: மன்னிப்பு, காரணம், வருத்தம்: "Désolé, je ne peux pas, je travaille. C’est dommage !". மாற்று நாளைப் பரிந்துரைப்பது நட்பைக் காட்டுகிறது: "Une autre fois ?" (இன்னொரு முறை?). காரணம் சொல்ல பாடம் A2-30-இன் சொற்களைப் பயன்படுத்துங்கள். நேரடியாக மறுப்பது பிரான்சில் மரியாதைக் குறைவு அல்ல.'
    },
    {
      title: 'நிகழ்வுகளும் வாழ்த்துகளும்',
      ta: 'பொதுவான நிகழ்வுகள்: பிறந்தநாள், திருமணம், மாலை விருந்து, கொண்டாட்டம், பிரியாவிடை விருந்து (பிரெஞ்சுப் பெயர்கள் விதிகள் பகுதியில்). ஒவ்வொன்றுக்கும் உரிய வாழ்த்து உண்டு: பிறந்தநாளுக்கு "Joyeux anniversaire !", வெற்றிக்கும் திருமணத்துக்கும் பிறப்புக்கும் "Félicitations !", பண்டிகைக்கு "Bonne fête !". தீபாவளி, பொங்கல் போன்ற எங்கள் பண்டிகைகளுக்கு பிரெஞ்சு நண்பர்களை அழைத்து, அவற்றைப் பிரெஞ்சில் விளக்கிச் சொல்லலாம்.'
    }
  ],
  rules: [
    { fr: 'Tu veux venir à … ? · Ça te dit de + infinitif ? · Tu es libre … ? · Je t’invite !', ta: 'அழைத்தல்' },
    { fr: 'Avec plaisir ! · Volontiers ! · Bonne idée ! · Pourquoi pas ?', ta: 'ஏற்றல்' },
    { fr: 'Désolé(e), je ne peux pas, + raison. · C’est dommage ! · Une autre fois ?', ta: 'மறுத்தல்' },
    { fr: 'un anniversaire · un mariage · une soirée · une fête · un pot de départ · Joyeux anniversaire ! · Félicitations ! · Bonne fête !', ta: 'நிகழ்வுகள், வாழ்த்துகள்' }
  ],
  formation: [
    { pattern: 'Ça te dit de + infinitif + moment ?', ta: 'Ça te dit d’aller au restaurant vendredi ?' },
    { pattern: 'Désolé(e), je ne peux pas + parce que / car + raison', ta: 'Désolée, je ne peux pas car je travaille.' }
  ],
  examples: [
    { fr: 'Tu veux venir à mon anniversaire samedi ?', ta: 'சனிக்கிழமை என் பிறந்தநாள் விழாவுக்கு வர விரும்புகிறாயா?' },
    { fr: 'Ça te dit d’aller au cinéma ce soir ?', ta: 'இன்று மாலை சினிமாவுக்குப் போகலாமா?' },
    { fr: 'Avec plaisir ! À quelle heure ?', ta: 'மகிழ்ச்சியுடன்! எத்தனை மணிக்கு?' },
    { fr: 'Désolé, je ne peux pas, je travaille ce week-end.', ta: 'மன்னிக்கவும், முடியாது, இந்த வார இறுதியில் வேலை இருக்கிறது.' },
    { fr: 'C’est dommage ! Une autre fois ?', ta: 'வருத்தம்! இன்னொரு முறை?' },
    { fr: 'Nous fêtons Diwali dimanche ; vous êtes les bienvenus.', ta: 'ஞாயிறன்று தீபாவளி கொண்டாடுகிறோம்; உங்களை வரவேற்கிறோம்.' },
    { fr: 'Félicitations pour ton mariage !', ta: 'உன் திருமணத்துக்கு வாழ்த்துகள்!' },
    { fr: 'Vendredi, il y a un pot de départ pour Marc.', ta: 'வெள்ளிக்கிழமை மார்க்குக்குப் பிரியாவிடை விருந்து.' }
  ],
  comparison: {
    ta: 'ஏற்றல் ↔ மறுத்தல்.',
    items: [
      { fr: 'Avec plaisir ! / Volontiers !', ta: 'ஏற்கிறேன்' },
      { fr: 'Pourquoi pas ?', ta: 'ஏன் கூடாது? (மென்மையான ஏற்பு)' },
      { fr: 'Désolé, je ne peux pas. C’est dommage !', ta: 'மரியாதையான மறுப்பு' }
    ]
  },
  exercises: {
    easy: [
      { type: 'choice', prompt: 'Pour accepter : ___ !', options: ['Avec plaisir', 'C’est dommage', 'Désolé'], answer: 0, explanation: 'ஏற்பு → Avec plaisir.' },
      { type: 'choice', prompt: 'Pour un anniversaire : ___ !', options: ['Félicitations', 'Joyeux anniversaire', 'Bon appétit'], answer: 1, explanation: 'பிறந்தநாள் → Joyeux anniversaire.' },
      { type: 'choice', prompt: 'Ça te dit ___ aller au parc ?', options: ['de', 'd’', 'à'], answer: 1, explanation: 'உயிரெழுத்துக்கு முன் d’.' },
      { type: 'choice', prompt: 'Un ami se marie : ___ !', options: ['Félicitations', 'Au secours', 'De rien'], answer: 0, explanation: 'திருமணம் → Félicitations.' }
    ],
    medium: [
      { type: 'fill', prompt: 'Désolé, je ne ___ pas, je travaille.', answer: 'peux', explanation: 'pouvoir; நான் → peux.' },
      { type: 'fill', prompt: 'C’est ___ ! Une autre fois ? (வருத்தம்)', answer: 'dommage', explanation: 'சரியான வடிவம்: C’est dommage.' },
      { type: 'fill', prompt: 'Tu es ___ samedi ? (நேரம் உண்டா)', answer: 'libre', explanation: 'நேரம் உண்டு → libre.' },
      { type: 'fill', prompt: 'Je t’ ___ ! (நான் செலவு செய்கிறேன்)', answer: 'invite', explanation: 'சரியான வடிவம்: Je t’invite.' }
    ],
    hard: [
      { type: 'fix', prompt: 'Ça te dit aller au restaurant ?', answer: 'Ça te dit d’aller au restaurant ?', accept: ["Ça te dit d'aller au restaurant ?"], explanation: 'Ça te dit de + அடிப்படை வினை.' },
      { type: 'fix', prompt: 'Avec plaisir, mais je ne peux pas venir.', answer: 'Désolé, je ne peux pas venir.', accept: ['Désolée, je ne peux pas venir.'], explanation: 'Avec plaisir ஏற்பைக் குறிக்கிறது.' },
      { type: 'translate', prompt: 'இன்று மாலை சினிமாவுக்குப் போகலாமா?', answer: 'Ça te dit d’aller au cinéma ce soir ?', accept: ["Ça te dit d'aller au cinéma ce soir ?", 'Tu veux aller au cinéma ce soir ?'], explanation: 'Ça te dit de + அடிப்படை வினை.' },
      { type: 'translate', prompt: 'மன்னிக்கவும், முடியாது, நான் வேலை செய்கிறேன்.', answer: 'Désolé, je ne peux pas, je travaille.', accept: ['Désolée, je ne peux pas, je travaille.', 'Désolé, je ne peux pas, car je travaille.'], explanation: 'மன்னிப்பு + மறுப்பு (négation) + காரணம்.' }
    ]
  },
  summary: [
    'அழைக்க: Tu veux venir… ? Ça te dit de… ? Je t’invite !',
    'ஏற்க: Avec plaisir, Volontiers ; மறுக்க: Désolé, je ne peux pas + காரணம், C’est dommage.',
    'Joyeux anniversaire, Félicitations, Bonne fête.'
  ],
  conversationTips: [
    { fr: 'Qu’est-ce que j’apporte ?', ta: 'நான் என்ன கொண்டுவரட்டும்?' },
    { fr: 'Merci pour l’invitation !', ta: 'அழைப்புக்கு நன்றி!' },
    { fr: 'On se retrouve où ?', ta: 'எங்கே சந்திக்கலாம்?' }
  ]
};

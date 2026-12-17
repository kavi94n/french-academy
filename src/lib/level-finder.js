// Orientation de niveau en 3 questions « oui / non » (simple aide au choix, pas une évaluation).
// La première réponse « non » donne le niveau conseillé ; trois « oui » mènent au B2.
export const LEVEL_QUESTIONS = [
  {
    id: 'presenter',
    ta: 'இதைப் புரிந்துகொண்டு, இதுபோல உங்களைப் பற்றிப் பிரெஞ்சில் சொல்ல முடியுமா?',
    example: 'Bonjour, je m’appelle Arun. J’habite à Paris. J’aime le cinéma.',
    exampleTa: 'வணக்கம், என் பெயர் அருண். நான் பாரிஸில் வசிக்கிறேன். எனக்குத் திரைப்படம் பிடிக்கும்.',
    ifNo: 'A1'
  },
  {
    id: 'quotidien',
    ta: 'கடை, மருத்துவர், வேலை போன்ற அன்றாட இடங்களில் எளிய பிரெஞ்சு உரையாடல் நடத்த முடியுமா?',
    example: 'Je voudrais prendre rendez-vous mardi matin, s’il vous plaît.',
    exampleTa: 'தயவுசெய்து செவ்வாய்க்கிழமை காலை ஒரு சந்திப்பு நேரம் வேண்டும்.',
    ifNo: 'A2'
  },
  {
    id: 'opinion',
    ta: 'உங்கள் அனுபவம், கருத்து பற்றிப் பிரெஞ்சில் பேசவும் ஒரு சிறு கடிதம் எழுதவும் முடியுமா?',
    example: 'À mon avis, travailler en équipe est plus efficace, parce qu’on partage les idées.',
    exampleTa: 'என் கருத்துப்படி, குழுவாக வேலை செய்வது அதிகப் பயனுள்ளது, ஏனெனில் கருத்துகளைப் பகிர்ந்துகொள்கிறோம்.',
    ifNo: 'B1'
  }
];

export const TOP_LEVEL = 'B2';

// answers : tableau de booléens dans l'ordre des questions. Renvoie le niveau, ou null s'il faut continuer.
export function recommendLevel(answers) {
  for (let i = 0; i < LEVEL_QUESTIONS.length; i += 1) {
    if (answers[i] === undefined) return null;
    if (answers[i] === false) return LEVEL_QUESTIONS[i].ifNo;
  }
  return TOP_LEVEL;
}

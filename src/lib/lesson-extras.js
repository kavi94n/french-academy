// Quatre rubriques FACULTATIVES d'une leçon (étape 1 du plan pédagogique). Elles s'ajoutent dans le fichier
// d'enrichissement de la leçon (data/enrichments/<niveau>/<id>.js) ; une leçon sans elles s'affiche
// exactement comme avant, et les identifiants des leçons ne changent pas.
//
//   guided           : exercices guidés, pas à pas
//                      [{ prompt (fr), ta (consigne), steps [indices en tamoul, 1 à 4], answer (fr), explanation (ta) }]
//   sentenceBuilding : renvoi vers une série de l'atelier de phrases du même niveau
//                      { serie (1 à 11), ta (pourquoi cette série) }
//   situation        : mise en situation réelle
//                      { ta (le contexte), lines [{ who, fr, ta }] (2 répliques ou plus), task? { fr, ta } }
//   checkpoint       : évaluation des acquis, 5 questions au format du quiz
//                      [{ fr, question (ta), options [3 ou 4], answer (index), explanation (ta) }]
const TAMIL = /[\u0B80-\u0BFF]/;
const tamil = (text) => typeof text === 'string' && TAMIL.test(text);
const french = (text) => typeof text === 'string' && text.trim().length > 0 && !TAMIL.test(text);

export const CHECKPOINT_SIZE = 5;

export function lessonExtrasProblems(lesson) {
  const problems = [];
  const where = `leçon ${lesson?.id}`;
  if (lesson.guided !== undefined) {
    if (!Array.isArray(lesson.guided) || lesson.guided.length === 0) problems.push(`${where} : guided doit être une liste non vide`);
    for (const [i, item] of (Array.isArray(lesson.guided) ? lesson.guided : []).entries()) {
      const at = `${where} guided ${i + 1}`;
      if (!french(item?.prompt)) problems.push(`${at} : prompt (français) manquant`);
      if (!tamil(item?.ta)) problems.push(`${at} : consigne ta en tamoul manquante`);
      if (!Array.isArray(item?.steps) || item.steps.length < 1 || item.steps.length > 4 || !item.steps.every(tamil)) problems.push(`${at} : steps = 1 à 4 indices en tamoul`);
      if (!french(item?.answer)) problems.push(`${at} : answer (français) manquante`);
      if (!tamil(item?.explanation)) problems.push(`${at} : explanation en tamoul manquante`);
    }
  }
  if (lesson.sentenceBuilding !== undefined) {
    const serie = lesson.sentenceBuilding?.serie;
    if (!Number.isInteger(serie) || serie < 1 || serie > 11) problems.push(`${where} : sentenceBuilding.serie = 1 à 11`);
    if (!tamil(lesson.sentenceBuilding?.ta)) problems.push(`${where} : sentenceBuilding.ta en tamoul manquant`);
  }
  if (lesson.situation !== undefined) {
    const situation = lesson.situation;
    if (!tamil(situation?.ta)) problems.push(`${where} : situation.ta (contexte en tamoul) manquant`);
    if (!Array.isArray(situation?.lines) || situation.lines.length < 2) problems.push(`${where} : situation.lines = 2 répliques ou plus`);
    for (const [i, line] of (Array.isArray(situation?.lines) ? situation.lines : []).entries()) {
      if (!french(line?.fr) || !tamil(line?.ta)) problems.push(`${where} situation réplique ${i + 1} : fr et ta requis`);
    }
    if (situation?.task !== undefined && (!french(situation.task?.fr) || !tamil(situation.task?.ta))) problems.push(`${where} : situation.task = { fr, ta }`);
  }
  if (lesson.checkpoint !== undefined) {
    if (!Array.isArray(lesson.checkpoint) || lesson.checkpoint.length !== CHECKPOINT_SIZE) problems.push(`${where} : checkpoint = ${CHECKPOINT_SIZE} questions`);
    for (const [i, q] of (Array.isArray(lesson.checkpoint) ? lesson.checkpoint : []).entries()) {
      const at = `${where} checkpoint ${i + 1}`;
      if (!french(q?.fr)) problems.push(`${at} : fr manquant`);
      if (!tamil(q?.question)) problems.push(`${at} : question en tamoul manquante`);
      const options = Array.isArray(q?.options) ? q.options : [];
      if (options.length < 3 || options.length > 4 || new Set(options).size !== options.length) problems.push(`${at} : 3 ou 4 options distinctes`);
      if (!Number.isInteger(q?.answer) || q.answer < 0 || q.answer >= options.length) problems.push(`${at} : answer hors des options`);
      if (!tamil(q?.explanation)) problems.push(`${at} : explanation en tamoul manquante`);
    }
  }
  return problems;
}

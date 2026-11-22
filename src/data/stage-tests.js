// Tests d'étape et évaluations de fin de niveau, construits avec les questions RÉELLES des leçons.
import { getStages } from './stages';
import { seededRandom, shuffle } from '../lib/exercises';

export const STAGE_PASS = 70; // % pour valider une étape
export const LEVEL_PASS = 50; // % pour l'évaluation de fin de niveau (inspiré du seuil du DELF)
const LEVEL_TEST_SIZE = 20;

// Questions RÉELLES des leçons : 1re question de chaque leçon de l'étape ; pour le niveau,
// 20 questions tirées (de façon reproductible) parmi les 2e questions des leçons.
export function buildStageTest(stage, lessons) {
  return stage.lessonIds
    .map((id) => lessons.find((lesson) => lesson.id === id)?.quiz?.[0])
    .filter(Boolean);
}

export function buildLevelTest(level, lessons) {
  const ids = getStages(level).flatMap((stage) => stage.lessonIds);
  const pool = ids.map((id) => lessons.find((lesson) => lesson.id === id)?.quiz?.[1]).filter(Boolean);
  return shuffle(pool, seededRandom(level.charCodeAt(0) * 10 + Number(level[1]))).slice(0, LEVEL_TEST_SIZE);
}

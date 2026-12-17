// Validates lesson content against the programme.
// Run: npm run check:content
// Loads the data through Vite so `import.meta.glob` in src/data/lessons.js works.
import { openModules } from './vite-load.mjs';
import { englishIn, fullFormatProblems } from './content-rules.mjs';

const vite = await openModules();
const load = (path) => vite.load(path);

const problems = [];
const warn = (message) => problems.push(message);

try {
  const { lessonsByLevel } = await load('/src/data/lessons.js');
  const { programme, referencedLessonIds } = await load('/src/data/programme.js');
  const { getLessonVisuals } = await load('/src/data/visuals.js');

  const VISUAL_TYPES = ['cards', 'table', 'formula', 'timeline', 'compare', 'clocks', 'positions', 'letter'];
  let missingTopics = 0;
  let twoOptionQuizzes = 0;

  for (const [level, lessons] of Object.entries(lessonsByLevel)) {
    const ids = lessons.map((lesson) => lesson.id);
    const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
    if (duplicates.length) warn(`${level}: duplicate lesson ids ${[...new Set(duplicates)].join(', ')}`);

    for (const lesson of lessons) {
      const key = `${level}-${lesson.id}`;
      for (const field of ['title', 'french', 'description']) {
        if (!lesson[field]) warn(`${key}: missing ${field}`);
      }
      if (!lesson.explanation?.length) warn(`${key}: no explanation`);
      if (!lesson.vocabulary?.length) warn(`${key}: no vocabulary`);
      if (!lesson.quiz?.length) warn(`${key}: no quiz`);
      if (lesson.exercises || lesson.objectives) {
        const tamil = /[஀-௿]/;
        for (const objective of lesson.objectives ?? []) if (!tamil.test(objective)) warn(`${key}: objective not in Tamil`);
        for (const [difficulty, list] of Object.entries(lesson.exercises ?? {})) {
          if (!['easy', 'medium', 'hard'].includes(difficulty)) warn(`${key}: unknown exercise difficulty ${difficulty}`);
          const prompts = list.map((e) => e.prompt);
          if (new Set(prompts).size !== prompts.length) warn(`${key}: duplicate ${difficulty} exercise prompts`);
          list.forEach((exercise, index) => {
            const where = `${key}: ${difficulty} ${index + 1}`;
            if (!['choice', 'fill', 'fix', 'translate'].includes(exercise.type)) warn(`${where} unknown type`);
            if (!exercise.explanation || !tamil.test(exercise.explanation)) warn(`${where} explanation missing or not in Tamil`);
            if (exercise.type === 'choice') {
              if (!Number.isInteger(exercise.answer) || exercise.answer < 0 || exercise.answer >= (exercise.options ?? []).length) warn(`${where} answer out of range`);
            } else if (typeof exercise.answer !== 'string' || !exercise.answer.trim()) warn(`${where} missing expected answer`);
          });
        }
        for (const example of lesson.examples ?? []) if (!example.fr || !tamil.test(example.ta ?? '')) warn(`${key}: example without Tamil translation`);
      }
      if (lesson.tamilNotes) {
        const notes = lesson.tamilNotes;
        if (typeof notes.contrast !== 'string' || notes.contrast.length < 40) warn(`${key}: tamilNotes.contrast missing or too short`);
        for (const m of notes.mistakes ?? []) if (!m.wrong || !m.right || !m.why || m.wrong === m.right) warn(`${key}: invalid tamilNotes mistake`);
        for (const e of notes.examples ?? []) if (!e.fr || !e.ta) warn(`${key}: invalid tamilNotes example`);
      }

      // Règle du projet : aucun mot anglais dans les textes (français et tamoul uniquement).
      for (const message of englishIn(lesson)) warn(`${key}: ${message}`);
      // Format complet en 18 rubriques : minimums par rubrique, part de tamoul, options, mention brouillon.
      for (const message of fullFormatProblems(lesson)) warn(`${key}: ${message}`);
      if ((lesson.quiz ?? []).some((q) => q.options.length < 3)) twoOptionQuizzes += 1;

      const vocabKeys = (lesson.vocabulary ?? []).map((item) => item.fr);
      if (new Set(vocabKeys).size !== vocabKeys.length) warn(`${key}: duplicate vocabulary entries`);

      const questions = (lesson.quiz ?? []).map((q) => q.question);
      if (new Set(questions).size !== questions.length) warn(`${key}: duplicate quiz questions`);
      (lesson.quiz ?? []).forEach((q, index) => {
        if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) {
          warn(`${key}: quiz ${index + 1} answer out of range`);
        }
        if (new Set(q.options).size !== q.options.length) warn(`${key}: quiz ${index + 1} duplicate options`);
      });

      const { cover, visuals } = getLessonVisuals(level, lesson);
      if (!cover || cover === '📖') warn(`${key}: no cover picture`);
      for (const visual of visuals) {
        if (!VISUAL_TYPES.includes(visual.type)) warn(`${key}: unknown visual type "${visual.type}"`);
      }
    }

    const referenced = referencedLessonIds(level);
    for (const id of referenced) {
      if (!ids.includes(id)) missingTopics += 1;
    }
    const unreferenced = ids.filter((id) => !referenced.has(id));
    if (unreferenced.length) console.log(`${level}: lessons outside the programme (shown as Compléments): ${unreferenced.join(', ')}`);

    const topicCount = programme[level].sections.reduce((sum, s) => sum + s.topics.length, 0);
    console.log(`${level}: ${lessons.length} lessons, ${topicCount} programme topics`);
  }

  // Information (pas une erreur) : quiz à 2 options, à enrichir lors de la refonte des leçons.
  if (twoOptionQuizzes) console.log(`${twoOptionQuizzes} lesson(s) have a quiz question with only 2 options (to enrich).`);
  if (missingTopics) console.log(`Programme references ${missingTopics} lesson ids that have no content yet (shown as "coming soon").`);

  // The light index used by the app (src/data/lesson-index.json) must match the content.
  const { renderLessonIndex } = await import('./build-lesson-index.mjs');
  const { readFileSync } = await import('node:fs');
  const indexFile = new URL('../src/data/lesson-index.json', import.meta.url);
  if (readFileSync(indexFile, 'utf8') !== (await renderLessonIndex(vite.server()))) {
    warn('src/data/lesson-index.json is out of date: run "npm run build:index"');
  }
} finally {
  await vite.close();
}

if (problems.length) {
  console.error(`\n${problems.length} problem(s):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log('\nContent OK.');

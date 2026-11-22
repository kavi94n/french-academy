// Validates lesson content against the programme.
// Run: npm run check:content
// Loads the data through Vite so `import.meta.glob` in src/data/lessons.js works.
import { createServer } from 'vite';

const server = await createServer({ mode: 'test',
  logLevel: 'error',
  server: { middlewareMode: true },
  appType: 'custom'
});

const problems = [];
const warn = (message) => problems.push(message);

try {
  const { lessonsByLevel } = await server.ssrLoadModule('/src/data/lessons.js');
  const { programme, referencedLessonIds } = await server.ssrLoadModule('/src/data/programme.js');
  const { getLessonVisuals } = await server.ssrLoadModule('/src/data/visuals.js');

  const VISUAL_TYPES = ['cards', 'table', 'formula', 'timeline', 'compare', 'clocks', 'positions', 'letter'];
  let missingTopics = 0;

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
      if (lesson.tamilNotes) {
        const notes = lesson.tamilNotes;
        if (typeof notes.contrast !== 'string' || notes.contrast.length < 40) warn(`${key}: tamilNotes.contrast missing or too short`);
        for (const m of notes.mistakes ?? []) if (!m.wrong || !m.right || !m.why || m.wrong === m.right) warn(`${key}: invalid tamilNotes mistake`);
        for (const e of notes.examples ?? []) if (!e.fr || !e.ta) warn(`${key}: invalid tamilNotes example`);
      }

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

  if (missingTopics) console.log(`Programme references ${missingTopics} lesson ids that have no content yet (shown as "coming soon").`);

  // The light index used by the app (src/data/lesson-index.json) must match the content.
  const { renderLessonIndex } = await import('./build-lesson-index.mjs');
  const { readFileSync } = await import('node:fs');
  const indexFile = new URL('../src/data/lesson-index.json', import.meta.url);
  if (readFileSync(indexFile, 'utf8') !== (await renderLessonIndex(server))) {
    warn('src/data/lesson-index.json is out of date: run "npm run build:index"');
  }
} finally {
  await server.close();
}

if (problems.length) {
  console.error(`\n${problems.length} problem(s):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log('\nContent OK.');

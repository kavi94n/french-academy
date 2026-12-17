// Génère src/data/lesson-index.json : l'index léger des leçons (id, titre, sujet, description, couverture),
// utilisé par les listes, le tableau de bord et la navigation, sans charger le contenu complet.
// Run: npm run build:index        (écrit le fichier)
//      npm run build:index -- --check   (échoue si l'index n'est plus à jour ; aussi vérifié par check:content)
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const target = new URL('../src/data/lesson-index.json', import.meta.url);

export async function renderLessonIndex(server) {
  const { lessonsByLevel } = await server.ssrLoadModule('/src/data/lessons.js');
  const { getLessonVisuals } = await server.ssrLoadModule('/src/data/visuals.js');
  const index = {};
  for (const [level, lessons] of Object.entries(lessonsByLevel)) {
    index[level] = lessons.map((lesson) => ({
      id: lesson.id,
      title: lesson.title,
      french: lesson.french,
      description: lesson.description,
      cover: getLessonVisuals(level, lesson).cover
    }));
  }
  return `${JSON.stringify(index, null, 2)}\n`;
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  // Node loads the lessons itself (scripts/vite-load.mjs): Vite's module runner hangs at random on Windows.
  const { openModules } = await import('./vite-load.mjs');
  const modules = await openModules();
  const server = modules.server();
  try {
    const content = await renderLessonIndex(server);
    if (process.argv.includes('--check')) {
      const current = readFileSync(target, 'utf8');
      if (current !== content) {
        console.error('src/data/lesson-index.json n’est plus à jour : lancez « npm run build:index ».');
        process.exitCode = 1;
      } else {
        console.log('Index des leçons à jour.');
      }
    } else {
      writeFileSync(target, content);
      const count = Object.values(JSON.parse(content)).reduce((n, list) => n + list.length, 0);
      console.log(`Écrit : src/data/lesson-index.json (${count} leçons)`);
    }
  } finally {
    await modules.close();
  }
}

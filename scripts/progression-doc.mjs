// Génère docs/PROGRESSION-A1-B2.md à partir des étapes (src/data/stages.js) et de l'index des leçons.
// Run: node scripts/progression-doc.mjs
import { writeFileSync } from 'node:fs';
import { createServer } from 'vite';

const server = await createServer({ mode: 'test', logLevel: 'silent', server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
const { getStages } = await server.ssrLoadModule('/src/data/stages.js');
const { getLessonSummary } = await server.ssrLoadModule('/src/data/lesson-catalog.js');
const { findTopic } = await server.ssrLoadModule('/src/data/programme.js');
const { lessonsByLevel } = await server.ssrLoadModule('/src/data/lessons.js');
await server.close();

const NAMES = { A1: 'Débutant', A2: 'Élémentaire', B1: 'Intermédiaire', B2: 'Avancé' };
let out = `# Progression A1–B2 (niveaux et étapes)

Généré par \`node scripts/progression-doc.mjs\` à partir de \`src/data/stages.js\` : chaque niveau est découpé en 5 étapes à partir du programme (l'étape k reçoit la k-ième part des sujets de grammaire, de conjugaison et de vocabulaire, dans l'ordre de difficulté du programme). Chaque leçon appartient à une seule étape ; un test d'étape (1 question réelle par leçon, seuil 70 %) et une évaluation de fin de niveau (20 questions réelles, seuil 50 %) sont proposés. « ★ » = leçon au format complet (brouillon à relire).

`;
for (const level of ['A1', 'A2', 'B1', 'B2']) {
  out += `## ${level} — ${NAMES[level]}\n\n`;
  for (const stage of getStages(level)) {
    out += `### ${stage.id} — ${stage.fr} (${stage.ta})\nObjectif : ${stage.goal}. ${stage.lessonIds.length} leçons.\n\n| Leçon | Section | Sujet | Titre |\n|---|---|---|---|\n`;
    for (const id of stage.lessonIds) {
      const summary = getLessonSummary(level, id);
      const full = lessonsByLevel[level].find((l) => l.id === id);
      const section = findTopic(level, id)?.section.title ?? '—';
      out += `| ${level}-${id}${full?.exercises ? ' ★' : ''} | ${section} | ${summary.french} | ${summary.title} |\n`;
    }
    out += '\n';
  }
}
writeFileSync('docs/PROGRESSION-A1-B2.md', out);
console.log('docs/PROGRESSION-A1-B2.md écrit');

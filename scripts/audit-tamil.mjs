// Audit AUTOMATIQUE (mécanique) des textes tamouls des leçons, et liste des notes manquantes.
// Ne juge PAS la qualité de la langue : seulement la présence d'écriture tamoule, les longueurs,
// et les champs sans tamoul. Toutes les colonnes de la liste des notes sont LUES dans les données
// (src/data) et le programme (src/data/programme.js) : rien n'est deviné ni ajouté.
// Produit docs/AUDIT-TAMOUL.md et docs/NOTES-TAMOULES-A-REDIGER.md. Run: node scripts/audit-tamil.mjs
import { writeFileSync } from 'node:fs';
import { createServer } from 'vite';

const server = await createServer({ mode: 'test', logLevel: 'silent', server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
const { lessonsByLevel } = await server.ssrLoadModule('/src/data/lessons.js');
const { findTopic } = await server.ssrLoadModule('/src/data/programme.js');
await server.close();

const TAMIL = /[஀-௿]/;
const TAMIL_ALL = /[஀-௿]/g;
const tamilRatio = (text) => {
  const letters = (text.match(/\p{L}/gu) ?? []).length;
  return letters ? (text.match(TAMIL_ALL) ?? []).length / letters : 0;
};
const cell = (text) => String(text).replace(/\|/g, '\\|');

const issues = [];
const rows = [];
const todo = [];
let paragraphs = 0;
let vocab = 0;
for (const [level, lessons] of Object.entries(lessonsByLevel)) {
  for (const lesson of lessons) {
    const key = `${level}-${lesson.id}`;
    const explanation = lesson.explanation.join(' ');
    paragraphs += lesson.explanation.length;
    vocab += lesson.vocabulary.length;
    lesson.explanation.forEach((paragraph, index) => {
      if (!TAMIL.test(paragraph)) issues.push(`${key} : paragraphe ${index + 1} sans écriture tamoule`);
      if (paragraph.length < 40) issues.push(`${key} : paragraphe ${index + 1} très court (${paragraph.length} car.)`);
    });
    for (const item of lesson.vocabulary) {
      if (!TAMIL.test(item.ta ?? '')) issues.push(`${key} : traduction sans tamoul pour « ${item.fr} »`);
    }
    if (!TAMIL.test(lesson.title)) issues.push(`${key} : titre sans tamoul`);
    rows.push({ key, chars: explanation.length, ratio: tamilRatio(explanation), notes: Boolean(lesson.tamilNotes) });
    if (!lesson.tamilNotes) {
      const found = findTopic(level, lesson.id);
      todo.push({
        key,
        level,
        section: found ? `${found.section.title} · ${found.topic.n}` : 'Compléments (hors programme)',
        sectionName: found ? found.section.title : 'Compléments',
        programmeTopic: found?.topic.fr ?? '—',
        french: lesson.french,
        title: lesson.title,
        paragraphs: lesson.explanation.length,
        chars: explanation.length,
        vocabulary: lesson.vocabulary.length,
        quiz: lesson.quiz.length
      });
    }
  }
}

const lengths = rows.map((r) => r.chars).sort((x, y) => x - y);
const median = lengths[Math.floor(lengths.length / 2)];
const lowRatio = rows.filter((r) => r.ratio < 0.5);
const shortest = [...rows].sort((x, y) => x.chars - y.chars).slice(0, 10);
const count = (list, field) => list.reduce((acc, row) => ({ ...acc, [row[field]]: (acc[row[field]] ?? 0) + 1 }), {});
const summary = (counts) => Object.entries(counts).map(([name, n]) => `${name} : ${n}`).join(' · ');

writeFileSync('docs/AUDIT-TAMOUL.md', `# Audit automatique des textes tamouls

Généré par \`node scripts/audit-tamil.mjs\`. **Contrôle mécanique uniquement** : présence d'écriture tamoule, longueurs, champs sans tamoul. La justesse, le naturel et le registre de la langue n'ont **pas** été validés ; aucune relecture par un enseignant tamoulophone n'a eu lieu.

| Mesure | Valeur |
|---|---|
| Leçons | ${rows.length} |
| Paragraphes d'explication | ${paragraphs} |
| Entrées de vocabulaire | ${vocab} |
| Longueur des explications (caractères) | min ${lengths[0]}, médiane ${median}, max ${lengths.at(-1)} |
| Explications où le tamoul fait moins de 50 % des lettres | ${lowRatio.length} |
| Leçons avec notes contrastives | ${rows.filter((r) => r.notes).length} |
| Anomalies mécaniques | ${issues.length} |

## Anomalies
${issues.length ? issues.map((i) => `- ${i}`).join('\n') : 'Aucune.'}

Les paragraphes « sans écriture tamoule » restants sont des formules ou conjugaisons françaises (ex. « je parle, tu parles… ») : acceptables, une glose tamoule reste souhaitable.

## Explications les plus courtes (à approfondir en priorité)
${shortest.map((r) => `- ${r.key} : ${r.chars} caractères`).join('\n')}

## Explications à forte part de français (< 50 % de lettres tamoules)
${lowRatio.length ? lowRatio.map((r) => `- ${r.key} : ${Math.round(r.ratio * 100)} %`).join('\n') : 'Aucune.'}
`);

writeFileSync('docs/NOTES-TAMOULES-A-REDIGER.md', `# Notes contrastives à rédiger (${todo.length} leçons)

Liste générée par \`node scripts/audit-tamil.mjs\` à partir des **données réelles** des 209 leçons (\`src/data\`) et du programme (\`src/data/programme.js\`). Chaque colonne est lue dans ces fichiers ; aucun titre, sujet ni contenu n'est ajouté ou deviné. Les ${rows.filter((r) => r.notes).length} leçons déjà dotées d'une note (\`src/data/tamil-notes/\`) sont exclues.

Format attendu : \`{ contrast, mistakes[{wrong, right, why}], examples[{fr, ta}], tip }\` dans \`src/data/tamil-notes/<niveau>.js\`, clé = id de la leçon (voir les notes existantes ; \`npm run check:content\` vérifie la forme). **Rédaction ou relecture par un enseignant de FLE tamoulophone obligatoire** : aucune note n'est validée sans cette relecture.

## Répartition
- Par niveau : ${summary(count(todo, 'level'))}
- Par section du programme : ${summary(count(todo, 'sectionName'))}

## Liste
| Leçon | Section · n° | Sujet du programme | Sujet de la leçon | Titre (tamoul) | Paragr. | Caract. | Vocab. | Quiz | État |
|---|---|---|---|---|---|---|---|---|---|
${todo.map((r) => `| ${r.key} | ${cell(r.section)} | ${cell(r.programmeTopic)} | ${cell(r.french)} | ${cell(r.title)} | ${r.paragraphs} | ${r.chars} | ${r.vocabulary} | ${r.quiz} | à rédiger |`).join('\n')}
`);

console.log(JSON.stringify({ lessons: rows.length, issues: issues.length, lowRatio: lowRatio.length, todo: todo.length, median }));

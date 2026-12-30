// Fiches de relecture des leçons (étape 1 du plan pédagogique : brouillon → relu → validé → publié).
// Run: npm run review:sheets
// Écrit relecture/<NIVEAU>/<id>.md (une fiche par leçon : tout le texte français et tamoul à vérifier,
// une liste de contrôle et une case de décision) et relecture/README.md (l'index, avec le statut actuel).
// Après la relecture, le statut se note dans src/data/review-status.js, jamais dans la fiche.
// Ne modifie aucun contenu : les fiches sont régénérées à chaque lancement.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openModules } from './vite-load.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const out = join(root, 'relecture');
const modules = await openModules();
const { lessonsByLevel } = await modules.load('/src/data/lessons.js');
const { lessonStatus, statusCounts, STATUS_LABELS } = await modules.load('/src/lib/content-status.js');

const cell = (text) => String(text ?? '').replace(/\|/g, '\\|').replace(/\n+/g, ' ');
const list = (items) => items.map((item) => `- ${item}`).join('\n');

function exerciseLines(exercises) {
  const lines = [];
  for (const [band, items] of Object.entries(exercises ?? {})) {
    for (const ex of items ?? []) {
      const answer = ex.type === 'choice' && Array.isArray(ex.options) ? ex.options[ex.answer] : ex.answer;
      lines.push(`${lines.length + 1}. (${band}, ${ex.type}) ${ex.prompt}${ex.options ? `  \n   Options : ${ex.options.join(' / ')}` : ''}  \n   Réponse : **${answer}**${ex.accept?.length ? ` (acceptées aussi : ${ex.accept.join(' ; ')})` : ''}  \n   Explication : ${ex.explanation ?? ''}`);
    }
  }
  return lines.join('\n');
}

export function sheet(level, lesson) {
  const status = lessonStatus(level, lesson);
  const parts = [
    `# ${level}-${lesson.id} · ${lesson.french}`,
    `**${lesson.title}** — ${lesson.description ?? ''}`,
    `Statut actuel : **${STATUS_LABELS[status].fr}** (${STATUS_LABELS[status].ta})`,
    '## Liste de contrôle du relecteur',
    list([
      '[ ] Le français est correct (orthographe, accords, accents, ponctuation).',
      '[ ] Le tamoul est correct, naturel et compréhensible par un débutant.',
      '[ ] L’explication tamoule correspond bien à la règle française.',
      '[ ] Les exemples sont justes et adaptés au niveau.',
      '[ ] Chaque exercice et chaque question du quiz a une seule bonne réponse, la bonne.',
      '[ ] Les erreurs fréquentes des tamoulophones sont bien décrites.',
      '[ ] Aucun mot anglais dans le contenu destiné aux élèves.'
    ])
  ];
  if (lesson.objectives?.length) parts.push('## Objectifs', list(lesson.objectives));
  parts.push('## Explication', lesson.explanation.join('\n\n'));
  for (const detail of lesson.details ?? []) parts.push(`### ${detail.title}`, detail.ta);
  if (lesson.rules?.length) parts.push('## Règles', '| Français | Tamoul |\n| --- | --- |\n' + lesson.rules.map((r) => `| ${cell(r.fr)} | ${cell(r.ta)} |`).join('\n'));
  if (lesson.formation?.length) parts.push('## Formation', '| Forme | Tamoul |\n| --- | --- |\n' + lesson.formation.map((f) => `| ${cell(f.pattern)} | ${cell(f.ta)} |`).join('\n'));
  if (lesson.examples?.length) parts.push('## Exemples', '| Français | Tamoul |\n| --- | --- |\n' + lesson.examples.map((e) => `| ${cell(e.fr)} | ${cell(e.ta)} |`).join('\n'));
  if (lesson.comparison) parts.push('## Comparaison', lesson.comparison.ta ?? '', '| Français | Tamoul |\n| --- | --- |\n' + (lesson.comparison.items ?? []).map((e) => `| ${cell(e.fr)} | ${cell(e.ta)} |`).join('\n'));
  if (lesson.tamilNotes) {
    const notes = lesson.tamilNotes;
    parts.push('## Notes pour les tamoulophones', notes.contrast ?? '');
    if (notes.mistakes?.length) parts.push('| Erreur | Correct | Pourquoi |\n| --- | --- | --- |\n' + notes.mistakes.map((m) => `| ${cell(m.wrong)} | ${cell(m.right)} | ${cell(m.why)} |`).join('\n'));
    if (notes.tip) parts.push(`Conseil : ${notes.tip}`);
  }
  if (lesson.vocabulary?.length) parts.push('## Vocabulaire', '| Français | Tamoul |\n| --- | --- |\n' + lesson.vocabulary.map((v) => `| ${cell(v.fr)} | ${cell(v.ta)} |`).join('\n'));
  if (lesson.exercises) parts.push('## Exercices', exerciseLines(lesson.exercises));
  if (lesson.quiz?.length) {
    parts.push('## Quiz', lesson.quiz.map((q, i) => `${i + 1}. ${q.fr ? `${q.fr} — ` : ''}${q.question}  \n   ${q.options.map((o, j) => (j === q.answer ? `**✓ ${o}**` : o)).join(' / ')}`).join('\n'));
  }
  if (lesson.summary?.length) parts.push('## Résumé', list(lesson.summary));
  if (lesson.conversationTips?.length) parts.push('## Conseils de conversation', '| Français | Tamoul |\n| --- | --- |\n' + lesson.conversationTips.map((t) => `| ${cell(t.fr)} | ${cell(t.ta)} |`).join('\n'));
  parts.push(
    '## Décision du relecteur',
    list(['[ ] Relu sans correction', '[ ] Relu, corrections à faire (les noter ci-dessous ou dans le site avec « ⚠️ signaler »)', '[ ] Validé pour publication']),
    'Corrections :\n\n\n',
    'Nom du relecteur : ____________________   Date : ____ / ____ / ________'
  );
  return parts.filter(Boolean).join('\n\n') + '\n';
}

let written = 0;
const index = ['# Relecture des leçons French Academy', '', 'Circuit : brouillon → relu → validé → publié. Le statut se note dans `src/data/review-status.js` (exemple : `\'A1-3\': { status: \'relu\', by: \'Nom\', date: \'2027-01-05\' }`), puis `npm run review:sheets` met cet index à jour.', ''];
const counts = statusCounts(lessonsByLevel);
index.push(`Total : ${Object.values(counts).reduce((a, b) => a + b, 0)} leçons — ` + Object.entries(counts).map(([s, n]) => `${STATUS_LABELS[s].fr} : ${n}`).join(' · '), '');
for (const [level, lessons] of Object.entries(lessonsByLevel)) {
  mkdirSync(join(out, level), { recursive: true });
  index.push(`## ${level} (${lessons.length} leçons)`, '', '| Leçon | Titre | Statut | Fiche |', '| --- | --- | --- | --- |');
  for (const lesson of lessons) {
    writeFileSync(join(out, level, `${lesson.id}.md`), sheet(level, lesson));
    written += 1;
    index.push(`| ${level}-${lesson.id} | ${cell(lesson.french)} | ${STATUS_LABELS[lessonStatus(level, lesson)].fr} | [fiche](${level}/${lesson.id}.md) |`);
  }
  index.push('');
}
writeFileSync(join(out, 'README.md'), index.join('\n'));
console.log(`${written} fiches de relecture écrites dans relecture/ (index : relecture/README.md).`);

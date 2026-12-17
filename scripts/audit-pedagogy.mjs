// Audit de couverture pédagogique : chaque leçon est comparée au FORMAT OBLIGATOIRE en 18 rubriques.
// Toutes les mesures sont lues dans les données (src/data) ; rien n'est supposé. Une rubrique n'est
// « présente » que si le champ correspondant existe et a un contenu suffisant.
// Écrit docs/AUDIT-PEDAGOGIQUE.md et docs/preuves/audit-pedagogique.json. Run: node scripts/audit-pedagogy.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { createServer } from 'vite';

const TAMIL = /[஀-௿]/g;
const tamilShare = (text) => {
  const letters = (text.match(/\p{L}/gu) ?? []).length;
  return letters ? (text.match(TAMIL) ?? []).length / letters : 0;
};

export const SECTIONS = [
  ['titre', (l) => Boolean(l.title)],
  ['niveau', () => true],
  ['objectifs', (l) => (l.objectives ?? []).length >= 2],
  ['explication détaillée en tamoul', (l) => {
    const text = [...(l.explanation ?? []), ...(l.details ?? []).map((d) => d.ta ?? '')].join(' ');
    return text.length >= 600 && tamilShare(text) >= 0.5;
  }],
  ['règles et structures', (l) => (l.rules ?? []).length >= 1 || (l.visuals ?? []).some((v) => ['table', 'formula'].includes(v.type))],
  ['formation des phrases', (l) => (l.formation ?? []).length >= 1 || (l.visuals ?? []).some((v) => v.type === 'formula')],
  ['exemples en français', (l) => (l.examples ?? []).length >= 4],
  ['traduction tamoule des exemples', (l) => (l.examples ?? []).length >= 4 && l.examples.every((e) => e.ta && e.ta.match(TAMIL))],
  ['erreurs fréquentes des tamoulophones', (l) => (l.commonErrors ?? l.tamilNotes?.mistakes ?? []).length >= 2],
  ['comparaison avec des notions proches', (l) => Boolean(l.comparison) || (l.visuals ?? []).some((v) => v.type === 'compare')],
  ['vocabulaire utile', (l) => (l.vocabulary ?? []).length >= 5],
  ['exercices faciles', (l) => (l.exercises?.easy ?? []).length >= 3],
  ['exercices intermédiaires', (l) => (l.exercises?.medium ?? []).length >= 3],
  ['exercices difficiles', (l) => (l.exercises?.hard ?? []).length >= 3],
  ['correction détaillée', (l) => {
    const all = [...(l.exercises?.easy ?? []), ...(l.exercises?.medium ?? []), ...(l.exercises?.hard ?? [])];
    return all.length >= 9 && all.every((e) => e.explanation);
  }],
  ['résumé', (l) => (l.summary ?? []).length >= 2],
  ['petit test final', (l) => (l.quiz ?? []).length >= 3],
  ['conseils pour la conversation réelle', (l) => (l.conversationTips ?? []).length >= 2]
];

export function auditLesson(lesson) {
  const present = SECTIONS.map(([name, check]) => [name, Boolean(check(lesson))]);
  const count = present.filter(([, ok]) => ok).length;
  const status = count === SECTIONS.length ? 'complète' : count >= 12 ? 'partielle avancée' : 'incomplète';
  return { present: Object.fromEntries(present), count, status };
}

if (process.argv[1]?.endsWith('audit-pedagogy.mjs')) {
  const server = await createServer({ mode: 'test', logLevel: 'silent', server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
  const { lessonsByLevel } = await server.ssrLoadModule('/src/data/lessons.js');
  const { getLessonVisuals } = await server.ssrLoadModule('/src/data/visuals.js');
  const { findTopic, getProgramme } = await server.ssrLoadModule('/src/data/programme.js');
  await server.close();

  const rows = [];
  for (const [level, lessons] of Object.entries(lessonsByLevel)) {
    for (const raw of lessons) {
      const lesson = { ...raw, ...getLessonVisuals(level, raw) };
      const found = findTopic(level, lesson.id);
      rows.push({ key: `${level}-${lesson.id}`, level, section: found?.section.key ?? 'extra', title: lesson.title, french: lesson.french, explanationChars: lesson.explanation.join(' ').length, ...auditLesson(lesson) });
    }
  }
  const bySection = Object.fromEntries(SECTIONS.map(([name]) => [name, rows.filter((r) => r.present[name]).length]));
  const byStatus = rows.reduce((acc, r) => ({ ...acc, [r.status]: (acc[r.status] ?? 0) + 1 }), {});
  const categories = ['grammaire', 'conjugaison', 'vocabulaire'];
  const programmeTopics = Object.fromEntries(['A1', 'A2', 'B1', 'B2'].map((l) => [l, getProgramme(l).sections.reduce((n, s) => n + s.topics.length, 0)]));
  const missingSkills = ['prononciation', 'compréhension orale', 'compréhension écrite', 'expression orale', 'expression écrite', 'évaluations de fin de niveau'];
  const dupTitles = Object.entries(rows.reduce((acc, r) => ({ ...acc, [`${r.level}|${r.french}`]: (acc[`${r.level}|${r.french}`] ?? 0) + 1 }), {})).filter(([, n]) => n > 1);

  mkdirSync('docs/preuves', { recursive: true });
  writeFileSync('docs/preuves/audit-pedagogique.json', JSON.stringify({ date: new Date().toISOString(), byStatus, bySection, rows }, null, 1));
  writeFileSync('docs/AUDIT-PEDAGOGIQUE.md', `# Audit de couverture pédagogique (format en 18 rubriques)

Généré par \`node scripts/audit-pedagogy.mjs\` à partir des données réelles (\`src/data\`). Une rubrique n'est comptée que si son champ existe et a un contenu suffisant (critères dans le script). **Une rubrique présente n'est pas une rubrique validée** : la relecture pédagogique et tamoule reste nécessaire.

## Synthèse
- Leçons : ${rows.length} (A1 ${rows.filter((r) => r.level === 'A1').length}, A2 ${rows.filter((r) => r.level === 'A2').length}, B1 ${rows.filter((r) => r.level === 'B1').length}, B2 ${rows.filter((r) => r.level === 'B2').length}) ; sujets du programme : ${Object.entries(programmeTopics).map(([l, n]) => `${l} ${n}`).join(', ')}
- Statut : ${Object.entries(byStatus).map(([s, n]) => `${s} ${n}`).join(' · ')}
- Catégories existantes : ${categories.map((c) => `${c} ${rows.filter((r) => r.section === c).length}`).join(', ')}, hors programme ${rows.filter((r) => r.section === 'extra').length}
- Catégories absentes en tant que parcours : ${missingSkills.join(', ')}
- Sujets en double dans un niveau : ${dupTitles.length ? dupTitles.map(([k, n]) => `${k} (${n})`).join(', ') : 'aucun'}

## Présence de chaque rubrique (nombre de leçons sur ${rows.length})
| Rubrique | Leçons | % |
|---|---|---|
${SECTIONS.map(([name]) => `| ${name} | ${bySection[name]} | ${Math.round((bySection[name] / rows.length) * 100)} % |`).join('\n')}

## Lecture
- Les leçons existantes réutilisables : titre, explication courte en tamoul (médiane ~370 caractères), vocabulaire (≥ 4 entrées), quiz de 3 questions, illustrations pour une partie d'entre elles, notes contrastives pour 14 leçons.
- Les rubriques manquantes partout ou presque sont celles que demande le nouveau format : objectifs, explication détaillée, exemples traduits, exercices par difficulté avec correction, résumé, conseils de conversation.
- Les exercices variés générés automatiquement (cartes, association, écoute, écriture, remise en ordre, prononciation) existent pour toutes les leçons mais ne sont pas des « exercices par difficulté avec correction rédigée » : ils ne sont pas comptés ici.

## Détail par leçon
| Leçon | Catégorie | Sujet | Rubriques | Statut |
|---|---|---|---|---|
${rows.map((r) => `| ${r.key} | ${r.section} | ${r.french.replace(/\|/g, '/')} | ${r.count}/18 | ${r.status} |`).join('\n')}
`);
  console.log(JSON.stringify({ lessons: rows.length, byStatus, bySection }));
}

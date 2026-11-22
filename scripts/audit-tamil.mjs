// Audit AUTOMATIQUE (mécanique) des textes tamouls des leçons, et préparation des notes manquantes.
// Ne juge PAS la qualité de la langue : seulement la présence d'écriture tamoule, les longueurs,
// et les champs sans tamoul. Produit docs/AUDIT-TAMOUL.md et docs/NOTES-TAMOULES-A-REDIGER.md.
// Run: node scripts/audit-tamil.mjs
import { writeFileSync } from 'node:fs';
import { createServer } from 'vite';

const server = await createServer({ mode: 'test', logLevel: 'silent', server: { middlewareMode: true }, appType: 'custom' });
const { lessonsByLevel } = await server.ssrLoadModule('/src/data/lessons.js');
await server.close();

const TAMIL = /[஀-௿]/g;
const tamilRatio = (text) => {
  const letters = (text.match(/\p{L}/gu) ?? []).length;
  return letters ? (text.match(TAMIL) ?? []).length / letters : 0;
};

// Catégorie grammaticale probable (sert à préparer l'angle de la note contrastive).
const CATEGORIES = [
  [/article|partitif/i, 'Articles (absents en tamoul)'],
  [/genre|masculin|féminin/i, 'Genre grammatical (absent pour les objets en tamoul)'],
  [/adjectif|accord/i, 'Accord et place de l’adjectif (invariable et avant le nom en tamoul)'],
  [/pronom|relatif/i, 'Pronoms (cas tamouls -ஐ, -க்கு ; ordre des mots)'],
  [/négation/i, 'Négation en deux parties (suffixe unique en tamoul)'],
  [/question|interrogatif/i, 'Interrogation (particule -ஆ en tamoul)'],
  [/passé|imparfait|plus-que-parfait/i, 'Temps du passé (aspect accompli / continu)'],
  [/futur|conditionnel|condition|hypoth/i, 'Futur, conditionnel, hypothèse'],
  [/subjonctif|indicatif/i, 'Subjonctif (modalité, pas de mode équivalent en tamoul)'],
  [/présent|verbe|conjug|pronominal|impératif|infinitif|participe|gérondif|passif/i, 'Conjugaison (verbe en fin de phrase en tamoul : SOV)'],
  [/préposition|lieu|ville|pays/i, 'Prépositions (postpositions en tamoul)'],
  [/heure|date|nombre|chiffre|âge/i, 'Nombres, dates, heures'],
  [/politesse|salut|présenter|registre|formel/i, 'Registre (tu / vous ≈ நீ / நீங்கள்)']
];
const categoryOf = (lesson) => CATEGORIES.find(([pattern]) => pattern.test(`${lesson.french} ${lesson.title}`))?.[1] ?? 'Vocabulaire et situations (pas de point de grammaire contrastif majeur)';

const issues = [];
const rows = [];
const todo = [];
let paragraphs = 0;
let vocab = 0;
for (const [level, lessons] of Object.entries(lessonsByLevel)) {
  for (const lesson of lessons) {
    const key = `${level}-${lesson.id}`;
    const explanation = lesson.explanation.join(' ');
    const ratio = tamilRatio(explanation);
    paragraphs += lesson.explanation.length;
    vocab += lesson.vocabulary.length;
    for (const [index, paragraph] of lesson.explanation.entries()) {
      if (!TAMIL.test(paragraph)) issues.push(`${key} : paragraphe ${index + 1} sans écriture tamoule`);
      TAMIL.lastIndex = 0;
      if (paragraph.length < 40) issues.push(`${key} : paragraphe ${index + 1} très court (${paragraph.length} car.)`);
    }
    for (const item of lesson.vocabulary) {
      if (!(item.ta ?? '').match(TAMIL)) issues.push(`${key} : traduction sans tamoul pour « ${item.fr} »`);
    }
    if (!lesson.title.match(TAMIL)) issues.push(`${key} : titre sans tamoul`);
    rows.push({ key, chars: explanation.length, ratio, notes: Boolean(lesson.tamilNotes) });
    if (!lesson.tamilNotes) todo.push({ key, french: lesson.french, title: lesson.title, category: categoryOf(lesson) });
  }
}

const lengths = rows.map((r) => r.chars).sort((x, y) => x - y);
const median = lengths[Math.floor(lengths.length / 2)];
const lowRatio = rows.filter((r) => r.ratio < 0.5);
const shortest = [...rows].sort((x, y) => x.chars - y.chars).slice(0, 10);
const byCategory = todo.reduce((acc, row) => ({ ...acc, [row.category]: (acc[row.category] ?? 0) + 1 }), {});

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

## Explications les plus courtes (à approfondir en priorité)
${shortest.map((r) => `- ${r.key} : ${r.chars} caractères`).join('\n')}

## Explications à forte part de français (< 50 % de lettres tamoules)
${lowRatio.length ? lowRatio.map((r) => `- ${r.key} : ${Math.round(r.ratio * 100)} %`).join('\n') : 'Aucune.'}
`);

writeFileSync('docs/NOTES-TAMOULES-A-REDIGER.md', `# Notes contrastives à rédiger (${todo.length} leçons)

Préparation générée par \`node scripts/audit-tamil.mjs\`. Pour chaque leçon sans note : le sujet et l'angle contrastif probable (catégorie déduite automatiquement du titre, à confirmer). Format attendu dans \`src/data/tamil-notes/<niveau>.js\` : \`{ contrast, mistakes[{wrong, right, why}], examples[{fr, ta}], tip }\` (voir les 14 notes existantes). **Chaque note doit être rédigée ou relue par un enseignant de FLE tamoulophone.**

## Répartition par angle
${Object.entries(byCategory).sort((x, y) => y[1] - x[1]).map(([category, count]) => `- ${category} : ${count}`).join('\n')}

## Liste
| Leçon | Sujet (programme) | Titre | Angle probable | État |
|---|---|---|---|---|
${todo.map((row) => `| ${row.key} | ${row.french} | ${row.title} | ${row.category} | à rédiger |`).join('\n')}
`);

console.log(JSON.stringify({ lessons: rows.length, issues: issues.length, lowRatio: lowRatio.length, todo: todo.length, median }));

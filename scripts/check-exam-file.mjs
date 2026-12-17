// Vérifie un fichier d'examen blanc isolé (mêmes règles que src/data/exams.test.js), sans vitest.
// Usage : node scripts/check-exam-file.mjs src/data/exams/a2.js (tableau) ou src/data/exams/a2/2.js (un examen)
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { englishIn, tamilShare } from './content-rules.mjs';
const TAMIL = /[஀-௿]/;
const errors = [];
const need = (ok, msg) => { if (!ok) errors.push(msg); };
const words = (t) => t.split(/[\s’']+/).filter((w) => /[\p{L}\d]/u.test(w)).length;
function comp(section, label, listening) {
  need(section.exercises.length >= 3, `${label}: >=3 exercices`);
  const qs = section.exercises.flatMap((e) => e.questions);
  need(qs.length >= 10, `${label}: >=10 questions (${qs.length})`);
  for (const e of section.exercises) {
    need(TAMIL.test(e.title.ta), `${label} titre ta`);
    need(tamilShare(e.situation) >= 0.7, `${label} situation « ${e.title.fr} » ${tamilShare(e.situation).toFixed(2)}`);
    if (listening) { need(e.lines.length >= 2, `${label} lignes`); for (const l of e.lines) need(TAMIL.test(l.ta), `${label} ligne ta « ${l.fr} »`); if (e.voices) for (const l of e.lines) need(l.who in e.voices, `${label} voix manquante « ${l.who} »`); }
    else need(e.document.paragraphs.length >= 1, `${label} doc`);
    for (const q of e.questions) {
      need(TAMIL.test(q.ta) && TAMIL.test(q.explanation), `${label} q ta/explication « ${q.fr} »`);
      need(q.options.length >= 3 && new Set(q.options).size === q.options.length, `${label} options « ${q.fr} »`);
      need(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `${label} answer « ${q.fr} »`);
    }
  }
}
function grid(g, label) {
  need(g.reduce((s, c) => s + c.points, 0) === 25, `${label} grille != 25`);
  for (const c of g) need(tamilShare(c.ta) >= 0.7, `${label} critère ${tamilShare(c.ta).toFixed(2)} « ${c.ta} »`);
}
for (const file of process.argv.slice(2)) {
  const loaded = (await import(pathToFileURL(resolve(file)).href)).default;
  const list = Array.isArray(loaded) ? loaded : [loaded];
  if (Array.isArray(loaded)) need(loaded.every((e, i) => e.id === i + 1), `${file}: ids non consécutifs`);
  for (const exam of list) {
  const L = `${file} (id ${exam.id})`;
  need(TAMIL.test(exam.title.ta), `${L} titre`);
  need(tamilShare(exam.intro) >= 0.7, `${L} intro ${tamilShare(exam.intro).toFixed(2)}`);
  const en = englishIn(exam); need(en.length === 0, `${L} anglais: ${en.join(', ')}`);
  comp(exam.co, `${L} CO`, true); comp(exam.ce, `${L} CE`, false);
  for (const t of exam.pe.tasks) {
    need(tamilShare(t.task.ta) >= 0.7, `${L} PE consigne ${tamilShare(t.task.ta).toFixed(2)}`);
    need(TAMIL.test(t.model.ta), `${L} PE modèle ta`);
    if (!t.fields) { const w = words(t.model.paragraphs.join(' ')); need(w >= t.minWords, `${L} PE modèle ${w} < ${t.minWords}`); }
  }
  grid(exam.pe.grid, `${L} PE`);
  need(exam.po.parts.length >= 2, `${L} PO parties`);
  for (const p of exam.po.parts) { need(tamilShare(p.task.ta) >= 0.6, `${L} PO consigne ${tamilShare(p.task.ta).toFixed(2)}`); for (const m of p.model) need(TAMIL.test(m.ta), `${L} PO modèle ta`); }
  grid(exam.po.grid, `${L} PO`);
  const co = exam.co.exercises.flatMap((e) => e.lines.map((l) => l.fr)).join(' ').length;
  console.log(`${L}: CO ${exam.co.exercises.length} audios, ${co} caractères FR`);
  }
}
if (errors.length) { console.log('ERREURS:\n' + errors.join('\n')); process.exit(1); } else console.log('OK');

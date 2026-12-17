// Compare le schéma RÉEL du projet TEST à celui que produisent les migrations locales (PGlite).
// Lecture seule sur TEST : un seul SELECT (supabase/verification/empreinte-schema.sql).
// Usage : node scripts/compare-schema.mjs [--without=20261217010000]   (migration pas encore appliquée)
import { readdirSync, readFileSync } from 'node:fs';
import process from 'node:process';
import { PGlite } from '@electric-sql/pglite';
import { queryTest } from './query-test.mjs';

const FILE = 'supabase/verification/empreinte-schema.sql';
const without = process.argv.filter((a) => a.startsWith('--without=')).map((a) => a.slice('--without='.length));

// Même imitation de Supabase que les tests de base.
const tests = readFileSync('scripts/test-db.mjs', 'utf8');
const constant = (name) => tests.match(new RegExp(`const ${name} = \`([\\s\\S]*?)\`;`))[1];
const db = new PGlite();
await db.exec(constant('SUPABASE_SHIM'));
await db.exec(constant('SUPABASE_DEFAULTS'));
for (const file of readdirSync('supabase/migrations').sort()) {
  if (!without.includes(file.split('_')[0])) await db.exec(readFileSync(`supabase/migrations/${file}`, 'utf8'));
}
const local = (await db.query(readFileSync(FILE, 'utf8'))).rows;
await db.close();
const remote = queryTest(FILE);

const index = (rows) => new Map(rows.map((r) => [`${r.genre} ${r.nom}`, r.empreinte]));
const [a, b] = [index(local), index(remote)];
const differences = [...new Set([...a.keys(), ...b.keys()])].filter((key) => a.get(key) !== b.get(key));
for (const key of differences) {
  console.log(`DIFFÉRENT  ${key} : ${!b.has(key) ? 'absent de TEST' : !a.has(key) ? 'absent des fichiers locaux' : 'contenu différent'}`);
}
console.log(`${a.size} éléments locaux, ${b.size} sur TEST, ${differences.length} différence(s).`);
process.exit(differences.length || !b.size ? 1 : 0);

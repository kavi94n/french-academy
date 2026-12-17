// Exécute un fichier SQL de LECTURE sur le projet TEST lié et renvoie ses lignes.
// Passe par scripts/supabase-test.mjs (projet vérifié) ; refuse tout ce qui n'est pas un SELECT unique.
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import process from 'node:process';

export function assertReadOnly(sql) {
  const code = sql.replace(/--[^\n]*/g, '').trim().replace(/;$/, '');
  const outsideStrings = code.replace(/'(?:[^']|'')*'/g, "''");
  if (!/^(select|with)\b/i.test(code) || outsideStrings.includes(';') || /\b(insert|update|delete|merge|alter|drop|create|truncate|grant|revoke|call|do|into)\b/i.test(outsideStrings)) {
    throw new Error('ARRÊT : seul un SELECT unique est autorisé ici.');
  }
}

export function queryTest(file) {
  assertReadOnly(readFileSync(file, 'utf8'));
  const result = spawnSync(process.execPath, ['scripts/supabase-test.mjs', 'db', 'query', '--linked', '--agent', 'no', '-o', 'json', '-f', file],
    { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  if (result.status !== 0) throw new Error(`Lecture de TEST impossible :\n${result.stderr}`);
  const parsed = JSON.parse(result.stdout);
  return Array.isArray(parsed) ? parsed : parsed.rows;
}

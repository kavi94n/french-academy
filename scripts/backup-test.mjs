// Sauvegarde locale du projet TEST avant la réparation des migrations. Lecture seule sur TEST.
// Usage : node scripts/backup-test.mjs <dossier HORS du dépôt>
// Écrit : historique.json, retour-historique.sql (remet l'historique exact), donnees-public.json.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, relative, resolve, isAbsolute } from 'node:path';
import process from 'node:process';
import { pathToFileURL } from 'node:url';
import { queryTest } from './query-test.mjs';

// Remet TOUT l'historique dans l'état sauvegardé ; ne touche à aucune table de l'application.
export function restoreHistorySql(rows) {
  return [
    "-- Remet l'historique des migrations de TEST dans l'état sauvegardé. Aucune donnée d'élève modifiée.",
    'begin;',
    'delete from supabase_migrations.schema_migrations;',
    ...rows.map((r) => r.restauration),
    'commit;',
    ''
  ].join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (!process.argv[2]) throw new Error('Indiquez un dossier hors du dépôt.');
  const folder = resolve(process.argv[2]);
  const inside = relative(process.cwd(), folder);
  if (!inside.startsWith('..') && !isAbsolute(inside)) throw new Error('ARRÊT : le dossier doit être HORS du dépôt (données personnelles).');
  if (existsSync(join(folder, 'retour-historique.sql'))) throw new Error('ARRÊT : une sauvegarde existe déjà dans ce dossier.');
  const history = queryTest('supabase/verification/sauvegarde-historique.sql');
  const [{ donnees }] = queryTest('supabase/verification/sauvegarde-donnees.sql');
  if (!history.length || !donnees) throw new Error('ARRÊT : sauvegarde vide.');
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, 'historique.json'), JSON.stringify(history, null, 2));
  writeFileSync(join(folder, 'retour-historique.sql'), restoreHistorySql(history));
  writeFileSync(join(folder, 'donnees-public.json'), JSON.stringify(donnees, null, 2));
  console.log(`Sauvegardé dans ${folder} : ${history.length} migrations.`);
  for (const [table, rows] of Object.entries(donnees)) console.log(`  ${table} : ${Array.isArray(rows) ? rows.length : rows ?? 0}`);
}

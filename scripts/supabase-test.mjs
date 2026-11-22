// Enveloppe de la CLI Supabase : n'autorise que le projet TEST lié (pheosjvetkelgtaprlyh).
// Usage : node scripts/supabase-test.mjs <commande CLI…>   (ex. db push --linked --dry-run)
// Refuse : un projet lié autre que TEST, --project-ref / --db-url (qui viseraient un autre projet),
// les commandes sans --linked qui touchent une base distante, et --yes (confirmations).
import '../config/env-local-guard.js';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import process from 'node:process';
import { pathToFileURL } from 'node:url';
import { assertAllowedRef } from '../config/allowed-project.js';

export function checkCliArgs(args, linkedRef) {
  assertAllowedRef(linkedRef);
  const joined = args.join(' ');
  if (/--project-ref|--db-url|(^|\s)-p(\s|$)/.test(joined)) throw new Error('ARRÊT : --project-ref / --db-url interdits (projet lié TEST uniquement).');
  if (/(^|\s)--yes(\s|$)/.test(joined)) throw new Error('ARRÊT : --yes interdit (les confirmations ne sont jamais contournées).');
  if (/^(db (push|pull|query|dump|reset)|migration (list|repair|up))/.test(joined) && !args.includes('--linked') && !args.includes('--local')) {
    throw new Error('ARRÊT : ajoutez --linked (projet TEST lié) ou --local.');
  }
  if (/^(link|projects (delete|create)|functions deploy|secrets set)/.test(joined)) {
    throw new Error(`ARRÊT : « ${args.slice(0, 2).join(' ')} » est réservé à une décision explicite du responsable.`);
  }
  return true;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())) {
  const args = process.argv.slice(2);
  const linkedRef = readFileSync('supabase/.temp/project-ref', 'utf8').trim();
  checkCliArgs(args, linkedRef);
  console.error(`Projet lié vérifié : ${linkedRef}`);
  const result = spawnSync('npx', ['--yes', 'supabase@2.122.1', ...args], { stdio: 'inherit', shell: true });
  process.exit(result.status ?? 1);
}

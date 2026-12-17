// Crée deux comptes FICTIFS et confirmés sur le projet Supabase TEST (et lui seul), pour les tests
// de bout en bout. Les mots de passe, aléatoires, ne sont écrits que dans un fichier HORS du dépôt.
// Usage : node scripts/e2e-seed.mjs <fichier-des-comptes.json>
// Les tests suppriment eux-mêmes ces comptes à la fin (e2e/99-delete-account.spec.js).
import { execFileSync } from 'node:child_process';
import { randomBytes, randomUUID } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import process from 'node:process';
import '../config/env-local-guard.js';
import { assertAllowedRef } from '../config/allowed-project.js';

const target = process.argv[2];
if (!target) throw new Error('Usage : node scripts/e2e-seed.mjs <fichier-des-comptes.json> (hors du dépôt)');
if (resolve(target).startsWith(resolve('.'))) throw new Error('ARRÊT : le fichier des comptes doit être HORS du dépôt');
assertAllowedRef(readFileSync('supabase/.temp/project-ref', 'utf8'));

const stamp = Date.now().toString(36);
const users = ['a', 'b'].map((key) => ({
  key,
  id: randomUUID(),
  email: `e2e-${key}-${stamp}@test.invalid`,
  password: randomBytes(18).toString('base64url')
}));
const q = (value) => `'${String(value).replace(/'/g, "''")}'`;

let sql = 'begin;\n';
// Bêta privée active sur TEST (beta_invite_only, migration 20261127000000_beta_invites.sql) : les comptes
// fictifs sont d'abord invités. Les invitations des anciennes séries de tests sont retirées.
sql += "delete from public.beta_invites where email like 'e2e-%@test.invalid';\n";
for (const user of users) {
  sql += `insert into public.beta_invites (email, note) values (${q(user.email)}, 'tests e2e : compte fictif') on conflict (email) do nothing;\n`;
}
for (const user of users) {
  sql += `insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, recovery_token, email_change_token_new, email_change)
values ('00000000-0000-0000-0000-000000000000', ${q(user.id)}, 'authenticated', 'authenticated', ${q(user.email)},
  extensions.crypt(${q(user.password)}, extensions.gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}',
  ${q(JSON.stringify({ full_name: `Élève E2E ${user.key.toUpperCase()}` }))}, now(), now(), '', '', '', '');
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values (${q(user.id)}, ${q(user.id)}, ${q(JSON.stringify({ sub: user.id, email: user.email, email_verified: true }))}, 'email', now(), now(), now());
`;
}
sql += "select count(*) as e2e_users from auth.users where email like 'e2e-%@test.invalid';\ncommit;\n";

writeFileSync(target, JSON.stringify(users));
const sqlFile = join(dirname(resolve(target)), 'e2e-seed.sql');
writeFileSync(sqlFile, sql);
const output = execFileSync('npx', ['--yes', 'supabase@2.122.1', 'db', 'query', '--linked', '-f', sqlFile],
  { encoding: 'utf8', shell: true });
writeFileSync(sqlFile, ''); // le SQL contenait les mots de passe en clair : vidé après usage
console.log(output.match(/"e2e_users": \d+/)?.[0] ?? output.slice(0, 300));

// Projet Supabase autorisé : french-academy-test, et AUCUN autre.
// Utilisé côté Node (vite.config.js, scripts, tests de bout en bout, CLI). L'application a son propre
// contrôle d'exécution (src/supabase.js), sans la liste des projets interdits dans le bundle.
export const TEST_REF = 'pheosjvetkelgtaprlyh';
export const TEST_SUPABASE_URL = `https://${TEST_REF}.supabase.co`;

// Projets explicitement interdits (AI Acadamy et l'autre projet) : message d'arrêt dédié.
const FORBIDDEN_REFS = {
  zisamvztsswesfwgamjv: 'AI Acadamy',
  ckeqlgfpqgyerwgusslt: 'projet hors périmètre (.env.local)'
};

export class ForbiddenProjectError extends Error {}

function stop(message) {
  throw new ForbiddenProjectError(`ARRÊT (garde-fou French Academy) : ${message}`);
}

export function assertAllowedRef(ref) {
  const value = String(ref ?? '').trim();
  if (FORBIDDEN_REFS[value]) stop(`le projet ${value} (${FORBIDDEN_REFS[value]}) est interdit.`);
  if (value !== TEST_REF) stop(`projet « ${value || '(vide)'} » refusé ; seul ${TEST_REF} est autorisé.`);
  return value;
}

// Variables de l'application : URL exacte du projet TEST et clé PUBLIQUE uniquement.
export function assertAllowedSupabaseEnv(env) {
  const url = String(env?.VITE_SUPABASE_URL ?? '');
  const key = String(env?.VITE_SUPABASE_PUBLISHABLE_KEY ?? '');
  for (const [ref, name] of Object.entries(FORBIDDEN_REFS)) {
    if (url.includes(ref) || key.includes(ref)) stop(`VITE_SUPABASE_URL vise ${ref} (${name}), interdit.`);
  }
  if (url !== TEST_SUPABASE_URL) stop(`VITE_SUPABASE_URL doit valoir exactement ${TEST_SUPABASE_URL} (fichier env/.env.test.local).`);
  if (!key.startsWith('sb_publishable_')) stop('VITE_SUPABASE_PUBLISHABLE_KEY doit être une clé publique (sb_publishable_…), jamais une clé secrète.');
  return { url, key };
}

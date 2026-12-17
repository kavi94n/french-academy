import { createClient } from '@supabase/supabase-js';
import { withTimeout } from './lib/fetch-timeout';

// Seul projet autorisé : french-academy-test. Contrôle à l'exécution, en plus de vite.config.js :
// un bundle construit avec une autre adresse refuse de se connecter.
const ALLOWED_URL = 'https://pheosjvetkelgtaprlyh.supabase.co';
const VITEST_FAKE_URL = 'http://supabase.invalid'; // tests de composants (aucun réseau)

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export function assertAllowedClientConfig(url, key) {
  if (url !== ALLOWED_URL && url !== VITEST_FAKE_URL) {
    throw new Error('Configuration Supabase refusée : seul le projet French Academy TEST est autorisé.');
  }
  if (!String(key ?? '').startsWith('sb_publishable_')) {
    throw new Error('Configuration Supabase refusée : seule une clé publique (sb_publishable_…) est acceptée.');
  }
}

assertAllowedClientConfig(supabaseUrl, supabaseKey);

const supabase = createClient(supabaseUrl, supabaseKey, {
  // Chaque requête a un délai maximal (src/lib/fetch-timeout.js) : jamais d'attente infinie.
  global: { fetch: withTimeout((...args) => fetch(...args)) }
});

export default supabase;

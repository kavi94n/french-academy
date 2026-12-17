// Garde-fou en PREMIER : bloque toute ouverture de `.env.local` dans ce processus (Vite, Vitest,
// Playwright, scripts). Voir config/env-local-guard.js.
import './config/env-local-guard.js'
import process from 'node:process'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { assertAllowedSupabaseEnv, TEST_SUPABASE_URL } from './config/allowed-project.js'

export { TEST_SUPABASE_URL }

// Les variables d'environnement ne sont lues QUE dans `env/` (jamais à la racine, où se trouve
// `.env.local`). Seul le mode `test` est autorisé : env/.env.test.local relie l'application au
// projet Supabase TEST, et à lui seul.
export const ENV_DIR = 'env'

function assertTestEnvironment(mode) {
  if (process.env.VITEST) return // Vitest : adresses factices ci-dessous, aucun projet réel
  if (mode !== 'test') {
    throw new Error(
      `ARRÊT (garde-fou French Academy) : mode « ${mode} » refusé. Seul le mode test est autorisé ` +
        '(npm run dev, npm run build : projet Supabase TEST pheosjvetkelgtaprlyh).'
    )
  }
  assertAllowedSupabaseEnv(loadEnv(mode, ENV_DIR, 'VITE_'))
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  assertTestEnvironment(mode)
  return {
    envDir: ENV_DIR,
    plugins: [react()],
    // Vitest (npm test) : composants React dans un DOM simulé (jsdom), sans aucun projet Supabase réel.
    test: {
      environment: 'jsdom',
      include: ['src/**/*.test.{js,jsx}'],
      setupFiles: ['./src/test/setup.js'],
      // Adresses factices : elles priment sur env/.env.test.local, que Vitest charge aussi (mode `test`).
      env: {
        VITE_SUPABASE_URL: 'http://supabase.invalid',
        VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_vitest',
        // Les tests ne dépendent pas des réglages locaux (paiement et tuteur activés sur le site de test).
        VITE_PAYMENTS_ENABLED: 'false',
        VITE_TUTOR_ENABLED: 'false',
        // Les tests du mode bêta l'activent eux-mêmes (vi.stubEnv) ; par défaut, comportement normal.
        VITE_BETA_MODE: 'false',
        VITE_FACEBOOK_URL: '',
      },
      restoreMocks: true,
    },
  }
})

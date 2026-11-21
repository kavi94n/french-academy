import process from 'node:process'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// Projet Supabase autorisé pour le mode `test` (npm run dev:test, build:test) : french-academy-test.
export const TEST_SUPABASE_URL = 'https://pheosjvetkelgtaprlyh.supabase.co'

// Garde-fou : en mode `test`, l'application refuse de démarrer si .env.test.local ne la relie pas
// exactement au projet TEST (Vite chargerait sinon les valeurs de .env.local à sa place).
function assertTestEnvironment(mode) {
  if (mode !== 'test' || process.env.VITEST) return
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  if (env.VITE_SUPABASE_URL !== TEST_SUPABASE_URL) {
    throw new Error(
      `Mode test : VITE_SUPABASE_URL doit valoir ${TEST_SUPABASE_URL} (voir .env.test.local). ` +
        'Démarrage refusé pour ne pas viser un autre projet Supabase.'
    )
  }
  if (!env.VITE_SUPABASE_PUBLISHABLE_KEY?.startsWith('sb_publishable_')) {
    throw new Error('Mode test : VITE_SUPABASE_PUBLISHABLE_KEY doit être la clé publique (sb_publishable_…) du projet TEST.')
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  assertTestEnvironment(mode)
  return {
    plugins: [react()],
    // Vitest (npm test) : composants React dans un DOM simulé (jsdom), sans aucun projet Supabase réel.
    test: {
      environment: 'jsdom',
      include: ['src/**/*.test.{js,jsx}'],
      setupFiles: ['./src/test/setup.js'],
      // Adresses factices : elles priment sur .env.test.local, que Vitest charge aussi (mode `test`).
      env: {
        VITE_SUPABASE_URL: 'http://supabase.invalid',
        VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_vitest',
      },
      restoreMocks: true,
    },
  }
})

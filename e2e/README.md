# Tests de bout en bout (navigateur réel)

Playwright pilote le **Chrome installé** (et Edge pour la voix) contre `npm run dev:test`, donc contre le projet Supabase **TEST** uniquement (`pheosjvetkelgtaprlyh`, garde-fous dans `vite.config.js`, `e2e/helpers.js` et `scripts/e2e-seed.mjs`).

```bash
# 1. Deux comptes fictifs confirmés (mots de passe aléatoires, fichier HORS du dépôt)
node scripts/e2e-seed.mjs "$TMP/fa-e2e/creds.json"
# 2. Tous les tests (les comptes sont supprimés par l'interface à la fin : 99-delete-account)
E2E_CREDS="$TMP/fa-e2e/creds.json" E2E_AUDIO="<fichier .wav en français>" npm run test:e2e
```

| Fichier | Nature |
|---|---|
| `01-auth` | connexion, déconnexion, erreur, retour après connexion : **réel** ; inscription et mot de passe oublié : **simulés** (pas de SMTP sur TEST) |
| `02-profile-progress` | profil, progression, export : **réel** (base TEST) |
| `03-lessons` | les 209 leçons ouvertes une à une : **réel** (rapport `e2e-results/lessons.json`) |
| `04-exercises` | les 6 types d'exercice manipulés : **réel** |
| `05-mobile` | défilement, menu, cibles tactiles, accessibilité (axe) sur téléphone, tablette, ordinateur : **réel** |
| `06-voice` | voix et reconnaissance : **mesures réelles** enregistrées telles quelles (`e2e-results/voice-*.json`) |
| `07-api-security` | attaques directes sur l'API TEST (isolation, écritures, jeton falsifié, quota sous 40 requêtes simultanées) : **réel** |
| `10-competences-examens` | les 100 unités de compétences et les 4 examens blancs ouverts, examens parcourus jusqu’au bilan enregistré, tableau de bord, accessibilité (axe) des nouvelles pages : **réel** |
| `99-delete-account` | suppression des comptes par l'interface, par la fonction `delete-account` (à déployer avant), y compris le refus quand Stripe ne connaît pas l'abonnement (identifiants fictifs en base) : **réel** |

`E2E_AUDIO` : fichier WAV injecté comme micro. Sous Windows, il peut être produit avec la voix française intégrée (System.Speech, voix « Hortense »).

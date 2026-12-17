# Technologies

## Architecture

Application web monopage statique (React) reliée à Supabase : authentification, PostgreSQL avec RLS et fonctions Edge (Deno). Les services payants (Claude, Azure Speech, Stripe) sont appelés uniquement par les fonctions Edge.

## Technologies principales

- **Frontend** : React 19, Vite, react-router-dom 7, JavaScript/JSX sans TypeScript, CSS simple sans framework
- **Backend** : Supabase ; fonctions Edge en TypeScript (Deno)
- **Tests** : Vitest + Testing Library, `node:test`, PGlite (base de données), Playwright (navigateur)

## Sécurité

- **Secrets** : jamais dans une variable `VITE_`, dans le code ni dans Git. Ils vivent dans les secrets Supabase ou dans un fichier local ignoré.
- **Tables** : RLS activée, l'élève lit seulement ses lignes. Les écritures sensibles passent par une fonction `security definer` avec `set search_path = ''`, l'élève pris dans `auth.uid()`, des entrées validées et une limite de fréquence.
- **Droits explicites** : chaque nouvelle table ou fonction a ses `revoke` et `grant` dans sa migration.
- **Fonctions Edge** : origine autorisée, puis JWT, puis validation, puis quota, puis appel payant. Le webhook Stripe est authentifié par sa signature.
- **Site** : toute nouvelle ressource externe exige une modification réfléchie de la CSP dans `public/_headers`.
- Le verrouillage des leçons est commercial : leur contenu est public dans le bundle.

### Points ouverts

- `claire-voice` vérifie la formule de l'élève mais ne compte pas encore l'utilisation : une limite quotidienne reste à ajouter.
- Les tests de base de données ne couvrent pas encore les migrations `review_items`, `error_reports`, `phrase_series`, `vocab_progress` et `writing_submissions`.

## Environnements

- Seul le projet Supabase de TEST est autorisé ; `config/` bloque les autres.
- Les variables de l'application se trouvent dans `env/`, jamais à la racine.
- AI Academy est un projet séparé : ne jamais mélanger fichiers, migrations ou configuration.

## Commandes courantes

```bash
npm run dev            # serveur local, mode test
npm run build          # build de test
npm run test:all       # toutes les vérifications, sauf navigateur
npm run test:e2e       # Playwright, comptes fictifs nécessaires
npm run check:content  # après toute modification de leçon
npm run build:index    # régénère l'index des leçons
npm run db:dry-run     # aperçu des migrations, sans les appliquer
```

## Décisions clés

- **Contenu statique** plutôt qu'en base : versionné, testé et chargé à la demande par niveau.
- **Droits calculés par le serveur** à partir des dates, sans tâche planifiée.
- **Logique pure séparée** du réseau et de Deno, donc testable avec Node.
- **Voix du navigateur** en secours quand l'audio enregistré ou la voix serveur manque.

---
_updated_at: 2026-12-17_

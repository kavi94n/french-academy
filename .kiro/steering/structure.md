# Structure du projet

## Organisation

Organisation par couche : les pages assemblent des composants, la logique est dans `lib/`, le contenu dans `data/`, les règles de sécurité dans `supabase/`.

## Emplacements

| Emplacement | Rôle | Exemple |
|---|---|---|
| `src/pages/` | Une page par route, chargée à la demande sauf l'accueil | `Lesson.jsx` |
| `src/components/` | Interface réutilisable, sous-dossier par domaine | `practice/`, `exam/` |
| `src/lib/` | Logique, accès Supabase, voix | `subscription.js` |
| `src/hooks/`, `src/context/` | État partagé | `useAuth.js` |
| `src/data/` | Contenu pédagogique et chargeurs | `programme.js` |
| `supabase/migrations/` | Schéma, RLS, fonctions SQL | `AAAAMMJJhhmmss_sujet.sql` |
| `supabase/functions/` | Une fonction Edge par dossier | `ai-tutor/` |
| `supabase/functions/_shared/` | Modules purs testés avec Node | `cors.ts` |
| `scripts/`, `e2e/`, `docs/` | Outils et contrôles, tests navigateur, décisions | |

## Nommage

- Pages et composants : `PascalCase.jsx`
- Modules : `kebab-case.js` ; hooks : `useNom.js`
- Tests à côté du code : `nom.test.js(x)`
- Routes en français : `/cours`, `/tableau-de-bord`
- SQL : `snake_case` ; paramètres `p_`, variables `v_`

## Imports

Chemins relatifs, sans alias :

```js
import supabase from '../supabase';
import { useAuth } from '../hooks/useAuth';
```

## Principes

- **Contenu chargé à la demande** : l'application n'importe jamais `data/lessons.js`, réservé aux scripts et aux tests.
- **Identifiants stables** : ne jamais renuméroter ni réutiliser un identifiant de leçon, la progression en dépend.
- **Migrations ajoutées, jamais réécrites** une fois appliquées ; chaque nouvelle migration doit être ajoutée aux tests de `scripts/test-db.mjs`.
- **Erreurs traduites** par les fonctions de `lib/`, jamais `error.message` affiché directement.
- **Styles** : variables dans `src/index.css`, styles des composants dans `src/App.css`.

---
_updated_at: 2026-12-17_

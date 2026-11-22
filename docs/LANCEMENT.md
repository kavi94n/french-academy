# French Academy — guide de lancement

État au 22/11/2026. Ce document liste ce qui est prêt, ce qui reste à décider par le responsable, et les étapes de mise en production. **Rien n'a été déployé publiquement, aucun service payant n'a été souscrit, la production n'a pas été touchée.**

## 1. Ce qui est prêt (testé)

| Domaine | Contenu | Vérification |
|---|---|---|
| Cours | 209 leçons A1–B2 suivant le programme, illustrations, quiz | `check:content` |
| Notes pour tamoulophones | 14 leçons clés (contraste, erreurs fréquentes, exemples) | `check:content`, Vitest |
| Exercices | cartes, association, écoute, écriture, remise en ordre, prononciation (générés pour chaque leçon) | Vitest, sur les 209 leçons |
| Voix | synthèse et reconnaissance FR (`fr-FR`) et TA (`ta-IN`), gratuites dans le navigateur | Vitest (moteur simulé) |
| Comptes | inscription minimale, connexion, mot de passe oublié, profil, export des données, suppression du compte, erreurs en tamoul | Vitest, PGlite, TEST |
| Abonnements | formules `free` / `premium`, premier mois gratuit automatique, limites du tuteur côté serveur, verrouillage des niveaux | PGlite, TEST |
| Paiement | fonctions `stripe-checkout`, `stripe-portal`, `stripe-webhook` prêtes, **non déployées, sans clés** | tests des modules (signature, événements) |
| Tuteur IA | fonction `ai-tutor` prête, **non déployée** ; interface désactivée tant que `VITE_TUTOR_ENABLED` ≠ `true` | Vitest (sans appel réel) |
| Légal | pages Confidentialité et Conditions (modèles), consentement à l'inscription | Vitest |
| Sécurité | RLS sur toutes les tables, droits explicites, RPC `SECURITY DEFINER` à `search_path` vide, CORS limité | 80 tests PGlite, 4 scripts sur TEST |

Commande de contrôle complète : `npm run test:all` (lint, contenu, 333 tests de composants, 26 contrôles de sécurité, 18 tests des fonctions, 80 tests de base de données, build).

Base TEST (`pheosjvetkelgtaprlyh`) : 6 migrations appliquées, scripts de `supabase/verification/` réussis (transaction annulée, aucune donnée laissée).

## 2. Décisions à prendre (coûts et conséquences)

Les prix ci-dessous sont indicatifs ; vérifiez-les sur les sites officiels avant de décider.

### 2.1 Tuteur IA (API Anthropic, payante)
Estimation par message (prompt ~400 jetons + historique, réponse courte, réflexion au niveau « low ») :

| Modèle | Prix (entrée / sortie, par million de jetons) | Coût estimé par message | 30 messages/jour pendant 30 jours |
|---|---|---|---|
| `claude-opus-5-5` (configuré) | 4 $ / 20 $ | ~0,014 $ | ~12,6 $ |
| `claude-sonnet-5-5` | 2 $ / 10 $ | ~0,007 $ | ~6,3 $ |
| `claude-haiku-5-5` | 0,10 $ / 0,50 $ | ~0,0004 $ | ~0,3 $ |

**Point d'attention :** avec Opus 5.5, un élève premium qui utilise ses 30 messages chaque jour coûte plus que le prix de l'abonnement (4,99 €). La formule gratuite (3 messages/jour) coûte aussi sans rapporter (~1,3 $/mois par élève très actif).
Leviers : changer de modèle (une ligne dans `supabase/functions/ai-tutor/index.ts`), baisser `tutor_daily_limit` (table `plans`, sans migration), réserver le tuteur au premium (`tutor_daily_limit = 0` pour `free`), fixer un plafond de dépense dans la console Anthropic.
**Décision :** modèle, limites, budget mensuel maximal.

### 2.2 Paiement (Stripe)
Ouverture du compte gratuite ; commission par transaction (cartes européennes standard : de l'ordre de 1,5 % + 0,25 €, à vérifier). **Décision :** créer le compte, fixer le prix définitif (4,99 €/mois par défaut), choisir les niveaux gratuits (A1 par défaut).

### 2.3 Hébergement et domaine
- Site statique (dossier `dist/`) : offres gratuites possibles (Netlify, Vercel, Cloudflare Pages…).
- Supabase : l'offre gratuite met le projet en pause après une période d'inactivité et a des quotas ; l'offre Pro coûte environ 25 $/mois. Recommandé pour un lancement payant.
- Nom de domaine : environ 10 à 20 €/an.
- E-mails d'authentification : le service intégré de Supabase est très limité en débit ; prévoir un SMTP (offres gratuites existantes, ex. Brevo, Resend).

### 2.4 Contenus et juridique
- Relecture des textes tamouls (leçons, notes, interface) par un enseignant de FLE tamoulophone.
- Rédaction des notes contrastives pour les leçons restantes (195 sur 209).
- Validation des Conditions et de la Politique de confidentialité par un juriste ; compléter `src/data/legal.js` (éditeur, adresse, contact, hébergeur, médiateur).

## 3. Mise en production (étapes, après décision)

> Le projet de production actuel (`.env.local` → `ckeqlgfpqgyerwgusslt`) n'a **jamais** été modifié. Ces étapes doivent être exécutées par vous, ou par moi sur autorisation explicite pour chacune.

1. **Projet Supabase de production** : choisir de réutiliser le projet existant ou d'en créer un nouveau (recommandé : nouveau projet propre, puis migration des comptes si nécessaire).
   - Sur un projet contenant déjà des comptes, la migration `20261125000000_subscriptions.sql` ouvre un mois d'essai à tous les comptes existants.
   - Sauvegarde avant toute migration.
2. `npx supabase link --project-ref <prod>` puis `npx supabase db push --dry-run`, vérification, puis `npx supabase db push`.
3. Exécuter les scripts de `supabase/verification/` **uniquement sur un projet de test** (ils créent des comptes fictifs, même s'ils annulent tout).
4. Auth → URL Configuration : `Site URL` = adresse du site ; `Redirect URLs` = `https://<site>/**` (et `http://localhost:5173/**` sur TEST).
5. Auth → SMTP : configurer le fournisseur d'e-mails.
6. Fonctions (si décidées) :
   - `npx supabase secrets set ALLOWED_ORIGINS=https://<site> SITE_URL=https://<site>`
   - Tuteur : `npx supabase secrets set ANTHROPIC_API_KEY=...` puis `npx supabase functions deploy ai-tutor`
   - Stripe : créer le produit et le prix mensuel, renseigner `plans.stripe_price_id` pour `premium`, `npx supabase secrets set STRIPE_SECRET_KEY=... STRIPE_WEBHOOK_SECRET=...`, `npx supabase functions deploy stripe-checkout stripe-portal`, `npx supabase functions deploy stripe-webhook --no-verify-jwt`, déclarer le point de terminaison dans Stripe (événements `customer.subscription.created/updated/deleted`), activer le portail client.
   - Tester d'abord avec les clés **de test** Stripe (`sk_test_…`), carte 4242 4242 4242 4242.
7. Variables du site (hébergeur) : `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_PAYMENTS_ENABLED`, `VITE_TUTOR_ENABLED`. Jamais de clé secrète dans une variable `VITE_`.
8. `npm run test:all`, puis `npm run build`, déploiement de `dist/` avec réécriture de toutes les routes vers `index.html` (application à page unique).
9. Contrôles après déploiement : inscription → e-mail → connexion → leçon → quiz enregistré → profil → export → suppression d'un compte de test ; page abonnement ; en-têtes de sécurité de l'hébergeur (HTTPS, `Content-Security-Policy` à définir).

## 4. Limites connues

- **Non testé dans un vrai navigateur** : tous les tests d'interface tournent dans jsdom (navigateur simulé). La reconnaissance vocale et les voix tamoules dépendent de l'appareil ; à vérifier sur Chrome Android, Chrome/Edge bureau et Safari iOS.
- Fonctions Edge (Deno) non exécutées : seule leur logique pure est testée sous Node.
- Le contenu des leçons est dans le code JavaScript public : le verrouillage des niveaux est commercial, pas une protection.
- Une même personne peut créer plusieurs comptes pour obtenir plusieurs mois gratuits (atténuations possibles : confirmation d'e-mail obligatoire, détection de doublons).
- Les résultats des exercices (hors quiz) ne sont pas enregistrés.
- 3 vulnérabilités modérées dans des outils de développement (eslint/minimatch), sans effet sur le site publié.

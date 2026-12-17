# Plan de déploiement de C1 et C2 sur TEST

Rédigé le 17/12/2026. **Rien de ce plan n'a été exécuté**, sauf la lecture du code déployé et sa copie locale (partie 1).

- C1 : un seul abonnement payé par élève. C2 : suppression du compte seulement si Stripe ne peut plus facturer.
- Projet : `french-academy-test` (`pheosjvetkelgtaprlyh`) uniquement. Stripe : environnement de test uniquement.
- Les commandes se lancent dans PowerShell, depuis `french-academy/`.
- **Règle d'arrêt** : si un résultat diffère du résultat attendu, s'arrêter et ne pas passer à l'étape suivante.

## 1. Code actuellement déployé

### Sauvegarde

Copie faite le 17/12/2026, en lecture seule, hors du dépôt. Elle contient du code, aucun secret :

`C:\sauvegardes-french-academy\fonctions-test-2026-12-17`

| Fonction sur TEST | Version | Dernière mise à jour (heure de Paris) | Vérification du jeton par Supabase |
|---|---|---|---|
| `stripe-checkout` | 11 | 30/11/2026 23:19 | oui |
| `stripe-portal` | 11 | 30/11/2026 23:19 | oui |
| `stripe-webhook` | 11 | 30/11/2026 23:19 | non (normal : Stripe signe ses messages) |
| `delete-account` | absente | — | — |

Ce code déployé ne correspond à aucune version des commits `242b984` et `94144b9` : cette sauvegarde est donc la base du retour en arrière.

### Différences avec les fichiers locaux

| Fichier | Déployé sur TEST | Local |
|---|---|---|
| `stripe-checkout/index.ts` | Crée une page de paiement sans vérifier les abonnements existants | Refuse (409) si un abonnement existe, 503 en cas de doute |
| `stripe-webhook/index.ts` | Relit un seul abonnement et écrase la ligne de l'élève | Relit tous les abonnements, choisit le bon, écrit des alertes |
| `stripe-portal/index.ts` | Même code | **Seuls les commentaires changent** |
| `_shared/stripe.ts` | Tous les moyens de paiement ; résiliation lue seulement dans `cancel_at_period_end` | Carte seulement (Apple Pay et Google Pay compris) ; lit aussi `cancel_at` |
| `_shared/cors.ts` | Adresse exacte du site seulement | Accepte aussi les adresses d'aperçu Cloudflare du même site |
| `_shared/checkout.ts`, `stripe-api.ts`, `subscription-store.ts`, `subscription-sync.ts` | Absents | Nouveaux (C1) |
| `_shared/account-deletion.ts`, `delete-account/index.ts` | Absents | Nouveaux (C2) |

- Chaque fonction emporte sa propre copie de `_shared/` : déployer les fonctions Stripe ne change ni `ai-tutor`, ni `claire-voice`. Ces deux fonctions n'ont pas été comparées.
- Le site publié n'a pas été comparé non plus. L'étape 3 publie **tout** le site local, pas seulement C1 et C2.

Pour revoir les différences en détail :

```powershell
git diff --no-index --ignore-cr-at-eol C:/sauvegardes-french-academy/fonctions-test-2026-12-17/supabase/functions supabase/functions
```

## 2. Secrets

À voir et à modifier dans le tableau de bord Supabase : **Edge Functions > Secrets**. Ne jamais copier une valeur dans un fichier du projet, une commande ou une conversation.

| Nom | Utilisé par | Rôle |
|---|---|---|
| `STRIPE_SECRET_KEY` | les quatre fonctions | Clé secrète **de test** |
| `STRIPE_WEBHOOK_SECRET` | `stripe-webhook` | Secret de signature du webhook **de test** |
| `SITE_URL` | `stripe-checkout`, `stripe-portal` | Adresse du site de TEST |
| `ALLOWED_ORIGINS` | `stripe-checkout`, `stripe-portal`, `delete-account` | Adresses autorisées à appeler les fonctions |

`SUPABASE_URL`, `SUPABASE_ANON_KEY` et `SUPABASE_SERVICE_ROLE_KEY` sont fournis par Supabase : rien à faire.

### Confirmer que la clé Stripe est une clé de test

Supabase n'affiche pas la valeur d'un secret, seulement une empreinte. On compare donc deux empreintes, sans jamais afficher la clé.

1. Dans Stripe, vérifier que l'environnement de test est affiché, puis copier sa clé secrète (Développeurs > Clés API).
2. Coller ce bloc dans PowerShell, puis coller la clé quand il la demande. Elle reste masquée et n'entre pas dans l'historique.

```powershell
$s = Read-Host "Clé Stripe" -AsSecureString
$v = [Net.NetworkCredential]::new('', $s).Password.Trim()
if ($v -cmatch '^(sk|rk)_test_') { 'Type : TEST' } elseif ($v -cmatch '^(sk|rk)_live_') { 'Type : REELLE - ARRET' } else { 'Type : INCONNUE - ARRET' }
$h = [Security.Cryptography.SHA256]::Create().ComputeHash([Text.Encoding]::UTF8.GetBytes($v))
'Empreinte : ' + (-join ($h | ForEach-Object { $_.ToString('x2') }))
Remove-Variable s, v; Set-Clipboard -Value ' '
```

3. Afficher les empreintes de TEST, puis comparer la ligne `STRIPE_SECRET_KEY` :

```powershell
node scripts/supabase-test.mjs secrets list
```

| Résultat | Conclusion |
|---|---|
| `Type : TEST` et empreintes identiques | La clé de TEST est bien une clé de test : continuer |
| Empreintes différentes | **On ne sait pas** quelle clé est en place. Enregistrer la clé de test dans le tableau de bord Supabase, puis refaire l'étape 3 |
| `REELLE` ou `INCONNUE` | Arrêt. Une clé réelle ne doit jamais être sur TEST |

- Pour vérifier la méthode elle-même, refaire le bloc avec la valeur de `SITE_URL`, qui n'est pas secrète. Le type sera « INCONNUE », mais l'empreinte doit être identique à celle de la ligne `SITE_URL`. Sinon, ne pas se fier à la comparaison : enregistrer de nouveau la clé de test.
- **Deuxième preuve, avant de saisir une carte** : l'adresse de la page de paiement contient `cs_test_` et la page indique un environnement de test. Si elle contient `cs_live_`, fermer la page et s'arrêter.
- Ne jamais saisir une vraie carte sur TEST.

## 3. Réglages Stripe, dans l'environnement de test

Les noms des menus peuvent varier un peu. Les réglages de test et les réglages réels sont séparés : tout sera à refaire pour la production.

1. **Prix** : trois prix mensuels en euros, dont les identifiants `price_…` sont dans la table `plans` (contrôle à l'étape 0).

| Formule | Prix par mois |
|---|---|
| `cours` | 9,99 € |
| `standard` | 24,98 € |
| `premium` | 39,98 € |

2. **Portail client** (Paramètres > Billing > Portail client) :
   - lien de connexion : **activé** (le réglage 4 en dépend) ;
   - annulation : activée, **à la fin de la période** ;
   - changement de formule : **activé**, avec les trois prix ci-dessus (désactivé par défaut) ;
   - prorata : activé, facturé immédiatement ;
   - passage à une formule moins chère : immédiat (réglage par défaut) ;
   - changement de quantité et pause : désactivés ;
   - mise à jour de la carte et factures : activées.
3. **Webhook** (Développeurs > Webhooks) : une seule destination, `https://pheosjvetkelgtaprlyh.supabase.co/functions/v1/stripe-webhook`, avec trois événements :
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`

   Son secret de signature doit être celui de `STRIPE_WEBHOOK_SECRET`.
4. **Un seul abonnement par client** (Paramètres > Checkout et Payment Links > Abonnements) : limiter à un abonnement et rediriger vers le portail client. C'est une deuxième protection : `stripe-checkout` refuse déjà avant d'ouvrir la page.

Sources : [limiter à un abonnement](https://docs.stripe.com/payments/checkout/limit-subscriptions), [configurer le portail](https://docs.stripe.com/customer-management/configure-portal).

## 4. Déploiement

`scripts/supabase-test.mjs` refuse volontairement `functions deploy`. Le responsable lance donc ces commandes lui-même, **avec le numéro du projet TEST écrit dans chaque commande**.

> Ne jamais lancer `functions deploy` sans nom de fonction : toutes les fonctions seraient remplacées, y compris Claire. Ne jamais ajouter `--prune`.

### Étape 0 : contrôles et sauvegarde (aucun changement sur TEST)

```powershell
git status --short
npm run test:all
node scripts/supabase-test.mjs functions list
node scripts/supabase-test.mjs db query --linked -f supabase/verification/etat-stripe.sql
node scripts/backup-test.mjs C:\sauvegardes-french-academy\avant-c1-c2-complet
npm run db:dry-run
```

| Contrôle | Résultat attendu |
|---|---|
| `git status` | Vide |
| `test:all` | Tout réussi. Si le PC manque de mémoire : `$env:VITEST_MAX_WORKERS=2` avant de relancer |
| `functions list` | Les trois fonctions Stripe en version 11. Sinon, elles ont changé : refaire la sauvegarde |
| `etat-stripe.sql` | Trois prix présents, identiques à ceux de Stripe en mode test ; appel direct « permis » |
| `backup-test.mjs` | Sauvegarde créée. Elle contient toutes les tables `public` (vérifié par `test:db`), **pas les comptes ni les mots de passe** |
| `db:dry-run` | Une seule migration : `20261218000000_server_account_deletion.sql` |

- Faire aussi le contrôle de la clé (partie 2) et les réglages Stripe (partie 3).
- **Lignes « avec client Stripe »** : si ces clients viennent d'un autre compte Stripe ou d'un ancien environnement de test, l'achat et la suppression répondront 503 pour ces élèves. Noter leur nombre et demander avant toute correction.
- **Retour en arrière** : aucun, rien n'a changé.

### Étape 1 : fonctions de C1

Dans cet ordre : le webhook sait lire les anciens et les nouveaux achats.

```powershell
npx --yes supabase@2.122.1 functions deploy stripe-webhook --project-ref pheosjvetkelgtaprlyh --use-api --no-verify-jwt
npx --yes supabase@2.122.1 functions deploy stripe-portal --project-ref pheosjvetkelgtaprlyh --use-api
npx --yes supabase@2.122.1 functions deploy stripe-checkout --project-ref pheosjvetkelgtaprlyh --use-api
node scripts/supabase-test.mjs functions list
curl.exe -s -i -X POST https://pheosjvetkelgtaprlyh.supabase.co/functions/v1/stripe-webhook -d "{}"
```

- **Attendu** : les trois versions ont augmenté ; `curl` répond **400 `invalid signature`**.
- `401` : Supabase exige un jeton, donc Stripe serait refusé. Revenir en arrière. `503` : un secret manque.
- **Suppression du compte** : ancien système, toujours disponible.
- **Retour en arrière**, dans l'ordre inverse :

```powershell
$ancien = "C:\sauvegardes-french-academy\fonctions-test-2026-12-17"
npx --yes supabase@2.122.1 functions deploy stripe-checkout --project-ref pheosjvetkelgtaprlyh --use-api --workdir $ancien
npx --yes supabase@2.122.1 functions deploy stripe-portal --project-ref pheosjvetkelgtaprlyh --use-api --workdir $ancien
npx --yes supabase@2.122.1 functions deploy stripe-webhook --project-ref pheosjvetkelgtaprlyh --use-api --no-verify-jwt --workdir $ancien
```

Le retour en arrière remet aussi le défaut C1 (double abonnement possible).

### Étape 2 : fonction de C2

```powershell
npx --yes supabase@2.122.1 functions deploy delete-account --project-ref pheosjvetkelgtaprlyh --use-api
node scripts/supabase-test.mjs functions list
curl.exe -s -i -X POST https://pheosjvetkelgtaprlyh.supabase.co/functions/v1/delete-account -d "{}"
```

- **Attendu** : `delete-account` apparaît ; `curl` répond **401**, car il n'y a pas de jeton.
- **Suppression du compte** : ancien système. Le site ne connaît pas encore la nouvelle fonction.
- **Retour en arrière** : `node scripts/supabase-test.mjs functions delete delete-account`

### Étape 3 : site

Avant de publier, noter le déploiement actuel dans Cloudflare : **Workers & Pages > french-academy-test > Deployments**.

```powershell
npm run deploy:test
```

- **Attendu** : construction réussie, puis une adresse de déploiement. Les pages `/abonnement` et `/profil` s'ouvrent.
- Faire ensuite **tous les essais de la partie 5**, sauf le n° 12.
- **Suppression du compte** : nouveau système. Une ancienne page restée ouverte utilise encore l'ancien.
- **Retour en arrière** : dans Cloudflare, sur l'ancien déploiement, choisir « Rollback to this deployment ». Garder `delete-account` ne gêne pas l'ancien site.

### Étape 4 : migration, en dernier

Seulement si tous les essais de l'étape 3 sont bons.

```powershell
npm run db:dry-run
npm run db:push:test
npm run db:list
node scripts/supabase-test.mjs db query --linked -f supabase/verification/etat-stripe.sql
node scripts/compare-schema.mjs
```

- **Attendu** : 17 migrations alignées ; appel direct « refuse » ; aucune différence de schéma.
- Refaire une suppression de compte (essai n° 12).
- **Suppression du compte** : nouveau système seulement. Une ancienne page reçoit un refus, sans rien effacer.
- **Retour en arrière** (aucune donnée modifiée) :

```powershell
node scripts/supabase-test.mjs db query --linked -f supabase/retour/server_account_deletion.sql
node scripts/supabase-test.mjs migration repair --linked --status reverted 20261218000000
```

**Si tout doit être annulé**, suivre l'ordre 4, 3, 2, 1. Remettre l'ancien site sans annuler d'abord l'étape 4 empêcherait les élèves de supprimer leur compte.

## 5. Essais avec une carte de test

**Comptes** : ne pas utiliser les comptes des vrais testeurs, car les essais suppriment des comptes. Créer deux comptes, A et B, avec des adresses à vous, par exemple avec un alias `+test1`.

- Les inscriptions sont sur invitation : ajouter d'abord ces adresses dans la table `beta_invites`, en minuscules.
- Ne pas lancer `scripts/e2e-seed.mjs` pour cela : il retire d'anciennes invitations fictives.

**Cartes** (date future, trois chiffres au choix) :

| Carte | Effet |
|---|---|
| `4242 4242 4242 4242` | Paiement accepté |
| `4000 0000 0000 0002` | Paiement refusé |
| `4000 0000 0000 0341` | Carte enregistrée, mais les paiements suivants échouent |

| N° | Essai | Résultat attendu |
|---|---|---|
| 1 | Compte A : ouvrir `/abonnement` dans **deux onglets**. Dans le premier, acheter « Standard » avec la carte `4242` | L'adresse contient `cs_test_`. Retour sur le site, « Standard » actif en quelques secondes. Un client et un abonnement dans Stripe ; webhook en 200 |
| 2 | Recharger la page | Plus de bouton d'achat, seulement le bouton du portail |
| 3 | Deuxième onglet, **sans le recharger** : acheter « Premium » | Refus en tamoul et bouton du portail. Toujours un seul abonnement dans Stripe |
| 4 | `/profil` : supprimer le compte avec un **mauvais** mot de passe | Refus, compte conservé |
| 5 | Recommencer avec le bon mot de passe | **Refus** : il faut d'abord résilier. Bouton vers le portail. Compte et abonnement conservés |
| 6 | Portail : passer de « Standard » à « Premium » | Même abonnement dans Stripe, prix changé, différence facturée. Le site affiche « Premium » |
| 7 | Portail : résilier | Fin prévue à la fin de la période. Le site affiche une date de fin, et l'accès reste ouvert |
| 8 | Supprimer le compte A | **Accepté.** Retour à l'accueil, puis connexion impossible. Le client et les factures restent dans Stripe |
| 9 | Compte B : acheter avec la carte `0002` | Paiement refusé, aucun accès payant |
| 10 | Compte B : garder cette page de paiement ouverte et supprimer le compte dans un autre onglet. Essayer ensuite de payer | Suppression acceptée et page de paiement fermée. Si Stripe a déjà créé un abonnement `incomplete`, un refus (409) est normal |
| 11 | Facultatif, nouveau compte : retard de paiement (voir ci-dessous) | Suppression refusée, même après la résiliation |
| 12 | Après l'étape 4 : nouveau compte sans achat, le supprimer | Accepté |

**Essai 11.** Acheter avec `4242`, puis remplacer la carte par `0341` dans le portail. Dans Stripe, ouvrir l'abonnement, choisir « Lancer une simulation » et avancer d'un peu plus d'un mois. L'abonnement doit passer à `past_due`.

- La suppression doit être refusée, avant **et** après la résiliation par le portail.
- Annuler ensuite l'abonnement **immédiatement** dans Stripe : la suppression doit être acceptée.
- Le détail des simulations reste à confirmer pendant l'essai. « Terminer la simulation » efface le client et l'abonnement de test.
- Documentation : [simulations Stripe](https://docs.stripe.com/billing/testing/test-clocks), [cartes de test](https://docs.stripe.com/testing).

**Pendant les essais, surveiller :**

- Supabase > Edge Functions > Logs : aucune ligne `ALERTE` ;
- Stripe > Webhooks : toutes les réponses en 200. Un message `unknown user` en 200 après une suppression est normal.

**Après les essais** : annuler les abonnements de test restants dans Stripe et retirer les invitations créées pour A et B.

## 6. Faut-il attendre 24 h sur TEST ?

**Non, en général.** L'attente protège contre une ancienne page de paiement encore ouverte. Créée par l'ancien code, elle peut ne pas être liée à un client Stripe : les nouvelles fonctions ne la voient donc pas. Elle expire 24 h après sa création.

| Situation | Attente |
|---|---|
| TEST, clé de test confirmée, et personne n'a ouvert de page de paiement depuis 24 h | **Aucune** |
| TEST, une ancienne page est peut-être ouverte | Aucune non plus : fermer l'onglet et ne pas payer dessus. Au pire, un double abonnement **fictif** et une ligne `ALERTE` |
| TEST, la clé est réelle ou inconnue | Arrêt : corriger la clé d'abord |
| Production, si l'ancien code y a déjà ouvert de vrais paiements | **24 h obligatoires** entre les étapes 1 et 2 |
| Production, si C1 et C2 sont en place avant le premier paiement | Aucune |

## 7. Conditions avant la production

- Tous les essais de la partie 5 réussis, et C2 en place avant le premier vrai paiement.
- Nouvelles clés, nouveaux prix, nouveau webhook et nouveau portail en mode réel.
- Aucun identifiant de client de test dans la base de production.
- Durée de conservation des données chez Stripe validée et écrite dans la page de confidentialité (I5).

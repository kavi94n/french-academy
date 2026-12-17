# Plan de réparation des migrations (projet TEST)

**Plan terminé.** Les étapes 0 à 5 ont été exécutées sur TEST, toutes avec le résultat attendu à la fin. Les 16 migrations sont alignées et le schéma est identique aux fichiers (243 éléments, 0 différence). Aucun retour en arrière n'a été nécessaire.

À l'étape 5, les deux scripts de test ont d'abord été refusés (`beta_invite_required`) : l'inscription sur invitation est activée sur TEST. Ils invitent maintenant leurs adresses fictives dans la même transaction, annulée par le `ROLLBACK`. Le réglage n'a pas été changé.

La sauvegarde `C:\sauvegardes-french-academy\avant-reparation` contient des données personnelles : à supprimer quand vous n'en avez plus besoin.

Le reste du document est le plan d'origine, écrit le 17 décembre 2026. Projet concerné : `french-academy-test` (`pheosjvetkelgtaprlyh`) uniquement.

## 1. Ce que la comparaison montre

Lecture seule de TEST, le 17 décembre 2026.

**Les six fichiers locaux et le SQL appliqué sont identiques.** La seule différence est dans les commentaires (`-- …`), raccourcis ou retirés sur TEST.

| Fichier local | Numéro sur TEST | Taille comparée (sans commentaires ni espaces) | Résultat |
|---|---|---|---|
| `20261130000000_review_items` | `20261128232138` | 4 726 caractères | identique |
| `20261201000000_error_reports` | `20261129092532` | 2 438 | identique |
| `20261202000000_formules_lancement` | `20261130215607` | 1 328 | identique |
| `20261203000000_minutes_ia` | `20261201202202` | 166 | identique |
| `20261216000000_phrase_series` | `20261216220037` | 3 782 | identique |
| `20261217000000_vocab_progress` | `20261216222356` | 5 384 | identique |

**Le schéma réel est lui aussi identique.** J'ai comparé les tables, colonnes, contraintes, index, règles RLS, droits, fonctions, déclencheurs et formules : 222 éléments de chaque côté, 0 différence (hors `writing_submissions`, pas encore appliquée).

Deux remarques :

- Dans l'historique de TEST, la ligne `20261129000000_assessment_results` contient seulement un commentaire, pas le SQL. Son numéro est correct et le schéma aussi : rien à faire.
- Données présentes sur TEST : 6 comptes, 9 résultats d'évaluation, 15 éléments de carnet, aucune séance de vocabulaire.

**Conclusion :** il faut corriger seulement la liste des numéros. Aucun des six fichiers ne doit être rejoué.

## 2. Ce qu'il ne faut pas faire

- **Ne pas lancer `db push` avant la fin de l'étape 2** (faite). Il sera probablement refusé, et la CLI peut proposer seulement `migration repair --status reverted`. Suivre ce conseil sans l'étape « applied » ferait rejouer les six fichiers.
- Rejouer `phrase_series` échoue (erreur 23514) dès qu'un élève a fait une séance de vocabulaire.
- Ne jamais utiliser `--include-all`.

## 3. Étapes

À lancer depuis `french-academy/`, dans une vraie fenêtre PowerShell (l'étape 4 pose une question). Toutes les commandes passent par les scripts du projet, qui refusent un autre projet que TEST. **Au premier résultat différent de « Attendu » : arrêter.**

### Étape 0 — Contrôle de départ (lecture seule)

```powershell
git status --short
npm run test:db
npm run db:list
node scripts/compare-schema.mjs --without=20261217010000
```

Attendu : tests réussis ; `db:list` montre les six numéros décalés du tableau, et `20261217010000` seulement en local ; `222 éléments locaux, 222 sur TEST, 0 différence(s)`.

### Étape 1 — Sauvegarde (lecture seule sur TEST)

Le dossier doit être hors du dépôt, et son chemin ne doit contenir **aucun espace**.

```powershell
node scripts/backup-test.mjs C:\sauvegardes-french-academy\avant-reparation
Get-ChildItem C:\sauvegardes-french-academy\avant-reparation
```

Attendu : `15 migrations`, et trois fichiers non vides :

- `historique.json` : l'historique complet ;
- `retour-historique.sql` : le retour en arrière, prêt à l'emploi ;
- `donnees-public.json` : les données des élèves, hors mots de passe. **Données personnelles : ne pas partager, supprimer quand tout est validé.**

Limite : les comptes de connexion (`auth.users`) ne sont pas copiés. Les étapes suivantes n'y touchent pas. Une sauvegarde complète demande `pg_dump` ou Docker, absents de cet ordinateur, ou une sauvegarde du tableau de bord Supabase si votre offre en propose.

### Étape 2 — Aligner l'historique

Ces deux commandes modifient seulement la liste `supabase_migrations.schema_migrations`. Aucun fichier de migration n'est rejoué.

**2a. Ajouter les numéros locaux**

```powershell
node scripts/supabase-test.mjs migration repair --linked --status applied 20261130000000 20261201000000 20261202000000 20261203000000 20261216000000 20261217000000
npm run db:list
```

Attendu : les six numéros locaux apparaissent aussi sur TEST ; les six anciens y sont encore.

**2b. Retirer les anciens numéros**

```powershell
node scripts/supabase-test.mjs migration repair --linked --status reverted 20261128232138 20261129092532 20261130215607 20261201202202 20261216220037 20261216222356
npm run db:list
node scripts/compare-schema.mjs --without=20261217010000
```

Attendu : 15 numéros identiques des deux côtés, `20261217010000` seulement en local ; toujours `222`, `222`, `0 différence(s)`.

L'ordre compte : on ajoute avant de retirer. Si la connexion coupe entre les deux, aucun fichier ne risque d'être rejoué.

### Étape 3 — Simulation

```powershell
npm run db:dry-run
```

Attendu : **un seul** fichier annoncé, `20261217010000_writing_submissions.sql`. S'il y en a un autre, arrêter.

### Étape 4 — Appliquer `writing_submissions`

```powershell
npm run db:push:test
```

Lire la liste affichée, puis confirmer seulement si elle contient ce seul fichier. Cette étape crée une nouvelle table et une nouvelle fonction ; elle ne modifie aucune table existante.

### Étape 5 — Vérification finale

```powershell
npm run db:list
node scripts/compare-schema.mjs
node scripts/supabase-test.mjs db query --linked -f supabase/verification/tests-textes-ecrits.sql
node scripts/supabase-test.mjs db query --linked -f supabase/verification/tests-resultats-evaluations.sql
npm run db:dry-run
```

Attendu : 16 numéros identiques ; `0 différence(s)` ; `TOUS LES TESTS DES TEXTES ÉCRITS RÉUSSIS` ; `TOUS LES TESTS DES RÉSULTATS D'ÉVALUATION RÉUSSIS` ; plus rien à envoyer. Les deux scripts de test créent des comptes fictifs dans une transaction, puis annulent tout.

Ensuite, à la main, avec un compte de test : écrire un texte dans l'atelier, se connecter sur un autre navigateur et vérifier qu'il apparaît.

## 4. Retour en arrière

| Problème | Commande | Effet |
|---|---|---|
| Après 2a ou 2b | `node scripts/supabase-test.mjs db query --linked -f C:\sauvegardes-french-academy\avant-reparation\retour-historique.sql` | Remet les 15 lignes d'origine. Aucune donnée d'élève modifiée. |
| À l'étape 4, si la commande échoue | Ne rien relancer. `npm run db:list`, puis `node scripts/compare-schema.mjs --without=20261217010000` | Montre si quelque chose a été créé avant l'erreur. |
| Après l'étape 4 | Les deux commandes ci-dessous | Supprime la table et la fonction, seulement si la table est vide. |

```powershell
node scripts/supabase-test.mjs db query --linked -f supabase/retour/writing_submissions.sql
node scripts/supabase-test.mjs migration repair --linked --status reverted 20261217010000
```

Pour tout annuler : d'abord `writing_submissions`, ensuite l'historique. Vérifier après chaque retour avec `npm run db:list` et `node scripts/compare-schema.mjs --without=20261217010000`.

Si un élève a déjà enregistré un texte, le script de retour s'arrête sans rien supprimer. Le site fonctionne avec ou sans cette table : sans elle, les textes restent dans le navigateur.

## 5. Ce qui a été répété en local

`npm run test:db` rejoue ce plan dans PostgreSQL en mémoire, avec un historique décalé comme celui de TEST : réparation, retour de l'historique, application de `writing_submissions`, script de vérification, puis suppression. À chaque étape, les données restent identiques et l'état de départ est retrouvé.

Cette répétition **imite** l'effet de `migration repair` ; elle ne lance pas la vraie commande. D'où la sauvegarde et les contrôles après chaque étape.

## 6. Pour éviter que cela recommence

Toujours appliquer une migration avec `npm run db:dry-run`, puis `npm run db:push:test`. Les six numéros décalés contiennent l'heure d'application au lieu du numéro du fichier, ce qui arrive quand une migration est appliquée avec un autre outil.

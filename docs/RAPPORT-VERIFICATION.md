# Rapport de vérification de French Academy

Date : 17 décembre 2026. Vérification en lecture seule : aucun code modifié, aucun commit, aucun déploiement, aucun `db push`. Ce rapport est le seul fichier écrit dans le projet ; `npm run test:all` a aussi reconstruit `dist/`, qui est ignoré par Git.

## Suivi des corrections (17 décembre 2026)

Les sections suivantes décrivent l'état **au moment de la vérification**. Depuis :

| Point | État |
|---|---|
| I7 — Git | Fait en local. Aucune copie hors de l'ordinateur. |
| C1 — double abonnement | Corrigé dans le code (commit `4ee55cf`), avec M6 et le double clic de la section 6. **Pas déployé : TEST utilise encore l'ancien code.** |
| I4 — tests de base | **Réglé** : toutes les migrations sont testées, et un test échoue si l'une est oubliée. |
| I2 — historique des migrations | **Réglé sur TEST** : 16 numéros alignés, schéma identique aux fichiers (`docs/PLAN-REPARATION-MIGRATIONS.md`). |
| I3 — textes écrits | **Réglé sur TEST** : `writing_submissions` appliquée et testée. |
| **C2 — suppression de compte** | Corrigé et testé en local, **pas déployé. Obligatoire avant tout vrai paiement** (voir ci-dessous). |

### À faire plus tard : outils de test

- **Cinq scripts de `supabase/verification/` échouaient quand l'inscription sur invitation est activée**, comme sur TEST (essai en local). Ce ne sont pas des défauts du site :
  - comptes fictifs refusés, il faut inviter leurs adresses dans la transaction : `tests-abonnements.sql`, `tests-fonctionnels-test.sql`, `tests-offre-lancement.sql` (`tests-suppression-compte.sql` est adapté avec C2, mais demande sa migration) ;
  - le script exige que le réglage soit désactivé au départ : `tests-beta-invites.sql`.
- **Nettoyage de TEST** : 4 comptes fictifs (`e2e-a-mx0ayv24`, `e2e-b-mx0ayv24`, `e2e-a-mxktch34`, `e2e-b-mxktch34`) et 2 invitations fictives (`e2e-a-mxku8qpc`, `e2e-b-mxku8qpc`), toutes en `@test.invalid`. Probablement des restes de tests navigateur du 28 novembre et du 12 décembre. Rien n'a été supprimé ; à faire avec l'accord du responsable.

### C2. Obligatoire avant tout vrai paiement : vérifier Stripe avant de supprimer un compte

- **Problème** : `delete_my_account()` lit seulement la base, qui ne peut pas interroger Stripe. Un compte peut donc être supprimé alors que Stripe continue de facturer, dans deux cas :
  1. l'élève paie, puis supprime son compte avant l'arrivée du webhook ;
  2. l'abonnement est `unpaid`, `paused` ou `incomplete` : la base le note « expiré » et accepte la suppression.
- **Déjà couvert** : deux abonnements connus, dont un seul est résilié. La suppression est refusée.
- **Correction (en local)** :
  1. la fonction Edge `delete-account` vérifie le mot de passe, ferme les pages de paiement, relit tous les abonnements de l'élève chez Stripe, et refuse la suppression si l'un d'eux peut encore être facturé ou si Stripe ne répond pas ;
  2. la migration `20261218000000_server_account_deletion.sql` retire aux élèves le droit d'appeler directement `delete_my_account()` (retour : `supabase/retour/server_account_deletion.sql`).

**Ordre de déploiement** (chaque étape avec l'accord du responsable ; commandes et essais dans `docs/PLAN-DEPLOIEMENT-TEST.md`) :

| Étape | Action | Suppression du compte pendant cette étape |
|---|---|---|
| 1 | Déployer `stripe-webhook`, `stripe-portal`, `stripe-checkout` (corrections C1), puis attendre 24 h | Ancien système, toujours disponible |
| 2 | Déployer `delete-account` | Ancien système, toujours disponible |
| 3 | Publier le site, puis supprimer un compte de test | Nouveau système ; une ancienne page encore ouverte utilise l'ancien |
| 4 | Migration : `npm run db:dry-run`, puis `npm run db:push:test` | Nouveau système seulement ; une ancienne page reçoit un refus, sans rien supprimer |

- Les 24 h de l'étape 1 (inutiles sur TEST avec une clé de test, obligatoires si de vrais paiements ont été ouverts avec l'ancien code) : les anciennes pages de paiement n'étaient pas liées à un client Stripe, donc `delete-account` ne peut pas les retrouver. Elles expirent en 24 h au plus.
- Si l'étape 3 passe avant l'étape 2, la suppression échoue sans rien effacer. Si l'étape 4 passe avant l'étape 3, les élèves ne peuvent plus supprimer leur compte.
- Retour en arrière, dans l'ordre inverse : droits d'abord, puis ancien site. À éviter dès que de vrais paiements existent.

**Ce qui reste chez Stripe** : le client (adresse e-mail, identifiant de l'élève), le nom et l'adresse de facturation s'ils ont été saisis, le moyen de paiement (4 derniers chiffres, jamais le numéro complet sur le site), les abonnements, paiements et factures. Les pièces comptables doivent en général être gardées plusieurs années. La durée, et l'effacement du reste, sont à valider avec un comptable ou un juriste, puis à écrire dans la page de confidentialité (I5).

**Limites connues**

- Un retard de paiement (`past_due`, `unpaid`) bloque la suppression, même si l'abonnement est résilié : Stripe peut encore réessayer la carte. L'élève doit payer, ou attendre la fin. Règle acceptée par le responsable le 17/12/2026.
- Un achat commencé mais non terminé (`incomplete`) bloque jusqu'à environ 24 h.
- Après une suppression, un élève dont l'abonnement finit plus tard pourrait le réactiver par le lien du portail Stripe. Le webhook écrit alors une alerte.
- La limite d'essais du mot de passe est celle de Supabase. Les demandes viennent du serveur : beaucoup d'essais en peu de temps peuvent gêner d'autres élèves quelques minutes.
- Si un captcha est activé un jour sur la connexion, `delete-account` devra l'envoyer aussi.

- **Règle** : ne pas activer de clé Stripe réelle tant que C2 n'est pas corrigé, testé et déployé.

## 1. En bref

- **Tests : tout passe.** `npm audit` ne trouve aucune vulnérabilité connue.
- **Accès aux données : solide.** Aucun élève n'a pu lire ou modifier les données d'un autre dans mes essais.
- **Aucun secret trouvé** dans le code, l'historique Git ou le site construit.
- **1 problème critique** : un élève peut payer deux abonnements en même temps. À corriger avant tout vrai paiement.
- **7 problèmes importants** et 12 mineurs.

Les niveaux de preuve utilisés :

- **Prouvé par essai** : j'ai exécuté le code et vu le résultat.
- **Prouvé par lecture** : le code montre le défaut sans ambiguïté, mais je ne l'ai pas exécuté.
- **Possible** : section 6, à confirmer.

## 2. Résultats des commandes

| Commande | Code de sortie | Résultat |
|---|---|---|
| `npm run test:all` | 0 | Réussi en entier |
| — garde-fous (`test:guards`) | 0 | 10 réussis sur 10 |
| — `lint` et `check:content` | 0 | Aucune erreur |
| — composants (`npm test`) | 0 | 3 657 réussis sur 3 657, dans 98 fichiers |
| — sécurité (`test:security`) | 0 | 26 réussis sur 26 |
| — fonctions (`test:functions`) | 0 | 31 réussis sur 31 |
| — base de données (`test:db`) | 0 | 99 réussis sur 99 |
| — construction du site | 0 | Réussie, 8 577 fichiers (limite Cloudflare indiquée par le script : 20 000) |
| `npm audit` | 0 | `found 0 vulnerabilities` |

Aucun échec, aucun test ignoré. Ces tests ne couvrent pas les défauts décrits plus bas. Les tests navigateur (`npm run test:e2e`) ne font pas partie de `test:all` et n'ont pas été lancés. L'ancien journal `e2e-full.log` montre 45 réussites, 1 échec (`e2e/03-lessons.spec.js:8`, affichage des 209 leçons), 3 ignorés et 3 non lancés ; je ne sais pas si cet échec existe encore.

## 3. Problème critique

### C1. Un élève peut payer deux abonnements à la fois

- **Fichiers** : `src/pages/Subscription.jsx:152`, `supabase/functions/stripe-checkout/index.ts:52-70`, `supabase/functions/stripe-webhook/index.ts:60`
- **Preuve (lecture)** : un élève « Standard » voit toujours le bouton d'achat « Premium ». `stripe-checkout` lit seulement le numéro de client et crée un nouvel abonnement, sans vérifier s'il en existe déjà un.
- **Preuve (essai)** : j'ai donné à la vraie fonction `subscriptionRowFromEvent` la suite « Standard actif, Premium actif, Standard annulé ». Comme la base garde une seule ligne par élève, la ligne finale est `standard / canceled`, alors que Premium est toujours payé.
- **Risque pour l'élève** : il paie deux fois, puis perd son accès en annulant l'ancien abonnement.
- **Risque pour vous** : remboursements, litiges bancaires. `delete_my_account()` ne vérifie que l'abonnement enregistré : l'autre continuerait d'être facturé après la suppression du compte.
- **Correction** :
  1. `stripe-checkout` refuse (409) si un abonnement payant est actif, et la page envoie vers le portail Stripe pour changer de formule.
  2. `stripe-webhook` ignore la fin d'un abonnement qui n'est pas celui enregistré.
  3. Ajouter un test pour chaque cas.
- **Remarque** : le bouton de paiement est activé dans la configuration de TEST et les trois fonctions Stripe y sont déployées. Je n'ai pas vérifié si la clé Stripe est une clé d'essai ou réelle.

## 4. Problèmes importants

### I1. La voix de Claire n'a aucune limite d'utilisation

- **Fichier** : `supabase/functions/claire-voice/index.ts:42-70`
- **Preuve (lecture)** : la fonction vérifie la connexion, la formule et la longueur du texte (600 + 900 caractères), mais ne compte rien. Un élève qui a épuisé ses messages du jour peut continuer à l'appeler. Elle est active sur TEST.
- **Risque pour vous** : facture Azure sans plafond par élève, si la ressource est payante. Si c'est la ressource gratuite F0 (500 000 caractères par mois selon `CLAUDE.md`), un seul compte peut épuiser le mois.
- **Risque pour l'élève** : la voix Azure disparaît pour tous ; la voix du navigateur prend le relais.
- **Correction** : compter les caractères par élève et par jour avant l'appel à Azure. La spec `.kiro/specs/claire-voice-daily-limit` est déjà ouverte.

### I2. L'historique des migrations de TEST ne correspond plus aux fichiers

- **Fichiers** : `supabase/migrations/20261130000000_review_items.sql` et les cinq suivants jusqu'à `20261217000000_vocab_progress.sql`
- **Preuve (essai, lecture du projet TEST)** : six migrations portent un autre numéro sur TEST.

| Fichier local | Numéro sur TEST |
|---|---|
| `20261130000000_review_items` | `20261128232138` |
| `20261201000000_error_reports` | `20261129092532` |
| `20261202000000_formules_lancement` | `20261130215607` |
| `20261203000000_minutes_ia` | `20261201202202` |
| `20261216000000_phrase_series` | `20261216220037` |
| `20261217000000_vocab_progress` | `20261216222356` |

- **Preuve (essai local)** : rejouer ces fichiers échoue à `phrase_series` (erreur 23514) dès qu'un élève a fait une séance de vocabulaire, car cette migration retire le type `vocab_session`.
- **Risque pour vous** : un futur `db push` sera probablement refusé, ou s'arrêtera au milieu.
- **Correction** : aligner l'historique avec `supabase migration repair` sur TEST, après sauvegarde, puis contrôler avec `npm run db:dry-run`.

### I3. L'atelier d'écriture n'enregistre rien dans le compte sur TEST

- **Fichiers** : `supabase/migrations/20261217010000_writing_submissions.sql`, `src/lib/writing.js:83-98`
- **Preuve (essai)** : cette migration est absente de la liste des migrations de TEST.
- **Preuve (lecture)** : sans la table, le texte est gardé seulement dans le navigateur.
- **Risque pour l'élève** : il perd ses textes s'il change d'appareil ou vide son navigateur.
- **Correction** : régler I2, puis appliquer cette migration sur TEST.

### I4. Les tests de base vérifient une ancienne version d'une fonction importante

- **Fichier** : `scripts/test-db.mjs:38`
- **Preuve (lecture)** : `LATER_NAMES` oublie cinq migrations. Deux d'entre elles, `phrase_series` et `vocab_progress`, remplacent `save_assessment_result()`. Les tests valident donc la version du 29 novembre, pas celle qui tourne.
- **Risque pour vous** : une erreur dans la version actuelle passerait avec des tests verts.
- **Correction** : ajouter les cinq migrations et leurs tests (voir la section 7).

### I5. La page de confidentialité est incomplète

- **Fichiers** : `src/pages/Privacy.jsx:15-34`, `src/data/legal.js:4-18`
- **Preuve (lecture)** : Microsoft Azure n'est pas cité, alors que les réponses de Claire lui sont envoyées et peuvent contenir le prénom de l'élève. Le carnet d'erreurs, les signalements, le vocabulaire, les résultats d'évaluation et les textes écrits ne sont pas listés. L'éditeur, l'adresse et le contact sont vides (`null`).
- **Risque pour vous** : non-respect du RGPD et des mentions légales obligatoires en cas d'ouverture au public.
- **Correction** : compléter la page et `legal.js`, puis faire valider par un juriste.

### I6. « Se déconnecter » peut échouer sans le dire

- **Fichier** : `src/context/AuthProvider.jsx:96-99`
- **Preuve (lecture)** : `signOut()` ignore l'erreur renvoyée. Dans la version installée de la bibliothèque Supabase, une panne réseau ou serveur pendant une déconnexion globale **garde la session** sur l'appareil.
- **Risque pour l'élève** : sur un ordinateur partagé, son compte reste ouvert.
- **Correction** : en cas d'erreur, appeler `signOut({ scope: 'local' })`, qui ne dépend pas du réseau.

### I7. Une grande partie du travail n'est pas dans Git

- **Preuve (essai)** : `git status` montre 125 fichiers modifiés et 214 entrées non suivies (dossiers comptés une seule fois), dont `src/data/exams/`, `src/data/skills/` et 8 des 16 migrations. Aucun dépôt distant n’est configuré (`git remote` est vide).
- **Risque pour vous** : une panne de disque ou une mauvaise commande efface ce travail, et aucun retour en arrière n'est possible.
- **Correction** : faire des commits par sujet, puis les envoyer vers un dépôt privé.

## 5. Problèmes mineurs

| N° | Problème | Fichier et ligne | Preuve | Risque | Correction |
|---|---|---|---|---|---|
| M1 | Claire parle après que l'élève a quitté la page | `src/pages/Tutor.jsx:195-196` | Essai : page fermée pendant la réflexion, la réponse est quand même dite | Voix surprise, caractères Azure gaspillés | Ignorer une réponse arrivée après la fermeture ou l'arrêt |
| M2 | Une ancienne réponse apparaît dans une nouvelle conversation | `src/pages/Tutor.jsx:253-259` | Essai : « nouvelle conversation » reste cliquable pendant l'envoi, puis l'ancienne réponse s'affiche | Conversation incohérente | Numéroter les conversations, ou bloquer le bouton pendant l'envoi |
| M3 | Un message est compté même si l'IA échoue | `supabase/functions/ai-tutor/index.ts:83, 121` | Lecture : comptage avant l'appel, jamais rendu | L'élève en essai n'a que 5 messages | Rendre le message si l'échec vient du service |
| M4 | L'essai gratuit se rouvre après suppression du compte | `20261125000000_subscriptions.sql:249`, `20261202000000_formules_lancement.sql:55` | Essai : compte supprimé, nouvelle inscription, nouvel essai | Essais répétés, coût IA et voix | Garder une empreinte de l'adresse déjà utilisée (à valider côté RGPD) |
| M5 | Après paiement, les droits sont relus une seule fois | `src/pages/Subscription.jsx:95-97` | Lecture | Si Stripe répond plus tard, l'élève croit que son paiement a échoué | Relire toutes les 2 s pendant 30 s |
| M6 | Le webhook renvoie une erreur 500 pour un compte supprimé | `supabase/functions/stripe-webhook/index.ts:60-64` | Essai : erreur 23503 en base ; lecture : elle devient 500 | Stripe réessaie pour rien, fausses alertes | Répondre 200 pour l'erreur 23503 |
| M7 | Le sujet de la leçon est perdu après connexion | `src/components/ProtectedRoute.jsx:36` | Lecture : seul le chemin est gardé, pas `?niveau=…&sujet=…` | L'élève arrive chez Claire sans son sujet | Garder aussi `location.search` |
| M8 | L'export des données peut être incomplet | `src/lib/account.js:56, 70` | Lecture : une erreur sur les textes écrits donne une liste vide, sans alerte | Export RGPD faux | Signaler l'erreur, sauf si la table n'existe pas |
| M9 | Mot de passe : 6 caractères acceptés, message d'erreur qui en demande 8 | `src/pages/Signup.jsx:186`, `src/lib/auth-errors.js:11` | Lecture ; Supabase signale aussi que la protection contre les mots de passe volés est désactivée | Comptes plus faciles à deviner, message confus | Choisir 8 partout et l'activer aussi dans Supabase |
| M10 | Des détails de score vides sont acceptés | `20261216000000_phrase_series.sql:40`, `20261129000000_assessment_results.sql:81` | Essai : `{"article":{}}` et `{"co":{}}` sont enregistrés comme « réussi » ; un résultat `B2` avec une série `a1` aussi | L'élève ne fausse que ses propres résultats | Refuser si `score` ou `total` manque ; comparer niveau et référence |
| M11 | Bibliothèque Anthropic sans version fixe | `supabase/functions/ai-tutor/index.ts:8` | Lecture | Un redéploiement peut changer de version et casser Claire | Fixer la version |
| M12 | Ancienne fonction encore ouverte aux élèves | `20261122000000_hardening.sql:150` (`increment_tutor_usage`) | Lecture et conseil Supabase : plus appelée par le site | Faible : l'élève ne peut qu'augmenter son propre compteur | Retirer le droit d'exécution |

## 6. Possible, mais non prouvé

- **Export tronqué** : l'API Supabase limite souvent une lecture à 1 000 lignes (valeur de `supabase/config.toml`). Le carnet accepte 3 000 éléments et le vocabulaire 6 000. Je n'ai pas vérifié le réglage réel de TEST.
- **Paiement en retard** : `past_due` garde l'accès jusqu'à la fin de période. Si Stripe a déjà avancé cette date, l'élève pourrait garder l'accès longtemps sans payer. À tester avec Stripe en mode test.
- **Double clic sur « payer »** : chaque demande a une clé différente (`crypto.randomUUID()`), donc deux sessions de paiement sont possibles.
- **Adresse déjà inscrite** : selon les réglages Supabase, l'inscription peut afficher « vérifiez votre e-mail » alors qu'aucun e-mail n'arrive.

## 7. Sécurité et migrations : ce qui est bon

J'ai appliqué les 16 migrations, dans l'ordre, dans une base PostgreSQL locale en mémoire, avec les droits par défaut de Supabase reproduits par `scripts/test-db.mjs`.

**Base de données (prouvé par essai)**

- La RLS est active sur les 12 tables.
- 21 des 22 fonctions sont `security definer`, toutes avec un `search_path` vide. La 22e, `touch_updated_at`, n'en a pas besoin et personne ne peut l'appeler directement.
- Un visiteur peut seulement lire les formules actives et appeler `launch_offer()`. C'est voulu, même si Supabase le signale.

**Les cinq migrations absentes des tests**

| Table | L'élève B voit les données de A | Écriture directe | Visiteur | Limite testée | Suppression du compte |
|---|---|---|---|---|---|
| `review_items` | Non | Refusée | Refusé | 3 000 éléments | Tout est effacé |
| `error_reports` | Non | Refusée | Refusé | 20 par 24 h | Tout est effacé |
| `vocab_progress` | Non | Refusée | Refusé | 6 000 mots | Tout est effacé |
| `writing_submissions` | Non | Refusée | Refusé | 30 par jour | Tout est effacé |
| `phrase_series` (dans `assessment_results`) | Non | Refusée | Refusé | Limite de 100 par jour lue, non testée | Tout est effacé |

Seuls défauts trouvés dans ces migrations : M10 et le problème de relance décrit en I2.

**Fonctions Edge (prouvé par lecture)**

| Fonction | Connexion | Origine limitée | Validation | Quota |
|---|---|---|---|---|
| `ai-tutor` | Oui | Oui | Oui | Oui |
| `claire-voice` | Oui | Oui | Oui | **Non (I1)** |
| `stripe-checkout` | Oui | Oui | Formule vérifiée | Aucun, et double achat possible (C1) |
| `stripe-portal` | Oui | Oui | Aucune donnée reçue | Aucun |
| `stripe-webhook` | Signature Stripe | Sans objet | Signature et date | Sans objet |

Les cinq sont déployées sur TEST. La vérification du jeton y est active partout, sauf pour `stripe-webhook`, ce qui est normal.

**Secrets** : aucune clé secrète trouvée dans les fichiers, l'historique Git ou `dist/`. Seul `.env.example` est suivi par Git. La recherche porte sur les formats connus (Supabase, Anthropic, Stripe) ; une clé Azure n'a pas de format reconnaissable.

**CSP** (`public/_headers:6`) : bonne base. Scripts limités au site, aucun cadre externe, pas d'objet. Deux améliorations facultatives : remplacer `https://*.supabase.co` par l'adresse exacte du projet, et retirer `'unsafe-inline'` des styles si possible.

**Leçons, progression et connexion** : je n'ai pas trouvé d'autre défaut en lisant ces parties. Le meilleur score est bien protégé par le serveur.

## 8. Documentation qui ne correspond plus au code

**README.md**

| Ligne | Ce qui est écrit | Réalité |
|---|---|---|
| 7 | L'IA utilise `claude-opus-5-5` | Haiku 5.5 par défaut |
| 13 | Copier vers `.env.local` | Les réglages sont dans `env/` ; `.env.local` est bloqué |
| 19-21 | Une seule migration, `db push` direct | 16 migrations ; commande protégée `npm run db:push:test` |
| 35 | `TUTOR_DAILY_LIMIT`, 50 messages par défaut | Cette variable n'est plus lue ; la limite vient de la formule |
| 44 | `npm run build` pour le site public | Construction en mode TEST uniquement |
| 48 et suivantes | 10 adresses de pages | Il manque notamment `/abonnement`, `/profil`, `/revision`, `/carnet`, `/test-niveau` et les examens blancs |

**CLAUDE.md**

| Ligne | Ce qui est écrit | Réalité |
|---|---|---|
| 18, 20, 31, 37 | `.env.local` et construction de production | Mode TEST et dossier `env/` |
| 34 | `npx supabase db push` | `npm run db:push:test` |
| 44 | Trois pages protégées | Aussi `/revision` et `/carnet` |
| 48-49 | `free` = A1 + 3 messages, premier mois gratuit | `free` est vide ; essai de 24 h ; formules Cours, Standard et Premium |
| 51 | Les visiteurs ont accès à A1 | Aucun niveau sans compte (hors bêta publique ou offre de lancement) |
| 53 | Aucune fonction déployée, liste de quatre | Cinq fonctions déployées sur TEST ; `claire-voice` manque |
| 91 | Chaque migration est dans `LATER_NAMES` | Cinq manquent |
| 96 | Format `FR / FIX / TA` | Il y a aussi `SAY` et `ASK` |

Non décrits dans `CLAUDE.md` : le carnet de révision, les signalements, les séries de phrases, le vocabulaire, l'atelier d'écriture et les modes `check` et `write` de `ai-tutor`. Le commentaire de `src/hooks/useLevelAccess.js:6` parle aussi encore d'un accès A1 gratuit.

## 9. Ce que je n'ai pas pu vérifier

- Les tests navigateur, un vrai téléphone, un vrai micro et la qualité du son.
- Un vrai paiement Stripe, le portail client et le type de clé Stripe utilisé.
- Si le code déployé sur TEST est identique aux fichiers locaux.
- Les valeurs des secrets Supabase (dont `ALLOWED_ORIGINS`), les réglages de connexion et les journaux.
- Le contenu des fichiers `env/` : j'ai seulement lu le nom des réglages de `.env.test.local` et si trois options étaient activées.
- Le site en ligne et ses en-têtes réels.
- La justesse du tamoul et du français : un professeur doit les relire.

## 10. தமிழ்ச் சுருக்கம்

- எல்லாத் தானியங்கிச் சோதனைகளும் வெற்றி பெற்றன. `npm audit` எந்தப் பாதுகாப்புக் குறைபாட்டையும் காணவில்லை.
- ஒரு மாணவர் மற்றொரு மாணவரின் தரவைப் பார்க்கவோ மாற்றவோ முடியவில்லை. ரகசியச் சாவி எதுவும் வெளியாகவில்லை.
- **மிக முக்கியமான சிக்கல்:** ஒரு மாணவர் ஒரே நேரத்தில் இரண்டு சந்தாக்களுக்குப் பணம் செலுத்த முடியும். உண்மையான கட்டணத்தைத் தொடங்கும் முன் இதைச் சரிசெய்ய வேண்டும்.
- Claire-இன் குரலுக்குத் தினசரி வரம்பு இல்லை.
- தனியுரிமைப் பக்கத்தில் Microsoft Azure குறிப்பிடப்படவில்லை.
- நிறைய வேலை இன்னும் Git-இல் சேமிக்கப்படவில்லை.
- உண்மையான கட்டணம், கைபேசி, மைக்ரோஃபோன் ஆகியவை சோதிக்கப்படவில்லை.

## 11. Les 5 corrections à faire en premier

1. **Sauvegarder le travail dans Git (I7)** : les autres corrections seront alors sans danger.
2. **Empêcher le double abonnement (C1)** : bloquer le second achat et corriger le webhook.
3. **Limiter la voix de Claire (I1)** : compter les caractères par élève et par jour.
4. **Réparer les migrations et leurs tests (I2, I3, I4)** : aligner l'historique de TEST, appliquer `writing_submissions`, compléter `test-db.mjs`.
5. **Corriger la déconnexion (I6)** : toujours fermer la session sur l'appareil.

Avant toute ouverture au public, il faudra aussi compléter la page de confidentialité (I5). Elle demande vos informations et l'avis d'un juriste.

L'avancement est noté au début du rapport (« Suivi des corrections »).

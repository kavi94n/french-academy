# French Academy — rapport final de validation

Mis à jour le 22/11/2026, après la phase finale (protections, protocoles, audits).

**Environnement :**
- Windows 11, Chrome 157 et Edge 158 installés, Node 24.22 ;
- projet Supabase **TEST** `pheosjvetkelgtaprlyh` (eu-west-1, PostgreSQL 17.12).

**Légende :**
- **PASS** : exécuté, réussi ;
- **FAIL** : exécuté, échoué ;
- **BLOCKED** : impossible sans service payant, accès externe, appareil réel ou spécialiste ;
- **NOT TESTED** : pas exécuté.

« Simulé » signifie que le serveur ou le moteur a été remplacé par une imitation ; tout le reste est réel.

**Engagements respectés :**
- aucun déploiement public, aucune dépense, aucune clé secrète, aucune requête vers une API payante ;
- aucune action sur `zisamvztsswesfwgamjv` ni `ckeqlgfpqgyerwgusslt` ;
- `.env.local` jamais modifié et, depuis cette phase, **jamais ouvert** par les builds et les tests (section 2).

## 1. Synthèse (résultats exacts du dernier passage)

| Domaine | Résultat |
|---|---|
| Garde-fous (`npm run test:guards`) | PASS 10/10 |
| Tests de composants (Vitest) | PASS 336/336 |
| Contrôles de sécurité statiques | PASS 26/26 |
| Fonctions Edge (modules purs) et formule de coût | PASS 20/20 |
| Base de données (PGlite) | PASS 80/80 |
| Lint, contrôle du contenu, build (mode test) | PASS |
| Navigateur réel (`npm run test:e2e`) | PASS : 40 réussis, 0 échec, 3 ignorés volontairement (8,7 min) — `docs/preuves/e2e-navigateur-final.txt` |
| CSP sur le build de production | PASS, avec contrôle négatif — `docs/preuves/csp-production.txt` |
| 209 leçons en navigateur | PASS : 0 anomalie, 0 relance — `docs/preuves/lecons-209.json` |
| Base TEST après les tests | vide : 0 compte, 0 session, 0 ligne (vérifié en lecture seule) |
| Synthèse vocale française | PASS (mesure réelle) |
| Synthèse tamoule, reconnaissance vocale réelle | BLOCKED (protocole humain prêt, section 4) |
| E-mails de confirmation et de récupération | BLOCKED (pas de SMTP ; scénarios et modèles prêts, section 5) |
| Tuteur IA réel, paiement Stripe | BLOCKED volontairement (payants, désactivés) |
| Verdict | **PRÊT SOUS CONDITIONS**, sans ouverture au public (section 13) |

Les 3 tests ignorés sont attendus : la mesure des cibles tactiles concerne le téléphone seulement (ignorée sur tablette et ordinateur), et le test CSP de la suite générale est exécuté à part, sur le build de production.

## 2. Protections de l'environnement (nouveau)

| Protection | Mise en œuvre | Preuve |
|---|---|---|
| `.env.local` jamais ouvert | `config/env-local-guard.js`, chargé en premier par `vite.config.js`, `playwright.config.js` et les scripts. Il intercepte lecture, ouverture, copie et `stat` (variantes synchrones, rappels, promesses, `.native`) **avant** le système de fichiers. | `test:guards` : 12 tentatives sur `.env.local` interceptées, sans aucune copie ; Vite résout la configuration sans toucher au fichier racine |
| Variables lues seulement dans `env/` | `envDir: 'env'` ; `env/.env.test.local` (ignoré par Git) | `test:guards` : `envDir = env`, URL TEST chargée |
| Seul le mode test | `dev`, `build` et `preview` passent en `--mode test` ; tout autre mode est refusé | `vite build --mode production` et `vite build` refusés : « ARRÊT (garde-fou French Academy) : mode « production » refusé. » |
| Seul le projet `pheosjvetkelgtaprlyh` | `config/allowed-project.js` (config, scripts, e2e) ; contrôle à l'exécution dans `src/supabase.js` | les URL d'AI Acadamy, de `ckeqlgfpqgyerwgusslt` ou d'un autre projet sont refusées, ainsi qu'une clé `sb_secret_` ou JWT |
| CLI Supabase | `scripts/supabase-test.mjs` (`npm run db:list`, `db:dry-run`, `db:push:test`) : projet lié TEST, pas de `--project-ref`, `--db-url` ni `--yes` ; `link`, `functions deploy` et `secrets set` réservés | `npm run db:list` réel sur TEST ; `--project-ref zisamvztsswesfwgamjv` refusé |
| Bundle | le build ne contient que `https://pheosjvetkelgtaprlyh.supabase.co` | recherche des deux références interdites dans `dist/` : aucune |

**Problème corrigé :** un ancien dossier `dist/`, issu de builds antérieurs à ces protections, contenait l'URL du projet de production. Il a été supprimé et reconstruit en mode test.

**Conséquence :** la construction d'une version de production est **désormais impossible** sans modification volontaire. Elle exigera une décision du responsable et un nouveau garde-fou dédié.

## 3. Navigateur, ordinateur et mobile (réel)

Comptes fictifs confirmés créés par `scripts/e2e-seed.mjs` (mots de passe aléatoires, hors du dépôt), supprimés à la fin par l'interface (projet `cleanup`, exécuté en dernier).

| Test | Écrans | Résultat |
|---|---|---|
| Connexion, tableau de bord, essai (30–31 j), session conservée, déconnexion vers l'accueil, page protégée ensuite | ordinateur 1280×800, téléphone Pixel 7 | PASS |
| Mot de passe faux (réponse réelle de Supabase), message tamoul | ordinateur, téléphone | PASS |
| Retour à la page demandée après connexion | ordinateur, téléphone | PASS |
| Inscription et mot de passe oublié | ordinateur, téléphone | PASS (**serveur simulé**) |
| Profil enregistré et relu, valeur invalide refusée | ordinateur | PASS |
| Progression : quiz, meilleur score conservé, tableau de bord | ordinateur | PASS |
| Export RGPD limité à ses données | ordinateur | PASS |
| Suppression : mauvais mot de passe refusé ; refus avec abonnement payant actif, puis acceptation après résiliation ; connexion ensuite impossible | ordinateur | PASS |
| Pas de défilement horizontal sur 12 pages (mentions légales comprises) | téléphone, tablette 768 px, ordinateur | PASS |
| Menu mobile, navigation | 3 tailles | PASS |
| Cibles tactiles ≥ 44 px | téléphone | PASS |
| Accessibilité axe (aucune violation grave ou critique, 6 pages) | 3 tailles | PASS |
| Safari, Firefox, appareils physiques | — | NOT TESTED (protocole humain prêt, section 4) |

## 4. Audio français et tamoul

**Mesures réelles** (`docs/preuves/voice-*.json`) :
- **Synthèse française :** PASS. Chrome joue la phrase de 945 à 3 957 ms, Edge de 281 à 3 151 ms, avec 3 voix Windows françaises.
- **Synthèse tamoule :** BLOCKED, faute de voix tamoule installée. Le bouton tamoul est masqué, comme prévu.
- **Reconnaissance vocale :** BLOCKED en navigateur automatisé. Chrome s'arrête sans résultat ; Edge renvoie l'erreur `network`. Dans les deux cas, l'application affiche un message tamoul, après correction d'un bug.

**Protocole humain :** `docs/PROTOCOLE-TESTS-HUMAINS.md`. Il couvre Android, iOS, ordinateur et Firefox, 2 à 3 micros, 9 tests de reconnaissance (V-1 à V-9), 8 tests de synthèse (S-1 à S-8), 10 parcours complets (H-1 à H-10), et les critères pour lever le blocage.

## 5. E-mails de confirmation et de récupération

**BLOCKED sur TEST :** pas de SMTP, et adresses de redirection non configurées.

**Prêt :**
- `docs/SCENARIOS-EMAILS.md` : E-1 (inscription, 8 étapes) et E-2 (récupération, 10 étapes), avec prérequis et vérifications ;
- modèles tamouls `supabase/templates/confirmation.html` et `recovery.html`, déclarés dans `supabase/config.toml` (le fichier est accepté par la CLI) ;
- les écrans sont testés en réel avec un serveur simulé (section 3).

## 6. Les 209 leçons et les exercices

- **Navigateur réel :** 209/209 leçons avec titre, explication complète, au moins 3 types d'exercice et quiz complet, sans erreur de console. Temps moyen : 1,3 s.
- **Générateurs vérifiés sur les 209 leçons (Vitest) :** 208 leçons ont au moins 4 types d'exercice. B2-7 en a 3 : ses connecteurs contiennent des « ... ».
- **Les 6 types manipulés comme un élève** (A1-3), sur ordinateur et téléphone : PASS.

## 7. Tuteur IA : Haiku 5.5 et Opus 5.5 (théorique)

**Sources :**
- `docs/COUTS-TUTEUR.md`, généré par `node scripts/cost-scenarios.mjs` (formule couverte par un test) ;
- aucun appel à l'API ;
- **qualité et latence : NOT TESTED.**

| Volume par message (entrée / sortie) | Opus 5.5 | Haiku 5.5 |
|---|---|---|
| court : 800 / 150 | 0,0062 $ | 0,00015 $ |
| moyen : 1 500 / 300 | 0,012 $ | 0,0003 $ |
| long : 3 600 / 600 | 0,026 $ | 0,00066 $ |
| très long : 6 000 / 1 200 | 0,048 $ | 0,0012 $ |

**Volumes mensuels :**
- **Par élève, au maximum de 30 messages/jour :** 10,80 $ avec Opus 5.5, contre 0,27 $ avec Haiku 5.5.
- **Seuil de rentabilité à 4,99 € :** environ 15 messages/jour avec Opus 5.5, contre plus de 600 avec Haiku 5.5.
- **1 000 élèves actifs** (répartition supposée) : 936 $/mois avec Opus 5.5, contre 23 $ avec Haiku 5.5.

Le modèle se choisit par le secret `TUTOR_MODEL`. Opus 5.5 reste la valeur par défaut, et les replis serveur ne sont envoyés qu'avec lui (couvert par un test).

## 8. Quotas et tarifs (recommandation, rien d'activé)

Détails : `docs/RECOMMANDATION-QUOTAS-TARIFS.md`.

| | Option A (Haiku 5.5, recommandée si l'essai de qualité est concluant) | Option B (Opus 5.5) |
|---|---|---|
| Limite par jour : essai / free / premium | 20 / 3 / 30 | 5 / 0 / 10 |
| Prix premium | 4,99 €/mois (39,99 €/an) | 6,99 €/mois |

**Mesures communes :**
- une formule `trial` distincte : aujourd'hui, l'essai hérite de la limite premium ;
- un plafond de dépense dans la console Anthropic ;
- un CAPTCHA ;
- l'affichage des prix TTC ;
- Stripe d'abord en mode test.

Stripe et le tuteur restent désactivés.

## 9. Quotas du tuteur et isolation (réel, API TEST)

**Tous PASS :**
- 40 requêtes simultanées donnent exactement 30 acceptations, avec des compteurs de 1 à 30 sans doublon ;
- l'ancienne fonction de comptage ne rouvre aucun quota ;
- le compte B n'est jamais affecté par la consommation de A ;
- à la fin de l'essai : formule gratuite, limite 3, tuteur refusé, niveaux A2–B2 verrouillés ;
- toutes les écritures directes sur les compteurs, les abonnements et les formules sont refusées ;
- jeton falsifié : réponse 401.

**Non couvert :** une même personne peut créer plusieurs comptes (atténuations dans la section 8).

## 10. Explications tamoules et notes manquantes

**Audit mécanique** (`docs/AUDIT-TAMOUL.md`) :
- 14 anomalies restantes : des formules de conjugaison en français, acceptables, pour lesquelles une glose est souhaitable ;
- 95 explications avec moins de 50 % de lettres tamoules ;
- **aucune validation linguistique par un natif.**

**Notes manquantes** (`docs/NOTES-TAMOULES-A-REDIGER.md`) :
- 195 leçons (A1 : 49, A2 : 49, B1 : 52, B2 : 45 ; Grammaire 88, Vocabulaire 79, Conjugaison 28) ;
- chaque colonne est **lue** dans les données et le programme : section, n° du sujet, sujet du programme, sujet de la leçon, titre tamoul, nombres de paragraphes, de caractères, de mots de vocabulaire et de questions de quiz ;
- l'« angle probable » deviné automatiquement a été retiré ;
- aucune note n'a été rédigée.

## 11. Sécurité et conformité

**Sécurité :**
- RLS active sur les 5 tables, droits explicites, fonctions `SECURITY DEFINER` à `search_path` vide ;
- 6 scénarios d'attaque réels, tous PASS ;
- advisors Supabase : 5 avertissements attendus, plus la protection des mots de passe divulgués à activer en production (offre payante) ;
- `npm audit` : 0 vulnérabilité.

**Juridique** (`docs/AUDIT-JURIDIQUE.md`, **sans certification juridique**) :

| Point | État |
|---|---|
| RGPD, art. 13 | essentiellement couvert ; informations de l'éditeur, transferts et durées des journaux à compléter |
| Mentions légales (LCEN) | page `/mentions-legales` **ajoutée** et testée ; valeurs à compléter |
| Consommation : rétractation de contenu numérique (L221-28, 13°) | ❌ case d'accord exprès absente du futur parcours de paiement |
| Consommation : formulaire de rétractation, prix TTC, médiateur | ⚠️ manquants |
| Mineurs de moins de 15 ans | aucun contrôle technique (décision) |
| Accessibilité | contrôle axe seulement, pas d'audit RGAA |

## 12. Bugs corrigés

| Bug | Trouvé par | Correction |
|---|---|---|
| Les builds et les tests lisaient `.env.local` ; un vieux `dist/` contenait l'URL de production | analyse de la phase finale | garde-fous de la section 2 ; `dist/` reconstruit |
| Mon garde-fou cassait `fs.realpathSync.native`, utilisé par Vite | tests de sécurité | les propriétés d'origine sont conservées et protégées |
| La déconnexion depuis une page protégée menait à la connexion | navigateur réel | navigation avant la fermeture de session |
| Saisie du profil perdue avant le chargement | navigateur réel | attente de `profileLoading` |
| Reconnaissance terminée sans résultat ni message | mesure réelle | message « rien entendu » |
| Contraste insuffisant | axe | couleur corrigée |
| Anglais dans des leçons, titres sans tamoul, « DAB » | audit tamoul | textes corrigés |
| Absence de page de mentions légales | audit juridique | page `/mentions-legales` |

## 13. Ouvert, bloqué, décisions et verdict

**Encore ouvert :**
1. Voix tamoule et reconnaissance vocale réelles (protocole humain).
2. 195 notes à rédiger ; relecture native du tamoul.
3. Pages légales à compléter (section 11), puis validation juridique.
4. Le contenu des leçons est public dans le code (verrouillage commercial seulement).
5. Comptes multiples.
6. Fonctions Edge jamais exécutées (seule la logique pure est testée).
7. Safari, Firefox et appareils physiques.
8. Exercices non enregistrés.
9. Une version de production ne peut être construite qu'après une décision explicite (section 2).

**Bloqué par l'absence de service payant ou externe :**
- SMTP et URL de redirection ;
- clé et budget Anthropic ;
- compte Stripe ;
- offre Pro de Supabase (mots de passe divulgués) ;
- hébergeur et domaine (en-têtes HTTP et HTTPS en ligne) ;
- appareils réels et testeur tamoulophone ;
- juriste.

**Décisions avant ouverture :**
1. Option A ou B de la section 8, après l'essai de qualité budgété.
2. Prix TTC, niveaux gratuits, Stripe en mode test.
3. Hébergeur, domaine, offre Supabase, SMTP.
4. Informations de l'éditeur, médiateur, validation juridique.
5. Relecture du tamoul et rédaction des 195 notes.
6. Campagne de tests humains.
7. Contrôle de l'âge.

**Verdict : PRÊT SOUS CONDITIONS.**

Le socle technique est validé par des tests réellement exécutés : protections de l'environnement, comptes, sécurité, quotas, contenu, exercices, mise en page, suppression des données.

**L'application ne doit pas être ouverte au public en l'état.** Trois éléments essentiels restent bloqués :
- la confirmation d'inscription par e-mail ;
- la voix tamoule et la reconnaissance vocale réelles ;
- la conformité juridique.

Le tuteur IA et le paiement restent désactivés jusqu'à vos décisions.

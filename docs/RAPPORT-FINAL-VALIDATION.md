# French Academy — rapport final de validation

Date : 22/11/2026. Environnement : Windows 11, Chrome 157 et Edge 158 installés, Node 24.22, projet Supabase **TEST** `pheosjvetkelgtaprlyh` (eu-west-1, PostgreSQL 17.12). Commit de référence : `93f21e7`.

Légende : **PASS** (exécuté, réussi) · **FAIL** (exécuté, échoué) · **BLOCKED** (impossible sans service payant, accès externe ou intervention humaine) · **NOT TESTED** (pas exécuté). « Simulé » signifie que le serveur ou le moteur a été remplacé par une imitation ; tout le reste est réel.

Aucun déploiement public, aucune dépense, aucune clé secrète, aucune requête vers une API payante, aucune action sur les projets `zisamvztsswesfwgamjv` et `ckeqlgfpqgyerwgusslt`. `.env.local` n'a pas été modifié.

## 1. Synthèse

| Domaine | Résultat |
|---|---|
| Tests locaux (`npm run test:all`) | PASS : lint, contenu, 335 tests de composants, 26 contrôles de sécurité, 19 tests des fonctions, 80 tests de base de données, build |
| Navigateur réel (`npm run test:e2e`) | PASS : 40 réussis, 0 échec, 3 ignorés volontairement (8,2 min) — `docs/preuves/e2e-navigateur-2026-11-22.txt` |
| 209 leçons | PASS (navigateur réel) — `docs/preuves/lecons-209.json` |
| Sécurité de l'API TEST | PASS : 6 scénarios d'attaque réels |
| Voix française (synthèse) | PASS (mesure réelle, Chrome et Edge) |
| Voix tamoule (synthèse) | BLOCKED sur cet ordinateur : aucune voix tamoule installée |
| Reconnaissance vocale réelle | BLOCKED en navigateur automatisé ; test humain nécessaire |
| E-mails (confirmation d'inscription, mot de passe oublié) | BLOCKED : pas de SMTP sur TEST ; écrans testés en simulé |
| Tuteur IA réel | BLOCKED : API payante, non autorisée |
| Paiement Stripe réel | BLOCKED : pas de compte, non autorisé |
| Verdict | **PRÊT SOUS CONDITIONS** (section 12) |

## 2. Navigateur, ordinateur et mobile (réel)

Comptes fictifs confirmés créés sur TEST par `scripts/e2e-seed.mjs` (mots de passe aléatoires, hors du dépôt), supprimés à la fin **par l'interface**. Après chaque passage, la base TEST a été vérifiée vide (0 compte, 0 session, 0 ligne).

| Test | Écrans | Résultat |
|---|---|---|
| Connexion réelle, tableau de bord, essai gratuit affiché (30–31 jours), session conservée au rechargement, déconnexion, page protégée ensuite | ordinateur 1280×800, téléphone Pixel 7 | PASS |
| Mot de passe faux : message tamoul (réponse réelle de Supabase) | ordinateur, téléphone | PASS |
| Page protégée : retour à la page demandée après connexion | ordinateur, téléphone | PASS |
| Inscription → écran « vérifiez votre e-mail », champs facultatifs à `null`, version des conditions enregistrée | ordinateur, téléphone | PASS (**serveur simulé**) |
| Mot de passe oublié → message, lien de retour `/nouveau-mot-de-passe` | ordinateur, téléphone | PASS (**serveur simulé**) |
| Profil : modification enregistrée en base, relue après rechargement ; effacement des champs facultatifs | ordinateur | PASS |
| Profil : valeur invalide refusée avant envoi | ordinateur | PASS |
| Progression : quiz enregistré, meilleur score conservé, tableau de bord à jour | ordinateur | PASS |
| Export RGPD : fichier JSON avec ses seules données | ordinateur | PASS |
| Suppression : mauvais mot de passe refusé ; abonnement payant actif → refus expliqué ; après résiliation → suppression ; connexion ensuite impossible | ordinateur | PASS |
| Aucun défilement horizontal sur 11 pages | téléphone 412 px, tablette 768 px, ordinateur | PASS |
| Menu : bouton sur téléphone, navigation visible sur tablette et ordinateur | 3 tailles | PASS |
| Cibles tactiles des exercices ≥ 44 px | téléphone | PASS |
| Accessibilité automatique (axe-core) : aucune violation grave ou critique sur 6 pages | 3 tailles | PASS (après correction d'un contraste) |
| CSP de production (`public/_headers`) sur le build servi par `vite preview` : aucune violation ; contrôle négatif (script injecté bloqué) | ordinateur | PASS |
| Safari (iOS/macOS), Firefox, appareils physiques | — | NOT TESTED (pas d'appareil Apple ; Firefox non installé ; émulation seulement pour le mobile) |

## 3. Les 209 leçons et les exercices

- **Navigateur réel, élève connecté :** les 209 leçons ouvertes une à une. Chacune a son titre, une explication complète, au moins 3 types d'exercice et le quiz complet, sans erreur de console. Résultat : PASS, 0 anomalie, temps moyen 1,3 s par leçon (serveur de développement).
- **Générateurs d'exercices :** vérifiés sur les 209 leçons réelles (Vitest).
  - 208 leçons ont au moins 4 types d'exercice.
  - B2-7 en a 3 : ses connecteurs contiennent des « ... », impropres à l'écriture exacte.
- **Les 6 types manipulés comme un élève** (leçon A1-3), sur ordinateur et téléphone : PASS.
  - cartes ;
  - association, 0 faute ;
  - écoute ;
  - écriture, réponses justes ;
  - remise en ordre ;
  - présence du micro pour la prononciation.

## 4. Audio français et tamoul

Mesures réelles : `docs/preuves/voice-*.json`. Micro alimenté par un fichier WAV « Bonjour, je m'appelle Priya. » (voix Windows Hortense).

| Mesure | Chrome 157 | Edge 158 |
|---|---|---|
| Voix françaises installées | 3 (Hortense, Julie, Paul) | 3 |
| Synthèse française | PASS : début 945 ms, fin 3 957 ms | PASS : début 281 ms, fin 3 151 ms |
| Voix tamoule installée | aucune → bouton tamoul masqué (comportement prévu) | aucune |
| Synthèse tamoule | BLOCKED (pas de voix sur cet ordinateur) | BLOCKED |
| Reconnaissance française | BLOCKED : session terminée sans résultat (navigateur automatisé) | BLOCKED : erreur `network` (service non joignable en automatisation) |
| Reconnaissance tamoule | BLOCKED (même cause, et pas d'échantillon tamoul) | BLOCKED |
| Exercice de prononciation dans l'application | message tamoul « rien entendu » affiché | message tamoul « problème de connexion » affiché |

La logique du score de prononciation est testée avec un moteur **simulé** (Vitest, PASS) ; la reconnaissance réelle ne l'est pas.
**Test humain nécessaire :**
- Chrome Android, Safari iOS, Chrome/Edge sur ordinateur : prononcer 5 phrases A1 en français et 3 en tamoul dans le tuteur, puis noter le score obtenu.
- Un téléphone Android avec la voix « Tamil (India) » de Google : vérifier la lecture des notes tamoules.

## 5. Tuteur IA : Haiku 5.5 et Opus 5.5

**Qualité et latence : NOT TESTED.** Les mesurer exige des requêtes payantes, interdites ici. Seuls les points suivants sont établis, à partir de la documentation et du code.

| | Claude Opus 5.5 (par défaut) | Claude Haiku 5.5 |
|---|---|---|
| Identifiant | `claude-opus-5-5` | `claude-haiku-5-5` |
| Prix (entrée / sortie, par million de jetons) | 4 $ / 20 $ (lecture du cache 0,20 $) | 0,10 $ / 0,50 $ (prompts ≤ 100 000 jetons) |
| Réflexion | toujours active ; effort réglé sur « low » | active par défaut ; effort « low » accepté |
| Repli en cas de refus | côté serveur (`fallbacks: "default"`) | aucun repli côté serveur (désactivé automatiquement dans le code) |
| Choix dans le code | défaut | secret `TUTOR_MODEL=claude-haiku-5-5`, sans autre modification |

**Estimation des jetons, sans appel à l'API :**
- prompt système : 968 caractères, soit environ 250 jetons ;
- échange moyen : environ 170 jetons, le tamoul coûtant plus de jetons que le français ;
- entrée : environ 1 200 jetons en moyenne, jusqu'à environ 3 600 en fin d'historique (20 messages) ;
- sortie, réflexion comprise : environ 300 jetons.

| Coût estimé | Opus 5.5 | Haiku 5.5 |
|---|---|---|
| Par message | ~0,011 $ (fourchette 0,008–0,02 $) | ~0,0003 $ |
| Élève gratuit très actif (3 messages × 30 jours) | ~1,0 $/mois | ~0,03 $/mois |
| Élève premium habituel (5 messages × 30 jours) | ~1,6 $/mois | ~0,05 $/mois |
| Élève premium au maximum (30 messages × 30 jours) | ~9,9 $/mois, **plus que le prix de 4,99 €** | ~0,25 $/mois |

Recommandation, **pour décision** :
- Avant de choisir, faire un essai limité et budgété sur environ 20 conversations types A1–B2, avec un plafond de dépense fixé dans la console Anthropic.
- Juger la justesse des corrections et la qualité des notes tamoules, avec un relecteur tamoulophone.
- Si la qualité de Haiku 5.5 suffit, il rend la formule rentable. Sinon, garder Opus 5.5 mais baisser la limite premium, ou réserver le tuteur au premium.

## 6. Quotas du tuteur et isolation (réel, API TEST)

| Scénario | Résultat |
|---|---|
| 40 requêtes simultanées `consume_tutor_message` (essai premium) | PASS : exactement 30 acceptées, compteurs 1 à 30 sans doublon |
| Ancienne fonction `increment_tutor_usage` appelée ensuite | PASS : elle n'augmente que son propre compteur et ne rouvre aucun quota |
| Compte B pendant ce temps | PASS : 0 message compté (isolation) |
| Fin d'essai (date passée en base) | PASS : formule gratuite, limite 3, tuteur refusé, A2–B2 verrouillés à l'écran, A1 ouvert |
| Modifier son compteur, son abonnement ou les formules par l'API | PASS (refusé) |
| PGlite : limite à 0, formule inactive, délai de grâce `past_due`, annulation | PASS (80 tests) |

Contournements **non** couverts, à décider :
- **Comptes multiples :** une même personne peut créer plusieurs comptes pour obtenir plusieurs mois gratuits et des quotas supplémentaires. Atténuations possibles : confirmation d'e-mail (active), CAPTCHA (gratuit), limite d'inscriptions par adresse IP.

## 7. Explications tamoules

Audit mécanique (`docs/AUDIT-TAMOUL.md`, `node scripts/audit-tamil.mjs`). **Aucune validation linguistique par un enseignant natif n'a eu lieu ; elle reste nécessaire.**

**Volume :**
- 627 paragraphes d'explication ;
- 1 249 entrées de vocabulaire ;
- longueur médiane d'une explication : 367 caractères.

**Corrigé :**
- terme anglais « past participle » remplacé par « participe passé » (5 endroits) ;
- gloses anglaises « (subject)/(object) » remplacées par « (sujet)/(COD) » ;
- 6 titres complétés en tamoul ;
- traduction de « DAB » complétée.

**Reste :**
- 14 paragraphes entièrement en français : formules de conjugaison, acceptables, mais une glose tamoule est souhaitable ;
- 95 explications ont moins de 50 % de lettres tamoules, à cause des exemples français ;
- les deux explications les plus courtes sont B2-4 et B1-2.

**Notes contrastives :**
- 14 rédigées par moi, **non relues** ;
- **195 restantes**, préparées dans `docs/NOTES-TAMOULES-A-REDIGER.md` avec la liste, le sujet et l'angle contrastif probable (par exemple : conjugaison 17, pronoms 16, temps du passé 13).
- Ces 195 notes ne sont **pas** rédigées : je ne présente pas de texte tamoul non relu comme validé.

## 8. Sécurité et conformité

**Base de données et API :**
- La RLS est active sur les 5 tables.
- Les droits sont explicites et vérifiés sur TEST (ACL exactes).
- Les fonctions sont `SECURITY DEFINER` avec `search_path` vide.
- Les fonctions internes ne sont pas exécutables par les clients.

**Attaques réelles sur l'API TEST, toutes refusées :**
- lecture des lignes d'autrui ;
- modification du profil d'autrui ;
- changement d'`id` ou de `created_at` ;
- écriture dans les abonnements, les quotas, la progression ou les formules ;
- appel aux fonctions internes ;
- accès visiteur aux données ;
- jeton falsifié (401).

**Advisors Supabase :**
- 5 avertissements attendus : fonctions volontairement appelables par les élèves, chacune testée.
- Protection contre les mots de passe divulgués désactivée sur TEST : à activer en production (offre payante de Supabase).

**Code et dépendances :**
- Le build TEST ne contient que l'URL TEST, sans clé secrète ni jeton.
- `npm audit` : 0 vulnérabilité (Playwright mis à jour en 1.55.1, minimatch corrigé).

**Données personnelles :**
- inscription minimale ;
- export et suppression testés en réel, avec cascade complète jusqu'aux sessions et jetons d'Auth ;
- voix jamais reçue ni stockée par l'application.

**Pages légales, vérifiées contre l'article 13 du RGPD :**
- Ajoutés : transferts hors UE, retrait du consentement, délai de réponse, absence de profilage.
- Encore « à compléter » dans `src/data/legal.js` : éditeur, adresse, contact, hébergeur, région de production, médiateur, mécanisme de transfert.
- **Validation par un juriste : non faite.**

**En-têtes de sécurité :**
- La CSP est testée en réel.
- HSTS et les autres en-têtes sont prêts dans `public/_headers`, mais NOT TESTED en ligne, faute d'hébergeur.

**Erreur de ma part, signalée :** un `vite build` d'audit lancé sans `--mode test` a lu `.env.local` et inclus l'URL du projet de production dans un build temporaire hors du dépôt.
- Aucune requête n'a été envoyée et rien n'a été modifié.
- Le build a été supprimé aussitôt.
- La consigne est désormais écrite dans `CLAUDE.md`.

## 9. Bugs corrigés pendant cette validation

| Bug | Trouvé par | Correction |
|---|---|---|
| La déconnexion depuis une page protégée menait à la page de connexion au lieu de l'accueil | navigateur réel | navigation vers l'accueil avant la fermeture de session |
| Une saisie dans le profil faite avant son chargement était perdue | navigateur réel | formulaire affiché seulement après le chargement (`profileLoading`) |
| Reconnaissance vocale terminée sans résultat ni erreur : aucun message | mesure réelle Chrome | message « rien entendu » (exercice et tuteur) |
| Contraste insuffisant de l'étiquette d'accueil | axe-core | couleur plus foncée |
| Anglais dans des leçons, titres sans tamoul, « DAB » non traduit | audit tamoul | textes corrigés |
| Playwright 1.49 bloqué avec Node 24 ; vulnérabilités Playwright < 1.55.1 et minimatch | exécution, `npm audit` | mises à jour |

Bugs des phases précédentes : voir l'historique Git (`7f702ae` à `dfa307d`).

## 10. Problèmes encore ouverts

1. Reconnaissance vocale réelle et voix tamoule non mesurées : test humain sur appareils.
2. 195 notes tamoules à rédiger ; toute la langue tamoule est à relire par un natif.
3. Pages légales à compléter et à faire valider.
4. Le contenu des leçons est public dans le code JavaScript : le verrouillage des niveaux est commercial, pas une protection.
5. Comptes multiples pour prolonger la gratuité.
6. Fonctions Edge (Deno) jamais exécutées : seule leur logique pure est testée.
7. Safari, Firefox et appareils physiques non testés.
8. Les résultats des exercices (hors quiz) ne sont pas enregistrés.

## 11. Bloqué par l'absence de services payants ou externes

| Fonction | Ce qu'il faut |
|---|---|
| E-mails de confirmation et de récupération | un SMTP (offres gratuites possibles) et les URL de redirection Auth |
| Tuteur IA réel | une clé Anthropic et un budget ; déploiement de `ai-tutor` |
| Paiement | un compte Stripe et des clés (d'abord en mode test) ; déploiement des 3 fonctions |
| Protection contre les mots de passe divulgués | l'offre Pro de Supabase |
| En-têtes HTTP en ligne, HTTPS, domaine | un hébergeur et un domaine |

## 12. Décisions avant l'ouverture au public, et verdict

**Décisions nécessaires :**
1. Le modèle du tuteur, ses limites et un plafond de dépense, après l'essai budgété de la section 5.
2. Le prix, les niveaux gratuits, et l'ouverture de Stripe (mode test, puis réel).
3. L'hébergeur, le domaine, l'offre Supabase et le SMTP.
4. L'identité de l'éditeur et la validation juridique des pages légales.
5. La relecture du tamoul et la rédaction des 195 notes.
6. La campagne de tests humains : voix, Safari et appareils.

**Verdict : PRÊT SOUS CONDITIONS.**

Le socle technique est validé : comptes, sécurité, quotas, contenu, exercices, mise en page et suppression des données. Les tests ont été réellement exécutés dans un navigateur et sur la base TEST.

**L'application ne doit pas être ouverte au public en l'état.** Trois fonctions essentielles restent bloquées :
- la confirmation d'inscription par e-mail ;
- la voix tamoule et la reconnaissance vocale, non vérifiées en réel ;
- la conformité juridique, non complétée.

Le tuteur IA et le paiement restent volontairement désactivés jusqu'à vos décisions.

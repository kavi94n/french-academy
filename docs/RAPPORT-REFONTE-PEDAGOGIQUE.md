# Rapport : refonte pédagogique A1–B2 et voix française

Date : 22/11/2026. Projet TEST `pheosjvetkelgtaprlyh` uniquement.
- Aucun appel payant, aucun déploiement, Stripe inactif.
- `.env.local` jamais ouvert (garde-fou testé).
- Aucune donnée réelle supprimée.

## Phase 1 — Voix française

**Réalisé**, mesuré en navigateur réel (détails : `docs/AUDIO-FRANCAIS.md`, preuves `docs/preuves/audio-francais-*.json`).

**Diagnostic :**
- synthèse du navigateur, sans fichier ;
- débit 0,9 identique pour tous les niveaux ;
- aucune pause ;
- première voix venue ;
- notations lues telles quelles ;
- **Chrome ignore le débit** avec les voix Windows.

**Correction :**
- meilleure voix naturelle disponible ;
- texte préparé pour l'oral ;
- lecture par groupes de souffle avec de vrais silences, sans jamais couper une liaison ;
- 3 modes (lent, normal, répétition) mémorisés ;
- lecture / arrêt et réécoute ;
- mot isolé cliquable ;
- voix tamoule inchangée.

**Avant / après** (mots par minute, pauses comprises, Chrome · Edge) :

| Niveau | Avant | Lent | Répétition |
|---|---|---|---|
| A1 | 98 · 97 | 70 · 64 | 53 · 49 |
| A2 | 148 · 148 | 89 · 81 | 66 · 61 |
| B1 | 162 · 162 | 125 · 113 | 87 · 80 |
| B2 | 141 · 142 | 86 · 79 | 82 · 75 |

**Non vérifié :** timbre et intelligibilité sur de vrais téléphones et tablettes (émulation seulement) ; protocole humain S-1 et S-2.

**Proposé, non mis en œuvre :** audio pré-généré avec un moteur neuronal libre et local (Piper). Décision à prendre.

## Phase 2 — Audit de la bibliothèque

`node scripts/audit-pedagogy.mjs` → `docs/AUDIT-PEDAGOGIQUE.md`.
- **209 leçons** comparées au format en 18 rubriques.
- **Avant la refonte :** 0 complète.
  - Présentes partout : titre, niveau, quiz final.
  - Vocabulaire : 183 leçons.
  - Règles ou tableaux : 64 leçons.
  - Comparaisons : 44 leçons.
  - Erreurs fréquentes : 14 leçons.
  - Absentes partout : objectifs, explication détaillée, exemples traduits, exercices par difficulté, corrections, résumé, conseils de conversation.
- **Identifiants :** pas de doublon d'identifiant ni de sujet ; chaque leçon est reliée à un sujet du programme.
- **Catégories :** grammaire 98, conjugaison 32, vocabulaire 79. **Absentes :** prononciation, compréhension orale et écrite, expression orale et écrite, évaluations.

## Phase 3 — Recherche et progression

**`docs/RECHERCHE-PEDAGOGIQUE.md` :**
- CAVILAM lu directement ;
- TV5MONDE, RFI, France Éducation international, Conseil de l'Europe et Podcast Français Facile **bloqués** pour l'accès automatisé : informations limitées à la recherche web, avec références ;
- 10 principes retenus (approche actionnelle, quatre compétences, autocorrection expliquée, seuils inspirés du DELF, etc.) ;
- aucun contenu copié.

**`docs/PROGRESSION-A1-B2.md`**, généré : 4 niveaux, 5 étapes chacun, soit 20 étapes.

## Phases 4 et 5 — Leçons, exercices, évaluations

**Format complet en 18 rubriques** (`src/data/enrichments/`), affiché par la page de leçon :
- objectifs, explication détaillée en tamoul, règles, formation, exemples traduits, comparaison ;
- exercices faciles, intermédiaires et difficiles (QCM, compléter, corriger l'erreur, traduire du tamoul vers le français), chacun avec sa **correction détaillée en tamoul** ;
- résumé et conseils de conversation.

**Nouvelles leçons créées :** aucune nouvelle notion. Les leçons existantes ont été enrichies, sans renumérotation.

**Leçons existantes améliorées :**
- **2 leçons modèles complètes, 18/18 :** A1-6 (être et avoir) et A1-13 (négation et questions), marquées **brouillon à relire** ;
- corrections de contenu : anglais résiduel retiré, 6 titres complétés en tamoul.

**Tests d'étape et évaluations de fin de niveau :**
- 20 tests d'étape (1 question réelle par leçon, seuil 70 %) ;
- 4 évaluations de 20 questions réelles (seuil 50 %), reproductibles ;
- leurs résultats **ne sont pas encore enregistrés** en base.

**Contrôle automatique** (`check:content`) : type d'exercice, index de réponse, explication en tamoul, objectifs en tamoul, exemples traduits. Il a trouvé et fait corriger 3 explications non tamoules.

## Phase 6 — Étapes et suivi

**`src/data/stages.js`** construit les étapes à partir du programme. Chaque leçon est dans une seule étape, ce que vérifient des tests.

**Page de niveau, vue « படிநிலைகள் » (par défaut) :**
- l'étape et son objectif ;
- les leçons terminées (✓ et score) et restantes ;
- le pourcentage de l'étape ;
- la prochaine leçon recommandée ;
- le test d'étape ;
- l'évaluation de fin de niveau.

**Tableau de bord :** l'étape en cours du niveau de l'élève, sa progression, sa moyenne et les 3 prochaines leçons recommandées.

## Phase 7 — Période de lancement gratuite

**Migration `20261128000000_launch_offer.sql`**, appliquée sur TEST et **non démarrée** (dates vides) :
- pendant la période, le serveur accorde premium à tout élève connecté, donc A1–B2 et toutes les catégories ;
- après, les règles d'abonnement reprennent d'elles-mêmes ;
- dates invalides ou inversées : l'offre reste inactive ;
- aucun client ne peut modifier les dates ;
- l'interface lit l'état de l'offre et ouvre l'accès.

**Démarrage** (décision) : deux requêtes SQL, en tête de la migration.

**Vérifié :** 5 tests PGlite, plus `tests-offre-lancement.sql` sur TEST (transaction annulée).

## Phase 8 — Tests et qualité

| Contrôle | Résultat |
|---|---|
| `npm run test:all` | PASS (exit 0) : garde-fous 10, composants 378, sécurité 26, fonctions 22, base 90, lint, contenu, build |
| Vérifications sur TEST | 6 scripts PASS (offre de lancement, invitations, fonctionnels, suppression, abonnements) |
| Navigateur réel | voir la section suivante |
| Audit pédagogique | 2 complètes, 207 incomplètes (format en 18 rubriques) |
| Audit tamoul | 14 anomalies mécaniques (formules françaises), 195 notes contrastives à rédiger |

## Résultats en navigateur réel (exécutés, preuves dans `docs/preuves/e2e-navigateur-refonte.txt`)

### Passage complet `npm run test:e2e` : 52 tests, durée 14,3 min

**Total : 45 réussis, 1 échoué, 3 ignorés volontairement, 3 non exécutés.**

| Projet | Réussis | Échoués | Ignorés / non exécutés |
|---|---|---|---|
| ordinateur (Chrome 1280×800) | 19 | 1 | 2 ignorés (cibles tactiles, réservées au téléphone ; CSP, exécutée à part sur le build) |
| téléphone (Pixel 7, émulation) | 13 | 0 | 0 |
| tablette (768×1024, émulation) | 3 | 0 | 1 ignoré (cibles tactiles) |
| voix Chrome | 5 | 0 | 0 |
| voix Edge | 5 | 0 | 0 |
| cleanup | 0 | 0 | 3 **non exécutés** (projet dépendant des autres, bloqué par l'échec) |

### Échecs, causes et corrections

| # | Échec | Cause | Correction | Relance |
|---|---|---|---|---|
| 1 | Contrôle des 209 leçons : « A1-6 / A1-13 : explication incomplète » | **Défaut du test, pas de l'application.** Le test comptait les paragraphes du *premier* bloc de la page ; dans les leçons enrichies, ce bloc est devenu « objectifs » (une liste, sans paragraphe). L'explication restait affichée, ce que vérifie le test de composants. | Le bloc d'explication est repéré par son titre « 📖 விளக்கம் » | voir 3 |
| 2 | Relances isolées du même contrôle : délai de 20 min dépassé, à deux reprises | **Dépendance d'ordre entre tests.** `07-api-security` fait expirer l'essai de l'élève A (test de passage à la formule gratuite) et ne le rétablissait pas. Lancé seul, après lui, le contrôle des leçons trouvait A2–B2 verrouillés : 150 leçons × 15 s d'attente d'un titre absent. Le verrou était le comportement attendu pour un compte gratuit. Diagnostic par instantané de la page (« B1 நிலை பிரீமியம் ») et par fichier d'avancement (50 leçons à ~950 ms, puis arrêt). | `03-lessons` ouvre explicitement un essai d'un mois pour A avant de commencer ; `07-api-security` rétablit l'essai à la fin ; délai de navigation de 30 s ajouté (aucune attente illimitée) ; avancement écrit toutes les 10 leçons. | voir 3 |
| 3 | — | — | — | **Contrôle des 209 leçons : 1 réussi (5,0 min).** 209 leçons, 0 anomalie, 0 relance, moyenne 1 370 ms par leçon (max 4 191 ms), 14 notes tamoules affichées. Fichier écrit par ce passage à 15:11:26 : `docs/preuves/lecons-209.json`. |
| 4 | cleanup non exécuté | conséquence de l'échec 1 | — | **Exécuté seul** (`--project=cleanup --no-deps`), après vérification du projet lié : **3 réussis** (mauvais mot de passe refusé ; refus avec abonnement payant actif puis acceptation après résiliation ; suppression directe). |

**Autre constat :**
- un serveur Vite sur le port 5173, démarré à 14:06:54, ne venait pas des tests (ils utilisent le port 5174) ; il n'a pas été arrêté ;
- seul un ancien processus Playwright laissé par mes essais (08:16) l'a été ;
- l'hypothèse d'un conflit de cache entre les deux serveurs a été vérifiée, puis **écartée** : aucune réoptimisation dans le journal, cache inchangé.

### Voix française et tamoule (navigateurs prévus : Chrome et Edge)

| Mesure | Chrome | Edge |
|---|---|---|
| Voix françaises installées | 3 (Hortense, Julie, Paul) | 3 |
| Synthèse française | **PASS** (phrase lue, fin à 3 094 ms) | **PASS** (fin à 3 801 ms) |
| Modes lent, normal et répétition (4 phrases A1–B2) | **PASS** (mesures : `docs/preuves/audio-francais-*.json`) | **PASS** |
| Stabilité (10 lectures rapprochées, lecture complète en répétition) | **PASS** | **PASS** |
| Interface (mode mémorisé, lecture/arrêt, réécoute, mot isolé) | **PASS** | **PASS** |
| Synthèse tamoule | **BLOCKED** : aucune voix tamoule installée sur cet ordinateur ; bouton tamoul masqué, comme prévu | **BLOCKED** (même cause) |
| Reconnaissance vocale réelle (français et tamoul) | **BLOCKED** : session terminée sans résultat en navigateur automatisé ; l'application affiche « rien entendu » | **BLOCKED** : erreur `network` ; message tamoul affiché |

Le comportement de la voix tamoule n'a pas été modifié (test unitaire). Sa vérification sur appareil réel relève du protocole humain (S-3 à S-6).

### État de Supabase TEST après les tests (lecture seule)

- **Projet vérifié avant le nettoyage :** `pheosjvetkelgtaprlyh` (french-academy-test, eu-west-1). Seuls 2 comptes existaient, tous deux fictifs (`e2e-a-…` et `e2e-b-…@test.invalid`, identifiants conformes au fichier des tests).
- **Après le nettoyage :**
  - 0 utilisateur (dont 0 pour les 2 identifiants visés) ;
  - 0 identité, 0 session, 0 jeton de rafraîchissement ;
  - 0 profil, 0 progression, 0 compteur du tuteur, 0 abonnement, 0 invitation.
- **Réglages par défaut :** invitations désactivées, dates de lancement vides.
- **Fichier local des identifiants :** supprimé.
- **Projets interdits :** aucune action sur AI Acadamy ni sur `ckeqlgfpqgyerwgusslt`. Aucune modification de production.

### Bilan

**Tous les tests sont terminés.** Les problèmes rencontrés étaient des défauts **des tests**, pas de l'application :
- un repère de page obsolète ;
- une dépendance d'ordre entre fichiers.

Ils sont corrigés, et les tests concernés ont été relancés avec succès (209 leçons : réussi ; cleanup : 3/3).

**Il ne reste aucun échec bloquant dans le périmètre testable.** Les éléments BLOCKED (voix tamoule, reconnaissance vocale réelle) demandent des appareils réels ou une intervention humaine.

## Problèmes encore présents et tâches restantes

1. **Ce n'est pas encore une bibliothèque complète.** 207 leçons doivent recevoir le format en 18 rubriques. Chacune demande une rédaction pédagogique et tamoule, puis une relecture native. Les deux leçons modèles fixent la forme et le niveau d'exigence.
2. **Catégories nouvelles à créer :** prononciation, compréhension orale (dialogues, avec audio et transcription), compréhension écrite, expression orale et écrite. Elles demandent du contenu original, à écrire et à valider.
3. **Relecture tamoule :** aucune validation par un enseignant natif. Toutes les nouveautés tamoules sont des brouillons.
4. **Résultats des tests d'étape et des évaluations :** à enregistrer en base (nouvelle table ou extension de `lesson_progress`, avec migration).
5. **Voix :** tests humains sur appareils ; décision sur l'audio pré-généré.
6. **Offre de lancement :** fixer les dates (décision commerciale).

## Prochain travail proposé

Enrichir au format complet, dans cet ordre :
1. **Grammaire et conjugaison de l'étape A1.1**, en reprenant la méthode des deux modèles ;
2. **Puis les étapes A1.2 à A1.5.**

À chaque lot :
- `npm run check:content`, `node scripts/audit-pedagogy.mjs` et la suite navigateur ;
- relecture tamoule avant de retirer la mention « brouillon ».

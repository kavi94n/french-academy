# Plan de bêta privée (5 à 10 élèves)

État : **préparé, non lancé.** Le lancement dépend des décisions de `DECISIONS-AVANT-BETA.md` et des critères de la section 9.

## 1. Objectifs

1. **Usage réel :** vérifier sur de vrais appareils et avec de vrais élèves tamoulophones que l'inscription, les leçons, les exercices, la voix et le profil fonctionnent.
2. **Qualité pédagogique :** mesurer la qualité des explications et des notes tamoules, ainsi que celle des corrections du tuteur si vous l'autorisez (`CRITERES-QUALITE-TAMOUL.md`).
3. **Voix :** mesurer la reconnaissance vocale en français et en tamoul, et la synthèse vocale (`PROTOCOLE-TESTS-HUMAINS.md`).
4. **Volumes réels :** recueillir l'usage du tuteur (messages par jour, jetons) pour fixer les quotas et le prix (`RECOMMANDATION-QUOTAS-TARIFS.md`).
5. **Bugs :** trouver et corriger les anomalies avant une ouverture plus large.

**Hors champ :** paiement (Stripe reste désactivé), ouverture publique, publicité.

## 2. Participants

| Profil | Nombre | Pourquoi |
|---|---|---|
| Débutant complet (A1) | 2–3 | public principal ; teste les explications tamoules de base |
| Faux débutant (A2) | 2 | progression, exercices, passé |
| Intermédiaire (B1–B2) | 1–2 | contenus avancés, tuteur, subjonctif |
| Enseignant de FLE tamoulophone (relecteur) | 1 | qualité de la langue (indispensable) |

**Appareils :** au moins 3 Android (dont un d'entrée de gamme), 2 iPhone, 2 ordinateurs.

**Variétés de tamoul :** inclure si possible des locuteurs d'Inde (Tamil Nadu) **et** du Sri Lanka, et noter les écarts de vocabulaire.

**Âge :** **adultes uniquement** pendant la bêta. Aucun contrôle de l'âge n'existe dans l'application, et les mineurs exigent une décision juridique.

## 3. Recrutement et consentement

1. Invitation personnelle (e-mail ou message), avec la description de la bêta, sa durée, les données collectées et l'absence de paiement.
2. **Accord de participation à faire signer.** Il est à rédiger et à faire valider (décision juridique, voir `DECISIONS-AVANT-BETA.md`). Il doit couvrir :
   - le caractère expérimental du service ;
   - la confidentialité des contenus ;
   - les retours anonymisés ;
   - le droit de quitter à tout moment ;
   - la suppression des données à la fin, sauf demande contraire.
3. Consentement explicite pour la voix : la reconnaissance passe par le service du navigateur (Google ou Apple). L'application ne reçoit et ne stocke pas l'audio.
4. Les adresses invitées sont ajoutées dans `public.beta_invites` (section 5). Ce sont des données personnelles : à minimiser et à supprimer après la bêta.

## 4. Environnement

| Point | État | Décision requise |
|---|---|---|
| Base de données | projet TEST `pheosjvetkelgtaprlyh` (UE, Irlande) ; 7 migrations, scripts de vérification réussis | utiliser TEST pour la bêta, ou créer un projet « bêta » dédié |
| Site | aucun hébergement. `npm run dev -- --host` ne convient pas : HTTP local, micro souvent refusé, ordinateur allumé en permanence. | **hébergement privé HTTPS** (gratuit possible), non indexé, accès réservé aux invités |
| E-mails | pas de SMTP : la confirmation d'inscription est impossible | fournisseur SMTP et domaine expéditeur |
| Tuteur IA | désactivé (`VITE_TUTOR_ENABLED=false`, fonction non déployée) | autoriser ou non l'essai budgété, puis le tuteur pendant la bêta |
| Paiement | désactivé | rester désactivé pendant la bêta (recommandé) |

**Contrainte des garde-fous :**
- Le build n'accepte que le projet TEST (`config/allowed-project.js`). Une bêta sur TEST ne demande aucun changement.
- Un projet « bêta » distinct demanderait une modification volontaire de ce garde-fou, après décision.

## 5. Inscriptions limitées aux invités (prêt, désactivé)

**Migration `20261127000000_beta_invites.sql`** (appliquée sur TEST, **désactivée**) :
- quand l'interrupteur est activé, une adresse non invitée ne peut pas créer de compte ;
- le refus vient de la base : aucun compte n'est créé ;
- testé en PGlite (5 tests) et sur TEST (`tests-beta-invites.sql`, transaction annulée).

**Activation** (éditeur SQL du projet, par le responsable) :

```sql
insert into public.beta_invites (email, note) values ('prenom.nom@exemple.fr', 'bêta 1');  -- une ligne par invité
update public.app_settings set value = 'true' where key = 'beta_invite_only';
```

**Côté site :** `VITE_BETA_PRIVATE=true` affiche l'avis « bêta privée » sur l'inscription et un message tamoul clair en cas de refus (testé).

**Fin de bêta :**
- `update public.app_settings set value = 'false' where key = 'beta_invite_only';`
- `delete from public.beta_invites;`

## 6. Déroulé (4 semaines)

| Semaine | Contenu | Livrable |
|---|---|---|
| S0, préparation | décisions, hébergement privé, SMTP, scénarios e-mails E-1 et E-2 réussis, comptes invités, briefing des testeurs | critères de la section 9 cochés |
| S1, prise en main | inscription réelle ; leçons A1/A2 ; 6 exercices ; protocole voix (V-1 à V-9, S-1 à S-8) | fiches d'appareils, premiers bugs |
| S2, apprentissage | 5 leçons par élève minimum, quiz, profil, export ; relecture tamoule de 20 leçons et de notes | fiches de qualité (grilles) |
| S3, tuteur (si autorisé) | conversations guidées (`TESTS-PROFESSEUR-IA.md`), quotas réels | notes de qualité, jetons mesurés |
| S4, bilan | entretien de 20 min par élève ; suppression ou export des données | rapport de bêta, décisions de lancement |

## 7. Retours et suivi

- **Canal unique :** un formulaire (outil gratuit, choisi par le responsable) avec, pour chaque retour :
  - la page ;
  - l'appareil et le navigateur ;
  - ce qui était attendu et ce qui s'est passé ;
  - une capture ;
  - la gravité : bloquant, gênant ou mineur.
- **Ne jamais demander** de mot de passe ni de capture contenant des données personnelles inutiles.
- **Tri hebdomadaire :**
  - un bug bloquant est corrigé sous 48 h, avec un test ajouté (Vitest ou Playwright) avant correction ;
  - un bug gênant est corrigé dans la semaine.
- **Indicateurs** (relevés manuellement ou par requête SQL en lecture seule sur TEST) :
  - comptes actifs ;
  - leçons terminées par élève ;
  - quiz réussis ;
  - taux de réussite de la reconnaissance vocale (fiches) ;
  - messages au tuteur par jour (`tutor_usage`) ;
  - bugs ouverts et fermés.

## 8. Incidents et arrêt

- **Fuite ou accès non prévu à des données :** arrêt immédiat de la bêta (interrupteur d'invitation, plus mise hors ligne du site), analyse, et information des participants. Notification à la CNIL sous 72 h si la violation présente un risque : décision et responsabilité du responsable du traitement.
- **Coût du tuteur au-delà du plafond :** le plafond de la console Anthropic coupe le service ; l'interface affiche « indisponible ».
- **Abus :** retrait de l'invitation et suppression du compte.

## 9. Critères pour déclarer la bêta privée prête

Tous doivent être **PASS en réel**, avec une preuve consignée dans `RAPPORT-PREPARATION-BETA.md`.

| # | Critère | Preuve attendue | État actuel |
|---|---|---|---|
| C1 | `npm run test:all` au vert | sortie de la commande | **PASS** (voir rapport) |
| C2 | Suite navigateur `npm run test:e2e` au vert sur TEST | `docs/preuves/` | **PASS** (dernier passage complet, sans changement d'interface depuis, hors avis bêta testé en Vitest) |
| C3 | Hébergement privé HTTPS en place, build en mode test, en-têtes de `public/_headers` vérifiés en ligne | URL privée, rapport d'en-têtes | BLOCKED (décision d'hébergement) |
| C4 | SMTP configuré ; scénarios E-1 et E-2 (`SCENARIOS-EMAILS.md`) réussis avec une vraie boîte | captures | BLOCKED (décision SMTP) |
| C5 | Interrupteur d'invitation activé ; inscription non invitée refusée en réel, invitée acceptée | captures | prêt, BLOCKED (activation par le responsable) |
| C6 | Protocole voix : V-4 et S-1 PASS sur au moins 1 Android, 1 iPhone et 1 ordinateur | fiches | BLOCKED (appareils et testeurs) |
| C7 | Relecture tamoule de l'interface et des 14 notes existantes, sans erreur bloquante | grille signée du relecteur | BLOCKED (relecteur) |
| C8 | Pages légales complétées (éditeur, contact, hébergeur) et accord de participation validé | documents | BLOCKED (juridique) |
| C9 | Tuteur : décision prise (désactivé pendant la bêta, **ou** essai budgété réalisé et modèle choisi) | décision écrite ; `evals/out/mesures.json` si l'essai a lieu | BLOCKED (décision) |
| C10 | Procédure de fin de bêta et de suppression des données acceptée par le responsable | ce plan, signé | BLOCKED (décision) |

**La bêta privée peut démarrer quand C1 à C10 sont tous PASS.** Exception possible : C9 peut valoir « tuteur désactivé pendant la bêta ».

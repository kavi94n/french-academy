# Rapport de préparation de la bêta privée

Date : 22/11/2026. Commit de référence : `242b984`, plus ce rapport.

**Périmètre :**
- dossier `french-academy` et projet Supabase TEST `pheosjvetkelgtaprlyh` uniquement ;
- aucun déploiement, aucun service payant activé, aucune requête vers une API payante, Stripe désactivé ;
- `.env.local` jamais ouvert (garde-fou testé) ;
- aucune donnée utile supprimée : seuls les comptes fictifs des tests l'ont été.

## 1. Réalisé

| Objectif | Livrable | Nature |
|---|---|---|
| 1. Plan de bêta pour 5 à 10 élèves | `docs/PLAN-BETA-PRIVEE.md` : participants, consentement, environnement, déroulé en 4 semaines, retours, incidents, critères C1 à C10 | document |
| Restreindre l'accès aux invités | migration `20261127000000_beta_invites.sql` (interrupteur **désactivé**), avis et message tamoul à l'inscription (`VITE_BETA_PRIVATE`) | **code testé** |
| 2. Scénarios du tuteur | `docs/TESTS-PROFESSEUR-IA.md` ; 20 scénarios A1–B2 dans `evals/tutor-scenarios.json` ; 10 tests dans l'application (P-1 à P-10) | document et données de test |
| 3. Protocole de qualité | `docs/CRITERES-QUALITE-TAMOUL.md` : grilles des corrections (C-1 à C-5), des explications et des notes (E-1 à E-7), des élèves, de la voix (seuils) | document |
| 4. Comparaison Haiku / Opus à budget limité | `scripts/tutor-eval.mjs` : simulation par défaut ; exécution refusée sans autorisation, clé et plafond couvrant le pire cas ; notation à l'aveugle ; prompt identique à la production (`_shared/tutor.ts`) | **code testé, non exécuté** |
| 5. Plan des 195 notes | `CRITERES-QUALITE-TAMOUL.md`, section 6 (glossaire, 13 lots de 15, relecture croisée, intégration) ; liste issue des vraies données dans `NOTES-TAMOULES-A-REDIGER.md` | document |
| 6. E-mails transactionnels | `DECISIONS-AVANT-BETA.md`, section 4 (12 éléments E1 à E12), avec `SCENARIOS-EMAILS.md` et les modèles tamouls | document |
| 7. Décisions en attente | `docs/DECISIONS-AVANT-BETA.md` : 7 juridiques, 7 commerciales et financières, 5 techniques, 3 humaines | document |
| 8. Critères de bêta prête | `PLAN-BETA-PRIVEE.md`, section 9 (C1 à C10) | document |

## 2. Contrôles exécutés (résultats exacts)

| Contrôle | Commande | Résultat |
|---|---|---|
| Garde-fous d'environnement | `npm run test:guards` | PASS 10/10 |
| Lint, contenu | `npm run lint`, `npm run check:content` | PASS |
| Composants | `npm test` | PASS 338/338 (dont 2 nouveaux tests pour l'avis de bêta) |
| Sécurité statique | `npm run test:security` | PASS 26/26 |
| Fonctions et outils | `npm run test:functions` | PASS 22/22 (dont le module partagé du tuteur et les refus budgétaires) |
| Base de données | `npm run test:db` | PASS 85/85 (dont 5 tests d'invitation) |
| Build | `npm run build` (mode test) | PASS ; le bundle ne contient que l'URL TEST, aucune référence interdite |
| Navigateur réel sur TEST | `npm run test:e2e` | PASS : 40 réussis, 0 échec, 3 ignorés volontairement (8,0 min) — `docs/preuves/e2e-navigateur-beta.txt` ; 209/209 leçons sans anomalie |
| Migration sur TEST | `npm run db:dry-run`, puis `npm run db:push:test` | appliquée (seule migration annoncée par le dry-run) |
| Vérifications sur TEST (transactions annulées) | `tests-beta-invites`, `tests-fonctionnels-test`, `tests-suppression-compte`, `tests-abonnements` | PASS 4/4 |
| État de TEST après les tests | requête en lecture seule | 0 compte, 0 session, 0 ligne, 0 invitation ; interrupteur `false` |
| Advisors Supabase | sécurité | attendus : 5 fonctions appelables par les élèves ; « RLS sans règle » sur `beta_invites` et `app_settings` (voulu : aucun accès client) |
| Simulation budgétaire | `node scripts/tutor-eval.mjs` | 42 appels ; ~0,16 $ typique ; **1,79 $ au pire** ; aucune requête envoyée ; tentative `--execute` sans autorisation refusée |
| Audit tamoul | `node scripts/audit-tamil.mjs` | 209 leçons, 14 anomalies mécaniques (formules françaises), 195 notes à rédiger |

## 3. Limites

- **Comparaison Haiku / Opus :** prête mais **non exécutée**. Qualité, latence et jetons réels inconnus tant que vous n'autorisez pas l'essai (plafond conseillé : 3 $).
- **Interrupteur d'invitation :** testé en base (PGlite et TEST, transaction annulée), mais **pas en conditions réelles d'inscription**. Ce test demande un SMTP, car la confirmation d'e-mail est active. Le message d'erreur affiché dépend de la réponse de Supabase Auth (« Database error saving new user ») : testé par simulation dans Vitest.
- **Voix et tamoul :** aucune mesure humaine encore. Les grilles sont prêtes, mais aucune note n'a été attribuée.
- **Notes tamoules :** aucune rédigée dans cette phase. La qualité des 14 existantes n'est pas validée.
- **Fonctions Edge :** jamais exécutées (Deno non installé, déploiement réservé).

## 4. Tâches nécessitant une intervention humaine

| Qui | Tâche | Référence |
|---|---|---|
| Responsable | décisions J1–J7, F1–F7, T1–T5, H1–H3 | `DECISIONS-AVANT-BETA.md` |
| Responsable | choisir l'hébergement privé HTTPS et le SMTP ; régler les URL de redirection ; coller les modèles d'e-mails | `DECISIONS-AVANT-BETA.md`, section 4 |
| Responsable | saisir les invitations et activer l'interrupteur (2 requêtes SQL) | `PLAN-BETA-PRIVEE.md`, section 5 |
| Responsable | autoriser (ou non) l'essai T1 avec un plafond | `TESTS-PROFESSEUR-IA.md`, section 3 |
| Juriste | pages légales, accord de participation | `AUDIT-JURIDIQUE.md` |
| Relecteur R1 et second avis R2 | glossaire, relecture de l'interface et des 14 notes, rédaction et relecture des 195 notes, notation T1 | `CRITERES-QUALITE-TAMOUL.md` |
| Testeurs (appareils réels) | protocole voix et parcours, scénarios e-mails | `PROTOCOLE-TESTS-HUMAINS.md`, `SCENARIOS-EMAILS.md` |

## 5. État des critères de bêta prête (C1 à C10)

| | Critère | État |
|---|---|---|
| C1 | `test:all` au vert | **PASS** |
| C2 | suite navigateur au vert sur TEST | **PASS** |
| C3 | hébergement privé HTTPS | BLOCKED (décision T1) |
| C4 | SMTP, scénarios E-1 et E-2 réussis | BLOCKED (décisions E1–E6) |
| C5 | invitations actives et vérifiées en réel | prêt ; BLOCKED (activation, et C4) |
| C6 | voix vérifiée sur appareils | BLOCKED (testeurs) |
| C7 | relecture tamoule de l'interface et des 14 notes | BLOCKED (relecteur) |
| C8 | pages légales et accord de participation | BLOCKED (juridique) |
| C9 | décision sur le tuteur | BLOCKED (décision F1) |
| C10 | procédure de fin de bêta acceptée | BLOCKED (décision) |

**Verdict : bêta privée NON PRÊTE.** La préparation technique est terminée et vérifiée (C1, C2 et l'outillage de C5 et C9). Les 8 autres critères dépendent de décisions personnelles, juridiques ou financières, ou d'interventions humaines, que je ne peux ni ne dois prendre à votre place.
